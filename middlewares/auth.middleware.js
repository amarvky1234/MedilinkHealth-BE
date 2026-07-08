const jwt = require("jsonwebtoken");

const userAutheticate = (req,res,next)=>{

    const authHeader = req.headers.authorization;

    if(!authHeader){

        return res.status(401).json({
            msg:"No Token"
        });

    }

    const token = authHeader.split(" ")[1];

    jwt.verify(token,process.env.JWT_SECRET,(err,user)=>{

        if(err){

            return res.status(403).json({
                msg:"Invalid Token"
            });

        }

        req.user=user;

        next();

    });

}

module.exports=userAutheticate;