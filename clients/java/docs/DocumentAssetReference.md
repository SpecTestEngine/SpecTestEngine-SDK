

# DocumentAssetReference

A stored request file. Reuse the reference returned by the upload unchanged; the server finds the file from its asset id and rejects any field not listed here.

## Properties

| Name | Type | Description | Notes |
|------------ | ------------- | ------------- | -------------|
|**assetId** | **UUID** | A UUIDv7 identifier. Treat identifiers as opaque values. |  |
|**fileName** | **String** |  |  |
|**contentType** | **String** |  |  |
|**sizeBytes** | **Long** |  |  |
|**sha256** | **String** |  |  |
|**fieldName** | **String** |  |  |
|**contentId** | **String** |  |  [optional] |
