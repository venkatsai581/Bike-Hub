import insuranceImg from "../../assets/images/services.jpg";
import "../../styles/Services.css";

function Insurance() {
  return (
    <section className="service-details">

      <img
        src={insuranceImg}
        alt="Insurance"
        className="details-banner"
      />

      <div className="details-content">

        <h1>Insurance Assistance</h1>

        <p>
          Comprehensive bike protection with
          quick claims and complete support.
        </p>

        <div className="info-grid">

          <div className="info-box">
            <h3>Accident Cover</h3>
            <p>
              Financial protection against
              accidents and damages.
            </p>
          </div>

          <div className="info-box">
            <h3>Cashless Claims</h3>
            <p>
              Faster approvals and smooth
              claim processing.
            </p>
          </div>

          <div className="info-box">
            <h3>24 x 7 Support</h3>
            <p>
              Assistance whenever you need
              help on the road.
            </p>
          </div>

        </div>

      </div>

    </section>
  );
}

export default Insurance;