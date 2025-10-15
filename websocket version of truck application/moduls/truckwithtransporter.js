const{DataTypes}=require("sequelize");
const database= require("../utile/databse");
const truck = database.define("truck",{
    id:{
        primaryKey:true,
        autoIncrement:true,
        allowNull:false,
        type:DataTypes.INTEGER,
    },
    ownername:{
        type:DataTypes.STRING,
        allowNull:false,
    },wheel:{
type:DataTypes.INTEGER,
allowNull:false,
    },
        
        phone:{
            type:DataTypes.STRING,
            allowNull:false,
        },trucknumber:{
            type:DataTypes.STRING,
            allowNull:false,
        },
        year:{
            type:DataTypes.INTEGER,
            allowNull:false,
        },
        capacity:{
            type:DataTypes.INTEGER,
            allowNull:false,
        },
        model:{
            type:DataTypes.STRING,
            allowNull:false,
        },
        status:{
            type:DataTypes.STRING,
            defaultValue:"free",
            allowNull:false
        }
    
});
module.exports=truck;