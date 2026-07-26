
import { sequelize } from "../connection.js";
import { DataTypes } from "sequelize";


export const userModel = sequelize.define(
    "user",
    {
        "id":{
            type:DataTypes.INTEGER(11),
            allowNull:false,
            autoIncrement:true,
            primaryKey:true
        },
        "name":{
            type:DataTypes.STRING,
            allowNull:false
        },
        "email":{
            type:DataTypes.STRING,
            allowNull:false,
            unique:true,
            validate:{
                isEmail:true
            }
        },
        "password":{
            type:DataTypes.STRING,
            allowNull:false,
            validate:{
                checkPasswordLength(value){
                    if(value.length<=6){
                        throw new Error("Password must be greater than 6 characters");
                    }
                }
            }
        },
        "role":{
            type:DataTypes.ENUM("user" , "admin"),
            allowNull:false,
            defaultValue: "user"
        }
    },
    { timestamps:true ,
         hooks: {
        beforeCreate(user) {
            if (user.name.length < 3) {
                throw new Error("Name must be at least 3 characters");
            }
        }
    }
     }
)

