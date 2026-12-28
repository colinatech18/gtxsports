"use client";

import type { ReactNode } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

/* Carrossel mobile usado na home (cards de estatísticas e de benefícios).
   Mesma configuração do site oficial: 1 card por vez, 2 a partir de 550px. */
export function MobileCardsSwiper({ className, children }: { className: string; children: ReactNode[] }) {
  return (
    <Swiper
      className={className}
      modules={[Pagination]}
      slidesPerView={1}
      spaceBetween={16}
      pagination={{ clickable: true }}
      breakpoints={{ 550: { slidesPerView: 2 } }}
    >
      {children.map((child, i) => (
        <SwiperSlide key={i}>{child}</SwiperSlide>
      ))}
    </Swiper>
  );
}
