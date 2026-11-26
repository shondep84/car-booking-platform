import { useState } from "react";
import { Link } from "react-router-dom";

import {
  FaEnvelope,
  FaPhone,
  FaLocationDot,
  FaClock,
  FaArrowRight,
  FaWhatsapp,
  FaPaperPlane,
  FaHeadset,
} from "react-icons/fa6";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const contactDetails = [
    {
      icon: FaEnvelope,
      title: "Email Us",
      value: "hello@drivelux.com",
      description: "Send us an email anytime.",
    },
    {
      icon: FaPhone,
      title: "Call Us",
      value: "+234 913 156 4383",
      description: "Speak with our support team.",
    },
    {
      icon: FaLocationDot,
      title: "Our Location",
      value: "Osogbo, Nigeria",
      description: "Serving customers across Nigeria.",
    },
    {
      icon: FaClock,
      title: "Working Hours",
      value: "Monday - Saturday",
      description: "9:00 AM - 6:00 PM",
    },
  ];

  const faqs = [
    {
      question: "How can I book a vehicle?",
      answer: "Visit our Cars or Shop page, choose a vehicle, and follow the booking instructions.",
    },
    {
      question: "Can I modify my booking?",
      answer: "Contact our support team with your booking details to discuss available changes.",
    },
    {
      question: "How can I get help with a rental?",
      answer: "Send us a message using the contact form or reach out through our official contact channels.",
    },
  ];

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

const [submitting, setSubmitting] = useState(false);
const [error, setError] = useState("");

