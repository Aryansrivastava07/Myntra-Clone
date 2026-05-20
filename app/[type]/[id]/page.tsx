"use client"
import React, { useEffect, useState } from 'react'
import Navbar from '../../components/Navbar'
import ProductDetail from '../../components/ProductDetail'
import { ProductSchema } from '@/app/Types/ProductSchema'
const Detials = ({ params }: any) => {
  const [id, setId] = useState("");
  const [type, setType] = useState("");
  const [productData, setProductData] = useState<ProductSchema>();
  useEffect(() => {
    async function setTypeFunc() {
      const typeParams = await params;
      setId(typeParams.id)
      setType(typeParams.type)
    }
    setTypeFunc();
  }, []);
  useEffect(() => {
    async function getData() {
      if (!id) return;
      const data = await fetch(`/api/products/${id}`);
      const json = await data.json();
      const products = await json.Product;
      setProductData(products);
    }
    getData();
  }, [id])
  return (
    <div>
      <Navbar />
      <h2 className='w-full px-4 py-1'>
        Home / Clothing / {type} / <span className='font-bold'>{decodeURIComponent(id)}</span>
      </h2>
      {productData &&
        <ProductDetail data={productData} />
      }
    </div>
  )
}

export default Detials