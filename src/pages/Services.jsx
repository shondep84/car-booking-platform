import { Link } from "react-router-dom";
import { FaCar, FaPlane, FaBriefcase, FaChampagneGlasses, FaArrowRight, FaCheck, FaCreditCard, FaShieldHalved} from "react-icons/fa6";

export default function Services() {
  const services = [
  {
    icon: FaCar,
    title: "Luxury Car Rental",
    description:
      "Experience comfort and style with our selection of premium vehicles for your journeys.",
  },
  {
    icon: FaPlane,
    title: "Airport Transfers",
    description:
      "Enjoy convenient transportation to and from the airport with a vehicle that suits your needs.",
  },
  {
    icon: FaBriefcase,
    title: "Corporate Rentals",
    description:
      "Find reliable transportation for business meetings, corporate events, and professional trips.",
  },
  {
    icon: FaChampagneGlasses,
    title: "Event Car Hire",
    description:
      "Make special occasions memorable with a car that matches your event and personal style.",
  },
];

  const faqs = [
    {
      question: "How can I rent a car?",
      answer:
        "Browse our available cars, select your preferred vehicle, and follow the booking instructions.",
    },
    {
      question: "Can I choose my preferred car?",
      answer:
        "Yes. You can explore the available vehicles and select one that suits your needs.",
    },
    {
      question: "Can I rent a car for a special event?",
      answer:
        "Yes. You can explore our available vehicles for events, celebrations, and other occasions.",
    },
  ];

  return (
    <main className="min-h-screen bg-white text-gray-900">
      {/* Services */}
      <section className="px-5 md:px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="font-bold uppercase tracking-widest text-orange-600"> What We Offer </p>
            <h2 className="mt-3 text-3xl font-extrabold md:text-4xl"> Explore Our Services </h2>
            <p className="mx-auto mt-4 max-w-2xl text-gray-500">
              Find the right vehicle and rental option for your next trip, business meeting, or special occasion.
            </p>
          </div>

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <article key={service.title}
                className="rounded-2xl border border-gray-200 p-7 transition hover:-translate-y-1 hover:shadow-xl">
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
                  <service.icon className="h-7 w-7" />
                </div>
                <h3 className="text-xl font-bold">{service.title}</h3>
                <p className="mt-3 leading-7 text-gray-500">
                  {service.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Special Offer */}
      <section className="px-6 pb-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 rounded-3xl bg-gray-950 p-8 text-white md:flex-row md:items-center md:p-14">
          <div>
            <p className="font-semibold uppercase tracking-widest text-orange-400"> Your Next Journey Starts Here</p>
            <h2 className="mt-4 max-w-2xl text-3xl font-extrabold md:text-4xl"> Find the Perfect Car for Every Occasion</h2>
            <p className="mt-4 max-w-xl leading-7 text-gray-400">Explore our collection and discover a vehicle that fits your travel plans.</p>
          </div>

          <Link to="/cars" 
          className="inline-flex items-center gap-3 rounded-full bg-orange-600 px-8 py-4 font-bold text-white transition hover:bg-orange-500">
            Browse Cars <FaArrowRight />
          </Link>
        </div>
      </section>

      {/* FAQs */}
      <section className="bg-gray-50 px-6 py-20">
        <div className="mx-auto max-w-4xl">
          <div className="mb-10 text-center">
            <p className="font-bold uppercase tracking-widest text-orange-600"> Need Help?</p>
            <h2 className="mt-3 text-3xl font-extrabold md:text-4xl">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq) => (
              <details key={faq.question} className="group rounded-xl border border-gray-200 bg-white p-6">
                <summary className="cursor-pointer list-none font-bold">
                  <span className="flex items-center justify-between gap-4">
                    {faq.question}
                    <span className="text-xl text-orange-600 group-open:rotate-45"> + </span>
                  </span>
                </summary>

                <p className="mt-4 leading-7 text-gray-500">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="px-6 py-16 text-center">
        <h2 className="text-3xl font-extrabold"> Ready to Hit the Road?</h2>
        <p className="mt-4 text-gray-500"> Your next ride is just a few clicks away.</p>

        <Link to="/cars"
          className="mt-7 inline-block rounded-full bg-orange-600 px-8 py-4 font-bold text-white transition hover:bg-orange-500">
          Rent a Car Today
        </Link>
      </section>
    </main>
  );
}