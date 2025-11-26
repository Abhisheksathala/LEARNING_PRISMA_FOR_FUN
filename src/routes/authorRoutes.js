import { Router } from "express";

import { createAuthor } from "../controllers/auther.js";


const authorRoute = Router()


authorRoute.post("/add-author",createAuthor)


export default authorRoute
