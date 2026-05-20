import { NextResponse } from 'next/server';
import Users from '@/app/api/DB/Users' 
import { userSchema } from '@/app/Types/User';
export async function POST(request: Request) {
    const body = await request.json();
    if (!body)
        return new NextResponse("No body present", { status: 401 });
    const { otp, phone } = body;
    if (!otp || !phone) return new NextResponse("No otp or phone present in body", { status: 401 });

    // Get User
    const profile = await Users.find(user => user.phone == phone);
    if (!profile) return new NextResponse("Phone number Does not Exist", { status: 401 });
    console.log(profile);
    if (!profile.otp) return new NextResponse("No OTP present in DB to validate", { status: 401 });

    //OTP not expired 
    if (profile.otp?.expiresIN < String(Date.now())) return new NextResponse("OTP Expired", { status: 401 });

    //Validate OTP
    console.log(profile.otp)
    const checkOTP = profile.otp?.val == otp;
    if(!checkOTP) return new NextResponse("OTP Incorrect", { status: 401 });
    return NextResponse.json({profile});
}