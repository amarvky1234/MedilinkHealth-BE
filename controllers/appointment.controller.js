const AppointmentModel = require("../model/appointment.model");
const DoctorModel = require("../model/doctor.model");
const UserModel = require("../model/user.model");
const sendWhatsapp = require("../utils/sendWhatsapp");
const sendSms = require("../utils/sendSms");
const generateToken = require("../utils/generateToken");
const { createCalendarEvent } = require("../services/calendarEvent.service");
const { checkDoctorAvailability } = require("../services/availability.service");
const { validateDoctorSchedule } = require("../services/scheduleValidation.service");

const bookAppointment = async (req, res) => {

    const existingAppointment = await AppointmentModel.findOne({
        doctorId: req.body.doctorId,
        userId: req.user.id,
        appointmentDate: req.body.appointmentDate,
        appointmentTime: req.body.appointmentTime,
        status: "Confirmed",
    });

    if (existingAppointment) {
        return res.status(409).json({
            success: false,
            message: "You have already booked this doctor for this date and time.",
        });
    }
    const bookingCount = await AppointmentModel.countDocuments({
        doctorId: req.body.doctorId,
        appointmentDate: req.body.appointmentDate,
        appointmentTime: req.body.appointmentTime,
        status: "Confirmed",
    });

    if (bookingCount >= 5) {
        return res.status(409).json({
            success: false,
            message: "This slot is full. Please choose another time."
        });
    }

    const tokenNumber = await generateToken(
        req.body.doctorId,
        req.body.appointmentDate
    );

    // Get doctor details
    const doctor = await DoctorModel.findById(req.body.doctorId);

    const schedule = validateDoctorSchedule(
        doctor,
        req.body.appointmentDate,
        req.body.appointmentTime
    );

    if (!schedule.success) {
        return res.status(400).json(schedule);
    }

    if (doctor.googleConnected) {
        try {
            const available = await checkDoctorAvailability(
                doctor,
                req.body.appointmentDate,
                req.body.appointmentTime
            );

            if (!available) {
                return res.status(409).json({
                    success: false,
                    message: "Doctor is not available at this time. Please choose another slot."
                });
            }
        } catch (err) {
            console.error("Availability Check Error:", err);
        }
    }

    try {
        const appointment = await AppointmentModel.create({
            doctorId: req.body.doctorId,
            userId: req.user.id,   // <-- Comes from JWT
            appointmentDate: req.body.appointmentDate,
            appointmentTime: req.body.appointmentTime,
            tokenNumber,
            status: "Confirmed"
        });

        // Get logged-in user details
        const user = await UserModel.findById(req.user.id);

        if (doctor.googleConnected) {
            try {
                const event = await createCalendarEvent(
                    doctor,
                    user,
                    appointment
                );
                appointment.googleEventId = event.id;
                await appointment.save();
            } catch (err) {
                console.log("Google Calendar Error:", err);
            }
        }

        // Send WhatsApp message
        await sendWhatsapp(

            "8825101426",
            // user.phone,
            doctor.name,
            doctor.hospital,
            req.body.appointmentDate,
            req.body.appointmentTime,
            tokenNumber,

        );

        //Send sms 
        await sendSms(
            "8825101426",
            // user.phone,
            doctor.name,
            doctor.hospital,
            req.body.appointmentDate,
            req.body.appointmentTime,
            tokenNumber,
        );

        res.status(201).json({
            msg: "Appointment booked successfully",
            appointment
        });

    }
    catch (err) {
        console.error("Booking Error:", err);
        res.status(500).json({
            msg: err.message
        });
    }

}


module.exports = {
    bookAppointment,
};