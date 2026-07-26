import { Router } from "express";
import * as userService from "./user.service.js";
const router=Router()



router.post("/signUp" ,userService.signUp )
router.patch("/update/:id" , userService.updateUser )
router.get("/byEmail" ,userService.findUser )
router.get("/specificUser/:id" ,userService.specificUser )







export default router;