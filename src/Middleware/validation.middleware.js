import { BadRequestError } from "../Common/Exceptions/error.exception.js"

export const validationMiddleware = (schema) => {
    return (req, res, next) => {
        let errors = []
        for (const key of Object.keys(schema)) {
            const {value, error} = schema[key].validate(req[key], {abortEarly: false})
            if(error) {
                const result = error.details.map((err) => {
                    return {
                        key,
                        message: err.message,
                        path: err.path
                    }
                })
                errors.push(result)
            }
            console.log(value)
            req[key] = value
        }

        if(errors.length) {
            throw BadRequestError({
            message: "VAlidation errors",
            options: { cause: { status: 400, errors } }
        })
        }

        next()
    }
}