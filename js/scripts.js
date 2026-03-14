//inject current year in footer
const currentTime = new Date();
document.querySelector('#year').textContent = currentTime.getFullYear();

//hamburger menu toggle

const navElement = document.querySelector('#theNav');
const btnElement = document.querySelector('#myButton');

 // guard in case elements are missing on certain pages
if (btnElement && navElement) {
    btnElement.addEventListener('click', () => {
        btnElement.classList.toggle('open');
        navElement.classList.toggle('open');
    });
}


// Rotate live text on existing hero overlay (we don't modify the hero markup)
const heroOverlay = document.querySelector('.carHero p');
if (heroOverlay) {
    const msgs = ['Classic cars, modern care', 'Restoration • Repair • Performance', 'Book your appointment today', 'Experienced local technicians'];
    let idx = 0;
    // initial text kept as-is if present; replace after 2s for a subtle change
    setInterval(() => {
        idx = (idx + 1) % msgs.length;
        heroOverlay.textContent = msgs[idx];
    }, 3500);
}

// Load quotes and render into #quotes
const quotesEl = document.querySelector('#quotes');
if (quotesEl) {
    fetch('data/quotes.json')
        .then(r => r.json())
        .then(d => {
                d.quotes.forEach(q => {
                    const b = document.createElement('blockquote');
                    b.className = 'quote';
                    // build rating stars
                    const ratingWrap = document.createElement('div');
                    ratingWrap.className = 'quote__rating';
                    const max = 5;
                    const filled = Math.max(0, Math.min(max, Number(q.rating) || 0));
                    for (let i = 0; i < filled; i++) {
                        const img = document.createElement('img');
                        img.src = 'images/star-filled.svg';
                        img.alt = 'star';
                        ratingWrap.appendChild(img);
                    }
                    for (let i = filled; i < max; i++) {
                        const img = document.createElement('img');
                        img.src = 'images/star-empty.svg';
                        img.alt = 'star';
                        ratingWrap.appendChild(img);
                    }

                    b.innerHTML = `<p class="quote__text">“${q.quote}”</p><footer class="quote__by">— ${q.name}, ${q.city}</footer>`;
                    b.insertBefore(ratingWrap, b.firstChild);
                    quotesEl.appendChild(b);
                });
        })
        .catch(() => { quotesEl.textContent = 'Testimonials unavailable.'; });
}


