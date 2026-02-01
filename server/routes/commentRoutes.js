import express from "express";
import { createComment,  listComments} from "../controllers/commentControllers.js";

const Router = express.Router();

Router.get("/", listComments)
.post("/new", createComment);

export default Router;