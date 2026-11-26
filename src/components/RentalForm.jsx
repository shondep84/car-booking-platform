import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CalendarDays, MapPin, User, Phone, Mail, CheckCircle2 } from 'lucide-react'

const initial = {
  carId: '',
  pickupLocation: '',
  pickupDate: '',
  returnDate: '',
  name: '',
  email: '',
  phone: ''
}

export default function RentalForm({ selectedCar }) {
  const navigate = useNavigate()
  const [form, setForm] = useState({ ...initial, carId: selectedCar?.id ?? '' })
  const [status, setStatus] = useState('')

  const update = e => setForm({ ...form, [e.target.name]: e.target.value })

  async function submit(e) {
  e.preventDefault()
  setStatus('loading')

  try {
    const response = await fetch('https://formspree.io/f/xaeovkzd', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
      },
      body: JSON.stringify({
        ...form,
        car: selectedCar?.name
      })
    })

    const data = await response.json().catch(() => ({}))

    if (!response.ok) {
      console.error('Formspree error:', response.status, data)
      throw new Error('Booking failed')
    }

    setStatus('success')
    setForm({ ...initial, carId: selectedCar?.id ?? '' })
  } catch (err) {
    console.error(err)
    setStatus('error')
  }
}

  if (status === 'success') {
    return (
      <div className="rounded-3xl border border-orange-200 bg-orange-50 p-8 text-center">
        <CheckCircle2 className="mx-auto text-orange-600" size={48} />
        <h3 className="mt-4 text-2xl font-black text-orange-950">Booking request received</h3>
        <p className="mt-2 text-orange-800">Our team will contact you shortly to confirm the rental.</p>
        <button onClick={() => navigate('/cars')} className="mt-6 rounded-xl bg-orange-700 px-5 py-3 font-bold text-white cursor-pointer hover:bg-orange-600">Make another booking</button>
      </div>
    )
  }

  return (
    <form onSubmit={submit} className="space-y-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-xl">
      <div>
        <h2 className="text-2xl font-black text-slate-950">Book your ride</h2>
        <p className="mt-1 text-sm text-slate-500">Fill in your details and rental dates.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field icon={<MapPin size={17} />} label="Pickup location">
          <input required name="pickupLocation" value={form.pickupLocation} onChange={update} placeholder="e.g. Ikeja, Lagos" />
        </Field>
        <Field icon={<CalendarDays size={17} />} label="Pickup date">
          <input required type="date" name="pickupDate" value={form.pickupDate} onChange={update} />
        </Field>
        <Field icon={<CalendarDays size={17} />} label="Return date">
          <input required type="date" name="returnDate" value={form.returnDate} onChange={update} />
        </Field>
        <Field icon={<User size={17} />} label="Full name">
          <input required name="name" value={form.name} onChange={update} placeholder="Your name" />
        </Field>
        <Field icon={<Mail size={17} />} label="Email">
          <input required type="email" name="email" value={form.email} onChange={update} placeholder="you@example.com" />
        </Field>
        <Field icon={<Phone size={17} />} label="Phone number">
          <input required name="phone" value={form.phone} onChange={update} placeholder="+234..." />
        </Field>
      </div>

      {status === 'error' && <p className="rounded-xl bg-red-50 p-3 text-sm font-semibold text-red-700">Could not submit your booking. Please try again or contact us on WhatsApp.</p>}

      <button disabled={status === 'loading'} className="w-full rounded-xl bg-orange-600 px-5 py-4 font-extrabold text-white cursor-pointer hover:bg-orange-500 disabled:opacity-60">
        {status === 'loading' ? 'Submitting...' : 'Submit booking request'}
      </button>
    </form>
  )
}

function Field({ icon, label, children }) {
  return (
    <label className="block">
      <span className="mb-2 flex items-center gap-2 text-sm font-bold text-slate-700">{icon}{label}</span>
      <div className="[&_input]:w-full [&_input]:rounded-xl [&_input]:border [&_input]:border-slate-200 [&_input]:bg-slate-50 [&_input]:px-4 [&_input]:py-3 [&_input]:outline-none 
        [&_input]:transition [&_input]:focus:border-orange-500 [&_input]:focus:bg-white">
          {children}
      </div>
    </label>
  )
}