import React from 'react'
import ProjectCard from './ProjectCard'

const Projects = () => {
    return (
        <div className="flex flex-col gap-16 md:gap-12">
            <ProjectCard image="/autoremind/final.png" title="Autoremind" 
            links={[
                    { label: 'Read more', href: '/projects/autoremind' },
                    { label: 'Website', href: 'https://autoremind.eecs.berkeley.edu/', external: true },
                    // { label: 'Github', href: 'https://github.com/jacob-s-codes/modetocodefinal', external: true },
                ]}
                stats={[
                    { title: '2000+', description: 'Helping 3000+ students at UC Berkeley.' },
                    { title: 'TECH', description: 'Google Calendar integration and LLM-powered web scraping to automate retrieval.' },
                ]}/>
            <ProjectCard
                image="/mtc/teachingimg17.jpg"
                imageAlt="Mode to Code students learning together"
                imageSide="right"
                title="Mode to Code"
                links={[
                    { label: 'Read more', href: '/projects/modetocode' },
                    { label: 'Website', href: 'https://www.modetocode.com/', external: true },
                    { label: 'Github', href: 'https://github.com/jacob-s-codes/modetocodefinal', external: true },
                ]}
                stats={[
                    { title: '1500+', description: 'Taught over 1500 students around the world about coding.' },
                    { title: '15', description: 'Worked with 15 student volunteers.' },
                ]}
            />
            <ProjectCard
                image="/uhshacks/fullimage.jpg"
                imageAlt="UHS Hacks event"
                title="UHS Hacks"
                links={[
                    { label: 'Read more', href: '/projects/uhshacks' },
                    { label: 'Website', href: 'https://www.uhshacks.com/', external: true },
                    { label: 'Github', href: 'https://github.com/jacob-s-codes/uhshacks', external: true },
                ]}
                stats={[
                    { title: '50+', description: '50+ student participants.' },
                    { title: '8', description: 'Organized with 8 volunteers.' },
                ]}
            />
        </div>
    )
}

export default Projects