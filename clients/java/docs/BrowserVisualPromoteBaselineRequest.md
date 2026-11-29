

# BrowserVisualPromoteBaselineRequest


## Properties

| Name | Type | Description | Notes |
|------------ | ------------- | ------------- | -------------|
|**actionId** | **UUID** | Client-generated idempotency key for this review command. |  |
|**expectedAssertionRevision** | **Long** | Current assertion revision. A stale value is rejected with HTTP 409. |  |
|**excludedRegions** | [**List&lt;BrowserVisualExcludedRegion&gt;**](BrowserVisualExcludedRegion.md) | Complete normalized exclusion set saved with the new baseline. Send an empty list to keep no exclusions. |  |
