"use client"
import Image from "next/image";
import Navbar from "./components/Navbar"
import Banner from "./components/Banner"
import Corousel from "./components/Corousel"
import CategoryCard from "./components/CategoryCard"
import { SwiperSlide } from "swiper/react";

export default function Home() {
  const cardImages = [
    'https://images.unsplash.com/photo-1521334884684-d80222895322',
    'https://images.unsplash.com/photo-1483985988355-763728e1935b',
    'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a',
    'https://images.unsplash.com/photo-1490481651871-ab68de25d43d',
    'https://images.unsplash.com/photo-1512436991641-6745cdb1723f'
  ]

  type CategoryCarousel = {
    category: string;
    collections: { images: string[] }[];
  };

  const categoryData: CategoryCarousel[] = [
    {
      category: "Kids Fashion",
      collections: [
        {
          images: [
            "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1503455637927-730bce8583c0?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1543852786-1cf6624b9987?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1604916287784-c324202b320c?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1596464716127-f2a82984de30?auto=format&fit=crop&w=1200&q=80",
          ],
        },
        {
          images: [
            "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1503455637927-730bce8583c0?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1543852786-1cf6624b9987?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1604916287784-c324202b320c?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1596464716127-f2a82984de30?auto=format&fit=crop&w=1200&q=80",
          ],
        }
      ],
    },
    {
      category: "Trendy Kidswear",
      collections: [
        {
          images: [
            "https://images.unsplash.com/photo-1600180758890-6b94519a8ba6?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1582719478185-2f0b7c62f38c?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1592878904946-b3cd8ae243d0?auto=format&fit=crop&w=1200&q=80",
          ],
        },
        {
          images: [
            "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1503455637927-730bce8583c0?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1543852786-1cf6624b9987?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1604916287784-c324202b320c?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1596464716127-f2a82984de30?auto=format&fit=crop&w=1200&q=80",
          ],
        }
      ],
    },
    {
      category: "Home & Comfort",
      collections: [
        {
          images: [
            "https://images.unsplash.com/photo-1582582494700-95d3c0f36f30?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1615874959474-d609969a20ed?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=1200&q=80",
          ],
        },
        {
          images: [
            "https://images.unsplash.com/photo-1600180758890-6b94519a8ba6?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1582719478185-2f0b7c62f38c?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1592878904946-b3cd8ae243d0?auto=format&fit=crop&w=1200&q=80",
          ],
        },
      ],
    },
    {
      category: "Jewellery & Accessories",
      collections: [
        {
          images: [
            "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1600180758895-7f28c8c5c1aa?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1588444837495-c6cfeb53f3a4?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=1200&q=80",
          ],
        },
        {
          images: [
            "https://images.unsplash.com/photo-1516826957135-700dedea698c?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1520975916090-3105956dac38?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1598032895397-b9472444bf93?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1516257984-b1b4d707412e?auto=format&fit=crop&w=1200&q=80",
          ],
        },
      ],
    },
    {
      category: "Men's Essentials",
      collections: [
        {
          images: [
            "https://images.unsplash.com/photo-1516826957135-700dedea698c?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1520975916090-3105956dac38?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1598032895397-b9472444bf93?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1516257984-b1b4d707412e?auto=format&fit=crop&w=1200&q=80",
          ],
        },
        {
          images: [
            "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1600180758895-7f28c8c5c1aa?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1588444837495-c6cfeb53f3a4?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=1200&q=80",
          ],
        },
      ],
    },
  ];


  return (
    <div>
      <div className="max-h-[12vh]">
        <Navbar />
      </div>
      <Banner mes="FLAT 300 OFF" code="MYNTRA300"></Banner>
      <Corousel>
        {cardImages.map((src, i) => (
          <SwiperSlide key={i}>
            <Image
              src={src}
              width='1024'
              height='1024'
              alt="Picture of the author"
              className='h-full w-full object-top'
            />
          </SwiperSlide>
        ))}
      </Corousel>
      <CategoryCard categoryData={categoryData} />
    </div>
  );
}
