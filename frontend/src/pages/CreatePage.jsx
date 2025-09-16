import React, { useEffect } from 'react';
import toast from 'react-hot-toast';
const CreatePage = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    sendData(data);
  };

  const sendData = async (data) => {
    try {
      const respose = await fetch('http://localhost:3000/api/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });
      if (respose.ok) {
        const result = await respose.json();
        toast.success(result.message);
      }
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <main className="max-w-6xl mx-auto p-4 text-black dark:text-white">
      <div className="flex flex-col items-center">
        <h1 className="text-3xl font-bold my-10">Create New Product</h1>
        <form
          className="flex flex-col w-full max-w-md gap-4 p-6 border rounded-lg shadow-lg bg-slate-200 dark:bg-slate-900 dark:border-slate-700"
          onSubmit={handleSubmit}
        >
          {/* Name */}
          <div className="flex flex-col gap-2">
            <label htmlFor="name" className="font-medium">
              Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="Product Name"
              className="p-2 rounded border border-gray-300 bg-white dark:bg-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-yellow-300 transition"
              required
            />
          </div>

          {/* Price */}
          <div className="flex flex-col gap-2">
            <label htmlFor="price" className="font-medium">
              Price
            </label>
            <input
              type="number"
              id="price"
              name="price"
              placeholder="$99.99"
              className="p-2 rounded border border-gray-300 bg-white dark:bg-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-yellow-300 transition"
              required
              min="0"
              step="0.01"
            />
          </div>

          {/* Image URL */}
          <div className="flex flex-col gap-2">
            <label htmlFor="image" className="font-medium">
              Image URL
            </label>
            <input
              type="url"
              id="image"
              name="image"
              placeholder="https://example.com/image.jpg"
              className="p-2 rounded border border-gray-300 bg-white dark:bg-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-yellow-300 transition"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="bg-yellow-500 hover:bg-yellow-600 text-black dark:text-white p-2 rounded font-semibold transition-colors duration-300 cursor-pointer"
          >
            Create Product
          </button>
        </form>
      </div>
    </main>
  );
};

export default CreatePage;
