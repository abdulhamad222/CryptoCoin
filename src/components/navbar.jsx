"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [language, setLanguage] = useState("EN");
  const [menuOpen, setMenuOpen] = useState(false);
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-[#0b0b0b] w-full px-4 md:px-10 py-3 md:py-4">
      <div className="flex items-center justify-between">
        {/* LEFT: Logo */}
        <div className="flex items-center cursor-pointer z-50">
          <Image
            src="/cate-logo.png"
            alt="catecoin"
            width={55}
            height={55}
            className="rounded-full"
          />
          <span className="text-white font-bold text-lg md:text-xl tracking-wide">
            CATECOIN
          </span>
        </div>

        {/* CENTER: Links (Desktop only) */}
        <div className="hidden md:flex items-center gap-8 text-white text-[15px]">
          <Link href="#" className="hover:text-[#f5b841] transition">
            So Home
          </Link>

          <Link href="#" className="hover:text-[#f5b841] transition">
            What is Catecoin?
          </Link>

          <Link href="#" className="hover:text-[#f5b841] transition">
            Much Wallets
          </Link>

          <Link href="#" className="hover:text-[#f5b841] transition">
            Very Community
          </Link>

          <Link
            href="#"
            className="hover:text-[#f5b841] transition flex items-center gap-1"
          >
            <div
              className="relative"
              onMouseEnter={() => setOpen(true)}
              onMouseLeave={() => setOpen(false)}
            >
              {/* Main Button */}
              <div className="hover:text-[#f5b841] transition flex items-center gap-1 text-white cursor-pointer">
                So Catepedia
                <span className="text-xs">▼</span>
              </div>

              {/* Dropdown */}
              <div
                className={`
                    absolute
                    top-full
                    left-0
                    mt-2
                    w-48
                    bg-[#111]
                    border border-gray-700
                    rounded-lg
                    shadow-lg
                    flex flex-col
                    overflow-hidden
                    transition-all duration-200
                    ${open ? "opacity-100 visible" : "opacity-0 invisible"}
                `}
              >
                <Link
                  href="#"
                  className="px-4 py-2 hover:bg-[#f5b841] hover:text-black transition"
                >
                  About Catecoin
                </Link>

                <Link
                  href="#"
                  className="px-4 py-2 hover:bg-[#f5b841] hover:text-black transition"
                >
                  Catecoin Guide
                </Link>

                <Link
                  href="#"
                  className="px-4 py-2 hover:bg-[#f5b841] hover:text-black transition"
                >
                  Blockchain Info
                </Link>

                <Link
                  href="#"
                  className="px-4 py-2 hover:bg-[#f5b841] hover:text-black transition"
                >
                  FAQ
                </Link>
              </div>
            </div>
          </Link>
        </div>

        {/* RIGHT: Desktop */}
        <div className="hidden md:flex items-center gap-5">
          <button
            className="
            bg-[#f5b841]
            hover:bg-[#e0a730]
            text-black
            font-semibold
            px-4
            py-1.5
            rounded-full
            flex
            items-center
            gap-2
            transition
          "
          >
            🐱‍💻 catethon
          </button>

          <div className="text-white text-lg cursor-pointer hover:text-[#f5b841]">
            ◐
          </div>

          <div className="flex items-center gap-1 text-white font-semibold">
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="bg-transparent outline-none cursor-pointer"
            >
              <option className="text-black">EN</option>
              <option className="text-black">FR</option>
              <option className="text-black">DE</option>
            </select>
          </div>
        </div>

        {/* MOBILE MENU BUTTON */}
        <div
          className="md:hidden text-white text-2xl cursor-pointer z-50"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </div>
      </div>

      {/* MOBILE MENU */}
      <div
        className={`
        md:hidden
        fixed
        top-0
        left-0
        w-full
        h-screen
        bg-[#0b0b0b]
        flex
        flex-col
        items-center
        justify-center
        gap-6
        text-white
        text-lg
        transition-all
        duration-300
        ${menuOpen ? "translate-x-0" : "-translate-x-full"}
      `}
      >
        <Link href="#" onClick={() => setMenuOpen(false)}>
          So Home
        </Link>

        <Link href="#" onClick={() => setMenuOpen(false)}>
          What is Catecoin?
        </Link>

        <Link href="#" onClick={() => setMenuOpen(false)}>
          Much Wallets
        </Link>

        <Link href="#" onClick={() => setMenuOpen(false)}>
          Very Community
        </Link>

        <Link href="#" onClick={() => setMenuOpen(false)}>
          <div
            className="relative"
            onMouseEnter={() => setOpen(true)}
            onMouseLeave={() => setOpen(false)}
          >
            {/* Main Button */}
            <div className="hover:text-[#f5b841] transition flex items-center gap-1 text-white cursor-pointer">
              So Catepedia
              <span className="text-xs">▼</span>
            </div>

            {/* Dropdown */}
            <div
              className={`
                    absolute
                    top-full
                    left-0
                    mt-2
                    w-48
                    bg-[#111]
                    border border-gray-700
                    rounded-lg
                    shadow-lg
                    flex flex-col
                    overflow-hidden
                    transition-all duration-200
                    ${open ? "opacity-100 visible" : "opacity-0 invisible"}
                `}
            >
              <Link
                href="#"
                className="px-4 py-2 hover:bg-[#f5b841] hover:text-black transition"
              >
                About Catecoin
              </Link>

              <Link
                href="#"
                className="px-4 py-2 hover:bg-[#f5b841] hover:text-black transition"
              >
                Catecoin Guide
              </Link>

              <Link
                href="#"
                className="px-4 py-2 hover:bg-[#f5b841] hover:text-black transition"
              >
                Blockchain Info
              </Link>

              <Link
                href="#"
                className="px-4 py-2 hover:bg-[#f5b841] hover:text-black transition"
              >
                FAQ
              </Link>
            </div>
          </div>
        </Link>

        <button
          className="
          bg-[#f5b841]
          text-black
          font-semibold
          px-6
          py-2
          rounded-full
        "
        >
          🐱‍💻 catethon
        </button>

        <div className="flex items-center gap-2">
          <span>🇬🇧</span>
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="bg-transparent outline-none"
          >
            <option className="text-black">EN</option>
            <option className="text-black">FR</option>
            <option className="text-black">DE</option>
          </select>
        </div>
      </div>
    </nav>
  );
}
