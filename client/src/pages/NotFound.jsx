import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div style={{ padding: 60, textAlign: 'center' }}>
      <h1 style={{ fontSize: 60, margin: 0 }}>404</h1>
      <p style={{ fontSize: 18, color: '#666' }}>Page not found</p>
      <Link to="/">Go back home</Link>
    </div>
  );
};

export default NotFound;