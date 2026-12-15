// Micro-interactions. Global listeners bind once; per-page ones re-bind on astro:page-load
// because ClientRouter swaps the body (the cursor is persisted, everything else is new DOM).

const fine = matchMedia('(pointer: fine)').matches;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

// --- cursor -------------------------------------------------------------
if (fine && !calm) {
	const pos = { x: innerWidth / 2, y: innerHeight / 2 };
	const ring = { x: pos.x, y: pos.y };
	addEventListener('pointermove', (e) => {
		pos.x = e.clientX;
		pos.y = e.clientY;
		const cursor = document.querySelector<HTMLElement>('.cursor');
		if (!cursor) return;
		const target = (e.target as Element).closest<HTMLElement>('a, button, [data-cursor]');
		const label = target?.dataset.cursor ?? '';
		cursor.classList.toggle('is-link', !!target);
		cursor.classList.toggle('has-label', !!label);
		cursor.classList.remove('is-hidden');
		cursor.querySelector('.cursor-ring span')!.textContent = label;
	});
	document.addEventListener('pointerleave', () => document.querySelector('.cursor')?.classList.add('is-hidden'));
	const tick = () => {
		ring.x += (pos.x - ring.x) * 0.18;
		ring.y += (pos.y - ring.y) * 0.18;
		const dot = document.querySelector<HTMLElement>('.cursor-dot');
		const r = document.querySelector<HTMLElement>('.cursor-ring');
		if (dot && r) {
			dot.style.transform = `translate(${pos.x}px, ${pos.y}px)`;
			r.style.transform = `translate(${ring.x}px, ${ring.y}px)`;
		}
		requestAnimationFrame(tick);
	};
	tick();
}

// --- clock (WIB) --------------------------------------------------------
const clockFmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Jakarta', hour: '2-digit', minute: '2-digit', second: '2-digit' });
const updateClock = () => document.querySelectorAll('[data-clock]').forEach((el) => (el.textContent = clockFmt.format(new Date())));
setInterval(updateClock, 1000);

// --- appbar: hide while scrolling down, show on the way up ------------------
let lastY = scrollY;
addEventListener(
	'scroll',
	() => {
		const y = scrollY;
		document.querySelector('[data-nav]')?.classList.toggle('is-hidden', y > 160 && y > lastY);
		lastY = y;
	},
	{ passive: true },
);

// the indicator remembers where it was so it slides to the new page after a navigation
let lastInd = { x: 0, w: 0 };

function bindNav() {
	const menu = document.querySelector<HTMLElement>('.menu');
	const ind = menu?.querySelector<HTMLElement>('.ind');
	if (menu && ind) {
		const links = [...menu.querySelectorAll<HTMLAnchorElement>('a')];
		const current = links.find((a) => a.getAttribute('aria-current') === 'page');
		const move = (a?: HTMLAnchorElement) => {
			links.forEach((l) => l.classList.toggle('on', l === a));
			if (!a) return menu.style.setProperty('--o', '0');
			lastInd = { x: a.offsetLeft, w: a.offsetWidth };
			menu.style.setProperty('--x', `${lastInd.x}px`);
			menu.style.setProperty('--w', `${lastInd.w}px`);
			menu.style.setProperty('--o', '1');
		};
		if (current && lastInd.w && !calm) {
			ind.style.transition = 'none';
			menu.style.setProperty('--x', `${lastInd.x}px`);
			menu.style.setProperty('--w', `${lastInd.w}px`);
			menu.style.setProperty('--o', '1');
			ind.offsetWidth; // commit the old position before animating
			ind.style.transition = '';
		}
		requestAnimationFrame(() => move(current));
		links.forEach((a) => a.addEventListener('pointerenter', () => move(a)));
		menu.addEventListener('pointerleave', () => move(current));
	}

	// mobile menu
	const burger = document.querySelector<HTMLButtonElement>('[data-burger]');
	const sheet = document.getElementById('sheet');
	if (!burger || !sheet) return;
	const label = burger.querySelector('.burger-label')!;
	const set = (open: boolean) => {
		const r = burger.getBoundingClientRect();
		sheet.style.setProperty('--cx', `${r.left + r.width / 2}px`);
		sheet.style.setProperty('--cy', `${r.top + r.height / 2}px`);
		document.body.classList.toggle('menu-open', open);
		burger.setAttribute('aria-expanded', String(open));
		label.textContent = open ? 'Close' : 'Menu';
		sheet.inert = !open;
		if (open) sheet.querySelector('a')?.focus({ preventScroll: true });
	};
	burger.addEventListener('click', () => set(!document.body.classList.contains('menu-open')));
	sheet.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => set(false)));
}

