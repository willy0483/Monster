import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "@/components/ui/sheet";

import { CiMenuFries } from "react-icons/ci";
import { Link, useLocation } from "react-router-dom";
import { useState } from "react";

const links = [
  {
    name: "home",
    path: "/",
  },
  {
    name: "products",
    path: "/products",
  },
  {
    name: "services",
    path: "/services",
  },
  {
    name: "contact",
    path: "/contact",
  },
];

const MobileNav = () => {
  const location = useLocation();
  const pathname = location.pathname;
  const [open, setOpen] = useState(false);

  const handleLinkClick = () => {
    setOpen(false);
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger className="flex justify-center items-center">
        <CiMenuFries className="text-[32px] text-accent-default hover:text-accent-hover hover:cursor-pointer" />
      </SheetTrigger>
      <SheetContent className="flex flex-col" aria-describedby={undefined}>
        {/* logo */}
        <div className="mt-32 mb-25 text-center text-2xl">
          <SheetTitle>
            <Link to="/">
              <h1 className="text-4xl font-semibold text-white">
                Monster<span className="text-accent-default"></span>
              </h1>
            </Link>
          </SheetTitle>
        </div>
        {/* nav */}
        <nav className="flex flex-col justify-center items-center gap-8">
          {links.map((link, index) => {
            return (
              <Link
                to={link.path}
                key={index}
                onClick={handleLinkClick}
                className={`${
                  link.path === pathname &&
                  "text-accent-default border-accent-default border-b-2"
                } text-xl capitalizehover:text-accent-default transition-all hover:text-accent-default`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>
      </SheetContent>
    </Sheet>
  );
};

export default MobileNav;
