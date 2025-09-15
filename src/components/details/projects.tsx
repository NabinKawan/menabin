import {forwardRef} from "react";
import {HoverCard} from "@/components/shared/hover-card";
import Link from "next/link";
import LinkIcon from "@/components/icons/link-icon";

const ProjectsList = [
    {
        name: "Better Collected",
        desc: "Privacy-Friendly Form Builder For Conscious Companies",
        link: "https://bettercollected.com",
    },
    {
        name: "Anonymize Pro",
        desc: "Secure automated document redaction tool",
        link: "https://anonymizepro.com/",
    },
    {
        name: "Cardano Mempool",
        desc: "Real-time monitoring and visualization of pending transactions in the Cardano blockchain's mempool",
        link: "",
    },
    {
        name: "Intrusion detection system in IoT devices",
        desc: "Network layer and application layer intrusion detection in IoT devices",
        link: "https://github.com/ruppo-912116/Intrusion-detection-system",
    },
    {
        name: "Blockchain Wallet using SRAM PUF",
        desc: `The SRAM PUF Blockchain Wallet leverages inherent hardware randomness from 
        Static Random Access Memory (SRAM) startup values as a Physical Unclonable Function (PUF) to generate secure, 
        unique cryptographic keys for blockchain transactions, enhancing tamper-resistant authentication without storing 
        sensitive data.`,
        link: "https://github.com/ruppo-912116/Blockchain-wallet",
    },
]

const Projects = forwardRef<HTMLElement>(function ProjectsSection(_, ref) {
    return (
        <section
            id={"projects"}
            ref={ref}
            aria-label={"Selected Projects"}
            className={"mb-16 mt-24 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24"}
        >
            <div
                className={"sticky top-0 z-20 -mx-6 mb-4 w-screen bg-slate-900/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0"}
            >
                <h2 className={"text-sm font-bold uppercase tracking-widest text-slate-200 lg:sr-only"}>
                    Projects
                </h2>
            </div>

            <div>
                <ul className={"group/list"}>
                    {ProjectsList.map(project => (
                        <li key={project.name} className={"mb-12"}>
                            <HoverCard>
                                <div className={"z-10 sm:order-2 sm:col-span-6"}>
                                    <h3>
                                        <Link
                                            href={project.link}
                                            target={"_blank"}
                                            rel={"noreferrer noopener"}
                                            aria-label={"Build a spotify app"}
                                            className={"inline-flex items-baseline font-medium leading-tight text-slate-200 hover:text-teal-300 focus-visible:text-teal-300 group/link text-base"}>
                                    <span
                                        className={"absolute -inset-x-4 -inset-y-2.5 hidden rounded md:-inset-x-6 md:-inset-y-4 lg:block"}></span>
                                            <span>{project.name}<span className={"inline-block"}><LinkIcon/></span>
                                    </span>
                                        </Link>
                                    </h3>

                                    {/* DESCRIPTION SECTION */}
                                    <p className={"mt-2 text-sm leading-normal text-slate-400"}>{project.desc}</p>

                                </div>
                            </HoverCard>
                        </li>
                    ))}

                </ul>
            </div>
        </section>
    )
})

export default Projects;