import React from 'react'
import Projects from '../components/Projects'
import ProjectCard from '../components/ProjectCard'

const ProjectsClient = () => {
    return (
        <div>
            <div className="bg-lessdarkbg -mt-[70px] pt-32 pb-6 -mx-6 xl:mx-0">
                <div className="mx-auto w-full max-w-6xl px-6 xl:px-0 lg:text-2xl text-xl">
                    <h1 className="lg:text-7xl md:text-6xl text-5xl lg:pt-0 pt-4 uppercase">P<span className="lg:text-6xl md:text-5xl text-4xl">rojects</span></h1>
                </div>
            </div>
            <div className="max-w-6xl mx-auto mt-12">
                <Projects animated={false} />
                <ProjectCard
                    image="/PSlogo.png"
                    imageAlt="Pokémon or Software? logo"
                    imageSide="right"
                    title="Pokemon or software?"
                    links={[
                        { label: 'Read more', href: '/projects/pokemonorsoftware' },
                        { label: 'Website', href: 'https://pokemonorosoft.vercel.app/', external: true },
                        { label: 'Github', href: 'https://github.com/jacob-s-codes/pokemonorosoft', external: true },
                    ]}
                    stats={[
                        { title: 'Tech', description: 'Built using NextJS calling the Pokemon API' },
                        {
                            title: 'Inspiration',
                            description: (
                                <>
                                    Inspired by <a href="https://www.youtube.com/shorts/b-CaKFaefAM" className="underline" target="_blank" rel="noreferrer">this</a> Mewtru video.
                                </>
                            ),
                        },
                    ]}
                    className="my-16 md:my-12"
                />
                <ProjectCard
                    image="/24home.png"
                    imageAlt="24 Live game"
                    title="24 Live"
                    links={[
                        { label: 'Read more', href: '/projects/24live' },
                        { label: 'Website', href: 'https://24live.vercel.app', external: true },
                    ]}
                    stats={[
                        { title: '5', description: 'Created using NextJS, Node, Firebase, SocketIO, and Render' },
                        { title: 'Live', description: 'Live, multiplayer game with real-time updates.' },
                    ]}
                    className="my-16 md:my-12"
                />
            </div>




        </div>
    )
}

export default ProjectsClient