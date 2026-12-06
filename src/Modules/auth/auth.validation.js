import Joi from "joi"
import { providerEnum, roleEnum } from "../../Common/Enums/role.enum.js"
import { genderEnum } from "../../Common/Enums/gender.enum.js"

export const loginSchema = {
    body: Joi.object({
        email: Joi.string().email().required(),
        password: Joi.string().min(8).regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/)
    }),
}

export const signupSchema = {
    body: loginSchema.body.append({
        firstName: Joi.string().min(3).max(30).trim().required(),
        lastName: Joi.string().min(1).max(30).trim().required(),
        phone: Joi.string().pattern(/^01[0125][0-9]{8}/),
        gender: Joi.string().valid(genderEnum.Male, genderEnum.Female).default(genderEnum.Male),
        role: Joi.string().valid(roleEnum.User, roleEnum.Admin).default(roleEnum.User),
        provider: Joi.string().valid(providerEnum.SYSTEM, providerEnum.GOOGLE, providerEnum.FACEBOOK).default(providerEnum.SYSTEM)
    })
}