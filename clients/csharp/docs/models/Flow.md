# SpecTestEngine.Sdk.Model.Flow
Saved Flow read model. Browser action fields are flattened on each step; create/update use FlowInput with nested browserAction instead.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**FlowId** | **Guid** | A UUIDv7 identifier. Treat identifiers as opaque values. |
**Name** | **string** |  |
**Steps** | [**List&lt;FlowStep&gt;**](FlowStep.md) |  |
**CreatedAt** | **DateTimeOffset** |  |
**Description** | **string** |  | [optional]
**Variables** | **Dictionary&lt;string, Object&gt;** | Variables owned by one Flow or one Craftsman workflow. Each value keeps the JSON type it was saved with: &#x60;20&#x60; is a number and &#x60;\&quot;20\&quot;&#x60; a string. A field that is exactly &#x60;${name}&#x60; receives the value with its type; inside longer text strings are inserted as they are and other values as compact JSON. At most 10 000 serialized characters per value. A run never writes values back.  | [optional]
**BrowserStartUrl** | **string** |  | [optional]
**BrowserViewportWidth** | **int** |  | [optional]
**BrowserViewportHeight** | **int** |  | [optional]
**BrowserViewportPreset** | **string** |  | [optional]

[[Back to Model list]](../../README.md#documentation-for-models) [[Back to API list]](../../README.md#documentation-for-api-endpoints) [[Back to README]](../../README.md)
