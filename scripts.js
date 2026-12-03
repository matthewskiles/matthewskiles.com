const hamburger = document.getElementById('hamburger');
const nav = document.getElementById('nav');

hamburger.addEventListener('click', () => {
	nav.classList.toggle('active');
	hamburger.classList.toggle('active');

	// Prevent body scroll when menu is open
	if (nav.classList.contains('active')) {
		document.body.style.overflow = 'hidden';
	} else {
		document.body.style.overflow = '';
	}
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
	if (!nav.contains(e.target) && !hamburger.contains(e.target)) {
		nav.classList.remove('active');
		hamburger.classList.remove('active');
		document.body.style.overflow = '';
	}
});

// Set copyright year
document.getElementById('year').textContent = new Date().getFullYear();

// Email encoded in Base64
var encodedEmail = "aGV5QG1hdHRoZXdza2lsZXMuY29t";
var email = atob(encodedEmail);
var subject = "Design Project Inquiry";

// Apply to all elements with class "email-locket"
document.addEventListener('DOMContentLoaded', function() {
	var links = document.querySelectorAll('.email-locket');
	
	links.forEach(function(link) {
		link.href = 'mailto:' + email + '?subject=' + encodeURIComponent(subject);
	});
});

// Reveal below-the-fold portfolio images once they are loaded and visible.
(() => {
	const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
	if (reducedMotion.matches || !('IntersectionObserver' in window)) return;

	const pending = new Set();
	const observer = new IntersectionObserver((entries) => {
		entries.forEach(({ target: image, isIntersecting }) => {
			image.dataset.fadeInView = isIntersecting ? 'true' : 'false';
			if (isIntersecting) reveal(image);
		});
	});

	function finish(image) {
		image.classList.remove('image-fade-pending');
		pending.delete(image);
		observer.unobserve(image);
	}

	function reveal(image) {
		if (!pending.has(image) || !image.complete || image.dataset.fadeInView !== 'true') return;
		finish(image);
		if (image.naturalWidth > 0 && !reducedMotion.matches) {
			image.classList.add('image-fade-in');
			image.addEventListener('animationend', () => image.classList.remove('image-fade-in'), { once: true });
		}
	}

	document.querySelectorAll('.portfolio-grid img[loading="lazy"]').forEach((image) => {
		// Leave images already in the initial viewport visible immediately.
		if (image.getBoundingClientRect().top < window.innerHeight) return;
		pending.add(image);
		image.classList.add('image-fade-pending');
		image.addEventListener('load', () => reveal(image), { once: true });
		image.addEventListener('error', () => finish(image), { once: true });
		observer.observe(image);
	});

	reducedMotion.addEventListener('change', () => {
		if (reducedMotion.matches) {
			pending.forEach(finish);
			observer.disconnect();
		}
	});
})();
