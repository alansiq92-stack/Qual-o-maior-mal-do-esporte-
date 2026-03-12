/**
 * TRIBUNAL DO JÚRI - JavaScript Principal
 * Funcionalidades interativas do site educacional
 */

// ========================================
// DOM READY
// ========================================
document.addEventListener('DOMContentLoaded', function() {
  initScrollProgress();
  initThemeToggle();
  initMobileMenu();
  initTabs();
  initVideoTabs();
  initScrollAnimations();
  initBackToTop();
  initCounters();
  initChecklist();
  initQuiz();
  initSearch();
  initSmoothScroll();
  initSourceFilter();
  initTimelineExpand();
});

// ========================================
// SCROLL PROGRESS BAR
// ========================================
function initScrollProgress() {
  const progressBar = document.querySelector('.scroll-progress');
  if (!progressBar) return;

  window.addEventListener('scroll', () => {
    const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrolled = (window.scrollY / windowHeight) * 100;
    progressBar.style.width = `${scrolled}%`;
  });
}

// ========================================
// THEME TOGGLE (DARK/LIGHT MODE)
// ========================================
function initThemeToggle() {
  const toggleBtn = document.querySelector('.theme-toggle');
  if (!toggleBtn) return;

  // Check for saved preference or system preference
  const savedTheme = localStorage.getItem('theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
    document.documentElement.setAttribute('data-theme', 'dark');
    updateToggleIcon(toggleBtn, true);
  }

  toggleBtn.addEventListener('click', () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    
    if (isDark) {
      document.documentElement.removeAttribute('data-theme');
      localStorage.setItem('theme', 'light');
      updateToggleIcon(toggleBtn, false);
    } else {
      document.documentElement.setAttribute('data-theme', 'dark');
      localStorage.setItem('theme', 'dark');
      updateToggleIcon(toggleBtn, true);
    }
  });
}

function updateToggleIcon(btn, isDark) {
  btn.innerHTML = isDark 
    ? '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>'
    : '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
}

// ========================================
// MOBILE MENU
// ========================================
function initMobileMenu() {
  const menuBtn = document.querySelector('.mobile-menu-btn');
  const navMenu = document.querySelector('.nav-menu');
  
  if (!menuBtn || !navMenu) return;

  menuBtn.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    menuBtn.classList.toggle('active');
    
    // Update icon
    const isOpen = navMenu.classList.contains('active');
    menuBtn.innerHTML = isOpen 
      ? '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>'
      : '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>';
  });

  // Close menu when clicking on a link
  navMenu.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('active');
      menuBtn.classList.remove('active');
    });
  });
}

// ========================================
// TABS COMPONENT
// ========================================
function initTabs() {
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');
  
  if (!tabBtns.length) return;

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const tabId = btn.getAttribute('data-tab');
      
      // Remove active class from all buttons and contents
      tabBtns.forEach(b => b.classList.remove('active'));
      tabContents.forEach(c => c.classList.remove('active'));
      
      // Add active class to clicked button and corresponding content
      btn.classList.add('active');
      const targetContent = document.getElementById(tabId);
      if (targetContent) {
        targetContent.classList.add('active');
      }
    });
  });
}

// ========================================
// VIDEO TABS
// ========================================
function initVideoTabs() {
  const videoTabBtns = document.querySelectorAll('.video-tab-btn');
  const videoCategories = document.querySelectorAll('.video-category');
  
  if (!videoTabBtns.length) return;

  videoTabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const category = btn.getAttribute('data-category');
      
      // Update buttons
      videoTabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      // Filter videos
      videoCategories.forEach(cat => {
        if (category === 'todos' || cat.getAttribute('data-category') === category) {
          cat.style.display = 'grid';
          cat.classList.add('fade-in');
          setTimeout(() => cat.classList.add('visible'), 10);
        } else {
          cat.style.display = 'none';
        }
      });
    });
  });
}

