import mongoose from "mongoose";

export default async function connectDB() {
    const url = process.env.MONGO_URI as string;
    console.log("url", url);

    try {
        await mongoose.connect(url);
        console.log("db connected");
    } catch (error) {
        console.log(error);
    }
}
