 
const express = require('express');
const router = express.Router();


router.post('/',(req,res)=>{
    const {username , email} = req.body;
    let obj = {
        username,email
    }

    res.json({
        message:"hello exam route",
        user_data:obj
    })

})
 
module.exports = router;