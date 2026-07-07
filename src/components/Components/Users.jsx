import Header from './Header';
import { useState, useEffect } from 'react';
import axios from 'axios';
// import './Users.css';
import '../Styles/User.css'

export default function Users() {
  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:3000/users').then((res) => {
      setData(res.data);
      setIsLoading(false);
    });
  }, []);

  if (isLoading) {
    return <h2 className="loading">Loading...</h2>;
  }

  return (
    <div>
      <Header />

      <div className="users-container">
        <h1 className="users-title">Users List Fetch Using UseEffect</h1>

        <div className="users-grid">
          {data.map((value) => (
            <div className="user-card" key={value.id}>
              <h2 className="user-name">{value.name}</h2>
              <p className="user-email">
                <strong>Email:</strong> {value.email}
              </p>
              <p className="user-city">
                <strong>City:</strong> {value.city}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
