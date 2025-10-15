const express= require("express");
 const router = express.Router();
 const path = require("path");
 const jwt = require("jsonwebtoken");
 const truck = require("../moduls/truck");
 const transportdetail= require("../moduls/transportdetail");
 const transportaccount = require("../moduls/transport");
 const booking=require("../moduls/booking");
 const{Op} = require("sequelize");
const { error } = require("console");


const isAuth=async(req, res, next)=> {
  const token = req.cookies.transportertoken;
  if (!token) return res.redirect("/transporterlogin");

  try {
    const decoded = jwt.verify(token, process.env.JWT);
    req.transporter = await transportaccount.findOne({where:{email:decoded.email}});
    next();
  } catch {
    console.log("error while authamtication ",error);
  }
};
router.get("/firsttime",(req,res)=>{
    res.sendFile(path.join(__dirname,"../public/addtransport.html"));
})
router.get("/transporterdashbord",isAuth,(req,res)=>{
    res.sendFile(path.join(__dirname,"../public/transportdashbord.html"));
});



router.get("/transportbook",isAuth,async(req,res)=>{
  try{
const data = await booking.findAll({where:{transportId:req.transporter.id,status:"booked",trucknumber:"nahi mila"  }});
   res.json(data);
  }catch(error){
    console.log("error while feaching data for who book",error);
  }
});
router.get("/whobook",(req,res)=>{
  res.sendFile(path.join(__dirname,"../public/whowantobook.html"))
});
router.get("/allocate",(req,res)=>{
  res.sendFile(path.join(__dirname,"../public/bookingtruckoption.html"));
});
router.get("/booktruckoption",isAuth,async(req,res)=>{
  try{
    const data=await truck.findAll({where:{transportaccountId:req.transporter.id,status:"free"}});
    res.json(data);
  }catch(error){
    console.log("error while giveing option for booking truck",error);
  }
});
router.get("/truckcollection",isAuth,async(req,res)=>{
  try{
const data= await truck.findAll({where:{transportaccountId:req.transporter.id}});
res.json(data);
  }catch(error){
    console.log("error while finding all truck of transporter for there truck collection",error);
  }
});
router.get("/showtrucklist",(req,res)=>{
  res.sendFile(path.join(__dirname,"../public/trucklist.html"))
})

//postreq

router.post("/addtransport", isAuth,async(req,res)=>{
  const {transportname,address,city,state,phone,email,name}=req.body;
  try{
await transportdetail.create({transportname:transportname,address:address,city:city,email:email,state:state,phone:phone ,name:name,transportaccountId:req.transporter.id});
res.redirect("/transporterdashbord");
  }catch(error){
    console.log("erro while addeing transport in database",error);
  }
});
router.get("/trucknumbers",isAuth,async(req,res)=>{
  try{
const data = await truck.findAll({where:{transportaccountId:req.transporter.id}});
res.json({num:data.length});
  }catch(error){
    console.log("error whiel finding count of truck a transporter have",error)
  }
});
router.get("/transporteriam",isAuth,async(req,res)=>{
  try{
const userpresent = req.transporter.id
  res.json({id:userpresent});

  }catch(error){
    console.log("erro find who i am as a transporter",error);
  }
})


router.post("/addtruck" ,isAuth,async(req,res)=>{
const{ownername,phone,year,capacity,model,wheel,trucknumber}= req.body;
try{
await truck.create({ownername:ownername,capacity:capacity,trucknumber:trucknumber,year:year,model:model,phone:phone,wheel:wheel,transportaccountId:req.transporter.id});
console.log("new truck added in database");
res.redirect("/transporterdashbord")
}catch(error){
    console.log("error while addeing truck in database",error);
}

})
router.post("/deletetruck",isAuth,async(req,res)=>{
  const{id}=req.body;
  try{
await truck.destroy({where:{id:id,transportaccountId:req.transporter.id}});
res.redirect("/transporterdashbord")
  }catch(error){
    console.log("error while deleteing truck",error);
  }
})




// router.post("/allocatetruck",isAuth,async(req,res)=>{
//   const{trucknumber,bookingid,userid,truckid}=req.body;
//   try{
// const book=await booking.findOne({where:{id:bookingid}});
// book.trucknumber=trucknumber;
// await book.save()
// const truckdata=await truck.findOne({where:{id:truckid}});
// truckdata.status="booked";
// await truckdata.save()
// res.redirect("/transporterdashbord");


//   }catch(error){
// console.log("error while booking the truck",error);
//   }
// })
router.post("/allocatetruck", isAuth, async (req, res) => {
  const { trucknumber, bookingid, userid, truckid } = req.body;
  try {
    const book = await booking.findOne({ where: { id: bookingid } });
    book.trucknumber = trucknumber;
    await book.save();

    const truckdata = await truck.findOne({ where: { id: truckid } });
    truckdata.status = "booked";
    await truckdata.save();

    // ==== emit notification to the user via socket.io =====
    // get io from app
    // const io = req.app.get('io'); // app.set('io', io) in app.js required
    const io=req.app.locals.io;
    if (io) {
      // Join room name used in your app: server uses "User_<id>"
      const roomName = `User_${userid}`;
      io.to(roomName).emit("newallocationNotification", {
        userId: userid,
        transporterId: req.transporter ? req.transporter.id : null,
        trucknumber,
        bookingid
      });
      console.log(`🔔 Emitted newallocationNotification to ${roomName}`);
    } else {
      console.log("⚠️ io not available on req.app — make sure app.set('io', io) was called in app.js");
    }
    // ======================================================

    res.redirect("/transporterdashbord");
  } catch (error) {
    console.log("error while booking the truck", error);
  }
});
router.get("/booktruck",isAuth,async(req,res)=>{
  try{
const data = await truck.findAll({where:{transportaccountId:req.transporter.id,status:"booked" }});
res.json(data);
  }catch(error){
    console.log("error while finding all booked truck of transporter",error);
  }
});
router.get("/bookednav",(req,res)=>{
  res.sendFile(path.join(__dirname,"../public/transporterbooked.html"))
})

module.exports=router;