"use client";

import { useEffect, useState } from "react";

export default function HydrangeaBackground() {
  const [petals, setPetals] = useState<Array<{ id: number; left: number; delay: number; duration: number }>>([]);

  useEffect(() => {
    // 生成飘落的花瓣
    const newPetals = Array.from({ length: 12 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 8,
      duration: 8 + Math.random() * 6,
    }));
    setPetals(newPetals);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* 绣球花 SVG 背景装饰 */}
      <svg
        className="absolute top-0 right-0 w-64 h-64 opacity-20"
        viewBox="0 0 200 200"
      >
        <defs>
          <radialGradient id="hydrangea1" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#E8D5E0" />
            <stop offset="100%" stopColor="#D5E0E8" />
          </radialGradient>
        </defs>
        {/* 绣球花圆形花朵 */}
        {[...Array(8)].map((_, i) => (
          <circle
            key={i}
            cx={100 + Math.cos((i * Math.PI) / 4) * 40}
            cy={100 + Math.sin((i * Math.PI) / 4) * 40}
            r="25"
            fill="url(#hydrangea1)"
            opacity="0.6"
          />
        ))}
        <circle cx="100" cy="100" r="35" fill="url(#hydrangea1)" opacity="0.8" />
      </svg>

      <svg
        className="absolute bottom-0 left-0 w-48 h-48 opacity-15"
        viewBox="0 0 200 200"
      >
        {[...Array(6)].map((_, i) => (
          <circle
            key={i}
            cx={100 + Math.cos((i * Math.PI) / 3) * 35}
            cy={100 + Math.sin((i * Math.PI) / 3) * 35}
            r="20"
            fill="#D5E0E8"
            opacity="0.5"
          />
        ))}
        <circle cx="100" cy="100" r="30" fill="#E8D5E0" opacity="0.6" />
      </svg>

      <svg
        className="absolute top-1/3 left-0 w-32 h-32 opacity-10"
        viewBox="0 0 100 100"
      >
        {[...Array(5)].map((_, i) => (
          <circle
            key={i}
            cx={50 + Math.cos((i * Math.PI * 2) / 5) * 20}
            cy={50 + Math.sin((i * Math.PI * 2) / 5) * 20}
            r="12"
            fill="#B8A9C9"
            opacity="0.4"
          />
        ))}
        <circle cx="50" cy="50" r="15" fill="#E8D5E0" opacity="0.5" />
      </svg>

      {/* 飘落的花瓣 */}
      {petals.map((petal) => (
        <div
          key={petal.id}
          className="petal"
          style={{
            left: `${petal.left}%`,
            animationDelay: `${petal.delay}s`,
            animationDuration: `${petal.duration}s`,
          }}
        >
          <svg width="20" height="20" viewBox="0 0 20 20">
            <ellipse cx="10" cy="10" rx="8" ry="5" fill="#E8D5E0" opacity="0.6" />
            <ellipse cx="10" cy="10" rx="6" ry="3" fill="#D5E0E8" opacity="0.4" />
          </svg>
        </div>
      ))}
    </div>
  );
}
