import React, { useState, useContext } from 'react'
import axios from 'axios'
import { ShopContext } from '../context/ShopContext'
import { toast } from 'react-toastify'
import { useLocation } from 'react-router-dom'

const VerifyOtp = () => {
  const [otp, setOtp] = useState('')
  const { setToken, backendUrl, navigate } = useContext(ShopContext)
  const location = useLocation()
  const email = location.state?.email

  const verifyHandler = async (e) => {
    e.preventDefault()
    try {
      const response = await axios.post(backendUrl + '/api/user/verify-otp', { email, otp }) // ✅ updated backend route
      if (response.data.success) {
        setToken(response.data.token)
        localStorage.setItem('token', response.data.token)
        toast.success("Email verified successfully")
        navigate('/')
      } else {
        toast.error(response.data.message)
      }
    } catch (error) {
      toast.error("OTP verification failed")
    }
  }

  return (
    <form onSubmit={verifyHandler} className='flex flex-col items-center mt-20 gap-4 w-[90%] sm:max-w-96 m-auto'>
      <h2 className='text-2xl font-semibold'>Verify Email</h2>
      <input
        type="text"
        value={otp}
        onChange={(e) => setOtp(e.target.value)}
        placeholder="Enter OTP"
        required
        className='w-full px-3 py-2 border border-gray-800'
      />
      <button className='bg-black text-white px-8 py-2'>Verify OTP</button>
    </form>
  )
}

export default VerifyOtp
