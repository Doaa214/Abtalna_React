

function Section1() {
    
    return(
        <>
        <section id="section1" className="h-full bg-gradient-to-l  from-[#1b1e35] from-20%  to-[#a73333] grid md:grid-cols-2 grid-cols-1 pt-24 md:pr-6 pr-0 z-10 transition-all duration-300">
        
        <main className="px-10 pt-52 flex flex-col gap-5 ">
            <div className="rounded-4xl bg-[oklch(0.38_0.02_299.45)] border  border-gray-500 py-3 px-6 flex gap-3 items-center mr-2 w-fit">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-4 h-4 text-[#a73333]">
  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z" />
</svg>
         <h2 className="text-white font-semibold text-[14px]">+١٠,٠٠٠ بطل مسجل</h2> 
            </div>

            <div className="text-white mt-10">
            <h1 className="text-5xl font-bold ">وظّف بطل من أبطالنا</h1>
            <h2 className="text-[30px] font-bold my-10">أكبر مجتمع إحترافي للسائقين والمناديب في مصر</h2>
            <h3 className="text-[15px] [word-spacing:2px]">إعلانك هيوصل لأكبر تجمع إحترافي للسائقين في مصر. كن جزء من مجتمعنا، مجتمع الأبطال.</h3>
            </div>

            <div className="text-white font-bold text-xl md:flex grid gap-5 mt-5">
                <a target="_blank" href="SignUp.html" className="bg-[#ff3142]  shadow-[0_10px_30px_-7px_rgba(230,57,70,0.6)] py-3 px-8 rounded-2xl flex justify-center items-center text-center gap-1 cursor-pointer hover:-translate-y-0.5 hover:bg-[#b32f3a] hover:shadow-[0_10px_30px_-5px_rgba(230,57,70,0.6)] transition-all duration-300 group">
                   <h2>محتاج بطل لشركتي</h2> 
                   <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-left w-5 h-5 group-hover:-translate-x-1 transition-transform " aria-hidden="true"><path d="m12 19-7-7 7-7"></path><path d="M19 12H5"></path></svg>
                </a>
                <a href="https://play.google.com/store/apps/details?id=com.abtlna.app.abtlna&referrer=utm_source%3Dabtalna-website%26utm_medium%3Dbanner" target="_blank" className="bg-transparent border-2 border-gray-400 py-4 px-8 rounded-2xl flex items-center justify-center gap-1 cursor-pointer hover:-translate-y-0.5 transition-colors  hover:bg-gray-300/30 duration-300">
                    
                    <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" role="img"><path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.5,12.92 20.16,13.19L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z"></path></svg>
                    <h2>عايز انضم للأبطال</h2>
                </a>
            </div>

            <div className="h-[.5px] w-full bg-gray-300 mb-5"></div>

            <div className="text-white flex gap-12">

                <div className="grid justify-items-center">
                <h1 className="font-bold text-4xl">+١٠ آلاف</h1>
                <span className="text-xs font-semibold text-gray-300">بطل مسجل</span>
                </div>

                <div className="grid justify-items-center">
                <h1 className="font-bold text-4xl">+٥٠٠</h1>
                <span className="text-xs font-semibold text-gray-300">شركة</span>
                </div>

                <div className="grid justify-items-center">
                <h1 className="font-bold text-4xl">+٢٠</h1>
                <span className="text-xs font-semibold text-gray-300">محافظة</span>
                </div>

            </div>
        </main>

        <div className="pt-32 px-30 md:p-0 -mt-28 md:m-0 ">
        <img src="https://abtalna.net/avatar.webp" />
        </div>

    </section>
        </>
    )
    
}

export default Section1;