import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Check, Fuel, Gauge, MapPin, Users } from "lucide-react";
import { cars } from "../data/cars";

export default function CarDetails() {
  const { id } = useParams();
  const car = cars.find((c) => c.id === Number(id));

  if (!car)
    return (
      <div className="container-xl py-20 text-center px-5 md:px-6">
        <h1 className="text-3xl font-black">Car not found</h1>
        <Link className="mt-5 inline-block text-orange-600" to="/cars"> Back to cars </Link>
      </div>
    );

  return (
    <section className="container-xl py-10 px-5 md:px-6">
      <Link to="/cars" className="inline-flex items-center gap-2 font-semibold text-slate-600 hover:text-orange-600 transition"> <ArrowLeft size={17} /> Back to cars </Link>
      <div className="mt-7 grid gap-10 lg:grid-cols-2">
        <div className="overflow-hidden rounded-3xl bg-slate-100">
          <img src={car.image} alt={car.name} className="h-full min-h-[420px] w-full object-cover"/>
        </div>

        <div className="flex flex-col justify-center">
          <p className="font-bold text-orange-600">{car.type}</p>
          <h1 className="mt-2 text-4xl font-black">{car.name}</h1>
          <p className="mt-4 leading-7 text-slate-500">{car.description}</p>

          <div className="mt-7 grid grid-cols-2 gap-3">
            <Spec icon={<Users />} label="Seats" value={car.seats} />
            <Spec icon={<Gauge />} label="Transmission" value={car.transmission}/>
            <Spec icon={<Fuel />} label="Fuel" value={car.fuel} />
            <Spec icon={<MapPin />} label="Location" value={car.location} />
          </div>

          <div className="mt-8 flex items-end justify-between border-t border-slate-200 pt-7">
            <div>
              <span className="text-3xl font-black">₦{car.price.toLocaleString()}</span>
              <span className="text-slate-500"> / day</span>
            </div>
            <Link to={`/cars/booking/${car.id}`} className="rounded-xl bg-orange-600 px-6 py-4 font-bold text-white hover:bg-orange-500">Book this car</Link>
          </div>

          <div className="mt-6 flex flex-wrap gap-4 text-sm font-semibold text-slate-500">
            <span className="flex items-center gap-2"><Check size={17} className="text-emerald-500" /> Verified vehicle</span>
            <span className="flex items-center gap-2"><Check size={17} className="text-emerald-500" /> Flexible rental</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Spec({ icon, label, value }) {
  return (
    <div className="rounded-2xl bg-slate-50 p-4">
      <div className="text-orange-600">{icon}</div>
      <p className="mt-2 text-xs font-bold uppercase text-slate-400">{label}</p>
      <p className="mt-1 font-extrabold">{value}</p>
    </div>
  );
}