

# FlowRecoveryHistoricalDefinition

Read-only historical Flow, not the live Flow. Creation timestamps are not evidence of the original authoring time.

## Properties

| Name | Type | Description | Notes |
|------------ | ------------- | ------------- | -------------|
|**flowId** | **UUID** |  |  |
|**name** | **String** |  |  |
|**description** | **String** |  |  [optional] |
|**variables** | **Map&lt;String, Object&gt;** | Variables owned by one Flow or one Craftsman workflow. Each value keeps the JSON type it was saved with: &#x60;20&#x60; is a number and &#x60;\&quot;20\&quot;&#x60; a string. A field that is exactly &#x60;${name}&#x60; receives the value with its type; inside longer text strings are inserted as they are and other values as compact JSON. At most 10 000 serialized characters per value. A run never writes values back.  |  [optional] |
|**browserStartUrl** | **String** |  |  [optional] |
|**browserViewportWidth** | **Integer** |  |  [optional] |
|**browserViewportHeight** | **Integer** |  |  [optional] |
|**browserViewportPreset** | **String** |  |  [optional] |
|**steps** | [**List&lt;FlowStep&gt;**](FlowStep.md) |  |  |
