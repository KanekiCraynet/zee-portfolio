import Image from "next/image";
import Link from "next/link";
import { ContactForm } from "./contact-form";

const links={github:"https://github.com/KanekiCraynet",linkedin:"https://www.linkedin.com/in/phalosa-nugroho/",email:"mailto:osanugroho03@gmail.com"};
function Shell({eyebrow,title,intro,children}:{eyebrow:string;title:string;intro:string;children:React.ReactNode}){
 return <div className="mx-auto w-full max-w-5xl px-5 pb-32 pt-28 sm:px-8 md:pb-20 md:pt-36">
  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-red-800">{eyebrow}</p>
  <h1 className="mt-4 max-w-3xl font-serif text-5xl leading-[1.02] tracking-tight text-neutral-950 sm:text-7xl">{title}</h1>
  <p className="mt-6 max-w-2xl text-lg leading-8 text-neutral-700">{intro}</p>
  <div className="mt-12">{children}</div>
 </div>;
}
function Actions(){return <div className="mt-8 flex flex-wrap gap-3">
 <a className="rounded-full bg-neutral-950 px-5 py-3 font-semibold text-white" href={links.email}>Email me</a>
 <a className="rounded-full border border-black/20 px-5 py-3 font-semibold" href={links.github} target="_blank" rel="noreferrer">GitHub</a>
 <a className="rounded-full border border-black/20 px-5 py-3 font-semibold" href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
</div>;}

