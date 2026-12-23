/*
 * Coffee quiz widget — the same state machine as the live block (blocks/quiz/quiz-module.js):
 * clicking an option advances one step; a question whose options are all min/max pairs
 * renders range sliders with a "Get Your Results" CTA; after the last question the result
 * panel (profile + sign-in form + Restart Quiz) replaces the step. Step 0 is server-rendered
 * in the page; later steps are rendered here.
 *
 * Data: the live block fetches the AEM persisted query
 * /graphql/execute.json/frescopa/QuizByPath;path=<data-quiz-path> at load. The prototype
 * carries a snapshot of that response (questions, option descriptions, DM image URLs —
 * verbatim) — at delivery the block fetches it again (dynamic surface, see parts/quiz.json).
 */
(() => {
  const S7 = 'https://s7d1.scene7.com/is/image/SummitProd/';
  const QUESTIONS = [
    {
      question: 'Where would you choose to enjoy your favourite coffee???',
      options: [
        { description: 'With your toes in the sand....', imageType: 'cover', image: `${S7}AdobeStock_301744771` },
        { description: 'Watching the sunrise.', imageType: 'cover', image: `${S7}AdobeStock_269475201` },
        { description: 'In a rustic villa abroad.', imageType: 'cover', image: `${S7}AdobeStock_229550022` },
        { description: 'Cozied up in a cabin.', imageType: 'cover', image: `${S7}AdobeStock_249790077` },
      ],
    },
    {
      question: 'How many cups of coffee do you make a day?',
      options: [
        { description: 'A single cup in the morning.', imageType: 'icon', image: `${S7}1cup` },
        { description: 'One in the morning & afternoon.', imageType: 'icon', image: `${S7}2cups` },
        { description: 'A few throughout the day.', imageType: 'icon', image: `${S7}3cups` },
        { description: 'I’m addicted. Five or more.', imageType: 'icon', image: `${S7}5cups` },
      ],
    },
    {
      question: 'How do you like to make your coffee?',
      options: [
        { description: 'French Press', imageType: 'icon', image: `${S7}accessories` },
        { description: 'Coffee Pods', imageType: 'icon', image: `${S7}coffeepods` },
        { description: 'Espresso Machine', imageType: 'icon', image: `${S7}machine` },
        { description: 'Drip Machine', imageType: 'icon', image: `${S7}dripmachine` },
        { description: 'Pour Over', imageType: 'icon', image: `${S7}pourover` },
        { description: 'Moka Pot', imageType: 'icon', image: `${S7}mokapot` },
      ],
    },
    {
      question: 'What flavour profile describes your perfect cup',
      options: [
        { minOption: 'Light Roast', maxOption: 'Dark Roast' },
        { minOption: 'Floral', maxOption: 'Fruity' },
        { minOption: 'Herbal', maxOption: 'Nutty' },
        { minOption: 'Carmel', maxOption: 'Chocolatey' },
      ],
    },
  ];

  const block = document.querySelector('.quiz');
  if (!block) return;

  const el = (tag, attrs = {}, ...children) => {
    const node = document.createElement(tag);
    Object.entries(attrs).forEach(([k, v]) => {
      if (k === 'class') node.className = v;
      else if (k.startsWith('on')) node.addEventListener(k.slice(2), v);
      else node.setAttribute(k, v);
    });
    children.flat().forEach((c) => { if (c != null) node.append(c); });
    return node;
  };

  const isSlider = (q) => q.options.every((o) => o.minOption && o.maxOption && !o.description && !o.image);
  let step = 0;
  let answers = [];

  function render() {
    const total = QUESTIONS.length;
    let view;
    if (step === total) {
      const title = answers[0] && answers[0].idx === 0 ? 'Sandy Sipper' : 'Coffee Explorer';
      view = el('div', { class: 'quiz__results' },
        el('h2', { class: 'quiz__profile-heading' }, 'Your coffee profile:'),
        el('div', { class: 'quiz__result' },
          el('h1', {}, title),
          el('div', { class: 'quiz__profile-subtitle' }, 'What does it mean?'),
          el('h2', {}, 'Sign in or create an account'),
          el('p', {}, 'to get your full MyBarista coffee quiz results and add recommendations to your profile!'),
          el('div', { class: 'quiz__login' },
            el('form', { onsubmit: (e) => e.preventDefault() },
              el('label', { for: 'quiz-email' }, 'Email'),
              el('input', { type: 'email', id: 'quiz-email', required: '', autocomplete: 'email' }),
              el('label', { for: 'quiz-password' }, 'Password'),
              el('input', { type: 'password', id: 'quiz-password', required: '', autocomplete: 'current-password' }),
              el('button', { type: 'submit', class: 'btn' }, 'Sign in'),
              el('a', { href: '#', class: 'quiz__forgot' }, 'Forgot Password?')),
            el('div', { class: 'quiz__bottom-text' }, 'Don\'t have a Fréscopa account yet? ',
              el('a', { href: '#', class: 'quiz__create' }, 'Create one today')),
            el('button', { type: 'button', class: 'btn btn--secondary', onclick: () => { step = 0; answers = []; render(); } }, 'Restart Quiz'))));
    } else {
      const q = QUESTIONS[step];
      const progress = el('div', { class: 'quiz__progress' }, `Question ${step + 1} of ${total}`);
      if (isSlider(q)) {
        const next = () => { step += 1; render(); };
        view = el('div', { class: `quiz__step step-${step}` },
          el('h2', {}, q.question),
          el('form', { class: 'quiz__options quiz__options--sliders', onsubmit: (e) => { e.preventDefault(); next(); } },
            q.options.map((o) => el('div', { class: 'quiz__slider-row' },
              el('div', { class: 'quiz__slider-labels' },
                el('span', { class: 'quiz__slider-label' }, o.minOption),
                el('span', { class: 'quiz__slider-label quiz__slider-label--right' }, o.maxOption)),
              el('input', { type: 'range', min: '0', max: '10', value: '5', class: 'quiz__slider' }))),
            el('div', { class: 'cta' },
              el('a', { href: '#', class: 'btn', role: 'button', onclick: (e) => { e.preventDefault(); next(); } }, 'Get Your Results'))),
          progress);
      } else {
        // Regular question: live (Preact) diffs the step in place — the container, the
        // heading, the option buttons (by index), their image wrappers and images are the
        // same elements with new classes and text; only buttons beyond the previous count
        // are new (and only those run the fade-in). Mirror that mechanism.
        const current = block.querySelector(':scope > .quiz__step');
        const currentOptions = current && current.querySelector(':scope > div.quiz__options');
        if (!current || !currentOptions) {
          block.replaceChildren(el('div', {},
            el('h2'), el('div', { class: 'quiz__options' }), el('div', { class: 'quiz__progress' })));
          block.firstElementChild.className = 'quiz__step';
        }
        patchQuestion(block.querySelector(':scope > .quiz__step'), q, total);
        return;
      }
    }
    block.replaceChildren(view);
  }

  function patchQuestion(container, q, total) {
    container.className = `quiz__step step-${step}`;
    container.querySelector(':scope > h2').textContent = q.question;
    const list = container.querySelector(':scope > .quiz__options');
    const buttons = [...list.children];
    q.options.forEach((o, idx) => {
      let btn = buttons[idx];
      if (!btn) {
        btn = el('button', { type: 'button', class: 'quiz__option' }, el('span', { class: 'quiz__desc' }));
        list.append(btn);
      }
      let wrap = btn.querySelector(':scope > .quiz__img');
      if (o.image) {
        if (!wrap) {
          wrap = el('div', {}, el('img'));
          btn.prepend(wrap);
        }
        wrap.className = `quiz__img quiz__img--${o.imageType}`;
        const img = wrap.querySelector('img');
        img.src = `${o.image}?wid=520`;
        img.alt = o.description || '';
      } else if (wrap) wrap.remove();
      btn.querySelector(':scope > .quiz__desc').textContent = o.description || '';
    });
    buttons.slice(q.options.length).forEach((b) => b.remove());
    container.querySelector(':scope > .quiz__progress').textContent = `Question ${step + 1} of ${total}`;
  }

  // One delegated handler: the clicked option's index in the current step.
  block.addEventListener('click', (e) => {
    const btn = e.target.closest('.quiz__option');
    if (!btn || !block.contains(btn)) return;
    answers.push({ idx: [...btn.parentElement.children].indexOf(btn), step });
    step += 1;
    render();
  });
})();
