import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import * as React from 'react';
import CrazyGLWrapper, { loadGoogleFont, useHeroAnimationFrame, useHeroReady } from '@crazygl/core';
import metadata from './metadata.json';
import './style.css';
const W = { '100': '100', '200': '200', '300': '300', '400': '400', '500': '500', '600': '600', '700': '700', '800': '800', '900': '900' };
function TextGlitchHoverHero(props) {
    const { rootRef, reducedMotion, heading = 'hover to glitch', amplitude = 8, textColor = '#ffffff', redColor = '#ff3a55', cyanColor = '#3affff', fontSize = 120, headingFontFamily = 'Space Mono', headingFontWeight = '700', transparentBackground = false, bgColor = '#0a0c14', } = props;
    const weight = W[String(headingFontWeight)] ?? '700';
    useHeroReady(props);
    React.useEffect(() => { if (!headingFontFamily || headingFontFamily === 'Inherit')
        return; try {
        loadGoogleFont(headingFontFamily, { weights: ['400', '500', '700'] });
    }
    catch { /* */ } }, [headingFontFamily]);
    const [hover, setHover] = React.useState(false);
    const rRef = React.useRef(null);
    const cRef = React.useRef(null);
    const t = React.useRef(0);
    useHeroAnimationFrame(rootRef, ({ delta }) => {
        t.current += delta;
        const active = hover && !reducedMotion;
        const jitter = Math.sin(t.current * 38.1) > 0 ? 1 : -1;
        const k = active ? amplitude : 0;
        if (rRef.current)
            rRef.current.style.transform = `translateX(${k * jitter}px)`;
        if (cRef.current)
            cRef.current.style.transform = `translateX(${-k * jitter}px)`;
    });
    const ff = headingFontFamily && headingFontFamily !== 'Inherit' ? `"${headingFontFamily}", monospace` : 'monospace';
    return (_jsxs(_Fragment, { children: [_jsx("crazygl-stage", { style: { background: transparentBackground ? 'transparent' : bgColor } }), _jsx("crazygl-content", { children: _jsx("div", { className: "crazygl-tgh-wrap", style: { fontFamily: ff, fontWeight: weight, fontSize: `${Math.max(24, fontSize)}px` }, onPointerEnter: () => setHover(true), onPointerLeave: () => setHover(false), children: _jsxs("div", { className: "crazygl-tgh-stack", children: [_jsx("span", { ref: rRef, className: "crazygl-tgh-layer", style: { color: redColor }, children: heading }), _jsx("span", { ref: cRef, className: "crazygl-tgh-layer", style: { color: cyanColor }, children: heading }), _jsx("span", { className: "crazygl-tgh-base", style: { color: textColor }, children: heading })] }) }) })] }));
}
export default function TextGlitchHover(props) { return _jsx(CrazyGLWrapper, { hero: TextGlitchHoverHero, metadata: metadata, ...props }); }
export { metadata };
