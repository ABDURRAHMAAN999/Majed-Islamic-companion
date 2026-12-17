"use client";

import React from "react";
import { motion } from "framer-motion";
import { NamazPostureId } from "@/data/namaz-steps";
type AccessibilityMode = "kid" | "standard" | "elder";

interface NamazPostureFigureProps {
  posture: NamazPostureId;
  mode: AccessibilityMode;
}

const POSTURE_CUES: Record<
  NamazPostureId,
  { badge: string; cue: string; elderCue: string }
> = {
  TAKBIR: {
    badge: "Hands Raised",
    cue: "Palms facing Qibla at shoulder/ear level",
    elderCue: "Raise hands comfortably without shoulder strain",
  },
  QIYAM: {
    badge: "Standing Upright",
    cue: "Right hand resting gently over left hand",
    elderCue: "Standing straight—or seated upright on chair",
  },
  RUKU: {
    badge: "90° Flat Back",
    cue: "Back straight, hands gripping knees firmly",
    elderCue: "Gentle forward bow within comfortable range",
  },
  SUJOOD: {
    badge: "7-Point Prostration",
    cue: "Forehead, nose, palms, knees & toes on mat",
    elderCue: "Seated bow or cushioned mat support",
  },
  TASHAHHUD: {
    badge: "Calm Sitting",
    cue: "Seated steadily with hands resting on thighs",
    elderCue: "Comfortable chair or cushioned floor sitting",
  },
  SALAAM: {
    badge: "Turn Right & Left",
    cue: "Smooth head turn right first, then left",
    elderCue: "Gentle, unhurried neck turn each side",
  },
};

