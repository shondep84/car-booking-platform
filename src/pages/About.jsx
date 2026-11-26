import Stats from "../components/Stats";
import Brand from "../components/Brand";

export default function About() {
  return (
    <>
      <section className="container-xl py-20 px-5 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-bold text-orange-600">ABOUT DRIVELUX</p>
          <h1 className="mt-3 text-4xl font-black">
            {" "} Mobility without the stress. {" "}
          </h1>
          <p className="mt-6 text-lg leading-8 text-slate-500">
            {" "} DriveLux is a car rental platform concept focused on making vehicle discovery, booking and customer communication simple.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {" "}
          {["Simple booking", "Reliable fleet", "Human support"].map((x) => (
            <div className="rounded-3xl border border-slate-200 bg-white hover:shadow-xl hover:-translate-y-1 transition p-7" key={x} >
              <h2 className="text-xl font-black">{x}</h2>
              <p className="mt-3 leading-7 text-slate-500">
                {" "} Designed around a clear customer journey from browsing to booking.
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-10 px-5 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-bold text-orange-600">OUR MISSION</p>
          <h2 className="mt-3 text-4xl font-black text-black">
            {" "} To make car rental simple, fast and reliable. {" "}
          </h2>
          <p className="mt-6 text-lg leading-8 text-slate-500">
            {" "} We are committed to providing a seamless car rental experience for our customers. Our platform is designed to make it easy to find the perfect vehicle for your needs, whether you're looking for a compact car for city driving or a spacious SUV for a family road trip.
          </p>
        </div>
        <Stats />
      </section>

      <section id="brands" className="bg-white py-10 px-5 lg:px-6">
        <div className="container-xl">
          <p className="font-bold text-orange-600">OUR PARTNERS</p>
          <h2 className="mt-2 text-3xl font-black sm:text-4xl"> Trusted by leading brands </h2>
        </div>
        <Brand />
      </section>
    </>
  );
}