# SpecTestEngine.Sdk.Model.FlowStepInput

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**StepType** | **string** |  |
**OrderIndex** | **int** |  |
**SpecId** | **Guid** | A UUIDv7 identifier. Treat identifiers as opaque values. | [optional]
**SpecType** | **SpecType** |  | [optional]
**SpecName** | **string** |  | [optional]
**UiMacroId** | **Guid** | A UUIDv7 identifier. Treat identifiers as opaque values. | [optional]
**UiMacro** | [**BrowserMacroInput**](BrowserMacroInput.md) |  | [optional]
**BrowserAction** | [**BrowserActionInput**](BrowserActionInput.md) |  | [optional]
**StoreValues** | **Dictionary&lt;string, Object&gt;** | Values this step stores for later steps. A plain step maps a variable to a path (&#x60;\&quot;orderId\&quot;: \&quot;$.id\&quot;&#x60;). A step whose specification has cases names the case explicitly: &#x60;\&quot;orderId.express\&quot;: {\&quot;path\&quot;: \&quot;$.id\&quot;, \&quot;case\&quot;: \&quot;express delivery\&quot;}&#x60;. There is no implicit last case. A key the response does not have makes the variable missing: a later step that uses it is not sent and is an Execution error with the reason, and the Flow continues.  | [optional]
**OverrideValues** | **Dictionary&lt;string, Object&gt;** | An exact &#x60;${name}&#x60; keeps the stored value&#39;s JSON type; inside text, values are inserted as text. | [optional]
**OverrideCases** | **Dictionary&lt;string, List&lt;string&gt;&gt;** | For a step whose specification has cases: the case labels that receive each override. An override without an entry reaches every case. Fields cases cannot change (url, method, query, path; Streaming transport and endpoint) always reach every case.  | [optional]

[[Back to Model list]](../../README.md#documentation-for-models) [[Back to API list]](../../README.md#documentation-for-api-endpoints) [[Back to README]](../../README.md)
