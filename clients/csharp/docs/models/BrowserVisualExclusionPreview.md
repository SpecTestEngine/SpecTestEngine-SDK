# SpecTestEngine.Sdk.Model.BrowserVisualExclusionPreview
Result of recomparing the retained captures with the proposed exclusions. Nothing is saved; the comparison and its assertion stay unchanged.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**ComparisonId** | **Guid** |  |
**AssertionRevision** | **long** |  |
**Status** | **BrowserVisualComparisonStatus** |  |
**ChangedRegions** | [**List&lt;BrowserVisualDiffRegion&gt;**](BrowserVisualDiffRegion.md) |  |
**ChangedExcludedRegionIndexes** | **List&lt;int&gt;** | Indexes into the submitted &#x60;excludedRegions&#x60; whose area still contains a change. |

[[Back to Model list]](../../README.md#documentation-for-models) [[Back to API list]](../../README.md#documentation-for-api-endpoints) [[Back to README]](../../README.md)