// ========================================
// SCROLL ANIMATIONS
// ========================================
function initScrollAnimations() {
  const animatedElements = document.querySelectorAll('.fade-in, .slide-up, .card, .data-card, .argument-card, .source-card, .video-card, .timeline-item');
  
  if (!animatedElements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        
        // Animate bars inside if any
        const bars = entry.target.querySelectorAll('.bar-fill');
        bars.forEach(bar => {
          const width = bar.getAttribute('data-width');
          if (width) {
            setTimeout(() => {
              bar.style.width = width;
            }, 300);
          }
        });
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  animatedElements.forEach(el => observer.observe(el));
}

// ========================================
// BACK TO TOP BUTTON
// ========================================
function initBackToTop() {
  const backToTopBtn = document.querySelector('.back-to-top');
  if (!backToTopBtn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  });

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

// ========================================
// ANIMATED COUNTERS
// ========================================
function initCounters() {
  const counters = document.querySelectorAll('.counter');
  
  if (!counters.length) return;

  const animateCounter = (counter) => {
    const target = parseInt(counter.getAttribute('data-target'));
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;

    const updateCounter = () => {
      current += step;
      if (current < target) {
        counter.textContent = Math.floor(current);
        requestAnimationFrame(updateCounter);
      } else {
        counter.textContent = target;
      }
    };

    updateCounter();
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => observer.observe(counter));
}

// ========================================
// CHECKLIST INTERACTIVITY
// ========================================
function initChecklist() {
  const checklistItems = document.querySelectorAll('.checklist-item');
  
  if (!checklistItems.length) return;

  checklistItems.forEach(item => {
    const checkbox = item.querySelector('.checklist-checkbox');
    const text = item.querySelector('.checklist-text');
    
    if (!checkbox || !text) return;

    checkbox.addEventListener('click', () => {
      checkbox.classList.toggle('checked');
      
      if (checkbox.classList.contains('checked')) {
        checkbox.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>';
        text.style.textDecoration = 'line-through';
        text.style.color = 'var(--texto-claro)';
      } else {
        checkbox.innerHTML = '';
        text.style.textDecoration = 'none';
        text.style.color = 'var(--texto-primario)';
      }
      
      // Save state to localStorage
      const checklistId = item.closest('.checklist-container')?.id || 'default';
      const itemIndex = Array.from(checklistItems).indexOf(item);
      const state = JSON.parse(localStorage.getItem('checklist_' + checklistId) || '{}');
      state[itemIndex] = checkbox.classList.contains('checked');
      localStorage.setItem('checklist_' + checklistId, JSON.stringify(state));
    });
    
    // Restore saved state
    const checklistId = item.closest('.checklist-container')?.id || 'default';
    const itemIndex = Array.from(checklistItems).indexOf(item);
    const state = JSON.parse(localStorage.getItem('checklist_' + checklistId) || '{}');
    
    if (state[itemIndex]) {
      checkbox.classList.add('checked');
      checkbox.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>';
      text.style.textDecoration = 'line-through';
    }
  });
}

// ========================================
// QUIZ FUNCTIONALITY
// ========================================
function initQuiz() {
  const quizContainer = document.querySelector('.quiz-container');
  if (!quizContainer) return;

  const questions = [
    {
      question: "Quantos casos de racismo foram registrados no futebol brasileiro em 2023?",
      options: ["68 casos", "96 casos", "136 casos", "200 casos"],
      correct: 2,
      explanation: "Foram registrados 136 casos em 2023, um aumento de 40% em relação a 2022."
    },
    {
      question: "Qual porcentagem de mulheres jogam futebol no Brasil, segundo a Datafolha?",
      options: ["6%", "15%", "25%", "38%"],
      correct: 0,
      explanation: "Apenas 6% das mulheres praticam futebol, contra 38% dos homens."
    },
    {
      question: "O que significa 'interseccionalidade' no contexto do esporte?",
      options: [
        "A prática de esportes coletivos",
        "A sobreposição de diferentes formas de discriminação",
        "A divisão de categorias esportivas",
        "A competição entre países"
      ],
      correct: 1,
      explanation: "Interseccionalidade refere-se à sobreposição de diferentes formas de discriminação, como raça e gênero, afetando principalmente mulheres negras."
    }
  ];

  let currentQuestion = 0;
  let score = 0;

  const questionEl = quizContainer.querySelector('.quiz-question');
  const optionsEl = quizContainer.querySelector('.quiz-options');
  const resultEl = quizContainer.querySelector('.quiz-result');
  const nextBtn = quizContainer.querySelector('.quiz-next-btn');

  function loadQuestion() {
    if (currentQuestion >= questions.length) {
      showFinalResult();
      return;
    }

    const q = questions[currentQuestion];
    questionEl.textContent = `${currentQuestion + 1}. ${q.question}`;
    optionsEl.innerHTML = '';
    resultEl.style.display = 'none';

    q.options.forEach((option, index) => {
      const optionEl = document.createElement('div');
      optionEl.className = 'quiz-option';
      optionEl.textContent = option;
      optionEl.addEventListener('click', () => selectAnswer(index));
      optionsEl.appendChild(optionEl);
    });
  }

  function selectAnswer(index) {
    const q = questions[currentQuestion];
    const options = optionsEl.querySelectorAll('.quiz-option');
    
    options.forEach((opt, i) => {
      opt.style.pointerEvents = 'none';
      if (i === q.correct) {
        opt.classList.add('correct');
      } else if (i === index) {
        opt.classList.add('incorrect');
      }
    });

    if (index === q.correct) {
      score++;
      resultEl.className = 'quiz-result success';
      resultEl.textContent = '✓ Correto! ' + q.explanation;
    } else {
      resultEl.className = 'quiz-result error';
      resultEl.textContent = '✗ Incorreto. ' + q.explanation;
    }
    
    resultEl.style.display = 'block';
  }

  function showFinalResult() {
    questionEl.textContent = `Quiz Finalizado!`;
    optionsEl.innerHTML = `
      <div style="text-align: center; padding: 2rem;">
        <p style="font-size: 3rem; margin-bottom: 1rem;">${score === questions.length ? '🏆' : score >= 2 ? '👍' : '📚'}</p>
        <p style="font-size: 1.5rem; font-weight: bold;">Você acertou ${score} de ${questions.length} questões!</p>
        <p style="color: var(--texto-secundario); margin-top: 1rem;">${score === questions.length ? 'Parabéns! Você domina o assunto!' : 'Continue estudando para melhorar!'}</p>
      </div>
    `;
    resultEl.style.display = 'none';
    if (nextBtn) nextBtn.textContent = 'Refazer Quiz';
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      if (currentQuestion >= questions.length) {
        currentQuestion = 0;
        score = 0;
        nextBtn.textContent = 'Próxima';
      } else {
        currentQuestion++;
      }
      loadQuestion();
    });
  }

  loadQuestion();
}

