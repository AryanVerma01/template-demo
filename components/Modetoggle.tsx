"use client"
import { useTheme } from "next-themes"
import { SunIcon, MoonIcon } from "lucide-react";
import { useEffect, useState } from "react";

export default function Modetoggle(){

    const {theme, setTheme} = useTheme();   // get System theme
    const [systemTheme,setsystemTheme] = useState<"dark" | "light">("light")
    const [mounted, setMounted] = useState(false)

    const SWITCH = () => {
        if (!theme) return;
        
        console.log("Current theme:", theme, "System theme:", systemTheme);
        
        switch(theme){
            case "dark":{
                setTheme("light");
                console.log("Switching to light");
                return;
            }

            case "light": {
                setTheme("dark");
                console.log("Switching to dark");
                return;
            }

            case "system": {
                const newTheme = systemTheme === "light" ? "dark" : "light";
                setTheme(newTheme);
                console.log("Switching from system to:", newTheme);
                return;
            }
        }
    }

    useEffect(()=>{
        setMounted(true);
        const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

        // Initialize systemTheme based on current system preference
        setsystemTheme(mediaQuery.matches ? 'dark' : 'light');

        const handleChange = (e: MediaQueryListEvent) => {
            setsystemTheme(e.matches ? 'dark': 'light')
        }
        
        mediaQuery.addEventListener('change',handleChange);

        return () => mediaQuery.removeEventListener('change',handleChange);
    },[])

    useEffect(() => {
        if (mounted) {
            console.log("Theme changed to:", theme);
            console.log("HTML element classes:", document.documentElement.className);
        }
    }, [theme, mounted])

    // Prevent hydration mismatch by not rendering until mounted
    if (!mounted) {
        return (
            <button className="flex justify-center items-center">
                <SunIcon className="size-6" />
            </button>
        );
    }

    return <>
        <button onClick={SWITCH} className="flex justify-center items-center">
            <SunIcon className="size-6 transition-all duration-200 rotate-0 scale-100 
            dark:rotate-90 dark:scale-0"/>

            <MoonIcon className="size-6 rotate-90 scale-0 transition-all duration-200 
            dark:rotate-0 dark:scale-100"/>
        </button>
    </>
} 