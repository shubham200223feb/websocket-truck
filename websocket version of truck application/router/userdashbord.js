const express=require("express");
const router=express.Router();
const path = require("path");
const User= require("../moduls/user");
const booking= require("../moduls/booking");
const Transporter= require("../moduls/transportdetail");
const jwt = require("jsonwebtoken");
const{Op, DATE} = require("sequelize");
const fs=require("fs");
const isAuth=async(req, res, next)=> {
  const token = req.cookies.usertoken;
  if (!token) return res.redirect("/userlogin");

  try {
    const decoded = jwt.verify(token, process.env.JWT);
    req.user = await User.findOne({where:{email:decoded.email}});
    next();
  } catch {
    res.redirect("/userlogin");
  }
};
router.get("/whoiam",isAuth,(req,res)=>{
  const userpresent = req.user.id;
  res.json({id:userpresent});
})
router.get("/userdashbord",(req,res)=>{
    res.sendFile(path.join(__dirname,"../public/userdashbord.html"));
});
router.get("/search", async (req, res) => {
  try {
    const { city, state } = req.query;

    // Dynamic filters
    const filters = {};
    if (city) filters.city = city;        
    else if (state) filters.state = state; 

    const results = await Transporter.findAll({ where: filters });

    res.json(results); // JSON me return
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server Error" });
  }
});
router.post("/bookedform",isAuth,async(req,res)=>{
  const{transporterid,status,transporter,transporterphone}=req.body;
  let tid=parseInt(transporterid);
  try{
await booking.create({userId:req.user.id, username:req.user.username,userphone:req.user.phone,transportId:tid,status:status,transportername:transporter,transporterphone:transporterphone});
res.redirect("/userdashbord")
  }catch(error){
    console.log("error while addeing dtata in booking to make a request",error);
  }
});
router.get("/bookingcount",isAuth,async(req,res)=>{
try{

   const data = await booking.findAll({where:{userId:req.user.id,status:"booked",trucknumber: { [Op.ne]: "nahi mila"}  }});
   res.json({num:data.length})

}catch(error){
console.log("sorry not abel to fecth data from booking tabel",error);
}
})
router.get("/pendeingcount",isAuth,async(req,res)=>{
  try{
const data = await booking.findAll({where:{userId:req.user.id,status:"booked",trucknumber:"nahi mila"  }});
   res.json({num:data.length})
  }catch(error){
console.log(" sorry error while feaching data for pendeing recored ",error);
  }
});
router.get("/pending",isAuth,async(req,res)=>{
  try{
  const data = await booking.findAll({where:{userId:req.user.id,status:"booked",trucknumber:"nahi mila"  }});
  res.json(data);


  }catch(error){
console.log("error while give hole data of pendeing record",error);
  }
});
router.get("/userpanding",async(req,res)=>{
  res.sendFile(path.join(__dirname,"../public/userpanding.html"))
});

router.get("/bookuserlist",isAuth,async(req,res)=>{
  try{
    const data= await booking.findAll({where:{userId:req.user.id,status:"booked",trucknumber: { [Op.ne]: "nahi mila"} } });;
    res.json(data)

  }catch(err){
    console.log("error while finding all the booking made by the user",err)
  }
});
router.get("/userbooking",(req,res)=>{
  res.sendFile(path.join(__dirname,"../public/bookedtruck.html"))
})
router.get("/downlode",isAuth,async(req,res)=>{
  try{
    const data= await booking.findAll({where:{userId:req.user.id,status:"booked",trucknumber: { [Op.ne]: "nahi mila"} } });
   const filename = `${Date.now()}_${req.user.id}.txt`
    let value="Transporter       phone     T     TruckNumber \n";
    data.forEach(element => {
      value+=`${element.transportername} ${element.transporterphone} ${element.trucknumber}\n`
    });
    fs.writeFileSync(filename,value);
    res.download(filename,(err) => {
      if (err) {
        console.log("❌ Error sending file:", err);
      }
      fs.unlink(filename, (unlinkErr) => {
        if (unlinkErr) console.log("⚠️ Error deleting file:", unlinkErr);
      });
    
    });

  }catch(error){
    console.log("error while downlod the file",error)
  }
})
module.exports=router;