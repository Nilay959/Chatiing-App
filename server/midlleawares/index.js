const jwt = require('jsonwebtoken');

async function jwtAuthMidlleware (req,res,next) {
    const myHeaders = req.headers;
    const token = myHeaders.authorization//.split(" ")[1];
    // console.log("Headers => ",myHeaders);
    // console.log("token == > ",token);
    if(!token){
        return res.json({
            message:"Token not found"
        })
    }
    try{
        const isVerified = jwt.verify(token,process.env.JWT_SECRET);
        // console.log(isVerified);
        if(!isVerified){
            return res.json({
                message:"Token does not match"
            })
        }
        // res.json({
        //     message:"Token verified"
        // })
        req.jwtPayload = isVerified;
        next();
    }catch(err){
        return res.json({
            message:"Unauthorized"
        })
    }
};

 function generateToken(payload){
    // console.log(payload);
    return jwt.sign(payload,process.env.JWT_SECRET,{expiresIn:'1d'});
}

module.exports = {
    jwtAuthMidlleware,
    generateToken
}