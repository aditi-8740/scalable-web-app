const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require('jsonwebtoken');
const User = require("../models/User");  //User is the model we created

const router = express.Router();

//LOGIN
router.post("/login", async (req, res)=>{
    try {
        const {email, password} = req.body;

        //1. Check if user exists
        const user = await User.findOne({email: email});
        if(!user){
            return res.status(400).json({message: "Invalid email or password"});
        }

        //2. compare password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) { //password not matched
            return res.status(400).json({message: "Invalid email or password"});
        }

        //3. Generate token
        const token = jwt.sign(
            {id: user._id},
            process.env.JWT_SECRET,
            {expiresIn: "1d"}
        );

        res.json({
            _id: user._id,
            name: user.name,
            email: user.email,
            token
        });
        
    } catch (error) {
        console.log(error);
        res.status(500).json({message: error.essage});
    }
});

//REGISTER
router.post('/register', async (req, res ) => {
    try {
        console.log(req.body);
        const {name, email, password} = req.body;

        // 1. check if user already exists
        const userExists = await User.findOne({email: email});
        if (userExists) {
            return res.status(400).json({message: "User already exists"});
        }
        //2. Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        //3. create user in mongoDB
        const user = await User.create({
            name: name,
            email: email,
            password: hashedPassword
        });

        //4. Generate JWT token 
        const token = jwt.sign( //create token  jwt.sign(payload, secret, options)
            {id: user._id},     //payload:- this is the data we want to store inside token.
            process.env.JWT_SECRET,
            {expiresIn: "1d"}
        )

        res.status(201).json({ //sends token to frontend  
            _id: user._id,     // and Frontend will: Store token 
            name: user.name,   //(usually in localStorage or cookie) Send it in future requests
            email: user.email,
            token,
        });
        //For protected routes → token sent in header
    }catch(error){
        console.log(error);
        res.status(500).json({message: "Server Error"});
    }



})

module.exports = router;

// JWT = JSON Web Token
// It is basically a secure digital ID card for a user.
// After login/register:
// Server creates token
// Sends token to frontend
// Frontend sends token in future requests
// Server verifies token
// That’s how authentication works
