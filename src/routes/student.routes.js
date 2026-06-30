import express from "express";
    import { create, getAll, getById, remove, update } from "../controllers/student.controller.js";

const router = express.Router();

//crud student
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

