const { getDoctor, getDoctorById, searchDoctors, addDoctor } = require("../controllers/doctor.controller");
const upload = require("../middlewares/upload");

const router = require("express").Router();

router.get("/get", getDoctor);
router.get("/get/:id", getDoctorById);
router.get("/search", searchDoctors);
router.post("/save", upload.single("photo"), addDoctor);
module.exports = router;