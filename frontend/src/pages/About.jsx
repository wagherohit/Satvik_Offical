import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsletterBox from '../components/NewsletterBox'

const About = () => {
  return (
    <>
      {/* ABOUT US */}
      <div className="text-2xl text-center pt-8 border-t">
        <Title text1={'ABOUT'} text2={'US'} />
      </div>

      <div className="my-10 flex flex-col md:flex-row gap-16">
        <img
          className="w-full md:max-w-[450px]"
          src={assets.about_img}
          alt="About Satvik Clothing"
        />

        <div className="flex flex-col justify-center gap-6 md:w-2/4 text-gray-600">
          <p>
            Satvik Clothing is a modern fashion brand built on the values of
            simplicity, quality, and authenticity. We believe clothing should
            feel natural, look timeless, and fit effortlessly into everyday life.
          </p>

          <p>
            Inspired by clean design and mindful living, Satvik Clothing blends
            traditional sensibilities with contemporary styles to create pieces
            that are both comfortable and stylish.
          </p>

          <b className="text-gray-800">Our Mission</b>

          <p>
            Our mission is to deliver thoughtfully crafted apparel that reflects
            purity in design, honesty in quality, and confidence in every wear.
            We aim to make fashion that feels good — inside and out.
          </p>
        </div>
      </div>

      {/* WHY CHOOSE US */}
      <div className="text-xl py-4">
        <Title text1={'WHY'} text2={'CHOOSE US'} />
      </div>

      <div className="flex flex-col md:flex-row text-sm mb-20">
        <div className="border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5">
          <b>Quality Assurance</b>
          <p className="text-gray-600">
            Every product is carefully crafted using premium fabrics and strict
            quality checks to ensure comfort, durability, and long-lasting wear.
          </p>
        </div>

        <div className="border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5">
          <b>Convenience</b>
          <p className="text-gray-600">
            From easy browsing to smooth checkout and reliable delivery, we make
            your shopping experience simple, fast, and hassle-free.
          </p>
        </div>

        <div className="border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5">
          <b>Exceptional Customer Service</b>
          <p className="text-gray-600">
            Our dedicated support team is always ready to assist you, ensuring a
            friendly and responsive experience at every step.
          </p>
        </div>
      </div>

      {/* NEWSLETTER */}
      {/* <NewsletterBox /> */}
    </>
  )
}

export default About
