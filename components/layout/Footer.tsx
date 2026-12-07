import Link from 'next/link'
import React from 'react'

const Footer = () => {
  return (
            <footer className="bg-[#FCFCFA] px-6">
            <div className="mx-auto flex max-w-[1260px] flex-col gap-6 border-t border-gray-200 py-10 md:flex-row md:items-center md:justify-between">
                <Link
                    href="/"
                    className="text-xl font-bold tracking-tight"
                >
                    Sunrise
                </Link>

                <nav
                    aria-label="フッターナビゲーション"
                    className="flex flex-wrap gap-6 text-sm"
                >
                    <Link href="/works">Works</Link>
                    <Link href="/articles">Articles</Link>
                    <Link href="/about">About</Link>
                    <Link href="/contact">Contact</Link>
                </nav>
            </div>
        </footer>
  )
}

export default Footer