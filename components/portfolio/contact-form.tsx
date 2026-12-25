"use client";
import { useState } from "react";
export function ContactForm(){
 const [state,setState]=useState<"idle"|"sending"|"sent"|"error">("idle");
 async function submit(e:React.FormEvent<HTMLFormElement>){
  e.preventDefault(); setState("sending");
  const data=Object.fromEntries(new FormData(e.currentTarget));
  try{const r=await fetch("/api/send",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(data)});
  if(!r.ok) throw new Error(); setState("sent"); e.currentTarget.reset();}catch{setState("error");}
 }
 const field="w-full rounded-2xl border border-black/15 bg-white px-4 py-3 text-base text-neutral-900 outline-none focus:border-red-700";
 return <form onSubmit={submit} className="grid gap-4">
  <input name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true"/>
  <label className="grid gap-2 text-sm font-medium">Name<input required name="name" className={field} placeholder="Your name"/></label>
  <label className="grid gap-2 text-sm font-medium">Email<input required type="email" name="email" className={field} placeholder="you@company.com"/></label>
  <label className="grid gap-2 text-sm font-medium">Message<textarea required name="message" rows={6} className={field} placeholder="What are we building?"/></label>
  <button disabled={state==="sending"} className="rounded-full bg-neutral-900 px-6 py-3.5 font-semibold text-white disabled:opacity-60">{state==="sending"?"Sending…":"Send message"}</button>
  {state==="sent"&&<p role="status" className="text-green-800">Message sent. I’ll reply by email.</p>}
  {state==="error"&&<p role="alert" className="text-red-800">Sending failed. <a className="font-semibold underline" href="mailto:osanugroho03@gmail.com">Email me directly instead.</a></p>}
 </form>;
}
