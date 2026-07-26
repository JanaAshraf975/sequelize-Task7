import { sequelize } from "../../DB/connection.js";
import { commentModel } from "../../DB/Models/comments.model.js";
import { postModel } from "../../DB/Models/posts.model.js";
import { userModel } from "../../DB/Models/users.model.js";


export const createPost=async(req,res)=>{
    try{
        const {title,content , userId}=req.body;
        const post= postModel.build({title,content, userId});
        await post.save();
        return res.status(201).json({message:"post created sucessfuly" , data:{post}});
    }
     catch(error){
         return res.status(500).json({
            message: "Error",
            error: error.message
        });

    }

}



export const deletePost=async(req,res)=>{
    try{
        const {id}=req.params;
       const {userId} =req.body;
       const post= await postModel.findByPk(id);
        if(!post){
        return res.status(404).json({message:"post not found! "});
       }
      //id in db = id in body
       if(post.userId!==userId){
        return res.status(403).json( {message: "You are not authorized to delete this post"});

      }

      await post.destroy();
      return res.status(200).json({message:"post deleted sucessfully"})

    }
    catch (error) {

        return res.status(500).json({
            message: error.message
        });
    }

}


export const allPosts=async(req,res)=>{
    try{
        const posts=await postModel.findAll(
            {
                attributes:["id" , "title"],
                include:[
                    {
                    model:userModel,
                    attributes:["id" , "name"]
                },
                {
                    model:commentModel,
                    attributes:["id" , "content"]
                }
            ]
            }


        );

        return res.status(200).json({posts});

    }

   
    catch(error){
         return res.status(500).json({
            message: "Error",
            error: error.message
        });

    }
}


export const retriveAndCount = async (req, res) => {
    try {

        const posts = await postModel.findAll({
            attributes: [
                "id",
                "title",
                [
                    sequelize.fn(
                        "COUNT",
                        sequelize.col("commentModels.id")
                    ),
                    "commentsCount"
                ]
            ],

            include: [
                {
                    model: commentModel,
                    attributes: []
                }
            ],

            group: ["post.id"]
        });

        return res.status(200).json({ posts });

    } catch (error) {
        return res.status(500).json({
            message: "Error",
            error: error.message
        });
    }
};

