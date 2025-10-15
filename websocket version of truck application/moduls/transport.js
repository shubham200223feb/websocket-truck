const{DataTypes}= require("sequelize");
const database= require("../utile/databse");
const transportaccount= database.define("transportaccount",{
    id:{
        type:DataTypes.INTEGER,
        autoIncrement:true,
        allowNull:true,
        primaryKey:true,
    },
    transportername:{
        type:DataTypes.STRING,
        allowNull:false,
    },
    phone:{
        type:DataTypes.STRING,
        allowNull:false,
    },
    email:{
        type:DataTypes.STRING,
        unique:true,
        allowNull:false,
    },
    password:{
        type:DataTypes.STRING,
        allowNull:false,
    }
});
module.exports=transportaccount;