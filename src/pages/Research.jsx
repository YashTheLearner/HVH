import React from "react"
import { Shield, Activity, Wind, Microscope, FileText, Download} from "lucide-react";
import CertCard from "../components/CertCard";

export default function Research() {
    const certifications = [
  { code: "ECE 22.06", label: "European Standard" },
  { code: "DOT FMVSS 218", label: "US Standard" },
  { code: "Snell M2020", label: "Premium Racing Standard" },
  { code: "FIM", label: "Motorsport Homologation" },
  { code: "ISI", label: "Indian Standard" },
];
    const publications = [
    {
      title:
        "Impact Absorption Dynamics in Multi-Layer Composite Helmets",
      category: "Materials Science",
      description:
        "Comprehensive study on energy dissipation characteristics of advanced composite materials under high-impact scenarios.",
      tag: "ECE 22.06 Compliant",
      date: "December 2024",
    },
    {
      title: "Aerodynamic Optimization for Motorsport Helmets",
      category: "Aerodynamics",
      description:
        "CFD analysis and wind tunnel testing results for reducing drag and improving stability at high speeds.",
      tag: "FIM Homologated",
      date: "November 2024",
    },
    {
      title:
        "Ventilation System Efficiency in Tropical Climates",
      category: "Thermal Management",
      description:
        "Research on optimizing airflow patterns for rider comfort in high-temperature, high-humidity conditions.",
      tag: "Tested in Indian Conditions",
      date: "October 2024",
    },
    {
      title: "Advanced EPS Liner Technologies",
      category: "Impact Protection",
      description:
        "Development of multi-density EPS configurations for superior energy absorption across impact velocities.",
      tag: "DOT & Snell Certified",
      date: "September 2024",
    },
    {
      title: "Carbon Fiber Shell Manufacturing Processes",
      category: "Manufacturing",
      description:
        "Optimizing autoclave curing cycles for maximum strength-to-weight ratios in helmet shells.",
      tag: "ISO 9001:2015",
      date: "August 2024",
    },
    {
      title:
        "Visor Optical Clarity and Anti-Fog Technologies",
      category: "Visibility",
      description:
        "Testing various coating technologies to maintain optimal visibility in diverse weather conditions.",
      tag: "Class 1 Optical Quality",
      date: "July 2024",
    },
  ];
    const tests = [
    {
      icon: Shield,
      title: "Impact Testing",
      desc: "Multiple impact angles and velocities",
      highlight: "500+ tests conducted",
    },
    {
      icon: Activity,
      title: "Penetration Testing",
      desc: "Sharp object resistance analysis",
      highlight: "200+ tests conducted",
    },
    {
      icon: Wind,
      title: "Aerodynamic Testing",
      desc: "Wind tunnel and CFD simulations",
      highlight: "100+ hours of testing",
    },
    {
      icon: Microscope,
      title: "Material Analysis",
      desc: "Microscopic and chemical testing",
      highlight: "300+ samples analyzed",
    },
  ];
    return (
        <>
            <section className="text-white bg-black py-32">
                <div className="mx-auto max-w-4xl px-6 text-center">

                    <h1 className="text-5xl md:text-6xl font-semibold mb-6">
                        Research & Innovation
                    </h1>

                    <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
                        Science-backed safety through rigorous testing and continuous innovation
                    </p>

                </div>
            </section>
            <section className="bg-black text-white py-20 px-6">
      <div className="max-w-7xl mx-auto text-center">
        {/* Heading */}
        <h2 className="text-4xl font-bold mb-4">Testing Methodology</h2>
        <p className="text-gray-400 max-w-2xl mx-auto mb-14">
          Our comprehensive testing protocol ensures every helmet meets the
          highest safety standards
        </p>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {tests.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="group bg-[#0b0b0b] border border-gray-800 p-8 rounded-xl hover:border-red-600 transition-all duration-300 hover:shadow-[0_0_25px_rgba(255,0,0,0.2)]"
              >
                {/* Icon */}
                <div className="mb-6 flex justify-start">
                  <Icon
                    size={36}
                    className="text-red-600 group-hover:scale-110 transition-transform duration-300"
                  />
                </div>

                {/* Title */}
                <h3 className="text-xl font-semibold mb-3">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-gray-400 mb-4 text-sm">
                  {item.desc}
                </p>

                {/* Highlight */}
                <p className="text-red-600 font-medium text-sm">
                  {item.highlight}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>

    <section className="bg-black text-white py-20 px-6">
      <div className="max-w-7xl mx-auto text-center">
        {/* Heading */}
        <h2 className="text-4xl font-bold mb-4">
          Research Publications
        </h2>
        <p className="text-gray-400 max-w-2xl mx-auto mb-14">
          Download our latest research papers and technical documentation
        </p>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {publications.map((item, index) => (
            <div
              key={index}
              className="group bg-[#0b0b0b] border border-gray-800 rounded-xl p-8 hover:border-red-600 transition-all duration-300 hover:shadow-[0_0_25px_rgba(255,0,0,0.15)]"
            >
              {/* Top Row */}
              <div className="flex justify-between items-start mb-6">
                <FileText
                  size={28}
                  className="text-red-600 group-hover:scale-110 transition"
                />
                <span className="text-gray-500 text-sm">
                  {item.date}
                </span>
              </div>

              {/* Title */}
              <h3 className="text-lg font-semibold mb-3 leading-snug">
                {item.title}
              </h3>

              {/* Category */}
              <p className="text-red-600 text-sm mb-3">
                {item.category}
              </p>

              {/* Description */}
              <p className="text-gray-400 text-sm mb-6">
                {item.description}
              </p>

              {/* Bottom Row */}
              <div className="flex justify-between items-center border-t border-gray-800 pt-4">
                <span className="text-gray-500 text-xs">
                  {item.tag}
                </span>

                <button className="flex items-center gap-2 text-red-600 text-sm font-medium hover:underline">
                  <Download size={16} />
                  Download PDF
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

     <section className="bg-[#0a0a0a] py-20 px-40 flex flex-col items-center min-h-80">
      {/* Header */}
      <div className="text-center text-white mb-14">
        <h2 className="text-4xl font-bold mb-4">
          Certifications &amp; Standards
        </h2>
        <p className="text-gray-400 max-w-2xl mx-auto mb-14">
            Meeting and exceeding international safety requirements
        </p>
      </div>

      {/* Cards */}
      <div className="flex flex-wrap gap-4 justify-between w-full">
        {certifications.map((cert) => (
          <CertCard key={cert.code} cert={cert} />
        ))}
      </div>
    </section>
        </>
    )
}