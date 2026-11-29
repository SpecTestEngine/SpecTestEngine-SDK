# Browser Flow authoring and visual review

The canonical OpenAPI contract is authoritative for all five generated clients. Browser tests run
on SpecTestEngine; SDK clients do not install or drive a browser. The SDK covers Flow authoring and
visual review, not live recording.

## Author a Browser Flow

`FlowInput.browserSession.url` is the initial URL. An inline Browser action uses the nested
`browserAction` input. Saved Flow reads instead expose flattened fields on `FlowStep`, including
`browserActionType` and the server-owned visual revisions. Do not submit a saved read model as an
update request without mapping it to the input model.

```json
{
  "name": "Checkout summary",
  "browserSession": {
    "url": "https://shop.example.com/cart",
    "viewportWidth": 1440,
    "viewportHeight": 900
  },
  "steps": [{
    "stepType": "BROWSER_ACTION",
    "orderIndex": 0,
    "browserAction": {
      "actionType": "CLICK",
      "orderIndex": 0,
      "selector": "[data-testid='checkout']",
      "selectorCandidates": ["[data-testid='checkout']"],
      "timeoutMs": 20000,
      "expectedPageTitle": "Checkout",
      "expectedPageTitlePolicy": "EXACT",
      "expectedNetworkPolicy": "PRESENCE",
      "expectedNetworkCalls": [{
        "enabled": true,
        "method": "POST",
        "url": "https://shop.example.com/api/cart/validate",
        "expectedStatusCode": 200
      }],
      "visualAssertion": {
        "enabled": true,
        "scopeType": "ELEMENT",
        "compareMode": "LAYOUT",
        "stopPolicy": "CONTINUE_AND_REVIEW",
        "elements": [{
          "selector": "[data-testid=order-summary]",
          "name": "Order summary",
          "bounds": {
            "leftRatio": 0.55, "topRatio": 0.18,
            "widthRatio": 0.4, "heightRatio": 0.68
          }
        }],
        "excludedRegions": [{
          "xRatio": 0.04, "yRatio": 0.82,
          "widthRatio": 0.48, "heightRatio": 0.12,
          "reason": "Generated order number"
        }]
      }
    }
  }]
}
```

Without an existing or supplied raw baseline capture, the first visual check can return
`BASELINE_MISSING`; this is not a silently accepted baseline. Review its Current capture explicitly.

`PAGE` exclusions use the page image. `ELEMENT` exclusions use the selected element image.
`ELEMENT` scope needs 1 to 12 selected elements with the reference bounds recorded on the baseline;
elements in the same frame cannot share a selector or contain one another.
Coordinates are finite ratios in `[0, 1]`, with positive width and height. Rectangles crossing the
right/bottom edge are clipped without moving their origin; empty clipped areas are rejected.
Overlaps are valid, at most 250 regions are accepted, and an optional reason is trimmed and limited
to 300 characters. An empty list means no exclusions. Masks affect the existing pixel, SSIM,
changed-region and scoped semantic checks; URL, title and network assertions remain independent.

## Selectors, tabs and copied variables

The saved candidate chain is tried in order and must resolve one visible element. Replay does not
guess a replacement ID or choose an arbitrary ambiguous element. Keep `tabAlias`, `frameSelector`,
and macro `pageId` when mapping recorded actions. A missing target is an execution failure, not a
visual difference that an exclusion can hide.

Copy/paste between pages is represented by `EXTRACT_TEXT` followed by a variable-backed `FILL`.
The extraction runs again on every execution, so a mailbox OTP is never reused from the recording
sample. Use explicit variable references for sensitive action values; do not log values, clipboard
samples, tokens or artifact bytes. Network body/path values retain their JSON types.

## Review an immutable comparison

Read the comparison ID from `FlowRunStep.visualComparison`, then call `getBrowserVisualComparison`.
The run summary preserves the baseline revision, assertion revision, generation and parent/root
comparison IDs. Fetch details and PNG artifacts only when needed; do not put binaries in list
queries. Action capabilities are server-authoritative.

| UI decision | Generated operation | Request |
| --- | --- | --- |
| Use current as new baseline | `useCurrentBrowserVisualAsNewBaseline` | `actionId`, `expectedAssertionRevision`, complete `excludedRegions` |
| Exclude area and recompare (preview) | `excludeBrowserVisualAreaAndRecompare` | `expectedAssertionRevision`, complete `excludedRegions` |

Use one UUID `actionId` for one promotion. If transport fails, retry that exact body and ID; do
not create another logical action. A changed payload is a new user decision. HTTP 409 means the
definition or action conflicts: reload instead of blindly retrying against the latest revision.
HTTP 401/403 requires renewed authorization, not a fabricated successful result.

Promotion changes the active baseline definition and returns the applied baseline revision.
Historical comparisons retain their original Expected and Current references. The exclusion
preview recompares the retained captures without running the browser and saves nothing; a change
outside the exclusions still fails. Promotion saves the exclusions with the new baseline. For Flow-owned assertions, an action succeeds only when the
Flow definition is updated; treat any failure as not applied.

## Retention and cancellation

Evidence is not permanent for every run. Identical captures are stored once, and successful
unchanged comparisons can reference retained identical evidence. Review captures remain available
only within the configured retention; expired evidence that nothing references is deleted.
Promoted captures are retained while active or historical baseline references exist. Missing PNG
content or `EVIDENCE_EXPIRED` means the SDK should preserve the available metadata and disable
evidence-dependent review, not silently run the test again.

An action timeout is bounded at 120000 ms (default 20000 ms). Cancelling a local HTTP request or a
workflow-helper poll does not itself cancel server-side browser work. Cancel server-side work
only through a cancel operation that the chosen workflow exposes. Watching or viewing retained
evidence does not execute a test.
