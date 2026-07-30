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
    time,
    tokenNumber,
) => {

    const formattedPhone = phone.startsWith("+")
    ? phone
    : `+91${phone}`;

    return await client.messages.create({

        from: process.env.TWILIO_SMS_NUMBER,
        to: formattedPhone,
        body: `Appointment Confirmed

            Doctor: ${doctor}
            Hospital: ${hospital}
            Date: ${date}
            Time: ${time}
            TokenNo: ${tokenNumber}

            Thank you for booking with us.`

    });

}

module.exports = sendSms;