import * as React from 'react';
import CrazyGLWrapper, { loadGoogleFont, useHeroAnimationFrame, useHeroReady, type HeroComponentProps } from '@crazygl/core';
import metadata from './metadata.json';
import './style.css';

const W: Record<string, string> = { '100': '100', '200': '200', '300': '300', '400': '400', '500': '500', '600': '600', '700': '700', '800': '800', '900': '900' };

function TextGlitchHoverHero(props: HeroComponentProps & Record<string, any>) {
	const { rootRef, reducedMotion,
		heading = 'hover to glitch',
		amplitude = 8,
		textColor = '#ffffff', redColor = '#ff3a55', cyanColor = '#3affff',
		fontSize = 120, headingFontFamily = 'Space Mono', headingFontWeight = '700',
		transparentBackground = false, bgColor = '#0a0c14',
	} = props;
	const weight = W[String(headingFontWeight)] ?? '700';
	useHeroReady(props);
	React.useEffect(() => { if (!headingFontFamily || headingFontFamily === 'Inherit') return; try { loadGoogleFont(headingFontFamily, { weights: ['400', '500', '700'] }); } catch { /* */ } }, [headingFontFamily]);

	const [hover, setHover] = React.useState(false);
	const rRef = React.useRef<HTMLSpanElement | null>(null);
	const cRef = React.useRef<HTMLSpanElement | null>(null);
	const t = React.useRef(0);

	useHeroAnimationFrame(rootRef, ({ delta }) => {
		t.current += delta;
		const active = hover && !reducedMotion;
		const jitter = Math.sin(t.current * 38.1) > 0 ? 1 : -1;
		const k = active ? amplitude : 0;
		if (rRef.current) rRef.current.style.transform = `translateX(${k * jitter}px)`;
		if (cRef.current) cRef.current.style.transform = `translateX(${-k * jitter}px)`;
	});

	const ff = headingFontFamily && headingFontFamily !== 'Inherit' ? `"${headingFontFamily}", monospace` : 'monospace';

	return (
		<>
			<crazygl-stage style={{ background: transparentBackground ? 'transparent' : bgColor }} />
			<crazygl-content>
				<div className="crazygl-tgh-wrap" style={{ fontFamily: ff, fontWeight: weight, fontSize: `${Math.max(24, fontSize)}px` }} onPointerEnter={() => setHover(true)} onPointerLeave={() => setHover(false)}>
					<div className="crazygl-tgh-stack">
						<span ref={rRef} className="crazygl-tgh-layer" style={{ color: redColor }}>{heading}</span>
						<span ref={cRef} className="crazygl-tgh-layer" style={{ color: cyanColor }}>{heading}</span>
						<span className="crazygl-tgh-base" style={{ color: textColor }}>{heading}</span>
					</div>
				</div>
			</crazygl-content>
		</>
	);
}

export default function TextGlitchHover(props: any) { return <CrazyGLWrapper hero={TextGlitchHoverHero} metadata={metadata as any} {...props} />; }
export { metadata };
