document.addEventListener('DOMContentLoaded', () => {
  const body = document.body;
  const burger = document.querySelector('.hamburger');
  const nav = document.querySelector('.nav-links');
  const navLinks = document.querySelectorAll('.nav-links a');
  const themeToggle = document.querySelector('.theme-toggle');
  const themeLabel = themeToggle ? themeToggle.querySelector('.theme-label') : null;

  const setTheme = mode => {
    const isDark = mode === 'dark';
    body.classList.toggle('theme-dark', isDark);
    if (themeToggle) {
      themeToggle.setAttribute('aria-pressed', String(isDark));
    }
    if (themeLabel) {
      themeLabel.textContent = isDark ? 'Tryb dzienny' : 'Tryb nocny';
    }
  };

  const getStoredTheme = () => {
    try {
      return window.localStorage.getItem('theme');
    } catch (error) {
      return null;
    }
  };

  const setStoredTheme = mode => {
    try {
      window.localStorage.setItem('theme', mode);
    } catch (error) {
      return;
    }
  };

  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initialTheme = getStoredTheme() || (prefersDark ? 'dark' : 'light');
  setTheme(initialTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const isDark = body.classList.contains('theme-dark');
      const nextTheme = isDark ? 'light' : 'dark';
      setTheme(nextTheme);
      setStoredTheme(nextTheme);
    });
  }

  if (burger && nav) {
    burger.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('nav-active');
      burger.classList.toggle('toggle', isOpen);
      burger.setAttribute('aria-expanded', String(isOpen));
    });
  }

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (nav) {
        nav.classList.remove('nav-active');
      }
      if (burger) {
        burger.classList.remove('toggle');
        burger.setAttribute('aria-expanded', 'false');
      }
    });
  });

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', event => {
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') {
        event.preventDefault();
        return;
      }

      const targetElement = document.querySelector(targetId);

      if (!targetElement) {
        return;
      }

      event.preventDefault();
      const headerOffset = 80;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    });
  });

  const countdown = document.getElementById('countdown');
  if (countdown) {
    const units = {
      days: countdown.querySelector('[data-unit="days"]'),
      hours: countdown.querySelector('[data-unit="hours"]'),
      minutes: countdown.querySelector('[data-unit="minutes"]'),
      seconds: countdown.querySelector('[data-unit="seconds"]')
    };
    const note = document.getElementById('countdown-note');
    const target = (() => {
      const now = new Date();
      const year = now.getFullYear();
      let deadline = new Date(year, 1, 2, 14, 0, 0);
      if (now > deadline) {
        deadline = new Date(year + 1, 1, 2, 14, 0, 0);
      }
      return deadline;
    })();

    let timerId;
    const updateCountdown = () => {
      const now = new Date();
      const diff = target - now;

      if (diff <= 0) {
        if (units.days) units.days.textContent = '00';
        if (units.hours) units.hours.textContent = '00';
        if (units.minutes) units.minutes.textContent = '00';
        if (units.seconds) units.seconds.textContent = '00';
        countdown.classList.add('is-ended');
        if (note) {
          note.innerHTML = 'Rekrutacja zako&#324;czona.';
        }
        if (timerId) {
          clearInterval(timerId);
        }
        return;
      }

      const totalSeconds = Math.floor(diff / 1000);
      const days = Math.floor(totalSeconds / 86400);
      const hours = Math.floor((totalSeconds % 86400) / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60);
      const seconds = totalSeconds % 60;

      if (units.days) units.days.textContent = String(days).padStart(2, '0');
      if (units.hours) units.hours.textContent = String(hours).padStart(2, '0');
      if (units.minutes) units.minutes.textContent = String(minutes).padStart(2, '0');
      if (units.seconds) units.seconds.textContent = String(seconds).padStart(2, '0');
    };

    updateCountdown();
    timerId = setInterval(updateCountdown, 1000);
  }

  const revealItems = document.querySelectorAll('.reveal');
  if (revealItems.length) {
    const observer = new IntersectionObserver((entries, observerInstance) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observerInstance.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });

    revealItems.forEach(item => observer.observe(item));
  }
});
