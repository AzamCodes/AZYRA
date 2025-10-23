// import Image from 'next/image'
// import React from 'react'

// const TestimonialCard = () => {
//   return (
//     <div className='border p-3.5 w-[70%] h-[380px] rounded-4xl'>
//       <div className='flex justify-center w-full h-full gap-0'>
//         {/* Image container */}
//         <div className="w-[40%] h-full relative"> {/* ← Add w-1/2 or specific width */}
//           <Image
//             alt="testimonial"
//             src="/test.jpg"
//             fill
//             className="rounded-3xl"
//             style={{ objectFit: 'cover' }}
//           />
//         </div>
    
//         {/* Text content */}
//         <div className='pl-16 flex flex-col py-12 justify-between w-[80%]'>
//           <h1 className='text-3xl font-semibold'>
//             Best platform for managing a multi-subscription model for AI tools that's easy to use.
//           </h1>
//           <div>
//             <h3 className='font-bold text-xl'>Rafid Anmon</h3>
//             <span>Product designer at Google</span>
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default TestimonialCard


import Image from 'next/image';
import React from 'react';

type Props = {
  img: string;
  quote: string;
  name: string;
  role: string;
};

export default function TestimonialCard({ img, quote, name, role }: Props) {
  return (
    <div className="border p-3.5 w-full h-[380px] rounded-4xl overflow-hidden">
      <div className="flex h-full gap-0">
        {/* Image */}
        <div className="w-[40%] h-full relative">
          <Image
            src={img}
            alt={name}
            fill
            className="rounded-3xl"
            style={{ objectFit: 'cover' }}
          />
        </div>

        {/* Text */}
        <div className="w-[60%] pl-16 flex flex-col justify-between py-12">
          <h1 className="text-3xl font-semibold leading-tight">{quote}</h1>
          <div>
            <h3 className="font-bold text-xl">{name}</h3>
            <span className="text-gray-600">{role}</span>
          </div>
        </div>
      </div>
    </div>
  );
}