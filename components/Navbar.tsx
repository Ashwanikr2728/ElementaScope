import { BadgeInfo, ContactRoundIcon, HomeIcon, LeafIcon } from "lucide-react";
import UserMenu from "./user-menu";
import Link from "next/link";
import Image from "next/image";
import ES from "@/public/ES.png"

export default function Nav() {
  const navItem =
    "flex items-center gap-2 relative font-semibold cursor-pointer after:content-[''] after:absolute after:w-0 after:h-[2px] after:bg-green-500 after:left-0 after:-bottom-1 after:transition-all after:duration-300 hover:after:w-full";

  return (
    <div className="fixed top-0 left-0 w-full z-50 bg-white/20 backdrop-blur-lg shadow-md border-b border-gray-200">
      <div className="relative flex justify-between items-center h-16 px-4 sm:px-6">
        {/* Left */}
        <div className="flex items-center space-x-1">
          <div className="bg-white rounded-full">
            <Image src={ES} height={80} width={80} alt="logo" />
          </div>
          <div>
            <Link href="/">
              <h2 className="font-extrabold text-xl sm:text-3xl cursor-pointer">
                ELementaScope
              </h2>
            </Link>
          </div>
        </div>

        {/* Middle */}
        <div className="hidden md:flex justify-center pr-20">
          <nav className="h-10 sm:h-16 flex items-center px-4 sm:px-6 rounded-3xl shadow-lg backdrop-blur-md bg-white/40">
            <ul className="flex items-center gap-4 sm:gap-8 text-sm sm:text-base">
              <Link href="#hero">
                <li className={`${navItem} hover:text-green-600`}>
                  <HomeIcon className="w-4 h-4" />
                  <span>Home</span>
                </li>
              </Link>
              <Link href="#resources">
                <li className={`${navItem} hover:text-green-600`}>
                  <LeafIcon className="w-4 h-4" />
                  <span>Resources</span>
                </li>
              </Link>
              <Link href="#contact">
                <li className={`${navItem} hover:text-green-600`}>
                  <ContactRoundIcon className="w-4 h-4" />
                  <span>Contact</span>
                </li>
              </Link>
              <li className={`${navItem} hover:text-green-600`}>
                <BadgeInfo className="w-4 h-4" />
                <span>About</span>
              </li>
            </ul>
          </nav>
        </div>

        {/* Right */}
        <div className="flex items-center">
          <UserMenu />
        </div>
      </div>
    </div>
  );
}
