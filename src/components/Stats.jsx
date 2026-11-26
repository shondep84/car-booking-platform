import { useEffect, useRef, useState } from "react";
import { Car, Star, UserRoundCheck, UserRound } from "lucide-react";

const stats = [
  { end: 320, suffix: "M", label: "Cars For Sale", Icon: Car },
  { end: 5500, suffix: "+", label: "Dealer Review", Icon: Star },
  { end: 300, suffix: "M", label: "Verified User", Icon: UserRoundCheck },
  { end: 100, suffix: "M", label: "Visitor Per Day", Icon: UserRound },
];

// counts from 0 up to `end` once `active` is true, then stops
function useCountUp(end, active, duration = 2000) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return;

    // skip the animation for people who prefer reduced motion
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCount(end);
      return;
    }

    let frame;
    const startTime = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      setCount(Math.round(eased * end));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [end, active, duration]);

  return count;
}

function StatCard({ end, suffix, label, Icon, active }) {
  const count = useCountUp(end, active);

  return (
    <div className="flex flex-col items-center rounded-2xl bg-neutral-100 px-8 pb-10 pt-12 text-center">
      <Icon size={64} strokeWidth={1.25} className="text-orange-600" aria-hidden="true" />
      <p className="mt-6 font-heading text-6xl font-medium leading-none text-slate-900 tabular-nums" aria-label={`${end}${suffix}`}>
        {count}
        {suffix}
      </p>
      <p className="mt-5 text-lg text-slate-500">{label}</p>
    </div>
  );
}

export default function Stats() {
  const ref = useRef(null);
  const [active, setActive] = useState(false);

  // start counting when the section scrolls into view (only once)
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="stats" ref={ref} className="bg-white px-5 py-10 lg:px-6">
      <div className="container-xl grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <StatCard key={stat.label} {...stat} active={active} />
        ))}
      </div>
    </section>
  );
}