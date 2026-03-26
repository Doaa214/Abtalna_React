import Abtalna from "./assets/image.png"

function SignIn() {
    
    return(
        <>
        <div className="border border-gray-300 grid justify-self-center  rounded-xl mt-14 bg-white ">
        <div className="grid justify-self-center justify-items-center px-20 py-10">
            <img src={Abtalna} className="h-10"/>
            <h1 className="font-bold">Sign up</h1>
            <span className="flex gap-1">
                <h1 className="text-gray-500">or</h1>
                <a href="SignUp.html" className="font-semibold text-red-500 cursor-pointer">sign up to your account</a>
            </span>

        </div>

        <div className="px-10 grid grid-rows-4 gap-5">

            <div>
                <label className="flex mb-3">Email or Phone Number <h1 className="text-red-600">*</h1></label>
                <input placeholder="email@example.com or Phone Number" type="email" className="border border-gray-300 rounded-lg w-96 h-9 outline-none focus:border-red-600 focus:border-2 transition-colors"/>
            </div>

            <div>
                <label className="flex mb-3">Password <h1 className="text-red-600">*</h1></label>
                <input type="password" className="border border-gray-300 rounded-lg w-96 h-9 outline-none focus:border-red-600 focus:border-2 transition-colors "/>
            </div>

            <div className="flex items-center gap-2 -mt-5">
                <input id="Remember" type="checkbox" className="border-red-500 h-4 w-4 accent-red-500 cursor-pointer"/ >
                <label htmlFor="Remember">Remember me</label>
            </div>

            <button className=" rounded-lg w-96 h-9 text-white bg-red-600 hover:bg-red-700 -mt-5">Sign in</button>
        </div>
    </div>
        </>
    )
}

export default SignIn;