export function NamazPostureFigure({ posture, mode }: NamazPostureFigureProps) {
  const info = POSTURE_CUES[posture];
  const isKid = mode === "kid";
  const isElder = mode === "elder";

  return (
    <div className="flex flex-col items-center rounded-xl border border-emerald-200 bg-gradient-to-b from-emerald-50 to-white p-4">
      <div className="mb-2 flex w-full items-center justify-between text-xs">
        <span className="rounded-full bg-emerald-700 px-2.5 py-0.5 font-semibold text-white">
          {info.badge}
        </span>
        <span className="font-medium text-emerald-900">
          {isElder ? info.elderCue : info.cue}
        </span>
      </div>

      <svg
        viewBox="0 0 280 210"
        className="h-48 w-full max-w-xs"
        role="img"
        aria-label={`Illustration of ${posture} prayer posture`}
      >
        {/* Emerald Prayer Mat */}
        <rect
          x="24"
          y="174"
          width="232"
          height="14"
          rx="5"
          fill="#065F46"
        />
        <rect
          x="32"
          y="177"
          width="216"
          height="8"
          rx="3"
          fill="#10B981"
          fillOpacity="0.35"
          stroke="#FBBF24"
          strokeWidth="1"
        />

        {/* Optional Supportive Chair in Elder Mode */}
        {isElder && (posture === "QIYAM" || posture === "TASHAHHUD" || posture === "SUJOOD") && (
          <g opacity="0.85">
            <rect x="68" y="122" width="44" height="7" rx="3" fill="#94A3B8" />
            <rect x="68" y="82" width="7" height="92" rx="3" fill="#64748B" />
            <rect x="105" y="122" width="7" height="52" rx="3" fill="#64748B" />
          </g>
        )}

        {/* Animated Boy / Worshipper Figure */}
        {posture === "TAKBIR" && (
          <motion.g
            key="takbir"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {/* Legs */}
            <rect x="128" y="118" width="10" height="56" rx="5" fill="#064E3B" />
            <rect x="142" y="118" width="10" height="56" rx="5" fill="#064E3B" />
            {/* Thobe / Tunic */}
            <path d="M122 68 L158 68 L163 128 L117 128 Z" fill="#10B981" />
            {/* Raised Arms */}
            <path
              d="M122 74 L102 64 L102 44"
              stroke="#047857"
              strokeWidth="9"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
            <path
              d="M158 74 L178 64 L178 44"
              stroke="#047857"
              strokeWidth="9"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
            {/* Palms */}
            <circle cx="102" cy="40" r="6" fill="#FBBF24" />
            <circle cx="178" cy="40" r="6" fill="#FBBF24" />
            {/* Head + Kufi Cap */}
            <circle cx="140" cy="46" r="16" fill="#FDE68A" />
            <path d="M125 41 C125 30, 155 30, 155 41 Z" fill="#FFFFFF" stroke="#059669" strokeWidth="1.5" />
            {isKid && (
              <>
                <circle cx="102" cy="40" r="11" fill="none" stroke="#F59E0B" strokeWidth="2" strokeDasharray="3 2" />
                <circle cx="178" cy="40" r="11" fill="none" stroke="#F59E0B" strokeWidth="2" strokeDasharray="3 2" />
              </>
            )}
          </motion.g>
        )}

        {posture === "QIYAM" && (
          <motion.g
            key="qiyam"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {/* Legs */}
            <rect x="128" y="118" width="10" height="56" rx="5" fill="#064E3B" />
            <rect x="142" y="118" width="10" height="56" rx="5" fill="#064E3B" />
            {/* Tunic */}
            <path d="M122 68 L158 68 L163 128 L117 128 Z" fill="#10B981" />
            {/* Folded Arms on Chest/Navels */}
            <path
              d="M122 74 L116 92 L154 92 L158 74"
              stroke="#047857"
              strokeWidth="8"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
            <rect x="131" y="87" width="18" height="9" rx="4" fill="#FBBF24" />
            {/* Head + Kufi */}
            <circle cx="140" cy="46" r="16" fill="#FDE68A" />
            <path d="M125 41 C125 30, 155 30, 155 41 Z" fill="#FFFFFF" stroke="#059669" strokeWidth="1.5" />
            {isKid && (
              <circle cx="140" cy="91" r="14" fill="none" stroke="#F59E0B" strokeWidth="2" strokeDasharray="3 2" />
            )}
          </motion.g>
        )}

        {posture === "RUKU" && (
          <motion.g
            key="ruku"
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
          >
            {/* Standing Legs */}
            <rect x="104" y="106" width="12" height="68" rx="6" fill="#064E3B" />
            {/* 90-Degree Flat Back Torso */}
            <rect x="104" y="88" width="66" height="22" rx="10" fill="#10B981" />
            {/* Arms straight down gripping knees */}
            <line
              x1="154"
              y1="104"
              x2="112"
              y2="134"
              stroke="#047857"
              strokeWidth="8"
              strokeLinecap="round"
            />
            <circle cx="112" cy="134" r="6" fill="#FBBF24" />
            {/* Head aligned with flat back */}
            <circle cx="184" cy="98" r="15" fill="#FDE68A" />
            <path d="M178 84 C191 82, 200 94, 195 108 Z" fill="#FFFFFF" stroke="#059669" strokeWidth="1.5" />
            {/* Flat Back Alignment Guide Line */}
            <line
              x1="106"
              y1="82"
              x2="184"
              y2="82"
              stroke="#F59E0B"
              strokeWidth="2.2"
              strokeDasharray="4 3"
            />
            {isKid && (
              <circle cx="112" cy="134" r="11" fill="none" stroke="#F59E0B" strokeWidth="2" strokeDasharray="3 2" />
            )}
          </motion.g>
        )}

        {posture === "SUJOOD" && (
          <motion.g
            key="sujood"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {/* Knees & Lower Legs resting on mat */}
            <path
              d="M72 168 L112 168 L118 140"
              stroke="#064E3B"
              strokeWidth="12"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
            {/* Arched Back into Prostration */}
            <path
              d="M114 138 Q144 114 176 154"
              stroke="#10B981"
              strokeWidth="22"
              strokeLinecap="round"
              fill="none"
            />
            {/* Forehead touching the mat */}
            <circle cx="192" cy="160" r="14" fill="#FDE68A" />
            <path d="M180 152 C188 142, 204 148, 203 160 Z" fill="#FFFFFF" stroke="#059669" strokeWidth="1.5" />
            {/* Palm flat on mat with forearm lifted */}
            <path
              d="M162 142 L176 168 L188 168"
              stroke="#047857"
              strokeWidth="7"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
            {isKid && (
              <>
                <circle cx="196" cy="171" r="8" fill="none" stroke="#F59E0B" strokeWidth="2" />
                <circle cx="112" cy="171" r="8" fill="none" stroke="#F59E0B" strokeWidth="2" />
                <circle cx="72" cy="171" r="8" fill="none" stroke="#F59E0B" strokeWidth="2" />
              </>
            )}
          </motion.g>
        )}

        {posture === "TASHAHHUD" && (
          <motion.g
            key="tashahhud"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {/* Folded Kneeling Legs on Mat */}
            <path
              d="M104 168 L164 168"
              stroke="#064E3B"
              strokeWidth="13"
              strokeLinecap="round"
            />
            {/* Upright Seated Torso */}
            <path d="M104 102 L136 102 L142 162 L98 162 Z" fill="#10B981" />
            {/* Arm resting calmly on thigh */}
            <path
              d="M122 110 L136 144 L158 154"
              stroke="#047857"
              strokeWidth="8"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
            <circle cx="160" cy="154" r="5" fill="#FBBF24" />
            {/* Head + Kufi */}
            <circle cx="120" cy="80" r="15" fill="#FDE68A" />
            <path d="M106 75 C106 64, 134 64, 134 75 Z" fill="#FFFFFF" stroke="#059669" strokeWidth="1.5" />
          </motion.g>
        )}

        {posture === "SALAAM" && (
          <motion.g
            key="salaam"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            {/* Seated Base */}
            <path
              d="M104 168 L176 168"
              stroke="#064E3B"
              strokeWidth="13"
              strokeLinecap="round"
            />
            <path d="M118 102 L162 102 L168 162 L112 162 Z" fill="#10B981" />
            {/* Head + Kufi */}
            <circle cx="140" cy="80" r="16" fill="#FDE68A" />
            <path d="M125 75 C125 64, 155 64, 155 75 Z" fill="#FFFFFF" stroke="#059669" strokeWidth="1.5" />
            {/* Left & Right Salaam Turn Arrows */}
            <path
              d="M114 80 L92 80 M98 74 L92 80 L98 86"
              stroke="#F59E0B"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
            <path
              d="M166 80 L188 80 M182 74 L188 80 L182 86"
              stroke="#F59E0B"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          </motion.g>
        )}
      </svg>
    </div>
  );
}
