const express = require("express");
const app = express();

require("dotenv").config();
// console.log("Google Client ID:", process.env.GOOGLE_CLIENT_ID);
// console.log("Redirect URI:", process.env.GOOGLE_REDIRECT_URI);

const cors = require("cors");
const dbConnect = require("./db");
dbConnect();

const userRouter = require("./routes/user.routes");
const otpRouter = require("./routes/otp.routes");
const authRouter = require("./routes/auth.routes")
const doctorRouter = require("./routes/doctor.routes");
const appointmentRoouter = require("./routes/appointment.routes");
const googleRouter = require("./routes/google.routes");
const { use } = require("react");

//for upload images
const path = require("path");
app.use("/uploads", express.static(path.join(__dirname, "uploads")));


app.use(cors());
app.use(express.urlencoded({extended: false}));
app.use(express.json());
app.use(express.static(__dirname + "/public"));

app.use("/user", userRouter);
app.use("/otp", otpRouter);
app.use("/auth", authRouter);
app.use("/doctor", doctorRouter);
app.use("/appointment", appointmentRoouter);
app.use("/google",googleRouter);

app.listen(3300, () => {
    console.log("Server running on port 3300");
});

