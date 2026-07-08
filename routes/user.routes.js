const { addUser } = require("../controllers/user.controller");

const router = require("express").Router();

router.post("/save", addUser);

module.exports = router;