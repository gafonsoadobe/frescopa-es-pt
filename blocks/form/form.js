/**
 * form — Adobe adaptive form (the source's own `form` block, also mounted by its
 * `embed-adaptive-form` block): renders an AEM Forms JSON definition as a native
 * form and submits to the same AEM Forms submission service (embed passthrough,
 * dynamic-features row f-adaptive-forms).
 *
 * Authoring rows (either shape, as on the source):
 *   - a code block (`<pre><code>`) holding the form definition JSON, or
 *   - a link to a form document (e.g. /content/forms/af/<site>/<form>) whose
 *     `.plain.html` carries that code block (fetched at decoration).
 *
 * @variants block class: narrow (default full width) — the form capped at 700px and centred,
 *   as the source styles its variations/machines enquiry form
 * @ew-exempt all — definition-driven form; the authored rows are the JSON/link config
 */

import translate from '../../scripts/i18n.js';

const SUBMIT_SERVICE = 'https://forms.adobe.com/adobe/forms/af/submit/';
const SUBMIT_BASE = 'https://forms.adobe.com';
const THANK_YOU = translate('Thank you for your submission.');

const toClassName = (s) => String(s || '').toLowerCase().replace(/[^0-9a-z]/gi, '-')
  .replace(/-+/g, '-')
  .replace(/^-|-$/g, '');

function parseDefinition(text) {
  try {
    let def = JSON.parse(text.trim());
    if (typeof def === 'string') def = JSON.parse(def);
    return def && def.fieldType === 'form' ? def : null;
  } catch (e) {
    return null;
  }
}

async function fetchDefinition(href) {
  let resp;
  try {
    const url = new URL(href, window.location.href);
    const path = url.pathname.replace(/(\.plain)?\.html$/, '');
    resp = await fetch(`${url.origin}${path}.plain.html`);
  } catch (e) {
    return null;
  }
  if (!resp.ok) return null;
  const doc = new DOMParser().parseFromString(await resp.text(), 'text/html');
  const code = doc.querySelector('pre');
  return code ? parseDefinition(code.textContent) : null;
}

function html(markup) {
  const t = document.createElement('template');
  t.innerHTML = markup || '';
  return t.content;
}

function colspan(fd) {
  const n = fd.properties?.colspan;
  return n ? ` col-${n}` : '';
}

function wrapper(fd, kind) {
  const div = document.createElement('div');
  div.className = `${kind}-wrapper field-${toClassName(fd.name)} field-wrapper${colspan(fd)}`;
  div.dataset.id = fd.id;
  if (fd.visible === false) div.dataset.visible = 'false';
  return div;
}

function label(fd, forId) {
  const l = document.createElement('label');
  l.className = 'field-label';
  l.htmlFor = forId;
  l.textContent = fd.label?.value || '';
  if (fd.label?.visible === false) l.dataset.visible = 'false';
  return l;
}

function legend(fd) {
  const lg = document.createElement('legend');
  lg.className = 'field-label';
  lg.textContent = fd.label?.value || '';
  if (fd.label?.visible === false) lg.dataset.visible = 'false';
  return lg;
}

function description(fd) {
  if (!fd.description) return null;
  const d = document.createElement('div');
  d.className = 'field-description';
  d.append(html(fd.description));
  return d;
}

function control(fd) {
  let input;
  if (fd.fieldType === 'drop-down') {
    input = document.createElement('select');
    input.title = '';
    if (fd.placeholder) {
      const ph = new Option(fd.placeholder, '', true, true);
      ph.disabled = true;
      input.append(ph);
    }
    (fd.enum || []).forEach((v, i) => {
      const text = fd.enumNames?.[i] ?? String(v);
      // the source runtime keeps a falsy enum value's label as the option value
      input.append(new Option(text, v || text));
    });
  } else if (fd.fieldType === 'multiline-input') {
    input = document.createElement('textarea');
    if (fd.maxLength) input.maxLength = fd.maxLength;
  } else {
    input = document.createElement('input');
    input.type = {
      email: 'email',
      'number-input': 'number',
      checkbox: 'checkbox',
      'date-input': 'date',
    }[fd.fieldType] || 'text';
    if (fd.maxLength && input.type === 'text') input.maxLength = fd.maxLength;
    if (fd.fieldType === 'checkbox') input.value = fd.enum?.[0] ?? 'on';
  }
  if (fd.placeholder && input.tagName !== 'SELECT') input.placeholder = fd.placeholder;
  input.id = fd.id;
  input.name = fd.name;
  input.autocomplete = 'off';
  if (fd.required) input.required = true;
  if (fd.readOnly) input.readOnly = true;
  if (fd.enabled === false) input.disabled = true;
  if (fd.default !== undefined && input.type !== 'checkbox') input.value = fd.default;
  return input;
}

