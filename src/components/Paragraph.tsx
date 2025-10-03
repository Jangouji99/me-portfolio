/* eslint-disable @typescript-eslint/no-explicit-any */

"use client"

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

interface ParagraphProps {
    className?: string;
    value?: string;
}

const Paragraph: React.FC<ParagraphProps> = ({ className = "", value }) => {
    const element = useRef(null);
    const { scrollYProgress } = useScroll({
        target: element,
        offset: ["start 0.9", "start -0.10"]
    });

    const words = value?.split(" ") || [];

    return (
        <p className={` text-[2.4rem] font-medium flex flex-wrap leading-11 ${className}`} ref={element}>
            {
                words.map((word, i) => {
                    const start = i / words.length
                    const end = start + (1 / words.length)
                    return <Word key={i} progress={scrollYProgress} range={[start, end]}>{word}</Word>

                })
            }
        </p>
    );
};

export default Paragraph;

const Word = ({ children,  progress, range}: { children: React.ReactNode, progress: any, range: any  }) => {
      const opacity = useTransform(progress, range, [0, 1])
    return (
        <span className={`relative mr-2 mt-1 -tracking-wide`}>
            <span className="absolute opacity-20 whitespace-pre-line">{children}</span>
             <motion.span className="whitespace-pre-line" style={{opacity: opacity}}>{children}</motion.span>
        </span>
    )
}