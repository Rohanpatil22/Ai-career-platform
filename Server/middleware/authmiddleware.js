import jwt from 'jsonwebtoken';
import User from '../models/User.js'

export const authMiddleware = async (req, res, next) => {
    
    let token = req.cookies.token;
    if(token)
    {
    try{
        

        const decoded= jwt.verify(token,process.env.JWT_SECRET);

        req.user= await User.findById(decoded.userId).select('-password');
        next();
    }
    catch(err)
    {
        res.status(401).json({message: 'Not authorized, token failed'});
    }

    if(!token)
    {
        res.status(401).json({message: 'Not authorized, no token'});    
    }

}
else{

    return res.status(401).json({
        message: "Not authorized, no token",
      });
}

}