import { useEffect, useState } from "react";
import Loader from "../components/Loader";

function Accessories() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://6a362f73766b831960f8fc89.mockapi.io/accessories") // 🔥 your real API
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((error) => {
        console.log(error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    <section className="page">
      <div className="container">

        <h1>Bike Accessories Store</h1>

        <div className="bike-grid">
          {products.map((item) => (
            <div key={item.id} className="bike-card">

              <img src={item.image} alt={item.name} />

              <div className="bike-info">
                <h3>{item.name}</h3>
                <p>₹ {item.price}</p>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Accessories;