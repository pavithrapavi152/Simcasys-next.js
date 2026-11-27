import { BlobServiceClient, ContainerClient } from "@azure/storage-blob";

export type BlobKind = "images" | "resumes";

function getConnectionString(): string {
  if (process.env.AZURE_STORAGE_CONNECTION_STRING) {
    return process.env.AZURE_STORAGE_CONNECTION_STRING;
  }
  const accountName = process.env.AZURE_STORAGE_ACCOUNT_NAME;
  const accountKey = process.env.AZURE_STORAGE_ACCOUNT_KEY;
  if (!accountName || !accountKey) {
    throw new Error(
      "Azure Storage credentials are not configured (set AZURE_STORAGE_CONNECTION_STRING or AZURE_STORAGE_ACCOUNT_NAME + AZURE_STORAGE_ACCOUNT_KEY)",
    );
  }
  return `DefaultEndpointsProtocol=https;AccountName=${accountName};AccountKey=${accountKey};EndpointSuffix=core.windows.net`;
}

export function getContainerName(kind: BlobKind): string {
  if (kind === "images") {
    return (
      process.env.AZURE_STORAGE_IMAGES_CONTAINER ||
      process.env.AZURE_STORAGE_CONTAINER_NAME ||
      "images"
    );
  }
  return (
    process.env.AZURE_STORAGE_RESUMES_CONTAINER ||
    process.env.AZURE_STORAGE_CONTAINER_NAME ||
    "resumes"
  );
}

export function getContainerClient(kind: BlobKind): ContainerClient {
  const serviceClient = BlobServiceClient.fromConnectionString(
    getConnectionString(),
  );
  return serviceClient.getContainerClient(getContainerName(kind));
}

export async function uploadBlob(
  kind: BlobKind,
  blobName: string,
  buffer: Buffer,
  contentType: string,
): Promise<string> {
  const container = getContainerClient(kind);
  await container.createIfNotExists();
  const blockBlob = container.getBlockBlobClient(blobName);
  await blockBlob.uploadData(buffer, {
    blobHTTPHeaders: { blobContentType: contentType },
  });
  return blockBlob.url;
}

export async function downloadBlob(
  kind: BlobKind,
  blobName: string,
): Promise<{ buffer: Buffer; contentType: string }> {
  const container = getContainerClient(kind);
  const blobClient = container.getBlockBlobClient(blobName);
  const download = await blobClient.downloadToBuffer();
  const props = await blobClient.getProperties();
  return {
    buffer: download,
    contentType: props.contentType || "application/octet-stream",
  };
}
