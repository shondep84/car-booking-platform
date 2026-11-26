import { Link } from 'react-router-dom'
import { Users, Gauge, Fuel, MapPin, Star, ArrowRight, Milestone } from 'lucide-react'

export default function CarCard({ car }) {
  return (
    <article className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      <div className="relative overflow-hidden">
        <img src={car.image} alt={car.name} className="h-56 w-full object-cover transition duration-500 group-hover:scale-105" />
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-xs font-bold text-slate-800 backdrop-blur">
          {car.type}
        </span>
        <span className="absolute right-4 top-4 flex items-center gap-1 rounded-full bg-slate-950/90 px-3 py-1.5 text-xs font-bold text-white">
          <Star size={13} fill="currentColor" className='text-amber-300' /> {car.rating}
        </span>
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-lg font-extrabold text-slate-950">{car.name}</h3>
            <p className="mt-1 flex items-center gap-1 text-sm text-slate-500"><MapPin size={14} /> {car.location}</p>
          </div>

          <div className="text-right">
            <p className="text-lg font-black text-slate-950">₦{car.price.toLocaleString()}</p>
            <p className="text-xs text-slate-400">per day</p>
          </div>
        </div>

        <div className="my-5 grid grid-cols-3 gap-2 border-y border-slate-100 py-4 text-center text-xs text-slate-500">
          <div><Users className="mx-auto mb-1" size={17} /><span>{car.seats} seats</span></div>
          <div><Gauge className="mx-auto mb-1" size={17} /><span>{car.transmission}</span></div>
          <div><Fuel className="mx-auto mb-1" size={17} /><span>{car.fuel}</span></div>
        </div>

        <Link to={`/cars/${car.id}`} className="flex items-center justify-between rounded-xl bg-orange-600 px-4 py-3 text-sm font-bold text-white hover:bg-orange-500">
          View details <ArrowRight size={17} />
        </Link>
      </div>
    </article>
  )
}