/*
 * From Uiverse.io by imtausef - https://uiverse.io/imtausef/terrible-treefrog-73
 * MIT License, Copyright (c) SelfMadeSystem (SelfMadeSystem), imtausef (Muhammad Tauseef)
 *
 * From Uiverse.io by SelfMadeSystem - https://uiverse.io/SelfMadeSystem/tough-stingray-70
 * MIT License, Copyright (c) SelfMadeSystem (SelfMadeSystem)
 */

"use client";

import { useState } from "react";
import styles from "./UnoSkillCard.module.css";

function SkipSvg() {
  return (
    <svg viewBox="0 0 48 48">
      <path
        d="M 14,24 C 14,24 14,20 16,20 L 20,20 L 20,16 L 16,16 C 12,16 10,20 10,24 C 10,28 12,32 16,32 L 20,32 L 20,28 L 16,28 C 14,28 14,24 14,24 Z"
        fill="#191f1f"
      />
      <path
        d="M 24,16 L 28,16 L 28,12 L 24,12 C 20,12 18,16 18,20 C 18,24 20,28 24,28 L 28,28 L 28,24 L 24,24 C 22,24 22,20 24,20 Z"
        fill="#fffffd"
      />
    </svg>
  );
}

function ReverseSvg() {
  return (
    <svg viewBox="0 0 48 48">
      <path
        fill="#191f1f"
        d="m 14.743552,27.197424 -1.439826,8.888133 c -0.03174,0.195936 0.11777,0.374416 0.316237,0.377509 l 9.360641,0.145882 1.344371,-1.179158 c 0.564803,-0.495394 0.539089,-1.356019 0.138635,-1.809376 l -0.917385,-1.038581 3.767647,-3.479011 c 3.109084,-2.870901 1.057476,-6.709966 0.770567,-6.996569 0.756364,1.018556 1.549631,1.587648 2.726324,0.463207 l 1.018375,-0.945401 1.436079,-8.944316 a 0.2950548,0.2950548 50.057903 0 0 -0.286204,-0.341785 l -9.366392,-0.162571 -1.255655,1.143726 c -0.463935,0.42258 -0.808482,1.236447 -0.243393,1.866828 l 0.943642,1.052673 -3.60197,3.194827 c -2.434455,2.115492 -2.358322,4.879113 -0.927458,7.357441 -1.098761,-1.90311 -2.23329,-1.355064 -3.784235,0.406542 z"
      />
      <path
        fill="#fffffd"
        d="m 25.695312,15.503906 -4.234375,3.406249 c -1.206521,1.106493 -2.943121,3.745552 -0.311967,6.603761 0.05611,0.06095 0.153722,0.06567 0.216661,0.0118 l 7.454681,-6.381181 1.91767,2.327867 a 0.20414127,0.20414127 164.89444 0 0 0.359038,-0.09691 l 1.321929,-8.09898 a 0.22245666,0.22245666 49.630561 0 0 -0.219586,-0.258293 l -8.151173,0.0013 a 0.2092881,0.2092881 114.90739 0 0 -0.159876,0.344308 z"
      />
      <path
        fill="#fffffd"
        d="m 25.695312,15.503906 -4.234375,3.406249 c -1.206521,1.106493 -2.943121,3.745552 -0.311967,6.603761 0.05611,0.06095 0.153722,0.06567 0.216661,0.0118 l 7.454681,-6.381181 1.91767,2.327867 a 0.20414127,0.20414127 164.89444 0 0 0.359038,-0.09691 l 1.321929,-8.09898 a 0.22245666,0.22245666 49.630561 0 0 -0.219586,-0.258293 l -8.151173,0.0013 a 0.2092881,0.2092881 114.90739 0 0 -0.159876,0.344308 z"
        transform="rotate(180,23.962004,23.841388)"
      />
    </svg>
  );
}

export interface UnoSkillCardProps {
  variant: "skip" | "reverse";
  label?: string;
}

/**
 * 3D flippable Skip (blue) and NOU Reverse (red) UNO cards adapted from Uiverse.io.
 */
export default function UnoSkillCard({ variant, label }: UnoSkillCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  const isSkip = variant === "skip";
  const colorClass = isSkip ? styles.blue : styles.red;
  const frontBgClass = isSkip ? styles.frontBlue : styles.frontRed;
  const backLabel = isSkip ? "SKIP" : "NOU";
  const SymbolSvg = isSkip ? SkipSvg : ReverseSvg;

  return (
    <div
      className={`${styles.cardContainer} ${isFlipped ? styles.flipped : ""} cursor-pointer`}
      onClick={() => setIsFlipped((prev) => !prev)}
      role="button"
      tabIndex={0}
      aria-label={label ? `${label} UNO card (${backLabel})` : `${backLabel} UNO card`}
      aria-pressed={isFlipped}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setIsFlipped((prev) => !prev);
        }
      }}
    >
      <div className={styles.card}>
        <div className={styles.back}>
          <div className={colorClass} />
          <div className={styles.backText}>{backLabel}</div>
        </div>
        <div className={`${styles.front} ${frontBgClass}`}>
          <div className={colorClass} />
          <div className={styles.textCenter}>
            <SymbolSvg />
          </div>
          <div className={styles.textTop}>
            <SymbolSvg />
          </div>
          <div className={styles.textBottom}>
            <SymbolSvg />
          </div>
        </div>
      </div>
    </div>
  );
}
