import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHeart, faUser } from '@fortawesome/free-regular-svg-icons'
import { faBagShopping, faSearch } from '@fortawesome/free-solid-svg-icons'
import { useAuthStore } from '../store/authStore'
import { useCartStore } from '../store/cartStore'
import { usePathname } from 'next/navigation'

type HoverCategory = {
  [categoryName: string]: string[];
};

type HoverInfo = {
  data: HoverCategory;
};

const Navbar = () => {
  const location = usePathname().split('/').join("");
  const cartCount = useCartStore((state: any) => state.items.length);

  const hoverInfo = {
    men: {
      'Topwear': [
        'T-Shirts',
        'Casual Shirts',
        'Formal Shirts',
        'Sweatshirts',
        'Sweaters',
        'Jackets',
        'Blazers & Coats',
        'Suits',
        'Rain Jackets'
      ],

      'Indian & Festive Wear': [
        'Kurtas & Kurta Sets',
        'Sherwanis',
        'Nehru Jackets',
        'Dhotis'
      ],

      'Bottomwear': [
        'Jeans',
        'Casual Trousers',
        'Formal Trousers',
        'Shorts',
        'Track Pants & Joggers'
      ],

      'Innerwear & Sleepwear': [
        'Briefs & Trunks',
        'Boxers',
        'Vests',
        'Sleepwear & Loungewear',
        'Thermals'
      ],

      'Footwear': [
        'Casual Shoes',
        'Sports Shoes',
        'Formal Shoes',
        'Sneakers',
        'Sandals & Floaters',
        'Flip Flops',
        'Socks'
      ],

      'Personal Care & Grooming': [
        'Makeup',
        'Skincare',
        'Premium Beauty',
        'Fragrances',
        'Grooming Appliances'
      ],

      'Fashion Accessories': [
        'Wallets',
        'Belts',
        'Perfumes',
        'Trimmers',
        'Caps & Hats',
        'Mufflers, Scarves & Gloves',
        'Rings & Wristwear'
      ],

      'Sports & Active Wear': [
        'Sports Shoes',
        'Sports Sandals',
        'Active T-Shirts',
        'Track Pants & Shorts',
        'Tracksuits',
        'Sports Accessories'
      ],

      'Gadgets': [
        'Smart Wearables',
        'Fitness Gadgets',
        'Headphones',
        'Speakers'
      ],

      'Plus Size': [
        'Topwear',
        'Bottomwear',
        'Activewear'
      ]
    }
  };


  return (
    <div className='w-full border-b-4 border-[#f8f8f8] h-[12vh] px-15 flex justify-between items-center gap-5' >
      <Link href="/" className='h-full py-2 overflow-hidden'>
        <Image
          src="/logo.svg"
          width={50}
          height={500}
          alt="Picture of the author"
          className='h-full'
        />
      </Link>
      <div className='flex gap-8 items-center font-bold text-[#4b4f5f] relative '>
        <Link href='/men' className='group'>
          <p>MEN</p>
          <HoverCard data={hoverInfo.men} />
        </Link>
        <Link href='/women' className='group'>
          <p>WOMEN</p>
          <HoverCard data={hoverInfo.men} /></Link>
        <Link href='/kids' className='group'>
          <p>KIDS</p>
          <HoverCard data={hoverInfo.men} />
        </Link>
        <Link href='/home' className='group'>
          <p>HOME</p>
          <HoverCard data={hoverInfo.men} />
        </Link>
        <Link href='/beauty' className='group'>
          <p>BEAUTY</p>
          <HoverCard data={hoverInfo.men} />
        </Link>
        <Link href='/genz' className='group'>
          <p>GENZ</p>
          <HoverCard data={hoverInfo.men} />
        </Link>
        <Link href='/studio' className='flex group'>
          <p>
            STUDIO
          </p>
          <sup className='relative text-red-400 font-bold top-1'> NEW </sup>
          <HoverCard data={hoverInfo.men} />
        </Link>
        <div className='px-4 py-1 bg-[#f5f5f6] flex items-center'>
          <FontAwesomeIcon icon={faSearch} className='text-sm text-[#aeafba]' />
          <input type="
        search" className='px-4 py-1 min-w-120 text-sm text-[#39393b] border-none outline-none' placeholder='Search for products, brands and more' />
        </div>
        {location != 'login' &&
          <div className='flex flex-col items-center group relative'>
            <FontAwesomeIcon icon={faUser} />
            <p className='font-bold text-sm'>
              Profile
            </p>
            <ProfileHoverCard />
          </div>
        }
        <Link href="/" className='flex flex-col items-center '>
          <FontAwesomeIcon icon={faHeart} />
          <p className='font-bold text-sm'>
            Wishlist
          </p>
        </Link>
        <Link href="/cart" className='flex flex-col items-center'>
          <FontAwesomeIcon icon={faBagShopping} />
          <p className='font-bold text-sm'>
            Bag
          </p>
          {cartCount > 0 &&
            <sup className='absolute bottom-full left-full text-sm text-red-500'>{cartCount}</sup>}
        </Link>
      </div>
    </div>
  )
}
const HoverCard = ({ data }: HoverInfo) => (
  <div className="absolute w-4/5 top-full left-0 h-[60vh] bg-white z-20 shadow-lg hidden group-hover:block">
    <div className="h-full px-8 py-6 gap-12 columns-4 overflow-y-auto overflow-x-clip">
      {Object.keys(data).map((type, index) => (
        <div key={index} className="mb-8 ">
          <h2 className="mb-3 font-bold text-sm text-pink-600 ">
            {type}
          </h2>

          {data[type].map((ele, i) => (
            <div
              key={i}
              className="text-sm py-1 text-gray-700 cursor-pointer"
            >
              {ele}
            </div>
          ))}
        </div>
      ))}
    </div>
  </div>
)

const ProfileHoverCard = () => {
  const isAuth = useAuthStore((state: any) => state.isAuthenticated);
  const user = useAuthStore((state: any) => state.user);
  return (
    <div className="absolute top-full left-full -translate-x-1/2 bg-white z-20 shadow-lg hidden group-hover:grid px-7 py-5 min-w-78 gap-y-2 divide-y divide-slate-200">
      <div className='py-4'>
        <h2>Welcome</h2>
        <p className='font-normal mb-2'>To access account and manage orders.</p>
        {!isAuth ? <Link href="/login" replace className='px-4 py-2 border border-slate-300 rounded-lg text-pink-600'>LOGIN / SIGNUP</Link> : <p>{`Welcome ${user.name}`}</p>}
      </div>
      <ul className='font-normal py-2'>
        <li>Orders</li>
        <li>Wishlist</li>
        <li>Gift Cards</li>
        <li>Contact Us</li>
        <li>Myntra insider <span className='bg-pink-500 text-white px-2 text-xs font-bold italic'>New</span></li>
      </ul>
      <ul className='font-normal py-2'>
        <li>Myntra Credit</li>
        <li>Coupons</li>
        <li>Saved Cards</li>
        <li>Saved VPA</li>
        <li>Saved Address</li>
      </ul>
    </div>
  )
}

export default Navbar