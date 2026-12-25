import Bottombuttons from '@/app/components/Bottombuttons'
import NoStyleCryptotext from '@/app/components/NoStyleCryptotext'
import React from 'react'

const AutoremindPage = () => {
    return (
        <div>
            <div className="bg-lessdarkbg -mt-[70px] pt-32 pb-6 -mx-6 xl:mx-0">


                <div className="mx-auto w-full max-w-6xl px-6 xl:px-0 lg:text-2xl text-xl">
                    <p>PROJECT / 2026</p>
                    <h1 className="lg:text-7xl md:text-6xl text-5xl lg:pt-0 pt-4 uppercase">A<span className="lg:text-6xl md:text-5xl text-4xl">utoremind</span></h1>
                    <p className="">Berkeley, CA</p>
                </div>
            </div>
            <div className="mx-auto w-full max-w-6xl lg:text-2xl text-xl">
                <img src="/autoremind/full.png" alt="Autoremind project image" className="mt-8 w-full rounded-lg" />
                {/* <div
                    role="img"
                    aria-label="Autoremind project image coming soon"
                    className="mt-8 flex aspect-video w-full items-center justify-center rounded-lg border border-dashed border-white/30 bg-darkbg text-center text-sm uppercase tracking-widest text-paleslate md:text-base"
                >
                    Project image coming soon
                </div> */}

                <section className="py-12">
                    <p className="">Autoremind is a project that helps students submit assignments on time by sending reminders on various platforms. This project is party of Dan Garcia's ACE Lab at UC Berkeley, and I joined the team in the fall of my freshman year. Over two thousand students have benefited from Autoremind and we continue looking to expand its reach and impact. </p>
                    <p className="my-4">Our research has been published in SIGCSE, the premier conference for computer science education. You can view our paper <a href="https://2027.sigcse-ts.acm.org/details/sigcse-ts-2027-posters/37/AutoRemind-a-Reminder-System-for-Managing-Course-Deadlines" target="_blank" className='underline '><NoStyleCryptotext text="here"/></a>.</p>
                    <img src="/autoremind/calendar.png" alt="Autoremind calendar integration" className="w-full rounded-lg" />
                </section>

                <section className="pb-12">
                    <p className="">My work on Autoremind involved developing the calendar integration system, allowing students to add Calendar tasks for their assignments. I also helped develop the instructor page, allowing staff to connect their courses to Autoremind directly using LLM-based extraction.</p>
                    <p className="mt-4">If you're interested in learning more about Autoremind, you can check out the website <a href="https://autoremind.eecs.berkeley.edu" target="_blank" className='underline'><NoStyleCryptotext text="here"/></a>.</p>
                </section>

                <Bottombuttons currentProject="autoremind" />
            </div>
        </div>
    )
}

export default AutoremindPage
