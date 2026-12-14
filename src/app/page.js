
"use client";

import { useState } from "react";

const PHONE = "9692474064";
const WHATSAPP = "https://wa.me/919692474064";

const SOCIALS = [
  { name: "Facebook", url: "https://www.facebook.com/", icon: "facebook" },
  { name: "Instagram", url: "https://www.instagram.com/", icon: "instagram" },
  { name: "YouTube", url: "https://www.youtube.com/", icon: "youtube" },
  { name: "LinkedIn", url: "https://www.linkedin.com/", icon: "linkedin" },
];

const services = [
  {
    number: "01",
    title: "Rooftop Solar Systems",
    description:
      "Residential and commercial rooftop solar installations designed for efficient energy generation.",
    image:
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=900&q=85",
  },
  {
    number: "02",
    title: "Solar Agriculture Pumps",
    description:
      "Reliable solar-powered irrigation solutions to support modern and sustainable agriculture.",
    image:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=85",
  },
  {
    number: "03",
    title: "Solar Street Lighting",
    description:
      "Energy-efficient outdoor lighting solutions for farms, residential areas and commercial spaces.",
    image:
      "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=900&q=85",
  },
  {
    number: "04",
    title: "Solar Power Solutions",
    description:
      "Integrated solar panels, inverters and energy systems tailored to your requirements.",
    image:
      "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=900&q=85",
  },
];

const features = [
  "Residential and commercial solar solutions",
  "Agricultural solar energy systems",
  "Site assessment and system planning",
  "Installation and technical support",
  "Government scheme eligibility guidance",
  "Long-term energy efficiency",
];

function WhatsAppIcon({ size = 22 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M20.4 11.8a8.4 8.4 0 0 1-12.4 7.4L3 20.5l1.3-4.8a8.4 8.4 0 1 1 16.1-3.9Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="M8.5 7.8c.3-.6.6-.6 1-.6.2 0 .4 0 .6.5l.8 1.7c.1.3.1.5-.1.7l-.6.7c-.2.2-.2.4 0 .7.6 1 1.4 1.8 2.4 2.4.3.2.5.2.7-.1l.8-1c.2-.2.4-.3.7-.2l1.8.9c.3.2.4.3.4.5 0 .3-.1 1-.6 1.5-.5.5-1.2.7-1.8.7-1.1 0-2.7-.6-4.3-2-1.8-1.6-2.9-3.5-3-4.8-.1-.6.2-1.3.6-1.6Z"
        fill="currentColor"
      />
    </svg>
  );
}

function SocialIcon({ type }) {
  if (type === "facebook")
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
        <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.6V3.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1V10H7.6v3h2.7v8h3.2Z" />
      </svg>
    );

  if (type === "instagram")
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r=".8" fill="currentColor" />
      </svg>
    );

  if (type === "youtube")
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
        <path d="M23 7a3 3 0 0 0-2.1-2.1C19 4.4 12 4.4 12 4.4s-7 0-8.9.5A3 3 0 0 0 1 7C.5 9 .5 12 .5 12s0 3 .5 5a3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5A3 3 0 0 0 23 17c.5-2 .5-5 .5-5s0-3-.5-5ZM9.5 15.5v-7l6 3.5-6 3.5Z" />
      </svg>
    );

  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
      <path d="M20.4 20.4h-3.5v-5.5c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.6H9.5V9h3.4v1.6h.1c.5-.9 1.6-1.9 3.3-1.9 3.5 0 4.1 2.3 4.1 5.2v6.5ZM5.5 7.5a2 2 0 1 1 0-4 2 2 0 0 1 0 4ZM7.3 20.4H3.7V9h3.6v11.4ZM22.2 0H1.8C.8 0 0 .8 0 1.8v20.4c0 1 .8 1.8 1.8 1.8h20.4c1 0 1.8-.8 1.8-1.8V1.8c0-1-.8-1.8-1.8-1.8Z" />
    </svg>
  );
}

