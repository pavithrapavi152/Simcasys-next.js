import Image from "next/image";

export default function ContactPage() {
  return (
    <main className="min-h-[calc(100vh-4rem)] w-full bg-[#f5fbff] px-6 py-12 md:px-10">
      <div className="mb-10 text-center">
        <h1 className="text-4xl font-bold leading-tight">
          <span className="text-black">Contact </span>
          <span className="text-green-600">Us</span>
        </h1>
        <p className="mt-3 text-sm leading-6 text-gray-500">
          Have a project idea or need help? Send us a message
          <br />
          and our team will get back to you shortly.
        </p>
      </div>

      <div className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-10 md:grid-cols-2">
        <form className="rounded-2xl bg-white p-8 shadow-md">
          <input
            type="text"
            placeholder="Your Name"
            required
            className="mb-4 w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-green-500"
          />
          <input
            type="email"
            placeholder="Your Email"
            required
            className="mb-4 w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-green-500"
          />
          <div className="mb-4 flex gap-2">
            <div className="flex w-20 items-center justify-center rounded-lg border border-gray-300 bg-gray-50 text-gray-700">
              +91
            </div>
            <input
              type="tel"
              placeholder="Phone Number"
              className="flex-1 rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-green-500"
            />
          </div>
          <textarea
            placeholder="Your Message"
            rows={5}
            required
            className="mb-5 w-full resize-none rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-green-500"
          />
          <button
            type="submit"
            className="w-full rounded-lg bg-green-600 py-3 font-bold text-white transition hover:bg-green-700"
          >
            Send Message
          </button>
        </form>

        <div className="h-[420px] w-full">
          <Image
            src="/contact.jpg"
            alt="Contact Us"
            width={700}
            height={700}
            className="h-full w-full rounded-2xl object-cover"
          />
        </div>
      </div>
    </main>
  );
}

