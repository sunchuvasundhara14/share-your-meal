export interface Donation {
  id: string;
  foodName: string;
  description: string;
  quantity: number;
  isVeg: boolean;
  expiryHours: number;
  createdAt: string;
  imageUrl: string;
  address: string;
  lat: number;
  lng: number;
  donorName: string;
  status: "available" | "accepted" | "expired";
}

export interface FeedbackItem {
  id: string;
  donorName: string;
  acceptorName: string;
  rating: number;
  comment: string;
  createdAt: string;
  donationFoodName: string;
}

export const mockDonations: Donation[] = [
  {
    id: "1",
    foodName: "Homemade Pasta",
    description: "Fresh pasta with tomato sauce, serves 4 people",
    quantity: 4,
    isVeg: true,
    expiryHours: 3,
    createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
    imageUrl: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&h=300&fit=crop",
    address: "Jubilee Hills, Hyderabad",
    lat: 17.4300,
    lng: 78.4100,
    donorName: "Sarah M.",
    status: "available",
  },
  {
    id: "3",
    foodName: "Grilled Chicken Platter",
    description: "Grilled chicken with vegetables and bread rolls",
    quantity: 8,
    isVeg: false,
    expiryHours: 2,
    createdAt: new Date(Date.now() - 1.5 * 60 * 60 * 1000).toISOString(),
    imageUrl: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=400&h=300&fit=crop",
    address: "Habsiguda, Hyderabad",
    lat: 17.4050,
    lng: 78.5450,
    donorName: "Mike T.",
    status: "available",
  },
  {
    id: "4",
    foodName: "Fresh Fruit Box",
    description: "Assorted seasonal fruits - apples, bananas, oranges",
    quantity: 10,
    isVeg: true,
    expiryHours: 24,
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    imageUrl: "https://images.unsplash.com/photo-1619566636858-adf3ef46400b?w=400&h=300&fit=crop",
    address: "Nacharam, Hyderabad",
    lat: 17.4200,
    lng: 78.5550,
    donorName: "Priya K.",
    status: "available",
  },
  {
    id: "5",
    foodName: "Sandwich Box",
    description: "12 assorted sandwiches from today's catering event",
    quantity: 12,
    isVeg: false,
    expiryHours: 4,
    createdAt: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
    imageUrl: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400&h=300&fit=crop",
    address: "Boduppal, Hyderabad",
    lat: 17.4100,
    lng: 78.5700,
    donorName: "Raj P.",
    status: "available",
  },
  {
    id: "6",
    foodName: "Dal & Roti",
    description: "Traditional dal with fresh rotis for 5 people",
    quantity: 5,
    isVeg: true,
    expiryHours: 6,
    createdAt: new Date(Date.now() - 0.2 * 60 * 60 * 1000).toISOString(),
    imageUrl: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop",
    address: "Ramanthapur, Hyderabad",
    lat: 17.3900,
    lng: 78.5400,
    donorName: "Anita S.",
    status: "available",
  },
  {
    id: "7",
    foodName: "Veggie Burger Meal",
    description: "4 plant-based burgers with sides of coleslaw",
    quantity: 4,
    isVeg: true,
    expiryHours: 4,
    createdAt: new Date(Date.now() - 0.5 * 60 * 60 * 1000).toISOString(),
    imageUrl: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=400&h=300&fit=crop",
    address: "Nagole, Hyderabad",
    lat: 17.3800,
    lng: 78.5600,
    donorName: "David L.",
    status: "available",
  },
  {
    id: "8",
    foodName: "Paneer Butter Masala",
    description: "Rich tomato-based curry with paneer cubes, serves 3",
    quantity: 3,
    isVeg: true,
    expiryHours: 6,
    createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
    imageUrl: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400&h=300&fit=crop",
    address: "LB Nagar, Hyderabad",
    lat: 17.3450,
    lng: 78.5500,
    donorName: "Karan J.",
    status: "available",
  },
  {
    id: "9",
    foodName: "Garden Salad",
    description: "Fresh mix of greens, cucumbers, and cherry tomatoes",
    quantity: 5,
    isVeg: true,
    expiryHours: 8,
    createdAt: new Date().toISOString(),
    imageUrl: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop",
    address: "Malkajgiri, Hyderabad",
    lat: 17.4500,
    lng: 78.5300,
    donorName: "Elena V.",
    status: "available",
  },
  {
    id: "10",
    foodName: "Beef Stew",
    description: "Hearty slow-cooked beef stew with carrots and potatoes",
    quantity: 6,
    isVeg: false,
    expiryHours: 3,
    createdAt: new Date(Date.now() - 0.1 * 60 * 60 * 1000).toISOString(),
    imageUrl: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=300&fit=crop",
    address: "Secunderabad, Hyderabad",
    lat: 17.4400,
    lng: 78.4900,
    donorName: "Tom H.",
    status: "available",
  },
  {
    id: "11",
    foodName: "Rice and Curry",
    description: "Traditional steamed rice with spicy vegetable curry and side dishes.",
    quantity: 5,
    isVeg: true,
    expiryHours: 2,
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    imageUrl: "/src/assets/rice-and-curry.png",
    address: "Begumpet, Hyderabad",
    lat: 17.4447,
    lng: 78.4664,
    donorName: "Lakshmi R.",
    status: "expired",
  },
];

export const mockFeedback: FeedbackItem[] = [
  {
    id: "1",
    donorName: "Sarah M.",
    acceptorName: "John D.",
    rating: 5,
    comment: "Amazing pasta! Fresh and delicious. Thank you so much!",
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    donationFoodName: "Homemade Pasta",
  },
  {
    id: "3",
    donorName: "Amy L.",
    acceptorName: "Carlos R.",
    rating: 5,
    comment: "Sandwiches were fresh and tasty. Wonderful initiative!",
    createdAt: new Date(Date.now() - 72 * 60 * 60 * 1000).toISOString(),
    donationFoodName: "Sandwich Box",
  },
];
