const {user} = require("../schemas/schema")
const db = require("../database/database")
const { eq } = require("drizzle-orm")
const bcrypt = require("bcrypt")
const  jwt  = require("jsonwebtoken")
const signup = async (req,res)=>{
    const {username,email,password} = req.body
    console.log({username,email,password})
    if(!username || !email ||!password){
        res.status(404).json({
            Message:`All fields are Required`
        })
    }
    const checkExistingUser = await db.select().from(user).where(eq(user.email,email))
    if(checkExistingUser.length > 0){
        res.status(404).json({
            Message:`User with the email:${email} already exists. Login`
        })
    }
    const salt = await bcrypt.genSalt(10)
    const hash = await bcrypt.hash(password,salt)
    const insert = await db.insert(user).values({username,email,password:hash})
    res.status(201).json({
        Message:"User Registered Successfully"
    })
}
const signin = async (req,res)=>{
    const {email,password} = req.body;
    const checkEmail = await db.select().from(user).where(eq(user.email,email))
    if(checkEmail.length === 0){
        res.status(200).json({
            Message:"Register to Login"
        })
    }
    const passwordValidation = await bcrypt.compare(password,checkEmail[0].password);
    if(!passwordValidation){
        res.status(200).json({
            Message:"Entered the Wrong Password"
        })
    }
    const token = jwt.sign({id:checkEmail[0].id,email:checkEmail[0].email},process.env.SECRET_KEY,{expiresIn : "15m"})
    console.log(token)
    res.status(200).json({
        Messag : "Login Successfull",
        Token : token
    })
}
module.exports = {signup,signin}