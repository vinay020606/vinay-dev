'use client';

import React from 'react';
import { resume } from '../data/portfolio';
import { FadeIn, FadeInStagger } from './FadeIn';

export default function Resume() {
    return (
        <section id="resume" className="max-w-4xl mx-auto py-12 px-8">
            <FadeIn>
                <h2 className="text-2xl font-normal mb-8 font-serif text-neutral-900 dark:text-white">
                    Resume <span className="text-neutral-500 dark:text-neutral-400">#</span>
                </h2>
            </FadeIn>

            <div className="space-y-12">
                <div>
                    <FadeIn>
                        <h3 className="text-lg font-medium text-neutral-900 dark:text-white mb-6 font-serif">
                            Experience
                        </h3>
                    </FadeIn>
                    <FadeInStagger>
                        <div className="border-l border-dashed border-neutral-200 dark:border-white/10 ml-1 pl-8 space-y-8">
                            {resume.experience.map((exp, idx) => (
                                <FadeIn key={idx}>
                                    <div className="relative group">
                                        <span className="absolute -left-[37px] top-1.5 w-2.5 h-2.5 rounded-full bg-neutral-200 dark:bg-neutral-800 ring-4 ring-white dark:ring-neutral-950 group-hover:bg-blue-500 transition-colors duration-300"></span>
                                        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-1">
                                            <h4 className="text-base font-medium text-neutral-900 dark:text-white">{exp.role}</h4>
                                            <span className="text-xs font-mono text-neutral-400 dark:text-neutral-500">{exp.duration}</span>
                                        </div>
                                        <div className="flex items-center gap-2 mb-3">
                                            <p className="text-sm text-neutral-500 dark:text-neutral-400 font-medium">{exp.company}</p>
                                            {exp.location && (
                                                <span className="text-xs font-mono text-neutral-400 dark:text-neutral-500">· {exp.location}</span>
                                            )}
                                        </div>
                                        <ul className="space-y-2">
                                            {exp.bullets.map((bullet, bIdx) => (
                                                <li key={bIdx} className="flex gap-2.5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400 font-light max-w-2xl">
                                                    <span className="mt-2 w-1 h-1 rounded-full bg-neutral-300 dark:bg-neutral-600 flex-shrink-0" />
                                                    {bullet}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </FadeIn>
                            ))}
                        </div>
                    </FadeInStagger>
                </div>

                <div>
                    <FadeIn>
                        <h3 className="text-lg font-medium text-neutral-900 dark:text-white mb-6 font-serif">
                            Education
                        </h3>
                    </FadeIn>
                    <FadeInStagger>
                        <div className="border-l border-dashed border-neutral-200 dark:border-white/10 ml-1 pl-8 space-y-8">
                            {resume.education.map((edu, idx) => (
                                <FadeIn key={idx}>
                                    <div className="relative group">
                                        <span className="absolute -left-[37px] top-1.5 w-2.5 h-2.5 rounded-full bg-neutral-200 dark:bg-neutral-800 ring-4 ring-white dark:ring-neutral-950 group-hover:bg-blue-500 transition-colors duration-300"></span>
                                        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-1">
                                            <h4 className="text-base font-medium text-neutral-900 dark:text-white">{edu.degree}</h4>
                                            <span className="text-xs font-mono text-neutral-400 dark:text-neutral-500">{edu.year}</span>
                                        </div>
                                        <p className="text-sm text-neutral-500 dark:text-neutral-400">{edu.institution}</p>
                                        {edu.gpa && (
                                            <p className="text-xs font-mono text-neutral-400 dark:text-neutral-500 mt-1">CGPA: {edu.gpa}</p>
                                        )}
                                    </div>
                                </FadeIn>
                            ))}
                        </div>
                    </FadeInStagger>
                </div>
            </div>

            <FadeIn>
                <div className="mt-12 pt-8 border-t border-dashed border-neutral-200 dark:border-white/10">
                    <a
                        href="/resume.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-medium text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors group"
                    >
                        <span className="border-b border-neutral-300 dark:border-neutral-600 group-hover:border-neutral-900 dark:group-hover:border-white transition-colors">Download Résumé</span>
                        <span className="text-xs">↗</span>
                    </a>
                </div>
            </FadeIn>
        </section>
    );
}
