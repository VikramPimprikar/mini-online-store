import { useState } from "react";
import type { FormEvent } from "react";

function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    event.currentTarget.reset();
  }

  return (
    <main className="mx-auto max-w-6xl px-5 py-12 text-slate-900 sm:px-8">
      <section className="mb-10 text-center">
        <p className="text-sm font-semibold tracking-widest text-lime-700">
          CUSTOMER SUPPORT
        </p>

        <h1 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
          Contact Us
        </h1>

        <p className="text-slate-600 mt-3">
          Have a question? Send us a message using the form below.
        </p>
      </section>

      <section className="grid grid-cols-1 gap-10 md:grid-cols-2">
        <div>
          <h2 className="text-2xl font-bold mb-4">Get in Touch</h2>

          <p className="text-slate-600 leading-7">
            Contact us with questions about products, orders,
            or general enquiries.
          </p>

          <h3 className="font-bold mt-6">Our Store</h3>
          <p className="text-slate-600 mt-2">
            NOVA Fit — Sports &amp; Fitness Store
          </p>

          <h3 className="font-bold mt-6">Customer Support</h3>
          <p className="text-slate-600 mt-2">
            Please use the contact form to send an enquiry.
          </p>

          <p className="text-sm text-slate-500 mt-6">
            Official email and phone details can be added when available.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-6"
        >
          <label htmlFor="contact-name" className="font-semibold">
            Full Name
          </label>
          <input
            id="contact-name"
            name="name"
            required
            className="rounded-lg border border-slate-300 p-3 outline-none focus:border-lime-600 focus:ring-2 focus:ring-lime-100"
          />

          <label htmlFor="contact-email" className="font-semibold">
            Email Address
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            className="rounded-lg border border-slate-300 p-3 outline-none focus:border-lime-600 focus:ring-2 focus:ring-lime-100"
          />

          <label htmlFor="contact-subject" className="font-semibold">
            Subject
          </label>
          <input
            id="contact-subject"
            name="subject"
            required
            className="rounded-lg border border-slate-300 p-3 outline-none focus:border-lime-600 focus:ring-2 focus:ring-lime-100"
          />

          <label htmlFor="contact-message" className="font-semibold">
            Message
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            required
            className="rounded-lg border border-slate-300 p-3 outline-none focus:border-lime-600 focus:ring-2 focus:ring-lime-100"
          />

          <button
            type="submit"
            className="rounded-lg bg-slate-900 p-3 font-semibold text-white hover:bg-slate-700"
          >
            Send Message
          </button>

          {submitted && (
            <p className="text-green-700 mt-2" role="status">
              Thank you for contacting us! Your message has been submitted successfully.
            </p>
          )}
        </form>
      </section>
    </main>
  );
}

export default Contact;
