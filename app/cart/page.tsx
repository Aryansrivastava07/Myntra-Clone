"use client"
import { useState, useEffect } from "react";
import { useCartStore } from "../store/cartStore";
import { useAuthStore } from "../store/authStore";
import { useRouter } from "next/navigation";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faSmile } from '@fortawesome/free-solid-svg-icons'
import Link from "next/link";
import Image from "next/image";
import { ProductSchema } from "../Types/ProductSchema";

export default function CartPage() {
    const cartData = useCartStore((state: any) => state.items);
    const clearCart = useCartStore((state: any) => state.clearCart);
    const isAuth = useAuthStore((state: any) => state.isAuthenticated);
    const [showModal, setshowModal] = useState(false);
    const router = useRouter();
    const [urls, setUrls] = useState<string[]>([]);
    useEffect(() => {
        const imageUrl = async (fetchUrl: string, i: number) => {
            const images = await fetch(fetchUrl);
            const json = await images.json();
            const url = json.results[i % 5].urls.full;
            return url;
        }
        cartData.map(async (d: ProductSchema, i: number) => {
            const url = await imageUrl(d.imageUrl, i);
            setUrls((prev) => [...prev, url]);
        }
        )
    }, [])
    const coupons = [
        {
            tag: 'FREEBIE',
            val: 100
        },
        {
            tag: 'ADMIN',
            val: 1000
        },
    ]
    const [selectedCoupon, setSelectedCoupon] = useState(0);
    const totalMrp = cartData.reduce((a: any, i: any) => a + i.offerPrice, 0);
    const totalPayable = Math.max(totalMrp - selectedCoupon, 0);

    function handlePlaceOrder() {
        console.log(isAuth)
        if (!isAuth) return router.push('/login');
        return setshowModal(true);
    }


    return (
        <div className="min-h-screen bg-[#ffffff]">
            <div className="bg-white">
                <div className="mx-auto w-full flex items-center justify-between px-20 py-4">
                    <Link href="/" className='h-full py-2 overflow-hidden'>
                        <Image
                            src="/logo.svg"
                            width={50}
                            height={500}
                            alt="Picture of the author"
                            className='h-full'
                        />
                    </Link>
                    <div className=" font-semibold tracking-wide text-gray-400">
                        <span className="text-teal-500">BAG</span>
                        <span className="mx-4">---------</span>
                        <span>ADDRESS</span>
                        <span className="mx-4">---------</span>
                        <span>PAYMENT</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm font-semibold text-gray-500">
                        ✅ 100% SECURE
                    </div>
                </div>
            </div>

            {/* MAIN */}
            <div className="mx-auto max-w-6xl px-4 py-6 grid grid-cols-[1fr_340px] gap-6">
                {/* LEFT */}
                <div className="space-y-3">
                    {/* DELIVERY CHECK */}
                    <div className="flex items-center justify-between  bg-[#fff1ec] px-4 py-3 ">
                        <span className="font-semibold">
                            Check delivery time & services
                        </span>
                        <button className="border border-pink-500 px-3 py-1 text-sm font-semibold text-pink-500">
                            ENTER PIN CODE
                        </button>
                    </div>

                    {/* ITEM HEADER
                    <div className="flex justify-between items-center bg-white  px-4 py-3 text-xs">
                        <div className="flex items-center gap-2 font-semibold">
                            <input type="checkbox" checked readOnly />
                            <span>{}/2 ITEMS SELECTED</span>
                        </div>
                        <div className="flex gap-6 font-semibold text-gray-400">
                            <button>REMOVE</button>
                            <button>MOVE TO WISHLIST</button>
                        </div>
                    </div> */}

                    {/* ITEMS */}
                    {cartData.map((item: ProductSchema, i: number) => (
                        <div key={item.id} className="bg-white border border-slate-200 rounded-lg px-4 py-4 flex gap-4">
                            <input type="checkbox" checked readOnly className="mt-1" />
                            {urls[i] && <Image
                                src={urls[i]}
                                width={100}
                                height={100}
                                alt="Picture of the author"
                                className='h-full'
                            />
                            }

                            <div className="flex-1 text-xs">
                                <div className="flex justify-between">
                                    <div>
                                        <h3 className="font-semibold ">{item.brand}</h3>
                                        <p className="text-gray-500">{item.model}</p>
                                        {/* <p className="text-gray-400">
                                            Sold by: {item.seller}
                                        </p> */}
                                    </div>
                                    <button className="text-lg text-gray-400">✕</button>
                                </div>

                                <div className="mt-2 flex gap-5 font-semibold">
                                    <span>Size: {item.sizesAvailable}</span>
                                    <span>Qty: {item.quantity}</span>
                                </div>

                                <div className="mt-2 flex items-center gap-2">
                                    <span className="font-semibold ">
                                        ₹{item.offerPrice}
                                    </span>
                                    <span className="line-through text-gray-400">
                                        ₹{item.mrp}
                                    </span>
                                    <span className="text-orange-500 font-semibold">
                                        {item.discountPercent}
                                        % OFF
                                    </span>
                                </div>



                                <p className="mt-1 text-gray-400">
                                    14 days return available
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* RIGHT */}
                <div className="space-y-3 text-xs">
                    {/* OFFERS */}
                    <div className="bg-white  p-4">
                        <div className="flex justify-between font-semibold">
                            <span>OFFERS & COUPONS</span>
                            <span>›</span>
                        </div>
                        <div className="mt-2 font-semibold max-h-20 overflow-y-auto">
                            {
                                selectedCoupon > 0 ? <p>Coupon applied</p> :
                                    (
                                        <div className="grid gap-2">
                                            {coupons.map(coupon => (
                                                <button onClick={() => setSelectedCoupon(coupon.val)} key={coupon.tag} className="px-4 py-2 border border-slate-200">{coupon.tag}</button>
                                            ))}
                                        </div>
                                    )
                            }

                        </div>
                        <p className="text-green-600">
                            You saved additional ₹{selectedCoupon}
                        </p>
                        <button className="mt-1 text-pink-500 font-semibold" onClick={() => setSelectedCoupon(0)}>
                            EDIT
                        </button>
                    </div>

                    {/* GIFTING */}
                    <div className="bg-white p-4">
                        <h3 className="font-semibold mb-1">
                            GIFTING & PERSONALISATION
                        </h3>
                        <p className="text-gray-500">
                            Buying for a loved one?
                        </p>
                        <button className="mt-2 font-semibold text-pink-500">
                            ADD GIFT PACKAGE
                        </button>
                    </div>

                    {/* DONATION */}
                    <div className="bg-white  p-4">
                        <h3 className="font-semibold">
                            SUPPORT TRANSFORMATIVE SOCIAL WORK IN INDIA
                        </h3>
                        <div className="mt-2 flex gap-2">
                            {[10, 20, 50, 100].map((amt) => (
                                <button
                                    key={amt}
                                    className="border px-3 py-1 font-semibold"
                                >
                                    ₹{amt}
                                </button>
                            ))}
                        </div>
                        <p className="mt-1 text-pink-500">Know More</p>
                    </div>

                    {/* PRICE DETAILS */}
                    <div className="bg-white  p-4 space-y-2">
                        <h3 className="font-semibold">
                            PRICE DETAILS ({cartData.length} Items)
                        </h3>

                        <div className="flex justify-between">
                            <span>Total MRP</span>
                            <span>₹{totalMrp}</span>
                        </div>

                        <div className="flex justify-between text-green-600">
                            <span>Coupon Discount</span>
                            <span>- ₹{selectedCoupon}</span>
                        </div>

                        <div className="border-t pt-2 flex justify-between font-semibold ">
                            <span>Total Amount</span>
                            <span>₹{totalPayable}</span>
                        </div>
                    </div>

                    <button className="w-full bg-pink-500 py-3  font-semibold text-white" onClick={() => handlePlaceOrder()}>
                        PLACE ORDER
                    </button>
                </div>
            </div>
            {showModal &&
                <div className="fixed top-0 left-0 w-screen h-screen bg-[#00000059] backdrop-blur-xs grid place-items-center">
                    <div className="w-100 h-100 bg-white grid place-items-center py-10 rounded-xl relative">
                        <button className="absolute top-0 left-0 font-bold bg-red-600 text-white px-4 py-2 rounded-full -translate-1/2" type="button" onClick={() => {
                            setshowModal(false);
                            clearCart();
                            router.push('/');
                        }}>x</button>
                        <h1 className="font-semibold text-5xl">
                            Order Placed
                        </h1>
                        <FontAwesomeIcon icon={faSmile} className='text-9xl text-[#55e613]' />
                    </div>
                </div>
            }
        </div>
    );
}
