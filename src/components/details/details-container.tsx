import AboutSection from "@/components/details/about";
import {useCallback, useEffect, useRef} from "react";
import ExperienceSection from "@/components/details/experience";
import Projects from "@/components/details/projects";

const thresholdConfig = {
    root: null,
    rootMargin: "0px",
    threshold: 0.4
}

export default function DetailsContainer({setActiveSection}: { setActiveSection: (section: string) => void }) {
    const aboutRef = useRef<HTMLElement>(null);
    const experienceRef = useRef<HTMLElement>(null);
    const projectsRef = useRef<HTMLElement>(null);

    const handleIntersection = useCallback((entries: IntersectionObserverEntry[]) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                setActiveSection(entry.target.id)
            }
        })
    },[setActiveSection]);

    useEffect(() => {
        const observer = new IntersectionObserver(handleIntersection, thresholdConfig);

        // Observe all three sections
        const sections = [aboutRef.current, experienceRef.current, projectsRef.current];
        sections.forEach(section => {
            if (section) observer.observe(section);
        });

        return () => {
            sections.forEach(section => {
                if (section) observer.unobserve(section);
            });
        };
    }, [handleIntersection]);

    return (
        <main id={"content"} className={"pt-24 lg:w-[52%] lg:py-24"}>
            <AboutSection ref={aboutRef}/>
            <ExperienceSection ref={experienceRef}/>
            <Projects ref={projectsRef}/>
        </main>
    )
}