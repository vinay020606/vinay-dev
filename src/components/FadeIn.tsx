'use client';

import React, { createContext, useContext } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const FadeInStaggerContext = createContext(false);

const viewport = { once: true, margin: '0px 0px -60px' };

// Ease-out expo — fast start, smooth settle. Feels natural and professional.
const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function FadeIn(props: React.ComponentPropsWithoutRef<typeof motion.div>) {
    const shouldReduceMotion = useReducedMotion();
    const isInStaggerGroup = useContext(FadeInStaggerContext);

    return (
        <motion.div
            variants={{
                hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 14 },
                visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.45, ease }}
            {...(isInStaggerGroup
                ? {}
                : {
                    initial: 'hidden',
                    whileInView: 'visible',
                    viewport,
                })}
            {...props}
        />
    );
}

export function FadeInStagger({
    faster = false,
    ...props
}: React.ComponentPropsWithoutRef<typeof motion.div> & { faster?: boolean }) {
    return (
        <FadeInStaggerContext.Provider value={true}>
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={viewport}
                transition={{ staggerChildren: faster ? 0.045 : 0.09 }}
                {...props}
            />
        </FadeInStaggerContext.Provider>
    );
}
