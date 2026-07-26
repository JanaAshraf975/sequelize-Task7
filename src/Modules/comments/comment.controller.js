import { Router } from "express";
import * as commentService from "./comment.service.js";
const router=Router()


router.post("/createComment" , commentService.createComment);
router.patch("/updateComment/:id" , commentService.updateComment);
router.get("/findOrcreate/:id" , commentService.findOrCreate);

router.get("/searchComments" , commentService.searchComments);
router.get("/getNewestComments/:id" , commentService.getNewestComments);
router.get("/getCommentDetails/:id" , commentService.getCommentDetails);



export default router;