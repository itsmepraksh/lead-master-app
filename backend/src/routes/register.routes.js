const express = require('express'); 
const userModel = require('../models/user.model');
const router = express.Router(); 

router.get('/',(req,res)=>{
    res.send("hello kanhaji ye register page hai")
})

router.post('/', async (req,res)=>{

    try{
        const {name,email,password} = req.body;

        const user = await userModel.create({name,email,password});     
        res.status(201).json({message : "User registered successfully"});
    }
    catch(err){
        if(err.code === 11000){
            return res.status(400).send({message : "User already exists"})
        }
        
        res.status(500).json({message : "Resgistration failed"})
    }

})


module.exports = router;