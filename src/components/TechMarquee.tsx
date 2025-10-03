
'use client';

import { technologies } from '@/data/technologies';
import Image from 'next/image';
import Marquee from 'react-fast-marquee';


export default function TechMarquee() {
  return (
    <div className="mt-32 w-full">
      <Marquee
        className="relative w-full"
        gradient
        gradientColor="var(--background)"
        speed={50}
        aria-label="Technology logos marquee"
      >
        {technologies.map((item, i) => (
          <div key={`${item.name}-${i}`} className="mr-5">
            <div className="relative h-[190px] w-[250px] rounded-2xl p-10 bg-secondary flex items-center justify-center select-none pointer-events-none">
              <Image
                src={item.logo}
                alt={`${item.name} logo`}
                fill
                sizes="150px"
                quality={90}
                loading="lazy"
                className="object-contain  p-12"
              />
            </div>
          </div>
        ))}
      </Marquee>
    </div>
  );
}
