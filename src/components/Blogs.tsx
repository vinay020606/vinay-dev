'use client';

import React from 'react';
import { blogs } from '../data/portfolio';
import { FadeIn, FadeInStagger } from './FadeIn';

export default function Blogs() {
    return (
        <section id="blogs" className="max-w-4xl mx-auto py-12 px-8 pb-16">
            <FadeIn>
                <h2 className="text-2xl font-normal mb-8 font-serif text-neutral-900 dark:text-white">
                    Blogs <span className="text-neutral-500 dark:text-neutral-400">#</span>
                </h2>
            </FadeIn>

            {blogs.length === 0 ? (
                <FadeIn>
                    <div className="py-10 flex flex-col items-start gap-2">
                        <p className="text-sm font-mono text-neutral-400 dark:text-neutral-500">
                            Posts coming soon.
                        </p>
                        <p className="text-xs text-neutral-300 dark:text-neutral-600 font-mono">
                            Add entries to <code className="bg-neutral-100 dark:bg-white/5 px-1.5 py-0.5 rounded">src/data/portfolio.ts</code> → blogs array.
                        </p>
                    </div>
                </FadeIn>
            ) : (
                <FadeInStagger>
                    <div className="flex flex-col gap-1">
                        {blogs.map((blog, idx) => (
                            <FadeIn key={idx}>
                                <a
                                    href={blog.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group flex items-center justify-between p-4 rounded-lg border border-transparent hover:border-neutral-100 dark:hover:border-white/5 hover:bg-neutral-50 dark:hover:bg-white/5 transition-all duration-300"
                                >
                                    <div className="flex items-start gap-4 flex-1 min-w-0">
                                        <span className="mt-0.5 text-neutral-400 dark:text-neutral-600 font-mono text-xs flex-shrink-0">
                                            {String(idx + 1).padStart(2, '0')}
                                        </span>
                                        <div className="flex flex-col gap-1 min-w-0">
                                            <h3 className="text-base font-medium text-neutral-800 dark:text-neutral-200 group-hover:text-black dark:group-hover:text-white transition-colors truncate">
                                                {blog.title}
                                            </h3>
                                            {(blog.date || blog.tag || blog.readTime) && (
                                                <div className="flex items-center gap-3 flex-wrap">
                                                    {blog.tag && (
                                                        <span className="text-[10px] uppercase tracking-wider font-mono text-blue-500 dark:text-blue-400">
                                                            {blog.tag}
                                                        </span>
                                                    )}
                                                    {blog.date && (
                                                        <span className="text-xs font-mono text-neutral-400 dark:text-neutral-500">
                                                            {blog.date}
                                                        </span>
                                                    )}
                                                    {blog.readTime && (
                                                        <span className="text-xs font-mono text-neutral-400 dark:text-neutral-500">
                                                            {blog.readTime}
                                                        </span>
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    <span className="ml-4 flex-shrink-0 text-neutral-300 dark:text-neutral-700 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform duration-300">
                                        ↗
                                    </span>
                                </a>
                            </FadeIn>
                        ))}
                    </div>
                </FadeInStagger>
            )}
        </section>
    );
}
