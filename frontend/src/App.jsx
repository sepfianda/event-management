import React from "react";

const App = () => {
  const navItem = [
    { label: "Beranda", href: "#" },
    { label: "Event", href: "#event" },
    { label: "Harga", href: "#harga" },
    { label: "Blog", href: "#blog" },
    { label: "Kontak", href: "#kontak" },
  ];
  return (
    <header className="sticky top-0 z-50">
      <div className="backdrop-blur bg-[#B45253]">
        <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-10 items-center justify-between">
            {/* LEFT SIDE */}
            <a href="#" className="flex items-center gap-2">
              <div className="h-8 w-8">
                <span className="text-lg font-semibold tracking-tight text-gray-900 dark:text-white">
                  Eventify
                </span>
              </div>
            </a>

            {/* MIDDLE SIDE */}
            <div className="hidden md:flex items-center gap-4">
              {navItem.map((items) => (
                <a
                  href={items.href}
                  key={items.label}
                  className="relative px-3 py-2 text-sm font-medium text-white hover:underline hover:text-[#FFE797] hover:shadow-2xl transition-all duration-200"
                >
                  {items.label}
                </a>
              ))}
            </div>

            {/* RIGHT SIDE */}
            <div className="hidden md:flex items-center gap-4">
              <button className="relative px-3 py-2 text-sm font-medium text-white hover:underline hover:text-[#FFE797] hover:shadow-2xl transition-all duration-200">
                theme
              </button>
              <button className="flex px-3 py-2 text-sm font-medium text-white hover:underline hover:text-[#FFE797] hover:shadow-2xl transition-all duration-200">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="size-6"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                  />
                </svg>
                <span className="text-base font-medium">
                  name
                </span>
              </button>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default App;
