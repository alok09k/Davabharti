import { TbTruckDelivery, TbShoppingCart } from "react-icons/tb";
import { ImCreditCard } from "react-icons/im";
import { BiSupport } from "react-icons/bi";
import { LuClipboardPenLine } from "react-icons/lu";

const FeatureSection = () => {
    return (
        <div className="w-full">
            {/* Features Section */}
            <div className="hidden md:grid grid-cols-1 sm:grid-cols-4 md:grid-cols-5 gap-6 px-4 sm:px-6 md:px-20 py-6 sm:py-8 max-w-8xl mx-auto">

                {/* Feature Item: Free Delivery */}
                <div className="flex items-center gap-7 ">
                    <div className=" rounded-full bg-orange-200 flex items-center justify-center p-3">
                        <TbTruckDelivery className="text-3xl text-gray-700" />
                    </div>
                    <div>
                        <h4 className="font-semibold text-base">Free Delivery</h4>
                        <p className="text-sm text-gray-500">For all orders over $120</p>
                    </div>
                </div>

                {/* Feature Item: Safe Payment */}
                <div className="flex items-center gap-4">
                    <div className="rounded-full bg-blue-200 flex items-center justify-center p-3">
                        <ImCreditCard className="text-2xl text-gray-700" />
                    </div>
                    <div>
                        <h4 className="font-semibold text-base">Safe Payment</h4>
                        <p className="text-sm text-gray-500">100% secure payment</p>
                    </div>
                </div>

                {/* Feature Item: Shop With Confidence */}
                <div className="flex items-center gap-4">
                    <div className="rounded-full bg-purple-200 flex items-center justify-center p-3">
                        <TbShoppingCart className="text-2xl text-gray-700" />
                    </div>
                    <div>
                        <h4 className="font-semibold text-base">Shop With Confidence</h4>
                        <p className="text-sm text-gray-500">If goods have problems</p>
                    </div>
                </div>

                {/* Feature Item: 24/7 Help Center */}
                <div className="flex items-center gap-4">
                    <div className=" rounded-full bg-red-200 flex items-center justify-center p-3">
                        <BiSupport className="text-3xl text-gray-700" />
                    </div>
                    <div>
                        <h4 className="font-semibold text-base">24/7 Help Center</h4>
                        <p className="text-sm text-gray-500">Dedicated 24/7 support</p>
                    </div>
                </div>

                {/* Feature Item: Friendly Services */}
                <div className="flex items-center gap-4">
                    <div className=" rounded-full bg-green-200 flex items-center justify-center p-3">
                        <LuClipboardPenLine className="text-2xl text-gray-700" />
                    </div>
                    <div>
                        <h4 className="font-semibold text-base">Friendly Services</h4>
                        <p className="text-sm text-gray-500">30 day satisfaction guarantee</p>
                    </div>
                </div>
            </div>

            {/* Banner Section */}
            <div className="max-w-8xl mx-auto px-4 sm:px-6 md:px-20 mt-6 sm:mt-3 md:mt-5">
                <div className="bg-[#a4c2ee] rounded-xl md:rounded-xl shadow-lg px-4 py-6 sm:px-6 sm:py-8 md:px-8 md:py-10 lg:px-12 lg:py-5">

                    <div className="text-center">
                        <h2 className="text-white font-semibold text-lg  sm:text-xl md:text-2xl lg:text-3xl leading-snug sm:leading-relaxed mb-3 sm:mb-4 lg:mb-6">
                            Dava Bharti – India's Most Trusted Online Pharmacy for Quality Medicine Delivery
                        </h2>

                        <p className="text-white text-sm sm:text-base md:text-lg lg:text-lg font-normal leading-relaxed  mx-auto opacity-90">
                            Experience Trusted and Reliable Medicine Delivery with India's Leading Online Pharmacy – Order Now from Dava Bharti.
                        </p>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default FeatureSection;
