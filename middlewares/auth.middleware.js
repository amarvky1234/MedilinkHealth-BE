const jwt = require("jsonwebtoken");

const userAutheticate = (req, res, next) => {
    // console.log(req.headers);
    // console.log(req.query);
    let token = "";

    const authHeader = req.headers.authorization;

    if (authHeader) {
        token = authHeader.split(" ")[1];
    } else if (req.query.token) {
        token = req.query.token;
    }
    if (!token) {
        return res.status(401).json({
            msg: "No Token"
        });
    }

    jwt.verify(token, process.env.JWT_SECRET, (err, user) => {

        if (err) {

            return res.status(403).json({
                msg: "Invalid Token"
            });

        }

        req.user = user;

        next();

    });

}

module.exports = userAutheticate;