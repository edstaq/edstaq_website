import Reveal from "./Reveal";

// Sample data for the illustration only.
const points = [[30, 112], [94, 92], [158, 99], [222, 70], [286, 58], [350, 32]];
const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const line = points.map((p, i) => `${i ? "L" : "M"}${p[0]} ${p[1]}`).join(" ");

export default function EngagementChart() {
	return (
		<Reveal>
			<div className="mt-3 flex items-center justify-between gap-2">
				<p className="text-sm">Listening engagement, this week</p>
				<span className="whitespace-nowrap rounded-full bg-[#e3f7ea] px-3 py-1 text-xs font-extrabold text-[#0b7a39]">↗ Trending up</span>
			</div>
			<svg viewBox="0 0 380 160" className="mt-3 w-full" role="img" aria-label="Sample line chart: listening engagement rising from Monday to Saturday">
				<defs>
					<linearGradient id="fill" x1="0" y1="0" x2="0" y2="1">
						<stop offset="0" stopColor="#2347d9" stopOpacity=".28" />
						<stop offset="1" stopColor="#2347d9" stopOpacity="0" />
					</linearGradient>
				</defs>
				{[40, 80, 120].map((y) => <line key={y} x1="30" x2="350" y1={y} y2={y} stroke="#e9eefd" />)}
				<path d={`${line} L350 134 L30 134 Z`} fill="url(#fill)" />
				<line x1="30" y1="114" x2="350" y2="40" stroke="#ffc83d" strokeWidth="2.5" strokeDasharray="7 6" />
				<path className="curve" pathLength="1" d={line} fill="none" stroke="#2347d9" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
				{points.map(([x, y], i) => (
					<g key={x}>
						<circle cx={x} cy={y} r="5" fill="#fff" stroke="#2347d9" strokeWidth="3" />
						<text x={x} y="154" textAnchor="middle" fontSize="12" fill="#66709a">{days[i]}</text>
					</g>
				))}
			</svg>
			<p className="mt-1 text-xs text-[#66709a]">Blue: each day. Gold dashes: the trend.</p>
		</Reveal>
	);
}
