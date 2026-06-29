import React from "react";
import Link from "next/link";
import { Mail, Phone, MapPin, Instagram, Linkedin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="relative isolate bg-[#FFF9F2] text-[#1C1C1C] z-50 border-t border-gray-100">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link
              href="/"
              className="text-2xl font-bold tracking-wider mb-6 block rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C62828] focus-visible:ring-offset-2"
              aria-label="The Emblm Home"
            >
              <img
                src="https://res.cloudinary.com/ducp6qhg5/image/upload/v1757491810/logo_fsayur.png"
                alt="The Emblm"
                className="h-12 sm:h-16 md:h-20 w-auto object-contain"
              />
            </Link>
            <p className="text-[#B0A8A2] text-lg leading-relaxed mb-8 max-w-md">
              Positioning brands to lead through strategic thinking, creative excellence, and
              purposeful execution.
            </p>
            <div className="flex space-x-4 text-[#B0A8A2]">
              <a
                href="https://www.instagram.com/theemblm/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-[#FFF9F2]/10 rounded-full hover:bg-[#C62828] hover:text-white transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C62828]"
                aria-label="Follow The Emblm on Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="https://www.linkedin.com/company/the-emblm/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-[#FFF9F2]/10 rounded-full hover:bg-[#C62828] hover:text-white transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C62828]"
                aria-label="Follow The Emblm on LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="p-3 bg-[#FFF9F2]/10 rounded-full hover:bg-[#C62828] hover:text-white transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C62828]"
                aria-label="Follow The Emblm on X"
              >
                <div className="flex items-center justify-center h-5 w-5 font-sans text-sm">X</div>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-[#C62828] font-semibold mb-6">Services</h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/BrandIdentity"
                  className="text-[#B0A8A2] hover:text-[#E57373] transition-colors duration-200 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C62828]"
                >
                  Brand Identity
                </Link>
              </li>
              <li>
                <Link
                  href="/CreativeDesign"
                  className="text-[#B0A8A2] hover:text-[#E57373] transition-colors duration-200 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C62828]"
                >
                  Creative Design
                </Link>
              </li>
              <li>
                <Link
                  href="/DigitalPresence"
                  className="text-[#B0A8A2] hover:text-[#E57373] transition-colors duration-200 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C62828]"
                >
                  Digital
                </Link>
              </li>
              <li>
                <Link
                  href="/Marketing"
                  className="text-[#B0A8A2] hover:text-[#E57373] transition-colors duration-200 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C62828]"
                >
                  Marketing
                </Link>
              </li>
              <li>
                <Link
                  href="/Consulting"
                  className="text-[#B0A8A2] hover:text-[#E57373] transition-colors duration-200 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C62828]"
                >
                  Strategy
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-[#C62828] font-semibold mb-6">Get in Touch</h3>
            <div className="space-y-4">
              <a
                href="mailto:theemblm@gmail.com"
                className="flex items-center text-[#B0A8A2] hover:text-[#E57373] transition-colors duration-200 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C62828]"
                aria-label="Send email to theemblm@gmail.com"
              >
                <Mail className="h-5 w-5 mr-3" />
                theemblm@gmail.com
              </a>
              <a
                href="tel:+919380824977"
                className="flex items-center text-[#B0A8A2] hover:text-[#E57373] transition-colors duration-200 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C62828]"
                aria-label="Call The Emblm support at +91 9380824977"
              >
                <Phone className="h-5 w-5 mr-3" />
                +91 9380824977
              </a>
              <div className="flex items-start text-[#B0A8A2]">
                <MapPin className="h-5 w-5 mr-3 mt-1 flex-shrink-0" />
                <span>
                  414, Fourth Floor, Vraj Valencia, Opp C K Patel Farm, Near Astha Homes Sola,
                  Ahmedabad-380060, Gujarat, India
                  <br />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Big Heading (Pentagram style) */}
      <div className="text-[#B0A8A2] text-center py-12">
        <span className="text-[4rem] sm:text-[6rem] md:text-[8rem] font-serif font-bold tracking-wider block leading-none select-none">
          The Emblm
        </span>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[#B0A8A2]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-wrap justify-center items-center space-x-6 text-sm text-[#B0A8A2]">
            <Link
              href="/thought-hub"
              className="hover:text-[#E57373] transition-colors duration-200 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C62828]"
            >
              News
            </Link>
            <Link
              href="/privacy"
              className="hover:text-[#E57373] transition-colors duration-200 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C62828]"
            >
              Privacy Policy
            </Link>
            <span>© 2025 The Emblm</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
