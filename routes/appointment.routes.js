const { bookAppointment } = require("../controllers/appointment.controller");

const router = require("express").Router();

router.post("/book", bookAppointment);

module.exports = router;