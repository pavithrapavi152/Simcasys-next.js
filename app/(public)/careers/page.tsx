import Image from "next/image";
import Link from "next/link";

const lifeItems = [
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

export default function CareersPage() {
  return (
    <main className="w-full">
      <section className="flex min-h-[calc(100vh-4rem)] w-full items-center justify-center bg-white px-6 py-12 md:px-8">
        <div className="grid w-full max-w-5xl grid-cols-1 items-center gap-10 md:grid-cols-2">
          <div>
            <p className="mb-3 text-sm font-medium text-gray-400">Join us</p>
            <h1 className="mb-5 text-4xl font-bold leading-tight">
              <span className="block text-black">Become part</span>
              <span className="block text-green-600">of our team</span>
            </h1>
            <p className="text-lg leading-8 text-gray-600">
              We foster creativity, respect individuality, and believe in a
              healthy balance between work and life. Join a team where
              collaboration drives success and growth feels meaningful. Discover
              our career opportunities and build a future where your skills
              truly shine.
            </p>

            <div className="mt-7 flex flex-wrap gap-4">
              <a
                href="mailto:contact@simcasys.com"
                className="block rounded-xl border-2 border-gray-300 bg-[#fafafa] px-5 py-4 text-left shadow-sm transition hover:border-green-600 hover:bg-green-50 hover:shadow-md"
              >
                <p className="text-sm text-gray-500">Email us your resume at</p>
                <p className="mt-1 text-base font-bold text-black">
                  contact@simcasys.com
                </p>
              </a>

              <Link
                href="/resume"
                className="flex items-center justify-center rounded-xl border-2 border-green-600 bg-green-600 px-6 py-4 text-base font-semibold text-white shadow-sm transition hover:bg-green-700"
              >
                Apply for a Job
              </Link>
            </div>
          </div>

          <div className="h-[360px] w-full">
            <Image
              src="/careers.png"
              alt="Careers at Simcasys"
              width={650}
              height={500}
              className="h-full w-full rounded-xl object-cover"
            />
          </div>
        </div>
      </section>

      <section className="w-full bg-[#fffdf8] px-6 py-16 md:px-8">
        <div className="mx-auto max-w-6xl">
          <p className="mb-8 text-sm font-medium text-gray-400">
            LIFE @ SIMCASYS
          </p>
          <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
            {lifeItems.map((item) => (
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
                  <h2 className="mb-3 text-xl font-bold text-black">
                    {item.title}
                  </h2>
                  <p className="leading-7 text-green-700">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

