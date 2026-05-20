import React, { useState } from 'react'
import Image from 'next/image';
import { useParams } from 'next/navigation';
import Link from 'next/link';

const Display = ({ data }: any) => {
    const params = useParams();
    return (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {data.map((ele: any, index: number) => (
                <Link href={`${params.type}/${ele.id}`} key={index}>
                    <Card cardDetails={ele} />
                </Link>
            ))}
        </div>
    );
};

const Card = ({ cardDetails }: any) => {
    const [url, setUrl] = useState('')
    const discount = Math.round(
        ((cardDetails.mrp - cardDetails.offerPrice) / cardDetails.mrp) * 100
    );
    const imageUrl = async () => {
        const images = await fetch(cardDetails.imageUrl);
        const json = await images.json();
        const url = json.results[0].urls.full;
        setUrl(url);
    }
    imageUrl();
    return (
        <div className="bg-white cursor-pointer transition-shadow duration-200 p-5">
            <div className="relative h-70 w-full overflow-hidden">
                {url &&
                    <Image
                        src={url}
                        alt={cardDetails.model}
                        fill
                        sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 20vw"
                        className="object-cover"
                        priority={false}
                    />
                }
                <div className="absolute bottom-2 left-2 z-10 flex items-center gap-1 bg-white/90 px-2 py-1 rounded text-[12px] font-medium text-[#282c3f] shadow">
                    <span className="text-[#14958f] font-semibold">
                        ⭐ {cardDetails.rating}
                    </span>
                    <span className="text-[#878787]">
                        | {cardDetails.numberOfBuys}
                    </span>
                </div>
            </div>

            <div className="px-2 py-2">

                <h3 className="text-[14px] font-bold text-[#282c3f] leading-tight">
                    {cardDetails.brand}
                </h3>

                <p className="text-[13px] text-[#535766] truncate mt-0.5">
                    {cardDetails.model}
                </p>

                <div className="flex items-center gap-2 mt-1">
                    <span className="text-[14px] font-bold text-[#282c3f]">
                        ₹{cardDetails.offerPrice}
                    </span>

                    <span className="text-[12px] text-[#7e818c] line-through">
                        ₹{cardDetails.mrp}
                    </span>

                    <span className="text-[12px] font-semibold text-[#ff905a]">
                        ({discount}% OFF)
                    </span>
                </div>
            </div>
        </div>
    );
};
export default Display