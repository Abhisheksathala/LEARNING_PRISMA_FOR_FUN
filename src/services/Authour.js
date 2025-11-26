import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();



async function addauthor(name){
  try {
    const newlycreatedauthor = await prisma.author.create({
      data:{
        name
      }
    })
    return newlycreatedauthor
  } catch (error) {
    console.log(error)
    throw error
  }
}


export {
  addauthor
}
