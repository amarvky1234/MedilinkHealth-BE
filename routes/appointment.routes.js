const { bookAppointment } = require("../controllers/appointment.controller");
const userAutheticate = require("../middlewares/auth.middleware");

const router = require("express").Router();

router.post("/book",userAutheticate, bookAppointment);

module.exports = router;