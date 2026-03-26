import Abtalna from "../assets/image.png"


function Navbar() {

    return (
        <>
         <header className="flex fixed md:px-16 px-8 py-3 w-full justify-between bg-gray-100 z-50">
        <div className="cursor-pointer">
            <img src={Abtalna} className="h-10"/>
            <h5 className="text-xs text-[oklch(0.55_0.03_264.38)]">مجتمع الأبطال</h5>
        </div>
        <nav className="flex gap-7 mt-3 ">
            <a href="#section1" className="relative py-2 cursor-pointer group font-bold text-[oklch(0.57_0.22_25.83)] text-[14px]">
            <span>الرئيسية</span> 
            <span className="absolute bottom-[7px] right-0 w-full h-0.5 bg-[oklch(0.57_0.22_25.83)] "></span>
            </a>
            <a href="#section2" className="relative py-2 cursor-pointer group font-bold text-gray-600 hover:text-[oklch(0.57_0.22_25.83)] text-[14px]">
            <span>للشركات</span> 
            <span className="absolute bottom-[7px] right-0 w-full h-0.5 bg-[oklch(0.57_0.22_25.83)] origin-right transform scale-x-0 transition-transform duration-300 group-hover:scale-x-100"></span>
            </a>
            <a href="#section3" className="relative py-2 cursor-pointer group font-bold text-gray-600 hover:text-[oklch(0.57_0.22_25.83)] text-[14px]">
            <span>الأبطال</span> 
            <span className="absolute bottom-[7px] right-0 w-full h-0.5 bg-[oklch(0.57_0.22_25.83)] origin-right transform scale-x-0 transition-transform duration-300 group-hover:scale-x-100"></span>
            </a>
            <a href="#section4" className="relative py-2 cursor-pointer group font-bold text-gray-600 hover:text-[oklch(0.57_0.22_25.83)] text-[14px]">
            <span>عن أبطالنا</span> 
            <span className="absolute bottom-[7px] right-0 w-full h-0.5 bg-[oklch(0.57_0.22_25.83)] origin-right transform scale-x-0 transition-transform duration-300 group-hover:scale-x-100"></span>
            </a>
        </nav>
        <div className="mt-3 flex gap-2 items-center">
            <button className="rounded-lg border border-gray-300 cursor-pointer flex py-2 px-3.5 font-semibold text-xs text-[oklch(0.55_0.03_264.38)] gap-2  hover:text-[oklch(0.57_0.22_25.83)] group hover:border-[oklch(0.57_0.22_25.83)] transition-all duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-4 h-4 text-gray-600 group-hover:text-[oklch(0.57_0.22_25.83)] transition-all duration-300">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-1.605.42-3.113 1.157-4.418" />
  </svg>
                EN
            </button>
            <button  className="border-2 border-[oklch(0.57_0.22_25.83)] cursor-pointer py-2.5 px-6 rounded-lg font-bold text-[14px] text-[oklch(0.57_0.22_25.83)]  hover:bg-[oklch(0.57_0.22_25.83)] hover:text-white transition-all duration-300">دخول</button>
        </div>
    </header>
        </>
    );
}

export default Navbar;