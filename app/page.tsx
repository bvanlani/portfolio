'use client'

import Link from "next/link"
import {useState} from "react"
import { ChevronDownIcon } from '@heroicons/react/24/outline'

export default function Page(){
  const [ openDefinition, setOpenDefinition] = useState<number | null>(null)

  const definitions = [
    {definition: "Computer Science Student", description: "Pursuing a B.S. in Computer Science at the University of Wisconsin-Madison."},
    {definition: "Full Stack Developer", description: "Creates modern, responsive web applications with an emphasis on usability and clean aesthetic."},
    {definition: "Aspiring Cybersecurity Professional", description: "Continuously exploring system security, networking, and defensive technologies."}
  ]

  return (
    <>
      <div className="flex justify-around sm:mt-40 mt-20">
        <div className="flex flex-col sm:gap-12 gap-4 p-6 sm:rounded-2xl bg-surface sm:w-4xl w-full">
          <div className="flex sm:gap-4 items-baseline sm:flex-row flex-col">
            <h1 className="font-bold sm:text-7xl text-4xl text-accent">Ben Van Laningham</h1>
            <p className="font-semibold sm:text-3xl text-lg">Noun</p>
          </div>
          <div className="font-bold sm:text-4xl text-xl flex flex-col sm:pl-10 pl-6">
            <ul className="list-decimal marker:text-accent sm:space-y-6 space-y-2">
              {definitions.map((item)=>{
                return(
                  <li>
                    <div className="inline-block ml-2">
                      <div className="overflow-hidden flex flex-col group">
                        <button 
                          className="cursor-pointer flex justify-between" 
                          onClick={()=> setOpenDefinition(openDefinition == definitions.indexOf(item)? null : definitions.indexOf(item))}
                          aria-expanded={openDefinition == definitions.indexOf(item)}
                          aria-controls={`definition-${definitions.indexOf(item)}`}
                        >
                          <p className="text-left">{item.definition}</p>
                          <ChevronDownIcon className={`text-right stroke-3 size-10 transition-transform duration-700 ease-in-out ${openDefinition == definitions.indexOf(item)? "rotate-180" : "rotate-0" }`}></ChevronDownIcon>
                        </button>
                        <p 
                          className={`font-normal sm:text-2xl text-lg italic text-text-muted transition-all duration-700 ease-in-out ${openDefinition == definitions.indexOf(item)? "opacity-100 max-h-32 sm:mt-2" : "opacity-0 max-h-0 mt-0" }`}
                          id="definition-1"
                        >
                          {item.description}
                        </p>  
                      </div>
                    </div>
                  </li>
              )})}
            </ul>
          </div>
          <div className="flex flex-col sm:gap-2">
            <p className="font-semibold sm:text-2xl text-lg">See also</p>
            <div className="flex gap-2 text-surface font-bold sm:text-lg text-sm">
              <Link href="/projects" className="px-2 rounded-full bg-accent flex items-center cursor-pointer transition ease-in-out duration-300 hover:scale-110">Projects</Link>
              <Link href="/about-me" className="px-2 rounded-full bg-accent flex items-center cursor-pointer transition ease-in-out duration-300 hover:scale-110">About Me</Link>
              <Link href="/contact" className="px-2 rounded-full bg-accent flex items-center cursor-pointer transition ease-in-out duration-300 hover:scale-110">Contact</Link>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}