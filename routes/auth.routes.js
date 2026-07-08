const { checkUserAuth } = require("../controllers/auth.controller");

const router = require("express").Router();


router.post("/login", checkUserAuth)

module.exports = router;