export function HomePage(){return <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 pb-32 pt-28 sm:px-8 md:grid-cols-[1.15fr_.85fr] md:items-center md:pb-20 md:pt-36">
 <section>
  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-red-800">Dzakri Phalosa Nugroho · Indonesia · Remote worldwide</p>
  <h1 className="mt-5 font-serif text-6xl leading-[0.98] tracking-tight text-neutral-950 sm:text-7xl">I build web and Android products for clients abroad.</h1>
  <p className="mt-6 max-w-xl text-lg leading-8 text-neutral-700">Full-Stack Developer | Android & Open Source | Agentic QA. Working with TypeScript, Kotlin, and Laravel. I take products from the first version to a release people can actually use.</p>
  <Actions/>
  <div className="mt-12 grid gap-3 sm:grid-cols-3">
   {[["Work","Products and open source","/work"],["Services","What I can build for you","/services"],["Background","Experience and education","/background"]].map(([t,d,h])=>
   <Link key={h} href={h} className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-black/5 transition hover:-translate-y-0.5"><strong className="block text-lg">{t}</strong><span className="mt-1 block text-sm leading-6 text-neutral-600">{d}</span></Link>)}
  </div>
 </section>
 <figure className="order-first md:order-none">
  <Image src="/avatar.png" alt="Dzakri Phalosa Nugroho" width={720} height={900} priority className="aspect-[4/5] w-full rounded-[2rem] object-cover object-top shadow-xl"/>
  <figcaption className="mt-3 text-sm text-neutral-600">S1 Informatika, Universitas Muhammadiyah Kendal Batang. Graduated 10 September 2026.</figcaption>
 </figure>
</div>;}

const work=[
 ["Tinydroid","5 merged upstream PRs","Android compatibility layer (zhinea/tinydroid): lent-app lookup (#63), serve layout (#65), media-effects race (#127), archive extraction cap (#128), and activity result cancellation (#140), all merged upstream.","https://github.com/zhinea/tinydroid/pulls?q=is%3Apr+author%3AKanekiCraynet+is%3Amerged"],
 ["Literate","Android novel and comic reader","A Kotlin and Jetpack Compose app with synced collections, downloads, account sign-in, and on-device translation. Built and released independently.","https://github.com/KanekiCraynet/literate"],
 ["Muse Agentic Orchestra","Open-source agent workflow","A public framework for routing work between AI agents, handing tasks over cleanly, and checking results before delivery.","https://github.com/KanekiCraynet/muse-agentic-orchestra"],
 ["KomikStream","Reading platform, paused","Manga, manhwa, and manhua reading platform with catalog, multi-mode reader, bookmarks, and reading history. React Router 7, TypeScript, Prisma. Currently paused.","https://github.com/KanekiCraynet/komikstream"],
 ["Open source","tinydroid, PapaParse, and honox","Contributions reviewed and merged upstream. Small changes, handled properly, in projects other people depend on.","https://github.com/KanekiCraynet"],
 ["Zenzee Web Solutions","Licensed digital platform service","A licensed Indonesian digital platform and top-up service, registered as a micro-enterprise and operated directly by Dzakri Phalosa Nugroho.","/contact"],
 ["Company profile website","Laravel web application","Built as the sole developer during an internship, including content management, role-based access, media, and reporting views.","https://github.com/KanekiCraynet/profile-company"],
];
export function WorkPage(){return <Shell eyebrow="Work" title="Selected work, without the noise." intro="A few things I have built or contributed to. Each one links to the code or project, so you can judge the work directly.">
 <div className="divide-y divide-black/10 border-y border-black/10">{work.map(([name,kind,desc,href],i)=>
 <article key={name} className="grid gap-3 py-8 md:grid-cols-[4rem_1fr_1.2fr] md:gap-8">
  <span className="font-mono text-sm text-red-800">0{i+1}</span>
  <div><h2 className="font-serif text-3xl">{name}</h2><p className="mt-1 text-sm font-medium text-neutral-600">{kind}</p></div>
  <div><p className="leading-8 text-neutral-700">{desc}</p><a href={href} target="_blank" rel="noreferrer" className="mt-3 inline-block font-semibold underline decoration-red-700 decoration-2 underline-offset-4">View project</a></div>
 </article>)}</div>
</Shell>;}

const services=[
 ["Web applications","Company websites, dashboards, internal tools, and customer-facing products. I can build the backend, interface, and deployment as one coherent product."],
 ["Android applications","Native Android apps with Kotlin and Jetpack Compose, including accounts, offline data, downloads, and release builds."],
 ["Fix and finish","Existing projects that are slow, broken, unfinished, or hard to release. I find the actual problem, fix it, and leave the project easier to maintain."],
];
export function ServicesPage(){return <Shell eyebrow="Services" title="What I can help you build." intro="I work remotely with clients and teams abroad. Clear milestones, async updates, and a working result at each step.">
 <div className="grid gap-4 md:grid-cols-3">{services.map(([t,d])=><article key={t} className="rounded-[2rem] bg-white p-7 shadow-sm ring-1 ring-black/5"><h2 className="font-serif text-3xl">{t}</h2><p className="mt-4 leading-8 text-neutral-700">{d}</p></article>)}</div>
 <div className="mt-10 rounded-[2rem] bg-neutral-950 p-7 text-white sm:p-10"><h2 className="font-serif text-4xl text-white">Have something in mind?</h2><p className="mt-3 max-w-xl leading-8 text-neutral-300">Tell me what you are building, what already exists, and when it needs to work.</p><Link href="/contact" className="mt-6 inline-block rounded-full bg-white px-5 py-3 font-semibold text-neutral-950">Start a conversation</Link></div>
</Shell>;}

const background=[
 ["2025 — Present","Independent software developer","Building and releasing Literate and Muse Agentic Orchestra, alongside freelance and open-source work."],
 ["Feb — Jul 2025","Web developer intern","PT Lestari Jaya Bangsa Indonesia. Sole developer of the company profile website."],
 ["Jan — Aug 2025","Customer service and IT operations","Front-line support, networking, and keeping machines running under daily use."],
 ["2022 — 2026","S1 Informatika","Universitas Muhammadiyah Kendal Batang. Graduated 10 September 2026."],
];
export function BackgroundPage(){return <Shell eyebrow="Background" title="How I got here." intro="I studied informatics, worked in IT operations, built a production website during my internship, and now develop products independently.">
 <div className="divide-y divide-black/10 border-y border-black/10">{background.map(([date,role,desc])=>
 <article key={role} className="grid gap-2 py-7 md:grid-cols-[11rem_1fr_1.3fr] md:gap-8"><p className="font-mono text-sm text-red-800">{date}</p><h2 className="text-xl font-semibold">{role}</h2><p className="leading-8 text-neutral-700">{desc}</p></article>)}</div>
 <p className="mt-8 max-w-2xl leading-8 text-neutral-700">My main tools are TypeScript, Kotlin Android, and Laravel, with agentic QA for verification. I choose the rest based on the product, not the other way around.</p>
</Shell>;}

export function ContactPage(){return <Shell eyebrow="Contact" title="Tell me what you are building." intro="For client work, remote roles, or a product that needs finishing. I reply by email.">
 <div className="grid gap-10 md:grid-cols-[.8fr_1.2fr]">
  <div><Actions/><p className="mt-8 leading-8 text-neutral-700">Based in Pekalongan, Indonesia.<br/>Available for remote work worldwide.</p></div>
  <div className="rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-black/5 sm:p-8"><ContactForm/></div>
 </div>
</Shell>;}
