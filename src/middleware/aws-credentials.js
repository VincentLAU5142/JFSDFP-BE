const { S3 } = require("@aws-sdk/client-s3");
require("dotenv").config();

const s3 = new S3({
  region: process.env.AWS_REGION,
});

async function uploadFile(params) {
  try {
    const data = await s3.putObject(params);
    const encodedKey = params.Key.split("/").map(encodeURIComponent).join("/");
    const publicBaseUrl = (
      process.env.AWS_S3_PUBLIC_URL ||
      `https://${params.Bucket}.s3.${process.env.AWS_REGION}.amazonaws.com`
    ).replace(/\/$/, "");
    data.imageUrl = `${publicBaseUrl}/${encodedKey}`;
    return data;
  } catch (err) {
    console.error("Error uploading file", err);
    throw err;
  }
}

module.exports = { s3, uploadFile };
