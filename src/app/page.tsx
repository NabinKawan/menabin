"use client";

import HomePageContainer from "@/components/homepage";
import {useEffect, useState} from "react";
import ConcentricMeriseLoader from "@/components/loader/concentric-squares";

import {Cinzel_Decorative} from "next/font/google";

const cinzel = Cinzel_Decorative({
    subsets: ["latin"],
    weight: ["400", "700", "900"],
    display: "swap",
});


export default function Home() {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        setTimeout(() => {
            setIsLoading(false);
        }, 2000)
    }, [])

    if (isLoading) {
        return (
            <div className={"flex flex-1 items-center justify-center h-screen"}>
                <div className={"flex flex-col items-center"}>
                    <ConcentricMeriseLoader/>
                    <div className={cinzel.className + "  mt-10 text-white text-xl"}>
                        <div className={"text-5xl"}>
                            Rupan
                        </div>
                    </div>
                </div>
            </div>
        )
    }

    return <HomePageContainer/>;
}
