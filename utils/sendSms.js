const twilio = require("twilio");

const client = twilio(
    process.env.TWILIO_ACCOUNT_SID,
    process.env.TWILIO_AUTH_TOKEN
);

const sendSms = async (
    phone,
    doctor,
    hospital,
    date,
    time
) => {

    return await client.messages.create({

        from: process.env.TWILIO_SMS_NUMBER,

        to: phone,

        body: `Appointment Confirmed

            Doctor: ${doctor}
            Hospital: ${hospital}
            Date: ${date}
            Time: ${time}

            Thank you for booking with us.`

    });

}

module.exports = sendSms;