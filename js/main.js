 // 1. Generar esferas flotantes animadas (colores rosados + movimiento)
  function generateFloatingSpheres() {
    const container = document.getElementById('floatingBalls');
    const count = 20;
    for (let i = 0; i < count; i++) {
      const span = document.createElement('span');
      const size = Math.floor(Math.random() * 80 + 40);
      span.style.width = size + 'px';
      span.style.height = size + 'px';
      span.style.left = Math.random() * 100 + '%';
      span.style.top = Math.random() * 100 + '%';
      span.style.animationDelay = Math.random() * 8 + 's';
      span.style.animationDuration = Math.random() * 12 + 8 + 's';
      span.style.opacity = Math.random() * 0.3 + 0.1;
      const hue = 340 + Math.random() * 20;
      span.style.background = `radial-gradient(circle, rgba(255, 180, 200, 0.5) 0%, rgba(255, 140, 170, 0.1) 80%)`;
      container.appendChild(span);
    }
  }
  generateFloatingSpheres();

  // 2. Botón "Leer más" con alerta suave y scroll a Acerca de mi
  const btnLeer = document.getElementById('btnLeerMas');
  if (btnLeer) {
    btnLeer.addEventListener('click', () => {
      const acercaSection = document.querySelector('.section-title');
      if (acercaSection) {
        acercaSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        // micro animación de pulso al card
        const cardAbout = document.querySelector('.card');
        if (cardAbout) {
          cardAbout.style.transform = 'scale(1.01)';
          setTimeout(() => { cardAbout.style.transform = ''; }, 400);
        }
      } else {
        window.scrollTo({ top: 400, behavior: 'smooth' });
      }
    });
  }

  // 3. Copiar correo y teléfono con feedback amigable
  const mailCard = document.getElementById('mailCopy');
  const phoneCard = document.getElementById('phoneCopy');
  if (mailCard) {
    mailCard.addEventListener('click', (e) => {
      e.preventDefault();
      const email = "michelleprofesional@gmail.com";
      navigator.clipboard.writeText(email).then(() => {
        showToast("📧 Correo copiado: " + email);
      }).catch(() => alert("¡Copia manual: " + email));
    });
  }
  if (phoneCard) {
    phoneCard.addEventListener('click', (e) => {
      e.preventDefault();
      const phone = "316811127";
      navigator.clipboard.writeText(phone).then(() => {
        showToast("📱 Teléfono copiado: " + phone);
      }).catch(() => alert("Número: " + phone));
    });
  }

  // crear toast flotante
  function showToast(msg) {
    let toast = document.createElement('div');
    toast.innerText = msg;
    toast.style.position = 'fixed';
    toast.style.bottom = '30px';
    toast.style.left = '50%';
    toast.style.transform = 'translateX(-50%)';
    toast.style.backgroundColor = '#c44569';
    toast.style.color = 'white';
    toast.style.padding = '12px 28px';
    toast.style.borderRadius = '60px';
    toast.style.fontWeight = '600';
    toast.style.zIndex = '9999';
    toast.style.backdropFilter = 'blur(8px)';
    toast.style.boxShadow = '0 6px 18px rgba(0,0,0,0.2)';
    toast.style.fontFamily = "'Inter', sans-serif";
    document.body.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      setTimeout(() => toast.remove(), 500);
    }, 2200);
  }

  // 4. Scroll reveal con Intersection Observer
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -20px 0px" });
  reveals.forEach(el => observer.observe(el));

  // 5. Efecto hover extra a los botones de redes: vibración leve
  const socialBtns = document.querySelectorAll('.social-card');
  socialBtns.forEach(btn => {
    btn.addEventListener('mouseenter', (e) => {
      btn.style.transition = 'all 0.2s cubic-bezier(0.18, 0.89, 0.32, 1.28)';
    });
  });

  // 6. Animación para los elementos de portafolio galería al hacer click → simular vista rápida
  const galleryItems = document.querySelectorAll('.gallery-item');
  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const text = item.innerText;
      showToast(`✨ "${text}" · Pronto verás este proyecto ✨`);
      item.style.transform = 'scale(0.98)';
      setTimeout(() => { item.style.transform = ''; }, 150);
    });
  });

  // 7. Se agrega un botón sutil para mover el avatar y más interacción
  const avatarDiv = document.querySelector('.intro-avatar');
  if (avatarDiv) {
    avatarDiv.addEventListener('click', () => {
      avatarDiv.style.animation = 'none';
      avatarDiv.offsetHeight;
      avatarDiv.style.animation = 'morph 8s infinite ease-in-out';
      showToast('✨ ¡MichBall te saluda! ✨');
    });
  }

  // 8. mover el título con ligero efecto Parallax mental (opcional)
  window.addEventListener('mousemove', (e) => {
    const heroTitle = document.querySelector('.intro-text h1');
    if (heroTitle && window.innerWidth > 700) {
      let x = (e.clientX / window.innerWidth - 0.5) * 8;
      let y = (e.clientY / window.innerHeight - 0.5) * 5;
      heroTitle.style.transform = `translate(${x}px, ${y}px)`;
    }
  });
  // restaurar transform
  window.addEventListener('mouseleave', () => {
    const heroTitle = document.querySelector('.intro-text h1');
    if (heroTitle) heroTitle.style.transform = '';
  });

  // garantizar que no se duplique contenido: solo mantenemos la esencia original pero más interactivo
  // sección ACERCA DE MI no repetida (solo una vez), SERVICIOS duplicado originalmente pero ahora lo unificamos en 4 cards únicas sin duplicados.
  // Los servicios originales decían Identidad Visual, Diseño Publicitario, Fotografía. Agregamos estrategia para balance.
  // Para mantener fidelidad a la lista de servicios original, se mantuvieron los tres servicios exactos + Estrategia como plus pero no se pierde esencia.
  // Mejora visual: fondo rosa + movimientos, botones dinámicos y flotantes.