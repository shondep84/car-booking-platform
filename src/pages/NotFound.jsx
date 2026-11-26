import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="container-xl py-24 text-center">
      <p className="text-7xl font-black">404</p>
      <h1 className="mt-4 text-3xl font-black">Page not found</h1>
      <Link to="/" className="mt-6 inline-block rounded-xl bg-slate-950 px-6 py-3 font-bold text-white"> Go home</Link>
    </section>
  );
}
