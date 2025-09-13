import React from "react";

const Index = () => {
  return (
    <div className="mt-[140px] pt-[72px]">
      <h1 className="text-center lg:text-5xl font-black text-3xl pb-[32px]">
        Some of our clients
      </h1>
      <div className="flex justify-between flex-col md:flex-row  gap-[46px] items-center lg:px-[150px]  pb-[72px]">
        <img
          className="md:w-[100px] lg:w-[170px] w-[146px]"
          src="logo1.png"
          alt=""
        />
        <img
          className="md:w-[100px] lg:w-[170px] w-[146px]"
          src="logo2.png"
          alt=""
        />
        <img
          className="md:w-[100px] lg:w-[170px] w-[146px]"
          src="logo3.png"
          alt=""
        />
        <img
          className="md:w-[100px] lg:w-[170px] w-[146px]"
          src="logo4.png"
          alt=""
        />
        <img
          className="md:w-[100px] lg:w-[170px] w-[86.8px]"
          src="logo5.png"
          alt=""
        />
      </div>
    </div>
  );
};

export default Index;
