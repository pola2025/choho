"use client";

import { useState, useEffect } from "react";
import { WeatherBadge } from "./WeatherBadge";

// 겨울 시즌 (여름 사진: /images/summer/webp/dsc05705·05685·05689·05704·05683)
const heroImages = [
  "https://pub-a9d6e869ce90467d9e8967240133a847.r2.dev/hero/dsc08362.webp",
  "https://pub-a9d6e869ce90467d9e8967240133a847.r2.dev/hero/dsc08370.webp",
  "https://pub-a9d6e869ce90467d9e8967240133a847.r2.dev/hero/dsc08371.webp",
  "https://pub-a9d6e869ce90467d9e8967240133a847.r2.dev/hero/dsc08373.webp",
  "https://pub-a9d6e869ce90467d9e8967240133a847.r2.dev/hero/dsc08376.webp",
];

export function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-[100svh] overflow-hidden">
      {/* Background Images with Crossfade */}
      {heroImages.map((image, index) => (
        <div
          key={image}
          className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${index === currentIndex ? "opacity-100" : "opacity-0"}`}
          style={{ backgroundImage: `url(${image})` }}
        />
      ))}

      {/* 실시간 날씨 (기상청 실황) */}
      <WeatherBadge />

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}
