const express=require("express");
const router=express.Router();
const path = require("path");
const jwt= require("jsonwebtoken");
const transporter = require("../moduls/transport");
const bcrypt = require("bcrypt");

router.get("/logintransporter",async(req,res)=>{
res.sendFile(path.join(__dirname,"../public/transporterlogin.html"));
});
router.get("/signuptransporter", (req,res)=>{
    res.sendFile(path.join(__dirname,"../public/transportersignup.html"));
});
router.post("/transporterlogin", async(req,res)=>{
    const{email,password}= req.body;
    try{
const data=await transporter.findOne({where:{email:email}});
if(!data){
    return res.redirect("/signuptransporter");
}
const comapre= await bcrypt.compare(password,data.password);
if(comapre){
    const transportertoken= jwt.sign({email:email},process.env.JWT);
        res.cookie("transportertoken",transportertoken)
    return res.redirect("/transporterdashbord")
}
    }catch(error){
        console.log("erroe while login as user",error);
    }
});
router.post("/transportersignup",async(req,res)=>{
    const{email,password,phone,transportername}=req.body
    try{
        const data= await transporter.findOne({where:{email:email}});
        if(data){
            return res.redirect("/logintransporter");
        }
        const newpassword=await bcrypt.hash(password,10);
        await transporter.create({email:email,phone:phone,transportername:transportername,password:newpassword});
        const transportertoken= jwt.sign({email:email},process.env.JWT);
        res.cookie("transportertoken",transportertoken)
return res.redirect("/firsttime");
    }catch(error){
        console.log("error while crating account of user",error);
    }
})

module.exports=router;

