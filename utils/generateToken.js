const AppointmentModel = require("../model/appointment.model");

const generateToken = async (doctorId, appointmentDate) => {

    let tokenNumber;
    let exists = true;

    while (exists) {

        tokenNumber = Math.floor(1000 + Math.random() * 9000);

        exists = await AppointmentModel.findOne({
            doctorId,
            appointmentDate,
            tokenNumber,
        });

    }

    return tokenNumber;
};

module.exports = generateToken;