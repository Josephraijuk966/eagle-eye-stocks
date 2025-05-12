
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import { User, Search, Menu, X, Bell, BarChart2 } from "lucide-react";

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isLoggedIn = location.pathname !== "/login" && location.pathname !== "/signup" && location.pathname !== "/";

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <nav className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center">
              <BarChart2 className="h-8 w-8 text-trading-primary" />
              <span className="ml-2 text-xl font-bold text-gray-900">StockTrade</span>
            </Link>
            {isLoggedIn && (
              <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
                <Link 
                  to="/dashboard" 
                  className={`${
                    location.pathname === "/dashboard" 
                      ? "border-trading-primary text-gray-900" 
                      : "border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700"
                  } inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium`}
                >
                  Dashboard
                </Link>
                <Link 
                  to="/watchlist" 
                  className={`${
                    location.pathname === "/watchlist" 
                      ? "border-trading-primary text-gray-900" 
                      : "border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700"
                  } inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium`}
                >
                  Watchlist
                </Link>
                <Link 
                  to="/portfolio" 
                  className={`${
                    location.pathname === "/portfolio" 
                      ? "border-trading-primary text-gray-900" 
                      : "border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700"
                  } inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium`}
                >
                  Portfolio
                </Link>
                <Link 
                  to="/orders" 
                  className={`${
                    location.pathname === "/orders" 
                      ? "border-trading-primary text-gray-900" 
                      : "border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700"
                  } inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium`}
                >
                  Orders
                </Link>
              </div>
            )}
          </div>
          <div className="hidden sm:ml-6 sm:flex sm:items-center space-x-3">
            {isLoggedIn ? (
              <>
                <Button variant="ghost" size="icon" className="text-gray-600">
                  <Search className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="icon" className="text-gray-600">
                  <Bell className="h-5 w-5" />
                </Button>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="text-gray-600">
                      <User className="h-5 w-5" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuLabel>My Account</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>Profile</DropdownMenuItem>
                    <DropdownMenuItem>Settings</DropdownMenuItem>
                    <DropdownMenuItem>
                      <Link to="/login">Logout</Link>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </>
            ) : (
              <>
                <Link to="/login">
                  <Button variant="ghost">Log in</Button>
                </Link>
                <Link to="/signup">
                  <Button className="bg-trading-primary hover:bg-trading-secondary">Sign up</Button>
                </Link>
              </>
            )}
          </div>
          <div className="flex items-center sm:hidden">
            <button
              onClick={toggleMobileMenu}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-trading-primary"
            >
              <span className="sr-only">Open main menu</span>
              {isMobileMenuOpen ? (
                <X className="block h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="block h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="sm:hidden bg-white border-b border-gray-200">
          <div className="pt-2 pb-3 space-y-1">
            {isLoggedIn ? (
              <>
                <Link
                  to="/dashboard"
                  className={`${
                    location.pathname === "/dashboard"
                      ? "bg-trading-primary/10 border-trading-primary text-trading-primary"
                      : "border-transparent text-gray-600 hover:bg-gray-50"
                  } block pl-3 pr-4 py-2 border-l-4 text-base font-medium`}
                >
                  Dashboard
                </Link>
                <Link
                  to="/watchlist"
                  className={`${
                    location.pathname === "/watchlist"
                      ? "bg-trading-primary/10 border-trading-primary text-trading-primary"
                      : "border-transparent text-gray-600 hover:bg-gray-50"
                  } block pl-3 pr-4 py-2 border-l-4 text-base font-medium`}
                >
                  Watchlist
                </Link>
                <Link
                  to="/portfolio"
                  className={`${
                    location.pathname === "/portfolio"
                      ? "bg-trading-primary/10 border-trading-primary text-trading-primary"
                      : "border-transparent text-gray-600 hover:bg-gray-50"
                  } block pl-3 pr-4 py-2 border-l-4 text-base font-medium`}
                >
                  Portfolio
                </Link>
                <Link
                  to="/orders"
                  className={`${
                    location.pathname === "/orders"
                      ? "bg-trading-primary/10 border-trading-primary text-trading-primary"
                      : "border-transparent text-gray-600 hover:bg-gray-50"
                  } block pl-3 pr-4 py-2 border-l-4 text-base font-medium`}
                >
                  Orders
                </Link>
                <Link
                  to="/profile"
                  className="border-transparent text-gray-600 hover:bg-gray-50 block pl-3 pr-4 py-2 border-l-4 text-base font-medium"
                >
                  Profile
                </Link>
                <Link
                  to="/login"
                  className="border-transparent text-gray-600 hover:bg-gray-50 block pl-3 pr-4 py-2 border-l-4 text-base font-medium"
                >
                  Logout
                </Link>
              </>
            ) : (
              <div className="px-3 py-3 flex flex-col space-y-3">
                <Link to="/login" className="w-full">
                  <Button variant="outline" className="w-full">Log in</Button>
                </Link>
                <Link to="/signup" className="w-full">
                  <Button className="w-full bg-trading-primary hover:bg-trading-secondary">Sign up</Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
