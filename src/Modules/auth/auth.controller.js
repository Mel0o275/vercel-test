import { successResponse } from "../../Common/Utils/Response/success.response.js"
import { validationMiddleware } from "../../Middleware/validation.middleware.js"
import * as authService from "./auth.service.js"
import {Router} from "express"
import { signupSchema } from "./auth.validation.js"
import { cloudUpload } from "../../Middleware/fileUpload.middleware.js"
const router = Router()

router.post("/signup",validationMiddleware(signupSchema), cloudUpload().single("img"), async(req, res) => {
    const result = await authService.signup(req.body, req.file)
    successResponse({
        res,
        data: result,
        message: "User Created Successfully",
        status: 201
    })
})

router.post("/login", async(req, res) => {
    const result = await authService.login(req.body, 
        `${req.protocol}://${req.host}`
    )
    successResponse({
        res,
        data: result,
        message: "User Logged in Successfully",
        status: 200
    })
})

router.post("/google", async(req, res) => {
    const result = await authService.loginAndSignupWithGoogle(req.body, 
        `${req.protocol}://${req.host}`
    )
    successResponse({
        res,
        data: result,
        message: "User created Successfully",
        status: 200
    })
})

router.post("/facebook", async(req, res) => {
    const result = await authService.loginAndSignupWithFacebook(req.body, 
        `${req.protocol}://${req.host}`
    )
    successResponse({
        res,
        data: result,
        message: "User created Successfully",
        status: 200
    })
})


export default router