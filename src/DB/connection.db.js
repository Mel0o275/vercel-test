import mongoose from "mongoose";
import { MONGO_URI } from "../Config/config.js";

export const connectDB = async () => {
    try {
        await mongoose.connect(MONGO_URI)
        console.log(`DB connected successfully`);

    } catch (error) {
        console.error("DB can't connect");
        console.error("Error name:", error.name);
        console.error("Error message:", error.message);
        throw error;
    }
}