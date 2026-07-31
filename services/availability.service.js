const { google } = require("googleapis");
const oauth2Client = require("./googleCalendar.service");
const convertTo24Hour = require("../utils/timeConverter");

const checkDoctorAvailability = async (
    doctor,
    appointmentDate,
    appointmentTime
) => {

    oauth2Client.setCredentials({
        access_token: doctor.googleAccessToken,
        refresh_token: doctor.googleRefreshToken,
    });

    const calendar = google.calendar({
        version: "v3",
        auth: oauth2Client,
    });

    

    const time24 = convertTo24Hour(appointmentTime);

    const start = new Date(
        `${appointmentDate}T${time24}:00`
    );

    const end = new Date(start);

    end.setMinutes(
        end.getMinutes() + doctor.slotDuration
    );

    const response = await calendar.freebusy.query({
        requestBody: {
            timeMin: start.toISOString(),
            timeMax: end.toISOString(),
            items: [
                {
                    id: "primary"
                }
            ]
        }

    });

    const busySlots =
        response.data.calendars.primary.busy;
    return busySlots.length === 0;
};

module.exports = {
    checkDoctorAvailability
};