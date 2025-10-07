import { PROPERTYLISTINGSAMPLE } from "@/constants/index";
import { useRouter } from "next/router";
import PropertyDetail from "@/components/property/PropertyDetail";
import { PropertyProps } from "@/interfaces/index";

export default function PropertyPage() {
  const router = useRouter();
  const { id } = router.query;
  
  const property = PROPERTYLISTINGSAMPLE.find((item: PropertyProps) => 
    item.id === id
  );

  if (!property) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Property Not Found</h1>
          <p className="text-gray-600 mb-4">The property you're looking for doesn't exist.</p>
          <button 
            onClick={() => router.push('/')}
            className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-lg transition-colors"
          >
            Back to Listings
          </button>
        </div>
      </div>
    );
  }

  return <PropertyDetail property={property} />;
}