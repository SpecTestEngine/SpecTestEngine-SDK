

# RequestWorkspace


## Properties

| Name | Type | Description | Notes |
|------------ | ------------- | ------------- | -------------|
|**name** | **String** |  |  |
|**description** | **String** |  |  [optional] |
|**variables** | **Map&lt;String, Object&gt;** | Variables owned by one Flow or one Craftsman workflow. Each value keeps the JSON type it was saved with: &#x60;20&#x60; is a number and &#x60;\&quot;20\&quot;&#x60; a string. A field that is exactly &#x60;${name}&#x60; receives the value with its type; inside longer text strings are inserted as they are and other values as compact JSON. At most 10 000 serialized characters per value. A run never writes values back.  |  [optional] |
|**id** | **UUID** | A UUIDv7 identifier. Treat identifiers as opaque values. |  |
|**nodes** | [**List&lt;RequestNode&gt;**](RequestNode.md) |  |  |
|**createdAt** | **OffsetDateTime** |  |  |
|**updatedAt** | **OffsetDateTime** |  |  |
