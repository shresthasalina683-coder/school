import express from "express";
import { create, getAll, getById, remove, update } from "../controllers/teacher.controller.js";

const router = express.Router();

const mid = (req, res, next) => {
    console.log("get all teachers mid");
    next();
};



//crud teachers
//getAll
router.get("/", getAll);

//getById
router.get("/:id", getById);

//create
router.post("/", create);

//update
router.put("/:id", update);

//delete
router.delete("/:id", remove);

   export default router;



