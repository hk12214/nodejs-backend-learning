import { Post } from "../models/post.model.js";
// creat a post
const createPost = async (req,res)=>{
    try {
        const {name , description,age}= req.body;
        if(!name || !description || !age){
            return res.status(400).json({message:" All field are required"});
        }
        const post = await Post.create({name,description,age});
        res.status(200).json({messsage:"post created successfuly",post});
    } catch (error) {
        res.status(500).json({message:"internal server error",error});
    }
}
// read all posts
const getPosts = async (req ,res)=>{
    try {
        const post= await Post.find();
        res.status(200).json(post)
        
    } catch (error) {
         res.status(500).json({message:"internal server error",error});
    }
}
export {
    createPost,
    getPosts
};