function wizardButtons(fs) {
  const box = document.createElement('div');
  box.className = 'wizard-button-wrapper';
  const make = (dir, text) => {
    const w = document.createElement('div');
    w.className = `button-wrapper field-${dir === 'next' ? 'next' : 'previous'} field-wrapper wizard-button-${dir}`;
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'button';
    b.id = `wizard-button-${dir}`;
    b.name = dir === 'next' ? 'next' : 'back';
    b.textContent = text;
    w.append(b);
    return [w, b];
  };
  const [prevWrap, prev] = make('prev', translate('Back'));
  const [nextWrap, next] = make('next', translate('Continue'));
  const go = (delta) => {
    const steps = [...fs.querySelectorAll(':scope > fieldset')];
    const at = steps.findIndex((st) => st.classList.contains('current-wizard-step'));
    if (delta > 0) {
      const invalid = [...steps[at].querySelectorAll('input, select, textarea')]
        .find((el) => !el.checkValidity());
      if (invalid) {
        invalid.reportValidity();
        return;
      }
    }
    const to = Math.min(Math.max(at + delta, 0), steps.length - 1);
    steps[at].classList.remove('current-wizard-step');
    steps[to].classList.add('current-wizard-step');
    fs.querySelectorAll('.wizard-menu-item').forEach((li, i) => {
      li.classList.toggle('wizard-menu-active-item', i === to);
    });
  };
  prev.addEventListener('click', () => go(-1));
  next.addEventListener('click', () => go(1));
  box.append(prevWrap, nextWrap);
  return box;
}

function renderField(fd) {
  const type = fd.fieldType;
  if (type === 'panel') {
    const fs = document.createElement('fieldset');
    const wizard = fd[':type'] === 'wizard' || fd.properties?.['fd:viewType'] === 'wizard';
    fs.className = `panel-wrapper field-${toClassName(fd.name)} field-wrapper${colspan(fd)}`;
    if (wizard) fs.classList.add('wizard');
    fs.id = fd.id;
    fs.dataset.id = fd.id;
    fs.name = fd.name;
    if (fd.visible === false) fs.dataset.visible = 'false';
    if (fd.label?.value) fs.append(legend(fd));
    const children = (fd[':itemsOrder'] || []).map((k) => fd[':items']?.[k]).filter(Boolean);
    if (wizard) {
      const menu = document.createElement('ul');
      menu.className = 'wizard-menu-items';
      fs.append(menu);
      children.forEach((child, i) => {
        const li = document.createElement('li');
        li.className = `wizard-menu-item${i ? '' : ' wizard-menu-active-item'}`;
        li.dataset.index = i;
        li.textContent = child.label?.value || '';
        menu.append(li);
        const step = renderField(child);
        step.dataset.index = i;
        if (!i) step.classList.add('current-wizard-step');
        fs.append(step);
      });
      fs.style.setProperty('--wizard-step-count', children.length);
      fs.append(wizardButtons(fs));
    } else {
      children.forEach((child) => fs.append(renderField(child)));
    }
    return fs;
  }
  if (type === 'checkbox-group' || type === 'radio-group') {
    const kind = type === 'checkbox-group' ? 'checkbox' : 'radio';
    const fs = document.createElement('fieldset');
    const layout = fd.properties?.['afs:layout']?.orientation;
    fs.className = `${type}-wrapper field-${toClassName(fd.name)} field-wrapper${colspan(fd)}${layout ? ` ${layout}` : ''}`;
    fs.id = fd.id;
    fs.dataset.id = fd.id;
    fs.name = fd.name;
    fs.dataset.required = !!fd.required;
    if (fd.visible === false) fs.dataset.visible = 'false';
    // as the source runtime: no legend for a group whose label is empty
    if (fd.label?.value) fs.append(legend(fd));
    (fd.enum || []).forEach((v, i) => {
      const item = document.createElement('div');
      item.className = `${kind}-wrapper`;
      const id = `${toClassName(fd.name) || fd.id}${i ? `-${i}` : ''}`;
      item.dataset.id = id;
      const input = document.createElement('input');
      input.type = kind;
      input.value = v;
      input.id = id;
      input.name = fd.name;
      input.dataset.fieldType = type;
      if (fd.required && kind === 'radio') input.required = true;
      const l = document.createElement('label');
      l.className = 'field-label';
      l.htmlFor = id;
      l.textContent = fd.enumNames?.[i] ?? String(v);
      item.append(input, l);
      fs.append(item);
    });
    const desc = description(fd);
    if (desc) fs.append(desc);
    return fs;
  }
  if (type === 'plain-text') {
    const div = wrapper(fd, 'plain-text');
    div.id = fd.id;
    // as the source runtime: the value is parsed inside one <p> (nested blocks kept)
    const para = document.createElement('p');
    // the source sanitiser drops non-breaking-space-only paragraphs to empty ones
    const value = (fd.value || '').replace(/<p>(?:\s|&nbsp;|\u00a0)*<\/p>/g, '<p></p>');
    if (fd.richText || /<[a-z]/i.test(value)) para.innerHTML = value;
    else para.textContent = value;
    div.append(para);
    return div;
  }
  if (type === 'button') {
    const div = wrapper(fd, 'button');
    const button = document.createElement('button');
    button.type = fd.buttonType === 'submit' || fd.properties?.['fd:buttonType'] === 'submit' ? 'submit' : 'button';
    if (button.type === 'submit') div.classList.add('submit-wrapper');
    button.className = 'button';
    button.id = fd.id;
    button.name = fd.name;
    button.textContent = fd.label?.value || translate('Submit');
    div.append(button);
    return div;
  }
  const kind = {
    'text-input': 'text',
    email: 'email',
    'number-input': 'number',
    'drop-down': 'drop-down',
    'multiline-input': 'multiline',
  }[type] || type;
  const div = wrapper(fd, kind);
  div.dataset.required = !!fd.required;
  const input = control(fd);
  if (type === 'checkbox') div.append(input, label(fd, fd.id));
  else div.append(label(fd, fd.id), input);
  const desc = description(fd);
  if (desc) div.append(desc);
  if (input.tagName === 'SELECT' && !fd.placeholder && fd.default === undefined) {
    input.selectedIndex = -1;
  }
  return div;
}

