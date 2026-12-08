const multer = require('multer')
const path = require('path')

let storage = multer.diskStorage({
    destination: (req, file, cb)=>{
        cb(null, 'uploads/')
    },
    filename: (req, file,cb)=>{
        cb(null, file.filename + "_" + path.extname(file.originalname))
    }
})

const fileFilter = (req, file, cb) =>{
    if (file.mimetype.startsWith("image/")){
        cb(null, true);
    }else{
        cb(new Error("File format should be PNG,JPG,JPEG"), false)
    }
}

const upload = multer({ 
    storage: storage, 
    fileFilter: fileFilter,
});
module.exports = upload;