const AppointmentModel = require("../model/appointment.model");
const DoctorModel = require("../model/doctor.model");
const UserModel = require("../model/user.model");
const sendWhatsapp = require("../utils/sendWhatsapp");
const sendSms = require("../utils/sendSms");

const bookAppointment = async (req, res) => {

    try {

        const appointment = await AppointmentModel.create({

            doctorId: req.body.doctorId,
            userId: req.user.id,   // <-- Comes from JWT
            appointmentDate: req.body.appointmentDate,
            appointmentTime: req.body.appointmentTime,
            status: "Confirmed"
        });

        // Get doctor details
        const doctor = await DoctorModel.findById(req.body.doctorId);

        // Get logged-in user details
        const user = await UserModel.findById(req.user.id);

        // Send WhatsApp message
        await sendWhatsapp(
            "+918825101426",
            // user.phone,
            doctor.name,
            doctor.hospital,
            req.body.appointmentDate,
            req.body.appointmentTime

        );

        //Send sms 
        await sendSms(
            "+918825101426",
            doctor.name,
            doctor.hospital,
            req.body.appointmentDate,
            req.body.appointmentTime
        );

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