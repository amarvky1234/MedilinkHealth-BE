const { getDoctor, getDoctorById } = require("../controllers/doctor.controller");

const router = require("express").Router();

router.get("/get", getDoctor);
router.get("/get/:id", getDoctorById);


module.exports = router;