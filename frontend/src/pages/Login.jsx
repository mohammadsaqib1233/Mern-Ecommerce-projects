import { useState } from "react";
import { useNavigate } from "react-router";
import React from 'react';
import api from "../api/axios";


const Login = () => {

  const [form, SetForm] = useState({
    "email": "",
    "password": ""
  })

  const [mssg, SetMssge] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    SetForm({
      ...form,
      [e.target.name]: e.target.value
    })

  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await api.post("/auth/login", form);

      console.log(response.data);

      // save token  to localStorage
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("userId", response.data.user.id);

      SetMssge("Login Successful");
      // redirect to Home Page 1 Second
      setTimeout(() => {
        navigate("/");
      }, 1000);

    } catch (err) {
      SetMssge(err.response?.data?.message || "An error Occures");
    }
  }



  return (

    <div className='flex items-center justify-center min-h-screen bg-gray-100'>
      <div className='bg-blue-100 p-8 rounded-lg shadaw-md w-full max-w-sm'>
        <h2 className='text-2xl font-bold mb-6 text-center'>Login your Account</h2>

        {
          mssg && (
            <div className='mb-4 text-center text-sm text-blue-600 font-medium'>
              {mssg}
            </div>
          )}

        <form onSubmit={handleSubmit} className='space-y-4'>
          <input type="email" name="email" id="" onChange={handleChange} placeholder='Enter Your Email' value={form.email} className='w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500' required />
          <input type="password" name="password" id="" onChange={handleChange} placeholder='Enter Your Password' value={form.password} className='w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500' required />
          <button type="submit" className='w-full px-3 py-2 border bg-black text-white border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500' required>
            Login
          </button>
        </form>
      </div>
    </div>
  )
}

export default Login
