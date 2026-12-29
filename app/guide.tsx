'use client';

import {useEffect, useRef, useState} from 'react';

type Hint = {text: string; x: number; y: number; above: boolean};
const selector = '[data-guide]';

function guideTarget(target: EventTarget | null): HTMLElement | null {
  return target instanceof Element ? target.closest<HTMLElement>(selector) : null;
}

export default function TapGuide() {
  const [enabled, setEnabled] = useState(false);
  const [hint, setHint] = useState<Hint | null>(null);
  const active = useRef<HTMLElement | null>(null);
  const armed = useRef<HTMLElement | null>(null);
  const previousDescription = useRef<string | null>(null);

  useEffect(() => {
    function clear() {
      if (active.current) {
        if (previousDescription.current) active.current.setAttribute('aria-describedby', previousDescription.current);
        else active.current.removeAttribute('aria-describedby');
      }
      active.current = null;
      previousDescription.current = null;
      setHint(null);
    }
    function show(el: HTMLElement) {
      const text = el.dataset.guide;
      if (!text) return;
      if (active.current !== el) {
        clear();
        active.current = el;
        previousDescription.current = el.getAttribute('aria-describedby');
        el.setAttribute('aria-describedby', [previousDescription.current, 'tap-guide-tooltip'].filter(Boolean).join(' '));
      }
      const r = el.getBoundingClientRect();
      const headerBottom = document.querySelector('.header')?.getBoundingClientRect().bottom ?? 0;
      const above = r.top >= Math.max(85, headerBottom + 62) || r.bottom > window.innerHeight - 72;
      const half = Math.min(132, (window.innerWidth - 24) / 2);
      setHint({
        text,
        x: Math.max(half + 12, Math.min(window.innerWidth - half - 12, r.left + r.width / 2)),
        y: above ? Math.max(60, r.top - 9) : Math.min(window.innerHeight - 62, r.bottom + 9),
        above,
      });
    }
    function onPointerOver(e: PointerEvent) {
      if (e.pointerType !== 'mouse') return;
      const el = guideTarget(e.target);
      if (el && guideTarget(e.relatedTarget) !== el) show(el);
    }
    function onPointerOut(e: PointerEvent) {
      if (e.pointerType !== 'mouse') return;
      const el = guideTarget(e.target);
      if (el && el === active.current && guideTarget(e.relatedTarget) !== el && el !== armed.current && document.activeElement !== el) clear();
    }
    function onFocus(e: FocusEvent) {
      const el = guideTarget(e.target);
      if (el && el.matches(':focus-visible')) show(el);
    }
    function onBlur(e: FocusEvent) {
      if (guideTarget(e.target) === active.current && active.current !== armed.current) clear();
    }
    function onClick(e: MouseEvent) {
      if (!enabled || e.detail === 0) return;
      const el = guideTarget(e.target);
      if (!el) {
        armed.current = null;
        clear();
        return;
      }
      if (armed.current === el) {
        armed.current = null;
        clear();
        return;
      }
      // Guide mode is opt-in. Only the first pointer activation is explanatory;
      // the second click follows the link or performs the action normally.
      e.preventDefault();
      e.stopImmediatePropagation();
      armed.current = el;
      show(el);
    }
    function onEscape(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        armed.current = null;
        clear();
        if (enabled) setEnabled(false);
      }
    }
    function onMove() {
      const el = active.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (!el.isConnected || rect.bottom <= 0 || rect.top >= window.innerHeight || rect.right <= 0 || rect.left >= window.innerWidth) {
        armed.current = null;
        clear();
      } else {
        show(el);
      }
    }
    document.addEventListener('pointerover', onPointerOver);
    document.addEventListener('pointerout', onPointerOut);
    document.addEventListener('focusin', onFocus);
    document.addEventListener('focusout', onBlur);
    document.addEventListener('click', onClick, true);
    document.addEventListener('keydown', onEscape);
    window.addEventListener('scroll', onMove, {passive:true});
    window.addEventListener('resize', onMove);
    document.documentElement.classList.toggle('tap-guide-active', enabled);
    return () => {
      document.removeEventListener('pointerover', onPointerOver);
      document.removeEventListener('pointerout', onPointerOut);
      document.removeEventListener('focusin', onFocus);
      document.removeEventListener('focusout', onBlur);
      document.removeEventListener('click', onClick, true);
      document.removeEventListener('keydown', onEscape);
      window.removeEventListener('scroll', onMove);
      window.removeEventListener('resize', onMove);
      document.documentElement.classList.remove('tap-guide-active');
      armed.current = null;
      clear();
    };
  }, [enabled]);

  return <>
    {hint && <div
      id="tap-guide-tooltip"
      role="tooltip"
      className={'tap-guide-tooltip'+(hint.above?' above':' below')}
      style={{left:hint.x,top:hint.y}}
    >{hint.text}</div>}
    <aside className="tap-guide-widget" aria-label="Interactive help">
      {enabled && <div className="tap-guide-instruction" role="status">Tap a highlighted item for a tip. Tap it again to open it.</div>}
      <button type="button" className="tap-guide-toggle" aria-pressed={enabled} onClick={()=>setEnabled(v=>!v)}>
        <span aria-hidden="true" className="tap-guide-question">?</span>
        <span>{enabled?'Guide on':'Tap guide'}</span>
      </button>
    </aside>
  </>;
}