// bound once: document survives page swaps, the burger does not
addEventListener('keydown', (e) => {
	if (e.key !== 'Escape' || !document.body.classList.contains('menu-open')) return;
	const burger = document.querySelector<HTMLButtonElement>('[data-burger]');
	burger?.click();
	burger?.focus();
});

function bind() {
	updateClock();
	bindNav();

	// magnetic pull toward the pointer
	if (fine && !calm) {
		document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
			el.style.transition = 'transform .5s cubic-bezier(.2,.7,.1,1)';
			el.addEventListener('pointermove', (e) => {
				const r = el.getBoundingClientRect();
				const x = (e.clientX - r.left - r.width / 2) * 0.3;
				const y = (e.clientY - r.top - r.height / 2) * 0.3;
				el.style.transform = `translate(${x}px, ${y}px)`;
			});
			el.addEventListener('pointerleave', () => (el.style.transform = ''));
		});

		// 3D tilt + spotlight position
		document.querySelectorAll<HTMLElement>('[data-tilt]').forEach((el) => {
			el.addEventListener('pointermove', (e) => {
				const r = el.getBoundingClientRect();
				const px = (e.clientX - r.left) / r.width;
				const py = (e.clientY - r.top) / r.height;
				el.style.setProperty('--ry', `${(px - 0.5) * 5}deg`);
				el.style.setProperty('--rx', `${(0.5 - py) * 5}deg`);
				el.style.setProperty('--mx', `${px * 100}%`);
				el.style.setProperty('--my', `${py * 100}%`);
			});
			el.addEventListener('pointerleave', () => {
				el.style.setProperty('--rx', '0deg');
				el.style.setProperty('--ry', '0deg');
			});
		});
	}

	// count up when visible
	const counters = document.querySelectorAll<HTMLElement>('[data-count]');
	const io = new IntersectionObserver((entries) => {
		for (const { target, isIntersecting } of entries) {
			if (!isIntersecting) continue;
			io.unobserve(target);
			const el = target as HTMLElement;
			const end = Number(el.dataset.count);
			const pad = el.dataset.pad ? Number(el.dataset.pad) : 0;
			const suffix = el.dataset.suffix ?? '';
			if (calm) {
				el.textContent = String(end).padStart(pad, '0') + suffix;
				continue;
			}
			const t0 = performance.now();
			const step = (t: number) => {
				const k = Math.min((t - t0) / 1400, 1);
				const v = Math.round(end * (1 - Math.pow(1 - k, 4)));
				el.textContent = String(v).padStart(pad, '0') + suffix;
				if (k < 1) requestAnimationFrame(step);
			};
			requestAnimationFrame(step);
		}
	});
	counters.forEach((c) => io.observe(c));

	// copy email
	document.querySelectorAll<HTMLButtonElement>('[data-copy]').forEach((btn) => {
		const label = btn.querySelector('span')!;
		const original = label.textContent;
		btn.addEventListener('click', async () => {
			try {
				await navigator.clipboard.writeText(btn.dataset.copy!);
				label.textContent = 'Copied to clipboard ✓';
			} catch {
				location.href = `mailto:${btn.dataset.copy}`;
				return;
			}
			btn.dataset.copied = '';
			setTimeout(() => {
				label.textContent = original;
				delete btn.dataset.copied;
			}, 1600);
		});
	});

	// lab filter
	const filters = document.querySelectorAll<HTMLButtonElement>('[data-filter]');
	filters.forEach((f) =>
		f.addEventListener('click', () => {
			const tag = f.dataset.filter!;
			filters.forEach((x) => x.setAttribute('aria-pressed', String(x === f)));
			let i = 0;
			document.querySelectorAll<HTMLElement>('[data-tag]').forEach((row) => {
				row.hidden = tag !== 'all' && row.dataset.tag !== tag;
				if (row.hidden || calm) return;
				row.animate([{ opacity: 0, transform: 'translateY(1rem)' }, { opacity: 1, transform: 'none' }], {
					duration: 450,
					delay: i++ * 35,
					easing: 'cubic-bezier(.2,.7,.1,1)',
					fill: 'backwards',
				});
			});
		}),
	);
}

document.addEventListener('astro:page-load', bind);
