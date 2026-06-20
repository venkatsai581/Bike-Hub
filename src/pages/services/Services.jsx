import { Link, Outlet } from "react-router-dom";

import maintenanceImg
from "../../assets/images/maintance.jpg";

import insuranceImg
from "../../assets/images/services.jpg";

import accessoriesImg
from "../../assets/images/accessories.jpg";

import "../../styles/Services.css";

function Services() {
  return (
    <section className="services-page">

      <div className="container">

        <h1 className="services-title">
          BikeHub Services
        </h1>

        <p className="services-subtitle">
          Experience premium motorcycle
          care and support.
        </p>

        {/* Maintenance */}
        <Link
          to="maintenance"
          className="service-row"
        >
          <img
            src={maintenanceImg}
            alt="Maintenance"
          />

          <div>

            <h2>
              Premium Maintenance
            </h2>

            <p>
              Complete servicing,
              diagnostics, oil changes,
              brake inspection and
              performance optimization.
            </p>

          </div>

        </Link>

        {/* Insurance */}
        <Link
          to="insurance"
          className="service-row"
        >
          <img
            src={insuranceImg}
            alt="Insurance"
          />

          <div>

            <h2>
              Insurance Assistance
            </h2>

            <p>
              Comprehensive bike
              insurance, renewal support,
              documentation and claims
              assistance.
            </p>

          </div>

        </Link>

        {/* Accessories */}
        <Link
          to="accessories"
          className="service-row"
        >
          <img
            src={accessoriesImg}
            alt="Accessories"
          />

          <div>

            <h2>
              Premium Accessories
            </h2>

            <p>
              Genuine helmets, gloves,
              riding jackets, touring
              bags and safety equipment.
            </p>

          </div>

        </Link>

        <Outlet />

      </div>

    </section>
  );
}

export default Services;