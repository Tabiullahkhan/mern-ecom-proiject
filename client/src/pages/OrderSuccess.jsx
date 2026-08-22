import { useParams, Link } from 'react-router-dom';

const OrderSuccess = () => {
  const { id } = useParams();

  return (
    <div style={{ padding: 40, textAlign: 'center' }}>
      <h1>Order Placed Successfully!</h1>
      <p>Your order ID is: <strong>{id}</strong></p>
      <Link to="/">Continue Shopping</Link>
    </div>
  );
};

export default OrderSuccess;