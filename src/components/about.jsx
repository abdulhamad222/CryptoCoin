"use client";

import Image from "next/image";

export default function Hero() {
  return (
    <section className="bg-gray-100 w-full mt-24">

      <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10 items-center">

        {/* LEFT */}
        <div>

          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-black">
            What is Catecoin?
          </h1>

          <h2 className="text-xl text-gray-700 md:text-2xl mb-6">
            An open-source peer-to-peer digital currency,<br />
            favoured by{" "}
            <span className="text-yellow-600 font-semibold">
              Shiba Inus worldwide.
            </span>
          </h2>

          <p className="text-gray-700 mb-4 leading-relaxed">
            At its heart, Dogecoin is the accidental crypto movement that makes
            people smile! It is also an opensource peer-to-peer cryptocurrency
            that utilises blockchain technology, a highly secure decentralised
            system of storing information as a public ledger that is maintained
            by a network of computers called nodes.
          </p>

          <p className="text-gray-700 leading-relaxed">
            More than this, though, is the ethos of Dogecoin, summarised in the
            Dogecoin Manifesto, and its amazing, vibrant community made up of
            friendly folks just like you!{" "}
            <span className="text-blue-600 cursor-pointer hover:underline">
              Learn more.
            </span>
          </p>

        </div>


        {/* RIGHT */}
        <div className="flex justify-center">

          <div className="p-10">

            <Image
              src="/aboutcate.png"
              width={500}
              height={500}
              alt="doge"
              className="object-contain"
            />

          </div>

        </div>

      </div>

    </section>
  );
}