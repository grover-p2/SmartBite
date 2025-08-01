import mongoose from "mongoose";

export const connectDB = async () =>{
    await mongoose.connect('mongodb+srv://groverp666:pratham1234@cluster0.nzjstfc.mongodb.net/').then(()=>{
       console.log('DB connected') ;
    })
}