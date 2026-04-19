// Referencias a los nodos que sí cambian o reaccionan a interacción.
const navbar = document.querySelector('.navbar');
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
const filterButtons = document.querySelectorAll('.filter-button');
const dishCards = document.querySelectorAll('.dish-card');
const revealItems = document.querySelectorAll('.reveal');
const modal = document.getElementById('dish-modal');
const modalImage = modal.querySelector('.modal-image');
const modalTitle = modal.querySelector('.modal-title');
const modalDescription = modal.querySelector('.modal-description');
const modalPrice = modal.querySelector('.modal-price');
const lightbox = document.getElementById('gallery-lightbox');
const lightboxImage = lightbox.querySelector('.lightbox-image');
const testimonialCards = document.querySelectorAll('.testimonial-card');
const prevButton = document.querySelector('.slider-control.prev');
const nextButton = document.querySelector('.slider-control.next');
const reservationForm = document.querySelector('.reservation-form');

let testimonialIndex = 0;
const autoSlideDelay = 5000;

// La barra gana fondo cuando el usuario baja un poco para mejorar legibilidad.
const updateNavbar = () => {
  navbar.classList.toggle('scrolled', window.scrollY > 24);
};

// En móvil cierro el menú al navegar o al tocar escape.
const closeMenus = () => {
  navLinks.classList.remove('open');
  navToggle.setAttribute('aria-expanded', 'false');
};

navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', closeMenus);
});

window.addEventListener('scroll', updateNavbar);
updateNavbar();

// Filtro de platos sin recargar la página: solo escondo lo que no corresponde.
filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;

    filterButtons.forEach((item) => item.classList.remove('active'));
    button.classList.add('active');

    dishCards.forEach((card) => {
      const matches = filter === 'all' || card.dataset.category === filter;
      card.classList.toggle('hidden', !matches);
    });
  });
});

// Este modal se rellena con data-attributes del plato clicado.
const openDishModal = (card) => {
  modalImage.src = card.dataset.image;
  modalImage.alt = card.dataset.name;
  modalTitle.textContent = card.dataset.name;
  modalDescription.textContent = card.dataset.description;
  modalPrice.textContent = card.dataset.price;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
};

const closeDishModal = () => {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
};

dishCards.forEach((card) => {
  card.querySelector('.text-link').addEventListener('click', () => openDishModal(card));
});

// Cierre simple por backdrop o por botón.
modal.addEventListener('click', (event) => {
  if (event.target.dataset.close === 'true' || event.target.classList.contains('modal-close')) {
    closeDishModal();
  }
});

// Lightbox independiente para la galería.
const openLightbox = (imageUrl, altText) => {
  lightboxImage.src = imageUrl;
  lightboxImage.alt = altText;
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
};

const closeLightbox = () => {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
};

document.querySelectorAll('.gallery-item').forEach((item) => {
  item.addEventListener('click', () => {
    const image = item.querySelector('img');
    openLightbox(item.dataset.image, image.alt);
  });
});

lightbox.addEventListener('click', (event) => {
  if (event.target.dataset.close === 'true' || event.target.classList.contains('modal-close')) {
    closeLightbox();
  }
});

// Slider manual y automático para que testimonios no queden estáticos.
const updateTestimonials = () => {
  testimonialCards.forEach((card, index) => {
    card.classList.toggle('active', index === testimonialIndex);
  });
};

prevButton.addEventListener('click', () => {
  testimonialIndex = (testimonialIndex - 1 + testimonialCards.length) % testimonialCards.length;
  updateTestimonials();
});

nextButton.addEventListener('click', () => {
  testimonialIndex = (testimonialIndex + 1) % testimonialCards.length;
  updateTestimonials();
});

setInterval(() => {
  testimonialIndex = (testimonialIndex + 1) % testimonialCards.length;
  updateTestimonials();
}, autoSlideDelay);

updateTestimonials();

// Reveal on scroll con Intersection Observer para no animar todo desde el arranque.
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.18 }
);

revealItems.forEach((item) => observer.observe(item));

// Escape cierra cualquier capa abierta y también el menú móvil.
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeDishModal();
    closeLightbox();
    closeMenus();
  }
});

// El formulario no envía a backend: arma el mensaje y lo manda directo a WhatsApp.
reservationForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const formData = new FormData(reservationForm);
  const name = formData.get('name');
  const date = formData.get('date');
  const time = formData.get('time');
  const guests = formData.get('guests');
  const phone = formData.get('phone');

  const message = `Hola, quiero reservar una mesa en Brasa Noble.%0A%0ANombre: ${name}%0AFecha: ${date}%0AHora: ${time}%0APersonas: ${guests}%0ATeléfono: ${phone}`;
  window.open(`https://wa.me/51999999999?text=${message}`, '_blank', 'noopener');
});
