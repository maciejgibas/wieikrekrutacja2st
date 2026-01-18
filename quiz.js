document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('quizForm');
  const result = document.getElementById('quiz-result');

  if (!form || !result) {
    return;
  }

  const trackData = {
    auto: {
      label: 'Automatyka w Przemys&#347;le 4.0',
      description: 'Specjalizacja dla os&#243;b, kt&#243;re chc&#261; tworzy&#263; inteligentne systemy produkcyjne i automatyzowa&#263; procesy.',
      bullets: [
        'Automatyzacja proces&#243;w i robotyka przemys&#322;owa',
        'Integracja system&#243;w sterowania i danych',
        'Laboratoria przemys&#322;u 4.0 i wdro&#380;enia'
      ]
    },
    ener: {
      label: 'Elektroenergetyka',
      description: 'Dla kandydat&#243;w zainteresowanych zasilaniem, OZE i rozwojem nowoczesnych sieci energetycznych.',
      bullets: [
        'Systemy zasilania, OZE i magazynowanie energii',
        'Projektowanie i optymalizacja sieci',
        'Bezpiecze&#324;stwo i niezawodno&#347;&#263; energetyczna'
      ]
    },
    diag: {
      label: 'Sterowanie, Monitoring i Diagnostyka',
      description: 'Dla os&#243;b, kt&#243;re lubi&#261; analiz&#281; danych, diagnostyk&#281; i utrzymanie niezawodno&#347;ci system&#243;w.',
      bullets: [
        'Monitoring stanu urz&#261;dze&#324; i analiza sygna&#322;&#243;w',
        'Diagnostyka predykcyjna i niezawodno&#347;&#263;',
        'Systemy pomiarowe i czujniki'
      ]
    },
    info: {
      label: 'Infotronika',
      description: '&#346;cie&#380;ka dla os&#243;b &#322;&#261;cz&#261;cych elektronik&#281;, informatyk&#281; i prototypowanie nowoczesnych urz&#261;dze&#324;.',
      bullets: [
        'Mechatronika, elektronika i systemy wbudowane',
        'Prototypowanie urz&#261;dze&#324; i integracja hardware/software',
        'IoT oraz inteligentne systemy'
      ]
    }
  };

  const renderList = items => {
    return `<ul class="quiz-result-list">${items.map(item => `<li>${item}</li>`).join('')}</ul>`;
  };

  form.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(form);
    const questionCount = form.querySelectorAll('.quiz-card').length;
    const answered = new Set(Array.from(data.keys())).size;

    if (answered < questionCount) {
      result.classList.add('is-warning');
      result.innerHTML = `
        <h3>Brakuje odpowiedzi</h3>
        <p>Wybierz odpowied&#378; na wszystkie pytania, aby otrzyma&#263; rekomendacj&#281;.</p>
      `;
      result.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }

    result.classList.remove('is-warning');
    const scores = { auto: 0, ener: 0, diag: 0, info: 0 };

    for (const value of data.values()) {
      if (scores[value] !== undefined) {
        scores[value] += 1;
      }
    }

    const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);
    const topScore = sorted[0][1];
    const topTracks = sorted.filter(([, score]) => score === topScore).map(([key]) => key);

    if (topTracks.length === 1) {
      const track = trackData[topTracks[0]];
      result.innerHTML = `
        <h3>Najlepsze dopasowanie</h3>
        <div class="quiz-tags"><span class="quiz-result-tag">${track.label}</span></div>
        <p>${track.description}</p>
        ${renderList(track.bullets)}
      `;
    } else {
      const tags = topTracks
        .map(key => `<span class="quiz-result-tag">${trackData[key].label}</span>`)
        .join(' ');
      result.innerHTML = `
        <h3>Masz kilka mocnych kierunk&#243;w</h3>
        <p>Twoje odpowiedzi wskazuj&#261; na podobne dopasowanie do kilku specjalizacji:</p>
        <div class="quiz-tags">${tags}</div>
        <p>Sprawd&#378; opisy specjalno&#347;ci i plakaty, aby wybra&#263; najlepsz&#261; &#347;cie&#380;k&#281;.</p>
      `;
    }

    result.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});
