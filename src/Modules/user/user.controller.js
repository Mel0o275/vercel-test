import { roleEnum } from "../../Common/Enums/role.enum.js"
import { TokenType } from "../../Common/Enums/tokenType.enum.js"
import cloudinary from "../../Common/Utils/cloudinary/cloudinary.utils.js"
import { successResponse } from "../../Common/Utils/Response/success.response.js"
import { authenticationMiddleware } from "../../Middleware/authentication.middleware.js"
import { authorizationMiddleware } from "../../Middleware/authoriztion.middleware.js"
import { cloudUpload, multerUpload } from "../../Middleware/fileUpload.middleware.js"
import * as userService from "./user.service.js"
import {Router} from "express"
const router = Router()

router.get("/profile",authenticationMiddleware(), async(req, res) => {
    const result = await userService.profile(req.user)
    successResponse({
        res,
        data: result,
        message: "Users Retreived successfully"
    })
})

router.post("/rotate-token",authenticationMiddleware(TokenType.REFRESH), async(req, res) => {
    console.log(`Hello`);
    
    const result = await userService.rotateToken(req.user, `${req.protocol}://${req.host}`)
    successResponse({
        res,
        data: result,
        message: "Users Genrated Tokens successfully"
    })
})


router.post("/test", multerUpload({destination: "coverPic", type: "image"}).single("img"),(req, res) => {
    const baseUrl = `${req.protocol}://${req.host}`
    const fullPath = `${baseUrl}/${req.file.path.replace(/\\/g, "/")}`
    console.log(fullPath);
    req.file.fullPath = fullPath
        successResponse({
        res,
        data: req.file,
        message: "Users Genrated Tokens successfully"
    })
})

router.post("/array", multerUpload({}).array("imgs", 3),(req, res) => {
        const baseUrl = `${req.protocol}://${req.host}`

        const result = req.files.map((file) =>{
            const fullPath = `${baseUrl}/${file.path.replace(/\\/g, "/")}` 
            return {
                ...file,
                fullPath
            }
        })
        successResponse({
        res,
        data: result,
        message: "Users Genrated Tokens successfully"
    })
})

router.post("/fields", multerUpload().fields([
    {name: "img", maxCount: 2},
    {name: "cv", maxCount: 1}
]),(req, res) => {
        

        
        successResponse({
        res,
        data: req.files,
        message: "Users Genrated Tokens successfully"
    })
})

router.post("/testCloud", cloudUpload().single("img"),async(req, res) => {

    const result = await cloudinary.uploader.upload(req.file.path, {
        folder: "saraha"
    })
    console.log(result);
    
        successResponse({
        res,
        data: req.file,
        message: "Users Genrated Tokens successfully"
    })
})

router.delete("/deleteProfilePic", authenticationMiddleware(),async(req, res) => {

    const result = await userService.deleteProfilePic(req.user)
    
        successResponse({
        res,
        data: result,
        message: "Users Genrated Tokens successfully"
    })
})

export default router