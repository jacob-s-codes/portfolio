import Image from 'next/image'
import React from 'react'
import type { MediaFeature } from './mediaFeatures'

const MediaCard = ({ feature }: { feature: MediaFeature }) => (
    <a
        href={feature.href}
        target="_blank"
        rel="noreferrer"
        aria-label={`Read ${feature.name} feature`}
        className={`media-feature-card group relative isolate flex aspect-[1.4] items-center justify-center overflow-hidden rounded-2xl bg-lessdarkbg ${feature.image ? '' : 'media-feature-card--logo'}`}
        style={{ opacity: 1, transform: 'none' }}
    >
        {feature.image ? (
            <>
                <Image
                    src={feature.image}
                    alt={feature.imageAlt}
                    fill
                    sizes="(min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-darkbg/80 via-darkbg/10 to-transparent" />
                {feature.logo && (
                    <Image
                        src={feature.logo}
                        alt={feature.logoAlt}
                        width={500}
                        height={200}
                        className="absolute bottom-5 left-8 z-10 h-8 w-auto max-w-[55%] object-contain brightness-0 invert md:h-10"
                    />
                )}
            </>
        ) : feature.logo ? (
            <Image
                src={feature.logo}
                alt={feature.logoAlt}
                width={600}
                height={200}
                className="h-12 w-[65%] object-contain brightness-0 invert transition-transform duration-500 group-hover:scale-105 md:h-16"
            />
        ) : (
            <span className="text-xl uppercase tracking-widest text-white/70">{feature.name}</span>
        )}
        <span className="sr-only">{feature.name}</span>
    </a>
)

export default MediaCard
