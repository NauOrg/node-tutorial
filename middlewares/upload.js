import multer from "multer"

import path from "path"

const storage=multer.diskStorage({
    destination:(req,file,cb)=>{
        cb(null,"uploads/")
    },
    filename:(req,file,cb)=>{
        cb(null,`${Date.now()}-${file.originalname}`)
    },
})

const allowedTypes = ["image/jpeg", "image/png", "image/webp","text/plain"];

const fileFilter=(req,file,cb)=>{
    if (allowedTypes.includes(file.mimetype)){
        cb(null,true)
    }else{
        cb(new Error(`Only ${allowedTypes} allowed!`),false)
    }
}

const upload=multer({
    storage,
    limits:{
        fileSize:2*1024*1024,
    },
    fileFilter,
})

export default upload;