import { useNavigate } from 'react-router-dom';
import Header from './Header';
// import './Home.css';
import '../Styles/Home.css'

export default function Home() {
  const navigate = useNavigate()
  return (
    <>
      <Header />

      <section className="hero">
        <div className="hero-content">
          <span className="hero-badge">🚀 React Query Learning Project</span>

          <h1>
            Build Faster With
            <span> React Query</span>
          </h1>

          <p>
            Master Data Fetching, Caching, Pagination, Mutations and Modern
            React Development.
          </p>

          <div className="hero-buttons">
            <button
              className="btn-primary"
              onClick={() => navigate('/rqusers')}
            >
              Explore Users
            </button>

            <a href="https://tanstack.com/query/v4" target='_blank'>
              <button className="btn-secondary">Learn More</button>
            </a>
          </div>
        </div>

        <div className="floating-card card1">
          <h3>⚡ Fast Fetching</h3>
          <p>Smart API Requests</p>
        </div>

        <div className="floating-card card2">
          <h3>💾 Cache Data</h3>
          <p>Zero Extra Requests</p>
        </div>

        <div className="floating-card card3">
          <h3>🚀 Better UX</h3>
          <p>Loading & Error States</p>
        </div>
      </section>
    </>
  );
}
