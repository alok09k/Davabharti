import Image from "next/image";
import family from "@/assets/family.svg";
import location from "@/assets/locationMarker.svg";
import medicine from "@/assets/medicine.svg";
import deliverboy from "@/assets/deliveryBoy.svg";

const statsData = [
  {
    title: "51 Million+",
    description: "Registered users as of Aug 18, 2025",
    icon: family,
  },
  {
    title: "71 Million+",
    description: "Orders on PharmEasy till date",
    icon: deliverboy,
  },
  {
    title: "60000+",
    description: "Unique items sold last 6 months",
    icon: medicine,
  },
  {
    title: "19000+",
    description: "Pin codes serviced last 3 months",
    icon: location,
  },
];

const FeatureSection = () => {
  return (
    <div className="w-full mt-2 px-3 sm:px-4 lg:px-12">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-12 py-6">
        {statsData.map((stat, idx) => (
          <div
            key={idx}
            className="flex flex-col items-center text-center bg-white rounded-lg shadow-none p-4"
          >
            <Image
              src={stat.icon}
              alt="item icon"
              className="w-12 h-12 mb-3"
            />
            <div className="text-xl sm:text-2xl font-semibold text-gray-900">
              {stat.title}
            </div>
            <div className="mt-1 text-gray-600 text-sm sm:text-base leading-snug">
              {stat.description}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeatureSection;
