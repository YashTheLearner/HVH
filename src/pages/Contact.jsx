import React from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";

export default function Contact() {
  return (
    <section className="bg-black text-white pb-16">
      <div className="mx-auto max-w-7xl px-6">

        {/* Header */}
        <section className="text-white py-32">
      <div className="mx-auto max-w-4xl px-6 text-center">

        <h1 className="text-5xl md:text-6xl font-semibold mb-6">
          Get in Touch
        </h1>

        <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
          Questions about our products, research, or career opportunities?
          We'd love to hear from you.
        </p>

      </div>
    </section>
        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-16">

          {/* LEFT SIDE - FORM */}
          <div>
            <h3 className="text-xl font-semibold mb-8">
              Send us a Message
            </h3>

            <form className="space-y-6">

              {/* Name */}
              <div>
                <label className="text-sm text-gray-400 block mb-2">
                  Name *
                </label>
                <input
                  type="text"
                  placeholder="Your full name"
                  className="w-full bg-[#0b0f14] border border-gray-800 px-4 py-3 text-sm focus:outline-none focus:border-red-500 transition"
                />
              </div>

              {/* Email */}
              <div>
                <label className="text-sm text-gray-400 block mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  placeholder="your.email@example.com"
                  className="w-full bg-[#0b0f14] border border-gray-800 px-4 py-3 text-sm focus:outline-none focus:border-red-500 transition"
                />
              </div>

              {/* Select */}
              <div>
                <label className="text-sm text-gray-400 block mb-2">
                  I'm interested in *
                </label>
                <select className="w-full bg-[#0b0f14] border border-gray-800 px-4 py-3 text-sm focus:outline-none focus:border-red-500 transition">
                  <option>General Inquiry</option>
                  <option>Product Information</option>
                  <option>Research Collaboration</option>
                  <option>Careers</option>
                </select>
              </div>

              {/* Subject */}
              <div>
                <label className="text-sm text-gray-400 block mb-2">
                  Subject *
                </label>
                <input
                  type="text"
                  placeholder="Brief subject line"
                  className="w-full bg-[#0b0f14] border border-gray-800 px-4 py-3 text-sm focus:outline-none focus:border-red-500 transition"
                />
              </div>

              {/* Message */}
              <div>
                <label className="text-sm text-gray-400 block mb-2">
                  Message *
                </label>
                <textarea
                  rows="5"
                  placeholder="Tell us more about your inquiry..."
                  className="w-full bg-[#0b0f14] border border-gray-800 px-4 py-3 text-sm focus:outline-none focus:border-red-500 transition"
                />
              </div>

              {/* Button */}
              <button
                type="submit"
                className="w-full bg-red-600 hover:bg-red-700 transition py-3 text-sm font-medium flex items-center justify-center gap-2"
              >
                Send Message
                <Send size={16} />
              </button>

            </form>
          </div>

          {/* RIGHT SIDE - CONTACT INFO */}
          <div className="space-y-10">

            <div>
              <h3 className="text-xl font-semibold mb-8">
                Contact Information
              </h3>

              <div className="space-y-8">

                {/* Email */}
                <div className="flex gap-4">
                  <Mail className="text-red-500" size={20} />
                  <div>
                    <p className="font-medium">Email</p>
                    <p className="text-gray-400 text-sm">info@hvhhelmets.com</p>
                    <p className="text-gray-500 text-xs">
                      We typically respond within 24 hours
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex gap-4">
                  <Phone className="text-red-500" size={20} />
                  <div>
                    <p className="font-medium">Phone</p>
                    <p className="text-gray-400 text-sm">+91 XXX XXX XXXX</p>
                    <p className="text-gray-500 text-xs">
                      Mon–Fri: 9:00 AM – 6:00 PM IST
                    </p>
                  </div>
                </div>

                {/* Address */}
                <div className="flex gap-4">
                  <MapPin className="text-red-500" size={20} />
                  <div>
                    <p className="font-medium">Address</p>
                    <p className="text-gray-400 text-sm">
                      HVH Helmets Pvt. Ltd.<br />
                      India
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* Social
            <div className="bg-[#0b0f14] border border-gray-800 p-6">
              <p className="font-medium mb-4">Follow Us</p>
              <div className="flex gap-4">
                <div className="w-10 h-10 bg-black border border-gray-700 flex items-center justify-center hover:border-red-500 transition cursor-pointer">
                  in
                </div>
                <div className="w-10 h-10 bg-black border border-gray-700 flex items-center justify-center hover:border-red-500 transition cursor-pointer">
                  tw
                </div>
                <div className="w-10 h-10 bg-black border border-gray-700 flex items-center justify-center hover:border-red-500 transition cursor-pointer">
                  ig
                </div>
                <div className="w-10 h-10 bg-black border border-gray-700 flex items-center justify-center hover:border-red-500 transition cursor-pointer">
                  fb
                </div>
              </div>
            </div> */}

            {/* Office Hours */}
            <div className="bg-[#0b0f14] border border-gray-800 p-6">
              <p className="font-medium mb-4">Office Hours</p>

              <div className="text-sm text-gray-400 space-y-2">
                <div className="flex justify-between">
                  <span>Monday - Friday</span>
                  <span>9:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday</span>
                  <span>10:00 AM - 2:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday</span>
                  <span>Closed</span>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
