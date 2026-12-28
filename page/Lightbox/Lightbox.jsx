import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import styles from "./lightbox.module.css";

// The hero shot, and the same picture at the size of the window once it is
// clicked: the page greys out behind it, and a click anywhere — or Escape —
// puts it away. The large copy is drawn on <body> rather than in the figure,
// where the figure's own rule for its img would size and frame it as well.
const Lightbox = ({ src, alt }) => {
  const [isOpen, setIsOpen] = useState(false);
  const openerRef = useRef(null);
  const overlayRef = useRef(null);

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);

    // The page behind stays where it is. <html> is the scroller (global.css),
    // and on desktop it always shows a scrollbar: taking that away would shift
    // the page sideways, so its width is kept as padding while it is gone.
    const html = document.documentElement;
    const scrollbar = window.innerWidth - html.clientWidth;
    const { overflow, paddingRight } = html.style;
    html.style.overflow = "hidden";
    html.style.paddingRight = `${scrollbar}px`;

    // Focus goes to the picture while it is up, and back to where it came
    // from once it is gone.
    const opener = openerRef.current;
    overlayRef.current?.focus();

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      html.style.overflow = overflow;
      html.style.paddingRight = paddingRight;
      opener?.focus();
    };
  }, [isOpen]);

  return (
    <>
      <button ref={openerRef} type="button" data-track="lightbox" className={styles.opener} onClick={() => setIsOpen(true)}>
        <img src={src} alt={alt} />
      </button>
      {isOpen && createPortal(
        <div
          ref={overlayRef}
          className={styles.overlay}
          role="dialog"
          aria-modal="true"
          aria-label={alt}
          tabIndex={-1}
          onClick={() => setIsOpen(false)}
        >
          {/* The shots are taken on a 2x display, so half their pixels is the
              size they had on screen. Offered as the one 2x candidate, with
              no 1x src, the picture is laid out at that size on any display
              — crisp on a retina one — rather than at twice the width of the
              board it shows. */}
          <img className={styles.image} srcSet={`${src} 2x`} alt="" />
        </div>,
        document.body,
      )}
    </>
  );
};

export default Lightbox;
