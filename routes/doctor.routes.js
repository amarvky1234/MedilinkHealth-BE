const { getDoctor } = require("../controllers/doctor.controller");

const router = require("express").Router();

router.get("/get", getDoctor);
router.get("/getdoc", getDoctor);


module.exports = router;