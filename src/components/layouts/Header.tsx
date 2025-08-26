import Link from "next/link";
import Nav from "./Nav";

const Header = () => {
  return (
    <header className="fixed z-50 bg-white top-0 left-0 w-full  shadow-white shadow-2xl">
      <div className="max-w-[80rem] mx-auto  h-[4rem] flex justify-between items-center">
        <Link href={"/"} className="text-xl font-serif">
          <span className="font-semibold">AI</span>
          <span className="font-extralight text-neutral-400">resume</span>
        </Link>
        <Nav />
        <div></div>
      </div>
    </header>
  );
};
export default Header;
