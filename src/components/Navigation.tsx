"use client"

import Link from "next/link"
import { useState } from "react"

export default function Navigation() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

    return (
        <header className="bg-white border-b border-border sticky top-0 z-40 shadow-sm">
            <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
                {/* Logo (left) */}
                <Link href="/" className="flex items-center gap-2">
                    <img src="/images/logo.png" alt="PROJEXO" className="h-8 md:h-10 w-auto object-contain" />
                </Link>

                {/* Navigation (center-ish) */}
                <nav className="hidden md:flex items-center gap-8 pl-8 mr-auto">
                    <Link href="/" className="text-sm font-semibold text-text-dark hover:text-primary transition-colors">Home</Link>
                    <Link href="#services" className="text-sm font-semibold text-text-dark hover:text-primary transition-colors">Services</Link>
                    <Link href="#about" className="text-sm font-semibold text-text-dark hover:text-primary transition-colors">About</Link>
                    <Link href="#contact" className="text-sm font-semibold text-text-dark hover:text-primary transition-colors">Contact</Link>
                </nav>

                {/* Buttons (right) */}
                <div className="hidden md:flex items-center gap-6">
                    <Link 
                        href="#contact"
                        className="text-sm font-bold text-primary hover:text-primary-dark transition-colors"
                    >
                        Contact Us
                    </Link>
                    <Link 
                        href="#contact"
                        className="text-sm font-bold bg-primary text-white px-6 py-[10px] h-[40px] flex items-center rounded-button hover:bg-primary-dark transition-all transform hover:-translate-y-0.5 shadow-sm"
                    >
                        Get Help Now
                    </Link>
                </div>

                {/* Mobile Hamburger */}
                <button
                    className="md:hidden text-slate-900 p-2"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        {mobileMenuOpen ? (
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        ) : (
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                        )}
                    </svg>
                </button>
            </div>

            {/* Mobile menu */}
            {mobileMenuOpen && (
                <div className="md:hidden bg-white border-t border-border px-4 py-4 shadow-xl absolute w-full left-0 z-50">
                    <div className="flex flex-col gap-4">
                        <Link href="/" onClick={() => setMobileMenuOpen(false)} className="text-text-dark hover:text-primary font-semibold text-lg py-2 border-b border-border/50">Home</Link>
                        <Link href="#services" onClick={() => setMobileMenuOpen(false)} className="text-text-dark hover:text-primary font-semibold text-lg py-2 border-b border-border/50">Services</Link>
                        <Link href="#about" onClick={() => setMobileMenuOpen(false)} className="text-text-dark hover:text-primary font-semibold text-lg py-2 border-b border-border/50">About</Link>
                        <Link href="#contact" onClick={() => setMobileMenuOpen(false)} className="text-text-dark hover:text-primary font-semibold text-lg py-2 border-b border-border/50">Contact</Link>
                        
                        <div className="flex flex-col gap-3 mt-4">
                            <Link 
                                href="#contact"
                                onClick={() => setMobileMenuOpen(false)}
                                className="w-full text-center py-3 rounded-button font-bold text-primary border-2 border-primary/20 bg-primary/5"
                            >
                                Contact Us
                            </Link>
                            <Link 
                                href="#contact"
                                onClick={() => setMobileMenuOpen(false)}
                                className="w-full bg-primary text-white text-center py-3 rounded-button font-bold shadow-md"
                            >
                                Get Help Now
                            </Link>
                        </div>
                    </div>
                </div>
            )}
        </header>
    )
}
