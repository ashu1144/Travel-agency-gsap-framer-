import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import locationimg from '../../assets/locationImg.png';
import { AiOutlineRight } from 'react-icons/ai';

const products = [
  { id: 1, name: "Bangkok Adventure", image: locationimg, price: "$299", location: "Bangkok" },
  { id: 2, name: "Thailand Explorer", image: locationimg, price: "$399", location: "Thailand" },
  { id: 3, name: "India Discovery", image: locationimg, price: "$199", location: "India" },
  { id: 4, name: "Indonesia Journey", image: locationimg, price: "$499", location: "Indonesia" },
  { id: 5, name: "Malaysia Tour", image: locationimg, price: "$359", location: "Malaysia" },
  { id: 6, name: "Singapore City", image: locationimg, price: "$429", location: "Singapore" },
];

let slidesToShow = 4;

if (window.innerWidth <= 480) {
  slidesToShow = 1;
} else if (window.innerWidth <= 768) {
  slidesToShow = 2;
} else if (window.innerWidth <= 1200) {
  slidesToShow = 3;
}

window.addEventListener("resize", () => {
  const width = window.innerWidth;

  if (width <= 480 && slidesToShow !== 1) {
    window.location.reload();
  } else if (width <= 768 && width > 480 && slidesToShow !== 2) {
    window.location.reload();
  } else if (width <= 1200 && width > 768 && slidesToShow !== 3) {
    window.location.reload();
  } else if (width > 1200 && slidesToShow !== 4) {
    window.location.reload();
  }
});




const Location = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: slidesToShow,
    slidesToScroll: 1,
    arrows: window.innerWidth > 480
  };

  return (
    <div className="w-full px-4 py-8 sm:py-12 lg:py-16">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-12">
          <h3 className="text-purple-600 font-medium text-sm sm:text-base mb-2 tracking-wide uppercase">
            TOP DESTINATION
          </h3>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
            Explore Top Destinations
          </h2>
        </div>

        {/* Slider Container */}
        <div className="relative">
          <Slider {...settings}>
            {products.map((product) => (
              <div key={product.id} className="px-2">
                <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 max-w-sm mx-auto">
                  <div className="relative h-48 sm:h-56 lg:h-64 overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-3 left-3 bg-purple-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      {product.location}
                    </div>
                  </div>
                  
                  <div className="p-4">
                    <h3 className="text-lg font-bold text-gray-800 mb-2">
                      {product.name}
                    </h3>
                    <p className="text-2xl font-bold text-purple-600 mb-4">
                      {product.price}
                    </p>
                    <button className="w-full bg-purple-600 text-white font-semibold py-2 px-4 rounded-full hover:bg-purple-700 transition-colors duration-300">
                      Book Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>

        {/* View More Button */}
        <div className="text-center mt-12 sm:mt-16">
          <button className="inline-flex items-center gap-2 text-gray-700 hover:text-purple-600 font-medium py-2 px-4 rounded-lg hover:bg-purple-50 hover:scale-105 hover:shadow-lg transition-all duration-300 group transform">
            View All Destinations 
            <AiOutlineRight className="group-hover:translate-x-1 transition-transform duration-300" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Location;
