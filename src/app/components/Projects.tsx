'use client'

import React, { useEffect, useRef } from 'react'
import Image from 'next/image'
import ProjectCard from './ProjectCard'

const projectImages = [
    '/autoremind/final.png',
    '/mtc/teachingimg17.jpg',
    '/uhshacks/fullimage.jpg',
    '/pors.png',
]

type ProjectsProps = {
    animated?: boolean
}

const Projects = ({ animated = true }: ProjectsProps) => {
    const sectionRef = useRef<HTMLElement>(null)

    useEffect(() => {
        if (!animated) return

        const section = sectionRef.current
        if (!section) return

        const track = section.querySelector<HTMLElement>('.media-scroll-track')
        const intro = section.querySelector<HTMLElement>('.media-intro')
        const title = section.querySelector<HTMLElement>('.media-intro__title')
        const letters = title?.querySelectorAll<HTMLElement>('[data-project-letter]')
        const images = intro?.querySelectorAll<HTMLElement>('.media-intro__image')
        const cardList = section.querySelector<HTMLElement>('.project-card-list')
        const cards = section.querySelectorAll<HTMLElement>('.project-card-parallax')
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
        const charset = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
        let frame = 0

        if (!track || !intro || !title || !letters || !images || !cardList) return

        const updateScrollEffects = () => {
            cancelAnimationFrame(frame)
            frame = requestAnimationFrame(() => {
                if (reducedMotion.matches) {
                    intro.classList.add('is-complete')
                    title.style.opacity = '1'
                    letters.forEach((letter) => {
                        letter.textContent = letter.dataset.finalLetter ?? ''
                    })
                    images.forEach((image) => {
                        image.style.opacity = '1'
                        image.style.transform = 'none'
                    })
                    cardList.classList.add('is-revealed')
                    cards.forEach((card) => {
                        card.style.transform = 'none'
                    })
                    return
                }

                intro.classList.remove('is-complete')
                const scrollRange = Math.max(1, track.offsetHeight - window.innerHeight)
                const scrollProgress = Math.max(0, Math.min(1, -track.getBoundingClientRect().top / scrollRange))
                const progress = Math.min(1, scrollProgress / 0.7)
                title.style.opacity = String(Math.min(1, progress * 3))
                const scrambleFrame = Math.floor(progress * 100)
                letters.forEach((letter) => {
                    const index = Number(letter.dataset.projectLetter)
                    const finalLetter = letter.dataset.finalLetter ?? ''
                    const isResolved = progress >= (index + 1) / letters.length
                    letter.textContent = isResolved
                        ? finalLetter
                        : charset[(index * 37 + scrambleFrame * 17) % charset.length]
                })
                images.forEach((image) => {
                    const distance = 1 - progress
                    const x = Number(image.dataset.startX ?? 0) * distance
                    const y = Number(image.dataset.startY ?? 0) * distance
                    image.style.opacity = String(Math.min(0.95, progress * 1.6))
                    image.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${0.82 + progress * 0.18})`
                })

                const viewportCenter = window.innerHeight / 2
                cards.forEach((card) => {
                    const rect = card.getBoundingClientRect()
                    const cardCenter = rect.top + rect.height / 2
                    const offset = Math.max(-24, Math.min(24, (viewportCenter - cardCenter) * 0.04))
                    card.style.transform = `translate3d(0, ${offset}px, 0)`
                })
            })
        }

        let cardObserver: IntersectionObserver | undefined
        if ('IntersectionObserver' in window) {
            cardObserver = new IntersectionObserver(([entry]) => {
                if (!entry.isIntersecting) return
                cardList.classList.add('is-revealed')
                cardObserver?.disconnect()
            }, { threshold: 0.1 })
            cardObserver.observe(cardList)
        } else {
            cardList.classList.add('is-revealed')
        }

        window.addEventListener('scroll', updateScrollEffects, { passive: true })
        window.addEventListener('resize', updateScrollEffects)
        reducedMotion.addEventListener('change', updateScrollEffects)
        updateScrollEffects()

        return () => {
            cancelAnimationFrame(frame)
            window.removeEventListener('scroll', updateScrollEffects)
            window.removeEventListener('resize', updateScrollEffects)
            reducedMotion.removeEventListener('change', updateScrollEffects)
            cardObserver?.disconnect()
        }
    }, [animated])

    return (
        <section
            id="projects-section"
            ref={sectionRef}
            aria-labelledby={animated ? 'projects-intro-title' : undefined}
            aria-label={animated ? undefined : 'Project cards'}
        >
            {animated && (
                <div className="media-scroll-track">
                    <div className="media-intro relative flex h-[100svh] items-center justify-center overflow-hidden bg-darkbg">
                        <div className="media-intro__floating-images absolute inset-0" aria-hidden="true">
                            {projectImages.map((image, index) => (
                                <div
                                    key={image}
                                    data-start-x={index % 2 === 0 ? -70 : 70}
                                    data-start-y={index === 0 ? 55 : -55}
                                    className={`media-intro__image media-intro__image--${index + 1}`}
                                >
                                    <Image src={image} alt="" fill sizes="(min-width: 768px) 25vw, 45vw" className="rounded-2xl object-cover" />
                                </div>
                            ))}
                        </div>
                        <div className="media-intro__scrim absolute inset-0" aria-hidden="true" />
                        <h2 id="projects-intro-title" className="media-intro__title projects-intro__title relative z-10 text-center font-bold uppercase">
                            <span className="sr-only">Projects</span>
                            <span aria-hidden="true">
                                {'PROJECTS'.split('').map((letter, index) => (
                                    <span key={index} data-project-letter={index} data-final-letter={letter}>{letter}</span>
                                ))}
                            </span>
                        </h2>
                    </div>
                </div>
            )}
            <div className={`project-card-list flex flex-col gap-16 md:gap-12 ${animated ? '' : 'project-card-list--static'}`}>
                <div
                    className="project-card-parallax"
                    style={animated ? undefined : { opacity: 1, transform: 'none', transition: 'none' }}
                >
                    <ProjectCard image="/autoremind/final.png" title="Autoremind"
                        links={[
                            { label: 'Read more', href: '/projects/autoremind' },
                            { label: 'Website', href: 'https://autoremind.eecs.berkeley.edu/', external: true },
                            // { label: 'Github', href: 'https://github.com/jacob-s-codes/modetocodefinal', external: true },
                        ]}
                        stats={[
                            { title: '2000+', description: 'Helping 2000+ students at UC Berkeley.' },
                            { title: 'TECH', description: 'Google Calendar integration and LLM-powered web scraping to automate retrieval.' },
                        ]} />
                </div>
                <div
                    className="project-card-parallax"
                    style={animated ? undefined : { opacity: 1, transform: 'none', transition: 'none' }}
                >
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
                </div>
                <div
                    className="project-card-parallax"
                    style={animated ? undefined : { opacity: 1, transform: 'none', transition: 'none' }}
                >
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
            </div>
        </section>
    )
}

export default Projects