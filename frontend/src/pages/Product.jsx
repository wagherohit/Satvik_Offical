import React, { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext'
import RalatedProducts from '../components/RalatedProducts'
import { toast } from 'react-toastify'

const Product = () => {
  const { productId } = useParams()
  const { products, currency, addToCart } = useContext(ShopContext)

  const [productData, setProductData] = useState(null)
  const [image, setImage] = useState('')
  const [size, setSize] = useState('')

  const fetchProductData = () => {
    if (products && products.length > 0) {
      const foundProduct = products.find(item => item._id === productId)
      if (foundProduct) {
        setProductData(foundProduct)
        setImage(foundProduct.image[0])
      }
    }
  }

  useEffect(() => {
    fetchProductData()
  }, [productId, products])

  // 🔥 Add To Cart Handler with Toast
  const handleAddToCart = () => {
    if (!size) {
      toast.error("Please select a size")
      return
    }

    addToCart(productData._id, size)
    toast.success("Product added to cart 🛒")
  }

  return productData ? (
    <div className="border-t-2 pt-10 transition-opacity ease-in duration-500 opacity-100">

      {/* ===== Product Section ===== */}
      <div className="flex flex-col sm:flex-row gap-12">

        {/* Images */}
        <div className="flex-1 flex flex-col-reverse sm:flex-row gap-3">
          <div className="flex sm:flex-col overflow-x-auto sm:overflow-y-scroll">
            {productData.image.map((item, idx) => (
              <img
                key={idx}
                src={item}
                alt=""
                onClick={() => setImage(item)}
                className="w-[24%] sm:mb-3 cursor-pointer rounded-md hover:opacity-80"
              />
            ))}
          </div>

          <div className="flex-1 flex justify-center">
            <img
              src={image}
              alt=""
              className="w-full max-w-md rounded-lg"
            />
          </div>
        </div>

        {/* Info */}
        <div className="flex-1">
          <h2 className="text-2xl font-semibold">{productData.name}</h2>
          <p className="text-gray-600 my-2">{productData.description}</p>
          <p className="text-xl font-bold text-green-700 mb-5">
            {currency}{productData.price}
          </p>

          {/* Sizes */}
          <div className="flex flex-col gap-4 my-8">
            <p>Select Size</p>
            <div className="flex gap-2">
              {productData.sizes.map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => setSize(item)}
                  className={`border px-4 py-2 ${
                    size === item ? 'border-orange-500' : ''
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {/* Add To Cart */}
          <button
            onClick={handleAddToCart}
            className="bg-black text-white px-6 py-2 rounded-md hover:bg-gray-800"
          >
            Add to Cart
          </button>

          <hr className="mt-8 sm:w-4/5" />

          <div className="text-sm text-gray-500 mt-5">
            <p>✔ 100% Original Product</p>
            <p>✔ Cash on delivery available</p>
            <p>✔ Easy return & exchange within 7 days</p>
          </div>
        </div>
      </div>

      {/* Description */}
      <div className="mt-20">
        <div className="flex">
          <b className="border px-5 py-3 text-sm">Description</b>
          <p className="border px-5 py-3 text-sm">Reviews (122)</p>
        </div>
        <div className="border px-6 py-6 text-sm text-gray-500">
           <p>
            Crafted using premium-quality fabric, this product offers superior
            comfort, breathability, and durability. Each detail is carefully
            designed to ensure a refined finish and a perfect fit.
          </p>
           <p className="mt-3">
            Whether worn casually or styled for special occasions, this piece
            embodies the essence of Satvik Clothing — pure design, honest quality,
            and effortless style.
          </p>
        </div>
      </div>

      {/* Related Products */}
      <RalatedProducts
        category={productData.category}
        subCategory={productData.subCategory}
      />

    </div>
  ) : (
    <div className="opacity-0"></div>
  )
}

export default Product