function SectionTitle({ eyebrow, title, description, light = false }) {
  return (
    <div className="mb-14 max-w-2xl">
      <p className="text-xs font-bold uppercase tracking-[0.25em] text-green-600">
        {eyebrow}
      </p>
      <h2
        className={`mt-5 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl ${
          light ? "text-white" : "text-slate-900"
        }`}
      >
        {title}
      </h2>
      <p
        className={`mt-5 max-w-xl text-base leading-8 ${
          light ? "text-slate-300" : "text-slate-500"
        }`}
      >
        {description}
      </p>
    </div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    ["Home", "#home"],
    ["About Us", "#about"],
    ["Solutions", "#services"],
    ["Why Solar", "#benefits"],
    ["Contact", "#contact"],
  ];

  return (
    <main className="overflow-hidden bg-white text-slate-900">

      {/* HEADER */}
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">

          <a href="#home" className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-800 text-2xl text-white">
              ☀
            </div>
            <div>
              <h1 className="text-xl font-black tracking-tight text-green-900">
                BIPASA
              </h1>
              <p className="text-[9px] font-semibold tracking-[0.16em] text-slate-500">
                SOLAR & AGRI SOLUTIONS
              </p>
            </div>
          </a>

          <nav className="hidden items-center gap-8 lg:flex">
            {links.map(([label, href]) => (
              <a
                key={label}
                href={href}
                className="text-sm font-semibold text-slate-600 transition hover:text-green-700"
              >
                {label}
              </a>
            ))}
          </nav>

          <a
            href={WHATSAPP}
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-2 rounded-lg bg-green-800 px-5 py-3 text-sm font-bold text-white transition hover:bg-green-900 sm:flex"
          >
            <WhatsAppIcon />
            Get Consultation
          </a>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-lg border border-slate-200 px-4 py-2 text-xl lg:hidden"
            aria-label="Toggle menu"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>

        {menuOpen && (
          <nav className="border-t border-slate-100 bg-white px-6 py-5 lg:hidden">
            {links.map(([label, href]) => (
              <a
                key={label}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="block border-b border-slate-100 py-4 text-sm font-semibold"
              >
                {label}
              </a>
            ))}
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noreferrer"
              className="mt-4 flex items-center justify-center gap-2 rounded-lg bg-green-800 p-4 font-bold text-white"
            >
              <WhatsAppIcon /> WhatsApp Us
            </a>
          </nav>
        )}
      </header>

      {/* HERO */}
      <section id="home" className="relative bg-[#f5f8f4]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 lg:grid-cols-2 lg:px-8 lg:py-28">

          <div className="animate-[fadeUp_.8s_ease-out]">
            <div className="inline-flex items-center gap-3 border-l-4 border-green-700 bg-white px-4 py-3 text-xs font-bold uppercase tracking-[0.15em] text-green-900 shadow-sm">
              Renewable Energy. Sustainable Future.
            </div>

            <h2 className="mt-8 text-5xl font-bold leading-[1.08] tracking-tight text-slate-950 sm:text-6xl lg:text-7xl">
              Powering
              <span className="block text-green-800">Progress.</span>
              <span className="block text-slate-400">Naturally.</span>
            </h2>

            <p className="mt-7 max-w-lg text-lg leading-8 text-slate-600">
              Reliable solar energy and agricultural solutions for
              homes, businesses and farmers. Move towards a cleaner,
              more energy-efficient future with BIPASA.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 rounded-lg bg-green-800 px-7 py-4 text-sm font-bold text-white shadow-lg transition hover:-translate-y-1 hover:bg-green-900"
              >
                <WhatsAppIcon />
                Request Consultation
              </a>

              <a
                href="#services"
                className="rounded-lg border border-slate-300 bg-white px-7 py-4 text-sm font-bold text-slate-800 transition hover:border-green-700 hover:text-green-800"
              >
                Explore Solutions →
              </a>
            </div>

            <div className="mt-14 grid grid-cols-3 border-t border-slate-200 pt-7">
              <div>
                <p className="text-lg font-bold text-green-800">Residential</p>
                <p className="mt-1 text-xs text-slate-500">Solar Systems</p>
              </div>
              <div className="border-l border-slate-200 pl-4">
                <p className="text-lg font-bold text-green-800">Commercial</p>
                <p className="mt-1 text-xs text-slate-500">Energy Solutions</p>
              </div>
              <div className="border-l border-slate-200 pl-4">
                <p className="text-lg font-bold text-green-800">Agriculture</p>
                <p className="mt-1 text-xs text-slate-500">Solar Technology</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1400&q=90"
              alt="Professional solar panel installation"
              className="h-[440px] w-full rounded-2xl object-cover shadow-2xl sm:h-[570px]"
            />

            <div className="absolute -bottom-6 left-5 right-5 border-l-4 border-yellow-400 bg-white p-6 shadow-xl sm:left-auto sm:right-8 sm:w-72">
              <p className="text-xs font-bold uppercase tracking-widest text-green-700">
                Sustainable Energy
              </p>
              <h3 className="mt-2 text-xl font-bold text-slate-900">
                A Brighter Future Starts Today.
              </h3>
            </div>
          </div>
        </div>
      </section>

      {/* COMPANY INTRO */}
      <section id="about" className="px-5 py-24 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">

          <div>
            <img
              src="https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=1200&q=85"
              alt="Solar power installation"
              className="h-[420px] w-full rounded-2xl object-cover"
            />
          </div>

          <div>
            <SectionTitle
              eyebrow="Who We Are"
              title="Building A Sustainable Energy Future"
              description="BIPASA Solar and Agri Solutions focuses on delivering practical renewable energy solutions for residential, commercial and agricultural applications."
            />

            <p className="leading-8 text-slate-600">
              We aim to help individuals, businesses and farmers
              explore efficient solar technologies through suitable
              system planning, installation support and guidance
              on applicable government schemes.
            </p>

            <div className="mt-8 space-y-4">
              {features.slice(0, 4).map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <span className="text-lg font-bold text-green-700">✓</span>
                  <span className="text-sm font-semibold text-slate-700">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <a
              href="#contact"
              className="mt-9 inline-flex rounded-lg bg-green-800 px-7 py-4 text-sm font-bold text-white transition hover:bg-green-900"
            >
              Discover BIPASA →
            </a>
          </div>
        </div>
      </section>

      {/* SOLAR SOLUTIONS */}
      <section id="services" className="bg-[#f5f7f5] px-5 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionTitle
            eyebrow="Our Expertise"
            title="Integrated Solar & Agricultural Solutions"
            description="Explore our range of energy solutions designed to meet different residential, commercial and agricultural requirements."
          />

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <article
                key={service.number}
                className="group overflow-hidden rounded-xl border border-slate-200 bg-white transition duration-500 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="h-56 w-full object-cover transition duration-700 group-hover:scale-110"
                  />
                  <span className="absolute left-4 top-4 bg-green-800 px-3 py-2 text-xs font-bold text-white">
                    {service.number}
                  </span>
                </div>

                <div className="p-6">
                  <h3 className="text-lg font-bold text-slate-900">
                    {service.title}
                  </h3>

                  <p className="mt-3 min-h-24 text-sm leading-7 text-slate-500">
                    {service.description}
                  </p>

                  <a
                    href={`${WHATSAPP}?text=${encodeURIComponent(
                      `Hello BIPASA, I want to know about ${service.title}.`
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-green-800"
                  >
                    Enquire Now <span>→</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SUBSIDY */}
      <section className="bg-green-950 px-5 py-20 text-white lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-10 md:flex-row">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-yellow-400">
              Government Solar Schemes
            </p>
            <h2 className="mt-5 text-3xl font-bold leading-tight sm:text-4xl">
              Explore Available Solar Subsidy Opportunities
            </h2>
            <p className="mt-5 leading-8 text-slate-300">
              Understand available government schemes, application
              procedures and eligibility requirements with our team.
            </p>
          </div>

          <div className="min-w-64 border border-white/20 bg-white/5 p-8 text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-yellow-400">
              Advertised subsidy figure*
            </p>
            <p className="mt-3 text-4xl font-black text-white">
              ₹1,38,000
            </p>
            <p className="mt-3 text-xs leading-5 text-slate-400">
              Maximum amount depends on applicable scheme, system size,
              eligibility and official approval.
            </p>
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noreferrer"
              className="mt-6 block rounded-lg bg-yellow-400 px-5 py-3 text-sm font-bold text-green-950 transition hover:bg-yellow-300"
            >
              Check Eligibility →
            </a>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section id="benefits" className="px-5 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <div>
              <SectionTitle
                eyebrow="Why Choose Solar"
                title="Energy Efficiency With Long-Term Value"
                description="Solar technology offers an opportunity to reduce dependence on conventional electricity and support a more sustainable energy future."
              />

              <div className="grid gap-5 sm:grid-cols-2">
                {features.map((feature, index) => (
                  <div
                    key={feature}
                    className="border-l-2 border-green-700 bg-slate-50 p-5 transition hover:bg-green-50"
                  >
                    <span className="text-xs font-bold text-green-700">
                      BENEFIT 0{index + 1}
                    </span>
                    <p className="mt-2 text-sm font-bold leading-6 text-slate-800">
                      {feature}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=1200&q=85"
                alt="Renewable energy infrastructure"
                className="h-[520px] w-full rounded-2xl object-cover"
              />
              <div className="absolute bottom-6 left-6 right-6 bg-white p-6 shadow-xl">
                <p className="text-xs font-bold uppercase tracking-widest text-green-700">
                  Our Commitment
                </p>
                <h3 className="mt-2 text-2xl font-bold text-slate-900">
                  Better Energy. Better Tomorrow.
                </h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="bg-[#f5f7f5] px-5 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionTitle
            eyebrow="How We Work"
            title="From Consultation To Installation"
            description="A structured approach to understanding your requirements and planning your solar energy system."
          />

          <div className="grid gap-6 md:grid-cols-4">
            {[
              ["01", "Consultation", "Discuss your energy needs and requirements."],
              ["02", "Site Assessment", "Evaluate your site and installation requirements."],
              ["03", "System Planning", "Plan an appropriate solar solution."],
              ["04", "Installation", "Proceed with installation and support."],
            ].map(([number, title, desc]) => (
              <div
                key={number}
                className="border-t-2 border-green-700 bg-white p-7 shadow-sm transition hover:shadow-lg"
              >
                <p className="text-4xl font-black text-green-800">{number}</p>
                <h3 className="mt-6 text-xl font-bold">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-500">
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="px-5 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionTitle
            eyebrow="Contact BIPASA"
            title="Let's Discuss Your Solar Requirements"
            description="Connect with our team to discuss solar installations, agricultural solutions and applicable government schemes."
          />

          <div className="grid gap-8 lg:grid-cols-2">
            <div className="rounded-2xl bg-green-950 p-8 text-white sm:p-12">
              <h3 className="text-3xl font-bold">Get In Touch</h3>
              <p className="mt-4 leading-8 text-slate-300">
                Speak with our team and explore a suitable solar energy
                solution for your home, business or farm.
              </p>

              <div className="mt-10 space-y-8">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-green-400">
                    Phone
                  </p>
                  <a href={`tel:${PHONE}`} className="mt-2 block text-xl font-bold">
                    +91 {PHONE}
                  </a>
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-green-400">
                    Location
                  </p>
                  <p className="mt-2 font-semibold">
                    Near RI Office, Jagannathpur, Kakatpur, Odisha
                  </p>
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-green-400">
                    WhatsApp
                  </p>
                  <a href={WHATSAPP} target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-2 font-bold">
                    <WhatsAppIcon /> Chat With Our Team
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 p-8 shadow-sm sm:p-12">
              <h3 className="text-2xl font-bold">Request A Consultation</h3>
              <p className="mt-3 text-sm leading-7 text-slate-500">
                Submit your details through WhatsApp to discuss your
                requirements with our team.
              </p>

              <form
                className="mt-8 space-y-5"
                onSubmit={(e) => {
                  e.preventDefault();
                  const data = new FormData(e.currentTarget);

                  const message = `Hello BIPASA Solar and Agri Solutions

Name: ${data.get("name")}
Phone: ${data.get("phone")}
Service: ${data.get("service")}
Message: ${data.get("message")}`;

                  window.open(
                    `${WHATSAPP}?text=${encodeURIComponent(message)}`,
                    "_blank"
                  );
                }}
              >
                {[
                  { label: "Full Name", name: "name", placeholder: "Enter your name" },
                  { label: "Mobile Number", name: "phone", placeholder: "Enter your mobile number" },
                ].map((field) => (
                  <div key={field.name}>
                    <label className="mb-2 block text-sm font-bold">
                      {field.label}
                    </label>
                    <input
                      required
                      name={field.name}
                      type={field.name === "phone" ? "tel" : "text"}
                      placeholder={field.placeholder}
                      className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-4 outline-none transition focus:border-green-700 focus:ring-2 focus:ring-green-100"
                    />
                  </div>
                ))}

                <div>
                  <label className="mb-2 block text-sm font-bold">
                    Interested Service
                  </label>
                  <select
                    name="service"
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-4 outline-none focus:border-green-700"
                  >
                    {services.map((service) => (
                      <option key={service.number}>
                        {service.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-bold">
                    Message
                  </label>
                  <textarea
                    name="message"
                    rows={3}
                    placeholder="Describe your requirements..."
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-4 outline-none focus:border-green-700"
                  />
                </div>

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-3 rounded-lg bg-green-800 px-6 py-4 font-bold text-white transition hover:bg-green-950"
                >
                  <WhatsAppIcon />
                  Submit Enquiry
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#101c18] px-5 pb-8 pt-16 text-white lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 border-b border-white/10 pb-12 md:grid-cols-2 lg:grid-cols-4">

          <div>
            <h2 className="text-2xl font-black tracking-wide text-white">
              BIPASA<span className="text-green-500">.</span>
            </h2>
            <p className="mt-2 text-xs font-semibold tracking-[0.15em] text-slate-400">
              SOLAR & AGRI SOLUTIONS
            </p>
            <p className="mt-6 text-sm leading-7 text-slate-400">
              Delivering solar energy and agricultural solutions
              for a more sustainable future.
            </p>
          </div>

          <div>
            <h3 className="font-bold">Quick Links</h3>
            <div className="mt-6 space-y-4">
              {links.map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  className="block text-sm text-slate-400 transition hover:text-green-400"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-bold">Our Solutions</h3>
            <div className="mt-6 space-y-4">
              {services.map((service) => (
                <a
                  key={service.number}
                  href="#services"
                  className="block text-sm text-slate-400 transition hover:text-green-400"
                >
                  {service.title}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-bold">Contact Information</h3>
            <p className="mt-6 text-sm leading-7 text-slate-400">
              Jagannathpur, Kakatpur,
              <br />
              Odisha, India
            </p>
            <a
              href={`tel:${PHONE}`}
              className="mt-4 block text-sm font-bold text-white"
            >
              +91 {PHONE}
            </a>
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-green-400"
            >
              <WhatsAppIcon /> WhatsApp
            </a>
          </div>
        </div>

        {/* SOCIAL MEDIA */}
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 pt-8 md:flex-row">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} BIPASA Solar and Agri Solutions.
            All rights reserved.
          </p>

          <div className="flex items-center gap-3">
            <span className="mr-2 text-xs font-bold uppercase tracking-widest text-slate-500">
              Follow Us
            </span>

            {SOCIALS.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noreferrer"
                aria-label={social.name}
                title={social.name}
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-slate-300 transition hover:border-green-500 hover:bg-green-800 hover:text-white"
              >
                <SocialIcon type={social.icon} />
              </a>
            ))}
          </div>
        </div>
      </footer>

      {/* FLOATING WHATSAPP */}
      <a
        href={WHATSAPP}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with BIPASA on WhatsApp"
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl shadow-green-950/20 transition duration-300 hover:-translate-y-1 hover:scale-110"
      >
        <WhatsAppIcon size={29} />
      </a>

      <style jsx global>{`
        html {
          scroll-behavior: smooth;
          scroll-padding-top: 90px;
        }

        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(25px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          html {
            scroll-behavior: auto;
          }
        }
      `}</style>
    </main>
  );
}
