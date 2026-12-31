'use client'

import Image from 'next/image'
import Link from 'next/link'
import React, { useEffect, useRef } from 'react'
import MediaCard from './MediaCard'
import { homepageMediaFeatures } from './mediaFeatures'

const MediaFeatureGrid = () => {
    const sectionRef = useRef<HTMLElement>(null)

    useEffect(() => {
        const section = sectionRef.current
        if (!section) return

        const track = section.querySelector<HTMLElement>('.media-scroll-track')
        const intro = section.querySelector<HTMLElement>('.media-intro')
        const title = section.querySelector<HTMLElement>('.media-intro__title')
        const letters = title?.querySelectorAll<HTMLElement>('[data-media-letter]')
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
        let frame = 0

        if (!track || !intro || !title || !letters) return

        const updateScrollProgress = () => {
            cancelAnimationFrame(frame)
            frame = requestAnimationFrame(() => {
                if (reducedMotion.matches) {
                    intro.classList.add('is-complete')
                    title.style.opacity = '1'
                    letters.forEach((letter) => {
                        letter.textContent = letter.dataset.finalLetter ?? ''
                    })
                    intro.querySelectorAll<HTMLElement>('.media-intro__image').forEach((image) => {
                        image.style.opacity = '1'
                        image.style.transform = 'none'
                    })
                    return
                }

                intro.classList.remove('is-complete')
                const scrollRange = Math.max(1, track.offsetHeight - window.innerHeight)
                const scrollProgress = Math.max(0, Math.min(1, -track.getBoundingClientRect().top / scrollRange))
                const progress = Math.min(1, scrollProgress / 0.7)
                title.style.opacity = String(Math.min(1, progress * 3))
                const scrambleFrame = Math.floor(progress * 100)
                const charset = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
                letters.forEach((letter) => {
                    const index = Number(letter.dataset.mediaLetter)
                    const finalLetter = letter.dataset.finalLetter ?? ''
                    const isResolved = progress >= (index + 1) / letters.length
                    letter.textContent = isResolved
                        ? finalLetter
                        : charset[(index * 37 + scrambleFrame * 17) % charset.length]
                })
                intro.querySelectorAll<HTMLElement>('.media-intro__image').forEach((image) => {
                    const distance = 1 - progress
                    const x = Number(image.dataset.startX ?? 0) * distance
                    const y = Number(image.dataset.startY ?? 0) * distance
                    image.style.opacity = String(Math.min(0.95, progress * 1.6))
                    image.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${0.82 + progress * 0.18})`
                })
            })
        }

        window.addEventListener('scroll', updateScrollProgress, { passive: true })
        window.addEventListener('resize', updateScrollProgress)
        reducedMotion.addEventListener('change', updateScrollProgress)
        updateScrollProgress()

        return () => {
            cancelAnimationFrame(frame)
            window.removeEventListener('scroll', updateScrollProgress)
            window.removeEventListener('resize', updateScrollProgress)
            reducedMotion.removeEventListener('change', updateScrollProgress)
        }
    }, [])

    return (
        <section
            ref={sectionRef}
            className="media-reveal-section mt-24 md:mt-32"
            aria-labelledby="media-highlights-title"
        >
            <div className="media-scroll-track">
              <div className="media-intro relative flex h-[100svh] items-center justify-center overflow-hidden bg-darkbg">
                <div className="media-intro__floating-images absolute inset-0" aria-hidden="true">
                    {homepageMediaFeatures.map((feature, index) => (
                        <div
                            key={feature.name}
                            data-start-x={index % 2 === 0 ? -70 : 70}
                            data-start-y={index < 2 ? 55 : -55}
                            className={`media-intro__image media-intro__image--${index + 1}`}
                        >
                            {feature.image ? (
                                <Image src={feature.image} alt="" fill sizes="(min-width: 768px) 25vw, 45vw" className="rounded-2xl object-cover" />
                            ) : feature.logo ? (
                                <div className="media-intro__logo-card flex h-full items-center justify-center rounded-2xl">
                                    <Image src={feature.logo} alt="" width={500} height={180} className="h-8 w-[65%] object-contain brightness-0 invert md:h-12" />
                                </div>
                            ) : null}
                        </div>
                    ))}
                </div>
                <div className="media-intro__scrim absolute inset-0" aria-hidden="true" />
                <h2 id="media-highlights-title" className="media-intro__title relative z-10 text-center text-7xl font-bold uppercase tracking-[0.12em] sm:text-8xl lg:text-[10rem]">
                    <span className="sr-only">Media</span>
                    <span aria-hidden="true">
                        {'MEDIA'.split('').map((letter, index) => (
                            <span key={index} data-media-letter={index} data-final-letter={letter}>{letter}</span>
                        ))}
                    </span>
                </h2>
              </div>
            </div>
            <div className="media-feature-grid grid grid-cols-1 gap-5 sm:grid-cols-2 md:gap-8">
                {homepageMediaFeatures.map((feature) => <MediaCard key={feature.name} feature={feature} />)}
            </div>
            <div className="mt-12">
                <Link href="/media" className="w-fit hover:cursor-pointer border-white border lg:px-12 px-8 py-4 hover:bg-lessdarkbg duration-200 ease-in hover:rounded-r-xl lg:text-2xl text-xl">
                    All media
                </Link>
            </div>
        </section>
    )
}

export default MediaFeatureGrid
