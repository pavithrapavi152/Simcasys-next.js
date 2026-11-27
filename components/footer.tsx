import { Globe, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import Instagram from "@/public/instaa.svg";
import Linkedin from "@/public/linkedin.png";

export default function Footer() {
  return (
    <footer className="mt-20 rounded-t-xl bg-gray-200 text-gray-700">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-8 py-16 md:grid-cols-2 lg:grid-cols-6">
        <div>
          <h4 className="mb-4 text-[18px] font-semibold text-gray-900">
            Services
          </h4>
          <ul className="space-y-2 text-[16px]">
            <li>
              <Link href="/services" className="hover:text-black">
                Services Offered
              </Link>
            </li>
            <li>
              <Link href="/services" className="hover:text-black">
                Industry Expertise
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-[18px] font-semibold text-gray-900">
            About Us
          </h4>
          <ul className="space-y-2 text-[16px]">
            <li>
              <Link href="/about-us" className="hover:text-black">
                Our Mission
              </Link>
            </li>
            <li>
              <Link href="/about-us" className="hover:text-black">
                Our Culture
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-[18px] font-semibold text-gray-900">
            Careers
          </h4>
          <ul className="space-y-2 text-[16px]">
            <li>
              <Link href="/careers" className="hover:text-black">
                Join Us
              </Link>
            </li>
            <li>
              <Link href="/resume" className="hover:text-black">
                Apply for a Job
              </Link>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-2">
          <h4 className="mb-4 text-[18px] font-semibold text-gray-900">
            Location
          </h4>
          <p className="font-medium text-gray-900">Bengaluru Office</p>
          <p className="mt-1 text-[16px] leading-7">
            #241/7, 1st floor, 19th cross, 20th main Marenahalli Main Rd,
            Vijayanagar, Bengaluru-560040, Karnataka.
          </p>
          <a
            href="https://maps.google.com/?q=Vijayanagar,Bengaluru,Karnataka"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Office Location on Google Maps"
            className="mt-2 inline-flex items-center gap-1 text-green-700 hover:text-green-800"
          >
            <MapPin className="h-5 w-5" />
            <span className="text-sm font-medium">View on Map</span>
          </a>
        </div>

        <div>
          <h4 className="mb-4 text-[18px] font-semibold text-gray-900">
            Connect
          </h4>
          <ul className="mb-4 space-y-2 text-[16px]">
            <li>
              <Link href="/contact" className="hover:text-black">
                Get In Touch
              </Link>
            </li>
            <li>
              <Link href="/admin" className="hover:text-black">
                Admin CMS
              </Link>
            </li>
          </ul>
          <div className="flex items-center gap-4">
            <a
              href="https://www.instagram.com/simcasys"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="hover:opacity-80"
            >
              <Image
                src={Instagram}
                height={32}
                width={32}
                alt="Instagram"
                className="h-7 w-7"
              />
            </a>
            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="hover:opacity-80"
            >
              <Image
                src={Linkedin}
                height={32}
                width={32}
                alt="LinkedIn"
                className="h-7 w-7 object-contain"
              />
            </a>
            <a
              href="https://simcasys.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Website"
              className="hover:text-black"
            >
              <Globe className="h-7 w-7" />
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-gray-300 py-4 text-center text-sm text-gray-600">
        © {new Date().getFullYear()} SIMCASYS Technologies Pvt. Ltd. All rights
        reserved.
      </div>
    </footer>
  );
}
