import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";


export default function NavBar() {
  const router = useRouter();
  const [etherPrice, setEtherPrice] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [search , setSearch] = useState("");

  const handleSearch  = (e) => {
    e.preventDefault();
    router.push(`/wallet/${search}`);
  }

  
  useEffect(() => {
    const fetchPrice = async () => {
      try {
        const res = await fetch("https://api.coingecko.com/api/v3/simple/price?ids=ethereum&vs_currencies=usd"
        );
        const data = await res.json();
        setEtherPrice(data.ethereum.usd);
      } catch (err) {
        console.error("Failed to fetch ETH price", err);
      }
    };
    fetchPrice();
    const interval = setInterval(fetchPrice, 60_000);
    return () => clearInterval(interval);
  }, []);

  return (
    <nav className="bg-gradient-to-r from-gray-900 via-gray-800 to-black shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
       
          <Link
            href="/"
            className="text-white text-2xl font-bold tracking-wide hover:text-blue-400 transition-colors"
          >
            Block Explorer
          </Link>

  
          <div className="hidden sm:block text-green-400 font-semibold text-lg">
            ETH: ${etherPrice ? etherPrice.toLocaleString() : "--"}
          </div>

        
          <div className="hidden md:flex items-center space-x-6">
            <Link
              href="/"
              className="text-gray-300 hover:text-white transition-colors"
            >
              Home
            </Link>
            <button
            onClick={() => {
              router.back();
              setMenuOpen(false);
            }}
            className="w-full bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded-md transition-colors"
          >
            Go Back
          </button>
        
            <input
              type="text"
              placeholder="Wallet address"
              className="px-3 py-1.5 rounded-md border border-gray-700 bg-gray-800 text-gray-200 placeholder-gray-400
                         focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              onChange={(e) => setSearch(e.target.value)}
              value={search}
            />
              <button
                  onClick={handleSearch}
                type="submit"
                className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-1.5 rounded-md transition-colors"
              >
                Search
              </button>
            
          </div>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-gray-200 hover:text-white focus:outline-none"
            aria-label="Toggle menu"
          >
            {/* Simple hamburger icon */}
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="md:hidden px-4 pb-4 space-y-4 bg-gray-900">
          <div className="text-green-400 font-semibold">
            ETH: ${etherPrice ? etherPrice.toLocaleString() : "--"}
          </div>

          <Link
            href="/"
            className="block text-gray-300 hover:text-white transition-colors"
            onClick={() => setMenuOpen(false)}
          >
            Home
          </Link>

          <button
            onClick={() => {
              router.back();
              setMenuOpen(false);
            }}
            className="w-full bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded-md transition-colors"
          >
            Go Back
          </button>

          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex flex-col space-y-2"
          >
            <input
              type="text"
              placeholder="Wallet address"
              className="px-3 py-1.5 rounded-md border border-gray-700 bg-gray-800 text-gray-200 placeholder-gray-400
                         focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              onChange={(e) => setSearch(e.target.value)}
              value={search}
            />
            <button
              onClick={handleSearch}
              type="submit"
              className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-1.5 rounded-md transition-colors"
            >
              Search
            </button>
          </form>
        </div>
      )}
    </nav>
  );
}
