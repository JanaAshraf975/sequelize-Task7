
import { connectDB, syncDB } from "./DB/connection.js";
import { userRouter,postRouter,commentRouter } from "./Modules/index.js";

export const bootstrab= async (app,express)=>{

    app.use(express.json());
    await connectDB();
    await syncDB();
    app.use("/api/v1/user" , userRouter),
    app.use("/api/v1/post", postRouter),
    app.use("/api/v1/comment" , commentRouter)

}
