document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobileMenu');

    hamburger.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
        const icon = hamburger.querySelector('i');
        if (mobileMenu.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-xmark');
        } else {
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
        }
    });

    // Close mobile menu on link click
    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            hamburger.querySelector('i').classList.remove('fa-xmark');
            hamburger.querySelector('i').classList.add('fa-bars');
        });
    });

    // Add to Cart Logic
    const addToCartBtns = document.querySelectorAll('.add-to-cart');
    const cartCountEl = document.querySelector('.cart-count');
    const cartToast = document.getElementById('cartToast');
    let cartCount = 0;

    addToCartBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            cartCount++;
            cartCountEl.textContent = cartCount;

            // Show toast
            cartToast.classList.add('show');
            setTimeout(() => {
                cartToast.classList.remove('show');
            }, 3000);

            // Button animation effect
            const originalText = btn.textContent;
            btn.textContent = 'Added ✓';
            btn.style.backgroundColor = 'var(--color-primary)';
            btn.style.color = 'white';

            setTimeout(() => {
                btn.textContent = originalText;
                btn.style.backgroundColor = '';
                btn.style.color = '';
            }, 1000);
        });
    });

    // Carousel Logic
    const track = document.getElementById('carouselTrack');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');

    if (track && prevBtn && nextBtn) {
        let currentIndex = 0;

        function updateCarousel() {
            const cardWidth = track.querySelector('.product-card').offsetWidth;
            const gap = parseInt(window.getComputedStyle(track).gap) || 32; // 2rem gap
            const amountToMove = currentIndex * (cardWidth + gap);
            track.style.transform = `translateX(-₹{amountToMove}px)`;
        }

        const getMaxIndex = () => {
            const cards = track.querySelectorAll('.product-card');
            const trackWidth = track.offsetWidth;
            const cardWidth = cards[0].offsetWidth;
            const cardsVisible = Math.floor(trackWidth / cardWidth);
            // Don't scroll beyond the last set of visible cards
            return Math.max(0, cards.length - cardsVisible);
        };

        nextBtn.addEventListener('click', () => {
            const maxIndex = getMaxIndex();
            if (currentIndex < maxIndex) {
                currentIndex++;
                updateCarousel();
            }
        });

        prevBtn.addEventListener('click', () => {
            if (currentIndex > 0) {
                currentIndex--;
                updateCarousel();
            }
        });

        // Handle resize
        window.addEventListener('resize', () => {
            const maxIndex = getMaxIndex();
            if (currentIndex > maxIndex) currentIndex = maxIndex;
            updateCarousel();
        });
    }

    // Newsletter Signup
    const newsletterForm = document.getElementById('newsletterForm');
    const successMessage = document.getElementById('successMessage');

    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const input = newsletterForm.querySelector('input');
            if (input.value) {
                // Simulate success
                newsletterForm.style.display = 'none';
                successMessage.style.display = 'block';
            }
        });
    }

    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
        } else {
            navbar.style.boxShadow = 'none';
        }
    });
});
