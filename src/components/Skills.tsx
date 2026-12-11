import React from 'react';
import { skillCategories } from '../data/portfolio';
import { FadeIn, FadeInStagger } from './FadeIn';

export default function Skills() {
    return (
        <section className="max-w-4xl mx-auto py-12 px-8">
            <FadeIn>
                <h2 className="text-2xl font-normal mb-8 font-serif text-neutral-900 dark:text-white">
                    Skills <span className="text-neutral-500 dark:text-neutral-400">#</span>
                </h2>
            </FadeIn>

            <div className="flex flex-col gap-6">
                {skillCategories.map((group) => (
                    <FadeIn key={group.category}>
                        <div className="flex flex-col gap-2.5">
                            <span className="text-xs font-mono text-neutral-400 dark:text-neutral-500 uppercase tracking-widest">
                                {group.category}
                            </span>
                            <FadeInStagger faster>
                                <div className="flex flex-wrap gap-2">
                                    {group.items.map((skill, idx) => (
                                        <FadeIn key={idx}>
                                            <div className="px-4 py-1.5 bg-neutral-50/50 dark:bg-neutral-900/50 border border-neutral-200 dark:border-white/5 rounded-full text-sm text-neutral-600 dark:text-neutral-300 transition-all duration-300 flex items-center gap-2 cursor-default hover:border-neutral-300 dark:hover:border-white/20 hover:scale-[1.02]">
                                                <span className="text-xs opacity-50 grayscale">{skill.icon}</span>
                                                <span className="font-mono text-xs tracking-tight">{skill.name}</span>
                                            </div>
                                        </FadeIn>
                                    ))}
                                </div>
                            </FadeInStagger>
                        </div>
                    </FadeIn>
                ))}
            </div>
        </section>
    );
}
