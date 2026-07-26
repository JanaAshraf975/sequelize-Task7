import { sequelize } from "../connection.js";
import { Model,DataTypes } from "sequelize";
import { userModel } from "./users.model.js";
import { postModel } from "./posts.model.js";

export class commentModel extends Model{}

commentModel.init(
    {
        "id":{
            type:DataTypes.INTEGER(11),
            allowNull:false,
            autoIncrement:true,
            primaryKey:true
        },
        "content":{
            type:DataTypes.TEXT,
            allowNull:false
        }
    },
    {
        sequelize,
        modelName:"comment",
        timestamps:true

    }
)

userModel.hasMany(commentModel, {
    foreignKey: "userId"
});

commentModel.belongsTo(userModel, {
    foreignKey: "userId"
});

postModel.hasMany(commentModel, {
    foreignKey: "postId"
});

commentModel.belongsTo(postModel, {
    foreignKey: "postId"
});