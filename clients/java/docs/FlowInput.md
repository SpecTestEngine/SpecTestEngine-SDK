

# FlowInput


## Properties

| Name | Type | Description | Notes |
|------------ | ------------- | ------------- | -------------|
|**name** | **String** |  |  |
|**description** | **String** |  |  [optional] |
|**steps** | [**List&lt;FlowStepInput&gt;**](FlowStepInput.md) |  |  |
|**variables** | **Map&lt;String, Object&gt;** | Variables owned by one Flow or one Craftsman workflow. Each value keeps the JSON type it was saved with: &#x60;20&#x60; is a number and &#x60;\&quot;20\&quot;&#x60; a string. A field that is exactly &#x60;${name}&#x60; receives the value with its type; inside longer text strings are inserted as they are and other values as compact JSON. At most 10 000 serialized characters per value. A run never writes values back.  |  [optional] |
|**browserSession** | [**BrowserSessionInput**](BrowserSessionInput.md) |  |  [optional] |
