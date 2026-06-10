// ===== PARTICLES CANVAS =====
(function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let particles = [];
  let mouse = { x: null, y: null };

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  class Particle {
    constructor() {
      this.reset();
    }
    reset() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 2 + 0.5;
      this.speedX = (Math.random() - 0.5) * 0.4;
      this.speedY = (Math.random() - 0.5) * 0.4;
      this.opacity = Math.random() * 0.4 + 0.1;
    }
    update() {
      this.x += this.speedX;
      this.y += this.speedY;

      // Mouse interaction
      if (mouse.x !== null) {
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          this.x -= dx * 0.01;
          this.y -= dy * 0.01;
        }
      }

      if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) {
        this.reset();
      }
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(108, 99, 255, ${this.opacity})`;
      ctx.fill();
    }
  }

  // Create particles
  const count = Math.min(80, Math.floor((canvas.width * canvas.height) / 15000));
  for (let i = 0; i < count; i++) {
    particles.push(new Particle());
  }

  // Draw connections between nearby particles
  function drawConnections() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 150) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(108, 99, 255, ${0.06 * (1 - dist / 150)})`;
          ctx.lineWidth = 0.5;
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.update();
      p.draw();
    });
    drawConnections();
    requestAnimationFrame(animate);
  }
  animate();

  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });
  window.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
  });
})();


// ===== CURSOR GLOW =====
(function initCursorGlow() {
  const glow = document.getElementById('cursorGlow');
  if (!glow) return;
  let targetX = 0, targetY = 0, currentX = 0, currentY = 0;

  window.addEventListener('mousemove', (e) => {
    targetX = e.clientX;
    targetY = e.clientY;
  });

  function updateGlow() {
    currentX += (targetX - currentX) * 0.08;
    currentY += (targetY - currentY) * 0.08;
    glow.style.left = currentX + 'px';
    glow.style.top = currentY + 'px';
    requestAnimationFrame(updateGlow);
  }
  updateGlow();
})();


// ===== TYPED TEXT EFFECT =====
(function initTypedText() {
  const el = document.getElementById('typed-text');
  if (!el) return;

  const phrases = [
    'BCA Graduate & Developer',
    'Machine Learning Enthusiast',
    'Web Development Explorer',
    'Problem Solver & Creator'
  ];

  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let delay = 100;

  function type() {
    const currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
      el.textContent = currentPhrase.substring(0, charIndex - 1);
      charIndex--;
      delay = 40;
    } else {
      el.textContent = currentPhrase.substring(0, charIndex + 1);
      charIndex++;
      delay = 80;
    }

    if (!isDeleting && charIndex === currentPhrase.length) {
      delay = 2500;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      delay = 400;
    }

    setTimeout(type, delay);
  }

  setTimeout(type, 1200);
})();


// ===== NAVBAR SCROLL =====
(function initNavbar() {
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-links a');
  const sections = document.querySelectorAll('section[id]');
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navLinks');

  // Scroll effect
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Active link tracking
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('data-section') === current) {
        link.classList.add('active');
      }
    });
  });

  // Mobile toggle
  if (navToggle) {
    navToggle.addEventListener('click', () => {
      navToggle.classList.toggle('active');
      navMenu.classList.toggle('open');
    });

    // Close menu on link click
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navMenu.classList.remove('open');
      });
    });
  }
})();


// ===== SCROLL REVEAL =====
(function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -60px 0px'
  });

  reveals.forEach(el => observer.observe(el));
})();


// ===== SKILL BARS ANIMATION =====
(function initSkillBars() {
  const skillBars = document.querySelectorAll('.skill-bar-fill');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        const width = bar.getAttribute('data-width');
        bar.style.width = width + '%';
        setTimeout(() => bar.classList.add('animated'), 1500);
        observer.unobserve(bar);
      }
    });
  }, {
    threshold: 0.5
  });

  skillBars.forEach(bar => observer.observe(bar));
})();


