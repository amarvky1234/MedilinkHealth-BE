const DoctorModel = require("../model/doctor.model");
const UserModel = require("../model/user.model");

const getDoctor = async (req, res) => {

    try {

        const {
            search = "",
            location = "",
            gender = "",
            experience = 0,
            fee = "",
            sortBy,
            page = 1,
            limit = 21
        } = req.query;

        const query = {};

        if (location) {
            query.city = {
                $regex: `^${location}$`,
                $options: "i"
            };
        }

        if (search) {
            query.$or = [
                {
                    name: {
                        $regex: search,
                        $options: "i"
                    }
                },
                {
                    specialization: {
                        $regex: search,
                        $options: "i"
                    }
                }
            ];
        }

        if (gender) {
            query.gender = gender;
        }

        if (experience) {
            query.experience = { $gte: Number(experience) };
        }

        if (fee === "0-500") {
            query.consultationFee = {
                $gte: 0,
                $lte: 500,
            };
        }

        if (fee === "500+") {
            query.consultationFee = {
                $gt: 500,
            };
        }

        if (fee === "1000+") {
            query.consultationFee = {
                $gt: 1000,
            };
        }

        if (fee === "1300+") {
            query.consultationFee = {
                $gt: 1300,
            };
        }

        let sort = {};

        switch (sortBy) {
            case "experienceHigh":
                sort = { experience: -1 };
                break;

            case "feeHigh":
                sort = { consultationFee: -1 };
                break;

            case "feeLow":
                sort = { consultationFee: 1 };
                break;

            default:
                sort = {};
        }

        const doctors = await DoctorModel.find(query)
            .sort(sort)
            .skip((page - 1) * limit)
            .limit(Number(limit));

        const totalDoctors = await DoctorModel.countDocuments(query);

        res.status(200).json({
            totalDoctors,
            page: Number(page),
            totalPages: Math.ceil(totalDoctors / limit),
            doctors
        });

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

};

const getDoctorById = async (req, res) => {
    try {
        const doctor = await DoctorModel.findById(req.params.id);

        if (!doctor) {
            return res.status(404).json({
                message: "Doctor not found",
            });
        }

        res.json(doctor);
    } catch (err) {
        res.status(500).json({
            message: err.message,
        });
    }
};

const searchDoctors = async (req, res) => {
    const { search = "", location = "" } = req.query;

    const query = {};

    if (search) {
        query.$or = [
            {
                name: {
                    $regex: search,
                    $options: "i",
                },
            },
            {
                specialization: {
                    $regex: search,
                    $options: "i",
                },
            },
        ];
    }

    if (location) {
        query.city = {
            $regex: `^${location}$`,
            $options: "i",
        };
    }

    const doctors = await DoctorModel
        .find(query);

    res.json({
        doctors,
    });
};


const addDoctor = async (req, res) => {
    try {
        const existingDoctor = await DoctorModel.findOne({
            userId: req.user.id,
        });

        if (existingDoctor) {
            return res.status(400).json({
                success: false,
                message: "Doctor profile already exists.",
            });
        }
        
        const doctor = new DoctorModel({
            userId: req.user.id,

            name: req.body.name,
            email: req.body.email,
            phone: req.body.phone,
            specialization: req.body.specialization,
            experience: req.body.experience,
            qualification: req.body.qualification,
            hospital: req.body.hospital,
            city: req.body.city,
            consultationFee: req.body.consultationFee,
            gender: req.body.gender,
            photo: req.file
                ? `/uploads/${req.file.filename}`
                : "",
        });

        await doctor.save();

        await UserModel.findByIdAndUpdate(
            req.user.id,
            {
                role: "doctor"
            }
        );

        res.status(201).json({
            success: true,
            message: "Doctor registered successfully",
            doctor,
        });

    } catch (err) {

        console.log(err);

        res.status(500).json({
            success: false,
            message: err.message,
        });

    }

};

const getDoctorProfile = async (req, res) => {

    try {

        const doctor = await DoctorModel.findOne({
            userId: req.user.id
        });

        if (!doctor) {

            return res.status(404).json({
                message: "Doctor profile not found"
            });

        }

        res.json({
            doctor
        });

    }

    catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

};

const updateSchedule = async (req, res) => {

    try {

        const doctor = await DoctorModel.findOne({
            userId: req.user.id
        });

        if (!doctor) {
            return res.status(404).json({
                message: "Doctor not found"
            });
        }

        doctor.workingHours = req.body.workingHours;
        doctor.slotDuration = req.body.slotDuration;
        doctor.workingDays = req.body.workingDays;
        doctor.breaks = req.body.breaks;

        await doctor.save();

        res.json({
            success: true,
            doctor
        });

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

};

module.exports = {
    getDoctor,
    getDoctorById,
    searchDoctors,
    addDoctor, 
    getDoctorProfile,
    updateSchedule,
};