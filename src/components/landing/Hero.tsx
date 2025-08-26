import Image from "next/image";
import Upload from "./Upload";

const Hero = () => {
  return (
    <section className="min-h-screen z-10 relative pt-[4rem] bg-white">
      <div className="max-w-[70rem] h-[30rem] bg-gradient-to-r from-20% from-transparent via-60% via-[#ffffffb9]  to-transparent  mx-auto text-center pt-[4rem]">
        <div className="bg-white text-neutral-500 w-max mx-auto shadow py-1.5 px-2.5 rounded-full">
          We don’t store any data or files.
        </div>

        <h1 className="mt-10 text-5xl max-w-[27rem] mx-auto font-semibold font-serif">
          Analyze your Resumes with AI
        </h1>
        <div>
          <Upload />
        </div>
      </div>
      <div className="absolute opacity-40 -z-10 left-0 top-0 w-full h-full">
        <Image
          alt="hero"
          src={"/hero.webp"}
          fill
          sizes="300px"
          className="w-full h-full object-cover object-top"
        />
      </div>
    </section>
  );
};
export default Hero;
