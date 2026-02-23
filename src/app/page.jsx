import Hero from "@/components/about";
import Image from "next/image";
export default function Home() {
  return (
    <div className="flex flex-col items-center min-h-screen">
      {" "}
      {/* Centered Image */}{" "}
      <div className="relative w-96 h-96 md:w-96 md:h-96">
        {" "}
        <Image
          src="/cate.png"
          alt="Center Image"
          className="object-contain"
          fill
        />{" "}
      </div>{" "}
      {/* H1 below image */}{" "}
      <h1 className="text-6xl font-bold text-white text-center"> CATECOIN </h1>{" "}
      <h3 className="text-xl">the people's cryptocurrency</h3>{" "}
      
      <Hero />

    </div>
  );
}