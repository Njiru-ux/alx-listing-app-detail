import { PropertyProps } from "@/interfaces/index";

export const PROPERTYLISTINGSAMPLE: PropertyProps[] = [
  {
    id: "modern-downtown-apartment",
    name: "Modern Apartment in Downtown",
    description: "Beautiful modern apartment located in the heart of downtown. Perfect for couples and business travelers. This spacious apartment features floor-to-ceiling windows with stunning city views, a fully equipped kitchen, and a comfortable living area. Located just steps away from restaurants, shopping, and public transportation.",
    image: "/images/property1.jpg",
    images: [
      "/images/property1.jpg",
      "/images/property1-2.jpg",
      "/images/property1-3.jpg",
      "/images/property1-4.jpg",
      "/images/property1-5.jpg"
    ],
    rating: 4.8,
    reviewCount: 127,
    address: {
      street: "123 Main Street",
      city: "New York",
      country: "USA"
    },
    price: 189,
    category: ["WiFi", "Kitchen", "Free Parking", "Swimming Pool", "Air Conditioning", "Heating", "Washer", "Dryer", "TV", "Workstation"],
    reviews: [
      {
        id: "1",
        name: "John Doe",
        avatar: "/avatars/user1.jpg",
        rating: 5,
        comment: "Amazing place! Very clean and modern. The location was perfect for exploring the city. Would definitely stay again!",
        date: "2024-01-15"
      },
      {
        id: "2",
        name: "Jane Smith",
        avatar: "/avatars/user2.jpg",
        rating: 4,
        comment: "Great location and comfortable stay. The host was very responsive and provided excellent recommendations for local restaurants.",
        date: "2024-01-10"
      },
      {
        id: "3",
        name: "Mike Johnson",
        avatar: "/avatars/user3.jpg",
        rating: 5,
        comment: "Perfect apartment for a weekend getaway. The views were spectacular and the apartment had everything we needed.",
        date: "2024-01-05"
      }
    ]
  },
  {
    id: "beachfront-villa",
    name: "Luxury Beachfront Villa",
    description: "Stunning beachfront villa with panoramic ocean views. This luxurious property features a private infinity pool, direct beach access, and spacious outdoor living areas. Perfect for families or groups looking for a premium beach experience.",
    image: "/images/property2.jpg",
    images: [
      "/images/property2.jpg",
      "/images/property2-2.jpg",
      "/images/property2-3.jpg",
      "/images/property2-4.jpg"
    ],
    rating: 4.9,
    reviewCount: 89,
    address: {
      street: "456 Ocean Drive",
      city: "Miami",
      country: "USA"
    },
    price: 450,
    category: ["WiFi", "Kitchen", "Private Pool", "Beach Access", "Air Conditioning", "Hot Tub", "BBQ Grill", "Parking", "Ocean View"],
    reviews: [
      {
        id: "4",
        name: "Emily Chen",
        avatar: "/avatars/user4.jpg",
        rating: 5,
        comment: "Absolutely breathtaking! The villa exceeded all our expectations. Waking up to ocean views every morning was magical.",
        date: "2024-01-12"
      }
    ]
  }
];