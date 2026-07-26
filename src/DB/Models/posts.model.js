
import { sequelize } from "../connection.js";
import { DataTypes , Model } from "sequelize";
import { userModel } from "./users.model.js";


export class postModel extends Model{}

postModel.init(
    {
        "id":{
            type:DataTypes.INTEGER(11),
            allowNull:false,
            autoIncrement:true,
            primaryKey:true
        },
        "title":{
            type:DataTypes.STRING,
            allowNull:false
        },
        "content":{
            type:DataTypes.TEXT,
            allowNull:false

        }

    },
    {
        sequelize,
        modelName:"post",
        timestamps:true,
        paranoid:true

    }
)

userModel.hasMany(postModel, {
    foreignKey: "userId"
});

postModel.belongsTo(userModel, {
    foreignKey: "userId"
});