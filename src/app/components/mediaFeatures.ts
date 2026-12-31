export type MediaFeature = {
    name: string
    href: string
    image: string | null
    imageAlt: string
    logo: string | null
    logoAlt: string
}

export const homepageMediaFeatures: MediaFeature[] = [
    {
        name: 'CNN',
        href: 'https://www.cnn.com/2025/09/27/tech/sillicon-valley-seniors-ai-course',
        image: '/news/cnn.png',
        imageAlt: 'CNN feature story',
        logo: '/logos/cnnlogo.webp',
        logoAlt: 'CNN',
    },
    {
        name: 'NBC Bay Area',
        href: 'https://www.nbcbayarea.com/video/news/local/sf-teen-is-helping-other-students-learn-computer-coding/3953420/',
        image: '/news/nbcbayarea.png',
        imageAlt: 'NBC Bay Area feature story',
        logo: '/logos/nbcbayarea.webp',
        logoAlt: 'NBC Bay Area',
    },
    {
        name: 'KTVU Fox',
        href: 'https://www.ktvu.com/news/teen-teaching-ai-free-grows-program-international-movement',
        image: '/news/fox.png',
        imageAlt: 'Fox image',
        logo: '/logos/foxlogo.webp',
        logoAlt: 'KTVU Fox',
    },
    {
        name: 'Diller Teen Tikkun Olam Award',
        href: 'https://dillerteenawards.org/recipient/jacob-shaul/',
        image: '/news/diller.png',
        imageAlt: '',
        logo: '/logos/dillerlogo.png',
        logoAlt: 'Diller Teen Tikkun Olam Award',
    },
]

export const mediaFeatures: MediaFeature[] = [
    ...homepageMediaFeatures,
    {
        name: 'AutoRemind Research Paper',
        href: 'https://2027.sigcse-ts.acm.org/details/sigcse-ts-2027-posters/37/AutoRemind-a-Reminder-System-for-Managing-Course-Deadlines',
        image: '/autoremind/wide.png',
        imageAlt: 'AutoRemind research paper',
        logo: "/logos/sigcse.png",
        logoAlt: 'AutoRemind',
    },
    {
        name: 'San Francisco Chronicle',
        href: 'https://www.sfchronicle.com/college-admissions/article/college-application-university-california-20889356.php',
        image: '/news/sfchronicle.png',
        imageAlt: 'San Francisco Chronicle story featuring Jacob Shaul teaching students',
        logo: "/logos/sflogo.webp",
        logoAlt: '',
    },
]
