import { NotFoundException } from "../../Common/Exceptions/error.exception.js";
import { decryptData } from "../../Common/security/decruption.security.js"
import { createTokenCredintials, generateToken, verifyToken } from "../../Common/security/token.security.js"
import cloudinary from "../../Common/Utils/cloudinary/cloudinary.utils.js";
import { ACCESS_TOKEN_EXPIRE_TIME, REFRESH_TOKEN_EXPIRE_TIME, USER_ACCESS_JWT_SECRET_KEY, USER_REFRESH_JWT_SECRET_KEY } from "../../Config/config.js"
import { UserModel } from "../../DB/Models/user.model.js";


export const profile = async (user) => {
    let decryptedPhone = null;

    if (user.phone) {
        decryptedPhone = await decryptData(user.phone);
    }

    return {
        ...user.toObject(),
        phone: decryptedPhone
    };
}

export const rotateToken = async (user, issuer) => {

    const { token, refreshToken } = await createTokenCredintials(user, issuer)

    return { token, refreshToken }
}

export const deleteProfilePic = async (user) => {
    const userExist = await UserModel.findById(user._id)

    if (!userExist) {
        throw NotFoundException({
            message: "User Not Found"
        })
    }

    await cloudinary.uploader.destroy(userExist.profilePic.public_id, userExist.profilePic.secure_url)
    userExist.profilePic = null
    await userExist.save()
    return userExist
}
