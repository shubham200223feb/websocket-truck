const {DataTypes}= require("sequelize");
 const database= require("../utile/databse");
 const transportdetail = database.define("transportdetail",{
    id:{
        type:DataTypes.INTEGER,
        autoIncrement:true,
        primaryKey:true,
    },transportname:{
        type:DataTypes.STRING,
        allowNull:false,
    },
    address:{
           type:DataTypes.STRING,
        allowNull:false,
    },
    city:{
           type:DataTypes.STRING,
        allowNull:false,
    },
    state:{
           type:DataTypes.STRING,
        allowNull:false,
    },
    phone:{  
         type:DataTypes.STRING,
        allowNull:false,
    },
    email:{
           type:DataTypes.STRING,
        allowNull:false,
    },
    name:{
type:DataTypes.STRING,
allowNull:false,
    }

 });
 module.exports=transportdetail;