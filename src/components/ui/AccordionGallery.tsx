"use client";

import { useState, useRef, MouseEvent } from "react";
import { motion } from "framer-motion";

export interface AccordionGalleryItem {
  image: string;
  label: string;
  link: string;
  alt: string;
}

export interface AccordionGalleryProps {
  items: AccordionGalleryItem[];
  defaultIndex?: number;
  accentColor?: string;
  overlayColor?: string;
  textColor?: string;
  height?: number;
  radius?: number;
  expandRatio?: number;
  trigger?: "hover" | "click";
  tilt?: number;
  grayscale?: boolean;
}

/**
 * Editorial Accordion Gallery Component with 3D Tilt & Micro-Interactions
 */
export default function AccordionGallery({
  items,
  defaultIndex = 0,
  accentColor = "#FF2D2D",
  overlayColor = "#0E0D0C",
  textColor = "#FFFBD4",
  height = 520,
  radius = 2,
  expandRatio = 0.55,
  trigger = "hover",
  tilt = 6,
  grayscale = true,
}: AccordionGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(defaultIndex);
  const [tiltValues, setTiltValues] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  const handleInteraction = (index: number) => {
    setActiveIndex(index);
  };

  const handleMouseMove = (e: MouseEvent<HTMLAnchorElement>, index: number) => {
    if (tilt <= 0 || activeIndex !== index) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    setTiltValues({
      x: -yPct * tilt,
      y: xPct * tilt,
    });
  };

  const handleMouseLeave = () => {
    setTiltValues({ x: 0, y: 0 });
  };

  const activeFlex = Math.max(1, Math.round(items.length * expandRatio * 10) / 10);

  return (
    <div
      ref={containerRef}
      className="accordion-gallery"
      style={
        {
          height: `${height}px`,
          "--ag-accent": accentColor,
          "--ag-overlay": overlayColor,
          "--ag-text": textColor,
          "--ag-radius": `${radius}px`,
        } as React.CSSProperties
      }
    >
      {items.map((item, idx) => {
        const isActive = activeIndex === idx;
        const flexValue = isActive ? activeFlex : 1;

        return (
          <a
            key={item.label + idx}
            href={item.link}
            className={`ag-panel ${isActive ? "ag-panel--active" : ""}`}
            style={{
              flex: `${flexValue} 1 0%`,
              transform: isActive
                ? `rotateX(${tiltValues.x}deg) rotateY(${tiltValues.y}deg)`
                : "none",
              transition: "flex 0.5s cubic-bezier(0.16, 1, 0.3, 1), transform 0.3s ease, border-color 0.3s ease",
            }}
            onMouseEnter={() => trigger === "hover" && handleInteraction(idx)}
            onClick={(e) => {
              if (trigger === "click") {
                handleInteraction(idx);
              }
            }}
            onMouseMove={(e) => handleMouseMove(e, idx)}
            onMouseLeave={handleMouseLeave}
            aria-label={item.alt}
          >
            <div className="ag-panel__frame">
              {/* Media Image with Grayscale & Zoom */}
              <div
                className="ag-panel__media"
                style={{
                  filter: grayscale ? (isActive ? "grayscale(0%)" : "grayscale(100%)") : "none",
                  transform: `translate(-50%, -50%) scale(${isActive ? 1.08 : 1})`,
                  transition: "filter 0.5s ease, transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
                }}
              >
                <img src={item.image} alt={item.alt} loading="lazy" />
              </div>

              {/* Gradient Overlay */}
              <div
                className="ag-panel__overlay"
                style={
                  {
                    "--ag-dim": isActive ? 0.2 : 0.55,
                    transition: "background 0.4s ease",
                  } as React.CSSProperties
                }
              />

              {/* Panel Label & Accent Bar */}
              <div className="ag-panel__label">
                <div
                  className="ag-panel__bar"
                  style={{
                    opacity: isActive ? 1 : 0,
                    transform: `scaleY(${isActive ? 1 : 0.4})`,
                    transition: "opacity 0.3s ease, transform 0.3s ease",
                  }}
                />
                <span
                  className="ag-panel__text"
                  style={{
                    opacity: isActive ? 1 : 0.6,
                    transform: `translateX(${isActive ? 0 : -8}px)`,
                    transition: "opacity 0.3s ease, transform 0.3s ease",
                  }}
                >
                  {item.label}
                </span>
              </div>
            </div>
          </a>
        );
      })}
    </div>
  );
}
