import { NextResponse, NextRequest } from "next/server"
import { getDiet } from "./TmeController";

export async function GET() {
    return NextResponse.json({message:"Hello world"})
}

export async function POST(req,res){
    const data = await req.json();
    let result = getDiet(data);
    return NextResponse.json({ message: 'All done!', data }, { status: 200 },{success:true});
}