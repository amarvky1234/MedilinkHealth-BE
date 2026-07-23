const mongoose = require("mongoose");

const doctorSchema = new mongoose.Schema({
    name: String,
    email: String,
    phone: String,
    specialization: String,
    experience: Number,
    qualification: String,
    hospital: String,
    city: String,
    consultationFee: Number,
    photo: String,
    gender: String,
})

// Indexes
doctorSchema.index({ name: 1 });
doctorSchema.index({ city: 1 });
doctorSchema.index({ specialization: 1 });
doctorSchema.index({ city: 1, specialization: 1 });

const DoctorModel = mongoose.model("doctor", doctorSchema);

module.exports = DoctorModel;