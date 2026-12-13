import { useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router";


export default function AddProduct() {
    const [form, SetForm] = useState({

        title: "",
        description: "",
        price: "",
        category: "",
        image: "",
        stock: "",
    });


    const navigate = useNavigate();

    const handleChange = (e) => {
        SetForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };



    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post("/products/add", form);
            alert("Product Added sucessfully");
            navigate("/admin/products");
        } catch (error) {
            console.log("Error adding Product", error);
        }
    }

    return (
        <div className="max-w-lg max-auto mt-10 bg-white p-6 shadow rounded">
            <h2 className="text-2xl font-bold mb-6">Add New Project</h2>
            <form onSubmit={handleSubmit} className="space-y-3 text-center">
                {
                    Object.keys(form).map((key) => {
                        return (
                            <input
                                key={key}
                                name={key}
                                value={form[key]}
                                onChange={handleChange}
                                placeholder={key}
                                className="w-full p-2 border border-gray-200 rounded"
                            />
                        )
                    })
                }
                <button className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600">
                    Add Product
                </button>
            </form>
        </div>
    )

}

