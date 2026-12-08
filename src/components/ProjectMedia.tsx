import { useState } from 'react';
import { Layers } from 'lucide-react';

interface ProjectMediaProps {
  src?: string;
  alt: string;
  title: string;
  projectId: string;
  className?: string;
}

function SpatialCanvasSchematic() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#F4F4F5] p-6 transition-colors duration-150 dark:bg-[#141417] sm:p-10">
      {/* Subtle architectural coordinate grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60 dark:opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, #E4E4E7 1px, transparent 1px), linear-gradient(to bottom, #E4E4E7 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* Crisp geometric distributed node schematic */}
      <svg
        viewBox="0 0 640 360"
        className="relative z-10 h-full w-full max-h-[280px]"
        role="img"
        aria-label="Distributed CRDT node topology schematic"
      >
        {/* Orthogonal connectors */}
        <path
          d="M170 110 H285 V180 H355"
          fill="none"
          className="stroke-[#2563EB] dark:stroke-[#60A5FA]"
          strokeWidth="2"
        />
        <path
          d="M170 250 H285 V180"
          fill="none"
          className="stroke-[#09090B] dark:stroke-[#A1A1AA]"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />
        <path
          d="M495 180 H540"
          fill="none"
          className="stroke-[#09090B] dark:stroke-[#A1A1AA]"
          strokeWidth="1.5"
        />
        <path
          d="M425 225 V275 H540"
          fill="none"
          className="stroke-[#71717A] dark:stroke-[#71717A]"
          strokeWidth="1.5"
        />

        {/* Node 1: Client Edge */}
        <rect
          x="36"
          y="74"
          width="134"
          height="72"
          rx="10"
          className="fill-white stroke-[#D4D4D8] dark:fill-[#1C1C21] dark:stroke-[#3F3F46]"
          strokeWidth="1.5"
        />
        <text
          x="52"
          y="102"
          fontSize="11"
          fontWeight="600"
          className="fill-[#09090B] dark:fill-[#FAFAFA]"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          Canvas Client A
        </text>
        <text
          x="52"
          y="124"
          fontSize="10"
          className="fill-[#52525B] dark:fill-[#A1A1AA]"
          fontFamily="JetBrains Mono, monospace"
        >
          Yjs Doc · 60fps
        </text>

        {/* Node 2: Client Edge B */}
        <rect
          x="36"
          y="214"
          width="134"
          height="72"
          rx="10"
          className="fill-white stroke-[#D4D4D8] dark:fill-[#1C1C21] dark:stroke-[#3F3F46]"
          strokeWidth="1.5"
        />
        <text
          x="52"
          y="242"
          fontSize="11"
          fontWeight="600"
          className="fill-[#09090B] dark:fill-[#FAFAFA]"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          Canvas Client B
        </text>
        <text
          x="52"
          y="264"
          fontSize="10"
          className="fill-[#52525B] dark:fill-[#A1A1AA]"
          fontFamily="JetBrains Mono, monospace"
        >
          Delta Sync · 24ms
        </text>

        {/* Central Node: CRDT Relay */}
        <rect
          x="355"
          y="135"
          width="140"
          height="90"
          rx="12"
          className="fill-[#09090B] dark:fill-[#2563EB]"
        />
        <text
          x="374"
          y="170"
          fontSize="12"
          fontWeight="600"
          fill="#FFFFFF"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          CRDT Mesh Relay
        </text>
        <text
          x="374"
          y="194"
          fontSize="10"
          className="fill-[#93C5FD] dark:fill-[#DBEAFE]"
          fontFamily="JetBrains Mono, monospace"
        >
          State Merge Vector
        </text>

        {/* Output Node: SVG Snapshot */}
        <rect
          x="540"
          y="148"
          width="74"
          height="64"
          rx="10"
          className="fill-white stroke-[#2563EB] dark:fill-[#1C1C21] dark:stroke-[#60A5FA]"
          strokeWidth="1.5"
        />
        <text
          x="553"
          y="177"
          fontSize="10.5"
          fontWeight="600"
          className="fill-[#09090B] dark:fill-[#FAFAFA]"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          SVG
        </text>
        <text
          x="553"
          y="195"
          fontSize="9.5"
          className="fill-[#52525B] dark:fill-[#A1A1AA]"
          fontFamily="JetBrains Mono, monospace"
        >
          Export
        </text>

        {/* Output Node: Audit Log */}
        <rect
          x="540"
          y="246"
          width="74"
          height="58"
          rx="10"
          className="fill-white stroke-[#D4D4D8] dark:fill-[#1C1C21] dark:stroke-[#3F3F46]"
          strokeWidth="1.5"
        />
        <text
          x="553"
          y="273"
          fontSize="10.5"
          fontWeight="600"
          className="fill-[#09090B] dark:fill-[#FAFAFA]"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          Git
        </text>
        <text
          x="553"
          y="290"
          fontSize="9.5"
          className="fill-[#52525B] dark:fill-[#A1A1AA]"
          fontFamily="JetBrains Mono, monospace"
        >
          Snapshot
        </text>
      </svg>
    </div>
  );
}

export default function ProjectMedia({
  src,
  alt,
  title,
  projectId,
  className = '',
}: ProjectMediaProps) {
  const [imgError, setImgError] = useState(false);

  if (projectId === 'vektor-spatial-canvas' && !src) {
    return (
      <div className={`overflow-hidden bg-[#F4F4F5] dark:bg-[#141417] ${className}`}>
        <SpatialCanvasSchematic />
      </div>
    );
  }

  if (!src || imgError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F4F4F5] to-[#E4E4E7] p-8 text-center dark:from-[#141417] dark:to-[#1C1C21] ${className}`}
      >
        <Layers className="h-7 w-7 text-[#52525B] dark:text-[#A1A1AA]" aria-hidden="true" />
        <span className="mt-3 font-display text-base font-medium text-[#09090B] dark:text-[#FAFAFA]">
          {title}
        </span>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[#F4F4F5] dark:bg-[#141417] ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
      />
    </div>
  );
}
