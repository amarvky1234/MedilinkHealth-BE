const AppointmentModel = require("../model/appointment.model");

const bookAppointment = async (req, res) => {

    try {

        const appointment = await AppointmentModel.create({

            doctorId: req.body.doctorId,

            userId: req.user.id,   // <-- Comes from JWT

            appointmentDate: req.body.appointmentDate,

            appointmentTime: req.body.appointmentTime,

            status: "Confirmed"

        });

        res.status(201).json({

            msg: "Appointment booked successfully",

            appointment

        });

    }
    catch (err) {

        res.status(500).json({

            msg: err.message

        });

    }

}


module.exports = {
   bookAppointment,
};