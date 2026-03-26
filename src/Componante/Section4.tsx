import Abtalna from "../assets/image.png"

function Section4() {
    
    return(
        <>
        <section id="section4" className=" bg-[radial-gradient(oklch(0.45_0.07_175.63)_1px,transparent_1px)] [background-size:60px_60px]  bg-[oklch(0.28_0.03_194.47)] grid md:grid-cols-2 grid-cols-1 md:p-16 p-8">
        <div className="text-white mt-16">
            <h1 className="md:text-7xl text-4xl font-bold mb-10 flex justify-center md:justify-start ">منظومة أبطالنا</h1>
            <h2 className="md:text-3xl text-xl text-gray-300 mb-10 flex justify-center text-center md:text-right md:justify-start">منصة أبطالنا هي أول منصة إحترافية تعمل على توحيد مجتمع السائقين والمناديب في مكان واحد.</h2>
            <div className="flex justify-center md:justify-start">
            <button className="bg-[#dc2f3e]  shadow-[0_10px_30px_-7px_rgba(230,57,70,0.6)] py-3 px-8 rounded-lg flex items-center gap-1 cursor-pointer hover:-translate-y-0.5 hover:bg-[#b32f3a] hover:shadow-[0_10px_30px_-5px_rgba(230,57,70,0.6)] transition-all duration-300 group  justify-center md:justify-start">
                   <h2>محتاج بطل لشركتي</h2> 
                   <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-left w-5 h-5 group-hover:-translate-x-1 transition-transform " aria-hidden="true"><path d="m12 19-7-7 7-7"></path><path d="M19 12H5"></path></svg>
                </button>
                </div>
        </div>

       
         <div className="flex flex-col items-center md:mr-20 p-28">
        <div className="relative w-70 h-70 flex items-center justify-center">
            <svg  className="absolute w-full h-full">

                <defs>
<linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="0%">
  <stop offset="0%" stopColor="transparent" stopOpacity="0.6"/>
  <stop offset="50%" stopColor="#ff3142" stopOpacity="0.6"/>

  <animateTransform 
                    attributeName="gradientTransform" 
                    type="rotate" 
                    from="0 0.5 0.5" 
                    to="360 0.5 0.5" 
                    dur="10s" 
                    repeatCount="indefinite" />
</linearGradient>

</defs>

<circle
cx="50%"
cy="50%"
r="45%"
fill="none"
stroke="url(#grad1)"
strokeWidth="3"
className="ant-line"
/>

<circle
cx="50%"
cy="50%"
r="30%"
fill="none"
stroke="#ff3142"
strokeWidth="30"
strokeOpacity=".1"
/>

</svg>

<div className="absolute w-[90%] h-[90%] animate-[spin_10s_linear_infinite] text-white">
    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-red-500 rounded-full flex items-center justify-center shadow-[0_0_15px_#ff3142] ">
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-users w-5 h-5" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><path d="M16 3.128a4 4 0 0 1 0 7.744"></path><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><circle cx="9" cy="7" r="4"></circle></svg>
    </div>
  </div>

  <div className="absolute w-[90%] h-[90%] animate-[spin_20s_linear_infinite_reverse] text-white">
    <div className="absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center shadow-[0_0_15px_#22c55e] ">
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-car-front w-5 h-5" aria-hidden="true"><path d="m21 8-2 2-1.5-3.7A2 2 0 0 0 15.646 5H8.4a2 2 0 0 0-1.903 1.257L5 10 3 8"></path><path d="M7 14h.01"></path><path d="M17 14h.01"></path><rect width="18" height="8" x="3" y="10" rx="2"></rect><path d="M5 18v2"></path><path d="M19 18v2"></path></svg>
    
    </div>
  </div>

  <div className="absolute w-[90%] h-[90%] animate-[spin_15s_linear_infinite] text-white">
    <div className="absolute top-0 right-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center shadow-[0_0_15px_#3b82f6] ">
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin w-5 h-5" aria-hidden="true"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"></path><circle cx="12" cy="10" r="3"></circle></svg>
    </div>
  </div>

            <img src={Abtalna} className="h-10 "/>
        </div>

        <div className="flex gap-7 mt-7">

            <div className="grid justify-items-center">
          <div className="bg-[#ff3142]/20  rounded-2xl w-fit p-4 hover:scale-110 transition-all duration-300 text-red-400 border border-red-400/25 ">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-users w-8 h-8" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><path d="M16 3.128a4 4 0 0 1 0 7.744"></path><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><circle cx="9" cy="7" r="4"></circle></svg>
            </div>
                <h1 className="font-bold text-gray-400 mt-2">سائقين</h1>
                </div>

                <div className="grid justify-items-center">
                <div className="bg-blue-500/20   rounded-2xl w-fit p-4 hover:scale-110 transition-all duration-300 text-blue-400 border border-blue-400/25 ">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-car-front w-8 h-8" aria-hidden="true"><path d="m21 8-2 2-1.5-3.7A2 2 0 0 0 15.646 5H8.4a2 2 0 0 0-1.903 1.257L5 10 3 8"></path><path d="M7 14h.01"></path><path d="M17 14h.01"></path><rect width="18" height="8" x="3" y="10" rx="2"></rect><path d="M5 18v2"></path><path d="M19 18v2"></path></svg>
               </div>
                <h1 className="font-bold text-gray-400 mt-2">مركبات</h1>
                </div>

                <div className="grid justify-items-center">
                <div className="bg-green-500/20  rounded-2xl w-fit p-4 hover:scale-110 transition-all duration-300 text-green-300 border border-green-400/25">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin w-8 h-8 " aria-hidden="true"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"></path><circle cx="12" cy="10" r="3"></circle></svg>
                </div>
                <h1 className="font-bold text-gray-400 mt-2 text-center whitespace-nowrap">خطة طريق</h1>
                </div>
        </div>

       
        </div>
        
    </section>

        </>
    )
}

export default Section4;