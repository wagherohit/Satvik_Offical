import axios from "axios";
import React, { useEffect, useState } from "react";
import { backendUrl, currency } from "../App";
import { toast } from "react-toastify";

const List = ({ token }) => {
  const [list, setList] = useState([]);

  // ✅ Fetch product list from backend
  const fetchList = async () => {
    try {
      const response = await axios.get(`${backendUrl}/api/product/list`);

      if (response.data.products) {
        setList(response.data.products);
      } else {
        toast.error(response.data.message || "No products found");
      }
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || error.message);
    }
  };

  // ✅ Remove a product
  const removeProduct = async (id) => {
    try {
      const response = await axios.post(
        `${backendUrl}/api/product/remove`,
        { id },
        { headers: { token } }
      );

      console.log(response.data); // for debugging

      if (response.data.success) {
        toast.success(response.data.message || "Product removed successfully!");
        // Refresh list dynamically
        await fetchList();
        // OR, if you want full page reload instead:
        // setTimeout(() => window.location.reload(), 1000);
      } else {
        toast.error(response.data.message || "Failed to remove product");
      }
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || error.message);
    }
  };

  useEffect(() => {
    fetchList();
  }, []);

  return (
    <>
      <p className="mb-2 font-semibold text-lg">All Products List</p>

      <div className="flex flex-col gap-2">
        {/* Table header */}
        <div className="hidden md:grid grid-cols-[1fr_3fr_1fr_1fr_1fr] items-center py-1 px-2 border bg-gray-100 text-sm">
          <b>Image</b>
          <b>Name</b>
          <b>Category</b>
          <b>Price</b>
          <b className="text-center">Action</b>
        </div>

        {/* Product list */}
        {list.map((item, idx) => (
          <div
            key={idx}
            className="grid grid-cols-[1fr_3fr_1fr_1fr_1fr] items-center border p-2 rounded-md"
          >
            <img
              src={item.image[0]}
              alt={item.name}
              className="w-16 h-16 object-cover rounded-md"
            />
            <p>{item.name}</p>
            <p>{item.category}</p>
            <p>
              {currency}
              {item.price}
            </p>
            <p
              onClick={() => removeProduct(item._id)}
              className="text-center text-red-500 font-bold cursor-pointer hover:text-red-700"
              title="Delete product"
            >
              X
            </p>
          </div>
        ))}

        {/* Empty state */}
        {list.length === 0 && (
          <p className="text-gray-500 text-center py-4">
            No products found.
          </p>
        )}
      </div>
    </>
  );
};

export default List;
