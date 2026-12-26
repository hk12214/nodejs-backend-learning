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
//update post
const updatePost = async (req,res)=>{
    try {
        // empty check
        if(Object.keys(req.body).length === 0){
            return res.status(400).json({message:"No data provided for update"});
        }
        const post = await Post.findByIdAndUpdate(req.params.id,req.body,{new:true});

        if(!post) return res.status(404).josn({message:"post not found"});
        res.status(200).json({message:"post updated sucssefully",post});

    } catch (error) {
         res.status(500).json({message:"internal server error",error});
    }
}
// delete post
const deletePost = async (req,res)=>{
    try {
        
        const deleted = await Post.findByIdAndDelete(req.params.id);

        if(!deleted) return res.status(404).josn({message:"post not found"});
        res.status(200).json({message:"post deleted sucssefully",deleted});

    } catch (error) {
         res.status(500).json({message:"internal server error",error});
    }
}
export {
    createPost,
    getPosts,
    updatePost,
    deletePost
};