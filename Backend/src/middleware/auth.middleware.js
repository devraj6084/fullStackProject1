const jwt=require("jsonwebtoken");

const verifyToken=(req,res,next)=>{
    let token;
    let authHeaders=req.headers.Authorization || req.headers.authorization

    if(authHeaders && authHeaders.startsWith("Bearer")){
        token=authHeaders.split(" ")[1];
    }

    if(!token){
        return res.status(401).json({
            message:"Access Denied"
        })
    }

    try{
        let decode=jwt.verify(token,process.env.JWT_SECRET_KEY);
        req.user=decode;
        console.log("Decode of token is",req.user);
        next()
    }
    catch(err){
        return res.status(401).json({
            message:"Invalid or Expired Token"
        })
    }
}

module.exports=verifyToken
