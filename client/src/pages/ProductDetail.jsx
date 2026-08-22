import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axiosInstance from '../api/axiosInstance';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const ProductDetail = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const { refreshCartCount } = useCart();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [reviewError, setReviewError] = useState('');
  const [reviewSuccess, setReviewSuccess] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);

  const fetchProduct = async () => {
    try {
      const { data } = await axiosInstance.get(`/products/${id}`);
      setProduct(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load product');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const handleAddToCart = async () => {
    if (!user) {
      navigate('/login');
      return;
    }
    try {
      await axiosInstance.post('/cart', { productId: id, quantity: Number(quantity) });
      setMessage('Added to cart!');
      refreshCartCount();
    } catch (err) {
      setMessage(err.response?.data?.message || 'Failed to add to cart');
    }
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    setReviewError('');
    setReviewSuccess('');
    setSubmittingReview(true);
    try {
      await axiosInstance.post(`/products/${id}/reviews`, { rating, comment });
      setReviewSuccess('Review submitted!');
      setComment('');
      setRating(5);
      fetchProduct();
    } catch (err) {
      setReviewError(err.response?.data?.message || 'Failed to submit review');
    } finally {
      setSubmittingReview(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 gap-10 animate-pulse">
        <div className="aspect-square bg-[#1B2A4A]/5 rounded-xl" />
        <div className="space-y-4">
          <div className="h-6 bg-[#1B2A4A]/5 rounded w-3/4" />
          <div className="h-4 bg-[#1B2A4A]/5 rounded w-1/2" />
          <div className="h-24 bg-[#1B2A4A]/5 rounded" />
        </div>
      </div>
    );
  }
  if (error) return <p className="text-center py-20 text-[#D64545]">{error}</p>;
  if (!product) return null;

  const userHasReviewed = product.reviews.some((r) => r.user === user?._id);

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="aspect-square rounded-xl overflow-hidden bg-[#F7F7F5] border border-[#1B2A4A]/10">
          <img
            src={product.images?.[0]?.url || 'https://placehold.co/500'}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-[#334155]/50">
            {product.category} • {product.brand}
          </span>
          <h1 className="font-display font-extrabold text-3xl text-[#1B2A4A] mt-2 mb-3">
            {product.name}
          </h1>

          <div className="flex items-center gap-3 mb-5">
            <span
              className="font-mono text-lg font-semibold text-[#1B2A4A] bg-[#F5A623]/15 pl-3 pr-2.5 py-1.5 rounded-r-md"
              style={{ borderLeft: '3px dashed #F5A623' }}
            >
              ${product.price}
            </span>
            <span className="text-sm text-[#334155]/70">
              ⭐ {product.averageRating.toFixed(1)} ({product.numReviews} review
              {product.numReviews !== 1 ? 's' : ''})
            </span>
          </div>

          <p className="text-[#334155] leading-relaxed mb-5">{product.description}</p>

          <p className="text-sm mb-6">
            {product.stock > 0 ? (
              <span className="text-[#1F9D55] font-medium">
                ● In stock ({product.stock} available)
              </span>
            ) : (
              <span className="text-[#D64545] font-medium">● Out of stock</span>
            )}
          </p>

          <div className="flex items-center gap-3">
            <input
              type="number"
              min="1"
              max={product.stock}
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              className="w-16 border border-[#1B2A4A]/20 rounded-md px-3 py-2 text-center focus:outline-none focus:ring-2 focus:ring-[#F5A623]"
            />
            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className="bg-[#1B2A4A] text-white font-semibold px-6 py-2 rounded-md hover:bg-[#1B2A4A]/90 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
            </button>
          </div>

          {message && <p className="mt-3 text-sm text-[#334155]">{message}</p>}
        </div>
      </div>

      <hr className="my-10 border-[#1B2A4A]/10" />

      <h2 className="font-display font-bold text-xl text-[#1B2A4A] mb-6">Reviews</h2>

      {product.reviews.length === 0 ? (
        <p className="text-[#334155]/50">No reviews yet.</p>
      ) : (
        <div className="space-y-4 mb-8">
          {product.reviews.map((review) => (
            <div key={review._id} className="border-b border-[#1B2A4A]/10 pb-4">
              <p className="font-semibold text-[#1B2A4A] text-sm">
                {review.name} <span className="text-[#F5A623]">{'★'.repeat(review.rating)}</span>
              </p>
              <p className="text-[#334155] text-sm mt-1">{review.comment}</p>
              <p className="text-xs text-[#334155]/40 mt-1 font-mono">
                {new Date(review.createdAt).toLocaleDateString()}
              </p>
            </div>
          ))}
        </div>
      )}

      {user && !userHasReviewed && (
        <form onSubmit={handleSubmitReview} className="max-w-md">
          <h3 className="font-display font-semibold text-[#1B2A4A] mb-3">Write a Review</h3>
          {reviewError && <p className="text-[#D64545] text-sm mb-2">{reviewError}</p>}
          {reviewSuccess && <p className="text-[#1F9D55] text-sm mb-2">{reviewSuccess}</p>}

          <select
            value={rating}
            onChange={(e) => setRating(Number(e.target.value))}
            className="border border-[#1B2A4A]/20 rounded-md px-3 py-2 mb-3 w-full focus:outline-none focus:ring-2 focus:ring-[#F5A623]"
          >
            {[5, 4, 3, 2, 1].map((n) => (
              <option key={n} value={n}>{n} star{n !== 1 ? 's' : ''}</option>
            ))}
          </select>

          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            required
            rows={3}
            placeholder="Share your thoughts on this product..."
            className="border border-[#1B2A4A]/20 rounded-md px-3 py-2 w-full mb-3 focus:outline-none focus:ring-2 focus:ring-[#F5A623]"
          />

          <button
            type="submit"
            disabled={submittingReview}
            className="bg-[#1B2A4A] text-white font-semibold px-5 py-2 rounded-md hover:bg-[#1B2A4A]/90 transition-colors"
          >
            {submittingReview ? 'Submitting...' : 'Submit Review'}
          </button>
        </form>
      )}

      {user && userHasReviewed && (
        <p className="text-[#334155]/60 text-sm">You've already reviewed this product.</p>
      )}

      {!user && (
        <p className="text-[#334155]/60 text-sm">
          <a href="/login" className="text-[#1B2A4A] underline">Log in</a> to write a review.
        </p>
      )}
    </div>
  );
};

export default ProductDetail;