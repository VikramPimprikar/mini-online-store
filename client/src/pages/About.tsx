
import { Link } from "react-router-dom";

function About() {
  return (
    <main className="text-slate-900">
      <section className="bg-slate-900 px-5 py-16 text-white sm:px-8 md:px-16">
        <div className="mx-auto max-w-6xl">
        <p className="text-sm font-semibold tracking-widest text-lime-400">
          ABOUT NOVA FIT
        </p>

        <h1 className="mt-4 max-w-3xl text-3xl font-bold tracking-tight md:text-5xl">
          Gear up. Move better. Go further.
        </h1>

        <p className="mt-5 max-w-2xl leading-7 text-slate-300">
          NOVA Fit brings sports equipment and fitness essentials
          together in one convenient place. Find equipment for your
          workouts, recovery, and favourite sports.
        </p>

        <Link
          to="/products"
          className="mt-7 inline-block rounded-lg bg-lime-400 px-5 py-3 font-semibold text-slate-900 hover:bg-lime-300"
        >
          Explore Products
        </Link>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-5 py-12 sm:px-8 md:grid-cols-2">
        <div>
          <h2 className="mb-4 text-2xl font-bold text-slate-900">Our Mission</h2>
          <p className="text-slate-600 leading-7">
            Our mission is to make sports and fitness products easier
            to discover. We aim to provide a simple shopping experience
            for people at every stage of their fitness journey.
          </p>
        </div>

        <div>
          <h2 className="mb-4 text-2xl font-bold text-slate-900">What We Offer</h2>
          <ul className="list-disc pl-5 space-y-3 text-slate-600">
            <li>Gym equipment for strength training</li>
            <li>Fitness accessories for everyday workouts</li>
            <li>Yoga and recovery products</li>
            <li>Sports gear for practice and recreation</li>
          </ul>
        </div>
      </section>

      <section className="bg-slate-100 px-5 py-12 text-center sm:px-8">
        <h2 className="text-2xl font-bold text-slate-900">Ready to get moving?</h2>
        <p className="mt-3 text-slate-600">
          Find equipment that fits your fitness goals.
        </p>

        <Link
          to="/products"
          className="mt-5 inline-block rounded-lg bg-slate-900 px-5 py-3 text-white hover:bg-slate-700"
        >
          Shop Now
        </Link>
      </section>
    </main>
  );
}

export default About;
