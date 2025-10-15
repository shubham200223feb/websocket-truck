const{Sequelize}= require("sequelize");
const database = new Sequelize("newtransport","root","root",{
    host:"localhost",
    dialect:"mysql",
});
module.exports=database;