"use client"

import React from "react"

interface UrsaEmblemProps {
  className?: string
}

/**
 * Minimalist SVG emblem for URSA: combines a protective embrace arc
 * with the seven-star constellation pattern of Ursa Major.
 */
export function UrsaEmblem({ className = "w-5 h-5" }: UrsaEmblemProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="ursaSpectrum" x1="2" y1="28" x2="30" y2="4" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fbbf24" />
          <stop offset="35%" stopColor="#34d399" />
          <stop offset="70%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#c084fc" />
        </linearGradient>
      </defs>

      {/* Protective embrace arc (Earth & Sky) */}
      <path
        d="M5.5 21.5C3.5 16.2 5.4 9.8 10.6 6.8C15.8 3.8 22.4 5.1 25.8 9.8"
        stroke="url(#ursaSpectrum)"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.85"
      />
      <path
        d="M26.5 17.5C25.5 22.8 20.8 26.8 15.2 26.8C11.9 26.8 8.9 25.4 6.9 23.1"
        stroke="url(#ursaSpectrum)"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeDasharray="2 2.5"
        opacity="0.55"
      />

      {/* Constellation lines (Ursa Major dipper) */}
      <path
        d="M8.5 15.5L12.5 13.5L16.2 15.2L19.5 13.8L23.5 15.2L22.6 19.2L18.2 18.6L19.5 13.8"
        stroke="#e0f2fe"
        strokeWidth="0.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.7"
      />

      {/* Constellation stars */}
      <circle cx="8.5" cy="15.5" r="1.15" fill="#fbbf24" />
      <circle cx="12.5" cy="13.5" r="1.1" fill="#34d399" />
      <circle cx="16.2" cy="15.2" r="1.15" fill="#38bdf8" />
      <circle cx="19.5" cy="13.8" r="1.25" fill="#f8fafc" />
      <circle cx="23.5" cy="15.2" r="1.15" fill="#a78bfa" />
      <circle cx="22.6" cy="19.2" r="1.1" fill="#f472b6" />
      <circle cx="18.2" cy="18.6" r="1.1" fill="#7dd3fc" />
    </svg>
  )
}
