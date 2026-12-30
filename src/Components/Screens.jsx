import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Close } from "./Icons";

function Lightbox({ items, index, onClose, onMove, phone }) {
  const ref = useRef(null);
  const open = index !== null;

  useEffect(() => {
    const dlg = ref.current;
    if (!dlg) return;
    if (open && !dlg.open) {
      if (typeof dlg.showModal === "function") dlg.showModal();
      else dlg.setAttribute("open", "");
    }
    if (!open && dlg.open) dlg.close();
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === "ArrowRight") onMove(1);
      if (e.key === "ArrowLeft") onMove(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onMove]);

  const item = open ? items[index] : null;
  return (
    <dialog
      ref={ref}
      className="lightbox"
      aria-label="Screenshot viewer"
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
    >
      {item && (
        <div className="lb-inner">
          <div className={`lb-img${phone ? " is-phone" : ""}`}>
            <LoadingImg key={item.src} src={item.src} alt={item.alt} width={item.w} height={item.h} />
          </div>
          <div className="lb-bar">
            <p>
              <span className="mono">{index + 1}/{items.length}</span> · {item.caption}
            </p>
            <div className="lb-ctrls">
              {items.length > 1 && (
                <>
                  <button type="button" className="icon-btn" onClick={() => onMove(-1)} aria-label="Previous screenshot">
                    <ArrowLeft />
                  </button>
                  <button type="button" className="icon-btn" onClick={() => onMove(1)} aria-label="Next screenshot">
                    <ArrowRight />
                  </button>
                </>
              )}
              <button type="button" className="icon-btn" onClick={onClose} aria-label="Close viewer">
                <Close />
              </button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}

function useViewer(items) {
  const [index, setIndex] = useState(null);
  const move = (d) => setIndex((i) => (i === null ? i : (i + d + items.length) % items.length));
  return { index, open: setIndex, close: () => setIndex(null), move };
}

/** An image that shows a shimmer and spinner until it has loaded. */
export function LoadingImg({ wrapClass = "", ...img }) {
  const [loaded, setLoaded] = useState(false);
  const ref = useRef(null);
  // Cached images can finish before React attaches onLoad.
  useEffect(() => {
    if (ref.current?.complete && ref.current.naturalWidth) setLoaded(true);
  }, []);
  return (
    <span className={`img-wrap ${wrapClass}${loaded ? "" : " is-loading"}`}>
      <img ref={ref} {...img} onLoad={() => setLoaded(true)} onError={() => setLoaded(true)} />
    </span>
  );
}

function Shot({ item, onOpen, eager }) {
  return (
    <button type="button" className="shot-btn" onClick={onOpen} aria-label={`Enlarge: ${item.caption}`}>
      <LoadingImg
        src={item.src}
        alt={item.alt}
        width={item.w}
        height={item.h}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
      />
    </button>
  );
}

/** First screenshot large, the rest in a grid; every one opens in the viewer. */
export function ScreenGallery({ items }) {
  const viewer = useViewer(items);
  const [first, ...rest] = items;
  return (
    <>
      <figure className="feature-shot">
        <Shot item={first} onOpen={() => viewer.open(0)} eager />
        <figcaption className="cap">{first.caption}</figcaption>
      </figure>
      {rest.length > 0 && (
        <div className={`shots${rest.length % 3 === 0 ? "" : " two"}`} style={{ marginTop: 32 }}>
          {rest.map((item, i) => (
            <figure key={item.src}>
              <Shot item={item} onOpen={() => viewer.open(i + 1)} />
              <figcaption className="cap">{item.caption}</figcaption>
            </figure>
          ))}
        </div>
      )}
      <Lightbox items={items} index={viewer.index} onClose={viewer.close} onMove={viewer.move} />
    </>
  );
}

export function PhoneScreens({ items }) {
  const viewer = useViewer(items);
  return (
    <>
      <div className="phones">
        {items.map((item, i) => (
          <figure key={item.src}>
            <Shot item={item} onOpen={() => viewer.open(i)} />
            <figcaption className="cap">{item.caption}</figcaption>
          </figure>
        ))}
      </div>
      <Lightbox items={items} index={viewer.index} onClose={viewer.close} onMove={viewer.move} phone />
    </>
  );
}
