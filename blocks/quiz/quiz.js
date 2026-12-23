/**
 * Coffee quiz — questions come from an AEM content fragment, fetched at load through the
 * AEM publish persisted query `frescopa/QuizByPath` (dynamic-features.md row
 * a-aem-graphql-offers: embed-passthrough, the same endpoint the source calls).
 *
 * Authored structure (as the source authors it): one row, one cell holding a link to the
 * quiz content fragment, e.g. `/content/dam/frescopa/en/quiz/coffee-profile`.
 *
 * State machine (source blocks/quiz/quiz-module.js): clicking an option advances one step;
 * a question whose options are all min/max pairs renders range sliders with a
 * "Get Your Results" CTA; after the last question the result panel (profile by the first
 * answer, a sign-in form that does not submit — the source's handleLogin is a TODO, and
 * "Restart Quiz") replaces the step. Regular questions are patched in place (container,
 * heading, option buttons by index), as the source's Preact diff does, so only buttons
 * beyond the previous count replay the fade-in.
 *
 * @ew-exempt question, option and result texts are content-fragment data (edited in the
 * AEM content fragment editor), not document text; the only authored node is the CF link.
 */

import t from '../../scripts/i18n.js';

const AEM_PUBLISH = 'https://publish-p149891-e1546481.adobeaemcloud.com';
const PERSISTED_QUERY = '/graphql/execute.json/frescopa/QuizByPath';
const LOGIN_SUBTITLE = 'to get your full MyBarista coffee quiz results and add recommendations'
  + ' to your profile!';

function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  Object.entries(attrs).forEach(([k, v]) => {
    if (k === 'class') node.className = v;
    else if (k.startsWith('on')) node.addEventListener(k.slice(2), v);
    else node.setAttribute(k, v);
  });
  children.flat().forEach((c) => {
    if (c != null) node.append(c);
  });
  return node;
}

/* eslint-disable no-underscore-dangle */
const imageUrl = (o) => {
  const src = o.image && o.image._dmS7Url;
  if (!src) return '';
  return `${src}${src.includes('?') ? '&' : '?'}wid=520`;
};
/* eslint-enable no-underscore-dangle */

const isSlider = (q) => q.options
  && q.options.every((o) => o.minOption && o.maxOption && !o.description && !o.image);

async function fetchQuestions(path) {
  const url = `${AEM_PUBLISH}${PERSISTED_QUERY};path=${path};ts=${Math.random() * 1000}`;
  try {
    const resp = await fetch(url, { credentials: 'include' });
    if (!resp.ok) return [];
    const data = await resp.json();
    return data?.data?.quizByPath?.item?.questions || [];
  } catch (e) {
    // eslint-disable-next-line no-console
    console.error('Failed to fetch quiz data', e);
    return [];
  }
}

function readPath(block) {
  const a = block.querySelector('a[href]');
  if (a) {
    const href = a.getAttribute('href');
    try {
      return new URL(href, window.location.href).pathname;
    } catch (e) {
      return href;
    }
  }
  return block.dataset.quizPath || block.textContent.trim();
}

