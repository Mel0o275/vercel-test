import Joi from "joi"

const schema = Joi.object({
    password: Joi.string().required(),
    confirmPassword: Joi.valid(Joi.ref("password")).required()
})

const input = {
    password: "12",
    confirmPassword: "12" 
}

const { value, error } = schema.validate(input, { abortEarly: false })

const errorFormate = error?.details.map((err) => {
    return {
        message: err.message,
        path: err.path
    }
})

if (error) {
    console.log(errorFormate);
    // console.log(error);

} else {
    console.log(value);

}
