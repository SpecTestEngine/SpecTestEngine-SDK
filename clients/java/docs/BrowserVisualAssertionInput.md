

# BrowserVisualAssertionInput

Saved visual assertion. Baseline images are raw page captures. Omitted exclusions mean an empty list. Supply either an inline baseline (`baselineScreenshotBase64`, optional `baselineSemanticJson`) or both `baselineArtifactId` and `baselineRevisionId` of a stored baseline.

## Properties

| Name | Type | Description | Notes |
|------------ | ------------- | ------------- | -------------|
|**enabled** | **Boolean** |  |  [optional] |
|**name** | **String** |  |  [optional] |
|**scopeType** | **BrowserVisualScopeType** |  |  [optional] |
|**compareMode** | **BrowserVisualCompareMode** |  |  [optional] |
|**stopPolicy** | **BrowserVisualStopPolicy** |  |  [optional] |
|**maxDiffPixels** | **Long** |  |  [optional] |
|**maxDiffPixelRatio** | **Double** |  |  [optional] |
|**colorThreshold** | **Double** |  |  [optional] |
|**moveTolerancePx** | **Double** |  |  [optional] |
|**bounds** | [**BrowserVisualBounds**](BrowserVisualBounds.md) |  |  [optional] |
|**excludedRegions** | [**List&lt;BrowserVisualExcludedRegion&gt;**](BrowserVisualExcludedRegion.md) |  |  [optional] |
|**baselineScreenshotBase64** | **byte[]** | Raw baseline capture supplied during authoring; omitted from saved definition reads. |  [optional] |
|**baselineSemanticJson** | **String** |  |  [optional] |
|**baselineArtifactId** | **UUID** |  |  [optional] |
|**baselineRevisionId** | **UUID** |  |  [optional] |
|**elements** | [**List&lt;BrowserVisualElement&gt;**](BrowserVisualElement.md) | Required for ELEMENT scope, 1 to 12 items. Elements in the same frame cannot share a selector or contain one another. |  [optional] |
