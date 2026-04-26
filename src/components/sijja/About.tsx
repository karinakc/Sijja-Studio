import aboutStudio from "@/assets/about-studio.jpg";
import { useCounter } from "@/hooks/use-counter";

const stats = [
	{ n: "12+", l: "Years of Craft" },
	{ n: "2,400", l: "Brides Adorned" },
	{ n: "300+", l: "Trained Artists" },
	{ n: "15", l: "Specialised Courses" },
];

const StatCounter = ({
	target,
	label,
}: {
	target: string;
	label: string;
}) => {
	const numValue = parseInt(target.replace(/[^0-9]/g, ""), 10);
	const { count, ref } = useCounter(numValue);
	const suffix = target.match(/[+%]+$/)?.[0] ?? "";
	const displayCount = count.toLocaleString();

	return (
		<div
			ref={ref}
			className="reveal-scale relative overflow-hidden rounded-[1.25rem] border border-border/70 bg-background/75 p-5 md:p-6"
		>
			<div className="pointer-events-none absolute inset-y-0 left-0 w-[3px] bg-primary/55" />
			<div className="pointer-events-none absolute -left-[7px] top-[10px] h-[74px] w-[14px] rounded-r-full border-r border-primary/20 bg-primary/18" />

			<div className="mb-4 flex items-center justify-between gap-3 pl-1">
				<span className="text-[10px] uppercase tracking-[0.2em] text-foreground/75">SIJJA</span>
				<div className="h-px w-12 bg-gradient-gold" />
			</div>

			<div className="pl-1 font-serif text-[2rem] md:text-[2.15rem] text-ink leading-none">
				{displayCount}
				<span className="text-primary/90">{suffix}</span>
			</div>
			<div className="pl-1 mt-2 text-[11px] uppercase tracking-[0.12em] text-foreground/60">{label}</div>
		</div>
	);
};

export const About = () => {
	return (
		<section id="about" className="relative overflow-hidden py-28 lg:py-40 bg-secondary/40">
			<div className="absolute inset-0 pointer-events-none">
				<div className="absolute -top-32 left-[-8rem] h-[28rem] w-[28rem] rounded-full bg-primary/10 blur-3xl" />
				<div className="absolute bottom-[-10rem] right-[-6rem] h-[24rem] w-[24rem] rounded-full bg-accent/10 blur-3xl" />
				<div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border/70 to-transparent" />
			</div>

			<div className="container relative grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
				<div className="lg:col-span-5 reveal-scale">
					<div className="relative lg:pl-8">
						<div className="absolute -left-2 top-4 hidden lg:flex flex-col items-center gap-4">
							<span className="eyebrow text-[10px] text-muted-foreground [writing-mode:vertical-rl] rotate-180">
								Bhaktapur Atelier
							</span>
							<div className="h-20 w-px bg-gradient-gold" />
						</div>

						<div className="img-zoom aspect-[4/5] shadow-elegant border border-border/50 bg-muted overflow-hidden">
							<img
								src={aboutStudio}
								alt="Inside Sijja Makeup Studio in Bhaktapur"
								loading="lazy"
								width={1200}
								height={900}
								className="w-full h-full object-cover object-center"
							/>
						</div>

						<div className="absolute -bottom-5 right-0 md:-right-8 max-w-xs rounded-[1.25rem] border border-border/70 bg-background/90 px-5 py-4 shadow-elegant backdrop-blur-sm">
							<div className="eyebrow text-[10px] text-primary mb-2">Studio note</div>
							<p className="text-sm text-foreground/80 leading-relaxed font-light">
								Quiet consultations, careful technique, and a finish that feels
								refined rather than overworked.
							</p>
						</div>
					</div>
				</div>

				<div className="lg:col-span-7 reveal reveal-delay-1">
					<div className="inline-flex items-center gap-3 rounded-full border border-border/70 bg-background/70 px-4 py-2 backdrop-blur-sm mb-6">
						<span className="h-2 w-2 rounded-full bg-primary" />
						<span className="eyebrow text-[10px] text-muted-foreground">The Studio</span>
					</div>

					<h2 className="font-serif text-4xl md:text-5xl lg:text-[3.45rem] leading-[1.02] text-ink text-balance max-w-2xl">
						A house built on
						<em className="italic font-light text-primary"> instinct, </em>
						taught with discipline.
					</h2>

					<div className="mt-8 max-w-2xl border-l-2 border-primary/35 pl-5">
						<p className="text-foreground/80 leading-relaxed font-light">
							Founded in Bhaktapur, Sijja has grown into a quiet authority on
							bridal and editorial beauty a place where heritage technique
							meets a modern, restrained aesthetic.
						</p>
						<p className="mt-5 text-foreground/80 leading-relaxed font-light">
							Our training center keeps cohorts intentionally small, so every
							hand receives the attention of a senior artist. We teach the way
							we work: slowly, carefully, with reverence for the face in front
							of us.
						</p>
					</div>

					<div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
						{stats.map((s) => (
							<StatCounter key={s.l} target={s.n} label={s.l} />
						))}
					</div>
				</div>
			</div>
		</section>
	);
};