// ===== COUNTER ANIMATION =====
(function initCounters() {
  const counters = document.querySelectorAll('.stat-number');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const counter = entry.target;
        const target = parseInt(counter.getAttribute('data-count'));
        const duration = 2000;
        const startTime = performance.now();

        function update(currentTime) {
          const elapsed = currentTime - startTime;
          const progress = Math.min(elapsed / duration, 1);
          // Ease out cubic
          const easedProgress = 1 - Math.pow(1 - progress, 3);
          counter.textContent = Math.floor(easedProgress * target);
          if (progress < 1) {
            requestAnimationFrame(update);
          } else {
            counter.textContent = target;
          }
        }
        requestAnimationFrame(update);
        observer.unobserve(counter);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
})();


// ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});


// ===== CONTACT FORM =====
(function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const btn = form.querySelector('.btn-submit');
    const originalHTML = btn.innerHTML;

    btn.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" width="18" height="18"><path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>
      Message Sent!
    `;
    btn.style.background = 'linear-gradient(135deg, #00d4aa, #00b894)';

    setTimeout(() => {
      btn.innerHTML = originalHTML;
      btn.style.background = '';
      form.reset();
    }, 3000);
  });
})();


// ===== TILT EFFECT ON CARDS =====
(function initTiltEffect() {
  const cards = document.querySelectorAll('.project-card, .skill-category');

  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = (y - centerY) / centerY * -3;
      const rotateY = (x - centerX) / centerX * 3;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
})();


// ===== EXTENDED COMPONENT ACTIONS (AURA-CLI THEME) =====

// 1. WEB AUDIO API SYNTHESIS ENGINE
let audioCtx = null;
let lofiGain = null;
let rainGain = null;
let isAudioInitialized = false;
let lofiInterval = null;

function initAudio() {
  if (isAudioInitialized) return;
  
  // Create AudioContext
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return;
  audioCtx = new AudioContextClass();
  
  // Setup synthesizers
  setupLofiSynth();
  setupRainSynth();
  
  isAudioInitialized = true;
}

// Lofi Synth Chords: programmatically generate ambient chime-chords
function setupLofiSynth() {
  lofiGain = audioCtx.createGain();
  lofiGain.gain.setValueAtTime(0.0, audioCtx.currentTime);
  lofiGain.connect(audioCtx.destination);
  
  // Reverb/Space delay feedback loop
  const delay = audioCtx.createDelay(2.0);
  delay.delayTime.value = 0.6;
  const feedback = audioCtx.createGain();
  feedback.gain.value = 0.45;
  
  delay.connect(feedback);
  feedback.connect(delay);
  delay.connect(lofiGain);
  
  // D Minor pentatonic chill chord patterns
  const chordSequences = [
    [146.83, 174.61, 220.00, 261.63], // Dm7 (D3, F3, A3, C4)
    [130.81, 164.81, 196.00, 246.94], // Cmaj7 (C3, E3, G3, B3)
    [174.61, 220.00, 261.63, 329.63], // Fmaj7 (F3, A3, C4, E4)
    [164.81, 196.00, 246.94, 293.66]  // Em7 (E3, G3, B3, D4)
  ];
  
  let currentChordIdx = 0;
  
  function playSynthNote(frequency, startTime, duration) {
    const osc = audioCtx.createOscillator();
    const oscGain = audioCtx.createGain();
    const lpf = audioCtx.createBiquadFilter();
    
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(frequency, startTime);
    
    lpf.type = 'lowpass';
    lpf.frequency.setValueAtTime(550, startTime);
    
    oscGain.gain.setValueAtTime(0, startTime);
    oscGain.gain.linearRampToValueAtTime(0.08, startTime + 0.15);
    oscGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
    
    osc.connect(lpf);
    lpf.connect(oscGain);
    oscGain.connect(lofiGain);
    oscGain.connect(delay);
    
    osc.start(startTime);
    osc.stop(startTime + duration + 0.2);
  }
  
  function triggerChord() {
    if (!lofiGain || lofiGain.gain.value === 0) return;
    const now = audioCtx.currentTime;
    const chord = chordSequences[currentChordIdx];
    
    chord.forEach((freq, idx) => {
      // Stagger notes for an arpeggiated harp feel
      playSynthNote(freq, now + idx * 0.18, 4.5);
    });
    
    currentChordIdx = (currentChordIdx + 1) % chordSequences.length;
  }
  
  lofiInterval = setInterval(triggerChord, 7000);
}

// Synthesized Rain: Pink noise sweep
function setupRainSynth() {
  const sampleRate = audioCtx.sampleRate;
  const bufferSize = sampleRate * 2;
  const noiseBuffer = audioCtx.createBuffer(1, bufferSize, sampleRate);
  const data = noiseBuffer.getChannelData(0);
  
  let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
  for (let i = 0; i < bufferSize; i++) {
    const white = Math.random() * 2 - 1;
    b0 = 0.99886 * b0 + white * 0.0555179;
    b1 = 0.99332 * b1 + white * 0.0750759;
    b2 = 0.96900 * b2 + white * 0.1538520;
    b3 = 0.86650 * b3 + white * 0.3104856;
    b4 = 0.55000 * b4 + white * 0.5329522;
    b5 = -0.7616 * b5 - white * 0.0168980;
    data[i] = b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362;
    data[i] *= 0.12; // Avoid clipping
    b6 = white * 0.115926;
  }
  
  const source = audioCtx.createBufferSource();
  source.buffer = noiseBuffer;
  source.loop = true;
  
  rainGain = audioCtx.createGain();
  rainGain.gain.setValueAtTime(0.0, audioCtx.currentTime);
  
  const lowpass = audioCtx.createBiquadFilter();
  lowpass.type = 'lowpass';
  lowpass.frequency.setValueAtTime(400, audioCtx.currentTime);
  
  // Rain gusts filter sweep LFO
  const lfo = audioCtx.createOscillator();
  lfo.frequency.value = 0.1; // 10 seconds cycles
  const lfoGain = audioCtx.createGain();
  lfoGain.gain.value = 120;
  
  lfo.connect(lfoGain);
  lfoGain.connect(lowpass.frequency);
  
  source.connect(lowpass);
  lowpass.connect(rainGain);
  rainGain.connect(audioCtx.destination);
  
  lfo.start();
  source.start();
}

// Mechanical Click keyboard sound effects
function playMechanicalKeyboardClick() {
  if (!audioCtx || !isAudioInitialized) return;
  
  const clicksBtn = document.getElementById('btn-clicks');
  if (!clicksBtn || !clicksBtn.classList.contains('active')) return;
  
  const now = audioCtx.currentTime;
  const osc = audioCtx.createOscillator();
  const clickGain = audioCtx.createGain();
  const bandpass = audioCtx.createBiquadFilter();
  
  osc.type = 'triangle';
  const pitch = 140 + Math.random() * 220; // Natural variability
  osc.frequency.setValueAtTime(pitch, now);
  osc.frequency.exponentialRampToValueAtTime(8, now + 0.05);
  
  bandpass.type = 'bandpass';
  bandpass.frequency.setValueAtTime(850, now);
  bandpass.Q.setValueAtTime(4.0, now);
  
  clickGain.gain.setValueAtTime(0.08, now);
  clickGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.04);
  
  osc.connect(bandpass);
  bandpass.connect(clickGain);
  clickGain.connect(audioCtx.destination);
  
  osc.start(now);
  osc.stop(now + 0.05);
}

// Add event hooks for audio feedback
window.addEventListener('keydown', () => {
  playMechanicalKeyboardClick();
});
window.addEventListener('mousedown', (e) => {
  // Ignore clicks inside the sound slider itself to avoid echo
  if (e.target.closest('.sound-volume')) return;
  playMechanicalKeyboardClick();
});


// 2. KERALA LIVE TIMEZONE CLOCK
(function initBentoClock() {
  const clockTime = document.getElementById('clockTime');
  const clockDate = document.getElementById('clockDate');
  const clockDiff = document.getElementById('clockDiff');
  
  if (!clockTime) return;
  
  function updateTime() {
    const now = new Date();
    
    // Format Kerala Time (IST - Asia/Kolkata)
    const timeOptions = {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    };
    clockTime.textContent = now.toLocaleTimeString('en-US', timeOptions);
    
    // Format Kerala Date
    const dateOptions = {
      timeZone: 'Asia/Kolkata',
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    };
    clockDate.textContent = now.toLocaleDateString('en-US', dateOptions);
    
    // Timezone difference math
    const systemOffset = -now.getTimezoneOffset(); // client min offset
    const keralaOffset = 330; // IST +5:30 is 330 min
    const hourDifference = (keralaOffset - systemOffset) / 60;
    
    if (hourDifference === 0) {
      clockDiff.textContent = 'Kerala Time (IST) — In Sync';
    } else if (hourDifference > 0) {
      clockDiff.textContent = `${hourDifference.toFixed(1)}h behind Kerala time`;
    } else {
      clockDiff.textContent = `${Math.abs(hourDifference).toFixed(1)}h ahead of Kerala time`;
    }
  }
  
  setInterval(updateTime, 1000);
  updateTime();
})();


// 3. INTERACTIVE TERMINAL CLI PANEL
(function initTerminal() {
  const form = document.getElementById('terminalForm');
  const input = document.getElementById('terminalInput');
  const output = document.getElementById('terminalOutput');
  const bentoTerminal = document.querySelector('.bento-terminal');
  
  if (!form || !input || !output) return;
  
  // Focus input when clicking terminal panel
  bentoTerminal.addEventListener('click', () => {
    input.focus();
  });
  
  function logLine(htmlContent, className = '') {
    const div = document.createElement('div');
    div.className = `terminal-line ${className}`;
    div.innerHTML = htmlContent;
    output.appendChild(div);
    output.scrollTop = output.scrollHeight;
  }
  
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const commandText = input.value.trim();
    input.value = '';
    
    if (!commandText) return;
    
    logLine(`user@jaseem:~$ ${commandText}`, 'cmd-input');
    
    const parts = commandText.split(' ');
    const mainCommand = parts[0].toLowerCase();
    const arg = parts[1] ? parts[1].toLowerCase() : '';
    
    switch (mainCommand) {
      case 'help':
        logLine(`Available CLI Commands:
  <span class="term-highlight">about</span>    - Display summary of Jaseem Thayyil
  <span class="term-highlight">skills</span>   - List skills & proficiency bars
  <span class="term-highlight">projects</span> - Show github featured projects
  <span class="term-highlight">contact</span>  - Get social links & email
  <span class="term-highlight">theme</span>    - Change design theme [cyber/brutalist/aurora]
  <span class="term-highlight">sound</span>    - Turn ambient desk [on/off]
  <span class="term-highlight">clear</span>    - Clear terminal logs`, 'cmd-output');
        break;
      case 'about':
        logLine(`<b>Jaseem Thayyil</b>
BCA Graduate (2026), Yenepoya University, Bangalore.
Home Base: Areekode, Malappuram, Kerala.
Aspirations: Building smart machine learning pipelines and premium modern web apps.`, 'cmd-output');
        break;
      case 'skills':
        logLine(`Proficiency Levels:
  Python     [████████████████░░░░] 80%
  HTML/CSS   [████████████████░░░░] 80%
  JavaScript [██████████████░░░░░░] 70%
  Git/Github [██████████████░░░░░░] 70%
  ML/NLP     [████████████░░░░░░░░] 60%`, 'cmd-output');
        break;
      case 'projects':
        logLine(`Featured Work:
  1. <b>Fake News Detection using ML</b>
     - Natural Language Processing model to verify articles.
     - Tech: Python, scikit-learn, NLP, Pandas.
     - <a href="https://github.com/JaseemThayyil/Fake-news-detection-using-ML" target="_blank" style="text-decoration:underline; color:var(--accent-primary)">GitHub Repo Link</a>
  2. <b>Personal Portfolio Site</b>
     - Zero-asset custom developer interactive workstation.
     - Tech: Vanilla HTML, CSS, JavaScript, Web Audio API.`, 'cmd-output');
        break;
      case 'contact':
        logLine(`Connect info:
  Email:  <a href="mailto:jaseemthayyil283@gmail.com" style="text-decoration:underline">jaseemthayyil283@gmail.com</a>
  GitHub: <a href="https://github.com/JaseemThayyil" target="_blank" style="text-decoration:underline">JaseemThayyil</a>`, 'cmd-output');
        break;
      case 'theme':
        if (!arg) {
          logLine('Please enter a theme: theme [cyber/brutalist/aurora]', 'cmd-error');
          break;
        }
        if (['cyber', 'brutalist', 'aurora'].includes(arg)) {
          setTheme(arg);
          logLine(`Theme changed to: ${arg}`, 'cmd-output');
        } else {
          logLine(`Unknown theme "${arg}". Try: cyber, brutalist, aurora.`, 'cmd-error');
        }
        break;
      case 'sound':
        if (!arg) {
          logLine('Usage: sound [on/off]', 'cmd-error');
          break;
        }
        if (arg === 'on') {
          initAudio();
          if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
          document.getElementById('btn-clicks').classList.add('active');
          document.getElementById('btn-clicks').textContent = 'On';
          logLine('Sound console enabled. Mechanical click sound is ON.', 'cmd-output');
        } else if (arg === 'off') {
          document.getElementById('btn-clicks').classList.remove('active');
          document.getElementById('btn-clicks').textContent = 'Off';
          if (lofiGain) lofiGain.gain.setValueAtTime(0, audioCtx.currentTime);
          if (rainGain) rainGain.gain.setValueAtTime(0, audioCtx.currentTime);
          document.getElementById('btn-lofi').classList.remove('active');
          document.getElementById('btn-lofi').textContent = 'Off';
          document.getElementById('btn-rain').classList.remove('active');
          document.getElementById('btn-rain').textContent = 'Off';
          logLine('Sound desk audio synthesis muted.', 'cmd-output');
        } else {
          logLine(`Invalid sound parameter: "${arg}". Try: sound [on/off].`, 'cmd-error');
        }
        break;
      case 'clear':
        output.innerHTML = '';
        break;
      default:
        logLine(`CLI: Command not found: "${mainCommand}". Type <span class="term-highlight">help</span> for options.`, 'cmd-error');
    }
  });
})();


// 4. THEME CONTROLLER & SWITCHER
function setTheme(themeName) {
  document.body.className = ''; // wipe all themes
  document.body.classList.add(`theme-${themeName}`);
  
  // Set active buttons
  document.querySelectorAll('.theme-btn').forEach(btn => {
    btn.classList.remove('active');
    if (btn.getAttribute('data-theme') === themeName) {
      btn.classList.add('active');
    }
  });
  
  localStorage.setItem('portfolio-theme', themeName);
}

(function initThemeSwitcher() {
  document.querySelectorAll('.theme-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const theme = btn.getAttribute('data-theme');
      setTheme(theme);
    });
  });
  
  // Restore saved theme
  const saved = localStorage.getItem('portfolio-theme') || 'cyber';
  setTheme(saved);
})();


// 5. PROJECTS GRID CATEGORY FILTERS
(function initProjectFilters() {
  const filters = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.project-card');
  
  filters.forEach(btn => {
    btn.addEventListener('click', () => {
      filters.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      const filterVal = btn.getAttribute('data-filter');
      
      cards.forEach(card => {
        const cat = card.getAttribute('data-category');
        if (filterVal === 'all' || cat === filterVal) {
          card.style.display = 'grid';
          setTimeout(() => card.classList.add('revealed'), 50);
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
})();


// 6. DETAILED CASE STUDY MODALS
const caseStudiesData = {
  'fake-news': {
    title: 'Fake News Detection System',
    subtitle: 'Machine Learning & Natural Language Processing Pipeline',
    description: `A comprehensive machine learning research and implementation system engineered to automatically classify and verify news articles as either reliable or fraudulent. By clean parsing and tokenizing raw textual inputs, this model helps mitigate the spread of misinformation on social platforms.`,
    features: [
      '<b>TF-IDF Vectorization:</b> Utilized Scikit-learn TfidfVectorizer to mathematically tokenize and measure term importance across a corpus of thousands of articles.',
      '<b>Model Comparison:</b> Evaluated Passive Aggressive Classifier, Naive Bayes, and Logistic Regression models, identifying the top performing algorithm achieving >93% accuracy.',
      '<b>NLP Preprocessing Pipeline:</b> Automated stopword removal, capitalization normalization, punctuation scrubbing, and Lemmatization to maximize features importance.',
      '<b>Data Ingestion:</b> Built on top of NumPy and Pandas libraries, parsing structured CSV datasets into clean matrices for model training.'
    ],
    tech: ['Python', 'scikit-learn', 'NLP', 'Pandas', 'NumPy'],
    link: 'https://github.com/JaseemThayyil/Fake-news-detection-using-ML',
    linkLabel: 'Open Source GitHub Repository'
  },
  'portfolio': {
    title: 'Aura-CLI Interactive Dashboard',
    subtitle: 'Advanced Front-End Workstation & Web Audio Synthesis',
    description: `A premium developer dashboard portfolio theme that behaves like a fully functional workstation. Highlights front-end engineering capabilities, clean responsive styling grids, theme state management, and custom browser audio synthesis.`,
    features: [
      '<b>Procedural Web Audio Synthesis:</b> Built a custom synthesizer engine that generates chill pentatonic chord sweeps and pink-noise rain waves dynamically without loading external MP3 files.',
      '<b>Mechanical Typing Click Feedback:</b> Modulates a short triangle wave pulse triggered on keyboard keydowns, mimicking a tactile keyboard click.',
      '<b>Command Line Terminal:</b> Designed a functional CLI shell command input and log system to showcase files, skills, and settings programmatically.',
      '<b>Responsive Bento Grid Layout:</b> Fits multiple sections (Clock timezone comparisons, Bio status indicator, CLI Console, Info modules) in a beautiful tile layout.',
      '<b>Visual Grains & Glassmorphism:</b> Utilizes SVG noise textures, radial glow backdrops, and modern border tokens to wow visitors.'
    ],
    tech: ['HTML5', 'CSS3', 'Vanilla JS', 'Web Audio API'],
    link: '#hero',
    linkLabel: 'Restart Demonstration'
  }
};

(function initProjectModals() {
  const modal = document.getElementById('projectModal');
  const overlay = document.getElementById('modalOverlay');
  const close = document.getElementById('modalClose');
  const body = document.getElementById('modalBody');
  
  if (!modal || !overlay || !close || !body) return;
  
  function showModal(projId) {
    const study = caseStudiesData[projId];
    if (!study) return;
    
    const tagsHTML = study.tech.map(t => `<span class="tech-tag">${t}</span>`).join('');
    const featuresHTML = study.features.map(f => `<li>${f}</li>`).join('');
    
    body.innerHTML = `
      <h3 class="modal-title">${study.title}</h3>
      <div class="modal-subtitle">${study.subtitle}</div>
      <p class="modal-description">${study.description}</p>
      
      <h4 class="modal-section-title">Core Implementation Highlights</h4>
      <ul class="modal-list">
        ${featuresHTML}
      </ul>
      
      <h4 class="modal-section-title">Technology Stack</h4>
      <div class="modal-tags">
        ${tagsHTML}
      </div>
      
      <a href="${study.link}" target="_blank" class="btn btn-primary" style="display:inline-flex;">
        ${study.link.startsWith('#') ? '🚀' : '💻'} ${study.linkLabel}
      </a>
    `;
    
    modal.classList.add('open');
    document.body.style.overflow = 'hidden'; // prevent backdrop scrolling
  }
  
  function hideModal() {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }
  
  document.querySelectorAll('.btn-case-study').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-project');
      showModal(id);
    });
  });
  
  close.addEventListener('click', hideModal);
  overlay.addEventListener('click', hideModal);
  
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) {
      hideModal();
    }
  });
})();


// 7. FLOATING AMBIENCE CONSOLE WIDGET
(function initAmbienceConsole() {
  const consoleEl = document.getElementById('ambienceConsole');
  const toggle = document.getElementById('ambienceToggle');
  const btnLofi = document.getElementById('btn-lofi');
  const btnRain = document.getElementById('btn-rain');
  const btnClicks = document.getElementById('btn-clicks');
  const volLofi = document.getElementById('vol-lofi');
  const volRain = document.getElementById('vol-rain');
  
  if (!consoleEl || !toggle) return;
  
  toggle.addEventListener('click', (e) => {
    e.stopPropagation();
    consoleEl.classList.toggle('active');
  });
  
  document.addEventListener('click', (e) => {
    if (!consoleEl.contains(e.target)) {
      consoleEl.classList.remove('active');
    }
  });
  
  btnLofi.addEventListener('click', () => {
    initAudio();
    if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
    
    if (btnLofi.classList.contains('active')) {
      btnLofi.classList.remove('active');
      btnLofi.textContent = 'Off';
      if (lofiGain) lofiGain.gain.linearRampToValueAtTime(0, audioCtx.currentTime + 0.5);
    } else {
      btnLofi.classList.add('active');
      btnLofi.textContent = 'On';
      const v = parseFloat(volLofi.value);
      if (lofiGain) lofiGain.gain.linearRampToValueAtTime(v, audioCtx.currentTime + 0.8);
    }
  });
  
  btnRain.addEventListener('click', () => {
    initAudio();
    if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
    
    if (btnRain.classList.contains('active')) {
      btnRain.classList.remove('active');
      btnRain.textContent = 'Off';
      if (rainGain) rainGain.gain.linearRampToValueAtTime(0, audioCtx.currentTime + 0.5);
    } else {
      btnRain.classList.add('active');
      btnRain.textContent = 'On';
      const v = parseFloat(volRain.value);
      if (rainGain) rainGain.gain.linearRampToValueAtTime(v, audioCtx.currentTime + 0.8);
    }
  });
  
  btnClicks.addEventListener('click', () => {
    initAudio();
    if (btnClicks.classList.contains('active')) {
      btnClicks.classList.remove('active');
      btnClicks.textContent = 'Off';
    } else {
      btnClicks.classList.add('active');
      btnClicks.textContent = 'On';
    }
  });
  
  volLofi.addEventListener('input', (e) => {
    if (lofiGain && btnLofi.classList.contains('active')) {
      lofiGain.gain.setValueAtTime(parseFloat(e.target.value), audioCtx.currentTime);
    }
  });
  
  volRain.addEventListener('input', (e) => {
    if (rainGain && btnRain.classList.contains('active')) {
      rainGain.gain.setValueAtTime(parseFloat(e.target.value), audioCtx.currentTime);
    }
  });
})();


// 8. TILT EFFECT FOR BENTO CARDS ENHANCEMENT
(function initBentoTilt() {
  const cards = document.querySelectorAll('.project-card, .skill-category, .bento-card');
  
  cards.forEach(card => {
    // skip tilt if inside terminal or mobile screen
    if (card.classList.contains('bento-terminal')) return;
    
    card.addEventListener('mousemove', (e) => {
      if (window.innerWidth < 768) return;
      const r = card.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      const cx = r.width / 2;
      const cy = r.height / 2;
      const rx = (y - cy) / cy * -3;
      const ry = (x - cx) / cx * 3;
      
      card.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
    });
    
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
})();

