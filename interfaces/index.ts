export interface PropertyProps {
  id: string;
  name: string;
  description: string;
  image: string;
  images: string[];
  rating: number;
  reviewCount: number;
  address: {
    street: string;
    city: string;
    country: string;
  };
  price: number;
  category: string[];
  reviews: ReviewProps[];
}

export interface ReviewProps {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  comment: string;
  date: string;
}