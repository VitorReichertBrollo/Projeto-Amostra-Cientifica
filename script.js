// ============================================================
// NAV MOBILE
// ============================================================
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ============================================================
// LINHA DO TEMPO
// ============================================================
const timelineData = [
  { year: '1973', who: 'sabotage', title: 'Nascimento de Mauro Mateus dos Santos', body: 'Nasce em 3 de abril, na Favela do Canão, bairro do Brooklin, zona sul de São Paulo.' },
  { year: '1979', who: 'negrali', title: 'Nascimento de Liliane de Carvalho', body: 'Nasce em 17 de setembro, na Vila Brasilândia, zona norte de São Paulo, filha de pais evangélicos.' },
  { year: '1988', who: 'sabotage', title: 'Primeiros concursos de rap', body: 'Entre 1988 e 1989, Mauro começa a se apresentar em concursos de rap e conhece Mano Brown e Ice Blue, dos Racionais MC\'s.' },
  { year: '1996', who: 'negrali', title: 'Entrada no RZO', body: 'Aos 16 anos, Liliane se torna integrante oficial do grupo de rap RZO, ao lado de Helião, Sandrão e DJ Cia.' },
  { year: '2000', who: 'negrali', title: 'Parceria com Charlie Brown Jr.', body: 'Participa como vocalista e compositora de "Não é Sério", ganhando projeção nacional.' },
  { year: '2000', who: 'sabotage', title: 'Gravação de Rap É Compromisso!', body: 'Sabotage grava seu primeiro e único álbum solo, com participações de Negra Li em duas faixas.' },
  { year: '2002', who: 'sabotage', title: 'O Invasor', body: 'Atua como ele mesmo no filme de Beto Brant e assina cinco faixas da trilha sonora.' },
  { year: '2003', who: 'sabotage', title: 'Carandiru e o assassinato', body: 'Interpreta Fuinha no filme de Hector Babenco. Em 24 de janeiro, é assassinado a tiros em São Paulo, aos 29 anos.' },
  { year: '2005', who: 'negrali', title: 'Guerreiro, Guerreira', body: 'Lança o álbum em parceria com Helião, tornando-se, segundo a crítica, a primeira rapper brasileira contratada por uma grande gravadora.' },
  { year: '2006', who: 'negrali', title: 'Negra Livre e o filme Antônia', body: 'Lança o álbum solo de estreia e estrela o filme de Tata Amaral, papel que repetiria na série da TV Globo em 2007.' },
  { year: '2012', who: 'negrali', title: 'Tudo de Novo', body: 'Segundo álbum solo, com repertório voltado à soul music, lançado pela Universal Music.' },
  { year: '2016', who: 'sabotage', title: 'Álbum póstumo Sabotage', body: 'Treze anos após sua morte, é lançado um disco com composições inéditas gravadas na semana do assassinato, com participação de Negra Li.' },
  { year: '2018', who: 'negrali', title: 'Raízes', body: 'Quarto disco de estúdio da carreira solo de Negra Li.' },
];

const track = document.getElementById('timelineTrack');
timelineData.forEach((item, i) => {
  const el = document.createElement('div');
  el.className = 'tl-item reveal';
  el.dataset.who = item.who;
  el.innerHTML = `
    <button class="tl-item__head" aria-expanded="false">
      <span class="tl-item__year">${item.year}</span>
      <span class="tl-item__title">${item.title}</span>
      <span class="tl-item__chevron">+</span>
    </button>
    <div class="tl-item__body"><p>${item.body}</p></div>
  `;
  track.appendChild(el);

  const head = el.querySelector('.tl-item__head');
  head.addEventListener('click', () => {
    const isOpen = el.classList.contains('open');
    el.classList.toggle('open', !isOpen);
    head.setAttribute('aria-expanded', String(!isOpen));
  });
});

