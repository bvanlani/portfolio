'use client'

import Link from "next/link"
import {motion} from "motion/react"
import {usePathname} from "next/navigation"
import { Disclosure, DisclosureButton, DisclosurePanel} from '@headlessui/react'
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'

const navigation = [
    {name: "Home", href: "/"},
    {name: "Projects", href: "/projects"},
    {name: "About Me", href: "/about-me"},
    {name: "Contact", href: "/contact"}
]

export default function Navbar(){
    const pathname = usePathname();

    return(
        <header className="flex justify-center sm:pt-4">
            <Disclosure as='nav' className="relative bg-surface sm:grow-0 grow sm:rounded-full flex sm:p-0 p-2">
                {/* <div className="px-2 rounded-full font-mono font-bold bg-accent flex items-center text-surface cursor-pointer transition ease-in-out duration-300 hover:scale-110">bvanlan</div> */}
                <DisclosureButton className="px-1 bg-surface rounded-full border-2 border-solid border-border items-center sm:hidden ml-auto group">
                    <Bars3Icon aria-hidden="true" className="block size-6 group-data-open:hidden"></Bars3Icon>
                    <XMarkIcon aria-hidden="true" className="hidden size-6 group-data-open:block"></XMarkIcon>
                </DisclosureButton>
                <div className="hidden sm:flex ml-auto items-center gap-8">
                    {navigation.map((item) =>{
                        const isActive = pathname === item.href;

                        return(
                            <Link
                                key={item.name}
                                href={item.href}
                                aria-current={isActive ? "page" : undefined}
                                className={`relative flex items-center font-mono font-bold px-4 py-2`}
                            >
                                {isActive && (
                                    <motion.div
                                        layoutId="active-nav"
                                        transition={{
                                            type:"spring",
                                            stiffness: 500,
                                            damping: 35,
                                        }}
                                        className="absolute inset-0 rounded-full bg-accent"
                                    />
                                )}
                                <span
                                    className={`relative z-10 transition-colors duration-300 ${
                                        isActive
                                        ? "text-surface"
                                        : "text-text-secondary hover:text-accent"

                                    }`}
                                >
                                    {item.name}
                                </span>
                            </Link>
                        )
                    })}
                </div>
                <DisclosurePanel className="absolute left-0 top-full w-full sm:hidden">
                    <div className="bg-surface border border-border p-2 shadow-lg">
                        {navigation.map((item) =>(
                                <DisclosureButton
                                    as={Link}
                                    key={item.name}
                                    href={item.href}
                                    aria-current={pathname === item.href ? "page" : undefined}
                                    className={`${pathname === item.href ? 'text-accent' : 'text-text-primary'} flex items-center`}
                                >
                                {item.name}
                                </DisclosureButton>
                            ))} 
                    </div>
                </DisclosurePanel>
            </Disclosure>
        </header>
    )
}