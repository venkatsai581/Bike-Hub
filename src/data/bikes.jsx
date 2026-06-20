import r15 from "../assets/images/r15.jpg";
import ktm390 from "../assets/images/ktm390.jpg";
import reclassic from "../assets/images/reclassic.jpg";
import heroBike from "../assets/images/hero-bike.jpg";

const bikes = [
  {
    id: 1,
    name: "Yamaha R15 V4",
    category: "Sports",
    price: "1,85,000",
    mileage: "45 kmpl",
    engine: "155cc",
    image: r15,
    description:
      "A lightweight sports bike with excellent performance."
  },

  {
    id: 2,
    name: "KTM RC 390",
    category: "Sports",
    price: "3,20,000",
    mileage: "35 kmpl",
    engine: "373cc",
    image: ktm390,
    description:
      "Aggressive styling and high-performance engine."
  },

  {
    id: 3,
    name: "Royal Enfield Classic 350",
    category: "Cruiser",
    price: "2,10,000",
    mileage: "38 kmpl",
    engine: "349cc",
    image: reclassic,
    description:
      "Iconic cruiser bike with timeless design."
  },

  {
    id: 4,
    name: "Ather 450X",
    category: "Electric",
    price: "1,60,000",
    mileage: "146 km",
    engine: "Electric",
    image: heroBike,
    description:
      "Premium electric scooter with smart features."
  }
];

export default bikes;