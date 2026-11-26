import { ChevronDown, Search } from "lucide-react";
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";

// Change to these from react-icons
import { FaFacebookF, FaXTwitter, FaInstagram, FaLinkedin } from "react-icons/fa6";

const NAV_ITEMS = [
  { label: "Home", path: "/" },
  { label: "About Us", path: "/about" },
  { label: "Cars", path: "/cars" }, 
  { label: "Services", path: "/services" },
  { label: "Contact", path: "/contact" },
];

function NavBar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-orange-600 shadow-sm">
      <div className="mx-auto flex h-24 max-w-[1400px] items-center justify-between px-5 lg:px-6">
        {/* LEFT — Logo */}
        <Link to="/" className="flex items-center gap-2 text-white">
          <span className="text-3xl font-black tracking-tight">
            Drive
            <span className="text-orange-400">Lux</span>
          </span>
        </Link>

        {/* CENTER — White pill nav (desktop only) */}
        <nav className="hidden items-center gap-8 rounded-full bg-white px-10 py-5 shadow-sm lg:flex">
          {NAV_ITEMS.map((item) => (
            <NavLink key={item.path} to={item.path} className={({ isActive }) => `flex items-center gap-1 text-[15px] font-bold transition ${ isActive ? "text-orange-600" : "text-slate-900 hover:text-orange-600"}`}>
              {item.label}
              {/* {item.dropdown && <ChevronDown size={16} strokeWidth={3} />} */}
            </NavLink>
          ))}
        </nav>

        {/* RIGHT — Search + Socials (desktop only) */}
        <div className="hidden items-center gap-5 text-white lg:flex">
          <button aria-label="Search" className="hover:text-black transition cursor-pointer">
            <Link to="/cars"> <Search size={22} strokeWidth={2.5} /></Link>
          </button>

          {/* Divider */}
          <span className="h-6 w-px bg-white/40" />

          <a href="https://web.facebook.com/profile.php?id=61590847228057" target="_blank" aria-label="Facebook" className="hover:text-black transition cursor-pointer" >
            <FaFacebookF size={18} />
          </a>
          <a href="https://x.com/oluwafemi_shina" target="_blank" aria-label="Twitter" className="hover:text-black transition cursor-pointer" >
            <FaXTwitter size={18} />
          </a>
          <a href="https://www.instagram.com/hush3613/"target="_blank" aria-label="Instagram" className="hover:text-black transition cursor-pointer" >
            <FaInstagram size={18} />
          </a>
          <a href="https://www.linkedin.com/in/shonde-peter-a54aa6382" target="_blank" aria-label="LinkedIn" className="hover:text-black transition cursor-pointer" >
            <FaLinkedin size={20} />
          </a>
        </div>

        {/* Mobile toggle */}
        <button onClick={() => setOpen(!open)} className="text-white text-4xl lg:hidden" aria-label="Toggle menu" >
          {open ? <X size={40} /> : <Menu size={40} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="bg-white lg:hidden">
          <div className="flex flex-col gap-4 px-6 py-6">
            {NAV_ITEMS.map((item) => (
              <NavLink key={item.path} to={item.path} onClick={() => setOpen(false)} className="flex items-center justify-between font-bold text-slate-900 hover:text-orange-400">
                {item.label}
                {item.dropdown && <ChevronDown size={16} />}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

export default NavBar;
