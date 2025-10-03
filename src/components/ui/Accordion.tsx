'use client';

import { useId, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export type FaqItem = {
    id?: number;
    question: string;
    answer: string;
};

type Props = {
    items: FaqItem[];
    defaultOpen?: number[];
    allowMultiple?: boolean;
    duration?: number;
};

export default function Accordion({
    items,
    defaultOpen = [0],
    allowMultiple = false,
    duration = 0.28,
}: Props) {
    const [open, setOpen] = useState<Set<number>>(new Set(defaultOpen));
    const gid = useId();

    const toggle = (i: number) =>
        setOpen((prev) => {
            const next = new Set(prev);
            const isOpen = next.has(i);
            if (allowMultiple) {
                isOpen ? next.delete(i) : next.add(i);
            } else {
                next.clear();
                if (!isOpen) next.add(i);
            }
            return next;
        });

    return (
        <div className="space-y-4">
            {items.map((item, idx) => {
                const isOpen = open.has(idx);
                const buttonId = `${gid}-btn-${idx}`;
                const panelId = `${gid}-panel-${idx}`;

                return (
                    <div
                        key={idx}
                        className="rounded-xl bg-secondary "
                    >
                        <button
                            id={buttonId}
                            aria-controls={panelId}
                            aria-expanded={isOpen}
                            onClick={() => toggle(idx)}
                            className="group w-full text-left outline-none  cursor-pointer"
                        >
                            <div className="flex items-start justify-between gap-4 p-6">
                                <div className="flex items-center gap-4">
                                    <span className="flex size-5 items-center justify-center rounded-full bg-orange-500 text-xs text-white">
                                        {(item.id ?? idx) + 1}
                                    </span>
                                    <h3 className="text-lg font-semibold">
                                        {item.question}
                                    </h3>
                                </div>

                                <PlusMinus isOpen={isOpen} duration={duration} />
                            </div>
                        </button>

                        <AnimatePresence initial={false}>
                            {isOpen && (
                                <motion.div
                                    id={panelId}
                                    role="region"
                                    aria-labelledby={buttonId}
                                    key="content"
                                    initial="collapsed"
                                    animate="open"
                                    exit="collapsed"
                                    variants={{
                                        open: { height: 'auto', opacity: 1 },
                                        collapsed: { height: 0, opacity: 0 },
                                    }}
                                    transition={{ duration, ease: [0.22, 1, 0.36, 1] }}
                                    className="overflow-hidden">
                                    <motion.div
                                        initial={{ y: -6 }}
                                        animate={{ y: 0 }}
                                        exit={{ y: -6 }}
                                        transition={{ duration }}
                                        className="px-6 pb-6 pt-0">
                                        <p className="w-full text-base font-medium leading-tight text-black/60">
                                            {item.answer}
                                        </p>
                                    </motion.div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                );
            })}
        </div>
    );
}

function PlusMinus({
    isOpen,
    duration,
}: {
    isOpen: boolean;
    duration: number;
}) {
    return (
        <span className="mt-0.5 inline-flex h-6 w-6 items-center justify-center" aria-hidden="true">
            <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                className="text-stone-800"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
            >
                <path d="M5 12h14" />
                <motion.path
                    d="M12 5v14"
                    initial={false}
                    animate={{ scaleY: isOpen ? 0 : 1 }}
                    transition={{ duration }}
                    style={{ transformOrigin: '12px 12px' }}
                />
            </svg>
        </span>
    );
}
