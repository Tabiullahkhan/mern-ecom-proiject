import { useState, useEffect } from 'react';
import axiosInstance from '../../api/axiosInstance';

const emptyForm = { name: '', description: '', price: '', category: '', brand: '', stock: '' };

const inputClass =
  'w-full border border-[#1B2A4A]/20 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#F5A623]';
const labelClass = 'block text-xs font-mono uppercase tracking-wide text-[#334155]/60 mb-1';

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);

  const fetchProducts = async () => {
    try {
      const { data } = await axiosInstance.get('/products?limit=100');
      setProducts(data.products);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setImageFile(file);
    if (file) setImagePreview(URL.createObjectURL(file));
  };

  const resetForm = () => {
    setForm(emptyForm);
    setImageFile(null);
    setImagePreview('');
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setUploading(true);

    try {
      let images = [];
      if (imageFile) {
        const formData = new FormData();
        formData.append('image', imageFile);
        const { data } = await axiosInstance.post('/upload', formData, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
        images = [{ url: data.url, public_id: data.public_id }];
      }

      const payload = { ...form, price: Number(form.price), stock: Number(form.stock) };
      if (images.length > 0) payload.images = images;

      if (editingId) {
        await axiosInstance.put(`/products/${editingId}`, payload);
      } else {
        if (images.length === 0) {
          setError('Please select an image for the new product');
          setUploading(false);
          return;
        }
        await axiosInstance.post('/products', payload);
      }

      resetForm();
      fetchProducts();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save product');
    } finally {
      setUploading(false);
    }
  };

  const handleEdit = (product) => {
    setForm({
      name: product.name,
      description: product.description,
      price: product.price,
      category: product.category,
      brand: product.brand,
      stock: product.stock,
    });
    setImagePreview(product.images?.[0]?.url || '');
    setImageFile(null);
    setEditingId(product._id);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this product?')) return;
    try {
      await axiosInstance.delete(`/products/${id}`);
      fetchProducts();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete product');
    }
  };

  if (loading) return <p className="text-[#334155]">Loading products...</p>;

  return (
    <div>
      <h2 className="font-display font-bold text-2xl text-[#1B2A4A] mb-6">Manage Products</h2>
      {error && (
        <p className="text-[#D64545] text-sm bg-[#D64545]/10 rounded-md px-3 py-2 mb-4">{error}</p>
      )}

      <form onSubmit={handleSubmit} className="bg-white border border-[#1B2A4A]/10 rounded-xl p-6 mb-8 max-w-md">
        <h3 className="font-display font-semibold text-[#1B2A4A] mb-4">
          {editingId ? 'Edit Product' : 'Add New Product'}
        </h3>

        <div className="mb-3">
          <label className={labelClass}>Product Image</label>
          <input type="file" accept="image/*" onChange={handleFileChange} className="text-sm" />
        </div>

        {imagePreview && (
          <img src={imagePreview} alt="Preview" className="w-24 h-24 object-cover rounded-md mb-3" />
        )}

        <div className="mb-3">
          <label className={labelClass}>Name</label>
          <input name="name" value={form.name} onChange={handleChange} required className={inputClass} />
        </div>
        <div className="mb-3">
          <label className={labelClass}>Description</label>
          <textarea name="description" value={form.description} onChange={handleChange} required rows={3} className={inputClass} />
        </div>
        <div className="grid grid-cols-2 gap-3 mb-3">
          <div>
            <label className={labelClass}>Price</label>
            <input type="number" name="price" value={form.price} onChange={handleChange} required className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Stock</label>
            <input type="number" name="stock" value={form.stock} onChange={handleChange} required className={inputClass} />
          </div>
        </div>
        <div className="mb-3">
          <label className={labelClass}>Category</label>
          <input name="category" value={form.category} onChange={handleChange} required className={inputClass} />
        </div>
        <div className="mb-4">
          <label className={labelClass}>Brand</label>
          <input name="brand" value={form.brand} onChange={handleChange} className={inputClass} />
        </div>

        <div className="flex gap-2">
          <button
            type="submit"
            disabled={uploading}
            className="bg-[#1B2A4A] text-white font-semibold px-5 py-2 rounded-md hover:bg-[#1B2A4A]/90 disabled:opacity-50 transition-colors"
          >
            {uploading ? 'Saving...' : editingId ? 'Update Product' : 'Create Product'}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="px-5 py-2 rounded-md border border-[#1B2A4A]/20 text-[#334155] hover:bg-[#1B2A4A]/5 transition-colors"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="bg-white border border-[#1B2A4A]/10 rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[#1B2A4A]/10 bg-[#1B2A4A]/5 text-left">
              <th className="p-3 font-mono text-xs uppercase text-[#334155]/60">Image</th>
              <th className="p-3 font-mono text-xs uppercase text-[#334155]/60">Name</th>
              <th className="p-3 font-mono text-xs uppercase text-[#334155]/60 text-center">Price</th>
              <th className="p-3 font-mono text-xs uppercase text-[#334155]/60 text-center">Stock</th>
              <th className="p-3 font-mono text-xs uppercase text-[#334155]/60 text-center">Category</th>
              <th className="p-3 font-mono text-xs uppercase text-[#334155]/60 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p._id} className="border-b border-[#1B2A4A]/5 last:border-0">
                <td className="p-3">
                  <img
                    src={p.images?.[0]?.url || 'https://placehold.co/40'}
                    alt={p.name}
                    className="w-10 h-10 object-cover rounded-md"
                  />
                </td>
                <td className="p-3 text-[#1B2A4A] font-medium">{p.name}</td>
                <td className="p-3 text-center font-mono">${p.price}</td>
                <td className="p-3 text-center">{p.stock}</td>
                <td className="p-3 text-center text-[#334155]/60">{p.category}</td>
                <td className="p-3 text-center space-x-2">
                  <button onClick={() => handleEdit(p)} className="text-[#1B2A4A] hover:underline">
                    Edit
                  </button>
                  <button onClick={() => handleDelete(p._id)} className="text-[#D64545] hover:underline">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminProducts;