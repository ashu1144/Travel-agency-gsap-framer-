import React from 'react';
import group from '../../assets/Group.png';
import group1 from '../../assets/Group2.png';
import group2 from '../../assets/Group3.png';

const Service = () => {
  const imgArr = [
    {
      img: group,
      name: "All YOU NEED IS",
      title: "From flights, stays, to sights, just count on our complete products."
    },
    {
      img: group1,
      name: "Flexible Booking",
      title: "From flights, stays, to sights, just count on our complete products."
    },
    {
      img: group2,
      name: "Secure Payment",
      title: "From flights, stays, to sights, just count on our complete products."
    }
  ];

  return (
    <div className="w-[90vw] max-w-[1200px] mx-auto py-20 mt-15 px-4">
      <div className="text-center">
        <h2 className="text-lg font-medium text-purple-700 mb-2">Services</h2>
        <h1 className="text-4xl text-purple-800 font-bold tracking-wider">Why book using Travelo</h1>
      </div>
      
      <div className="flex flex-col md:flex-row gap-10 items-center justify-center mt-10">
        {imgArr.map((el, idx) => (
          <div
            key={idx}
            className="flex flex-col bg-zinc-100 rounded-2xl p-10 md:p-20 gap-6 md:gap-10 max-w-sm text-center"
          >
            <div className="flex justify-center items-center">
              <img src={el.img} alt={el.name} className="max-h-32 md:max-h-40 object-contain" />
            </div>
            <h1 className="text-xl font-semibold">{el.name}</h1>
            <p className="text-gray-600">{el.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Service;
