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
    time,
    tokenNumber
) => {

    const formattedPhone = phone.startsWith("+")
    ? phone
    : `+91${phone}`;

    await client.messages.create({

        from: process.env.TWILIO_WHATSAPP_NUMBER,

        to: `whatsapp:${formattedPhone}`,

        body: `✅ Appointment Confirmed

                Doctor: ${doctor}
                Hospital: ${hospital}
                Date: ${date}
                Time: ${time}
                Token Number: ${tokenNumber}

                Thank you for booking with us.`
    });

}

module.exports = sendWhatsapp;