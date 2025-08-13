'use client';

import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

const Navbar = () => {
  const logoRef = useRef(null);

  useEffect(() => {
    gsap.to(logoRef.current, {
      y: -15,
      duration: 3,
      ease: 'bounce.out',
      repeat: -1,
      yoyo: true,
    });
  }, []);

  const slides = [
    {
      image: 'https://prod-img.thesouledstore.com/public/theSoul/storage/mobile-cms-media-prod/banner-images/homepage_kLZial1.jpg?w=1314&dpr=1.0',
      leftText: 'MEMBER WEDNESDAYS',
      rightText: '25 LUCKY MEMBER ORDERS GET AN OFFICIAL HARRY POTTER CHESS SET FREE!',
      bottomText: 'OUR MEMBERSHIP CONCIERGE WILL NOTIFY WINNERS',
    },
    {
      image: 'https://prod-img.thesouledstore.com/public/theSoul/storage/mobile-cms-media-prod/banner-images/HOMEPAGE-7-copy_Fe8LQbX.jpg?w=1314&dpr=1.0',
      leftText: 'STYLE DROP',
      rightText: 'TRENDING OVERSIZED T-SHIRTS WORN BY YOUR FAVORITE ARTISTS',
      bottomText: 'LIMITED STOCK AVAILABLE',
    },
    {
      image: 'https://prod-img.thesouledstore.com/public/theSoul/storage/mobile-cms-media-prod/banner-images/homepage_copy_20_IefRLei.jpg?w=1314&dpr=1.0',
      leftText: 'EXCLUSIVE DROP',
      rightText: 'GET EARLY ACCESS TO OUR NEW COLLECTION BEFORE ANYONE ELSE',
      bottomText: 'MEMBERS GET PRIORITY',
    },
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <>
      {/* Navbar */}
      <nav className="flex items-center justify-between px-6 py-4 bg-white shadow-md">
        <div className="flex space-x-6">
          <a href="#" className="text-black font-semibold hover:text-red-500">MEN</a>
          <a href="#" className="text-black font-semibold hover:text-red-500">WOMEN</a>
          <a href="#" className="text-black font-semibold hover:text-red-500">SNEAKERS</a>
        </div>

        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-2">
            <img
              ref={logoRef}
              src="soul.png"
              alt="The Souled Store"
              className="h-12 w-29"
            />
          </div>

          <div className="relative w-64">
            <input
              type="text"
              placeholder="What are you looking for?"
              className="w-full border border-gray-300 rounded-full py-2 pl-4 pr-10 focus:outline-none"
            />
            <button className="absolute right-2 top-2 text-gray-500">🔍</button>
          </div>
        </div>

        <div className="flex space-x-6 text-xl">
          <a href="#" title="Location">📍</a>
          <a href="#" title="Profile">👤</a>
          <a href="#" title="Favorites">❤️</a>
          <a href="#" title="Cart">🛒</a>
        </div>
      </nav>

      {/* Carousel */}
      <div className="relative w-full h-[500px] overflow-hidden">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === current ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img
              src={slide.image}
              alt="Carousel Slide"
              className="w-full h-full object-cover"
            />
            <div className="absolute top-1/3 left-8 text-white text-3xl font-bold drop-shadow-lg">
              {slide.leftText}
            </div>
            <div className="absolute top-1/3 right-8 text-white text-xl font-semibold max-w-md text-right drop-shadow-lg">
              {slide.rightText}
            </div>
            <div className="absolute bottom-8 w-full text-center text-white text-sm font-medium drop-shadow-lg">
              {slide.bottomText}
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default Navbar;
