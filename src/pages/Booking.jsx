import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import RentalForm from '../components/RentalForm'
import { cars } from '../data/cars'

export default function Booking() {
  const { id } = useParams()
  const car = cars.find(c => c.id === Number(id))

  if (!car) return <div className="container-xl py-20 text-center">
    <h1 className="text-3xl font-black">Vehicle not found</h1>
    <Link to="/cars" className="mt-5 inline-block text-orange-300">Browse cars</Link></div>

  return (
    <section className="container-xl py-12 px-5 md:px-6">
      <div className="flex w-full gap-65 md:gap-240">
        <Link to={`/cars/${car.id}`} className="inline-flex pb-10 items-center gap-2 font-semibold text-slate-600 transition hover:text-orange-600"> 
          <ArrowLeft size={17} /> Back to car details
        </Link>
      </div>

      <div className="grid gap-8 lg:grid-cols-[.8fr_1.2fr]">
        <div className="rounded-3xl bg-slate-950 p-7 text-white">
          <img src={car.image} alt={car.name} className="h-56 w-full rounded-2xl object-cover" />
          <p className="mt-7 text-sm font-bold text-orange-300">{car.type}</p>
          <h1 className="mt-2 text-3xl font-black">{car.name}</h1>
          <p className="mt-3 text-slate-400">{car.description}</p>

          <div className="mt-8 border-t border-white/10 pt-6">
            <span className="text-3xl font-black">₦{car.price.toLocaleString()}</span>
            <span className="text-slate-400"> / day</span>
          </div>
        </div>
        <RentalForm selectedCar={car} />
      </div>
    </section>
  )
}