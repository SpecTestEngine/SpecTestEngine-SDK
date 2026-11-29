# BrowserVisualElement

One selected element for ELEMENT scope, with the reference bounds recorded on the baseline capture.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**selector** | **str** |  |
**frame_selector** | **str** |  | [optional]
**bounds** | [**BrowserVisualBounds**](BrowserVisualBounds.md) | Finite, positive rectangle inside the image. |
**name** | **str** |  | [optional]

## Example

```python
from spectestengine_sdk.models.browser_visual_element import BrowserVisualElement

# TODO update the JSON string below
json = "{}"
# create an instance of BrowserVisualElement from a JSON string
browser_visual_element_instance = BrowserVisualElement.from_json(json)
# print the JSON string representation of the object
print(BrowserVisualElement.to_json())

# convert the object into a dict
browser_visual_element_dict = browser_visual_element_instance.to_dict()
# create an instance of BrowserVisualElement from a dict
browser_visual_element_from_dict = BrowserVisualElement.from_dict(browser_visual_element_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
