import { useEffect, useState } from "react";
import Corousel from "./Corousel";
import { SwiperSlide } from "swiper/react";
import Image from "next/image";
import { useCartStore } from "../store/cartStore";
import { ProductSchema } from "../Types/ProductSchema";

export default function ProductDetail({ data }: { data: ProductSchema }) {
    const addToCart = useCartStore((state: any) => state.addToCart);
    const [urls, setUrls] = useState<string[]>([]);
    const [selectedSize, setSelectedSize] = useState<string | null>(null);
    function handleAdd() {
        if (selectedSize == null) {
            alert("Select Size");
        }
        return addToCart(data)
    }

    useEffect(() => {
        const imageUrl = async (fetchUrl: string, i: number) => {
            const images = await fetch(fetchUrl);
            const json = await images.json();
            console.log(json)
            if (json == null) return;
            const url = json.results[(i % 5) % json.results.length].urls?.full || '';
            return url;
        }
        data.images.map(async (d, i) => {
            const url = await imageUrl(d, i);
            setUrls((prev) => [...prev, url]);
        }
        )
    }, [])
    return (
        <div className="mx-auto max-w-7xl px-6 py-10">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
                <div className="">
                    <Corousel>
                        <div className="">
                            {urls.length > 2 && (
                                <>
                                    {
                                        urls.map((img, idx) => (
                                            <SwiperSlide key={idx}>
                                                <Image
                                                    src={img}
                                                    width='1024'
                                                    height='1024'
                                                    alt="Picture of the author"
                                                    className='h-full w-full object-top'
                                                />
                                            </SwiperSlide>
                                        )
                                        )
                                    }
                                </>)}
                        </div>
                    </Corousel>
                </div>


                <div className="space-y-6">

                    <div>
                        <h1 className="text-2xl font-semibold">{data.brand}</h1>
                        <p className="mt-1 text-gray-500">{data.title}</p>
                    </div>

                    <div className="inline-flex items-center rounded border px-3 py-1 text-sm">
                        <span className="mr-1 text-green-600">★ {data.rating}</span>
                        <span className="text-gray-500">
                            | {data.totalRatings} Ratings
                        </span>
                    </div>


                    <div className="flex items-center gap-3">
                        <span className="text-2xl font-bold">₹{data.offerPrice}</span>
                        <span className="text-gray-400 line-through">
                            MRP ₹{data.mrp}
                        </span>
                        <span className="font-medium text-orange-500">
                            ({data.discountPercent}% OFF)
                        </span>
                    </div>

                    <p className="text-sm font-medium text-teal-600">
                        inclusive of all taxes
                    </p>

                    <div>
                        <div className="mb-3 flex items-center justify-between">
                            <span className="font-semibold">SELECT SIZE</span>
                            <span className="cursor-pointer text-sm font-semibold text-pink-500">
                                SIZE CHART →
                            </span>
                        </div>

                        <div className="flex gap-3">
                            {data.sizesAvailable.map((size) => (
                                <button
                                    key={size}
                                    onClick={() => setSelectedSize(size)}
                                    className={`h-12 w-12 rounded-full border text-sm font-medium
                    ${selectedSize === size
                                            ? "border-black"
                                            : "border-gray-300"
                                        }`}
                                >
                                    {size}
                                </button>
                            ))}


                            <button
                                disabled
                                className="h-12 w-12 cursor-not-allowed rounded-full border border-dashed text-gray-300"
                            >
                                3XL
                            </button>
                        </div>
                    </div>


                    <div className="flex gap-4 pt-4">
                        <button className="flex-1 rounded bg-pink-500 py-4 font-semibold text-white hover:bg-pink-600" onClick={() => handleAdd()}>
                            ADD TO BAG
                        </button>
                        <button className="flex items-center gap-2 rounded border px-6 font-semibold">
                            ♡ WISHLIST
                        </button>
                    </div>


                    <div className="space-y-3 border-t pt-6">
                        <h3 className="font-semibold">DELIVERY OPTIONS</h3>

                        <div className="flex gap-3">
                            <input
                                placeholder="Enter pincode"
                                className="w-52 rounded border px-3 py-2 text-sm focus:outline-none"
                            />
                            <button className="font-semibold text-pink-500">Check</button>
                        </div>

                        <p className="text-xs text-gray-500">
                            Please enter PIN code to check delivery time & Pay on Delivery
                            availability
                        </p>
                    </div>


                    <div className="border-t pt-6">
                        <h3 className="mb-2 font-semibold">PRODUCT DETAILS</h3>
                        <p className="text-sm text-gray-600">
                            <span className="font-medium">Special Technology:</span> Sweat
                            dries quickly, letting you stay cool and energized even when your
                            workout intensifies.
                        </p>
                    </div>
                </div>
            </div>
        </div>

    );
}