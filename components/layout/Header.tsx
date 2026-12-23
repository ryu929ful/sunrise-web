"use client"
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

const Header = () => {
    const navigation = [
        {label:"Home",href:"/"},
        {label:"Works",href:"/works"},
        {label:"Articles",href:"/articles"},
        {label:"About",href:"/about"},
        {label:"Notice",href:"/notice"},
    ]
    const pathname = usePathname()
    const [isOpen,setIsOpen] = useState<boolean>(false)
    const isActive = (href:string) => {
        return href === "/"?
        pathname === "/":
        pathname.startsWith(href)
    }
  return (
            <header className="border-b border-gray-200 bg-white">
            <div className="mx-auto flex h-[90px] max-w-[1260px] items-center justify-between px-6">
                <Link
                    href="/"
                    className="text-[26px] font-bold tracking-tight"
                >
                    Sunrise
                </Link>

                <nav
                    aria-label="メインナビゲーション"
                    className="hidden items-center gap-10 md:flex"
                >
                    {navigation.map(item => (
                        <Link
                            key={item.href}
                            href={item.href}
                            aria-current={isActive(item.href) ? "page" : undefined}
                            className={`text-sm transition-colors hover:text-gray-500 ${
                                isActive(item.href)
                                    ? "font-bold"
                                    : "font-medium"
                            }`}
                        >
                            {item.label}
                        </Link>
                    ))}
                </nav>

                {/* SP menu button */}
                <button
                    type="button"
                    className="text-sm font-medium md:hidden"
                    aria-expanded={isOpen}
                    aria-controls="mobile-navigation"
                    onClick={() => setIsOpen(prev => !prev)}
                >
                    {isOpen ? "Close ×" : "Menu ☰"}
                </button>
            </div>

            {/* SP navigation */}
            {isOpen && (
                <nav
                    id="mobile-navigation"
                    aria-label="モバイルナビゲーション"
                    className="border-t border-gray-200 px-6 py-6 md:hidden"
                >
                    <div className="flex flex-col gap-6">
                        {navigation.map(item => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className="text-lg font-medium"
                                aria-current={isActive(item.href) ? "page" : undefined}
                                onClick={() => setIsOpen(false)}
                            >
                                {item.label}
                            </Link>
                        ))}
                    </div>
                </nav>
            )}
        </header>
  )
}

export default Header