export default async function decorate(block) {
  if (block.dataset.quizReady) return; // re-entrant: already decorated
  block.dataset.quizReady = 'true';
  const path = readPath(block);
  if (!path) return;
  block.dataset.quizPath = path;
  const questions = await fetchQuestions(path);
  block.replaceChildren();
  if (!questions.length) return;

  const total = questions.length;
  let step = 0;
  let answers = [];

  const progressText = () => t('Question {0} of {1}', step + 1, total);

  function patchQuestion(container, q) {
    container.className = `quiz-inner-container step-${step}`;
    container.querySelector(':scope > h2').textContent = q.question;
    const list = container.querySelector(':scope > .quiz-options');
    const buttons = [...list.children];
    q.options.forEach((o, idx) => {
      let btn = buttons[idx];
      if (!btn) {
        btn = el(
          'button',
          { type: 'button', class: 'quiz-option' },
          el('span', { class: 'quiz-option-description' }),
        );
        list.append(btn);
      }
      let wrap = btn.querySelector(':scope > div');
      const src = imageUrl(o);
      if (src) {
        if (!wrap) {
          wrap = el('div', {}, el('img'));
          btn.prepend(wrap);
        }
        wrap.className = `quiz-option-img-wrapper-${o.imageType || 'cover'}`;
        const img = wrap.querySelector('img');
        img.src = src;
        img.alt = o.description || '';
      } else if (wrap) {
        wrap.remove();
      }
      btn.querySelector(':scope > .quiz-option-description').textContent = o.description || '';
    });
    buttons.slice(q.options.length).forEach((b) => b.remove());
    container.querySelector(':scope > .quiz-progress').textContent = progressText();
  }

  function render() {
    if (step >= total) {
      const title = answers[0] && answers[0].idx === 0 ? 'Sandy Sipper' : 'Coffee Explorer';
      const restart = () => {
        step = 0;
        answers = [];
        render();
      };
      block.replaceChildren(el(
        'div',
        { class: 'quiz-results' },
        el('h2', { class: 'profile-heading' }, t('Your coffee profile:')),
        el(
          'div',
          { class: 'quiz-result' },
          el('h1', { class: 'profile-title' }, title),
          el('div', { class: 'profile-subtitle' }, t('What does it mean?')),
          el('h2', { class: 'login-title' }, t('Sign in or create an account')),
          el('p', { class: 'login-subtitle' }, t(LOGIN_SUBTITLE)),
          el(
            'div',
            { class: 'login-form-container' },
            el(
              'form',
              { class: 'login-form', onsubmit: (e) => e.preventDefault() },
              el('label', { for: 'quiz-email', class: 'login-label' }, t('Email')),
              el('input', {
                type: 'email',
                id: 'quiz-email',
                class: 'login-input',
                required: '',
                autocomplete: 'email',
              }),
              el('label', { for: 'quiz-password', class: 'login-label' }, t('Password')),
              el('input', {
                type: 'password',
                id: 'quiz-password',
                class: 'login-input',
                required: '',
                autocomplete: 'current-password',
              }),
              el('button', { type: 'submit', class: 'button primary' }, t('Sign in')),
              el('a', { href: '#', class: 'login-forgot' }, t('Forgot Password?')),
            ),
            el(
              'div',
              { class: 'login-bottom-text' },
              t('Don\'t have a Fr\u00e9scopa account yet? '),
              el('a', { href: '#', class: 'login-create' }, t('Create one today')),
            ),
            el(
              'button',
              { type: 'button', class: 'button secondary', onclick: restart },
              t('Restart Quiz'),
            ),
          ),
        ),
      ));
      return;
    }

    const q = questions[step];
    if (isSlider(q)) {
      const next = () => {
        step += 1;
        render();
      };
      block.replaceChildren(el(
        'div',
        { class: `quiz-inner-container step-${step}` },
        el('h2', {}, q.question),
        el(
          'form',
          {
            class: 'quiz-options quiz-options-sliders',
            onsubmit: (e) => {
              e.preventDefault();
              next();
            },
          },
          q.options.map((o) => el(
            'div',
            { class: 'quiz-slider-row' },
            el(
              'div',
              { class: 'quiz-slider-labels' },
              el('span', { class: 'quiz-slider-label' }, o.minOption),
              el('span', { class: 'quiz-slider-label right' }, o.maxOption),
            ),
            el('input', {
              type: 'range',
              min: '0',
              max: '10',
              value: '5',
              class: 'quiz-slider',
              'aria-label': t('{0} to {1}', o.minOption, o.maxOption),
            }),
          )),
          el(
            'div',
            { class: 'cta' },
            el('a', {
              href: '#',
              class: 'button',
              role: 'button',
              onclick: (e) => {
                e.preventDefault();
                next();
              },
            }, t('Get Your Results')),
          ),
        ),
        el('div', { class: 'quiz-progress' }, progressText()),
      ));
      return;
    }

    let container = block.querySelector(':scope > .quiz-inner-container');
    if (!container || !container.querySelector(':scope > div.quiz-options')) {
      container = el(
        'div',
        { class: 'quiz-inner-container' },
        el('h2'),
        el('div', { class: 'quiz-options' }),
        el('div', { class: 'quiz-progress' }),
      );
      block.replaceChildren(container);
    }
    patchQuestion(container, q);
  }

  // One delegated handler: the clicked option's index in the current step.
  block.addEventListener('click', (e) => {
    const btn = e.target.closest('.quiz-option');
    if (!btn || !block.contains(btn)) return;
    answers.push({ idx: [...btn.parentElement.children].indexOf(btn), step });
    step += 1;
    render();
  });

  render();
}
