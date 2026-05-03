import { useState } from "react";
import { Link, useLocation } from "react-router";
import logo from '../../assets/logo.png';
import { MdContentCopy, MdPrivacyTip, MdMenu, MdClose } from "react-icons/md";
import { IoIosLogOut } from "react-icons/io";
import { FaMoneyCheckAlt, FaUsers } from "react-icons/fa";

const navItems = [
  { label: "Content Management", icon: <MdContentCopy />, path: "/" },
  { label: "User Management",    icon: <FaUsers />,        path: "/user-management"    },
  { label: "Access Control",     icon: <MdPrivacyTip />,   path: "/access-control"     },
  { label: "Financials",         icon: <FaMoneyCheckAlt />,path: "/financials"         },
];

function SidebarContent({ onClose }) {
  const location = useLocation();

  return (
    <div className="flex flex-col h-full w-56 bg-white shadow-lg">

      {/* Logo + close button (mobile only) */}
      <div className="flex items-center justify-between px-4 py-5 border-b border-gray-100">
        <Link to="/" onClick={onClose}>
          <img className="w-30 h-15 object-contain" src={logo} alt="Logo" />
        </Link>
        <button
          onClick={onClose}
          className="md:hidden text-gray-400 hover:text-gray-600 transition-colors"
        >
          <MdClose size={22} />
        </button>
      </div>

      {/* Nav */}
      <nav className="flex-1 py-4 px-2 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.label}
              to={item.path}
              onClick={onClose}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-all
                ${isActive
                  ? "bg-blue-50 text-blue-600 border-l-4 border-blue-500"
                  : "text-gray-600 hover:bg-gray-50 border-l-4 border-transparent"
                }`}
            >
              <span className={isActive ? "text-blue-500 text-base" : "text-gray-400 text-base"}>
                {item.icon}
              </span>
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="px-2 pb-6">
        <button className="w-full flex items-center gap-3 px-3 py-2.5 text-sm text-gray-500 hover:bg-gray-50 rounded-md transition-colors">
          <IoIosLogOut className="text-base" /> Logout
        </button>
      </div>

    </div>
  );
}

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Hamburger button — mobile only */}
      <button
        onClick={() => setIsOpen(true)}
        className="md:hidden fixed top-3 left-4 z-[60] bg-white shadow-md rounded-lg p-2 text-gray-600 hover:text-blue-600 transition-colors"
        aria-label="Open menu"
      >
        <MdMenu size={22} />
      </button>

      {/* Desktop sidebar — always visible md+ */}
      <div className="hidden md:flex fixed top-0 left-0 h-screen z-50">
        <SidebarContent onClose={() => {}} />
      </div>

      {/* Mobile backdrop */}
      <div
        onClick={() => setIsOpen(false)}
        className={`md:hidden fixed inset-0 bg-black/40 z-[55] transition-opacity duration-300
          ${isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
      />

      {/* Mobile slide-in drawer */}
      <div
        className={`md:hidden fixed top-0 left-0 h-screen z-[60] transform transition-transform duration-300 ease-in-out
          ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <SidebarContent onClose={() => setIsOpen(false)} />
      </div>
    </>
  );
}