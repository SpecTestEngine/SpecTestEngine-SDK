

# FlowStepInput


## Properties

| Name | Type | Description | Notes |
|------------ | ------------- | ------------- | -------------|
|**stepType** | [**StepTypeEnum**](#StepTypeEnum) |  |  |
|**orderIndex** | **Integer** |  |  |
|**specId** | **UUID** | A UUIDv7 identifier. Treat identifiers as opaque values. |  [optional] |
|**specType** | **SpecType** |  |  [optional] |
|**specName** | **String** |  |  [optional] |
|**uiMacroId** | **UUID** | A UUIDv7 identifier. Treat identifiers as opaque values. |  [optional] |
|**uiMacro** | [**BrowserMacroInput**](BrowserMacroInput.md) |  |  [optional] |
|**browserAction** | [**BrowserActionInput**](BrowserActionInput.md) |  |  [optional] |
|**storeValues** | **Map&lt;String, Object&gt;** | Values this step stores for later steps. A plain step maps a variable to a path (&#x60;\&quot;orderId\&quot;: \&quot;$.id\&quot;&#x60;). A step whose specification has cases names the case explicitly: &#x60;\&quot;orderId.express\&quot;: {\&quot;path\&quot;: \&quot;$.id\&quot;, \&quot;case\&quot;: \&quot;express delivery\&quot;}&#x60;. There is no implicit last case. A key the response does not have makes the variable missing: a later step that uses it is not sent and is an Execution error with the reason, and the Flow continues.  |  [optional] |
|**overrideValues** | **Map&lt;String, Object&gt;** | An exact &#x60;${name}&#x60; keeps the stored value&#39;s JSON type; inside text, values are inserted as text. |  [optional] |
|**overrideCases** | **Map&lt;String, List&lt;String&gt;&gt;** | For a step whose specification has cases: the case labels that receive each override. An override without an entry reaches every case. Fields cases cannot change (url, method, query, path; Streaming transport and endpoint) always reach every case.  |  [optional] |



## Enum: StepTypeEnum

| Name | Value |
|---- | -----|
| API_SPEC | &quot;API_SPEC&quot; |
| UI_MACRO | &quot;UI_MACRO&quot; |
| BROWSER_ACTION | &quot;BROWSER_ACTION&quot; |
