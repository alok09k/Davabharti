import React from "react";

const AboutUs = () => {
  return (
    <section className="w-full bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Heading */}
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            About Us
          </h2>
          <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
            Welcome to <span className="font-semibold text-blue-600">Dava Bharti</span>, 
            your trusted online pharmacy and healthcare platform in India.
          </p>
        </div>

        {/* Journey */}
        <div className="mb-10">
          <h3 className="text-2xl font-semibold text-gray-800">Our Journey</h3>
          <p className="mt-3 text-gray-600 leading-relaxed">
            Dava Bharti began its journey in 2007 as a humble medical store and 
            has since transformed into a trusted e-commerce healthcare platform. 
            Our mission is to simplify healthcare for Indian citizens by providing 
            reliable and accessible services.
          </p>
        </div>

        {/* Products Section */}
        <div className="mb-10">
          <h3 className="text-2xl font-semibold text-gray-800">
            Explore Our Products
          </h3>
          <p className="mt-3 text-gray-600">
            We offer a wide range of healthcare essentials including:
          </p>
          <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-gray-700 list-disc list-inside">
            <li>Baby Care Products</li>
            <li>Patanjali Products</li>
            <li>Beauty & Fitness Essentials</li>
            <li>Diabetic Care Products</li>
            <li>Ayurvedic & Herbal Products</li>
            <li>Home Care Hygiene Essentials</li>
          </ul>
        </div>

        {/* Services */}
        <div className="mb-10">
          <h3 className="text-2xl font-semibold text-gray-800">
            Our Services
          </h3>
          <ul className="mt-4 space-y-3 text-gray-600">
            <li>
              ✅ <span className="font-medium">Free & Fast Delivery:</span> Across Delhi NCR
            </li>
            <li>
              ✅ <span className="font-medium">Big Savings:</span> Save up to 25% on medicines
            </li>
            <li>
              ✅ <span className="font-medium">Attractive Offers:</span> Cashbacks & discounts
            </li>
            <li>
              ✅ <span className="font-medium">100% Genuine Products:</span> Trusted quality
            </li>
            <li>
              ✅ <span className="font-medium">Easy Returns & Refunds</span>
            </li>
          </ul>
        </div>

        {/* App Section */}
        <div className="mb-10">
          <h3 className="text-2xl font-semibold text-gray-800">
            Download the Dava Bharti App
          </h3>
          <p className="mt-3 text-gray-600">
            Access healthcare on-the-go with our mobile app:
          </p>
          <ul className="mt-4 space-y-2 text-gray-600">
            <li>📱 User-friendly interface for easy ordering</li>
            <li>🚚 Timely and safe medicine delivery</li>
            <li>📍 Order tracking feature</li>
            <li>💸 Exclusive discounts & cashbacks</li>
            <li>👨‍⚕️ Free online consultations</li>
          </ul>
        </div>

        {/* Consultations & Diagnostics */}
        <div className="mb-10">
          <h3 className="text-2xl font-semibold text-gray-800">
            Healthcare at Your Fingertips
          </h3>
          <p className="mt-3 text-gray-600 leading-relaxed">
            Connect with experienced doctors and health advisors online and 
            enjoy free consultations from the comfort of your home. 
            We’ve also partnered with{" "}
            <span className="font-medium text-blue-600">Dr. Lal Path Labs</span> 
            to provide fast and affordable diagnostic tests with quick report delivery.
          </p>
        </div>

        {/* Closing */}
        <div className="text-center">
          <p className="text-gray-700 font-medium">
            Stay healthy and hassle-free with{" "}
            <span className="text-blue-600 font-semibold">Dava Bharti</span> – 
            your trusted online pharmacy and healthcare partner.
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
