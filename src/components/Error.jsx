import { Link } from 'react-router-dom';

export default function Error() {
  return (
    <div
      style={{
        textAlign: 'center',
        marginTop: '100px',
      }}
    >
      <h1>404</h1>
      <h2>Page Not Found</h2>
      <p>The page you're looking for doesn't exist.</p>

      <Link to="/">
        <button>Go Home</button>
      </Link>
    </div>
  );
}
