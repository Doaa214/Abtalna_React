

function Footer() {
    
    return(
        <>
         <footer className=" bg-[oklch(0.17_0.04_22.19)] grid grid-cols-1 h-full md:px-18 px-5">
        <main className="grid grid-cols-1 md:grid-cols-3 gap-2 md:py-10 md:pb-28 md:px-1 py-8 px-5">

            <div className="grid grid-cols-1 ">
            <img src="https://abtalna.net/abtalna_logo.png" className="h-11"/>
            <h5 className="text-xs text-[oklch(0.55_0.03_264.38)]">مجتمع الأبطال</h5>
            <p className="text-gray-400 text-[15px]">أبطالنا هي المنصة الأولى لربط الشركات بأفضل السائقين والمناديب المحترفين في مصر.</p>
            <div className="flex gap-4 pt-4">
        <div className="w-10 h-10 rounded-full border border-gray-800 flex items-center justify-center bg-[#ff3142]/7 hover:bg-[#ff3142]/20 hover:border-[#ff3142] transition-all duration-300 group cursor-pointer">
            
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-facebook w-5 h-5 text-gray-400 group-hover:text-primary group-hover:text-[#ff3142] transition-colors duration-300" aria-hidden="true"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
        </div>
        <div className="w-10 h-10 rounded-full border border-gray-800 flex items-center justify-center bg-[#ff3142]/7 hover:bg-[#ff3142]/20 hover:border-[#ff3142] transition-all duration-300 group cursor-pointer">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-linkedin w-5 h-5 text-gray-400 group-hover:text-primary group-hover:text-[#ff3142] transition-colors duration-300" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect width="4" height="12" x="2" y="9"></rect><circle cx="4" cy="4" r="2"></circle></svg>
        </div>
        <div className="w-10 h-10 rounded-full border border-gray-800 flex items-center justify-center bg-[#ff3142]/7 hover:bg-[#ff3142]/20 hover:border-[#ff3142] transition-all duration-300 group cursor-pointer">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-instagram w-5 h-5 text-gray-400 group-hover:text-primary group-hover:text-[#ff3142] transition-colors duration-300" aria-hidden="true"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line></svg>
        </div>
      </div>
        </div>


            <div className=" grid grid-cols-1 md:justify-self-center  md:mr-32 mr-0 my-10 md:my-0">
                <h1 className=" font-bold text-white text-xl md:mb-3 mb-7">
               <span className="relative"> روابط
                    <span className="absolute -bottom-2 right-0 w-full h-0.5 bg-[oklch(0.57_0.22_25.83)] "></span>
               </span>
               <span>سريعة</span>
                </h1>
                
                <ul className="space-y-3">
        <li className="flex items-center gap-3 group cursor-pointer">
          <span className="w-1.5 h-1.5 bg-[#ff3142]/20 rounded-full group-hover:bg-[#ff3142] transition-transform"></span>
          <a target="_blank" href="SignUp.html" className="text-gray-400 text-sm group-hover:text-[#ff3142] transition-colors">تسجيل الشركات</a>
        </li>
        <li className="flex items-center gap-3 group cursor-pointer">
          <span className="w-1.5 h-1.5 bg-[#ff3142]/20 rounded-full group-hover:bg-[#ff3142] transition-transform"></span>
          <a target="_blank" href="https://play.google.com/store/apps/details?id=com.abtlna.app.abtlna&referrer=utm_source%3Dabtalna-website%26utm_medium%3Dbanner" className="text-gray-400 text-sm group-hover:text-[#ff3142] transition-colors">تسجيل الأبطال</a>
        </li>
        <li className="flex items-center gap-3 group cursor-pointer">
          <span className="w-1.5 h-1.5 bg-[#ff3142]/20 rounded-full group-hover:bg-[#ff3142] transition-transform"></span>
          <a href="Home.html" target="_blank" className="text-gray-400 text-sm group-hover:text-[#ff3142] transition-colors">سياسة الخصوصية</a>
        </li>
      </ul>
    
            </div>

            <div className="grid grid-cols-1 md:justify-self-end md:pl-14 mt-7 md:mt-0">
                <h1 className="font-bold text-white text-xl md:mb-3 mb-7">
                   <span className="relative">تواصل
                    <span className="absolute -bottom-2 right-0 w-full h-0.5 bg-[oklch(0.57_0.22_25.83)] "></span>
                   </span>
                   <span>معنا</span>
                </h1>
            <div className="space-y-6 w-full ">
        <div className="flex items-center justify-start gap-4 group cursor-pointer">
          <div className="w-10 h-10 bg-[#ff3142]/7  rounded-xl flex items-center justify-center  transition-all duration-300">
            <svg className="w-5 h-5 text-gray-400 group-hover:text-[#ff3142]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/></svg>
          </div>
          <span className="text-gray-400 text-sm group-hover:text-[#ff3142] transition-colors">01040987171</span>
        </div>

        <div className="flex items-center justify-start gap-4 group cursor-pointer">
          <div className="w-10 h-10 bg-[#ff3142]/7 rounded-xl flex items-center justify-center ">
            <svg className="w-5 h-5 text-gray-400 group-hover:text-[#ff3142] transition-all duration-300" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><path d="m22 6-10 7L2 6"/></svg>
          </div>
          <a href="mailto:support@abtalna.net" className="text-gray-400 text-sm group-hover:text-[#ff3142] transition-colors">support@abtalna.net</a>

        </div>

      </div>
    </div>
    
        </main>

        <div className="border border-x-0 border-t-red-300/20 text-gray-400  py-5 flex justify-center">
            <a className="">© 2024 DesignPro. All rights reserved.</a>


        </div>
    </footer>
        </>
    )
}

export default Footer;