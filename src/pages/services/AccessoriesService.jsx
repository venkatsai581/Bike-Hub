import accessoriesImg from "../../assets/images/accessories.jpg";
import "../../styles/Services.css";

function AccessoriesService() {
  return (
    <section className="service-details">

      <img
        src={accessoriesImg}
        alt="Accessories"
        className="details-banner"
      />

      <div className="details-content">

        <h1>Premium Accessories</h1>

        <p>
          Upgrade your riding experience with
          genuine accessories and riding gear.
        </p>

        <div className="info-grid">

          <div className="info-box">
            <h3>Safety Gear</h3>
            <p>
              Helmets, jackets and riding
              gloves.
            </p>
          </div>

          <div className="info-box">
            <h3>Travel Accessories</h3>
            <p>
              Touring bags and mobile holders
              for long rides.
            </p>
          </div>

          <div className="info-box">
            <h3>Bike Protection</h3>
            <p>
              Crash guards and premium LED
              lighting accessories.
            </p>
          </div>

        </div>

      </div>

    </section>
  );
}

export default AccessoriesService;