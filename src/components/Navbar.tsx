'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Sun, Moon, MonitorSmartphone } from 'lucide-react';
import { useTheme } from 'next-themes';

export default function Navbar() {
    const [mounted, setMounted] = useState(false);
    const { theme, setTheme } = useTheme();
    const [activeSection, setActiveSection] = useState('home');
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        setMounted(true);

        const handleScroll = () => setScrolled(window.scrollY > 10);
        window.addEventListener('scroll', handleScroll, { passive: true });

        const sectionIds = ['home', 'projects', 'blogs', 'resume'];
        const observers: IntersectionObserver[] = [];

        sectionIds.forEach((id) => {
            const el = document.getElementById(id);
            if (!el) return;
            const observer = new IntersectionObserver(
                ([entry]) => { if (entry.isIntersecting) setActiveSection(id); },
                { rootMargin: '-40% 0px -55% 0px' }
            );
            observer.observe(el);
            observers.push(observer);
        });

        return () => {
            window.removeEventListener('scroll', handleScroll);
            observers.forEach((o) => o.disconnect());
        };
    }, []);

    const navItems = [
        { name: 'home', path: '#home' },
        { name: 'projects', path: '#projects' },
        { name: 'blogs', path: '#blogs' },
        { name: 'resume', path: '#resume' },
    ];

    return (
        <nav className={`fixed top-0 w-full backdrop-blur-xl bg-white/70 dark:bg-neutral-950/70 border-b z-50 transition-all duration-300 ${
            scrolled
                ? 'border-neutral-200/80 dark:border-white/10 shadow-sm shadow-neutral-200/50 dark:shadow-black/20'
                : 'border-neutral-200/50 dark:border-white/5'
        }`}>
            <div className="max-w-4xl mx-auto px-8 py-4 flex justify-between items-center">
                <div className="flex gap-8 text-sm font-medium">
                    {navItems.map((item) => (
                        <Link
                            key={item.name}
                            href={item.path}
                            onClick={() => setActiveSection(item.name)}
                            className={`cursor-pointer transition-colors duration-200 ${
                                activeSection === item.name
                                    ? 'text-neutral-900 dark:text-white'
                                    : 'text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white'
                            }`}
                        >
                            {item.name}
                        </Link>
                    ))}
                </div>

                <div className="flex gap-2 items-center">
                    {mounted && (
                        <>
                            <button
                                onClick={() => setTheme('light')}
                                className={`w-9 h-9 rounded-lg border border-neutral-200 dark:border-white/10 flex items-center justify-center transition-all duration-200 ${theme === 'light' ? 'bg-white dark:bg-white/5' : 'bg-transparent'}`}
                            >
                                <Sun size={18} className={theme === 'light' ? 'text-neutral-900 dark:text-white' : 'text-neutral-500 dark:text-neutral-400'} />
                            </button>
                            <button
                                onClick={() => setTheme('system')}
                                className={`w-9 h-9 rounded-lg border border-neutral-200 dark:border-white/10 flex items-center justify-center transition-all duration-200 ${theme === 'system' ? 'bg-white dark:bg-white/5' : 'bg-transparent'}`}
                            >
                                <MonitorSmartphone size={18} className={theme === 'system' ? 'text-neutral-900 dark:text-white' : 'text-neutral-500 dark:text-neutral-400'} />
                            </button>
                            <button
                                onClick={() => setTheme('dark')}
                                className={`w-9 h-9 rounded-lg border border-neutral-200 dark:border-white/10 flex items-center justify-center transition-all duration-200 ${theme === 'dark' ? 'bg-white dark:bg-white/5' : 'bg-transparent'}`}
                            >
                                <Moon size={18} className={theme === 'dark' ? 'text-neutral-900 dark:text-white' : 'text-neutral-500 dark:text-neutral-400'} />
                            </button>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
}
