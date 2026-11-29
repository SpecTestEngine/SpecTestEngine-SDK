# SpecTestEngine.Sdk.Model.DocumentAssetReference
A stored request file. Reuse the reference returned by the upload unchanged; the server finds the file from its asset id and rejects any field not listed here.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**AssetId** | **Guid** | A UUIDv7 identifier. Treat identifiers as opaque values. |
**FileName** | **string** |  |
**ContentType** | **string** |  |
**SizeBytes** | **long** |  |
**Sha256** | **string** |  |
**FieldName** | **string** |  |
**ContentId** | **string** |  | [optional]

[[Back to Model list]](../../README.md#documentation-for-models) [[Back to API list]](../../README.md#documentation-for-api-endpoints) [[Back to README]](../../README.md)
