import React from 'react'
import { assets } from '../assets/assets'
import { FaInstagram, FaWhatsapp, FaFacebookF } from 'react-icons/fa'

const Footer = () => {
  return (
    <div className="my-10 mt-40 text-sm">
      <div className="flex justify-between items-start gap-10 flex-wrap">

        {/* Logo + Brand Quote */}
        <div className="flex-1 min-w-[250px]">
          <h1 className='mb-5  text-3xl font-bold tracking-wide '>Satvik Clothing</h1>
          <p className="text-gray-600 leading-relaxed">
            <span className="font-medium text-gray-800">
              Satvik Clothing
            </span>{' '}
            — Where purity meets timeless style.
          </p>
        </div>

        {/* Company Links */}
        <div className="flex-1 min-w-[150px]">
          <p className="text-xl font-medium mb-5">COMPANY</p>
          <ul className="flex flex-col gap-2 text-gray-600">
            <li className="cursor-pointer hover:text-black transition">Home</li>
            <li className="cursor-pointer hover:text-black transition">About Us</li>
            <li className="cursor-pointer hover:text-black transition">Delivery</li>
            <li className="cursor-pointer hover:text-black transition">Privacy Policy</li>
          </ul>
        </div>

        {/* Contact + Social Icons */}
        <div className="flex-1 min-w-[150px]">
          <p className="text-xl font-medium mb-5">GET IN TOUCH</p>
          <ul className="flex flex-col gap-1 text-gray-600">
            <li>📞 +91 9307832215</li>
            <li>✉️ abhishekbharambe@902.com</li>
          </ul>

          {/* Social Media Icons */}
          <div className="flex gap-4 mt-4">
            <a
              href="https://www.instagram.com/satvik_clothing_08/"
              className="text-gray-600 hover:text-pink-600 transition"
              aria-label="Instagram"
            >
              <FaInstagram size={30} />
            </a>
            <a
              href="https://api.whatsapp.com/message/ZPSGE6N4WFNRN1?autoload=1&app_absent=0&utm_source=ig"
              className="text-gray-600 hover:text-green-500 transition"
              aria-label="WhatsApp"
            >
              <FaWhatsapp size={30} />
            </a>
            <a
              href="#"
              className="text-gray-600 hover:text-blue-600 transition"
              aria-label="Facebook"
            >
              <FaFacebookF size={30} />
            </a>
          </div>
        </div>

      </div>

      {/* Bottom Copyright */}
      <div className="text-center text-gray-400 text-xs mt-10">
        © {new Date().getFullYear()} Satvik Clothing. All rights reserved.
      </div>
    </div>
  )
}

export default Footer
