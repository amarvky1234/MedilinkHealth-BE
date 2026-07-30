const oauth2Client = require("../services/googleCalendar.service");
const DoctorModel = require("../model/doctor.model");
const { google } = require("googleapis");

const connectGoogle = async (req, res) => {

    try {

        // Find the logged-in doctor's profile
        const doctor = await DoctorModel.findOne({
            userId: req.user.id
        });

        if (!doctor) {
            return res.status(404).json({
                message: "Doctor profile not found"
            });
        }

        const url = oauth2Client.generateAuthUrl({
            access_type: "offline",
            prompt: "consent",
            scope: [
                "https://www.googleapis.com/auth/calendar"
            ],

            // Pass doctor id to callback
            state: doctor._id.toString()
        });

        res.redirect(url);

    } catch (err) {

        console.log(err);

        res.status(500).json({
            message: err.message
        });

    }

};

const googleCallback = async (req, res) => {

    try {
        const code = req.query.code;
        const doctorId = req.query.state;

        const { tokens } = await oauth2Client.getToken(code);
        console.log("TOKENS:", tokens);
        oauth2Client.setCredentials(tokens);

        const doctor = await DoctorModel.findById(doctorId);

        await DoctorModel.findByIdAndUpdate(
            doctorId,
            {
                googleConnected: true,
                googleAccessToken: tokens.access_token,
                googleRefreshToken:
                    tokens.refresh_token || doctor.googleRefreshToken
            }
        );
        res.redirect("http://localhost:5173/mydoctors");
    }

    catch (err) {
        console.log(err);
        res.status(500).send(err.message);
    }

};

module.exports = {
    connectGoogle,
    googleCallback
};