function actionUrl(def) {
  const submit = def.properties?.['fd:submit'];
  const type = submit?.actionName || def.properties?.actionType;
  if (type === 'spreadsheet' || !def.action) return SUBMIT_SERVICE + def.id;
  return /^https?:/.test(def.action) ? def.action : SUBMIT_BASE + def.action;
}

function payload(form) {
  const data = {};
  [...form.elements].forEach((fe) => {
    if (!fe.name || fe.matches('button, fieldset') || fe.disabled) return;
    if (fe.type === 'checkbox') {
      if (fe.checked) data[fe.name] = data[fe.name] ? `${data[fe.name]},${fe.value}` : fe.value;
    } else if (fe.type !== 'file') {
      data[fe.name] = fe.value;
    }
  });
  return data;
}

function message(form, kind, text) {
  let box = form.parentElement.querySelector(`.form-message.${kind}-message`);
  if (!box) {
    box = document.createElement('div');
    box.className = `form-message ${kind}-message`;
    box.setAttribute('role', 'status');
    form.before(box);
  }
  box.textContent = text;
}

async function sendForm(form) {
  const button = form.querySelector('button[type="submit"]');
  if (button) button.disabled = true;
  const headers = { 'Content-Type': 'application/json' };
  const route = window.location.host.match(/^(.*?)--(.*?)--(.*?)\.(hlx|aem)\.(page|live)$/);
  if (route) headers['x-adobe-routing'] = `tier=${route[5]},bucket=${route[1]}--${route[2]}--${route[3]}`;
  try {
    const resp = await fetch(form.dataset.action, {
      method: 'POST',
      headers,
      body: JSON.stringify({ data: payload(form) }),
    });
    if (!resp.ok) throw new Error(`${resp.status}`);
    form.parentElement.querySelector('.form-message.error-message')?.remove();
    message(form, 'success', form.dataset.thankYouMsg || THANK_YOU);
    form.reset();
  } catch (e) {
    message(form, 'error', translate('Some error occured while submitting the form'));
  } finally {
    if (button) button.disabled = false;
  }
}

function renderForm(def) {
  const form = document.createElement('form');
  form.noValidate = true;
  form.dataset.action = actionUrl(def);
  form.dataset.id = def.id;
  form.dataset.thankYouMsg = def.thankYouMsg || '';
  (def[':itemsOrder'] || []).forEach((k) => {
    const fd = def[':items']?.[k];
    if (fd) form.append(renderField(fd));
  });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    sendForm(form);
  });
  return form;
}

async function mount(block, source) {
  const def = source.code ? parseDefinition(source.code) : await fetchDefinition(source.href);
  if (!def) return;
  block.replaceChildren(renderForm(def));
}

export default async function decorate(block) {
  const pre = block.querySelector('pre');
  const link = block.querySelector('a[href]');
  if (pre) {
    await mount(block, { code: pre.textContent });
    return;
  }
  if (link) await mount(block, { href: link.getAttribute('href') });
}
