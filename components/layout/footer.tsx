import Link from "next/link";
export function Footer(){
 return <footer className="border-t border-black/10 pb-24 md:pb-0">
  <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-10 text-sm text-neutral-600 sm:px-8 md:flex-row md:items-center md:justify-between">
   <p>© {new Date().getFullYear()} Dzakri Phalosa Nugroho</p>
   <div className="flex flex-wrap gap-5 font-medium">
    <a href="https://github.com/KanekiCraynet" target="_blank" rel="noreferrer">GitHub</a>
    <a href="https://www.linkedin.com/in/phalosa-nugroho/" target="_blank" rel="noreferrer">LinkedIn</a>
    <a href="mailto:osanugroho03@gmail.com">Email</a>
    <Link href="/contact">Contact</Link>
   </div>
  </div>
 </footer>;
}
