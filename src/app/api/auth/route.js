import { connectDB } from "@/lib/mongodb";
import User from "@/models/User";



//save
export async function POST(req) {
    await connectDB();
    const body = await req.json();
    console.log("User data save ...",body)
    const saveUser = await User.create({
        name : body.name,
        email: body.email,
        password : body.password
    })
    return Response.json({
     message: "User created successfully",
        user:saveUser
    })
}
    

//get
//get All

export async function GET() {
  await connectDB();

  const users = await User.find();

  return Response.json(users);
}