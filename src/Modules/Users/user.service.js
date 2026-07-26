import { userModel } from "../../DB/Models/users.model.js"

export const signUp = async (req, res) => {
    try {
        const { name, email, password, role } = req.body;

        const isExist = await userModel.findOne({
            where: { email }
        });

        if (isExist) {
            return res.status(409).json({
                message: "Email already exists"
            });
        }

        const user = userModel.build({
            name,
            email,
            password,
            role
        });

        await user.save();

        return res.status(201).json({
            message: "User created successfully",
            data: { user }
        });

    } catch (error) {
        return res.status(500).json({
            message: "Error",
            error: error.message
        });
    }
};



export const updateUser=async(req,res)=>{
    try {
        const {id}=req.params;
        const {name,email,password,role}=req.body;
        const user=await userModel.upsert({id,name,email,password,role}, {validate:false}); //if user exists update if not create
        return res.status(200).json({message:"User created or updated successfully" , data:{user}})
    }

    catch(error){

          return res.status(500).json({
            message: "Error",
            error: error.message
        });

    }
}



export const findUser=async(req,res)=>{
    try{
        const {email}=req.query;
        const user=await userModel.findOne({where:{email}});
        if(!user){
            return res.status(404).json({message:"user not exist!"});
        }
        return res.status(200).json({user});
    }
     catch(error){

          return res.status(500).json({
            message: "Error",
            error: error.message
        });

    }

    
}


export const specificUser=async(req,res)=>{
    try{
        const {id}=req.params;
        const user=await userModel.findByPk(id , {
            attributes:{
                exclude: ["role"]
            }
        })
        if(!user){
            return res.status(404).json({message:"user not found!"})
        }
        return res.status(200).json({user})
    
    }
    catch(error){
         return res.status(500).json({
            message: "Error",
            error: error.message
        });

    }
} 


