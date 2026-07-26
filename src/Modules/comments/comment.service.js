import { commentModel } from "../../DB/Models/comments.model.js";
import { userModel } from "../../DB/Models/users.model.js";
import { postModel } from "../../DB/Models/posts.model.js";
import { Op } from "sequelize";


export const createComment = async (req,res) =>{

    try{
        const {content , userId , postId}=req.body;
        const comment=await commentModel.create({content , userId , postId});
        return res.status(201).json({message:"comment created sucessfully" , data:{comment}})

    }

    catch(error){

          return res.status(500).json({
            message: "Error",
            error: error.message
        });

    }

}

export const updateComment= async(req,res)=>{
    try{
        const {id} = req.params;
        const {content , userId , postId} = req.body;
        const comment=await commentModel.findByPk(id);
        if(!comment){
            return res.status(404).json({message:"comment not found!"});
        }
         if(comment.userId!=userId){
            return res.status(403).json({message:"You are not authorized to update this comment"});
         }

        comment.update({content});
        
        return res.status(200).json({
            message: "Comment updated successfully",
            data: comment
        });

    } catch (error) {

        return res.status(500).json({
            message: "Error",
            error: error.message
        });

    }
};
    


export const findOrCreate=async(req,res)=>{
    try{
        const {content,userId,postId}=req.body;
         const [comment, created] = await commentModel.findOrCreate({

            where: {
                postId,
                userId,
                content
            },

            defaults: {
                postId,
                userId,
                content
            }

        });
         return res.status(200).json({
            message: created
                ? "Comment created successfully"
                : "Comment already exists",
            data: comment
        });

    } catch (error) {

        return res.status(500).json({
            message: "Error",
            error: error.message
        });

    }
       
    
}





export const searchComments = async (req, res) => {
    try {

        const { word } = req.query;

        const comments = await commentModel.findAndCountAll({
            where: {
                content: {
                    [Op.like]: `%${word}%`
                }
            }
        });

        return res.status(200).json({
            count: comments.count,
            comments: comments.rows
        });

    } catch (error) {

        return res.status(500).json({
            message: "Error",
            error: error.message
        });

    }
};



export const getNewestComments = async (req, res) => {

    try {

        const { id } = req.params;

        const comments = await commentModel.findAll({

            where: {
                postId
            },

            order: [["createdAt", "DESC"]],

            limit: 3

        });

        return res.status(200).json({
            comments
        });

    } catch (error) {

        return res.status(500).json({
            message: "Error",
            error: error.message
        });

    }

};





export const getCommentDetails = async (req, res) => {

    try {

        const { id } = req.params;

        const comment = await commentModel.findByPk(id, {

            include: [

                {
                    model: userModel
                },

                {
                    model: postModel
                }

            ]

        });

        if (!comment) {
            return res.status(404).json({
                message: "Comment not found"
            });
        }

        return res.status(200).json({
            comment
        });

    } catch (error) {

        return res.status(500).json({
            message: "Error",
            error: error.message
        });

    }

};