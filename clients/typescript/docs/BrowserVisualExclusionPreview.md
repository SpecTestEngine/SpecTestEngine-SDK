
# BrowserVisualExclusionPreview

Result of recomparing the retained captures with the proposed exclusions. Nothing is saved; the comparison and its assertion stay unchanged.

## Properties

Name | Type
------------ | -------------
`comparisonId` | string
`assertionRevision` | number
`status` | [BrowserVisualComparisonStatus](BrowserVisualComparisonStatus.md)
`changedRegions` | [Array&lt;BrowserVisualDiffRegion&gt;](BrowserVisualDiffRegion.md)
`changedExcludedRegionIndexes` | Array&lt;number&gt;

## Example

```typescript
import type { BrowserVisualExclusionPreview } from '@spectestengine/sdk'

// TODO: Update the object below with actual values
const example = {
  "comparisonId": null,
  "assertionRevision": null,
  "status": null,
  "changedRegions": null,
  "changedExcludedRegionIndexes": null,
} satisfies BrowserVisualExclusionPreview

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as BrowserVisualExclusionPreview
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)
