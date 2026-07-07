// import Header from "./Header"
// import './IndividualUserDetails.css'
// import { useParams } from "react-router-dom";
// import { useCustomHookFetchSingleUser } from "../Hooks/ReactQueryCustomHook";

// export default function IndividualUserDetails() {
//   const { id } = useParams();
//   const {
//     data: newUser,
//     isLoading,
//     isError,
//     error,
//   } = useCustomHookFetchSingleUser(id);

//   if (isLoading) {
//     return <h2>Loading...</h2>;
//   }

//   if (isError) {
//     return <h2>{error.message}</h2>;
//   }

//   return (
//     <>
//       <Header />

//       <div className="profile-container">
//         <div className="profile-card">
//           <div className="profile-left">
//             <img
//               src={`https://i.pravatar.cc/300?img=${newUser.id}`}
//               alt={newUser.name}
//               className="profile-image"
//             />

//             <h2>{newUser.name}</h2>
//             <span>@{newUser.username}</span>
//           </div>

//           <div className="profile-right">
//             <h1>User Details</h1>

//             <div className="detail-item">
//               <label>Email</label>
//               <p>{newUser.email}</p>
//             </div>

//             <div className="detail-item">
//               <label>Phone</label>
//               <p>{newUser.phone}</p>
//             </div>

//             <div className="detail-item">
//               <label>Website</label>
//               <p>{newUser.website}</p>
//             </div>

//             <div className="detail-item">
//               <label>City</label>
//               <p>{newUser.address?.city}</p>
//             </div>

//             <div className="detail-item">
//               <label>Company</label>
//               <p>{newUser.company?.name}</p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }

import Header from './Header';
// import './IndividualUserDetails.css';
import '../Styles/IndividualUserDetails.css';
import { useParams } from 'react-router-dom';
import { useCustomHookFetchSingleUser } from '../../Hooks/ReactQueryCustomHook';

export default function IndividualUserDetails() {
  const { id } = useParams();

  const {
    data: newUser,
    isLoading,
    isError,
    error,
  } = useCustomHookFetchSingleUser(id);

  if (isLoading) {
    return (
      <>
        <Header />
        <div className="loading">
          <h2>Loading User...</h2>
        </div>
      </>
    );
  }

  if (isError) {
    return (
      <>
        <Header />
        <div className="loading">
          <h2>{error.message}</h2>
        </div>
      </>
    );
  }

  return (
    <>
      <Header />

      <section className="profile-container">
        <div className="profile-card">
          {/* Left Side */}

          <div className="profile-left">
            <img
              src={`https://i.pravatar.cc/300?img=${newUser.id}`}
              alt={newUser.name}
              className="profile-image"
            />

            <h2>{newUser.name}</h2>

            <span>@{newUser.username}</span>

            <div className="profile-badge">Active User</div>
          </div>

          {/* Right Side */}

          <div className="profile-right">
            <h1>
              User <span>Details</span>
            </h1>

            <div className="details-grid">
              <div className="detail-item">
                <label>Email</label>
                <p>{newUser.email}</p>
              </div>

              <div className="detail-item">
                <label>Phone</label>
                <p>{newUser.phone}</p>
              </div>

              <div className="detail-item">
                <label>Website</label>
                <p>{newUser.website}</p>
              </div>

              <div className="detail-item">
                <label>City</label>
                <p>{newUser.address?.city}</p>
              </div>

              <div className="detail-item">
                <label>Street</label>
                <p>{newUser.address?.street}</p>
              </div>

              <div className="detail-item">
                <label>Zip Code</label>
                <p>{newUser.address?.zipcode}</p>
              </div>

              <div className="detail-item">
                <label>Company</label>
                <p>{newUser.company?.name}</p>
              </div>

              <div className="detail-item">
                <label>Catch Phrase</label>
                <p>{newUser.company?.catchPhrase}</p>
              </div>
            </div>

            <div className="profile-info">
              <h3>About User</h3>

              <p>
                This user profile is fetched dynamically using
                <strong> TanStack Query </strong>
                with automatic caching, background refetching, and optimized API
                requests.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}