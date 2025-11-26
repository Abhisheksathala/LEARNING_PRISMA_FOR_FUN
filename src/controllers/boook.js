import { addBook ,getallbooks,getbookById,updatedbook,deleteBook} from "../services/bookService.js";


export const createbook = async (req,res)=>{
  try {
    const {title,publish ,authorId} = req.body
    const addbooks = await addBook(
      title,
      new Date(publish),
      authorId
    )
    res.json({
      addbooks
    })
  } catch (error) {
    console.log(error)
  }
}

export const getallBooks = async (req,res)=>{
  try {
    const getbooks = await getallbooks()
 res.status(200).json(getbooks);
  } catch (error) {
    console.log(error)
  }
}

export const getbooksbyId = async (req,res)=>{
  try {
    const {id} = req.params
    const bookbyid = await getbookById(parseInt(id))
  if (!id) {
      return res.status(400).json({ message: "Book ID is required" });
    }
  res.status(200).json({
      book: bookbyid
    });
  } catch (error) {
console.log(error)
  }
}

export const updateBook = async (req,res)=>{
  try {
const {id,newTitle} = req.body
const updatebook = await updatedbook(id,newTitle)
res.status(200).json({
  updatebook
})
  } catch (error) {
console.log(error)
  }
}


export const deleteBooks = async (req,res)=>{
try {
  const {id} = req.body

  const delet = await deleteBook(parseInt(id))

  res.status(200).json({
  delet
})

} catch (error) {
  console.log(error)
}
}
