import { Link } from "react-router-dom";
import { MoveRight, ShieldCheck, Clock3, WalletCards, Search, ArrowRight } from "lucide-react";
import { BadgeDollarSign, MonitorSmartphone, MapPin, Headset, } from "lucide-react";
import { Quote, Star, StarHalf } from "lucide-react";
import { cars } from "../data/cars";
import CarCard from "../components/CarCard";
import Brand from "../components/Brand";

const features = [
  {
    title: "Competitive pricing",
    text: "Daily, weekly, and long-term rentals available",
    Icon: BadgeDollarSign
  },
  {
    title: "Easy Online Booking",
    text: "Simple online booking process with quick pickup and drop-off at multiple locations.",
    Icon: MonitorSmartphone
  },
  {
    title: "Convenient Locations",
    text: "With multiple locations across dropping off your rental car.",
    Icon: MapPin
  },
  {
    title: "Top-Notch Customer Service",
    text: "Our professional and friendly staff is dedicated to making your rental experience exceptional.",
    Icon: Headset
  },
];

const testimonial = {
  name: "Shonde Peter",
  role: "Founder of TechFem",
  image: "/cars/customer.png", // put your photo in /public or change this path
  quote: "I had an amazing experience with DriveLux. The booking process was so simple, and the car was in excellent condition. The staff was friendly and helpful, making for it buy everything I needed. I will definitely use their again!"
};

