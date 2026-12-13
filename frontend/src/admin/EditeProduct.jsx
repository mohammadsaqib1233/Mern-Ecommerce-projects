import { useEffect, useState } from "react";
import api from "../api/axios";
import { useNavigate, useParams } from "react-router";


export default function EditeProduct() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [form, SetForm] = useState({
        title: "",
        description: "",
        price: "",
        category: "",
        image: "",
        stock: "",
    });

    const allowfield = ["title", "description", "price", "category", "image", "stock"];


    const loadProducts = async () => {
        const res = await api.get(`/products`);
        const product = res.data.find((p) => p._id === id);
        SetForm(product);
        console.log(form);
        
    }


    useEffect(() => {
        loadProducts();
    }, []);


    const handlechange = (e) => {
        SetForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };


    const handleSubmit = async (e) => {
        e.preventDefault();
        await api.put(`/products/update/${id}`, form);
        alert("Product Updated Succesfully");
        navigate("/admin/products");
    }


    return (
        <div className="max-w-lg max-auto mt-10 bg-white p-6 shadow rounded">
            <h2 className="text-2xl font-bold mb-6">Edit Project</h2>
            <form onSubmit={handleSubmit} className="space-y-3">
                {
                    allowfield.map((key) => {
                        return (
                        allowfield.includes(key) &&
                            <input
                                key={key}
                                name={key}
                                value={form[key]}
                                onChange={handlechange}
                                placeholder={key}
                                className="w-full p-2 border border-gray-300 rounded" /> )
                    })
                }
                <button type="submit" className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600">
                    Update Product
                </button>
            </form>
        </div>

    )

}

