"use client";

import Link from 'next/link';
import { personalInfo } from '@/lib/data';
import { useState } from 'react';

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <header className="bg-white shadow-sm sticky top-0 z-50">
            <nav className="container mx-auto px-4 py-4">
                <div className="flex items-center justify-between">
                    <Link href="/" className="text-xl md:text-2xl font-bold text-gray-900 font-display">
                        {personalInfo.name}
                    </Link>
                    
                    {/* Hamburger Menu Button */}
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="md:hidden flex flex-col gap-1.5 p-2"
                        aria-label="Toggle menu"
                    >
                        <span className={`w-6 h-0.5 bg-gray-900 transition-all ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`} />
                        <span className={`w-6 h-0.5 bg-gray-900 transition-all ${isMenuOpen ? 'opacity-0' : ''}`} />
                        <span className={`w-6 h-0.5 bg-gray-900 transition-all ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
                    </button>

                    {/* Desktop Menu */}
                    <ul className="hidden md:flex gap-6">
                        <li>
                            <Link
                                href="/"
                                className="text-gray-700 hover:text-blue-600 transition"
                            >
                                Inicio
                            </Link>
                        </li>
                        <li>
                            <Link
                                href="/projects"
                                className="text-gray-700 hover:text-blue-600 transition"
                            >
                                Proyectos
                            </Link>
                        </li>
                        <li>
                            <Link
                                href="/about"
                                className="text-gray-700 hover:text-blue-600 transition"
                            >
                                Sobre Mí
                            </Link>
                        </li>
                        <li>
                            <Link
                                href="/contacto"
                                className="text-gray-700 hover:text-blue-600 transition"
                            >
                                Contacto
                            </Link>
                        </li>
                    </ul>
                </div>

                {/* Mobile Menu */}
                <div className={`md:hidden transition-all duration-300 ease-in-out ${isMenuOpen ? 'max-h-64 opacity-100 mt-4' : 'max-h-0 opacity-0 overflow-hidden'}`}>
                    <ul className="flex flex-col gap-4 py-4">
                        <li>
                            <Link
                                href="/"
                                className="block text-gray-700 hover:text-blue-600 transition py-2"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                Inicio
                            </Link>
                        </li>
                        <li>
                            <Link
                                href="/projects"
                                className="block text-gray-700 hover:text-blue-600 transition py-2"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                Proyectos
                            </Link>
                        </li>
                        <li>
                            <Link
                                href="/about"
                                className="block text-gray-700 hover:text-blue-600 transition py-2"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                Sobre Mí
                            </Link>
                        </li>
                        <li>
                            <Link
                                href="/contacto"
                                className="block text-gray-700 hover:text-blue-600 transition py-2"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                Contacto
                            </Link>
                        </li>
                    </ul>
                </div>
            </nav>
        </header>
    );
}