export default function Home() {
  return (
    <section>
      <section className="w-full relative bg-slate-950 text-white">
        <div className="absolute inset-0 opacity-30">
          <img src="./cars/main-background.jpg" alt="Luxury car" className="h-full w-full object-cover" />
        </div>

        <div className="container-xl relative grid min-h-[650px] items-center py-20 px-5 lg:grid-cols-2 lg:gap-20 lg:px-6">
          <div className="max-w-2xl">
            <span className="rounded-full bg-white/10 px-4 py-2 text-sm font-bold text-orange-200">Premium mobility, made simple</span>
            <h1 className="mt-7 text-5xl font-black leading-[1.05] tracking-tight sm:text-6xl">
              Rent the car.<br />
              <span className="text-orange-400">Own the journey.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
              Choose from reliable vehicles, transparent daily rates and a seamless booking experience designed around you.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/cars" className="flex items-center gap-2 rounded-xl bg-orange-600 px-6 py-4 font-bold hover:bg-orange-500">
                Browse cars <ArrowRight size={18} />
              </Link>
              <a href="#how-it-works" className="rounded-xl border border-white/20 px-6 py-4 font-bold hover:bg-white/10">How it works</a>
            </div>
          </div>

          {/* <div className="mt-12 hidden lg:block">
            <div className="ml-auto max-w-sm rounded-3xl border border-white/15 bg-white/10 p-6 backdrop-blur-xl">
              <Search className="text-orange-300" />
              <h3 className="mt-5 text-xl font-black">Find your next ride</h3>
              <p className="mt-2 text-sm leading-6 text-slate-300"> Browse by vehicle type, location, price and availability.</p>
              <Link to="/cars" className="mt-6 block rounded-xl bg-white px-5 py-3 text-center font-bold text-slate-950">
                Search available cars
              </Link>
            </div>
          </div> */}
        </div>
      </section>

      <section className="container-xl -mt-15 relative z-10 px-5 lg:px-6">
        <div className="grid overflow-hidden rounded-3xl bg-white p-6 shadow-xl md:grid-cols-3">
          <Feature icon={<ShieldCheck className="mt-3" />} title="Verified vehicles" text="Quality-checked cars for every trip."/>
          <Feature icon={<Clock3 className="mt-3" />} title="Flexible rentals" text="Short trips or longer stays." />
          <Feature icon={<WalletCards className="mt-3" />} title="Clear pricing" text="Know what you're paying before booking."/>
        </div>
      </section>

      <section className="container-xl py-20 px-5 bg-slate-50 lg:px-6">
        <div className="flex items-end justify-between gap-5">
          <div>
            <p className="font-bold text-orange-600">OUR FLEET</p>
            <h2 className="mt-2 text-3xl font-black sm:text-4xl">Popular cars</h2>
          </div>
          <Link to="/cars" className="font-bold text-slate-700 hover:text-orange-600 inline-flex flex-row gap-1.5 items-center">View all cars</Link>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {cars.slice(0, 3).map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>
      </section>

      <section id="how-it-works" className="bg-white py-10 px-5 lg:px-6">
        <div className="container-xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-bold text-orange-600">HOW IT WORKS</p>
            <h2 className="mt-2 text-3xl font-black">Three simple steps</h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {["Choose a car", "Send your booking", "Pick up and drive"].map(
              (item, i) => (
                <div key={item} className="rounded-3xl border border-slate-200 p-7 hover:shadow-xl hover:-translate-y-1 transition">
                  <div className="grid size-12 place-items-center rounded-2xl bg-orange-50 font-black text-orange-600">
                    0{i + 1}
                  </div>
                  <h3 className="mt-5 text-xl font-black">{item}</h3>
                  <p className="mt-2 leading-7 text-slate-500">
                    {
                      [
                        "Compare vehicles and find one that fits your trip.",
                        "Choose your dates and send your contact details.",
                        "We confirm the booking and arrange your pickup.",
                      ][i]
                    }
                  </p>
                </div>
              ),
            )}
          </div>
        </div>
      </section>

      <section id="why-choose-us" className="bg-white py-10 px-5 lg:px-6">
        <div className="container-xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-bold text-orange-600">WHY CHOOSE US</p>
            <h2 className="mt-2 text-3xl font-black">Why Choose Us</h2>
          </div>

          <div className="mt-12 grid gap-15 pb-12 md:gap-6 md:grid-cols-4">
            {features.map(({ title, text, Icon }) => (
              <div key={title} className="relative md:h-80 h-110 rounded-xl bg-neutral-100 px-7 pt-10 text-center hover:-translate-y-5 transition">
                <h3 className="font-heading lg:text-[1.7rem] text-4xl font-medium leading-tight text-slate-900">{title}</h3>
                <p className="mt-5 lg:text-lg text-2xl leading-8 text-slate-500">{text}</p>

                {/* notch: white circle + two curved fillets where it meets the card edge */}
                <div className="absolute -bottom-[50px] left-1/2 h-[120px] w-[120px] -translate-x-1/2 rounded-full bg-white" />
                <span className="absolute bottom-0 h-4 w-4" style={{ left: "calc(50% - 59px)", transform: "translateX(-100%)", 
                  background: "radial-gradient(circle at top left, transparent 16px, #fff 16px)" }} />
                <span className="absolute bottom-0 h-4 w-4" style={{ left: "calc(50% + 59px)", 
                  background: "radial-gradient(circle at top right, transparent 16px, #fff 16px)" }} />

                {/* orange icon badge */}
                <div className="absolute -bottom-[35px] left-1/2 flex h-[90px] w-[90px] -translate-x-1/2 items-center justify-center rounded-full bg-orange-600 text-white">
                  <Icon size={40} strokeWidth={1.25} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="testimonials" className="bg-neutral-100 py-12 px-5 lg:px-6">
        <div className="container-xl grid items-center gap-10 lg:grid-cols-2">
          {/* left: heading + quote */}
          <div>
            <p className="font-bold text-orange-600 py-5">TESTIMONIALS</p>
            <h2 className="font-heading text-4xl font-medium leading-tight text-slate-900 lg:text-5xl">What Our Customers <br/> Are Saying</h2>

            <div className="mt-12 flex md:gap-6 text-justify">
              {" "}
              <Quote size={44} strokeWidth={1.25} className="mt-1 rotate-180 shrink-0 text-slate-800" aria-hidden="true"/>
              <div>
                <p className="max-w-xl text-lg leading-9 text-neutral-600 px-3.5">{testimonial.quote}</p>
                <div className="mt-8 flex items-center justify-between">
                  <div className="flex gap-3 text-orange-600" aria-label="Rated 4.5 out of 5">
                    {[0, 1, 2, 3].map((i) => (<Star key={i} size={32} fill="currentColor" strokeWidth={0}/>))}
                    <StarHalf size={32} fill="currentColor" strokeWidth={0} />
                  </div>
                  <Quote size={44} strokeWidth={1.25} className="shrink-0 text-slate-800" aria-hidden="true"/>
                </div>
              </div>
            </div>
          </div>

          {/* right: photo with name card cut into the bottom-left corner */}
          <div className="relative ml-auto w-full max-w-xl pb-0 lg:pl-0">
            <img src={testimonial.image} alt={testimonial.name} className="h-[24rem] w-full max-w-full rounded-3xl bg-neutral-200 object-cover object-top sm:h-[30rem] lg:h-[28rem]"/>

            {/* wrapper uses the section color to "cut" the photo */}
            <div className="absolute bottom-0 left-0 -ml-6 rounded-tr-3xl bg-neutral-100 lg:px-5 px-5 pr-3 pt-3 sm:-ml-16">
              <div className="rounded-3xl bg-white px-8 py-7 shadow-sm">
                <h3 className="font-heading text-3xl font-medium text-slate-900">{testimonial.name}</h3>
                <p className="mt-3 text-lg text-neutral-600">{testimonial.role}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="brands" className="bg-white py-10 px-5 lg:px-6">
        <div className="container-xl">
          <p className="font-bold text-orange-600">OUR PARTNERS</p>
          <h2 className="mt-2 text-3xl font-black sm:text-4xl">Trusted by leading brands</h2>
        </div>
        <Brand />
      </section>
    </section>
  );
}

function Feature({ icon, title, text }) {
  return (
    <div className="flex gap-4 border-b border-slate-100 p-4 last:border-0 md:border-b-0 md:border-r md:last:border-0">
      <span className="text-orange-600">{icon}</span>

      <div>
        <h3 className="font-extrabold">{title}</h3>
        <p className="mt-1 text-sm text-slate-500">{text}</p>
      </div>
    </div>
  );
}