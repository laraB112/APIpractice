import Link from "next/link";
import About from "./Components/About";

const HomePage = () => {
  return (
    <>
      <section className="bg-gradient-to-b from-teal-50 to-white px-6 py-24">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Welcome to Sarah Dental Clinic
          </h1>
          <p className="mt-6 text-lg text-slate-600">
            Gentle, modern dental care for the whole family.
          </p>
          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/services"
              className="rounded-full bg-teal-600 px-6 py-3 font-medium text-white hover:bg-teal-700"
            >
              View our services
            </Link>
            <Link
              href="/about"
              className="rounded-full border border-teal-600 px-6 py-3 font-medium text-teal-700 hover:bg-teal-50"
            >
              About us
            </Link>
          </div>
        </div>
      </section>
      <About />
    </>
  )
}

export default HomePage
