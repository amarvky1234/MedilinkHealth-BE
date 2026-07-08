const { sendOTP, verifyOTP } = require("../controllers/otp.controller");

const router = require("express").Router();

router.post("/sendotp", sendOTP);

router.post("/verifyotp", verifyOTP);

module.exports = router;