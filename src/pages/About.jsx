import React from "react"
import bikes from "../assets/bikes.jpg"
import { Eye, Heart, TrendingUp, Target } from "lucide-react";

export default function About() {
    const values = [
        {
            icon: Heart,
            title: "Safety First",
            desc: "No compromise on protection. Every design decision prioritizes rider safety above all else.",
        },
        {
            icon: TrendingUp,
            title: "Innovation",
            desc: "Continuous improvement through research, testing, and embracing cutting-edge technology.",
        },
        {
            icon: Target,
            title: "Transparency",
            desc: "Open about our testing methods, materials, and certifications. Trust through honesty.",
        },
    ];
    const features = [
    {
      number: "01",
      title: "Research-Driven",
      desc: "Every product backed by extensive testing and data analysis",
    },
    {
      number: "02",
      title: "Indian Engineering",
      desc: "Designed and developed in India for Indian conditions",
    },
    {
      number: "03",
      title: "Global Standards",
      desc: "Meeting and exceeding international safety certifications",
    },
    {
      number: "04",
      title: "Expert Team",
      desc: "Led by engineers, researchers, and motorsport professionals",
    },
  ];
    return (
        <>
            <section className="bg-black text-white py-20">

                
                <div className="mx-auto max-w-7xl px-6 grid md:grid-cols-2 gap-16 items-center">

                    {/* Left Content */}
                    <div>
                        <h2 className="text-4xl font-semibold mb-6">Our Story</h2>

                        <p className="text-gray-300 leading-relaxed mb-6">
                            HVH Helmets was born from a simple observation: the Indian market
                            lacked truly research-driven, performance-oriented safety equipment
                            that could match international standards while understanding local
                            needs.
                        </p>

                        <p className="text-gray-300 leading-relaxed mb-6">
                            Founded by a team of engineers and motorsport enthusiasts, we set
                            out to create helmets that don't just meet safety standards — they
                            redefine them. Every product we develop undergoes rigorous testing,
                            incorporating learnings from real-world motorsport conditions and
                            cutting-edge materials research.
                        </p>

                        <p className="text-gray-300 leading-relaxed">
                            Today, HVH stands as a testament to what Indian engineering can
                            achieve when passion meets precision. We're not just building
                            helmets; we're building a culture of safety consciousness backed by
                            scientific rigor.
                        </p>
                    </div>

                    {/* Right Image */}
                    <div className="w-full">
                        <img
                            src={bikes}
                            alt="Riders"
                            className="w-full h-112.5 object-cover"
                        />
                    </div>

                </div>
            </section>

            <section className="bg-black py-24">
                <div className="mx-auto max-w-6xl px-6 grid md:grid-cols-2 gap-12">

                    {/* Vision Card */}
                    <div className="bg-[#0b0f14] border border-gray-800 p-10">
                        <Eye className="text-red-500 mb-6" size={32} />

                        <h3 className="text-2xl font-semibold text-white mb-4">
                            Our Vision
                        </h3>

                        <p className="text-gray-400 leading-relaxed text-[15px]">
                            To establish HVH Helmets as India’s leading safety technology
                            brand, recognized globally for innovation, research excellence,
                            and unwavering commitment to rider protection.
                        </p>
                    </div>

                    {/* Mission Card */}
                    <div className="bg-[#0b0f14] border border-gray-800 p-10">
                        <Target className="text-red-500 mb-6" size={32} />

                        <h3 className="text-2xl font-semibold text-white mb-4">
                            Our Mission
                        </h3>

                        <p className="text-gray-400 leading-relaxed text-[15px]">
                            To design and manufacture world-class helmets through continuous
                            research, rigorous testing, and a deep understanding of rider
                            needs—making premium safety accessible to every Indian motorcyclist.
                        </p>
                    </div>

                </div>
            </section>

            <section className="bg-black py-28 text-white">
                <div className="mx-auto max-w-7xl px-6">

                    {/* Section Header */}
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-semibold mb-4">
                            Our Core Values
                        </h2>
                        <p className="text-gray-400 text-sm">
                            These principles guide every decision we make, from design to delivery
                        </p>
                    </div>

                    {/* Cards */}
                    <div className="grid md:grid-cols-3 gap-10">
                        {values.map((value, index) => {
                            const Icon = value.icon;

                            return (
                                <div
                                    key={index}
                                    className="bg-[#0b0f14] border border-gray-800 p-10 transition duration-300 hover:border-red-500 hover:-translate-y-1"
                                >
                                    <Icon className="text-red-500 mb-6" size={32} />

                                    <h3 className="text-xl font-semibold mb-4">
                                        {value.title}
                                    </h3>

                                    <p className="text-gray-400 text-[15px] leading-relaxed">
                                        {value.desc}
                                    </p>
                                </div>
                            );
                        })}
                    </div>

                </div>
            </section>
             <section className="bg-black py-28 text-white">
      <div className="mx-auto max-w-7xl px-6">

        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-semibold mb-4">
            Why Choose HVH
          </h2>
          <p className="text-gray-400 text-sm">
            What sets us apart in the helmet manufacturing industry
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-4 gap-8">
          {features.map((item, index) => (
            <div
              key={index}
              className="bg-[#0b0f14] border border-gray-800 p-8 transition-all duration-300 hover:border-red-500 hover:-translate-y-1"
            >
              {/* Large Number */}
              <h3 className="text-4xl font-light text-red-900 mb-6 tracking-wider">
                {item.number}
              </h3>

              {/* Title */}
              <h4 className="text-lg font-semibold mb-3">
                {item.title}
              </h4>

              {/* Description */}
              <p className="text-gray-400 text-sm leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
        </>
    )
}