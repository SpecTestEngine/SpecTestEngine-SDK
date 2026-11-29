# SpecTestEngine.Sdk.Model.BrowserVisualAssertionInput
Saved visual assertion. Baseline images are raw page captures. Omitted exclusions mean an empty list. Supply either an inline baseline (`baselineScreenshotBase64`, optional `baselineSemanticJson`) or both `baselineArtifactId` and `baselineRevisionId` of a stored baseline.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Enabled** | **bool** |  | [optional]
**Name** | **string** |  | [optional]
**ScopeType** | **BrowserVisualScopeType** |  | [optional]
**CompareMode** | **BrowserVisualCompareMode** |  | [optional]
**StopPolicy** | **BrowserVisualStopPolicy** |  | [optional]
**MaxDiffPixels** | **long** |  | [optional]
**MaxDiffPixelRatio** | **double** |  | [optional]
**ColorThreshold** | **double** |  | [optional]
**MoveTolerancePx** | **double** |  | [optional]
**Bounds** | [**BrowserVisualBounds**](BrowserVisualBounds.md) |  | [optional]
**ExcludedRegions** | [**List&lt;BrowserVisualExcludedRegion&gt;**](BrowserVisualExcludedRegion.md) |  | [optional]
**BaselineScreenshotBase64** | **byte[]** | Raw baseline capture supplied during authoring; omitted from saved definition reads. | [optional]
**BaselineSemanticJson** | **string** |  | [optional]
**BaselineArtifactId** | **Guid** |  | [optional]
**BaselineRevisionId** | **Guid** |  | [optional]
**Elements** | [**List&lt;BrowserVisualElement&gt;**](BrowserVisualElement.md) | Required for ELEMENT scope, 1 to 12 items. Elements in the same frame cannot share a selector or contain one another. | [optional]

[[Back to Model list]](../../README.md#documentation-for-models) [[Back to API list]](../../README.md#documentation-for-api-endpoints) [[Back to README]](../../README.md)
