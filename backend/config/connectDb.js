import mongoose from "mongoose";
const connectDb=async()=>{
    try{
        
        await mongoose.connect(process.env.MONGODB_URL)
        console.log("succesfully Connected to MongoDB");
    }
    catch(error){
        console.error(error);
    }
}
export default connectDb; 
