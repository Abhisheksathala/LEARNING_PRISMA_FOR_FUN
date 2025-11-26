import { addauthor } from "../services/Authour.js";



export const createAuthor = async (req,res)=>{
  try {

    const {name} = req.body;


    const author = await addauthor(name)

    res.status(200).json({
      author,
      message:"created author",
      success:true
    })

  } catch (error) {

  }

}















