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
    password: String,
    isVerified: {
        type: Boolean,
        default: false,
    },
})

const UserModel = mongoose.model("userdetail", userSchema);

module.exports = UserModel;