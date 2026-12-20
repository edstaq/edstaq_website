const steps = [
	["Class", "Learn it live"],
	["Day 1", "First revision"],
	["Day 4", "Second revision"],
	["Day 7", "Third revision"],
];

export default function RevisionTimeline() {
	return (
		<ol className="relative mx-auto mt-12 grid w-full max-w-3xl grid-cols-4" aria-label="147 revision timeline">
			<span aria-hidden className="grow absolute left-[12.5%] right-[12.5%] top-7 h-1 rounded bg-linear-to-r from-white to-gold" />
			{steps.map(([day, what], i) => (
				<li key={day} className="relative text-center">
					<span className="pop mx-auto flex size-15 items-center justify-center rounded-full beat bg-white text-sm font-extrabold text-navy" style={{ animationDelay: `${0.5 + i * 0.45}s` }}>{day}</span>
					<span className="rise mt-3 block text-xs sm:text-sm" style={{ animationDelay: `${0.7 + i * 0.45}s` }}>{what}</span>
				</li>
			))}
		</ol>
	);
}
