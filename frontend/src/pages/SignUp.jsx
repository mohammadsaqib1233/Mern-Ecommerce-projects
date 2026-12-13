
import React from 'react';
import { useState } from 'react';
import api from '../api/axios';

const SignUp = () => {

  const [form, SetForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [mssg, SetMssge] = useState("");

  const handlechange = (e) => {
    SetForm({
      ...form,
      [e.target.name]: e.target.value
    });

  }

  const handleSunmit = async (e) => {
    e.preventDefault();
    try {

      const response = await api.post("/auth/signup", form);
      SetMssge(response.data.message);
      console.log(response.data.message);

    } catch (err) {
      SetMssge(err.response?.data?.message || "An error Occures");
    }
  }


  return (
    <div className='flex items-center justify-center min-h-screen bg-gray-100'>
      <div className='bg-white p-8 rounded-lg shadaw-md w-full max-w-sm'>
        <h2 className='text-2xl font-bold mb-6 text-center'>Create Account</h2>

        {
          mssg && (
            <div className='mb-4 text-center text-sm text-blue-600 font-medium'>
              {mssg}
            </div>
          )}

        <form onSubmit={handleSunmit} className='space-y-4'>
          <input type="text" name="name" id="" onChange={handlechange} placeholder='Enter Your Name' value={form.name} className='w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500' required />
          <input type="email" name="email" id="" onChange={handlechange} placeholder='Enter Your Email' value={form.email} className='w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500' required />
          <input type="password" name="password" id="" onChange={handlechange} placeholder='Enter Your Password' value={form.password} className='w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500' required />
          <button type="submit" className='w-full px-3 py-2 bg-blue-950 text-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500' required>
            Sign Up
          </button>
        </form>
      </div>
    </div>
  )
}

export default SignUp
