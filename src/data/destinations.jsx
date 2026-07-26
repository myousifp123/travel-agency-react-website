import paris from "../assets//images/optimized/Paris.webp";
import bali from "../assets/images/optimized/Bali.webp";
import tokyo from "../assets/images/optimized/Tokyo.webp";
import santorini from "../assets/images/optimized/Santorini.webp";
import swiss from "../assets/images/optimized/SwissAlps.webp";
import newyork from "../assets/images/optimized/NewYork.webp";

const destinations = [
  {
    id: 1,
    image: paris,
    city: "Paris",
    country: "France",
    price: "$2,999",
    rating: 4.8,
    featured: true,
  },

  {
    id: 2,
    image: bali,
    city: "Bali",
    country: "Indonesia",
    price: "$2,799",
    rating: 4.9,
    featured: true,
  },

  {
    id: 3,
    image: tokyo,
    city: "Tokyo",
    country: "Japan",
    price: "$2,499",
    rating: 4.9,
    featured: false,
  },

  {
    id: 4,
    image: santorini,
    city: "Santorini",
    country: "Greece",
    price: "$2,399",
    rating: 4.8,
    featured: false,
  },

  {
    id: 5,
    image: swiss,
    city: "Swiss Alps",
    country: "Switzerland",
    price: "$3,299",
    rating: 4.9,
    featured: true,
  },

  {
    id: 6,
    image: newyork,
    city: "New York",
    country: "USA",
    price: "$3,599",
    rating: 4.7,
    featured: false,
  },
];

export default destinations;