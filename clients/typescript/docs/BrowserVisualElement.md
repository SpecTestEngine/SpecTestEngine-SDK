
# BrowserVisualElement

One selected element for ELEMENT scope, with the reference bounds recorded on the baseline capture.

## Properties

Name | Type
------------ | -------------
`selector` | string
`frameSelector` | string
`bounds` | [BrowserVisualBounds](BrowserVisualBounds.md)
`name` | string

## Example

```typescript
import type { BrowserVisualElement } from '@spectestengine/sdk'

// TODO: Update the object below with actual values
const example = {
  "selector": null,
  "frameSelector": null,
  "bounds": null,
  "name": null,
} satisfies BrowserVisualElement

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as BrowserVisualElement
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)
