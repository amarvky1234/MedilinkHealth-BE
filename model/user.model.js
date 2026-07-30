const mongoose = require("mongoose");

const userSchema = mongoose.Schema({
    name: String,
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true,
    },
    phone: {
        type: String,
        required: true,
        unique: true,
        match: [/^[6-9]\d{9}$/, "Please enter a valid Indian mobile number"],
    },
    password: String,
    isVerified: {
        type: Boolean,
        default: false,
    },
    role: {
        type: String,
        enum: ["user", "doctor"],
        default: "user"
    }
})

const UserModel = mongoose.model("userdetail", userSchema);

module.exports = UserModel;