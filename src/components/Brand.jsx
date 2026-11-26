// Put your logo images in /public/brands/ (or change the paths below)
const brands = [
  { name: "Jeep", logo: "/brands/Jeep.png" },
  { name: "Ford", logo: "/brands/Ford.jpg" },
  { name: "Mazda", logo: "/brands/mazda.jpg" },
  { name: "BMW", logo: "/brands/BMW.jpg" },
  { name: "Honda", logo: "/brands/Honda.jpg" },
  { name: "Audi", logo: "/brands/Audi.jpg" },
];

function LogoGroup({ hidden = false }) {
  return (
    <ul className="flex shrink-0 items-center gap-6 pr-6 text-black" aria-hidden={hidden || undefined} >
      {brands.map(({ name, logo }) => (
        <li key={name} className="flex shrink-0 items-center text-black justify-center rounded-2xl sm:h-50 sm:w-52" >
          <img src={logo} alt={hidden ? "" : name} loading="lazy" draggable="false" className="max-h-20 max-w-[65%] object-contain"/>
        </li>
      ))}
    </ul>
  );
}

export default function Brands() {
  return (
    <section id="brands" className="bg-white py-10">
      <style>{`
        @keyframes brands-marquee {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        .brands-track { animation: brands-marquee 30s linear infinite; }
        .brands-viewport:hover .brands-track { animation-play-state: paused; }
        @media (prefers-reduced-motion: reduce) {
          .brands-track { animation: none; }
        }
      `}
      </style>

      {/* edges fade out so logos glide in and out smoothly */}
      <div className="brands-viewport overflow-hidden" style={{ 
            maskImage:"linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)",
            WebkitMaskImage: "linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)",
        }}>

        {/* two identical groups; sliding by -50% loops seamlessly */}
        <div className="brands-track flex w-max">
          <LogoGroup />
          <LogoGroup hidden />
        </div>
      </div>
    </section>
  );
}