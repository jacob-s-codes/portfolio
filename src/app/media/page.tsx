import React from 'react'
import MediaCard from '../components/MediaCard'
import { mediaFeatures } from '../components/mediaFeatures'

const MediaPage = () => {
    return (
        <main>
            <div className="bg-lessdarkbg -mt-[70px] -mx-6 px-6 pb-8 pt-32 xl:mx-0">
                <div className="mx-auto w-full max-w-6xl lg:text-2xl">
                    <h1 className="lg:text-7xl md:text-6xl text-5xl lg:pt-0 pt-4 uppercase">M<span className="lg:text-6xl md:text-5xl text-4xl">edia</span>/P<span className="lg:text-6xl md:text-5xl text-4xl">ublications</span></h1>
                </div>
            </div>
            <section className="mx-auto w-full max-w-6xl px-6 py-12 xl:px-0" aria-label="Media and publications">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:gap-8">
                    {mediaFeatures.map((feature) => <MediaCard key={feature.name} feature={feature} />)}
                </div>
            </section>
        </main>
    )
}

export default MediaPage
