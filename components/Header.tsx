"use client"

export default () => {
 
    return <div className="max-w-[98%] mx-auto px-5 w-300 ">
        <header className="flex flex-col lg:flex-row justify-between items-center my-5">
            <div className="flex w-full lg:w-auto items-center justify-between">
                <a href="/" className="text-lg">
                    <span className="font-bold text-slate-800">نوشت افزار</span><span className="text-slate-500 font-bold ">دایان</span>
                </a>
                <div className="block lg:hidden">
                    <button id="astronav-menu" aria-label="Toggle Menu">
                        <svg fill="currentColor" className="w-4 h-4 text-gray-800" width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <title>Toggle Menu</title>
                            <path className="astronav-close-icon astronav-toggle hidden" fillRule="evenodd" clipRule="evenodd" d="M18.278 16.864a1 1 0 01-1.414 1.414l-4.829-4.828-4.828 4.828a1 1 0 01-1.414-1.414l4.828-4.829-4.828-4.828a1 1 0 011.414-1.414l4.829 4.828 4.828-4.828a1 1 0 111.414 1.414l-4.828 4.829 4.828 4.828z"></path>
                            <path className="astronav-open-icon astronav-toggle" fillRule="evenodd" d="M4 5h16a1 1 0 010 2H4a1 1 0 110-2zm0 6h16a1 1 0 010 2H4a1 1 0 010-2zm0 6h16a1 1 0 010 2H4a1 1 0 010-2z"></path>
                        </svg>
                    </button>
                </div>
            </div>
            <nav className=" hidden w-full lg:w-auto mt-2 lg:flex lg:mt-0">
                <ul className="flex flex-col lg:flex-row lg:gap-3">
                    <li className="relative">
                        <a className="flex lg:px-3 py-2 items-center text-gray-600 hover:text-gray-900" href="#">خانه</a>
                    </li>
                    <li className="relative">
                        <a className="flex lg:px-3 py-2 items-center text-gray-600 hover:text-gray-900" href="#">فروشگاه</a>
                    </li>
                    <li className="relative">
                        <a className="flex lg:px-3 py-2 items-center text-gray-600 hover:text-gray-900" href="#">درباره ما</a>
                    </li>
                    <li className="relative">
                        <a className="flex lg:px-3 py-2 items-center text-gray-600 hover:text-gray-900" href="#">تماس با ما</a>
                    </li>
                </ul>
            </nav>
            <div className="hidden lg:flex items-center gap-4">
     
               
                 <a href="#" className="rounded-sm text-center transition focus-visible:ring-2 ring-offset-2 ring-gray-200 px-4 py-2 bg-black text-white hover:bg-gray-800  border-2 border-transparent"> سبد خرید </a> 
            </div>
        </header>
    </div>
}