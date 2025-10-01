// src/bookingServices.js
import restaurantImage from "../assets/restaurant.jpg";
import eventsImage from "../assets/wedding.jpg";
import accommodationImage from "../assets/accomodation.jpg";
import wellnessImage from "../assets/yoga.jpg";

export const bookingServices = [
  {
    id: "restaurant",
    title: "Welcome to Our Restaurant!",
    description:
      "Enjoy our delicious menu with fresh seafood, local dishes, and refreshing cocktails by the shore.",
    image: restaurantImage,
    extraInfo: [
      { name: "Grilled Fish", price: 12 },
      { name: "Seafood Platter", price: 25 },
      { name: "Local Dish of the Day", price: 10 },
      { name: "Fresh Juices & Cocktails", price: 5 },
    ],
  },
  {
    id: "events",
    title: "Plan Your Event!",
    description:
      "Celebrate weddings, parties, or corporate retreats with our stunning beachside setup.",
    image: eventsImage,
    extraInfo: ["Weddings", "Parties", "Corporate Retreats"],
  },
  {
    id: "accommodation",
    title: "Stay Close to the Waves!",
    description:
      "Cozy beachside cottages and partner hotels offering comfort and scenic views.",
    image: accommodationImage,
    extraInfo: [
      { name: "Standard Room", price: 80 },
      { name: "Deluxe Room", price: 120 },
      { name: "Family Suite", price: 200 },
    ],
  },
  {
    id: "wellness",
    title: "Relax and Rejuvenate!",
    description:
      "Unwind with yoga by the waves, soothing beach massages, and evening bonfires under the stars.",
    image: wellnessImage,
    extraInfo: [
      { name: "Morning Yoga", price: 15 },
      { name: "Beach Massage", price: 40 },
      { name: "Evening Bonfire & Meditation", price: 0 },
    ],
  },
];
