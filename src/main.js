import confetti from 'canvas-confetti';
import AOS from 'aos';
import 'aos/dist/aos.css';

// Initialize AOS
AOS.init({
  duration: 1000,
  once: true
});

document.addEventListener('DOMContentLoaded', () => {
  // Auto-Play Overlay
  const overlay = document.getElementById('openingOverlay');
  const bgMusic = document.getElementById('bgMusic');
  const musicToggle = document.getElementById('musicToggle');

  if (overlay && bgMusic) {
    overlay.addEventListener('click', () => {
      overlay.classList.add('hidden');
      bgMusic.play().then(() => {
        if (musicToggle) musicToggle.innerHTML = 'Pause Music ⏸️';
      }).catch(e => console.log("Audio play failed:", e));
    });
  }

  // Scroll Button
  const startBtn = document.getElementById('startJourneyBtn');
  if (startBtn) {
    startBtn.addEventListener('click', () => {
      document.getElementById('journey').scrollIntoView({
        behavior: 'smooth'
      });
    });
  }

  // Music Toggle logic reuse
  let isPlaying = false;

  if (musicToggle && bgMusic) {
    musicToggle.addEventListener('click', () => {
      if (isPlaying) {
        bgMusic.pause();
        musicToggle.innerHTML = 'Play Music 🎵';
        isPlaying = false;
      } else {
        bgMusic.play().then(() => {
          musicToggle.innerHTML = 'Pause Music ⏸️';
          isPlaying = true;
        }).catch(error => {
          console.log("Audio play failed:", error);
          alert("Please interact with the document first to play audio.");
        });
      }
    });
  }

  // Confetti
  const readyBtn = document.getElementById('readyBtn');
  if (readyBtn) {
    readyBtn.addEventListener('click', () => {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#E27D60', '#2A9D8F', '#E9C46A']
      });

      // Trigger a few more bursts
      setTimeout(() => {
        confetti({
          particleCount: 50,
          angle: 60,
          spread: 55,
          origin: { x: 0 }
        });
      }, 250);

      setTimeout(() => {
        confetti({
          particleCount: 50,
          angle: 120,
          spread: 55,
          origin: { x: 1 }
        });
      }, 400);

      readyBtn.innerText = "See you there! ❤️";
    });
  }

  // Secret Message Logic
  const unlockBtn = document.getElementById('unlockBtn');
  const secretInput = document.getElementById('secretCode');
  const hiddenMessage = document.getElementById('hiddenMessage');

  if (unlockBtn && secretInput && hiddenMessage) {
    unlockBtn.addEventListener('click', () => {
      const code = secretInput.value;
      if (code === '03042025') {
        hiddenMessage.style.display = 'block';
        hiddenMessage.scrollIntoView({ behavior: 'smooth' });
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.9 },
          colors: ['#E27D60', '#F4A261']
        });
      } else {
        alert("Eits, masa lupa? Coba diingat-ingat lagi! 😜");
        secretInput.value = '';
        secretInput.focus();
      }
    });

    // Allow Enter key
    secretInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        unlockBtn.click();
      }
    });
  }
});
