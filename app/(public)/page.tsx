"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const words = ["Succeed", "Create", "Collaborate"];

const services = [
  {
    image: "/services1.jpg",
    title: "Consulting Services",
    description:
      "We provide expert technology consulting to help organizations align digital strategies with business objectives. Our team evaluates existing systems, identifies improvement opportunities, and recommends scalable solutions. By combining technical expertise with industry insights, we help businesses drive innovation, efficiency, and sustainable growth.",
  },
  {
    image: "/services2.png",
    title: "Fintech Product Development",
    description:
      "We develop secure and scalable fintech solutions for modern financial services. Our expertise includes payment systems, digital wallets, banking platforms, and financial analytics tools. With strong security and compliance practices, we help organizations build reliable financial products that deliver seamless user experiences.",
  },
  {
    image: "/services3.jpg",
    title: "Healthcare IT Solutions",
    description:
      "Our healthcare IT solutions support hospitals and healthcare providers with secure, efficient digital systems. We build platforms for electronic health records, telemedicine, and healthcare management. These solutions enhance operational efficiency, improve patient care, and ensure compliance with healthcare standards.",
  },
  {
    image: "/services4.jpg",
    title: "Retail and E-commerce",
    description:
      "We create advanced retail and e-commerce platforms that enhance customer experiences and operational efficiency. Using data analytics, AI, and modern technologies, we enable businesses to better understand customer behavior and optimize their sales strategies in a competitive digital marketplace.",
  },
  {
    image: "/services5.jpg",
    title: "Cloud and DevOps",
    description:
      "Our cloud and DevOps services help organizations modernize infrastructure and accelerate software delivery. We design scalable cloud architectures, implement automated deployment pipelines, and optimize system performance. This enables businesses to deliver reliable applications with greater speed and efficiency.",
  },
  {
    image: "/services6.png",
    title: "Mobile App Development",
    description:
      "We design and develop high-performance mobile applications tailored to modern business needs. Our solutions focus on intuitive user experiences, secure integrations, and scalable architectures. These applications help organizations connect with customers and expand their digital presence.",
  },
  {
    image: "/services7.jpg",
    title: "Internship Programs",
    description:
      "Our internship programs provide students and graduates with valuable industry experience. Participants work on real-world projects while learning modern development tools and practices. Through mentorship and hands-on training, we help prepare the next generation of technology professionals.",
  },
  {
    image: "/services8.avif",
    title: "IT Support and Maintenance",
    description:
      "We provide comprehensive IT support and maintenance services to ensure systems remain secure, stable, and efficient. Our team monitors infrastructure, resolves technical issues, and performs regular updates. This proactive approach minimizes downtime and keeps business operations running smoothly.",
  },
];

const life = [
  {
    image: "/life1.jpeg",
    title: "Restart with Simcasys",
    text: "Restart with Simcasys is a launchpad for professionals. This is an opportunity to learn new skills and build digital capabilities in the latest and emerging technologies.",
  },
  {
    image: "/life2.jpeg",
    title: "LEARNING EXPERIENCE (LEX)",
    text: "We hire minds that think and hearts that care. Our employees grow into leaders, not roles. That's how Simcasys moves forward.",
  },
  {
    image: "/life3.jpg",
    title: "CULTURE",
    text: "A culture that encourages learning and innovation. Employees grow through teamwork and shared goals. Success is built together.",
  },
];

