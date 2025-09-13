import { GiHamburgerMenu } from "react-icons/gi";
import { Link } from "react-router-dom";

const Index = () => {
  return (
    <nav className=" flex justify-between items-center pt-[48px] px-[24px] lg:px-[150px]">
      <h1 className="font-bold text-[32px]">myteam</h1>
      <Link className="text-2xl w-[20px] h-[32px]">
        <GiHamburgerMenu />
      </Link>
    </nav>
  );
};

export default Index;
