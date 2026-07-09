const DoctorModel = require("../model/doctor.model");

const getDoctor = async (req, res) => {

    try {

        const {
            search = "",
            location = "",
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

        const doctors = await DoctorModel.find(query)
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

module.exports = {
    getDoctor,
    getDoctorById,
};