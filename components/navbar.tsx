import Link from "next/link";

const links = [{
    name:"Features",
    href:"#"
},{
    name:"Product",
    href:"#",
},{
    name:"Socials",
    href:"#"
},{
    name:"Pricing",
    href:"#"
}]

export default function Navbar(){
    return <div className="flex w-full justify-around text-[11px] items-center h-16">
        <div className="flex items-center">
            <div><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="icon icon-tabler icons-tabler-outline icon-tabler-brand-databricks dark:text-white"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M3 17l9 5l9 -5v-3l-9 5l-9 -5v-3l9 5l9 -5v-3l-9 5l-9 -5l9 -5l5.418 3.01" /></svg></div>
            <div className="ml-0.5 font-extralight">AgentForce</div>
        </div>
        <div>
            {links.map((link, idx) => (
                <Link className="text-inter font-bold text-[12px] text-gray-600 dark:text-gray-300 mx-4" key={idx} href={link.href}>{link.name}</Link>
            ))}
        </div>
        <div>
            <button className="font-bold mx-4">Login</button>
            <button className="bg-black text-white dark:bg-white dark:text-black font-bold w-18 h-8 rounded-lg transition-all duration-200 hover:shadow-nav dark:hover:shadow-nav-dark">Signup</button>
        </div>
    </div>
} 