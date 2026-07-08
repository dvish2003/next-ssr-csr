import { connectDB } from "@/lib/mongodb";

  export async function GET(params) {
   await connectDB();    
   return Response.json({
    message:"Data base Connected"
   })
  }