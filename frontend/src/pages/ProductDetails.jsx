import React from 'react';
import api from '../api/axios';
import { useParams } from 'react-router';
import { useState, useEffect } from 'react';

export default function ProductDetails() {
  const { id } = useParams();
  const [product, SetProducts] = useState([]);


  const loadProducts = async () => {
    const res = await api.get('/products/');
    console.log(res);

    const p = res.data.find((item) => item._id === id);
    SetProducts(p);

  }

  useEffect(() => {
    loadProducts();
  }, [])

  if (!product) {

    return <div>Loading...</div>
  }

  console.log(product);
  return (
    <div className='p-6 max-w-3xl mx-auto'>
      <img src={product.image} alt={product.title} className='w-full' />
      <h1 className='text-2xl font-bold mt-4'>{product.title}</h1>
      <p className='text-2xl font-bold mt-4'>{product.description}</p>
      <p className='text-2xl font-bold mt-4'>${product.price}</p>
      <button className='mt-6 py-4 px-2 bg-blue-600 text-white rounded hover:bg-blue-700'>
        Add t0 Cart
      </button>
    </div>
  )
}

