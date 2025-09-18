document.addEventListener('DOMContentLoaded', () => {
    // Código para o carrossel de imagens
    const carouselTrack = document.querySelector('.hero-carousel-track');
    const slides = Array.from(carouselTrack.children);
    const navDotsContainer = document.querySelector('.nav-dots-container');
    const slideWidth = slides[0].getBoundingClientRect().width;
    let currentSlide = 0;

    // Cria os pontos de navegação
    slides.forEach((slide, index) => {
        const dot = document.createElement('div');
        dot.classList.add('dot');
        if (index === 0) {
            dot.classList.add('active');
        }
        dot.addEventListener('click', () => {
            moveToSlide(index);
        });
        navDotsContainer.appendChild(dot);
    });

    const dots = Array.from(navDotsContainer.children);

    const moveToSlide = (targetIndex) => {
        carouselTrack.style.transform = 'translateX(-' + targetIndex * slideWidth + 'px)';
        updateDots(targetIndex);
        currentSlide = targetIndex;
    };

    const updateDots = (targetIndex) => {
        dots.forEach(dot => dot.classList.remove('active'));
        dots[targetIndex].classList.add('active');
    };

    const autoPlay = () => {
        let nextSlide = (currentSlide + 1) % slides.length;
        moveToSlide(nextSlide);
    };

    // Inicia o carrossel automático a cada 5 segundos
    setInterval(autoPlay, 5000);

    // Código para o botão "Informar localização"
    const locationLink = document.querySelector('.info-card a[href="#"]');
    if (locationLink) {
        locationLink.addEventListener('click', (e) => {
            e.preventDefault(); // Impede a navegação da página
            alert('Você clicou em "Informar localização"!');
        });
    }
});