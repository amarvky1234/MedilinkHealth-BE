const mongoose = require("mongoose");

const doctorSchema = new mongoose.Schema({
    name: String,
    email: String,
    phone: String,
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        required: true,
        unique: true
    },
    specialization: String,
    experience: Number,
    qualification: String,
    hospital: String,
    city: String,
    consultationFee: Number,
    photo: String,
    gender: String,

    workingHours: {
        start: {
            type: String,
            default: "09:00"
        },
        end: {
            type: String,
            default: "18:00"
        }
    },

    slotDuration: {
        type: Number,
        default: 30
    },

    workingDays: {
        type: [String],
        default: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday"
        ]
    },

    breaks: [
        {
            start: String,
            end: String
        }
    ],

    googleConnected: {
        type: Boolean,
        default: false
    },
    googleAccessToken: {
        type: String,
        default: ""
    },
    googleRefreshToken: {
        type: String,
        default: ""
    },
    googleCalendarEmail: {
        type: String,
        default: ""
    }
})

// Indexes
doctorSchema.index({ name: 1 });
doctorSchema.index({ city: 1 });
doctorSchema.index({ specialization: 1 });
doctorSchema.index({ city: 1, specialization: 1 });

const DoctorModel = mongoose.model("doctor", doctorSchema);

module.exports = DoctorModel;