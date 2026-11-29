

# BrowserVisualExclusionPreview

Result of recomparing the retained captures with the proposed exclusions. Nothing is saved; the comparison and its assertion stay unchanged.

## Properties

| Name | Type | Description | Notes |
|------------ | ------------- | ------------- | -------------|
|**comparisonId** | **UUID** |  |  |
|**assertionRevision** | **Long** |  |  |
|**status** | **BrowserVisualComparisonStatus** |  |  |
|**changedRegions** | [**List&lt;BrowserVisualDiffRegion&gt;**](BrowserVisualDiffRegion.md) |  |  |
|**changedExcludedRegionIndexes** | **List&lt;Integer&gt;** | Indexes into the submitted &#x60;excludedRegions&#x60; whose area still contains a change. |  |
