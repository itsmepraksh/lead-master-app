const express = require('express');
const userModel = require('../models/user.model');
const router = express.Router();


router.get('/', (req, res) => {
    res.send("hello kanhaji")
})

router.post('/', async (req, res) => {
    const { email, password } = req.body;
    let user = await userModel.findOne({ email: email });

    console.log(user)

    if(!user) return res.status(401).json({ error: "Invalid credentials" });

    if(user.password === password){
        res.json({message : "Login Successfull", user: user});
    }else{
        res.status(401).json({error:"Invalid credentials"})
    }

})


//register-part



module.exports = router;