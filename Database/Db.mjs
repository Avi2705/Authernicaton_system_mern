
import mongoose from "mongoose"
const connectdb = async()=>{
try{
await mongoose.connect(process.env.MONGODB_URL)
console.log("Database is connected".green)
}
catch(err){
console.log(err);
process.exit(1);
}
}
export default connectdb;
