import { NextResponse } from 'next/server';
import Products from '../DB/Products'
export async function GET(request: Request) {
    console.log("FEfe")
    return NextResponse.json({ Products })
}
