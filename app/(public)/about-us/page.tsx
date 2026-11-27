import Image from "next/image";

export default function AboutUs() {
  return (
    <main className="w-full">
      <section className="flex min-h-[calc(100vh-4rem)] w-full items-center justify-center bg-[#fbf7ef] px-6 py-12 md:px-10">
        <div className="grid w-full max-w-5xl grid-cols-1 items-center gap-10 md:grid-cols-2">
          <div className="h-[380px] w-full">
            <Image
              src="/about1.png"
              alt="Our Mission"
              width={700}
              height={500}
              className="h-full w-full rounded-xl object-cover"
            />
          </div>

          <div>
            <h1 className="mb-5 text-3xl font-bold">
              <span className="text-black">Our </span>
              <span className="text-green-600">Mission</span>
            </h1>

            <p className="text-base leading-7 text-gray-800">
              Simcasys Technologies Pvt. Ltd. is a modern IT solutions company
              focused on building high-quality digital products. We develop
              responsive websites, Android &amp; iOS mobile apps, e-commerce
              platforms, and custom ERP software tailored to business needs.
            </p>

            <p className="mt-4 text-base leading-7 text-gray-800">
              Our team combines smart design, strong engineering, and scalable
              cloud technologies to help companies launch faster and grow
              smoother. At Simcasys, we believe technology should be simple,
              reliable, and built around real users.
            </p>

            <p className="mt-4 text-base leading-7 text-gray-800">
              We aim to be a trusted partner for businesses looking to transform
              their ideas into powerful digital solutions.
            </p>
          </div>
        </div>
      </section>

      <section className="flex min-h-[80vh] w-full items-center justify-center bg-white px-6 py-12 md:px-10">
        <div className="grid w-full max-w-5xl grid-cols-1 items-center gap-10 md:grid-cols-2">
          <div>
            <h2 className="mb-5 text-3xl font-bold">
              <span className="text-black">Our </span>
              <span className="text-green-600">Culture</span>
            </h2>

            <p className="text-base leading-7 text-gray-800">
              At Simcasys, we foster an environment where open communication,
              integrity, and empowered decision-making build trust among
              employees. We are proud to be an equal opportunity employer.
            </p>

            <p className="mt-4 text-base leading-7 text-gray-800">
              We promote technological excellence by investing in modern
              resources and encouraging continuous learning. Transparency is
              promoted through open dialogue, visible decision-making
              processes, and shared responsibility.
            </p>

            <p className="mt-4 text-base leading-7 text-gray-800">
              Simcasys is a fun and enjoyable work environment shaped by social
              events and wellness programs. Together, these values cultivate a
              vibrant and inclusive workplace, attracting top talent and driving
              innovation for sustainable success.
            </p>
          </div>

          <div className="h-[380px] w-full">
            <Image
              src="/about2.jpg"
              alt="Our Culture"
              width={700}
              height={500}
              className="h-full w-full rounded-xl object-cover"
            />
          </div>
        </div>
      </section>
    </main>
  );
}

