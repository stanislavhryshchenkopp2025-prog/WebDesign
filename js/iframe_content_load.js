const observer = new IntersectionObserver((entries, obs) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const iframe = entry.target;
      iframe.src = iframe.dataset.src;
      iframe.removeAttribute('data-src');
      obs.unobserve(iframe);
    }
  });
}, { rootMargin: '200px' });

document.querySelectorAll('iframe[data-src]').forEach((iframe) => observer.observe(iframe));
