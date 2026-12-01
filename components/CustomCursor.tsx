"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import styles from "./CustomCursor.module.css";

export default function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [waves, setWaves] = useState<{ id: number; x: number; y: number }[]>([]);

  useEffect(() => {
    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName.toLowerCase() === "a" ||
        target.tagName.toLowerCase() === "button" ||
        target.closest("a") ||
        target.closest("button")
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    const handleMouseLeave = () => setIsVisible(false);

    const handleClick = (e: MouseEvent) => {
      const newWave = { id: Date.now(), x: e.clientX, y: e.clientY };
      setWaves((prev) => [...prev, newWave]);
      setTimeout(() => {
        setWaves((prev) => prev.filter((w) => w.id !== newWave.id));
      }, 600);
    };

    window.addEventListener("mousemove", updateMousePosition);
    window.addEventListener("mouseover", handleMouseOver);
    document.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("click", handleClick);

    return () => {
      window.removeEventListener("mousemove", updateMousePosition);
      window.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("click", handleClick);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <>
      {/* Click Waves */}
      <div aria-hidden="true" className={styles.layer + " fixed inset-0 pointer-events-none z-[9998] hidden md:block"}>
        <AnimatePresence>
          {waves.map((wave) => (
            <motion.div
              key={wave.id}
              initial={{ width: 10, height: 10, opacity: 1, borderWidth: 3 }}
              animate={{ width: 160, height: 160, opacity: 0, borderWidth: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className={styles.wave + " absolute rounded-full border-solid"}
              style={{
                left: wave.x,
                top: wave.y,
                x: "-50%",
                y: "-50%",
              }}
            />
          ))}
        </AnimatePresence>
      </div>

      {/* Main Cursor */}
      <div aria-hidden="true" className={styles.layer + " fixed inset-0 pointer-events-none z-[9999] hidden md:block"}>
        <motion.div
          className="absolute left-0 top-0"
          style={{
            x: mousePosition.x,
            y: mousePosition.y,
            translateX: "-50%",
            translateY: "-50%",
          }}
        >
          <motion.div
            animate={{ scale: isHovering ? 1.4 : 1 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="relative flex items-center justify-center"
          >
            {/* Inner Core Dot */}
            <motion.div className={styles.core + " absolute w-1.5 h-1.5 rounded-full"} />

            {/* First Solid Ring */}
            <motion.div className={styles.solidRing + " absolute w-5 h-5 border-[1.5px] rounded-full"} />

            {/* Second Dashed Rotating Ring */}
            <motion.div
              className={styles.dashedRing + " absolute w-9 h-9 rounded-full border"}
              style={{ borderStyle: "dashed", borderWidth: "1.5px" }}
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            />
          </motion.div>
        </motion.div>
      </div>
    </>
  );
}
