document.addEventListener("DOMContentLoaded", function() {
  let navToggle = document.querySelector('.nav-toggle');
  let bars = document.querySelectorAll('.bar');
  const menuItems = document.querySelector('.menu-items');

  function toggleHamburger(e) {
      bars.forEach(bar => bar.classList.toggle('x'));
      const isExpanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", !isExpanded);
      menuItems.setAttribute("aria-expanded", !isExpanded);
  }

  navToggle.addEventListener('click', toggleHamburger);

  const element = document.getElementById('typing-effect');
  if (!element) return; // Only the homepage has the typing effect

  let phrases = [
      { text: "Former horse herder 🐴", font: "'Courier New', Courier, monospace" },
      { text: "Trivia night ringer", font: "'Times New Roman', Times, serif" },
      { text: "Cross-department wrangler", font: "'Arial', sans-serif" },
      { text: "Welsh apple picker 🍎", font: "'Courier New', Courier, monospace" },
      { text: "Professional question asker", font: "'Times New Roman', Times, serif" },
      { text: "D&D enthusiast 🎲", font: "'Arial', sans-serif" },
      { text: "SEO wizard 🧙", font: "'Courier New', Courier, monospace" },
      { text: "Historic house rebuilder", font: "'Times New Roman', Times, serif" },
      { text: "AmeriCorps alum", font: "'Arial', sans-serif" },
      { text: "Former staff writer", font: "'Courier New', Courier, monospace" },
      { text: "Certified English teacher", font: "'Times New Roman', Times, serif" },
      { text: "Digital polymath", font: "'Arial', sans-serif" },
      { text: "Lover of pasta", font: "'Arial', sans-serif" }
  ];

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      element.textContent = phrases[phrases.length - 1].text;
      element.style.animation = 'none';
      element.style.border = 'none';
      return;
  }

  // Split by character so an emoji is never typed in halves
  phrases.forEach(phrase => { phrase.text = Array.from(phrase.text); });

  let phraseIndex = 0;
  let letterIndex = 0;
  let currentPhrase = [];
  let isDeleting = false;
  let isEnd = false;
  const holdTime = 1250; // Time to hold before starting to delete

  function shuffleArray(array) {
      let currentIndex = array.length, randomIndex;
      while (currentIndex > 0) {
          randomIndex = Math.floor(Math.random() * currentIndex);
          currentIndex--;
          [array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]];
      }
      return array;
  }

  function type() {
      isEnd = false;
      element.textContent = currentPhrase.join('');
      element.style.fontFamily = phrases[phraseIndex].font;

      if (!isDeleting && letterIndex <= phrases[phraseIndex].text.length) {
          currentPhrase.push(phrases[phraseIndex].text[letterIndex]);
          letterIndex++;
          element.textContent = currentPhrase.join('');
      }

      if (isDeleting && letterIndex <= phrases[phraseIndex].text.length) {
          currentPhrase.pop(phrases[phraseIndex].text[letterIndex]);
          letterIndex--;
      }

      if (letterIndex == phrases[phraseIndex].text.length) {
          isEnd = true;
          isDeleting = true;
      }

      if (isDeleting && letterIndex === 0) {
          currentPhrase = [];
          isDeleting = false;
          phraseIndex++;
          if (phraseIndex >= phrases.length) {
              phraseIndex = 0;
              shuffleArray(phrases);
          }
      }

      const spedUp = Math.random() * (80 - 50) + 50;
      const normalSpeed = Math.random() * (150 - 100) + 50; // Adjusted typing speed
      const time = isEnd ? holdTime : isDeleting ? spedUp : normalSpeed;
      setTimeout(type, time);
  }

  type();
});
