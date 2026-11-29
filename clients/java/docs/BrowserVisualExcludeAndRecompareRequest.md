

# BrowserVisualExcludeAndRecompareRequest


## Properties

| Name | Type | Description | Notes |
|------------ | ------------- | ------------- | -------------|
|**expectedAssertionRevision** | **Long** | Current assertion revision. A stale value is rejected with HTTP 409. |  |
|**excludedRegions** | [**List&lt;BrowserVisualExcludedRegion&gt;**](BrowserVisualExcludedRegion.md) | Complete normalized exclusion set to preview. Overlaps are valid; rectangles crossing right or bottom edges are clamped to the comparison canvas. |  |
