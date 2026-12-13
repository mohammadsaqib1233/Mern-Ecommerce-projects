import { useState, useEffect } from "react";
import { Link } from "react-router";
import api from "../api/axios.js";


export default function Home() {
  const [products, SetProduct] = useState([]);
  const [search, SetSearch] = useState("");
  const [category, SetCategory] = useState("");


  const loadProduct = async () => {
    const res = await api.get(`/products?search=${search}&category=${category}`);
    SetProduct(res.data);

    // console.log(res);

  }

  useEffect(() => {
    loadProduct();
  }, [search, category]);

  const addToCart = async (productId) => {
    const userId = localStorage.getItem("userId");
    if (!userId) {
      alert("Please Log in to add items to your cart.");
      return;
    }


    const res = await api.post(`/cart/add`, { userId, productId });

    const total = res.data.cart.items.reduce(
      (sum, item) => sum + item.productId.price * item.quantity, 0
    );

    localStorage.setItem("cartCount", total)
    window.dispatchEvent(new Event("cartCount"));


  }


  return (
    <div className='p-6'>

      {/* {search }  */}
      <div className='mb-4 flex gap-3'>

        <input value={search} onChange={(e) => SetSearch(e.target.value)} placeholder='Search Products...' className='border px-3 py-2 rounded w-1/2' />

        {/* {category }  */}

        <select value={category} onChange={(e) => SetCategory(e.target.value)} className='border px-3 py-2 rounded' >
          <option value="">All Categories</option>
          <option value="Mobile">Mobile</option>
          <option value="Laptop">Laptop</option>
          <option value="freeze">freeze</option>
        </select>
      </div>

      {/* {Product grid }  */}

      <div className='grid grid-cols-2 md:grid-cols-4 gap-5 mt-20'>
        {products.map((product) => {
          return (
            <div key={product._id} className="border p-3 rounded shadow">
              <Link to={`/product/${product._id}`} className='border p-3 rounded shadow hover:shadow-lg transition' >
                <img src={product.image} alt={product.title} className='w-full h-40 object-cover bg-white rounded' />
                <h2 className='text-gray-600'>${product.title}</h2>
                <p className='text-gray-600'>${product.price}</p>
                <button onClick={() => addToCart(product._id)} className="mt-2 w-full bg-blue-500 text-white px-3 py-2 rounded-2xl">Add to Cart</button>
              </Link>

            </div>
          )
        })}

      </div>

    </div >
  )

}