/*
 * From Uiverse.io by simjohnb - https://uiverse.io/simjohnb/slippery-rabbit-24
 * MIT License, Copyright (c) andrew-demchenk0 (A), simjohnb
 */

"use client";

import styles from "./PyramidLoader.module.css";

interface PyramidLoaderProps {
  className?: string;
}

/**
 * 3D rotating pyramid loader adapted from Uiverse.io with scoped CSS Modules.
 */
export default function PyramidLoader({ className = "" }: PyramidLoaderProps) {
  return (
    <div
      className={`${styles.pyramidLoader} ${className}`.trim()}
      aria-hidden="true"
    >
      <div className={styles.wrapper}>
        <span className={`${styles.side} ${styles.side1}`} />
        <span className={`${styles.side} ${styles.side2}`} />
        <span className={`${styles.side} ${styles.side3}`} />
        <span className={`${styles.side} ${styles.side4}`} />
        <span className={styles.shadow} />
      </div>
    </div>
  );
}
