# FlowStepInput


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**step_type** | **str** |  |
**order_index** | **int** |  |
**spec_id** | **UUID** | A UUIDv7 identifier. Treat identifiers as opaque values. | [optional]
**spec_type** | [**SpecType**](SpecType.md) |  | [optional]
**spec_name** | **str** |  | [optional]
**ui_macro_id** | **UUID** | A UUIDv7 identifier. Treat identifiers as opaque values. | [optional]
**ui_macro** | [**BrowserMacroInput**](BrowserMacroInput.md) |  | [optional]
**browser_action** | [**BrowserActionInput**](BrowserActionInput.md) |  | [optional]
**store_values** | **Dict[str, object]** | Values this step stores for later steps. A plain step maps a variable to a path (&#x60;\&quot;orderId\&quot;: \&quot;$.id\&quot;&#x60;). A step whose specification has cases names the case explicitly: &#x60;\&quot;orderId.express\&quot;: {\&quot;path\&quot;: \&quot;$.id\&quot;, \&quot;case\&quot;: \&quot;express delivery\&quot;}&#x60;. There is no implicit last case. A key the response does not have makes the variable missing: a later step that uses it is not sent and is an Execution error with the reason, and the Flow continues.  | [optional]
**override_values** | **Dict[str, object]** | An exact &#x60;${name}&#x60; keeps the stored value&#39;s JSON type; inside text, values are inserted as text. | [optional]
**override_cases** | **Dict[str, List[str]]** | For a step whose specification has cases: the case labels that receive each override. An override without an entry reaches every case. Fields cases cannot change (url, method, query, path; Streaming transport and endpoint) always reach every case.  | [optional]

## Example

```python
from spectestengine_sdk.models.flow_step_input import FlowStepInput

# TODO update the JSON string below
json = "{}"
# create an instance of FlowStepInput from a JSON string
flow_step_input_instance = FlowStepInput.from_json(json)
# print the JSON string representation of the object
print(FlowStepInput.to_json())

# convert the object into a dict
flow_step_input_dict = flow_step_input_instance.to_dict()
# create an instance of FlowStepInput from a dict
flow_step_input_from_dict = FlowStepInput.from_dict(flow_step_input_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
