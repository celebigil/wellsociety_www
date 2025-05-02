import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative bg-black text-white py-16">
      <div className="container mx-auto px-8 lg:px-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Logo and Tagline */}
          <div className="flex flex-col">
            <h3 className="font-condensed text-[32px] mb-4">WELL SOCIETY</h3>
            <p className="font-body text-[14px] text-gray-400 mb-6">
              Miami's Only Social Wellness Club
            </p>
          </div>

          {/* Contact Information */}
          <div className="flex flex-col">
            <h4 className="font-din text-[18px] uppercase mb-4">Contact</h4>
            <ul className="space-y-2 font-body text-[14px]">
              <li>
                <Link
                  href="mailto:hello@wellsociety.com"
                  className="hover:text-gray-300 transition-colors"
                >
                  hello@wellsociety.com
                </Link>
              </li>
              <li>
                <Link
                  href="https://maps.app.goo.gl/1820BayRoadMiamiBeach"
                  target="_blank"
                  className="hover:text-gray-300 transition-colors"
                >
                  1820 Bay Road
                  <br />
                  Miami Beach, FL 33139
                </Link>
              </li>
              <li>
                <Link
                  href="tel:+13057474236"
                  className="hover:text-gray-300 transition-colors"
                >
                  (305) 747-4236
                </Link>
              </li>
            </ul>
          </div>

          {/* Social Media Links */}
          <div className="flex flex-col">
            <h4 className="font-din text-[18px] uppercase mb-4">Follow Us</h4>
            <div className="flex space-x-4">
              <Link
                href="https://www.instagram.com/ourwellsociety"
                target="_blank"
                className="hover:text-gray-300 transition-colors"
                aria-label="Instagram"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-6 h-6"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </Link>
              <Link
                href="https://twitter.com/wellsociety"
                target="_blank"
                className="hover:text-gray-300 transition-colors"
                aria-label="Twitter"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-6 h-6"
                >
                  <path d="M22 4.01c-1 .49-1.98.689-3 .99-1.121-1.265-2.783-1.335-4.38-.737S11.977 6.323 12 8v1c-3.245.083-6.135-1.395-8-4 0 0-4.182 7.433 4 11-1.872 1.247-3.739 2.088-6 2 3.308 1.803 6.913 2.423 10.034 1.517 3.58-1.04 6.522-3.723 7.651-7.742a13.84 13.84 0 0 0 .497-3.753C20.18 7.773 21.692 5.25 22 4.009z"></path>
                </svg>
              </Link>
              <Link
                href="https://facebook.com/wellsociety"
                target="_blank"
                className="hover:text-gray-300 transition-colors"
                aria-label="Facebook"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-6 h-6"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                </svg>
              </Link>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-16 pt-8 border-t border-gray-800 text-center text-gray-500 font-body text-[12px]">
          &copy; {new Date().getFullYear()} Well Society. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
