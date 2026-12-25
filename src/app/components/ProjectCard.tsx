import React, { ReactNode } from 'react'
import Image from 'next/image'

type ProjectCardProps = {
    image?: string
    imageAlt?: string
    imageSide?: 'left' | 'right'
    title: string
    links?: {
        label: string
        href: string
        external?: boolean
    }[]
    stats?: {
        title: string
        description: ReactNode
    }[]
    className?: string
}

const ProjectCard = ({
    image,
    imageAlt,
    imageSide = 'left',
    title,
    links = [],
    stats = [],
    className = '',
}: ProjectCardProps) => {
    return (
        <article className={`project-card ${imageSide === 'right' ? 'project-card--image-right' : ''} overflow-hidden rounded-3xl border border-white/10 bg-lessdarkbg shadow-xl ${className}`}>
            <div className="project-card__image relative aspect-[4/3] overflow-hidden md:aspect-auto md:min-h-[380px]">
                {image ? (
                    <Image src={image} alt={imageAlt ?? title} fill sizes="(min-width: 768px) 45vw, 100vw" className="object-cover" />
                ) : (
                    <div role="img" aria-label={`${title} image coming soon`} className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-accent to-darkbg">
                        <span className="rounded-full border border-white/30 px-4 py-2 text-sm uppercase tracking-widest text-white/70">Image coming soon</span>
                    </div>
                )}
            </div>

            <div className="project-card__details flex flex-col justify-center gap-7 p-8 md:gap-5 md:p-8">
                <h3 className="text-3xl font-semibold uppercase leading-tight md:text-4xl">{title}</h3>
                {links.length > 0 && (
                    <div className="flex flex-wrap items-start gap-2">
                        {links.map((link, index) => (
                            <a
                                key={link.label}
                                href={link.href}
                                target={link.external ? '_blank' : undefined}
                                rel={link.external ? 'noreferrer' : undefined}
                                className={`w-fit hover:cursor-pointer border-white border lg:px-4 px-2 py-2 hover:bg-lessdarkbg duration-200 ease-in hover:rounded-r-xl  ${index === 0 ? 'bg-white text-darkbg hover:text-white' : 'hover:text-white'}`}
                            >
                                {link.label}
                            </a>
                        ))}
                    </div>
                )}
                {stats.length > 0 && (
                    <div className="border-t border-white pt-4">
                        <div className="grid gap-6 sm:grid-cols-2 md:gap-4">
                            {stats.map((stat) => (
                                <div key={stat.title}>
                                    <h5 className="text-2xl font-extrabold uppercase">{stat.title}</h5>
                                    <p className="mt-1 text-sm leading-relaxed text-paleslate">{stat.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </article>
    )
}

export default ProjectCard
