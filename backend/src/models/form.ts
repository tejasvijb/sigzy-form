import mongoose from "mongoose";

const Schema = mongoose.Schema;

const formSchema = new Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    age: Number,
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

const UserForm = mongoose.model("UserForm", formSchema);

export default UserForm;
