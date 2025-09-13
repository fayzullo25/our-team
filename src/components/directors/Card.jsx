const infoDirectors = [
  {
    firstName: "Nikita",
    lastName: "Marks",
    job: "Founder & CEO",
    image: "d1.png",
  },
  {
    firstName: "Cristian",
    lastName: "Duncan",
    job: "Co-founder & COO",
    image: "d2.png",
  },
  {
    firstName: "Cruz",
    lastName: "Hamer",
    job: "Co-founder & CTO",
    image: "d3.png",
  },
];
const Card = () => {
  return (
    <div className="flex flex-col md:flex-wrap md:flex-row md:gap-x-2 md:justify-center lg:px-[150px] lg:justify-between flex-nowrap  items-center gap-[52px]">
      {infoDirectors.map((director) => {
        return (
          <div className="relative md:w-[40%] w-[90%] lg:w-[30%]  h-[300px] bg-[#012F34] flex justify-center items-center flex-col gap-[16px]">
            <img
              className="w-[96px] h-[96px] border-2 rounded-full"
              src={director.image}
              alt={director.firstName}
            />
            <h2 className="font-bold text-2xl text-[#79C8C7]">
              {director.firstName} {director.lastName}
            </h2>
            <p>{director.job}</p>
            <div className="w-[60px] h-[60px] absolute bottom-[-30px] font-bold text-[#012F34] bg-[#F67E7E] flex justify-center items-center text-3xl rounded-full ">
              +
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Card;
