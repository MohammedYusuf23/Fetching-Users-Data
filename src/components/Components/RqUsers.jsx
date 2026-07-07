import Header from './Header';
// import './RqUsers.css';
import '../Styles/RqUsers.css'
import { Link } from 'react-router-dom';
import { useQuery, keepPreviousData } from '@tanstack/react-query';
import axios from 'axios';
import { useState } from 'react';

export default function RqUsers() {
  const fetchUsers = async () => {
    return await axios
      .get(
        `https://jsonplaceholder.typicode.com/users?_limit=4&_page=${pageNumber}`
      )
      .then((res) => res.data);
  };

  const [pageNumber, setPageNumber] = useState(1);
  const {
    data = [],
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ['users', pageNumber],
    queryFn: () => fetchUsers(pageNumber),
    placeholderData: keepPreviousData,
  });

  if (isLoading) {
    return <h2>Loading...</h2>;
  }

  if (isError) {
    return <h2>{error.message}</h2>;
  }
  return (
    <div>
      <Header />
      <div className="users-container">
        <h1 className="users-title">User Details</h1>

        <div className="users-grid">
          {data.map((value) => (
            <div className="user-card" key={value.id}>
              <div className="user-avatar">{value.name.charAt(0)}</div>

              <h2 className="user-name">{value.name}</h2>

              <p className="user-city">
                <strong>Username:</strong> {value.username}
              </p>

              <p className="user-email">
                <strong>Email:</strong> {value.email}
              </p>

              <Link to={`/rqusers/${value.id}`} className="user-link">
                <span className="view-profile">View Profile →</span>
              </Link>
            </div>
          ))}
        </div>

        {/* Pagination at bottom */}
        <div className="pagination">
          <button
            className="page-btn"
            onClick={() => setPageNumber((prev) => prev - 1)}
            disabled={pageNumber === 1}
          >
            ← Previous
          </button>

          <span className="page-indicator">Page {pageNumber} of 3</span>

          <button
            className="page-btn"
            onClick={() => setPageNumber((prev) => prev + 1)}
            disabled={pageNumber === 3}
          >
            Next →
          </button>
        </div>
      </div>
    </div>
  );
}
