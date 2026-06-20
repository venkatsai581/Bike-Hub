import maintenanceImg from "../../assets/images/maintance.jpg";
import "../../styles/Services.css";

function Maintenance() {
  return (
    <section className="service-details">

      <img
        src={maintenanceImg}
        alt="Maintenance"
        className="details-banner"
      />

      <div className="details-content">

        <h1>Premium Maintenance Service</h1>

        <p>
          Our certified technicians provide
          complete motorcycle care to keep your
          bike performing at its best.
        </p>

        <div className="info-grid">

          <div className="info-box">
            <h3>Engine Care</h3>
            <p>
              Complete engine diagnostics and
              performance tuning.
            </p>
          </div>

          <div className="info-box">
            <h3>Periodic Service</h3>
            <p>
              Oil replacement, brake checks and
              tyre inspection.
            </p>
          </div>

          <div className="info-box">
            <h3>Expert Support</h3>
            <p>
              Experienced mechanics and
              genuine spare parts.
            </p>
          </div>

        </div>

      </div>

    </section>
  );
}

export default Maintenance;