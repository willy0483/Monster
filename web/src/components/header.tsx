import { Link } from "react-router-dom";
import { Button } from "./ui/button";
import Nav from "./nav";
import MobileNav from "./mobileNav";
import { useAuth } from "@/lib/utils";

const Header = () => {
  const { logout, loginData } = useAuth();

  const handleLogout = () => {
    logout();
  };

  return (
    <header className="py-8 xl:py-12 h-[120px] text-white px-6 sm:px-6 md:px-0">
      <div className="container mx-auto  flex justify-between items-center">
        {/* logo */}
        <Link to="/">
          <h1 className="text-4xl font-semibold">
            Monster<span className="text-accent-default">.</span>
          </h1>
        </Link>

        {/* desktop nav & Login */}
        <div className="hidden xl:flex items-center gap-8">
          <Nav />
          {loginData ? (
            <Link to="/auth/login">
              <Button onClick={handleLogout}>logout</Button>
            </Link>
          ) : (
            <Link to="/auth/login">
              <Button>Login</Button>
            </Link>
          )}
        </div>

        {/* mobile nav */}

        <div className="xl:hidden">
          <MobileNav />
        </div>
      </div>
    </header>
  );
};

export default Header;
