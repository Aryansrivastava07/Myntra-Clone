import { NextResponse } from 'next/server';
import  Users  from '../DB/Users'
export async function POST(request: Request) {
    const body = await request.json();
    if (!body)
        return new NextResponse("No body present", { status: 401 });
    const { phone } = body;
    if (!phone) return new NextResponse("No phone number present in body", { status: 401 });

    // Phone Exists 
    const profile = await Users.findIndex(user => user.phone == phone);
    if (profile == -1) return new NextResponse("Phone number Does not Exist", { status: 401 });
    const OTP = Math.floor(Math.random() * (999999 - 100000 + 1)) + 100000;
    // Users[profile] = {
    //     ...Users[profile],
    //     otp: {
    //         val: OTP,
    //         expiresIN: new Date(Date.now() + 5 * 60 * 1000)
    //     }
    // }
    Users.splice(profile, 1, {
        ...Users[profile],
        otp: {
            val: OTP,
            expiresIN: String(new Date(Date.now() + 5 * 60 * 1000))
        }
    })
    return NextResponse.json({ OTP });
}