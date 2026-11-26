import { useMemo, useState } from 'react'
import { Search, SlidersHorizontal } from 'lucide-react'
import CarCard from '../components/CarCard'
import { cars } from '../data/cars'

export default function Cars() {
  const [search, setSearch] = useState('')
  const [type, setType] = useState('All')

  const filtered = useMemo(() => cars.filter(car =>
    (type === 'All' || car.type.includes(type)) && `${car.name} ${car.brand} ${car.location}`.toLowerCase().includes(search.toLowerCase())), [search, type])

  return (
    <section className="container-xl py-12 px-6 md:px-6">
      <div className="max-w-2xl">
        <p className="font-bold text-orange-600">OUR FLEET</p>
        <h1 className="mt-2 text-4xl font-black tracking-tight">Find your perfect car</h1>
        <p className="mt-4 leading-7 text-slate-500">Browse our available vehicles and select the one that fits your journey.</p>
      </div>

      <div className="mt-8 grid gap-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm md:grid-cols-[1fr_auto]">
        <div className="flex items-center gap-3 rounded-xl bg-slate-50 px-4">
          <Search size={18} className="text-slate-400" />
          <input value={search} onChange={e => setSearch(e.target.value)} className="w-full bg-transparent py-3 outline-none" placeholder="Search cars, brands or locations..." />
        </div>
        <div className="flex items-center gap-2">
          <SlidersHorizontal size={18} className="text-slate-400" />
          <select value={type} onChange={e => setType(e.target.value)} className="rounded-xl bg-slate-50 px-4 py-3 font-semibold outline-none">
            <option>All</option>
            <option>Sedan</option>
            <option>SUV</option>
            <option>Luxury</option>
          </select>
        </div>
      </div>

      <p className="mt-8 text-sm font-semibold text-slate-500">{filtered.length} vehicle{filtered.length !== 1 ? 's' : ''} found</p>
      <div className="mt-4 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map(car => <CarCard key={car.id} car={car} />)}
      </div>
      {!filtered.length && <div className="py-20 text-center text-slate-500">No vehicles match your search.</div>}
    </section>
  )
}