// ========================================
// SEARCH FUNCTIONALITY
// ========================================
function initSearch() {
  const searchInput = document.querySelector('.search-bar input');
  const sourceCards = document.querySelectorAll('.source-card');
  
  if (!searchInput || !sourceCards.length) return;

  searchInput.addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase();
    
    sourceCards.forEach(card => {
      const title = card.querySelector('.source-card-title')?.textContent.toLowerCase() || '';
      const desc = card.querySelector('.source-card-desc')?.textContent.toLowerCase() || '';
      const data = card.querySelector('.source-card-data')?.textContent.toLowerCase() || '';
      
      if (title.includes(searchTerm) || desc.includes(searchTerm) || data.includes(searchTerm)) {
        card.style.display = 'block';
        card.classList.add('visible');
      } else {
        card.style.display = 'none';
      }
    });
  });
}

// ========================================
// SOURCE FILTER
// ========================================
function initSourceFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const sourceCards = document.querySelectorAll('.source-card');
  
  if (!filterBtns.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');
      
      // Update active button
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      // Filter cards
      sourceCards.forEach(card => {
        const category = card.getAttribute('data-category');
        
        if (filter === 'todos' || category === filter) {
          card.style.display = 'block';
          setTimeout(() => card.classList.add('visible'), 10);
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

// ========================================
// TIMELINE EXPAND
// ========================================
function initTimelineExpand() {
  const timelineItems = document.querySelectorAll('.timeline-item');
  
  timelineItems.forEach(item => {
    const content = item.querySelector('.timeline-content');
    const details = item.querySelector('.timeline-details');
    
    if (!content || !details) return;
    
    // Initially hide details
    details.style.maxHeight = '0';
    details.style.overflow = 'hidden';
    details.style.transition = 'max-height 0.3s ease';
    
    content.style.cursor = 'pointer';
    
    content.addEventListener('click', () => {
      const isOpen = details.style.maxHeight !== '0px' && details.style.maxHeight !== '';
      
      if (isOpen) {
        details.style.maxHeight = '0';
      } else {
        details.style.maxHeight = details.scrollHeight + 'px';
      }
    });
  });
}

// ========================================
// SMOOTH SCROLL
// ========================================
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      const targetElement = document.querySelector(targetId);
      
      if (targetElement) {
        const headerHeight = document.querySelector('.header')?.offsetHeight || 0;
        const targetPosition = targetElement.offsetTop - headerHeight - 20;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

// ========================================
// CHART ANIMATIONS
// ========================================
function animateBars() {
  const bars = document.querySelectorAll('.bar-fill');
  
  bars.forEach(bar => {
    const width = bar.getAttribute('data-width');
    if (width) {
      setTimeout(() => {
        bar.style.width = width;
      }, 500);
    }
  });
}

// Initialize bars when visible
const barsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateBars();
      barsObserver.disconnect();
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.bar-chart').forEach(chart => {
  barsObserver.observe(chart);
});

// ========================================
// PRINT CHECKLIST
// ========================================
function printChecklist() {
  window.print();
}

// ========================================
// SHARE FUNCTIONALITY
// ========================================
function shareSection(sectionId, title) {
  const url = window.location.href.split('#')[0] + '#' + sectionId;
  
  if (navigator.share) {
    navigator.share({
      title: title,
      url: url
    });
  } else {
    // Fallback: copy to clipboard
    navigator.clipboard.writeText(url).then(() => {
      alert('Link copiado para a área de transferência!');
    });
  }
}

// ========================================
// KEYBOARD NAVIGATION
// ========================================
document.addEventListener('keydown', (e) => {
  // ESC closes mobile menu
  if (e.key === 'Escape') {
    const navMenu = document.querySelector('.nav-menu');
    const menuBtn = document.querySelector('.mobile-menu-btn');
    
    if (navMenu?.classList.contains('active')) {
      navMenu.classList.remove('active');
      menuBtn?.classList.remove('active');
    }
  }
  
  // Toggle theme with T key
  if (e.key === 't' && !e.ctrlKey && !e.metaKey) {
    const activeElement = document.activeElement;
    if (activeElement.tagName !== 'INPUT' && activeElement.tagName !== 'TEXTAREA') {
      document.querySelector('.theme-toggle')?.click();
    }
  }
});

// ========================================
// LAZY LOADING IMAGES
// ========================================
if ('IntersectionObserver' in window) {
  const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        if (img.dataset.src) {
          img.src = img.dataset.src;
          img.removeAttribute('data-src');
        }
        imageObserver.unobserve(img);
      }
    });
  });

  document.querySelectorAll('img[data-src]').forEach(img => {
    imageObserver.observe(img);
  });
}

// ========================================
// SERVICE WORKER REGISTRATION (PWA Ready)
// ========================================
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    // Service worker can be registered here for PWA support
    // navigator.serviceWorker.register('/sw.js');
  });
}

console.log('🏆 Tribunal do Júri - Site Educacional carregado com sucesso!');