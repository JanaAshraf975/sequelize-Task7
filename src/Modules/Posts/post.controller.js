import { Router } from "express";
import * as postService from "./post.service.js";

const router=Router()

router.post("/createPost" , postService.createPost );
router.delete("/deletePost/:id" , postService.deletePost );
router.get("/allPosts" , postService.allPosts);
router.get("/retriveAndCount" , postService.retriveAndCount);



export default router;