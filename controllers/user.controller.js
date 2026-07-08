const UserModel = require("../model/user.model")

const addUser = async (req, res) => {
    try {
        const { email } = req.body;

        const existingUser = await UserModel.findOne({ email: email.toLowerCase().trim() });
        if (existingUser) {
            return res.status(409).json({
                msg: "Email already registered",
                isVerified: existingUser.isVerified,
            });
        }

        const user = new UserModel(req.body);
        const userdata = await user.save();
        res.status(201).json(userdata);
    } catch (err) {
        if (err.code === 11000 && err.keyPattern?.email) {
            return res.status(409).json({
                msg: "Email already registered",
            });
        }
        res.status(500).json({
            msg: "Failed to register user",
        });
    }
}

module.exports = {
    addUser,
}