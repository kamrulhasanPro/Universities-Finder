import Image from "next/image";
import React from "react";
import { HiMiniAdjustmentsHorizontal } from "react-icons/hi2";
import { IoMdSearch } from "react-icons/io";

const Navbar = () => {
  return (
    <nav className="flex items-center justify-between py-4">
      {/* logo */}
      <div className="flex items-center justify-center gap-1">
        <Image
          width={48}
          height={48}
          src="https://img.icons8.com/fluency/48/graduation-cap.png"
          alt="graduation-cap"
        />
        <span className="font-semibold">FinderUV</span>
      </div>

      {/* SearchOption */}
      <div className="flex items-center justify-center bg-gray-200 py-1 px-3 gap-2 rounded-2xl max-w-96 w-full focus-within:bg-white duration-300 focus-within:shadow">
        <IoMdSearch />
        <input
          type="search"
          name="search"
          id=""
          className="outline-none w-full"
        />
        <HiMiniAdjustmentsHorizontal />
      </div>

      {/* profile */}
      <figure>
        <Image
          width={48}
          height={48}
          src="https://img.icons8.com/fluency/48/user-male-circle--v1.png"
          alt="user-male-circle--v1"
        />
      </figure>
    </nav>
  );
};

export default Navbar;
