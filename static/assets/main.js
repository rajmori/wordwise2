/* Word

Wise - Main JavaScript */
/* Vanilla JS - No frameworks */

(function() {
  'use strict';

  // ============================================
  // THEME TOGGLE
  // ============================================
  const ThemeManager = {
    init() {
      // Load saved theme or use system preference
      const savedTheme = localStorage.getItem('theme');
      const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      const theme = savedTheme || (systemPrefersDark ? 'dark' : 'light');
      
      this.setTheme(theme);
      this.attachListeners();
    },

    setTheme(theme) {
      document.documentElement.setAttribute('data-theme', theme);
      localStorage.setItem('theme', theme);
      this.updateToggleIcons(theme);
    },

    toggleTheme() {
      const currentTheme = document.documentElement.getAttribute('data-theme');
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      this.setTheme(newTheme);
    },

    updateToggleIcons(theme) {
      // Update all theme toggle buttons (desktop and mobile)
      const toggleBtns = document.querySelectorAll('[data-theme-toggle]');
      toggleBtns.forEach(toggleBtn => {
        const icon = toggleBtn.querySelector('svg use');
        if (icon) {
          icon.setAttribute('href', theme === 'dark' ? '#icon-sun' : '#icon-moon');
        }
      });
    },

    attachListeners() {
      // Attach listeners to all theme toggle buttons
      const toggleBtns = document.querySelectorAll('[data-theme-toggle]');
      toggleBtns.forEach(toggleBtn => {
        toggleBtn.addEventListener('click', () => this.toggleTheme());
      });
    }
  };

  // ============================================
  // HEADER SCROLL BEHAVIOR
  // ============================================
  const HeaderManager = {
    init() {
      this.header = document.querySelector('header');
      if (!this.header) return;

      window.addEventListener('scroll', () => this.handleScroll());
      this.handleScroll(); // Initial check
    },

    handleScroll() {
      if (window.scrollY > 20) {
        this.header.classList.add('scrolled');
      } else {
        this.header.classList.remove('scrolled');
      }
    }
  };

  // ============================================
  // MOBILE MENU
  // ============================================
  const MobileMenuManager = {
    init() {
      this.menuBtn = document.querySelector('[data-mobile-menu-toggle]');
      this.menu = document.querySelector('[data-mobile-menu]');
      this.menuIcon = document.querySelector('[data-menu-icon]');
      
      if (!this.menuBtn || !this.menu) return;

      this.menuBtn.addEventListener('click', () => this.toggle());
      
      // Close menu when clicking nav links
      const menuLinks = this.menu.querySelectorAll('a, button');
      menuLinks.forEach(link => {
        link.addEventListener('click', () => this.close());
      });
    },

    toggle() {
      const isOpen = this.menu.classList.contains('active');
      if (isOpen) {
        this.close();
      } else {
        this.open();
      }
    },

    open() {
      this.menu.classList.add('active');
      this.menuBtn.setAttribute('aria-expanded', 'true');
      if (this.menuIcon) {
        this.menuIcon.setAttribute('href', '#icon-x');
      }
    },

    close() {
      this.menu.classList.remove('active');
      this.menuBtn.setAttribute('aria-expanded', 'false');
      if (this.menuIcon) {
        this.menuIcon.setAttribute('href', '#icon-menu');
      }
    }
  };

  // ============================================
  // SMOOTH SCROLL TO SECTIONS
  // ============================================
  const ScrollManager = {
    init() {
      document.querySelectorAll('[data-scroll-to]').forEach(element => {
        element.addEventListener('click', (e) => {
          e.preventDefault();
          const targetId = element.getAttribute('data-scroll-to');
          this.scrollToSection(targetId);
        });
      });
    },

    scrollToSection(id) {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  // ============================================
  // QUOTE CAROUSEL
  // ============================================
  const QuoteCarousel = {
    currentIndex: 0,
    isPaused: false,
    interval: null,
    
    quotes: [
      {
        text: "The limits of my language mean the limits of my world.",
        author: "Ludwig Wittgenstein",
        role: "Philosopher"
      },
      {
        text: "Well done is better than well said.",
        author: "Benjamin Franklin",
        role: "Founding Father"
      },
      {
        text: "Language is the road map of a culture.",
        author: "Rita Mae Brown",
        role: "Writer"
      },
      {
        text: "It is through language that we understand.",
        author: "Nelson Mandela",
        role: "Leader"
      },
      {
        text: "Language shapes the way we think, and determines what we can think about.",
        author: "Benjamin Lee Whorf",
        role: "Linguist"
      }
    ],

    init() {
      this.quoteText = document.querySelector('[data-quote-text]');
      this.quoteAuthor = document.querySelector('[data-quote-author]');
      this.quoteRole = document.querySelector('[data-quote-role]');
      this.dotsContainer = document.querySelector('[data-quote-dots]');
      this.prevBtn = document.querySelector('[data-quote-prev]');
      this.nextBtn = document.querySelector('[data-quote-next]');
      this.carouselContainer = document.querySelector('[data-quote-carousel]');

      if (!this.quoteText) return;

      this.renderDots();
      this.showQuote(0);
      this.startAutoPlay();
      this.attachListeners();
    },

    renderDots() {
      if (!this.dotsContainer) return;
      
      this.dotsContainer.innerHTML = '';
      this.quotes.forEach((_, index) => {
        const dot = document.createElement('button');
        dot.className = 'w-2 h-2 rounded-full transition-all';
        dot.setAttribute('data-quote-dot', index);
        dot.setAttribute('aria-label', `Go to quote ${index + 1}`);
        dot.addEventListener('click', () => this.goToSlide(index));
        this.dotsContainer.appendChild(dot);
      });
    },

    showQuote(index) {
      this.currentIndex = index;
      const quote = this.quotes[index];
      
      if (this.quoteText) this.quoteText.textContent = quote.text;
      if (this.quoteAuthor) this.quoteAuthor.textContent = quote.author;
      if (this.quoteRole) this.quoteRole.textContent = quote.role;
      
      // Update dots
      const dots = document.querySelectorAll('[data-quote-dot]');
      dots.forEach((dot, i) => {
        if (i === index) {
          dot.classList.add('bg-primary', 'w-8');
          dot.classList.remove('bg-muted');
        } else {
          dot.classList.remove('bg-primary', 'w-8');
          dot.classList.add('bg-muted');
        }
      });
    },

    goToSlide(index) {
      this.showQuote(index);
    },

    next() {
      const nextIndex = (this.currentIndex + 1) % this.quotes.length;
      this.showQuote(nextIndex);
    },

    previous() {
      const prevIndex = (this.currentIndex - 1 + this.quotes.length) % this.quotes.length;
      this.showQuote(prevIndex);
    },

    startAutoPlay() {
      this.interval = setInterval(() => {
        if (!this.isPaused) {
          this.next();
        }
      }, 6000);
    },

    attachListeners() {
      if (this.prevBtn) {
        this.prevBtn.addEventListener('click', () => this.previous());
      }
      if (this.nextBtn) {
        this.nextBtn.addEventListener('click', () => this.next());
      }
      if (this.carouselContainer) {
        this.carouselContainer.addEventListener('mouseenter', () => {
          this.isPaused = true;
        });
        this.carouselContainer.addEventListener('mouseleave', () => {
          this.isPaused = false;
        });
      }
    }
  };

  // ============================================
  // VERB CONJUGATOR
  // ============================================
  const VerbConjugator = {
    irregularVerbs: {
      be: { present: "am/is/are", past: "was/were", pastParticiple: "been" },
      have: { present: "have/has", past: "had", pastParticiple: "had" },
      do: { present: "do/does", past: "did", pastParticiple: "done" },
      go: { present: "go/goes", past: "went", pastParticiple: "gone" },
      see: { present: "see/sees", past: "saw", pastParticiple: "seen" },
      take: { present: "take/takes", past: "took", pastParticiple: "taken" },
      get: { present: "get/gets", past: "got", pastParticiple: "gotten" },
      make: { present: "make/makes", past: "made", pastParticiple: "made" },
      know: { present: "know/knows", past: "knew", pastParticiple: "known" },
      think: { present: "think/thinks", past: "thought", pastParticiple: "thought" },
      come: { present: "come/comes", past: "came", pastParticiple: "come" },
      give: { present: "give/gives", past: "gave", pastParticiple: "given" },
      run: { present: "run/runs", past: "ran", pastParticiple: "run" },
      write: { present: "write/writes", past: "wrote", pastParticiple: "written" },
      speak: { present: "speak/speaks", past: "spoke", pastParticiple: "spoken" },
      break: { present: "break/breaks", past: "broke", pastParticiple: "broken" },
      eat: { present: "eat/eats", past: "ate", pastParticiple: "eaten" },
      fall: { present: "fall/falls", past: "fell", pastParticiple: "fallen" },
      find: { present: "find/finds", past: "found", pastParticiple: "found" },
      feel: { present: "feel/feels", past: "felt", pastParticiple: "felt" },
      begin: { present: "begin/begins", past: "began", pastParticiple: "begun" },
      bring: { present: "bring/brings", past: "brought", pastParticiple: "brought" },
      buy: { present: "buy/buys", past: "bought", pastParticiple: "bought" },
      choose: { present: "choose/chooses", past: "chose", pastParticiple: "chosen" },
      drink: { present: "drink/drinks", past: "drank", pastParticiple: "drunk" },
      drive: { present: "drive/drives", past: "drove", pastParticiple: "driven" },
      forget: { present: "forget/forgets", past: "forgot", pastParticiple: "forgotten" },
      grow: { present: "grow/grows", past: "grew", pastParticiple: "grown" },
      hear: { present: "hear/hears", past: "heard", pastParticiple: "heard" },
      keep: { present: "keep/keeps", past: "kept", pastParticiple: "kept" },
      leave: { present: "leave/leaves", past: "left", pastParticiple: "left" },
      lose: { present: "lose/loses", past: "lost", pastParticiple: "lost" },
      meet: { present: "meet/meets", past: "met", pastParticiple: "met" },
      pay: { present: "pay/pays", past: "paid", pastParticiple: "paid" },
      read: { present: "read/reads", past: "read", pastParticiple: "read" },
      ride: { present: "ride/rides", past: "rode", pastParticiple: "ridden" },
      ring: { present: "ring/rings", past: "rang", pastParticiple: "rung" },
      rise: { present: "rise/rises", past: "rose", pastParticiple: "risen" },
      say: { present: "say/says", past: "said", pastParticiple: "said" },
      sell: { present: "sell/sells", past: "sold", pastParticiple: "sold" },
      send: { present: "send/sends", past: "sent", pastParticiple: "sent" },
      sing: { present: "sing/sings", past: "sang", pastParticiple: "sung" },
      sit: { present: "sit/sits", past: "sat", pastParticiple: "sat" },
      sleep: { present: "sleep/sleeps", past: "slept", pastParticiple: "slept" },
      stand: { present: "stand/stands", past: "stood", pastParticiple: "stood" },
      steal: { present: "steal/steals", past: "stole", pastParticiple: "stolen" },
      swim: { present: "swim/swims", past: "swam", pastParticiple: "swum" },
      teach: { present: "teach/teaches", past: "taught", pastParticiple: "taught" },
      tell: { present: "tell/tells", past: "told", pastParticiple: "told" },
      throw: { present: "throw/throws", past: "threw", pastParticiple: "thrown" },
      understand: { present: "understand/understands", past: "understood", pastParticiple: "understood" },
      wear: { present: "wear/wears", past: "wore", pastParticiple: "worn" },
      win: { present: "win/wins", past: "won", pastParticiple: "won" }
    },

    init() {
      this.input = document.querySelector('[data-verb-input]');
      this.button = document.querySelector('[data-verb-conjugate]');
      this.resultContainer = document.querySelector('[data-verb-result]');
      this.presentEl = document.querySelector('[data-verb-present]');
      this.pastEl = document.querySelector('[data-verb-past]');
      this.participleEl = document.querySelector('[data-verb-participle]');

      if (!this.input || !this.button) return;

      this.button.addEventListener('click', () => this.conjugate());
      this.input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') this.conjugate();
      });
    },

    conjugate() {
      const verb = this.input.value.trim().toLowerCase();
      if (!verb) return;

      const result = this.getConjugation(verb);
      this.displayResult(result);
    },

    getConjugation(verb) {
      // Check if irregular
      if (this.irregularVerbs[verb]) {
        return this.irregularVerbs[verb];
      }

      // Regular verb conjugation
      const base = verb;
      let present = `${base}/${base}s`;
      let past = base;
      let pastParticiple = base;

      if (base.endsWith('e')) {
        past = `${base}d`;
        pastParticiple = `${base}d`;
      } else if (base.match(/[^aeiou][aeiou][^aeiou]$/)) {
        const doubled = base + base[base.length - 1];
        past = `${doubled}ed`;
        pastParticiple = `${doubled}ed`;
      } else if (base.endsWith('y') && !base.match(/[aeiou]y$/)) {
        past = `${base.slice(0, -1)}ied`;
        pastParticiple = `${base.slice(0, -1)}ied`;
      } else {
        past = `${base}ed`;
        pastParticiple = `${base}ed`;
      }

      return { present, past, pastParticiple };
    },

    displayResult(result) {
      if (this.presentEl) this.presentEl.textContent = result.present;
      if (this.pastEl) this.pastEl.textContent = result.past;
      if (this.participleEl) this.participleEl.textContent = result.pastParticiple;
      
      if (this.resultContainer) {
        this.resultContainer.classList.remove('hidden');
        this.resultContainer.classList.add('fade-in');
      }
    }
  };

  // ============================================
  // BLOG SEARCH & FILTER
  // ============================================
  const BlogManager = {
    posts: [
      {
        id: 1,
        title: "10 Essential Verbs for IELTS Success",
        excerpt: "Master these high-impact verbs to boost your IELTS speaking and writing scores.",
        category: "IELTS Preparation",
        date: "2024-01-15",
        slug: "post-1"
      },
      {
        id: 2,
        title: "Mastering Phrasal Verbs: A Practical Guide",
        excerpt: "Unlock the secrets of phrasal verbs with our comprehensive, example-rich guide.",
        category: "Grammar Guides",
        date: "2024-01-10",
        slug: "post-2"
      }
    ],

    init() {
      this.searchInput = document.querySelector('[data-blog-search]');
      this.postsContainer = document.querySelector('[data-blog-posts]');

      if (!this.searchInput || !this.postsContainer) return;

      this.searchInput.addEventListener('input', (e) => this.filterPosts(e.target.value));
      this.renderPosts(this.posts);
    },

    filterPosts(query) {
      const filtered = this.posts.filter(post => {
        const searchText = query.toLowerCase();
        return (
          post.title.toLowerCase().includes(searchText) ||
          post.excerpt.toLowerCase().includes(searchText) ||
          post.category.toLowerCase().includes(searchText)
        );
      });
      this.renderPosts(filtered);
    },

    renderPosts(posts) {
      if (posts.length === 0) {
        this.postsContainer.innerHTML = '<p class="text-center text-muted">No posts found matching your search.</p>';
        return;
      }

      this.postsContainer.innerHTML = posts.map(post => `
        <a href="posts/${post.slug}.html" class="blog-card" data-testid="blog-card-${post.id}">
          <div class="blog-card-content">
            <div class="badge badge-secondary mb-2">${post.category}</div>
            <h3>${post.title}</h3>
            <p>${post.excerpt}</p>
            <div class="blog-meta">
              <span>${new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
              <span>•</span>
              <span>5 min read</span>
            </div>
          </div>
        </a>
      `).join('');
    }
  };

  // ============================================
  // BLOG POST TABLE OF CONTENTS
  // ============================================
  const TOCManager = {
    init() {
      this.tocContainer = document.querySelector('[data-toc]');
      if (!this.tocContainer) return;

      const headings = document.querySelectorAll('.blog-content h2');
      if (headings.length === 0) {
        this.tocContainer.style.display = 'none';
        return;
      }

      this.generateTOC(headings);
      this.setupScrollSpy(headings);
    },

    generateTOC(headings) {
      const tocList = this.tocContainer.querySelector('ul');
      if (!tocList) return;

      headings.forEach((heading, index) => {
        const id = `section-${index + 1}`;
        heading.id = id;

        const li = document.createElement('li');
        const a = document.createElement('a');
        a.href = `#${id}`;
        a.textContent = heading.textContent;
        a.addEventListener('click', (e) => {
          e.preventDefault();
          heading.scrollIntoView({ behavior: 'smooth' });
        });

        li.appendChild(a);
        tocList.appendChild(li);
      });
    },

    setupScrollSpy(headings) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          const id = entry.target.id;
          const link = this.tocContainer.querySelector(`a[href="#${id}"]`);
          
          if (entry.isIntersecting) {
            // Remove active class from all links
            this.tocContainer.querySelectorAll('a').forEach(a => a.classList.remove('active'));
            // Add active class to current link
            if (link) link.classList.add('active');
          }
        });
      }, { rootMargin: '-100px 0px -66%' });

      headings.forEach(heading => observer.observe(heading));
    }
  };

  // ============================================
  // CONTACT FORM VALIDATION
  // ============================================
  const ContactForm = {
    init() {
      this.form = document.querySelector('[data-contact-form]');
      if (!this.form) return;

      this.formStartTime = Date.now();
      this.honeypot = this.form.querySelector('[data-honeypot]');
      
      this.form.addEventListener('submit', (e) => this.handleSubmit(e));
    },

    handleSubmit(e) {
      e.preventDefault();

      // Spam protection
      if (!this.validateSpamProtection()) {
        this.showError('Please wait a moment before submitting.');
        return;
      }

      // Validate form
      if (!this.validateForm()) {
        return;
      }

      // Get form data
      const formData = new FormData(this.form);
      const data = Object.fromEntries(formData);

      console.log('Form submitted:', data);

      // Show success message
      this.showSuccess();
    },

    validateSpamProtection() {
      // Honeypot check
      if (this.honeypot && this.honeypot.value) {
        return false;
      }

      // Time check (must wait at least 3 seconds)
      const timeElapsed = Date.now() - this.formStartTime;
      if (timeElapsed < 3000) {
        return false;
      }

      return true;
    },

    validateForm() {
      let isValid = true;

      // Clear previous errors
      this.form.querySelectorAll('.form-error').forEach(el => el.textContent = '');
      this.form.querySelectorAll('.error').forEach(el => el.classList.remove('error'));

      // Name validation
      const name = this.form.querySelector('[name="name"]');
      if (!name.value.trim()) {
        this.showFieldError(name, 'Please enter your name.');
        isValid = false;
      }

      // Email validation
      const email = this.form.querySelector('[name="email"]');
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!email.value.trim()) {
        this.showFieldError(email, 'Please enter your email.');
        isValid = false;
      } else if (!emailPattern.test(email.value)) {
        this.showFieldError(email, 'Please enter a valid email address.');
        isValid = false;
      }

      // Subject validation
      const subject = this.form.querySelector('[name="subject"]');
      if (!subject.value) {
        this.showFieldError(subject, 'Please select a subject.');
        isValid = false;
      }

      // Message validation
      const message = this.form.querySelector('[name="message"]');
      if (!message.value.trim()) {
        this.showFieldError(message, 'Please enter a message.');
        isValid = false;
      } else if (message.value.trim().length < 10) {
        this.showFieldError(message, 'Message must be at least 10 characters.');
        isValid = false;
      }

      return isValid;
    },

    showFieldError(field, message) {
      field.classList.add('error');
      const errorEl = field.parentElement.querySelector('.form-error');
      if (errorEl) {
        errorEl.textContent = message;
      }
    },

    showError(message) {
      alert(message); // In production, use a better notification system
    },

    showSuccess() {
      // Replace form with success message
      this.form.innerHTML = `
        <div class="text-center fade-in" style="padding: 3rem 0;">
          <svg class="w-16 h-16 text-primary mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" style="width: 4rem; height: 4rem; margin: 0 auto 1rem;">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
          </svg>
          <h3 class="text-2xl font-bold mb-2">Message Sent!</h3>
          <p class="text-muted">Thank you for contacting us. We'll get back to you soon.</p>
        </div>
      `;
    }
  };

  // ============================================
  // INITIALIZE ALL MODULES
  // ============================================
  function init() {
    ThemeManager.init();
    HeaderManager.init();
    MobileMenuManager.init();
    ScrollManager.init();
    QuoteCarousel.init();
    VerbConjugator.init();
    BlogManager.init();
    TOCManager.init();
    ContactForm.init();
  }

  // Wait for DOM to be ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
