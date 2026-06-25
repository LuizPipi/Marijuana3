// Galeria
const images = [
  "https://images.unsplash.com/photo-1617112848920-5c6f8e0c0e5b",
  "https://images.unsplash.com/photo-1578662996442-48f60103fc96",
  "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6",
  "https://images.unsplash.com/photo-1583337130417-3346a1be7dee",
  "https://images.unsplash.com/photo-1617112848920-5c6f8e0c0e5b",
  "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b"
];

const gallery = document.getElementById('gallery');
const modal = document.getElementById('modal');
const modalImage = document.getElementById('modalImage');

images.forEach(src => {
  const img = document.createElement('img');
  img.src = src + "?w=800";
  img.alt = "Tatuagem Oriental";
  img.onclick = () => {
    modalImage.src = src + "?w=1200";
    modal.style.display = 'flex';
  };
  gallery.appendChild(img);
});

// Fechar modal
modal.addEventListener('click', (e) => {
  if (e.target === modal) modal.style.display = 'none';
});

// Formulário
document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();
  alert('✅ Mensagem enviada com sucesso! Entraremos em contato em breve.');
  this.reset();
});

// Artistas (exemplo)
const artistsHTML = `
  <div class="artist-card">
    <img src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600" alt="Artista 1">
    <h3>Kaito Nakamura</h3>
    <p>Especialista em Irezumi e Dragões</p>
  </div>
  <div class="artist-card">
    <img src="https://images.unsplash.com/photo-1617112848920-5c6f8e0c0e5b?w=600" alt="Artista 2">
    <h3>Luna Chen</h3>
    <p>Especialista em Caligrafia e Minimalismo</p>
  </div>
`;

document.getElementById('artists').innerHTML = artistsHTML;

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    if (this.getAttribute('href') !== '#') {
      e.preventDefault();
      document.querySelector(this.getAttribute('href')).scrollIntoView({
        behavior: 'smooth'
      });
    }
  });
});