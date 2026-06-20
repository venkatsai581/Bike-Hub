import profileImg from "../assets/images/Passport_Photograph.JPG";
import coverImg from "../assets/images/profile-cover.jpg";
import r15 from "../assets/images/ktm390.jpg";
import bmw from "../assets/images/hero-bike.jpg";
import ktm from "../assets/images/r15.jpg";

import "../styles/Profile.css";

function Profile() {
  return (
    <section className="profile-page">

      {/* Hero Banner */}
      <div className="profile-banner">
        <img
          src={coverImg}
          alt="Cover"
          className="cover-image"
        />

        <div className="profile-header">

          <img
            src={profileImg}
            alt="Profile"
            className="profile-image"
          />

          <h1>
            Venkata Sai Krishna
          </h1>

          <p>
            Premium Rider • Gold Member
          </p>

          <div className="profile-contact">
            <span>📍 Hyderabad</span>
            <span>📧 saikrishna@gmail.com</span>
            <span>📞 +91 XXXXX XXXXX</span>
          </div>

        </div>
      </div>

      <div className="container">

        {/* Statistics */}
        <div className="stats-grid">

          <div className="stat-card">
            <h2>04</h2>
            <p>Total Bikes</p>
          </div>

          <div className="stat-card">
            <h2>12</h2>
            <p>Test Rides</p>
          </div>

          <div className="stat-card">
            <h2>08</h2>
            <p>Services</p>
          </div>

          <div className="stat-card">
            <h2>2450</h2>
            <p>Reward Points</p>
          </div>

        </div>

        {/* Favorite Bikes */}
        <div className="section-card">

          <h2>
            Favorite Bikes
          </h2>

          <div className="fav-grid">

            <div className="fav-card">
              <img src={r15} alt="" />
              <h3>Yamaha R15 V4</h3>
            </div>

            <div className="fav-card">
              <img src={bmw} alt="" />
              <h3>BMW G310R</h3>
            </div>

            <div className="fav-card">
              <img src={ktm} alt="" />
              <h3>KTM RC 390</h3>
            </div>

          </div>

        </div>

        {/* Membership */}
        <div className="section-card">

          <h2>
            Membership Benefits
          </h2>

          <div className="benefits-grid">

            <div>⭐ Priority Booking</div>
            <div>⭐ Exclusive Discounts</div>
            <div>⭐ Free Annual Service</div>
            <div>⭐ Premium Support</div>

          </div>

        </div>

        {/* Activity */}
        <div className="section-card">

          <h2>
            Recent Activities
          </h2>

          <div className="timeline">
            <div>
              ● Test Ride Completed
            </div>

            <div>
              ● Bike Service Booked
            </div>

            <div>
              ● Riding Gear Purchased
            </div>
          </div>

        </div>

      </div>

    </section>
  );
}

export default Profile;