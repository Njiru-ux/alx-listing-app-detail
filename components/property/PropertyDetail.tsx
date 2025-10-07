'use client';

import { PropertyProps } from "@/interfaces/index";
import BookingSection from "./BookingSection";
import ReviewSection from "./ReviewSection";
import { useState } from "react";
import { Star, MapPin } from "lucide-react";

const PropertyDetail: React.FC<{ property: PropertyProps }> = ({ property }) => {
  const [activeTab, setActiveTab] = useState("description");

  const renderTabContent = () => {
    switch (activeTab) {
      case "description":
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold mb-4">About this property</h3>
              <p className="text-gray-700 leading-relaxed">{property.description}</p>
            </div>
          </div>
        );
      case "amenities":
        return (
          <div className="mt-4">
            <h3 className="text-xl font-semibold mb-6">What this place offers</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {property.category.map((amenity, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-gray-700">{amenity}</span>
                </div>
              ))}
            </div>
          </div>
        );
      case "reviews":
        return <ReviewSection reviews={property.reviews} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-6 max-w-7xl">
        {/* Header Section */}
        <div className="mb-6">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">{property.name}</h1>
          <div className="flex flex-col md:flex-row md:items-center md:space-x-4 space-y-2 md:space-y-0">
            <div className="flex items-center space-x-2">
              <Star className="w-5 h-5 text-yellow-500 fill-current" />
              <span className="font-semibold">{property.rating}</span>
              <span className="text-gray-600">·</span>
              <span className="text-gray-600 underline">{property.reviewCount} reviews</span>
            </div>
            <div className="flex items-center text-gray-600">
              <MapPin className="w-4 h-4 mr-1" />
              <span>{property.address.city}, {property.address.country}</span>
            </div>
          </div>
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-2 h-96 mb-8 rounded-2xl overflow-hidden">
          <div className="md:col-span-2">
            <img 
              src={property.images[0]} 
              alt={property.name} 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="hidden md:grid md:grid-cols-2 gap-2 md:col-span-2">
            {property.images.slice(1, 5).map((image, index) => (
              <img 
                key={index}
                src={image} 
                alt={`${property.name} ${index + 2}`} 
                className="w-full h-full object-cover"
              />
            ))}
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Property Details */}
          <div className="lg:col-span-2">
            {/* Tabs */}
            <div className="border-b border-gray-200">
              <nav className="flex space-x-8">
                {[
                  { id: "description", label: "Description" },
                  { id: "amenities", label: "Amenities" },
                  { id: "reviews", label: `Reviews (${property.reviews.length})` }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`py-4 px-1 border-b-2 font-medium text-sm ${
                      activeTab === tab.id
                        ? "border-black text-black"
                        : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </nav>
            </div>

            {/* Tab Content */}
            <div className="py-6">
              {renderTabContent()}
            </div>
          </div>

          {/* Right Column - Booking Section */}
          <div className="lg:col-span-1">
            <div className="sticky top-6">
              <BookingSection price={property.price} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetail;