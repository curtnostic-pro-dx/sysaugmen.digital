// SysAugmen landing animations: scroll reveal with stagger.
// Content is visible without JS; the .js gate only arms the hidden state.
document.documentElement.classList.add('js');

const revealEls = document.querySelectorAll('.reveal');
const reduced = false; // Curtis: animations always on

if (reduced || !('IntersectionObserver' in window)) {
    revealEls.forEach(el => el.classList.add('in-view'));
} else {
    const observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
                observer.unobserve(entry.target);
            }
        }
    }, { threshold: 0.14, rootMargin: '0px 0px -8% 0px' });
    revealEls.forEach(el => observer.observe(el));
}

// Plaque parallax: the sign tilts a few degrees toward the cursor,
// like a mounted object catching light. Figure tilts; image keeps floating.
const visual = document.querySelector('.hero-visual');
if (visual && !reduced && window.matchMedia('(pointer: fine)').matches) {
    visual.style.transition = 'transform .35s ease-out';
    visual.style.transformStyle = 'preserve-3d';
    window.addEventListener('pointermove', e => {
        const r = visual.getBoundingClientRect();
        const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
        const dx = Math.max(-1, Math.min(1, (e.clientX - cx) / (window.innerWidth / 2)));
        const dy = Math.max(-1, Math.min(1, (e.clientY - cy) / (window.innerHeight / 2)));
        visual.style.transform = `perspective(1200px) rotateY(${dx * 5}deg) rotateX(${-dy * 4}deg)`;
    }, { passive: true });
}

// Scroll-driven motion: progress bar, wall parallax, hero fade.
// One rAF-throttled listener; CSS vars do the rest.
if (!reduced) {
    const root = document.documentElement;
    let ticking = false;
    const onScroll = () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
            const y = window.scrollY;
            const max = root.scrollHeight - window.innerHeight;
            root.style.setProperty('--scroll-y', y.toFixed(1));
            root.style.setProperty('--scroll-progress', max > 0 ? (y / max).toFixed(4) : '0');
            root.style.setProperty('--hero-fade', Math.min(1, y / (window.innerHeight * 0.75)).toFixed(4));
            ticking = false;
        });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
}
