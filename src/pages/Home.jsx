import React from "react";
import {
    ShieldCheck,
    Zap,
    Award,
    Users,
} from "lucide-react";
import bikes from "../assets/bikes.jpg"
import bg1 from "../assets/bg1.jpg"

export default function Home() {
    const stats = [
        {
            icon: ShieldCheck,
            value: "100+",
            title: "Tests",
            subtitle: "Safety Tested",
        },
        {
            icon: Zap,
            value: "50+",
            title: "Patents",
            subtitle: "Innovation",
        },
        {
            icon: Award,
            value: "10+",
            title: "Standards",
            subtitle: "Certifications",
        },
        {
            icon: Users,
            value: "25+",
            title: "Experts",
            subtitle: "Team Size",
        },
    ];
    const research = [
        {
            title: "Impact Testing",
            description:
                "Advanced simulation and real-world impact testing protocols",
            image: "/img1.jpg",
        },
        {
            title: "Material Science",
            description:
                "Pioneering lightweight composites and energy-absorbing materials",
            image: "/img2.jpg",
        },
        {
            title: "Safety Standards",
            description:
                "Exceeding international safety certifications and protocols",
            image: "/img3.jpg",
        },
    ];
    return (
        <>
            <section className="relative flex min-h-[80vh] items-center justify-center bg-black text-white overflow-hidden">
                {/* Background Image */}
                <div
                    className="absolute inset-0 bg-cover bg-center opacity-30"
                    style={{ backgroundImage: `url(${bg1})` }}
                />


                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-black/70" />


                {/* Content */}
                <div className="relative z-10 max-w-4xl px-6 text-center">


                    <h1 className="text-4xl font-bold leading-tight md:text-6xl">
                        Engineering Safety.<br />
                        <span className="text-red-500">Driven by Research.</span>
                    </h1>


                    <p className="mx-auto mt-6 max-w-2xl text-gray-300">
                        India's pioneering helmet brand combining motorsport innovation with
                        cutting-edge safety technology.
                    </p>


                    <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                        <button className="flex items-center gap-2 bg-red-600 px-6 py-3 font-medium hover:bg-red-700 transition">
                            Explore Research <span>→</span>
                        </button>
                        <button className="flex items-center gap-2 border border-gray-500 px-6 py-3 font-medium hover:bg-white hover:text-black transition">
                            Meet the Team <span>→</span>
                        </button>
                    </div>
                </div>
            </section>

            <section className="bg-black py-20">
                <div className="mx-auto max-w-7xl">
                    <div className="grid grid-cols-1  text-center sm:grid-cols-2 lg:grid-cols-4">
                        {stats.map((stat, index) => {
                            const Icon = stat.icon;
                            return (
                                <div key={index} className="space-y-3">
                                    <Icon className="mx-auto h-15 w-auto text-red-500" />
                                    <h3 className="text-3xl font-semibold text-white">
                                        {stat.value}
                                    </h3>
                                    <p className="text-sm text-gray-400">{stat.title}</p>
                                    <p className="text-sm font-medium text-white">
                                        {stat.subtitle}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            <section className="relative bg-black py-24 text-white">
                <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 md:grid-cols-2">

                    {/* Text Content */}
                    <div>
                        <h2 className="text-4xl font-bold md:text-5xl">
                            Why HVH Exists
                        </h2>

                        <p className="mt-6 leading-relaxed text-gray-300">
                            Founded on the principle that every rider deserves world-class
                            protection, HVH Helmets emerged from a gap in the Indian market for
                            research-driven safety equipment.
                        </p>

                        <p className="mt-6 leading-relaxed text-gray-300">
                            We're not just manufacturers—we're engineers, researchers, and
                            motorsport enthusiasts committed to pushing the boundaries of helmet
                            safety technology.
                        </p>

                        <a
                            href="#"
                            className="mt-8 inline-flex items-center gap-2 text-red-500 transition hover:text-red-400"
                        >
                            Learn More About HVH <span>→</span>
                        </a>
                    </div>

                    {/* Image */}
                    <div className="relative h-full w-full overflow-hidden">
                        <img
                            src={bikes}
                            alt="HVH Motorsports"
                            className="h-full w-full object-cover"
                        />

                        {/* Black gradient: bottom → top */}
                        <div className="absolute inset-0 bg-linera-to-t from-black via-black/40 to-transparent" />
                    </div>
                </div>
            </section>

            <section className="bg-black py-15 text-white">
                <div className="mx-auto max-w-7xl px-6">
                    {/* Heading */}
                    <div className="mb-16 text-center">
                        <h2 className="text-4xl font-bold md:text-5xl">
                            Research & Innovation
                        </h2>
                        <p className="mx-auto mt-4 max-w-3xl text-gray-400">
                            Every HVH helmet is backed by rigorous testing and cutting-edge
                            research in impact dynamics, materials science, and aerodynamics.
                        </p>
                    </div>

                    {/* Cards */}
                    <div className="grid gap-8 md:grid-cols-3">
                        {research.map((item, index) => (
                            <div
                                key={index}
                                className="group overflow-hidden border border-gray-800 bg-linear-to-b from-gray-900/40 to-black transition hover:border-red-600"
                            >
                                {/* Image */}
                                <div className="relative h-56 overflow-hidden">
                                    <img
                                        src={item.image}
                                        alt={item.title}
                                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                    <div className="absolute inset-0 bg-black/40" />
                                </div>

                                {/* Content */}
                                <div className="p-6">
                                    <h3 className="text-lg font-semibold">{item.title}</h3>
                                    <p className="mt-3 text-sm text-gray-400">
                                        {item.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* CTA */}
                    <div className="mt-16 text-center">
                        <button className="inline-flex items-center gap-2 border border-gray-600 px-6 py-3 text-sm font-medium transition hover:border-white hover:bg-white hover:text-black">
                            View All Research <span>→</span>
                        </button>
                    </div>
                </div>
            </section>

            <section className="relative bg-black py-32 text-white border-t border-gray-800 bg-linear-to-b from-zinc-950 to-black">
                {/* Subtle radial glow */}
                <div className="pointer-events-none absolute inset-0 bg-" />


                <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
                    <h2 className="text-4xl font-bold md:text-5xl">Join the HVH Mission</h2>


                    <p className="mx-auto mt-6 max-w-2xl text-gray-300">
                        We're always looking for talented engineers, researchers, and
                        passionate individuals to join our team..
                    </p>


                    <button className="mt-10 inline-flex items-center gap-2 bg-red-600 px-8 py-4 font-medium hover:bg-red-700 transition">
                        Get in Touch <span>→</span>
                    </button>
                </div>
            </section>
        </>
    )
}