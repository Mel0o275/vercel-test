import multer from "multer"
import fs from "fs"

export const multerUpload = ({destination = "profilePic", type = "image"} = {}) => {
    const storage = multer.diskStorage({
        destination: (req, file, cb) => {
            const path = `uploads/${destination}`
            if(!fs.existsSync(path)) {
                fs.mkdirSync(path, {recursive: true})
            }
            cb(null, path)
        },

        filename: (req, file, cb) => {
            cb(null, Date.now() + file.originalname)
        }
    })

    const fileFilter = (req, file, cb) => {
        const fileType = file.mimetype.split("/")[0]
        console.log(type);
        
        if(fileType == type) {
            cb(null, true)
        } else {
            cb("invalid Type", false)
        }
    }



    return multer({storage, fileFilter})
}

export const cloudUpload = ({type= "image"} ={}) => {
    const storage = multer.diskStorage({})

    const fileFilter = (req, file, cb) => {
        const fileType = file.mimetype.split("/")[0]
        console.log(type);
        
        if(fileType == type) {
            cb(null, true)
        } else {
            cb("invalid Type", false)
        }
    }

    return multer({storage, fileFilter})
}