import {v2 as claudinary} from "cloudinary";
import fs from "fs";
claudinary.config({
    claud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
})          
const uploadOnCloudinary = async (localFilePath) => {
    try {
        if(!localFilePath) return null;
        // upload file on cloudinary
        const respose = await cloudinary.uploader.upload(localFilePath,{ resource_type: "auto"})
        // file has been upladed successfully
        console.log("file has been upladed successfully on cloudinary", respose.url);
        return url
    } catch (error) {
        fs.unlinkSync(localFilePath) // remove the locally saved temporary files as the upload operation got failed
        return null;    
    }    
}
export {uploadOnCloudinary}