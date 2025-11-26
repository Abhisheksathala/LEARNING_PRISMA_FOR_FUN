import {PrismaClient} from "@prisma/client"


const prisma = new PrismaClient()


async function addBook(title,publish,authorId){
  try {
    const newlycreatedBook = await prisma.book.create({
      data:{
        title,
        publish,
        author:{
          connect:{id:authorId}
        }
      },
      include:{author:true}
    })
    return newlycreatedBook
  } catch (error) {
    console.log(error)
    throw error
  }
}


export const getallbooks = async ()=>{
  try {
    const books = await prisma.book.findMany({
      include:{author:true}
    })
    return books
  } catch (error) {
    console.log(error)
    throw error
  }
}

export const getbookById = async (id) => {
  try {
    const findbook = await prisma.book.findUnique({
      where: { id: Number(id) },
      include: { author: true }
    });

    if (!findbook) {
      throw new Error(`Book not found with ID ${id}`);
    }

    return findbook;
  } catch (error) {
    console.log(error);
    throw error;
  }
};


// Atomic: Ensures that either all or none operations of the transactions succeed. The transaction is either committed successfully or aborted and rolled back.
// Consistent: Ensures that the states of the database before and after the transaction are valid (i.e. any existing invariants about the data are maintained).
// Isolated: Ensures that concurrently running transactions have the same effect as if they were running in serial.
// Durability: Ensures that after the transaction succeeded, any writes are being stored persistently.

export const updatedbook = async (id,newTitle)=>{
  try {
  //  const updatebook  = await prisma.book.update({
  //   where:{id},
  //   data:{
  //     title:newTitle
  //   },
  //   include:{
  //     author:true
  //   }
  //     })
  //   return updatebook


  const updatebook = await prisma.$transaction(async (prisma)=>{
    const book = await prisma.book.findUnique({
      where:{id}
    })
    if(!book){
      throw new Error("Book With id not found",id)
    }
    return prisma.book.update({
      where:{id},
      data:{
        title:newTitle
      },
      include:{author:true}
    })

  })
return updatebook
  } catch (error) {
    console.log(error)
    throw error
  }
}


export const deleteBook = async (id)=>{
  try {

    const deletebook = await prisma.book.delete({
      where:{id},
      include:{author:true}
    })
return deletebook
  } catch (error) {
    console.log(error)
    throw error
  }
}

export {addBook}
