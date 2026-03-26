

function Section3() {
    
    return(
        <>
        <section id="section3" className="grid justify-items-center md:p-16 p-9 z-10">
        <div className="md:px-28 px-0 justify-items-center">
            <h1 className="md:text-5xl text-3xl font-bold text-center ">أول تجمع إحترافي للسائقين والمناديب في مكان واحد</h1>
            <div className="h-[3.5px] w-[145px] bg-[oklch(0.57_0.22_25.83)] mt-7 rounded-2xl"></div>
        </div>

        <div className="grid md:grid-cols-3 grid-cols-1 gap-14 pt-16">
            <div className="bg-white shadow-[0_0_6px_-1px_rgba(0,0,0,0.1)] border-transparent hover:shadow-[0_7px_35px_-5px_rgba(0,0,0,0.20)] border-t-9   hover:-mt-[10px] border-t-red-600 hover:-translate-y-3 transition-all duration-500 rounded-xl  p-9 group">
                <div className="bg-red-100 rounded-2xl w-fit p-4 group-hover:scale-110 transition-all duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-truck w-8 h-8 text-red-600" aria-hidden="true"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"></path><path d="M15 18H9"></path><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"></path><circle cx="17" cy="18" r="2"></circle><circle cx="7" cy="18" r="2"></circle></svg>
                </div>
                <h2 className="font-bold text-xl my-7">سائقي النقل الثقيل</h2>
                <p className="text-gray-600 text-[19px]"> تريلات، جامبو - رخصة درجة أولى/ثانية.</p>
                
            </div>

            <div className="bg-white shadow-[0_0_6px_-1px_rgba(0,0,0,0.1)] border-transparent hover:shadow-[0_7px_35px_-5px_rgba(0,0,0,0.20)] border-t-9   hover:-mt-[10px] border-t-blue-600 hover:-translate-y-3 transition-all duration-500 rounded-xl  p-9 group">
                <div className="bg-blue-100 rounded-2xl w-fit p-4 group-hover:scale-110 transition-all duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-package w-8 h-8 text-blue-600" aria-hidden="true"><path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"></path><path d="M12 22V12"></path><polyline points="3.29 7 12 12 20.71 7"></polyline><path d="m7.5 4.27 9 5.15"></path></svg>
                </div>
                <h2 className="font-bold text-xl my-7">مناديب الشحن</h2>
                <p className="text-gray-600 text-[19px]">فان، سيارة خاصة، موتوسيكل - خدمات اللاست مايل.</p>
                
            </div>

            <div className="bg-white shadow-[0_0_6px_-1px_rgba(0,0,0,0.1)] border-transparent hover:shadow-[0_7px_35px_-5px_rgba(0,0,0,0.20)] border-t-9   hover:-mt-[10px] border-t-green-600 hover:-translate-y-3 transition-all duration-500 rounded-xl  p-9 group">
                <div className="bg-green-100 rounded-2xl w-fit p-4 group-hover:scale-110 transition-all duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-car w-8 h-8 text-emerald-600" aria-hidden="true"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"></path><circle cx="7" cy="17" r="2"></circle><path d="M9 17h6"></path><circle cx="17" cy="17" r="2"></circle></svg>
            </div>
            <h2 className="font-bold text-xl my-7">سائقي الشركات</h2>
                <p className="text-gray-600 text-[19px]">ليموزين، نقل موظفين - مظهر إحترافي وخبرة طريق.</p>
                
        </div>
        </div>
    </section>
        </>
    )
}

export default Section3;