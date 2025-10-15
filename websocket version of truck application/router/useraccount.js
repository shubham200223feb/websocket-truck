const express=require("express");
const router=express.Router();
const path = require("path");
const jwt= require("jsonwebtoken");
const user = require("../moduls/user");
const bcrypt = require("bcrypt");
router.get("/userlogin",async(req,res)=>{
res.sendFile(path.join(__dirname,"../public/loginuser.html"));
});
router.get("/usersignup", (req,res)=>{
    res.sendFile(path.join(__dirname,"../public/signupuser.html"));
});
router.post("/loginuser", async(req,res)=>{
    const{email,password}= req.body;
    try{
const data=await user.findOne({where:{email:email}});
if(!data){
    return res.redirect("/usersignup");
}
const comapre= await bcrypt.compare(password,data.password);
if(comapre){
    const usertoken=await jwt.sign({email:email},process.env.JWT);
    res.cookie("usertoken",usertoken)
    return res.redirect("/userdashbord");
}
    }catch(error){
        console.log("erroe while login as user",error);
    }
});
router.post("/signupuser",async(req,res)=>{
    const{email,password,phone,username}=req.body
    try{
        const data= await user.findOne({where:{email:email}});
        if(data){
            return res.redirect("/userlogin");
        }
        const newpassword=await bcrypt.hash(password,10);
        await user.create({email:email,phone:phone,username:username,password:newpassword});
         const usertoken=await jwt.sign({email:email},process.env.JWT);
    res.cookie("usertoken",usertoken)
return res.redirect("/userdashbord");
    }catch(error){
        console.log("error while crating account of user",error);
    }
})

module.exports=router;

