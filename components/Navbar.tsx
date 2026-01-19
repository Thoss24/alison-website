// components/Navbar.tsx
'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { NAV_LINKS } from '@/lib/routes'
import clsx from 'clsx'

export default function Navbar() {
    const pathname = usePathname()

    return (
        <header className="border-b">
            <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
                <span className="text-lg font-semibold">Alison Tuckett Reiki</span>

                <ul className="flex gap-6">
                    {NAV_LINKS.map(({ href, label }) => {
                        const isActive = pathname === href

                        return (
                            <li key={href}>
                                <Link
                                    href={href}
                                    className={clsx(
                                        'text-sm font-medium transition-colors',
                                        isActive
                                            ? 'text-blue-600'
                                            : 'text-gray-600 hover:text-gray-900'
                                    )}
                                >
                                    {label}
                                </Link>
                            </li>
                        )
                    })}
                </ul>
            </nav>
        </header>
    )
}
