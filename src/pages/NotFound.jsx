import { Link } from "react-router-dom";

function NotFound() {
  return (
    <section className="page">
      <div
        className="container"
        style={{
          textAlign: "center",
          padding: "100px 20px"
        }}
      >
        <h1
          style={{
            fontSize: "6rem",
            color: "#f97316"
          }}
        >
          404
        </h1>

        <h2>Oops! Page Not Found</h2>

        <br />

        <p>
          The page you are looking for
          does not exist.
        </p>

        <br />

        <Link to="/">
          <button>
            Back To Home
          </button>
        </Link>
      </div>
    </section>
  );
}

export default NotFound;