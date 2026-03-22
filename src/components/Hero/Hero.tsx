"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const slides = [
  {
    image: "/Images/slide-01.jpg",
    title: "Transform Your Garden ",
    desc: "Premium eco-friendly garden products",
  },
  {
    image: "/Images/slide-02.jpg",
    title: "Nature Meets Comfort ",
    desc: "Beautiful outdoor furniture collections",
  },
  {
    image: "/Images/slide-03a.jpg",
    title: "Build Your Green Space ",
    desc: "Stylish and sustainable designs",
  },
];

export default function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 4000); // 3s stay + ~1s animation

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative h-[90vh] overflow-hidden">

      <div className="relative w-full h-full flex">

        {slides.map((slide, i) => (
          <motion.div
            key={i}
            className="absolute w-full h-full"
            initial={{ x: "100%" }} // start from right
            animate={{
              x: i === index ? "0%" : "-100%", // center or left
            }}
            transition={{
              duration: 0.8,
              ease: "easeInOut",
            }}
          >
            {/* Image */}
            <Image
              src={slide.image}
              alt="hero"
              fill
              priority={i === 0}
              className="object-cover"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/40" />

            {/* Content */}
            <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">

              <motion.h1
                className="text-4xl md:text-6xl font-extrabold text-white"
                initial={{ opacity: 0, y: 30 }}
                animate={{
                  opacity: i === index ? 1 : 0,
                  y: i === index ? 0 : 30,
                }}
                transition={{ duration: 0.6 }}
              >
                {slide.title}
              </motion.h1>

              <motion.p
                className="mt-4 text-gray-200 text-lg"
                initial={{ opacity: 0 }}
                animate={{ opacity: i === index ? 1 : 0 }}
              >
                {slide.desc}
              </motion.p>

              <motion.button
                className="mt-6 bg-yellow-400 text-green-900 px-8 py-3 rounded-full font-bold hover:scale-105 transition"
                initial={{ opacity: 0 }}
                animate={{ opacity: i === index ? 1 : 0 }}
              >
                Shop Now
              </motion.button>

            </div>
          </motion.div>
        ))}

      </div>

      {/* Dots */}
      <div className="absolute bottom-6 w-full flex justify-center gap-2">
        {slides.map((_, i) => (
          <div
            key={i}
            className={`h-2 w-2 rounded-full ${
              i === index ? "bg-yellow-400" : "bg-white/50"
            }`}
          />
        ))}
      </div>

    </section>
  );
}
