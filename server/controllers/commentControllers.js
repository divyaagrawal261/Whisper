import commentModel from "../models/comment.js";

export const createComment = async(req, res)=>{
    const {comment} = req.body;
    if(!comment)
        return res.status(400).json({message: "Comment is required"});
    try{
        // const newComment = new commentModel({comment});
        await commentModel.create({comment});
        res.status(201).json({message: "Comment created successfully"});
    }catch(error){
        console.error("Error creating comment:", error);
        res.status(500).json({message: "Internal server error"});
    }
}

export const listComments = async(req, res)=>{
    try{
        const comments = await commentModel.find({});
        res.status(200).json({comments});
    }catch(error){
        console.error("Error fetching comments:", error);
        res.status(500).json({message: "Internal server error"});
    }
}