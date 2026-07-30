const UserModel = require("../model/user.model");
const jwt = require("jsonwebtoken");
const otpStore = require("../otpStore");
const nodemailer = require("nodemailer");
require("dotenv").config();

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL,
        pass: process.env.APP_PASSWORD,
    },
});

const sendOtpMail = async (email, otp) => {
    await transporter.sendMail({
        from: process.env.EMAIL,
        to: email,
        subject: "OTP Verification",
        html: `
            <h2>Email Verification</h2>
            <p>Your OTP is:</p>
            <h1>${otp}</h1>
            <p>This OTP is valid for 5 minutes.</p>
        `,
    });
};

const checkUserAuth = async (req, res) => {
    const { email, password, otp } = req.body;

    let user = null;

    if (otp) {
        const record = otpStore[email];

        if (!record) {
            return res.status(400).send({ msg: "failed" });
        }

        if (Date.now() > record.expiresAt) {
            delete otpStore[email];
            return res.status(400).send({ msg: "failed" });
        }

        if (record.otp != otp) {
            return res.status(400).send({ msg: "failed" });
        }

        delete otpStore[email];
        user = await UserModel.findOne({ email });
    } else {
        user = await UserModel.findOne({
            email,
            password,
        });

        if (user && !user.isVerified) {
            const pendingOtp = Math.floor(100000 + Math.random() * 900000);
            otpStore[email] = {
                otp: pendingOtp,
                expiresAt: Date.now() + 5 * 60 * 1000,
            };

            try {
                await sendOtpMail(email, pendingOtp);
            } catch (error) {
                console.log(error);
            }

            return res.status(403).send({
                msg: "Email OTP verification pending",
                requiresOtp: true,
            });
        }
    }

    if (!user) {
        return res.send({
            msg: "failed"
        });
    }

    const token = jwt.sign(
        {
            id: user._id,
            email: user.email
        },
        process.env.JWT_SECRET,
        {
            expiresIn: "1d"
        }
    );

    res.send({
        msg: "success",
        token,
        role: user.role,
    });
}

module.exports = {
    checkUserAuth,
}