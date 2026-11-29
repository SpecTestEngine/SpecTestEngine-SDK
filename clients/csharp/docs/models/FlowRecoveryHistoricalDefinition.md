# SpecTestEngine.Sdk.Model.FlowRecoveryHistoricalDefinition
Read-only historical Flow, not the live Flow. Creation timestamps are not evidence of the original authoring time.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**FlowId** | **Guid** |  |
**Name** | **string** |  |
**Steps** | [**List&lt;FlowStep&gt;**](FlowStep.md) |  |
**Description** | **string** |  | [optional]
**Variables** | **Dictionary&lt;string, Object&gt;** | Variables owned by one Flow or one Craftsman workflow. Each value keeps the JSON type it was saved with: &#x60;20&#x60; is a number and &#x60;\&quot;20\&quot;&#x60; a string. A field that is exactly &#x60;${name}&#x60; receives the value with its type; inside longer text strings are inserted as they are and other values as compact JSON. At most 10 000 serialized characters per value. A run never writes values back.  | [optional]
**BrowserStartUrl** | **string** |  | [optional]
**BrowserViewportWidth** | **int** |  | [optional]
**BrowserViewportHeight** | **int** |  | [optional]
**BrowserViewportPreset** | **string** |  | [optional]

[[Back to Model list]](../../README.md#documentation-for-models) [[Back to API list]](../../README.md#documentation-for-api-endpoints) [[Back to README]](../../README.md)
