'use client'

import Link from "next/link"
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
        <header className="flex justify-center sm:pt-2">
            <Disclosure as='nav' className="relative bg-surface sm:w-1/2 w-full sm:rounded-full flex p-2">
                <div className="px-2 rounded-full font-mono font-bold bg-accent flex items-center text-surface">bvanlan</div>
                <DisclosureButton className="px-1 bg-surface rounded-full border-2 border-solid border-border flex justify-around items-center sm:hidden ml-auto group">
                    <Bars3Icon aria-hidden="true" className="block size-6 group-data-open:hidden"></Bars3Icon>
                    <XMarkIcon aria-hidden="true" className="hidden size-6 group-data-open:block"></XMarkIcon>
                </DisclosureButton>
                <div className="hidden sm:flex ml-auto items-center gap-8 px-6">
                    {navigation.map((item) =>(
                        <Link
                            key={item.name}
                            href={item.href}
                            aria-current={pathname === item.href ? "page" : undefined}
                            className={`${pathname === item.href ? 'text-accent' : 'text-text-primary'} flex items-center`}
                        >
                        {item.name}
                        </Link>
                    ))}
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