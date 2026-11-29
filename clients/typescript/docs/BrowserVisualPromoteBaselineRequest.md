
# BrowserVisualPromoteBaselineRequest


## Properties

Name | Type
------------ | -------------
`actionId` | string
`expectedAssertionRevision` | number
`excludedRegions` | [Array&lt;BrowserVisualExcludedRegion&gt;](BrowserVisualExcludedRegion.md)

## Example

```typescript
import type { BrowserVisualPromoteBaselineRequest } from '@spectestengine/sdk'

// TODO: Update the object below with actual values
const example = {
  "actionId": null,
  "expectedAssertionRevision": null,
  "excludedRegions": null,
} satisfies BrowserVisualPromoteBaselineRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as BrowserVisualPromoteBaselineRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)
