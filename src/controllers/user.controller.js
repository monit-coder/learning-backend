import {asyncHandler} from "../utils/asyncHandeler.js";


const registerUser = asyncHandler (async (req , res)=>{
    res.status(200).json({
        message: "monit dhameliya"
    })
})

export {registerUser}    