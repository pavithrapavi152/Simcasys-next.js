import Image from "next/image";
import Link from "next/link";

type Service = {
  title: string;
  image: string;
  description: string;
};

const services: Record<string, Service> = {
  "consulting-services": {
    title: "Consulting Services",
    image: "/services1.jpg",
    description:
      "We provide expert technology consulting to help organizations align digital strategies with business objectives. Our team evaluates existing systems, identifies improvement opportunities, and recommends scalable solutions.",
  },
  "fintech-product-development": {
    title: "Fintech Product Development",
    image: "/services2.png",
    description:
      "We develop secure and scalable fintech solutions for modern financial services, including payment systems, digital wallets, banking platforms, and financial analytics tools.",
  },
  "healthcare-it-solutions": {
    title: "Healthcare IT Solutions",
    image: "/services3.jpg",
    description:
      "Our healthcare IT solutions support hospitals and healthcare providers with secure, efficient digital systems for electronic health records, telemedicine, and healthcare management.",
  },
  "retail-ecommerce": {
    title: "Retail and E-commerce",
    image: "/services4.jpg",
    description:
      "We create advanced retail and e-commerce platforms that enhance customer experiences and operational efficiency using data analytics, AI, and modern cloud architectures.",
  },
  "cloud-devops": {
    title: "Cloud and DevOps",
    image: "/services5.jpg",
    description:
      "Our cloud and DevOps services help organizations modernize infrastructure and accelerate software delivery with scalable cloud architectures and automated CI/CD pipelines.",
  },
  "mobile-app-development": {
    title: "Mobile App Development",
    image: "/services6.png",
    description:
      "We design and develop high-performance mobile applications tailored to modern business needs with intuitive user experiences and secure integrations.",
  },
  "intership-programs": {
    title: "Internship Programs",
    image: "/services7.jpg",
    description:
      "Our internship programs provide students and graduates with valuable industry experience working on real-world projects alongside experienced mentors.",
  },
  "it-support-maintenance": {
    title: "IT Support and Maintenance",
    image: "/services8.avif",
    description:
      "We provide comprehensive IT support and maintenance services to ensure systems remain secure, stable, and efficient with proactive monitoring and updates.",
  },
};

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ service: string }>;
}) {
  const { service: slug } = await params;
  const service = services[slug];

  if (!service) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center px-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900">
            Service Not Found
          </h1>
          <Link
            href="/services"
            className="mt-6 inline-block rounded-lg bg-green-600 px-6 py-3 font-semibold text-white hover:bg-green-700"
          >
            Back to Services
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-[#fffdf7] px-6 py-12 md:px-10">
      <div className="mx-auto max-w-5xl rounded-2xl bg-white p-8 shadow-sm">
        <Link
          href="/services"
          className="mb-6 inline-block text-sm font-semibold text-green-600 hover:text-green-700"
        >
          ← Back to Services
        </Link>
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2">
          <Image
            src={service.image}
            alt={service.title}
            width={700}
            height={500}
            className="h-[340px] w-full rounded-xl object-cover"
          />
          <div>
            <h1 className="mb-4 text-3xl font-bold text-gray-900">
              {service.title}
            </h1>
            <p className="text-lg leading-8 text-gray-700">
              {service.description}
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-block rounded-lg bg-green-600 px-6 py-3 font-semibold text-white hover:bg-green-700"
            >
              Discuss Your Project
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}

