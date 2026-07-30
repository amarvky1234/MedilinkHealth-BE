const mongoose = require("mongoose");

const appointmentSchema = new mongoose.Schema({

    doctorId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Doctor",
        required:true
    },

    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },

    appointmentDate:{
        type:String,
        required:true
    },

    appointmentTime:{
        type:String,
        required:true
    },
    tokenNumber: {
        type: Number,
        required: true,
    },
    status:{
        type:String,
        default:"Confirmed"
    },
    googleEventId: {
        type: String,
        default: ""
    },

},{timestamps:true});

const AppointmentModel = mongoose.model("appointment", appointmentSchema);

module.exports = AppointmentModel;