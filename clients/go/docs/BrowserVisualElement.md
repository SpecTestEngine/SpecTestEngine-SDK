# BrowserVisualElement

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Selector** | **string** |  |
**FrameSelector** | Pointer to **NullableString** |  | [optional]
**Bounds** | [**BrowserVisualBounds**](BrowserVisualBounds.md) | Finite, positive rectangle inside the image. |
**Name** | Pointer to **NullableString** |  | [optional]

## Methods

### NewBrowserVisualElement

`func NewBrowserVisualElement(selector string, bounds BrowserVisualBounds, ) *BrowserVisualElement`

NewBrowserVisualElement instantiates a new BrowserVisualElement object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewBrowserVisualElementWithDefaults

`func NewBrowserVisualElementWithDefaults() *BrowserVisualElement`

NewBrowserVisualElementWithDefaults instantiates a new BrowserVisualElement object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetSelector

`func (o *BrowserVisualElement) GetSelector() string`

GetSelector returns the Selector field if non-nil, zero value otherwise.

### GetSelectorOk

`func (o *BrowserVisualElement) GetSelectorOk() (*string, bool)`

GetSelectorOk returns a tuple with the Selector field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetSelector

`func (o *BrowserVisualElement) SetSelector(v string)`

SetSelector sets Selector field to given value.


### GetFrameSelector

`func (o *BrowserVisualElement) GetFrameSelector() string`

GetFrameSelector returns the FrameSelector field if non-nil, zero value otherwise.

### GetFrameSelectorOk

`func (o *BrowserVisualElement) GetFrameSelectorOk() (*string, bool)`

GetFrameSelectorOk returns a tuple with the FrameSelector field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetFrameSelector

`func (o *BrowserVisualElement) SetFrameSelector(v string)`

SetFrameSelector sets FrameSelector field to given value.

### HasFrameSelector

`func (o *BrowserVisualElement) HasFrameSelector() bool`

HasFrameSelector returns a boolean if a field has been set.

### SetFrameSelectorNil

`func (o *BrowserVisualElement) SetFrameSelectorNil(b bool)`

 SetFrameSelectorNil sets the value for FrameSelector to be an explicit nil

### UnsetFrameSelector
`func (o *BrowserVisualElement) UnsetFrameSelector()`

UnsetFrameSelector ensures that no value is present for FrameSelector, not even an explicit nil
### GetBounds

`func (o *BrowserVisualElement) GetBounds() BrowserVisualBounds`

GetBounds returns the Bounds field if non-nil, zero value otherwise.

### GetBoundsOk

`func (o *BrowserVisualElement) GetBoundsOk() (*BrowserVisualBounds, bool)`

GetBoundsOk returns a tuple with the Bounds field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetBounds

`func (o *BrowserVisualElement) SetBounds(v BrowserVisualBounds)`

SetBounds sets Bounds field to given value.


### GetName

`func (o *BrowserVisualElement) GetName() string`

GetName returns the Name field if non-nil, zero value otherwise.

### GetNameOk

`func (o *BrowserVisualElement) GetNameOk() (*string, bool)`

GetNameOk returns a tuple with the Name field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetName

`func (o *BrowserVisualElement) SetName(v string)`

SetName sets Name field to given value.

### HasName

`func (o *BrowserVisualElement) HasName() bool`

HasName returns a boolean if a field has been set.

### SetNameNil

`func (o *BrowserVisualElement) SetNameNil(b bool)`

 SetNameNil sets the value for Name to be an explicit nil

### UnsetName
`func (o *BrowserVisualElement) UnsetName()`

UnsetName ensures that no value is present for Name, not even an explicit nil

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
