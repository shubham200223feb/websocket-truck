const{DataTypes}= require("sequelize");
const database= require("../utile/databse");
const booking = database.define("booking",{
    id:{
        type:DataTypes.INTEGER,
        allowNull:false,
        autoIncrement:true,
        primaryKey:true,
    },
    transportername:{
type:DataTypes.STRING,
        allowNull:false,
    },
    transporterphone:{
        type:DataTypes.STRING,
        allowNull:false,

    },username:{
        type:DataTypes.STRING,
        allowNull:false,
    },
    userphone:{
        type:DataTypes.STRING,
        allowNull:false,
    },
    userId:{
        type:DataTypes.INTEGER,
        allowNull:false,
    },
    transportId:{
        type:DataTypes.INTEGER,
        allowNull:false,
    },status:{
        type:DataTypes.STRING,
        defaultValue:"not",
        allowNull:false,
    },
    trucknumber:{
        type:DataTypes.STRING,
        defaultValue:"nahi mila",
        allowNull:false,
    },
});
module.exports=booking;