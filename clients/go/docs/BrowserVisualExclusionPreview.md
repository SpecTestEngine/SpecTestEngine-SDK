# BrowserVisualExclusionPreview

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**ComparisonId** | **string** |  |
**AssertionRevision** | **int64** |  |
**Status** | [**BrowserVisualComparisonStatus**](BrowserVisualComparisonStatus.md) |  |
**ChangedRegions** | [**[]BrowserVisualDiffRegion**](BrowserVisualDiffRegion.md) |  |
**ChangedExcludedRegionIndexes** | **[]int32** | Indexes into the submitted &#x60;excludedRegions&#x60; whose area still contains a change. |

## Methods

### NewBrowserVisualExclusionPreview

`func NewBrowserVisualExclusionPreview(comparisonId string, assertionRevision int64, status BrowserVisualComparisonStatus, changedRegions []BrowserVisualDiffRegion, changedExcludedRegionIndexes []int32, ) *BrowserVisualExclusionPreview`

NewBrowserVisualExclusionPreview instantiates a new BrowserVisualExclusionPreview object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewBrowserVisualExclusionPreviewWithDefaults

`func NewBrowserVisualExclusionPreviewWithDefaults() *BrowserVisualExclusionPreview`

NewBrowserVisualExclusionPreviewWithDefaults instantiates a new BrowserVisualExclusionPreview object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetComparisonId

`func (o *BrowserVisualExclusionPreview) GetComparisonId() string`

GetComparisonId returns the ComparisonId field if non-nil, zero value otherwise.

### GetComparisonIdOk

`func (o *BrowserVisualExclusionPreview) GetComparisonIdOk() (*string, bool)`

GetComparisonIdOk returns a tuple with the ComparisonId field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetComparisonId

`func (o *BrowserVisualExclusionPreview) SetComparisonId(v string)`

SetComparisonId sets ComparisonId field to given value.


### GetAssertionRevision

`func (o *BrowserVisualExclusionPreview) GetAssertionRevision() int64`

GetAssertionRevision returns the AssertionRevision field if non-nil, zero value otherwise.

### GetAssertionRevisionOk

`func (o *BrowserVisualExclusionPreview) GetAssertionRevisionOk() (*int64, bool)`

GetAssertionRevisionOk returns a tuple with the AssertionRevision field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAssertionRevision

`func (o *BrowserVisualExclusionPreview) SetAssertionRevision(v int64)`

SetAssertionRevision sets AssertionRevision field to given value.


### GetStatus

`func (o *BrowserVisualExclusionPreview) GetStatus() BrowserVisualComparisonStatus`

GetStatus returns the Status field if non-nil, zero value otherwise.

### GetStatusOk

`func (o *BrowserVisualExclusionPreview) GetStatusOk() (*BrowserVisualComparisonStatus, bool)`

GetStatusOk returns a tuple with the Status field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetStatus

`func (o *BrowserVisualExclusionPreview) SetStatus(v BrowserVisualComparisonStatus)`

SetStatus sets Status field to given value.


### GetChangedRegions

`func (o *BrowserVisualExclusionPreview) GetChangedRegions() []BrowserVisualDiffRegion`

GetChangedRegions returns the ChangedRegions field if non-nil, zero value otherwise.

### GetChangedRegionsOk

`func (o *BrowserVisualExclusionPreview) GetChangedRegionsOk() (*[]BrowserVisualDiffRegion, bool)`

GetChangedRegionsOk returns a tuple with the ChangedRegions field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetChangedRegions

`func (o *BrowserVisualExclusionPreview) SetChangedRegions(v []BrowserVisualDiffRegion)`

SetChangedRegions sets ChangedRegions field to given value.


### GetChangedExcludedRegionIndexes

`func (o *BrowserVisualExclusionPreview) GetChangedExcludedRegionIndexes() []int32`

GetChangedExcludedRegionIndexes returns the ChangedExcludedRegionIndexes field if non-nil, zero value otherwise.

### GetChangedExcludedRegionIndexesOk

`func (o *BrowserVisualExclusionPreview) GetChangedExcludedRegionIndexesOk() (*[]int32, bool)`

GetChangedExcludedRegionIndexesOk returns a tuple with the ChangedExcludedRegionIndexes field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetChangedExcludedRegionIndexes

`func (o *BrowserVisualExclusionPreview) SetChangedExcludedRegionIndexes(v []int32)`

SetChangedExcludedRegionIndexes sets ChangedExcludedRegionIndexes field to given value.



[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
