const { google } = require("googleapis");
const oauth2Client = require("./googleCalendar.service");
const convertTo24Hour = require("../utils/timeConverter");

const createCalendarEvent = async (
    doctor,
    patient,
    appointment
) => {

    oauth2Client.setCredentials({
        access_token: doctor.googleAccessToken,
        refresh_token: doctor.googleRefreshToken,
    });

    const calendar = google.calendar({
        version: "v3",
        auth: oauth2Client,
    });

    // Date selected by patient
    const appointmentDate = appointment.appointmentDate;

    // Time selected by patient
    const appointmentTime = appointment.appointmentTime;

    // Convert to Date object
    const appointmentTime24 = convertTo24Hour(
        appointmentTime
    );

    const start = new Date(
        `${appointmentDate}T${appointmentTime24}:00`
    );

    // Appointment duration = slot duration
    const end = new Date(start);
    end.setMinutes(
        end.getMinutes() + doctor.slotDuration
    );

    const event = {
        summary: `Appointment - ${patient.name}`,
        location: doctor.hospital,
        description: `
            Doctor : ${doctor.name}
            Patient : ${patient.name}
            Phone : ${patient.phone}
        `,

        start: {
            dateTime: start.toISOString(),
            timeZone: "Asia/Kolkata"
        },

        end: {
            dateTime: end.toISOString(),
            timeZone: "Asia/Kolkata"
        }
    };

    const response = await calendar.events.insert({
        calendarId: "primary",
        requestBody: event

    });
    return response.data;

};

module.exports = {
    createCalendarEvent
};