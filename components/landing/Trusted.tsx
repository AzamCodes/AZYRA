'use client'
// import React from 'react';
// import useEmblaCarousel from 'embla-carousel-react';
// import Autoplay from 'embla-carousel-autoplay';
// import Image from 'next/image';

// const Trusted = () => {
//  const [emblaRef] = useEmblaCarousel(
//     {
//       loop: true,
//       dragFree: true,
//       align: 'start',
//       // Slower base speed (default is 1)
//       speed: 0.5, // 50% speed = smooth & professional
//     },
//     [
//       Autoplay({
//         delay: 2500,           // Pause between auto-advances (ms)
//         stopOnInteraction: false,
//         stopOnMouseEnter: true,
//         playOnInit: true,
//         // This controls how long it takes to scroll one slide
//         jump: false,           // Smooth scroll, not jump
//       }),
//     ]
//   );

//   // Replace with your actual logo filenames (in public/logos/)
//   const logos = [
//     'logo1.svg',
//     'logo2.svg',
//     'logo3.svg',
//     'logo4.svg',
//     'logo5.svg',
//     'logo6.svg',
//     'logo7.svg',
//     'logo8.svg',
//   ];

//   // Triple for seamless infinite scroll
//   const extendedLogos = [...logos, ...logos, ...logos];

//   return (
//     <section className="py-16 bg-gray-50">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
//         <h4 className="text-2xl font-semibold text-gray-900 mb-10">
//           Trusted By 5000+ Teams
//         </h4>

//         <div className="overflow-hidden" ref={emblaRef}>
//           <div className="flex">
//             {extendedLogos.map((logo, index) => (
//               <div
//                 key={`${logo}-${index}`}
//                 className="flex-shrink-0 w-1/2 sm:w-1/3 md:w-1/4 lg:w-1/5 px-4 md:px-6"
//               >
//                 <div className="flex items-center justify-center h-16 md:h-20">
//                   <Image
//                   fill
//                     src={`/logos/${logo}`}
//                     alt={`Company logo ${index % logos.length + 1}`}
//                     className="max-h-full max-w-full object-contain filter grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all duration-300 hover:scale-105"
//                   />
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Trusted;
'use client';

import React from 'react';
import Image from 'next/image';
import useEmblaCarousel from 'embla-carousel-react';
import AutoScroll from 'embla-carousel-auto-scroll';

const Trusted = () => {
  // -----------------------------------------------------------------
  // 1. Embla + AutoScroll (official docs)
  // -----------------------------------------------------------------
  const [emblaRef] = useEmblaCarousel(
    {
      loop: true,               // infinite loop
      dragFree: false,          // disable manual drag
      watchDrag: false,         // completely ignore pointer events
      containScroll: 'trimSnaps',
      align: 'start',
    },
    [
      AutoScroll({
        playOnInit: true,
        stopOnInteraction: false,
        stopOnMouseEnter: false,
        speed: 0.5,             // 0.1 – 2.0  (lower = slower)
      }),
    ]
  );

  // -----------------------------------------------------------------
  // 2. Logos – put your SVGs in public/logos/
  // -----------------------------------------------------------------
  const baseLogos = [
    'logo1.svg',
    'logo2.svg',
    'logo3.svg',
    'logo4.svg',
    'logo5.svg',
    'logo6.svg',
    'logo7.svg',
    'logo8.svg',
  ];

  // Triple the array → seamless visual loop (Embla handles the real loop)
  const logos = [...baseLogos, ...baseLogos, ...baseLogos];

  // -----------------------------------------------------------------
  // 3. JSX
  // -----------------------------------------------------------------
  return (
    <section className="py-16 bg-gray-50 border-t border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <h4 className="text-center text-xl font-sato font-bold text-gray-600 tracking-widest uppercase mb-12">
          Trusted by 5000+ Leading Companies
        </h4>

        {/* ---- Fade container ---- */}
        <div className="relative">
          {/* ---- Carousel viewport ---- */}
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex">
              {logos.map((logo, i) => (
                <div
                  key={`${logo}-${i}`}
                  className="flex-shrink-0 w-1/2 sm:w-1/3 md:w-1/4 lg:w-1/5 px-6"
                >
                  {/* Fixed-height wrapper required for next/image fill */}
                  <div className="relative h-14 flex items-center justify-center">
                    <Image
                      src={`/logos/${logo}`}
                      alt={logo.replace('.svg', '')}
                      fill
                      className="object-contain filter grayscale opacity-60"
                      sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, 20vw"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ---- Left fade ---- */}
          <div
            className="pointer-events-none absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-gray-50 to-transparent"
            aria-hidden="true"
          />

          {/* ---- Right fade ---- */}
          <div
            className="pointer-events-none absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-gray-50 to-transparent"
            aria-hidden="true"
          />
        </div>
      </div>
    </section>
  );
};

export default Trusted;