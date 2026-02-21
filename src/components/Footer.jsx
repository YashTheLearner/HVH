import {
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
} from "lucide-react";
import { NavLink } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-black text-gray-300">
      {/* Top divider */}
      <div className="border-t border-gray-800" />

      {/* Main footer */}
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center bg-red-600 text-xs font-bold text-white">
                HVH
              </div>
              <span className="text-lg font-semibold text-white">
                HVH HELMETS
              </span>
            </div>
            <p className="mt-4 text-sm text-gray-400">
              Engineering Safety. Driven by Research.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4 text-sm font-semibold text-white">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm">
              <li className="hover:text-white cursor-pointer"><NavLink to="/about">About Us</NavLink></li>
              <li className="hover:text-white cursor-pointer"><NavLink to="/research">Research</NavLink></li>
              <li className="hover:text-white cursor-pointer"><NavLink to="/team">Our Team</NavLink></li>
              <li className="hover:text-white cursor-pointer"><NavLink to="/products">Products</NavLink></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-4 text-sm font-semibold text-white">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-gray-400" />
                info@hvhhelmets.com
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-gray-400" />
                +91 XXX XXX XXXX
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-gray-400" />
                India
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="mb-4 text-sm font-semibold text-white">Follow Us</h4>
            <div className="flex gap-4">
              {[
                Facebook,
                Twitter,
                Instagram,
                Linkedin,
              ].map((Icon, i) => (
                <div
                  key={i}
                  className="flex h-10 w-10 items-center justify-center rounded bg-gray-900 hover:bg-red-600 transition cursor-pointer"
                >
                  <Icon className="h-4 w-4 text-white" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-800 py-6 text-center text-sm text-gray-400">
        © 2024 HVH Helmets. All rights reserved.
      </div>
    </footer>
  );
}
