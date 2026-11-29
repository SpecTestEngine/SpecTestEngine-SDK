# BrowserVisualExclusionPreview

Result of recomparing the retained captures with the proposed exclusions. Nothing is saved; the comparison and its assertion stay unchanged.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**comparison_id** | **UUID** |  |
**assertion_revision** | **int** |  |
**status** | [**BrowserVisualComparisonStatus**](BrowserVisualComparisonStatus.md) |  |
**changed_regions** | [**List[BrowserVisualDiffRegion]**](BrowserVisualDiffRegion.md) |  |
**changed_excluded_region_indexes** | **List[int]** | Indexes into the submitted &#x60;excludedRegions&#x60; whose area still contains a change. |

## Example

```python
from spectestengine_sdk.models.browser_visual_exclusion_preview import BrowserVisualExclusionPreview

# TODO update the JSON string below
json = "{}"
# create an instance of BrowserVisualExclusionPreview from a JSON string
browser_visual_exclusion_preview_instance = BrowserVisualExclusionPreview.from_json(json)
# print the JSON string representation of the object
print(BrowserVisualExclusionPreview.to_json())

# convert the object into a dict
browser_visual_exclusion_preview_dict = browser_visual_exclusion_preview_instance.to_dict()
# create an instance of BrowserVisualExclusionPreview from a dict
browser_visual_exclusion_preview_from_dict = BrowserVisualExclusionPreview.from_dict(browser_visual_exclusion_preview_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
