const cloudinary = require("../config/cloudinary");

const uploadToCloudinary = async (filepath) => {
  try {
    const upload = await cloudinary.uploader.upload(filepath);
    return {
        url: upload.secure_url,
        public_id: upload.public_id
    }
  } catch (error) {
    console.error("Error while uploading to cloudinary",error);
    throw new Error("Error while uploading to cloudinary");
  }
};

module.exports = { uploadToCloudinary }