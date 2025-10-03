"use client";

import { type ElementRef, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, type Variants } from "framer-motion";

interface ModalProps {
  children: React.ReactNode;
}

const backdropVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const contentVariants: Variants = {
  hidden: { opacity: 0, scale: 0.95, y: 20 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 300,
      damping: 30,
    },
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    y: 20,
    transition: { duration: 0.15 },
  },
};

export function Modal({ children }: ModalProps) {
  const router = useRouter();
  const overlayRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const content = contentRef.current;
    if (content) {
      content.focus();
    }
  }, []);

  function onDismiss() {
    router.back();
  }

  function handleBackdropClick(e: React.MouseEvent) {
    // Close only if clicking on the overlay (backdrop), not the content
    if (e.target === overlayRef.current) {
      onDismiss();
    }
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Escape") {
      onDismiss();
    }
  }

  return createPortal(
    <AnimatePresence mode="wait">
      <motion.div
        ref={overlayRef}
        initial="hidden"
        animate="visible"
        exit="hidden"
        variants={backdropVariants}
        transition={{ duration: 0.2 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
        onClick={handleBackdropClick}
        onKeyDown={handleKeyDown}
        role="dialog"
        aria-modal="true"
      >
        <motion.div
          ref={contentRef}
          initial="hidden"
          animate="visible"
          exit="exit"
          variants={contentVariants}
          className="w-full max-w-3xl rounded-lg bg-slate-900 p-6 md:p-8 shadow-lg border border-slate-700"
          tabIndex={-1}
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onDismiss}
            className="absolute top-3 right-3 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-200 px-2.5 py-1 cursor-pointer transition-colors"
            aria-label="Close modal"
          >
            ✕
          </motion.button>
          {children}
        </motion.div>
      </motion.div>
    </AnimatePresence>,
    document.getElementById("modal-root")!
  );
}
