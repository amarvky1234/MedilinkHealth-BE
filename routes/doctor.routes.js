const { getDoctor, getDoctorById, 
        searchDoctors, addDoctor, 
        getDoctorProfile, updateSchedule } = require("../controllers/doctor.controller");
const userAutheticate = require("../middlewares/auth.middleware");
const upload = require("../middlewares/upload");

const router = require("express").Router();

router.get("/get", getDoctor);
router.get("/get/:id", getDoctorById);
router.get("/search", searchDoctors);
router.post("/save",userAutheticate, upload.single("photo"), addDoctor);
router.get(
    "/profile",
    userAutheticate,
    getDoctorProfile,
);
router.put(
    "/schedule",
    userAutheticate,
    updateSchedule
);

module.exports = router;