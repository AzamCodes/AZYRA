// import { MoveLeft, MoveRight } from 'lucide-react'
// import Image from 'next/image'
// import React from 'react'
// import TestimonialCard from './TestimonialCard'

// const TestimonialSection = () => {
//   return (
//     <div className='max-w-7xl min-h-screen font-sato mx-auto'>
//        <div className='flex items-center justify-between px-6 py-12'>
//          <div>
//             <h2>TRUSTED BY BUSINESSES</h2>
//             <p>Loved by thousands of Professionals all over the world</p>
//         </div>
//         <div className='flex gap-4'>
//             <span className='border px-3 rounded-full'>

//             <MoveLeft />
//             </span>
//             <span>

//             3 OF 9
//             </span>
//               <span className='border px-3 rounded-full'>

//             <MoveRight />
//             </span>
//         </div>
        
//        </div>
// <TestimonialCard/>


//     </div>
//   )
// }

// export default TestimonialSection
'use client';

import React, { useState, useEffect, useCallback } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { MoveLeft, MoveRight } from 'lucide-react';
import TestimonialCard from './TestimonialCard';

export default function TestimonialSection() {
  // -----------------------------------------------------------------
  // Embla Carousel – 80% visible + 20% peek of next
  // -----------------------------------------------------------------
  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: 'start',
      containScroll: 'trimSnaps',
      // Show 80% of slide + 20% of next slide
      // 100vw * 0.8 = 80vw per slide, gap adds a little spacing
    },
    []
  );

  // -----------------------------------------------------------------
  // Counter state
  // -----------------------------------------------------------------
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

  const updateCounter = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap() + 1);
  }, [emblaApi]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  const onInit = useCallback(() => {
    if (!emblaApi) return;
    setScrollSnaps(emblaApi.scrollSnapList());
    updateCounter();
  }, [emblaApi, updateCounter]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on('select', updateCounter);
    emblaApi.on('reInit', updateCounter);
    onInit();

    return () => {
      emblaApi.off('select', updateCounter);
    };
  }, [emblaApi, updateCounter, onInit]);

  // -----------------------------------------------------------------
  // Your testimonials (replace with real data)
  // -----------------------------------------------------------------
  const testimonials = [
    {
      img: '/test.jpg',
      quote: 'Best platform for managing a multi-subscription model for AI tools that\'s easy to use.',
      name: 'Rafid Anmon',
      role: 'Product designer at Google',
    },
    {
      img: '/test.jpg',
      quote: 'A game-changer for teams juggling dozens of SaaS tools.',
      name: 'Maya Patel',
      role: 'CTO at Stripe',
    },
    {
      img: '/test.jpg',
      quote: 'Saved us 30% on licensing costs in the first month.',
      name: 'Liam Chen',
      role: 'Finance Lead at Meta',
    },
    // Add more...
  ];

  const total = testimonials.length;

  return (
    // <section className=" min-h-screen w-full font-sato">
    //   {/* Header + Nav */}
    //   <div className="flex max-w-7xl mx-auto items-center justify-between px-6 py-12">
    //     <div>
    //       <h2 className="text-2xl font-bold">TRUSTED BY BUSINESSES</h2>
    //       <p className="text-gray-600">Loved by thousands of Professionals all over the world</p>
    //     </div>

    //     <div className="flex items-center gap-6">
    //       <button
    //         onClick={scrollPrev}
    //         className="border rounded-full py-1.5 px-5 hover:bg-gray-100 transition"
    //         aria-label="Previous"
    //       >
    //         <MoveLeft className="w-8 h-8" />
    //       </button>

    //       <span className="text-lg font-medium">
    //         {selectedIndex} OF {total}
    //       </span>

    //       <button
    //         onClick={scrollPrev}
    //         className="border rounded-full py-1.5 px-5 hover:bg-gray-100 transition"
    //         aria-label="Previous"
    //       >
    //         <MoveRight className="w-8 h-8" />
    //       </button>
    //     </div>
    //   </div>

    //   {/* Carousel */}
    //   <div className="overflow-hidden ml-[145px] w-full" ref={emblaRef}>
    //     <div className="flex gap-6 px-6">
    //       {testimonials.map((t, i) => (
    //         <div
    //           key={i}
    //           // 80vw width + gap = 20% peek of next
    //           className="flex-shrink-0 w-[80vw] sm:w-[80vw] md:w-[80vw] lg:w-[60vw]"
    //         >
    //           <TestimonialCard {...t} />
    //         </div>
    //       ))}
    //     </div>
    //   </div>
    // </section>
    <section className="min-h-screen w-full font-sato">
  {/* Header + Nav */}
  <div className="flex max-w-7xl mx-auto items-center justify-between px-6 py-12">
    <div>
      <h2 className="text-2xl font-bold">TRUSTED BY BUSINESSES</h2>
      <p className="text-gray-600">Loved by thousands of Professionals all over the world</p>
    </div>

    {/* NAVIGATION – FIXED */}
<div className="flex items-center gap-4 select-none">
  {/* LEFT */}
  <button
    onClick={scrollPrev}
    className="border rounded-full px-5 py-1.5 hover:bg-gray-100 transition-colors duration-200 focus:outline-none"
    aria-label="Previous testimonial"
  >
    <MoveLeft className="w-8 h-8" />
  </button>

  {/* COUNTER – FIXED WIDTH, NO SHIFT */}
  <span
    className="font-mono text-lg font-medium inline-block w-20 text-center"
    style={{ width: '5rem' }}   // 5rem = ~80px → plenty for "99 OF 99"
  >
    {String(selectedIndex).padStart(2, '0')} OF {String(total).padStart(2, '0')}
  </span>

  {/* RIGHT */}
  <button
    onClick={scrollNext}
    className="border rounded-full px-5 py-1.5 hover:bg-gray-100 transition-colors duration-200 focus:outline-none"
    aria-label="Previous testimonial"
  >
    <MoveRight className="w-8 h-8" />
  </button>
</div>
  </div>

  {/* CAROUSEL – ALIGNED & SMOOTH */}
  <div 
    className="overflow-hidden w-full" 
    ref={emblaRef}
    style={{ marginLeft: 'max(0px, calc((100% - 80vw - 35px) / 2))' }}
  >
    <div className="flex gap-6 px-6">
      {testimonials.map((t, i) => (
        <div
          key={i}
          className="flex-shrink-0 w-[80vw] md:w-[60vw]"
        >
          <TestimonialCard {...t} />
        </div>
      ))}
    </div>
  </div>
</section>
  );
}