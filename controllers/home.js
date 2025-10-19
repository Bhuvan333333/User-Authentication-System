require("dotenv").config()
const express = require("express");
const jwt = require("jsonwebtoken");

const home = async (req,res)=>{
    try{
        const token = req.header("Authorization")
        if(!token){
            res.status(400).json({
                Message : "No token"
            })
        }
    console.log(token)
    const split = token.split(" ")[1];
    console.log(split)
    const verifyToken = jwt.verify(split,process.env.SECRET_KEY)
    if(!verifyToken){
        res.status(400).json({
            Message: "Wrong Token"
        })
    }
    console.log(verifyToken)
    req.userInfo = verifyToken
    res.status(200).json({
        Message : "Token Verifyed Success",
        data : verifyToken,
        welcome: "Welcome to the Home Page"
    })
} catch(error){
    res.status(400).json({
        Message:"Something went wrong . Pleae try again",
    })
}
}

module.exports = home