import User from '../models/User.js';


export const getUserProfile= async (req,res) => {

try{

    const user=await User.findById(req.user._id).select('name email createdAt');
    if(!user)
    {
        return res.status(404).json({message:"User not found"});
    }

    res.status(200).json({
        id:user._id,
        name:user.name,
        email:user.email,
        createdAt:user.createdAt
    })

}catch(err){

    res.status(500).json({message:'Server Error'});

}
}
