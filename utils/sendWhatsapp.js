const twilio = require("twilio");

const client = twilio(
    process.env.TWILIO_ACCOUNT_SID,
    process.env.TWILIO_AUTH_TOKEN
);

const sendWhatsapp = async (
    phone,
    doctor,
    hospital,
    date,
    time
) => {

    await client.messages.create({

        from: process.env.TWILIO_WHATSAPP_NUMBER,

        to: `whatsapp:${phone}`,

        body: `✅ Appointment Confirmed

                Doctor: ${doctor}

                Hospital: ${hospital}

                Date: ${date}

                Time: ${time}

                Thank you for booking with us.`

    });

}

module.exports = sendWhatsapp;