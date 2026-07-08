const nodemailer = require("nodemailer");
require("dotenv").config();

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL,
    pass: process.env.APP_PASSWORD,
  },
});

const UserModel = require("../model/user.model");
const otpStore = require ("../otpStore");

const sendOTP = async (req, res) => {
  try {
    const { email } = req.body;

    const user = await UserModel.findOne({ email: email.toLowerCase().trim() });
    if (!user) {
      return res.status(404).json({
        msg: "User not found",
      });
    }

    if (user.isVerified) {
      return res.status(400).json({
        msg: "Email already verified",
      });
    }

    // Generate 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000);

    otpStore[email] = {
        otp,
        expiresAt: Date.now() + 5 * 60 * 1000, 
    }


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

    res.status(200).json({
      msg: "OTP sent successfully",
      isSent: true,
      otp, // remove in production
    });
  } catch (err) {
    res.status(500).json({
      msg: "Failed to send OTP",
    });
  }
}

const verifyOTP = async (req, res) => {
    const { email, otp } = req.body;

    const record = otpStore[email];

    if (!record) {
        return res.status(400).json({
            msg: "OTP not found",
        });
    }

    if (Date.now() > record.expiresAt) {
        delete otpStore[email];

        return res.status(400).json({
            msg: "OTP expired",
        });
    }

    if (record.otp != otp) {
        return res.status(400).json({
            msg: "Invalid OTP",
        });
    }

    const user = await UserModel.findOne({ email });
    if (!user) {
        return res.status(404).json({
            msg: "User not found",
        });
    }

    user.isVerified = true;
    await user.save();

    delete otpStore[email];

    return res.json({
        msg: "Email verified successfully",
        isVerified: true,
    });
}

module.exports = {
    sendOTP,
    verifyOTP,
}

