
import dotenv from "dotenv";

dotenv.config();

import { Sequelize } from "sequelize";

export const sequelize= new Sequelize(process.env.DB_NAME , process.env.DB_USER , process.env.DB_PASSWORD,{
    host:process.env.DB_HOST,
    port:process.env.DB_PORT,
    dialect:"mysql"
});


export const connectDB=async()=>{
    try{
        await sequelize.authenticate();
        console.log("Database connected sucessfuly");
    }
    catch(error){
        console.log("can not connect to database" , error);
    }
}



export const syncDB=async()=>{
    try{
        await sequelize.sync(),
        console.log("database synchronized successfully");
    }
    catch(error){
        console.log("db cannot synchronized" , error);
    }
}


