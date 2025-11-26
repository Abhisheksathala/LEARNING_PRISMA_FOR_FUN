import { Router } from "express";
import { createbook,getallBooks ,getbooksbyId,updateBook,deleteBooks} from "../controllers/boook.js";


const BookRoute = Router()


BookRoute.post("/add-book",createbook)
BookRoute.get("/getall-book",getallBooks)
BookRoute.get("/getbyid-book/:id",getbooksbyId)
BookRoute.put("/updateBook",updateBook)
BookRoute.delete("/deleteBooks",deleteBooks)

export default BookRoute
