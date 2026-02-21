import React from "react";
import { Linkedin } from "lucide-react";

export default function Team() {
  const team = [
    {
      name: "Arjun Mehta",
      role: "Founder & Lead Engineer",
      image: "/team1.jpg", // replace with your image
      linkedin: "https://api.github.com/users/ArjunMehta",
    },
    {
      name: "Riya Sharma",
      role: "Head of Research",
      image: "/team2.jpg",
      linkedin: "https://linkedin.com/in/username",
    },
    {
      name: "Karan Patel",
      role: "Product Development",
      image: "/team3.jpg",
      linkedin: "https://linkedin.com/in/username",
    },
  ];

  return (
    <section className="bg-black text-white pb-14">
      <div className="mx-auto max-w-7xl px-6">

        {/* Section Header */}

        
        <section className="text-white bg--500 py-20">
      <div className="mx-auto max-w-4xl px-6 text-center">

        <h1 className="text-5xl md:text-6xl font-semibold mb-6">
          Our Team
        </h1>

        <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
          Engineers, researchers, and motorsport enthusiasts driving innovation.
        </p>

      </div>
    </section>

        {/* Team Grid */}
        <div className="grid md:grid-cols-3 gap-12">

          {team.map((member, index) => (
            <div
              key={index}
              className="group bg-[#0b0f14] border border-gray-800 overflow-hidden transition-all duration-300 hover:border-red-500"
            >

              {/* Image */}
              <div className="relative overflow-hidden">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-80 object-cover transition duration-500 group-hover:scale-105"
                />

                {/* Red highlight overlay */}
                <div className="absolute inset-0 bg-red-600/0 group-hover:bg-red-600/10 transition duration-500"></div>

                {/* LinkedIn Icon */}
                <a
                  href={member.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute bottom-4 right-4 bg-black/80 border border-gray-700 p-2 opacity-0 group-hover:opacity-100 transition"
                >
                  <Linkedin size={18} className="text-red-500" />
                </a>
              </div>

              {/* Info */}
              <div className="p-6">
                <h3 className="text-lg font-semibold mb-1">
                  {member.name}
                </h3>
                <p className="text-gray-400 text-sm">
                  {member.role}
                </p>
              </div>

            </div>
          ))}

        </div>
      </div>
    </section>
  );
}
