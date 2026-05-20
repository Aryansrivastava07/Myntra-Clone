import { NextResponse } from 'next/server';
import Products from '@/app/api/DB/Products'
export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    console.log("dwd")
    const Product = Products.find(p=>p.id == id)
    // console.log(Product)
    return NextResponse.json({ Product })
}
