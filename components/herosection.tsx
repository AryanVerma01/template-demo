export default function HeroSection(){
    return <>
        <div className="pt-32 ml-40">
            <div className="text-6xl font-manrope font-bold max-w-4xl tracking-tight ">
                <h1>Agents that do the work Approvals that keep you safe.</h1>
            </div>
            <div className="max-w-lg text-lg tracking-tight font-inter text-gray-600 dark:text-gray-300 mt-8">
                <span>Deploy AI agents that plan, act through your tools, and report outcomes—without changing how your teams work.</span>
            </div>
            <div className="mt-6">
                <button className="bg-black text-white p-2.5 px-4 text-xs font-bold rounded-lg shadow-hero hover:bg-gray-800 cursor-pointer transition-all duration-200
                dark:bg-white dark:text-black dark:hover:bg-gray-200 dark:shadow-herodark">Start your free trial</button>
                <button className="text-xs font-bold mx-6 hover:bg-gray-200 p-2.5 px-4 rounded-lg cursor-pointer transition-all duration-200 dark:hover:bg-neutral-800">View role based demos</button>
            </div>
        </div>
    </>
}