// ============================================================
// REVEAL ON SCROLL
// ============================================================
document.querySelectorAll('.fact, .record, .connection__card, .legacy__item').forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// ============================================================
// QUIZ
// ============================================================
const quizData = [
  {
    q: 'Em qual bairro de São Paulo Sabotage nasceu e cresceu?',
    options: ['Vila Brasilândia', 'Brooklin (Favela do Canão)', 'Pirituba', 'Heliópolis'],
    correct: 1,
    explain: 'Sabotage nasceu e cresceu na Favela do Canão, no bairro do Brooklin, zona sul de São Paulo.'
  },
  {
    q: 'Qual é o único álbum solo que Sabotage lançou em vida?',
    options: ['Sabotage 50', 'No Brooklin', 'Rap É Compromisso!', 'Um Bom Lugar'],
    correct: 2,
    explain: '"Rap É Compromisso!" foi gravado por volta de 2000 e é seu único álbum solo lançado enquanto ele estava vivo.'
  },
  {
    q: 'Em que grupo de rap Negra Li começou sua carreira profissional?',
    options: ['Racionais MC\'s', 'RZO', 'Facção Central', 'Detentos do Rap'],
    correct: 1,
    explain: 'Negra Li entrou para o RZO (Rapaziada da Zona Oeste) aos 16 anos.'
  },
  {
    q: 'Em quais faixas do álbum de Sabotage Negra Li participa?',
    options: [
      'Apenas na faixa-título',
      '"Rap É Compromisso!" e "No Brooklin"',
      '"Cocaína" e "País da Fome"',
      'Ela não participa do álbum'
    ],
    correct: 1,
    explain: 'Negra Li canta na faixa-título "Rap É Compromisso!" e em "No Brooklin".'
  },
  {
    q: 'Qual filme marcou a estreia de Negra Li como atriz, em 2006?',
    options: ['Carandiru', 'O Invasor', 'Antônia', '400 Contra 1'],
    correct: 2,
    explain: '"Antônia", de Tata Amaral, foi seu primeiro papel de destaque no cinema, mais tarde adaptado para série na TV Globo.'
  },
  {
    q: 'Em que ano Sabotage foi assassinado?',
    options: ['2000', '2001', '2003', '2007'],
    correct: 2,
    explain: 'Sabotage foi morto a tiros em São Paulo no dia 24 de janeiro de 2003, aos 29 anos.'
  },
];

let quizIndex = 0;
let quizScore = 0;
let answered = false;

const quizQuestionEl = document.getElementById('quizQuestion');
const quizOptionsEl = document.getElementById('quizOptions');
const quizFeedbackEl = document.getElementById('quizFeedback');
const quizNextBtn = document.getElementById('quizNext');
const quizRestartBtn = document.getElementById('quizRestart');
const quizProgressText = document.getElementById('quizProgressText');
const quizBarFill = document.getElementById('quizBarFill');

function renderQuiz() {
  const item = quizData[quizIndex];
  answered = false;
  quizQuestionEl.textContent = item.q;
  quizFeedbackEl.textContent = '';
  quizNextBtn.disabled = true;
  quizNextBtn.textContent = quizIndex === quizData.length - 1 ? 'Ver resultado →' : 'Próxima →';
  quizProgressText.textContent = `Pergunta ${quizIndex + 1} de ${quizData.length}`;
  quizBarFill.style.width = `${((quizIndex) / quizData.length) * 100}%`;

  quizOptionsEl.innerHTML = '';
  item.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'quiz__option';
    btn.textContent = opt;
    btn.addEventListener('click', () => selectAnswer(i, btn));
    quizOptionsEl.appendChild(btn);
  });
}

function selectAnswer(i, btn) {
  if (answered) return;
  answered = true;
  const item = quizData[quizIndex];
  const buttons = quizOptionsEl.querySelectorAll('.quiz__option');
  buttons.forEach(b => b.disabled = true);

  if (i === item.correct) {
    btn.classList.add('correct');
    quizScore++;
    quizFeedbackEl.textContent = `Certo! ${item.explain}`;
  } else {
    btn.classList.add('wrong');
    buttons[item.correct].classList.add('correct');
    quizFeedbackEl.textContent = `Quase! ${item.explain}`;
  }
  quizNextBtn.disabled = false;
}

quizNextBtn.addEventListener('click', () => {
  quizIndex++;
  if (quizIndex >= quizData.length) {
    showQuizResult();
  } else {
    renderQuiz();
  }
});

function showQuizResult() {
  quizBarFill.style.width = '100%';
  quizProgressText.textContent = 'Resultado final';
  quizQuestionEl.textContent = `Você acertou ${quizScore} de ${quizData.length} perguntas.`;
  quizOptionsEl.innerHTML = '';
  const msg = quizScore === quizData.length
    ? 'Conhecimento de raiz — você manja mesmo da história dos dois.'
    : quizScore >= quizData.length / 2
    ? 'Boa base! Vale revisar as seções acima para fechar os detalhes.'
    : 'Dá uma passada pelas seções de Sabotage e Negra Li lá em cima e tente de novo.';
  quizFeedbackEl.textContent = msg;
  quizNextBtn.hidden = true;
  quizRestartBtn.hidden = false;
}

quizRestartBtn.addEventListener('click', () => {
  quizIndex = 0;
  quizScore = 0;
  quizNextBtn.hidden = false;
  quizRestartBtn.hidden = true;
  renderQuiz();
});

renderQuiz();

// ============================================================
// NAV BACKGROUND ON SCROLL
// ============================================================
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.style.background = window.scrollY > 40
    ? 'rgba(22,19,15,0.92)'
    : 'linear-gradient(180deg, rgba(22,19,15,0.92), rgba(22,19,15,0))';
}, { passive: true });
