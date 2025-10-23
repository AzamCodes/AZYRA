import { CloudUpload, Share2, UserRoundCog } from 'lucide-react'
import React from 'react'

const Why = () => {
  return (
    <div className={` max-w-7xl  mx-auto min-h-auto px-6 py-20 flex flex-col items-center gap-6`}>
        <div className='text-center font-sato  text-[48px] leading-[60px] font-bold tracking-tight'>
          Transform your business with <br/>
          <span className='font-normal'>AI-powered automation</span>
        </div>
        <div className='flex items-center justify-center w-full'>

        <p className='text-[18px] w-[76%]  text-center leading-[24px]'>Set up your AI chatbots effortlessly and start saving time and resources immediately. Here&apos;s how we help you get there.</p>
     
        </div>
         <div>
        <button className='mt-3 rounded-full bg-gradient-to-r from-purple-600 to-blue-500 px-8 py-3 text-sm font-semibold text-white hover:opacity-90 transition'>
          AI Copilots trained on your data
        </button>
      </div>
    <div className='grid grid-cols-1 sm:grid-cols-3 gap-8 mt-[10%] sm:place-content-center'>
  {/* Column 1 */}
  <div className='flex gap-3  border-b sm:border-b-0 sm:border-r border-gray-200 pb-6 sm:pb-0 sm:pr-8'>
    <div className='flex-shrink-0'>
      <CloudUpload className="w-6 h-6 text-blue-600" />
    </div>
    <div className='flex flex-col gap-1.5'>
      <h3 className='text-[18px] leading-[28px] font-sans font-semibold'>Import Resources</h3>
      <p className='text-[16px] leading-[24px] font-sans text-gray-700'>
        Upload documents or sync websites and Google Drive folders instantly. Add as many as you like, in any language.
      </p>
    </div>
  </div>

  {/* Column 2 */}
  <div className='flex gap-3  border-b sm:border-b-0 sm:border-r border-gray-200 pb-6 sm:py-0 sm:px-8'>
    <div className='flex-shrink-0'>
      <UserRoundCog className="w-6 h-6 text-green-600" />
    </div>
    <div className='flex flex-col gap-1.5'>
      <h3 className='text-[18px] leading-[28px] font-sans font-semibold'>Customize & Refine</h3>
      <p className='text-[16px] leading-[24px] font-sans text-gray-700'>
        Personalize every aspect of your chatbot, from visual style to conversational logic. No coding required.
      </p>
    </div>
  </div>

  {/* Column 3 */}
  <div className='flex gap-3 pt-0  sm:pt-0 sm:pl-8'>
    <div className='flex-shrink-0'>
      <Share2 className="w-6 h-6 text-purple-600" />
    </div>
    <div className='flex flex-col gap-1.5'>
      <h3 className='text-[18px] leading-[28px] font-sans font-semibold'>Deploy & Analyze</h3>
      <p className='text-[16px] leading-[24px] font-sans text-gray-700'>
        Embed on your site or share via link. Monitor performance with in-depth analytics to continually improve user satisfaction.
      </p>
    </div>
  </div>
</div>
    </div>
  )
}

export default Why