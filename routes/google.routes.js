const router = require("express").Router();

const {
    connectGoogle,
    googleCallback
} = require("../controllers/google.controller");
const userAutheticate = require("../middlewares/auth.middleware");

router.get("/connect",userAutheticate, connectGoogle);

router.get("/callback", googleCallback);

module.exports = router;