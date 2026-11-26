import { Link } from "react-router-dom";
import { FaFacebookF, FaXTwitter, FaInstagram, FaLinkedinIn, FaCarSide, FaApple, FaGooglePlay, FaChevronUp, } from "react-icons/fa6";

const usefulLinks = [
  { label: "About Us", to: "/about" },
  { label: "Driver", to: "/driver" },
  { label: "Pricing", to: "/pricing" },
  { label: "Compare", to: "/compare" },
  { label: "Shop", to: "/shop" },
];

const quickLinks = [
  { label: "Get In Touch", to: "/contact" },
  { label: "Car Reviews", to: "/reviews" },
  { label: "Maintenance Tips", to: "/tips" },
  { label: "Contact Us", to: "/contact" },
];

const socials = [
  { label: "Twitter", Icon: FaXTwitter, href: "https://x.com/oluwafemi_shina" },
  { label: "LinkedIn", Icon: FaLinkedinIn, href: "https://www.linkedin.com/in/shonde-peter-a54aa6382" },
  { label: "Facebook", Icon: FaFacebookF, href: "https://web.facebook.com/profile.php?id=61590847228057" },
  { label: "Instagram", Icon: FaInstagram, href: "https://www.instagram.com/hush3613/" },
];

function FooterLinks({ title, links }) {
  return (
    <div>
      <h3 className="font-heading text-2xl font-medium text-white">{title}</h3>
      <ul className="mt-8 flex flex-col gap-4 text-lg text-white">
        {links.map(({ label, to }) => (
          <li key={label}>
            <Link to={to} className="transition-colors hover:text-orange-500 hover:font-semibold">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 10, behavior: "smooth" });

  return (
    <footer className="mt-10 bg-orange-600 text-white text-sm">
      <div className="container-xl grid gap-10 px-5 py-16 lg:grid-cols-[1.6fr_1fr_1fr_1.4fr] lg:px-6">
        {/* brand + newsletter */}
        <div>
          <Link to="/" className="flex items-center gap-2 font-heading text-4xl font-medium text-slate-900">
            <span className="text-white font-extrabold">
              Drive<span className="text-orange-500">Lux</span>
            </span>
          </Link>

          <p className="mt-8 max-w-md text-lg leading-7">Don't miss out on the latest updates, exclusive offers, and insider news. Join our community and get everything.</p>

          <form onSubmit={(e) => e.preventDefault()} className="mt-14 flex max-w-md items-center rounded-xl bg-white p-2 pl-7 shadow-lg shadow-black/5">
            <input type="email" required placeholder="Enter your email" aria-label="Email address" 
              className="min-w-0 flex-1 bg-transparent text-lg text-slate-900 placeholder:text-neutral-600 focus:outline-none"/>
            <button type="submit" className="rounded-md bg-orange-600 px-5 py-3 font-semibold text-white transition-colors hover:bg-orange-500">Subscribe</button>
          </form>
        </div>

        <FooterLinks title="Useful Links" links={usefulLinks} />
        <FooterLinks title="Quick Links" links={quickLinks}  />

        {/* app badges */}
        <div>
          <h3 className="font-heading text-2xl font-medium text-white">Download Our App</h3>
          <div className="mt-8 flex flex-row gap-1">
            <a href="#" className="flex items-center gap-2 rounded-md bg-black px-5 py-2.5 text-white">
              <FaApple size={20} aria-hidden="true" />
              <span className="leading-none">
                <span className="block text-[10px]">Download on the</span>
                <span className="block text-[15px] font-medium">App Store</span>
              </span>
            </a>
            <a href="#" className="flex items-center gap-2 rounded-md bg-black px-5 py-2.5 text-white">
              <FaGooglePlay size={20} aria-hidden="true" />
              <span className="leading-none">
                <span className="block text-[11px] font-medium uppercase">Get it on</span>
                <span className="block text-[15px] font-medium">Google Play</span>
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-neutral-300">
        <div className="container-xl flex flex-col items-center justify-between gap-4 px-5 py-8 lg:flex-row lg:px-6">
          <p className="text-lg text-center">Copyright &copy; 2026 All Rights Reserved by DriveLux</p>

          <div className="flex gap-3 lg:mr-10">
            {socials.map(({ label, Icon, href }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="flex h-7 w-7 items-center justify-center rounded-full border border-orange-500 text-white transition-colors hover:bg-orange-500 hover:text-white">
                <Icon size={12} />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* scroll to top */}
      <button type="button" onClick={scrollToTop} aria-label="Scroll to top" 
        className="fixed z-40 bottom-20 right-15 lg:right-1 flex h-14 w-14 items-center justify-center rounded-full border-2 border-orange-500 bg-neutral-100 text-orange-600 transition-colors hover:bg-orange-600 hover:text-white">
        <FaChevronUp size={22} />
      </button>
    </footer>
  );
}