export default function Home() {
  const [wordIndex, setWordIndex] = useState(0);
  const [selectedService, setSelectedService] = useState<number | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setWordIndex((current) => (current + 1) % words.length);
    }, 1500);
    return () => clearInterval(timer);
  }, []);

  return (
    <main className="w-full scroll-smooth">
      {/* HERO */}
      <section
        id="home"
        className="relative flex min-h-[calc(100vh-4rem)] w-full items-center justify-center"
      >
        <Image
          src="/background.png"
          alt="SIMCASYS"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/35" />

        <div className="relative z-10 px-6 text-center">
          <h1 className="text-4xl font-bold md:text-5xl">
            <span className="text-white">Turning Ideas into</span>
            <span className="text-green-400"> Real Solutions</span>
          </h1>

          <div className="mt-5 flex h-10 items-center justify-center">
            <span className="text-xl font-semibold text-orange-400">
              {words[wordIndex]}
            </span>
          </div>

          <p className="text-xl text-white">SIMCASYS TECHNOLOGIES</p>

          <div className="mt-8 flex flex-wrap justify-center gap-5">
            <Link
              href="/services"
              className="rounded-lg border-2 border-white bg-white/10 px-7 py-3 font-semibold text-white backdrop-blur-sm transition hover:bg-white hover:text-black"
            >
              Our Services
            </Link>
            <Link
              href="/contact"
              className="rounded-lg border-2 border-white bg-white/10 px-7 py-3 font-semibold text-white backdrop-blur-sm transition hover:bg-white hover:text-black"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="w-full bg-white px-6 py-20 md:px-8">
        <div className="mx-auto mb-20 flex max-w-6xl items-center">
          <div className="grid w-full grid-cols-1 items-center gap-12 md:grid-cols-2">
            <Image
              src="/about1.png"
              alt="Our Mission"
              width={700}
              height={500}
              className="h-[380px] w-full rounded-xl object-cover"
            />
            <div className="rounded-xl bg-[#fffaf0] p-8">
              <h2 className="mb-6 text-4xl font-bold">
                <span className="text-black">Our </span>
                <span className="text-green-600">Mission</span>
              </h2>
              <p className="leading-8 text-gray-700">
                Simcasys Technologies Pvt. Ltd. is a modern IT solutions company
                focused on building high-quality digital products. We develop
                responsive websites, Android &amp; iOS mobile apps, e-commerce
                platforms, and custom ERP software tailored to business needs.
                <br />
                <br />
                Our team combines smart design, strong engineering, and scalable
                cloud technologies to help companies launch faster and grow
                smoother. At Simcasys, we believe technology should be simple,
                reliable, and built around real users.
              </p>
            </div>
          </div>
        </div>

        <div className="mx-auto flex max-w-6xl items-center">
          <div className="grid w-full grid-cols-1 items-center gap-12 md:grid-cols-2">
            <div className="rounded-xl bg-[#fffaf0] p-8">
              <h2 className="mb-6 text-4xl font-bold">
                <span className="text-black">Our </span>
                <span className="text-green-600">Culture</span>
              </h2>
              <p className="leading-8 text-gray-700">
                At Simcasys, we foster an environment where open communication,
                integrity, and empowered decision-making build trust among
                employees. We are proud to be an equal opportunity employer.
                <br />
                <br />
                We promote technological excellence by investing in modern
                resources and encouraging continuous learning. Transparency is
                promoted through open dialogue, visible decision-making
                processes, and shared responsibility.
              </p>
            </div>
            <Image
              src="/about2.jpg"
              alt="Our Culture"
              width={700}
              height={500}
              className="h-[380px] w-full rounded-xl object-cover"
            />
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="w-full bg-[#fffdf7] px-6 py-20 md:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-4xl font-bold leading-tight">
            <span className="block text-black">SERVICES OFFERED</span>
            <span className="block text-green-600">INDUSTRY EXPERTISE</span>
          </h2>

          {selectedService === null ? (
            <div className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
              {services.map((service, index) => (
                <div
                  key={service.title}
                  className="group relative overflow-hidden rounded-2xl bg-white shadow-sm"
                >
                  <div className="relative h-[280px] w-full">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/25" />
                    <div className="absolute inset-x-0 bottom-0 p-5">
                      <h3 className="pr-12 text-xl font-bold text-white">
                        {service.title}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedService(index)}
                      aria-label={`View ${service.title}`}
                      className="absolute right-4 bottom-4 flex h-10 w-10 items-center justify-center rounded-md bg-green-600 text-xl font-bold text-white hover:bg-green-700"
                    >
                      →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-10">
              <div className="relative rounded-2xl bg-white p-8 shadow-sm">
                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  aria-label="Close service details"
                  className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full text-2xl text-black hover:bg-gray-100"
                >
                  ×
                </button>
                <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2">
                  <div className="h-[360px] w-full">
                    <Image
                      src={services[selectedService].image}
                      alt={services[selectedService].title}
                      width={800}
                      height={600}
                      className="h-full w-full rounded-xl object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="mb-5 text-3xl font-bold">
                      {services[selectedService].title}
                    </h3>
                    <p className="text-lg leading-8 text-gray-700">
                      {services[selectedService].description}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* CAREERS */}
      <section id="careers" className="w-full bg-white px-6 py-20 md:px-8">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-3 text-sm text-gray-400">Join us</p>
            <h2 className="mb-6 text-4xl font-bold leading-tight">
              <span className="block text-black">Become part</span>
              <span className="block text-green-600">of our team</span>
            </h2>
            <p className="text-lg leading-8 text-gray-600">
              We foster creativity, respect individuality, and believe in a
              healthy balance between work and life. Join a team where
              collaboration drives success and growth feels meaningful.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="mailto:contact@simcasys.com"
                className="group inline-block rounded-xl border-2 border-green-600 bg-white px-6 py-4 shadow-md transition hover:bg-green-600"
              >
                <p className="text-sm text-gray-500 group-hover:text-white">
                  Email us your resume at
                </p>
                <p className="mt-1 font-bold text-black group-hover:text-white">
                  contact@simcasys.com
                </p>
              </a>
              <Link
                href="/resume"
                className="flex flex-col items-center justify-center rounded-xl border border-gray-200 bg-[#fafafa] px-6 py-4 shadow-sm transition hover:border-green-600 hover:bg-green-50"
              >
                <span className="font-semibold text-green-600">
                  Apply for a Job
                </span>
                <span className="mt-1 text-sm text-gray-500">
                  Upload your resume
                </span>
              </Link>
            </div>
          </div>

          <Image
            src="/careers.png"
            alt="Careers"
            width={700}
            height={500}
            className="h-[380px] w-full rounded-xl object-cover"
          />
        </div>
      </section>

      {/* LIFE @ SIMCASYS */}
      <section className="w-full bg-[#fffdf8] px-6 py-20 md:px-8">
        <div className="mx-auto max-w-6xl">
          <p className="mb-8 text-sm text-gray-400">LIFE @ SIMCASYS</p>
          <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
            {life.map((item) => (
              <div
                key={item.title}
                className="overflow-hidden rounded-2xl bg-white shadow-sm"
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  width={600}
                  height={450}
                  className="h-[240px] w-full object-cover"
                />
                <div className="p-6">
                  <h3 className="mb-4 text-2xl font-bold text-black">
                    {item.title}
                  </h3>
                  <p className="leading-7 text-green-600">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BLOGS */}
      <section id="blogs" className="w-full bg-white px-6 py-20 md:px-8">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 md:grid-cols-2">
          <div>
            <h2 className="mb-6 text-4xl font-bold">
              <span className="text-black">Simcasys </span>
              <span className="text-green-600">Blogs</span>
            </h2>
            <p className="text-lg leading-8 text-gray-600">
              In this blog, we provide professional insights on emerging
              technologies, software development practices, cloud solutions,
              cybersecurity, and digital transformation strategies to help
              businesses stay competitive and future-ready.
            </p>
            <div className="mt-6">
              <Link
                href="/blogs"
                className="inline-block rounded-lg bg-green-600 px-6 py-3 font-semibold text-white transition hover:bg-green-700"
              >
                View All Blogs
              </Link>
            </div>
          </div>
          <Image
            src="/blog.jpg"
            alt="Simcasys Blogs"
            width={700}
            height={500}
            className="h-[380px] w-full rounded-xl object-cover"
          />
        </div>
      </section>
    </main>
  );
}

