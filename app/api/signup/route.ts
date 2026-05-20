import { NextResponse } from 'next/server';
import Users from '../DB/Users'
import bcrypt from 'bcrypt'
import { userSchema } from "@/app/Types/User";
const Salt = 5;
export async function POST(request: Request) {
    const body = await request.json();
    if (!body)
        return new NextResponse("No body present", { status: 401 });
    const { email, password, phone, name } = body;
    if (!email || !password || !name || password) return new NextResponse("All Details are required", { status: 401 });

    const newProfile: userSchema = {
        name: name,  
        phone: phone,
    }
    Users.push(newProfile);
}