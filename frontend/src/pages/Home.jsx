import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import Hero from '../components/Hero';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editProduct, setEditProduct] = useState(null);
  const [formData, setFormData] = useState({ name: '', price: '', image: '' });

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await fetch('http://localhost:3000/api/products');
      const data = await res.json();
      setProducts(data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = (id) => {
    toast.custom((t) => (
      <div className="bg-white dark:bg-gray-800 p-4 rounded-md shadow-md flex flex-col gap-2 w-72">
        <p className="text-gray-900 dark:text-gray-100 font-medium text-sm">
          Are you sure you want to delete this product?
        </p>
        <div className="flex gap-2 justify-end text-sm">
          <button
            onClick={() => toast.dismiss(t.id)}
            className="px-3 py-1 rounded bg-gray-200 dark:bg-gray-700 
                       text-gray-900 dark:text-white hover:bg-gray-300 
                       dark:hover:bg-gray-600 transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            onClick={async () => {
              toast.dismiss(t.id);
              try {
                const res = await fetch(
                  `http://localhost:3000/api/products/${id}`,
                  { method: 'DELETE' }
                );
                if (res.ok) {
                  setProducts((prev) => prev.filter((p) => p._id !== id));
                  toast.success('Deleted successfully');
                } else {
                  toast.error('Delete failed');
                }
              } catch {
                toast.error('Delete failed');
              }
            }}
            className="px-3 py-1 rounded bg-red-500 text-white hover:bg-red-600 transition-colors cursor-pointer"
          >
            Confirm
          </button>
        </div>
      </div>
    ));
  };

  const openEditModal = (product) => {
    setEditProduct(product);
    setFormData({
      name: product.name,
      price: product.price,
      image: product.image,
    });
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(
        `http://localhost:3000/api/products/${editProduct._id}`,
        {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        }
      );
      const data = await res.json();
      if (res.ok) {
        setProducts((prev) =>
          prev.map((p) => (p._id === editProduct._id ? data.data : p))
        );
        setEditProduct(null);
        toast.success('Product updated');
      } else {
        toast.error('Update failed');
      }
    } catch {
      toast.error('Update failed');
    }
  };

if (loading) {
  return (
    <div className="flex justify-center items-center h-screen bg-gray-100 dark:bg-gray-900">
      <div className="flex flex-col items-center gap-4">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-yellow-500 border-t-transparent"></div>
        <p className="text-gray-900 dark:text-white text-lg font-medium">
          Loading products...
        </p>
      </div>
    </div>
  );
}

  return (
    <main className="min-h-screen p-6 bg-gray-100 dark:bg-gray-900 transition">
      <Hero />
      <h1 className="text-3xl font-bold text-center mb-10 text-gray-900 dark:text-white">
        Our Products
      </h1>

      {products.length === 0 ? (
        <div className="flex flex-col justify-center items-center h-80">
          <h2 className="text-xl mb-4 text-gray-900 dark:text-white">
            No Products Found 😢
          </h2>
          <Link to="create-page">
            <button
              className="bg-yellow-500 dark:bg-yellow-400 
                               text-black dark:text-gray-900 font-semibold 
                               py-2 px-4 rounded-md hover:bg-yellow-600 
                               dark:hover:bg-yellow-300 transition-colors cursor-pointer"
            >
              Add Product
            </button>
          </Link>
        </div>
      ) : (
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {products.map((product) => (
            <div
              key={product._id}
              className="bg-white dark:bg-slate-800 rounded-xl shadow 
                         flex flex-col overflow-hidden hover:shadow-lg 
                         hover:-translate-y-1 transition-all duration-300"
            >
              {/* الصورة */}
              <div className="aspect-square w-full overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* المحتوى */}
              <div className="p-4 flex flex-col justify-between flex-1">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white truncate mb-1">
                  {product.name}
                </h2>
                <p className="text-yellow-500 font-bold text-md mb-3">
                  ${product.price}
                </p>

                <div className="flex gap-2 text-sm">
                  <button
                    onClick={() => openEditModal(product)}
                    className="flex-1 bg-yellow-500 dark:bg-yellow-400 
                               text-black dark:text-gray-900 font-medium 
                               py-1.5 rounded hover:bg-yellow-600 
                               dark:hover:bg-yellow-300 transition-colors cursor-pointer"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(product._id)}
                    className="flex-1 bg-red-500 dark:bg-red-600 
                               text-white font-medium py-1.5 rounded 
                               hover:bg-red-600 dark:hover:bg-red-700 
                               transition-colors cursor-pointer"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Edit Modal */}
      {editProduct && (
        <div
          className="fixed inset-0 flex items-center justify-center bg-black/60 z-50"
          onClick={() => setEditProduct(null)}
        >
          <div
            className="bg-white dark:bg-slate-800 p-6 rounded-xl w-96 shadow-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">
              Edit Product
            </h2>
            <form className="flex flex-col gap-3" onSubmit={handleEditSubmit}>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleEditChange}
                className="p-2 rounded border border-gray-300 dark:border-gray-600 
                           bg-gray-100 dark:bg-gray-700 
                           text-gray-900 dark:text-white"
                placeholder="Product Name"
              />
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleEditChange}
                className="p-2 rounded border border-gray-300 dark:border-gray-600 
                           bg-gray-100 dark:bg-gray-700 
                           text-gray-900 dark:text-white"
                placeholder="Price"
              />
              <input
                type="text"
                name="image"
                value={formData.image}
                onChange={handleEditChange}
                className="p-2 rounded border border-gray-300 dark:border-gray-600 
                           bg-gray-100 dark:bg-gray-700 
                           text-gray-900 dark:text-white"
                placeholder="Image URL"
              />
              <div className="flex gap-2 mt-4 text-sm">
                <button
                  type="submit"
                  className="flex-1 bg-green-500 dark:bg-green-600 
                             text-white py-2 rounded hover:bg-green-600 
                             dark:hover:bg-green-700 transition-colors cursor-pointer"
                >
                  Save
                </button>
                <button
                  type="button"
                  onClick={() => setEditProduct(null)}
                  className="flex-1 bg-red-500 dark:bg-red-600 
                             text-white py-2 rounded hover:bg-red-600 
                             dark:hover:bg-red-700 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
};

export default Home;
