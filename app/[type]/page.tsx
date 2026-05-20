"use client"
import React, { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import Sidebar from '../components/Sidebar'
import Display from '../components/Display'
import { ProductSchema } from '../Types/ProductSchema'

const page = ({ params }: any) => {
  const [type,setType] = useState("");
  const [data ,setData] = useState<ProductSchema[]>([]);
  const [shownData,setShownData] = useState<ProductSchema[]>([]);
  useEffect(()=>{
    async function setTypeFunc(){
      const typeParams = await params;
      setType(typeParams.type)
    }
    setTypeFunc();
  },[])
  useEffect(()=>{
    async function getData(){
      const data :any = await fetch('/api/products') ;
      const json = await data.json(); 
      const products : ProductSchema[] = await json.Products;
      setData(products);
      setShownData(products);
    }
    getData();
  },[])
  return (
    <div>
      <Navbar />
      <h2 className='w-full px-4 py-1'>
        Home / Clothing / <span className='font-bold'>{type}</span>
      </h2>
      <h3 className='px-4 py-1'>{type} - {data.length} items</h3>
      <div className='grid grid-cols-[1fr_5fr] border-t border-slate-500'>
        <Sidebar data = {data} showndata = {shownData} setData={setShownData}/>
        <Display data = {shownData} setData={setShownData}/>
      </div>
    </div>
  )
}

export default page