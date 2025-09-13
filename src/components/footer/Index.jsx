import React from "react";
import { FaPinterest, FaTwitter } from "react-icons/fa";
import { IoLogoFacebook } from "react-icons/io";

const index = () => {
  return (
    <div>
      <section className="bg-[#F67E7E] flex pt-[83px]  gap-[24px] flex-col lg:gap-64  md:flex-row md:items-center md:justify-center justify-center items-center pb-[83px]">
        <h1 className="text-[32px] text-center  font-bold   italic leading-8  ">
          Ready to get started?
        </h1>
        <button className="cursor-pointer hover:bg-[#012F34] hover:text-white transition-all duration-100 font-semibold py-[9px] px-[32px]  rounded-3xl text-[#012F34] border-2 border-[#012F34]">
          contact us
        </button>
      </section>
      <section className="bg-[#002529] pt-[66px] pb-[77px] md:pt-[35px] lg:px-[150px] md:pb-[35px] flex md:flex-row md:justify-between px-[20px] justify-center items-center flex-col gap-[24px]">
        <h1 className="font-bold text-2xl">myteam</h1>
        <div className="flex gap-[16px] justify-center items-center">
          <IoLogoFacebook className="text-[24px] hover:cursor-pointer hover:scale-105 transition duration-100 " />
          <FaPinterest className="text-[24px] hover:cursor-pointer hover:scale-105 transition duration-100 " />
          <FaTwitter className="text-[24px] hover:cursor-pointer hover:scale-105 transition duration-100 " />
        </div>
      </section>
    </div>
  );
};

export default index;