const handleSubmit = async (event) => {
  event.preventDefault();
  setSubmitting(true);
  setError("");

  try {
    const response = await fetch("https://formspree.io/f/xzeroqpk", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(formData),
    });

    if (response.ok) {
      setSubmitted(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
    } else {
      setError("Something went wrong. Please try again or contact us on WhatsApp.");
    }
  } catch {
    setError("Network error. Please check your connection and try again.");
  } finally {
    setSubmitting(false);
  }
};

  return (
    <main className="min-h-screen bg-white text-gray-900">
      {/* CONTACT INFORMATION */}
      <section className="px-6 py-16 md:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="font-bold uppercase tracking-widest text-orange-600"> Get in Touch</p>
            <h2 className="mt-3 text-3xl font-extrabold md:text-4xl">We'd Love to Hear From You</h2>
            <p className="mx-auto mt-4 max-w-2xl leading-7 text-gray-500"> 
              Choose your preferred way to reach us. Our team is ready to assist
              with your questions and rental enquiries.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {contactDetails.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="rounded-2xl border border-gray-200 bg-white p-7 transition hover:-translate-y-1 hover:shadow-lg">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-lg font-bold">{item.title}</h3>
                  <p className="mt-2 break-words font-semibold text-orange-600">{item.value}</p>
                  <p className="mt-2 text-sm leading-6 text-gray-500">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CONTACT FORM */}
      <section id="contact-form" className="bg-gray-50 px-6 py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:gap-16">
          {/* LEFT SIDE */}
          <div>
            <p className="font-bold uppercase tracking-widest text-orange-600"> Contact Our Team </p>
            <h2 className="mt-3 text-3xl font-extrabold md:text-5xl">
              Have a Question?
              <span className="mt-2 block text-orange-600">
                Send Us a Message.
              </span>
            </h2>
            <p className="mt-6 max-w-xl leading-8 text-gray-500">
              Whether you're planning a business trip, looking for a luxury vehicle, or need assistance with a booking, send us your enquiry
              and we'll help you with the next steps.
            </p>

            <div className="mt-10 rounded-2xl bg-gray-950 p-8 text-white">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-orange-600">
                <FaWhatsapp className="text-2xl" />
              </div>

              <h3 className="mt-5 text-2xl font-bold"> Prefer WhatsApp?</h3>
              <p className="mt-3 leading-7 text-gray-400"> Contact us directly on WhatsApp for enquiries about our vehicles and rental services.</p>
              <a href="https://wa.me/2349131564383" target="_blank" rel="noreferrer"
                className="mt-6 inline-flex items-center gap-3 rounded-full bg-orange-600 px-6 py-3 font-bold transition hover:bg-orange-500">
                Chat on WhatsApp
                <FaArrowRight />
              </a>
            </div>
          </div>

          {/* RIGHT SIDE: FORM */}
          <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm sm:p-10">
            <h3 className="text-2xl font-extrabold"> Send an Enquiry </h3>
            <p className="mt-2 text-sm leading-6 text-gray-500">
              {" "}
              Fill in the form below to prepare your message.
            </p>
            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <div>
                <label htmlFor="name" className="mb-2 block text-sm font-semibold">
                  Full Name
                </label>

                <input id="name" name="name" type="text" autoComplete="name" required value={formData.name} onChange={handleChange}
                  placeholder="Enter your full name" className="w-full rounded-xl border border-gray-200 px-4 py-3.5 outline-none transition placeholder:text-gray-400 focus:border-orange-500 focus:ring-2 focus:ring-orange-100"/>
              </div>

              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-semibold">
                  Email Address
                </label>

                <input id="email" name="email" type="email" autoComplete="email" required value={formData.email} onChange={handleChange}
                  placeholder="you@example.com" className="w-full rounded-xl border border-gray-200 px-4 py-3.5 outline-none transition placeholder:text-gray-400 focus:border-orange-500 focus:ring-2 focus:ring-orange-100"/>
              </div>

              <div>
                <label htmlFor="subject" className="mb-2 block text-sm font-semibold">
                  Subject
                </label>

                <select id="subject" name="subject" required value={formData.subject} onChange={handleChange}
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3.5 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100">
                  <option value="" disabled> Select an enquiry type</option>
                  <option value="Car Rental">Car Rental</option>
                  <option value="Booking Assistance">Booking Assistance</option>
                  <option value="Pricing">Pricing</option>
                  <option value="Corporate Rental">Corporate Rental</option>
                  <option value="Other Enquiry">Other Enquiry</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="mb-2 block text-sm font-semibold"> Your Message</label>
                <textarea id="message" name="message" required rows="5" value={formData.message} onChange={handleChange}
                  placeholder="How can we help you?" className="w-full resize-y rounded-xl border border-gray-200 px-4 py-3.5 outline-none transition placeholder:text-gray-400 focus:border-orange-500 focus:ring-2 focus:ring-orange-100"/>
              </div>

              <button type="submit" className="flex w-full items-center justify-center gap-3 rounded-xl bg-orange-600 px-6 py-4 font-bold text-white transition hover:bg-orange-500">
                Prepare Message
                <FaPaperPlane />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-4xl">
          <div className="mb-10 text-center">
            <p className="font-bold uppercase tracking-widest text-orange-600">
              Need More Information?
            </p>

            <h2 className="mt-3 text-3xl font-extrabold md:text-4xl">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq) => (
              <details key={faq.question} className="group rounded-xl border border-gray-200 p-6">
                <summary className="cursor-pointer list-none font-bold">
                  <span className="flex items-center justify-between gap-4">
                    {faq.question}
                    <span className="text-xl text-orange-600 transition group-open:rotate-45"> + </span>
                  </span>
                </summary>

                <p className="mt-4 leading-7 text-gray-500">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className=" px-6 py-16 text-center text-black">
        <h2 className="text-3xl font-extrabold md:text-4xl"> Let's Get You on the Road</h2>
        <p className="mx-auto mt-4 max-w-xl leading-7  text-gray-500">
          Explore our collection and find the right vehicle for your next journey.
        </p>

        <Link to="/cars"
          className="mt-7 inline-flex items-center gap-3 rounded-full bg-orange-600 px-8 py-4 font-bold text-white transition hover:bg-orange-500">
          Explore Our Cars
          <FaArrowRight />
        </Link>
      </section>
    </main>
  );
}