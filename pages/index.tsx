import Link from 'next/link';
import { PROPERTYLISTINGSAMPLE } from '@/constants/index';
import { Star, MapPin } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-center mb-2">Property Listings</h1>
        <p className="text-gray-600 text-center mb-8">Discover amazing places to stay around the world</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROPERTYLISTINGSAMPLE.map((property) => (
            <Link key={property.id} href={`/property/${property.id}`}>
              <div className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-lg transition-shadow cursor-pointer border border-gray-100">
                <img 
                  src={property.image} 
                  alt={property.name}
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <h3 className="text-lg font-semibold mb-2 line-clamp-1">{property.name}</h3>
                  <p className="text-gray-600 mb-2 flex items-center">
                    <MapPin className="w-4 h-4 mr-1" />
                    {property.address.city}, {property.address.country}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-bold">${property.price}<span className="text-sm font-normal text-gray-600"> night</span></span>
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 text-yellow-500 fill-current" />
                      <span className="font-medium">{property.rating}</span>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}