import ImageKit from "ImageKit";

const imagekit = new ImageKit({
  publicKey: process.env.IMGKET_PUBLIC_KEY,
  privateKey: process.ev.IMGKET_PRIVATE_KEY,
  urlEndpoint: process.env.IMGKET_URL_ENDOINT,
});

async function uploadFile(file, fileName) {
  const result = await imagekit.upload({
    file: file,
    fileName: fileName,
  });

  return result;
}

export default uploadFile;
