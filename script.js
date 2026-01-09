document.addEventListener('DOMContentLoaded', () => {
    const splash = document.getElementById('splash-screen');
    const grid = document.getElementById('gridPlane');
    const overlay = document.getElementById('pageTransition');
    const typingTarget = document.getElementById('typing-text');

    // --- 1. LOGIC SPLASH SCREEN (WELCOME GUYS) ---
    if (splash) {
        // Biarkan teks welcome terlihat selama 2.5 detik
        setTimeout(() => {
            splash.classList.add('fade-out'); // Efek tirai naik ke atas
            
            // Setelah tirai terangkat (1 detik), mulai aktifkan konten
            setTimeout(() => {
                splash.style.display = 'none';
                startScrollReveal(); // Kotak Visi/Misi mulai meluncur muncul
                startTypewriter();   // Teks perkenalan mulai mengetik
            }, 1000); 
        }, 2500);
    } else {
        // Jika di halaman lain (About/Skills) tanpa splash, langsung jalankan reveal
        startScrollReveal();
        startTypewriter();
    }

    // --- 2. SCROLL REVEAL LOGIC ---
    function startScrollReveal() {
        const observerOptions = { 
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px' // Muncul sedikit sebelum benar-benar terlihat
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                }
            });
        }, observerOptions);

        document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    }

    // --- 3. TYPEWRITER EFFECT ---
    function startTypewriter() {
        if (typingTarget) {
            const words = [ "Web Developer", "X-8 Student"];
            let i = 0, j = 0, isDeleting = false;

            function type() {
                const current = words[i];
                typingTarget.textContent = isDeleting 
                    ? current.substring(0, j - 1) 
                    : current.substring(0, j + 1);
                
                j = isDeleting ? j - 1 : j + 1;

                if (!isDeleting && j === current.length) {
                    setTimeout(() => isDeleting = true, 2000);
                } else if (isDeleting && j === 0) {
                    isDeleting = false;
                    i = (i + 1) % words.length;
                }
                
                setTimeout(type, isDeleting ? 70 : 150);
            }
            type();
        }
    }

    // --- 4. GERAK GRID LANTAI (PARALLAX SINKRON) ---
    document.addEventListener('mousemove', (e) => {
        // Grid utama di background
        if (grid) {
            const moveX = (e.clientX / window.innerWidth - 0.5) * 30;
            const moveY = (e.clientY / window.innerHeight - 0.5) * 30;
            grid.style.transform = `rotateX(75deg) translate(${moveX}px, ${moveY}px)`;
        }
        
        // Opsional: Jika ada grid di splash screen, bisa ikut bergerak sedikit
        const splashGrid = document.querySelector('.splash-grid');
        if (splashGrid && !splash.classList.contains('fade-out')) {
            const moveX = (e.clientX / window.innerWidth - 0.5) * 15;
            splashGrid.style.transform = `rotateX(65deg) translateX(${moveX}px)`;
        }
    });

    // --- 5. TRANSISI ANTAR HALAMAN ---
    document.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Filter link internal (.html) dan bukan anchor (#)
            if (href && href.includes('.html') && !href.startsWith('#')) {
                e.preventDefault();
                if (overlay) {
                    overlay.classList.add('active');
                    setTimeout(() => {
                        window.location.href = href;
                    }, 500);
                } else {
                    window.location.href = href;
                }
            }
        });
    });

    // Menghilangkan overlay transisi saat halaman selesai dimuat
    if (overlay) {
        window.addEventListener('pageshow', () => {
            overlay.classList.remove('active');
        });
    }
});
