/**
 * brand-concierge — an Adobe Brand Concierge chat shown as a section of the page.
 *
 * Authoring (one row, one cell): the name of the concierge to show: `latam-es` or `latam-pt`.
 *   | Brand Concierge |
 *   | latam-es        |
 * Each name maps to an entry in CONCIERGES below: the Adobe Experience Platform connection
 * (organization, datastream, region, analytics tenant) and its style file in `configs/`,
 * downloaded as-is from the Brand Concierge UI (it sets `window.styleConfiguration`).
 * Unknown or missing names render nothing.
 *
 * Loading: only with consent (scripts/martech.js `hasConsent`: always on the production
 * host, `?martech=on` elsewhere) and only when the block is about to scroll into view, so
 * the Web SDK and the web agent never delay the page. Adobe's web agent supports one
 * concierge per page: a second block on the same page is hidden.
 * @ew-exempt the concierge name cell — configuration, never displayed
 */
import { loadScript } from '../../scripts/aem.js';
import { hasConsent } from '../../scripts/martech.js';

const ALLOY_SRC = 'https://cdn1.adoberesources.net/alloy/2.35.1/alloy.min.js';
const AGENT_SRC = 'https://experience.adobe.net/solutions/experience-platform-brand-concierge-web-agent/static-assets/main.js';
const ALLOY_INSTANCE = 'alloy';

// orgId must be the organization that owns the datastream: the Web SDK reads the visitor
// ID from a cookie named after it, and the concierge rejects requests without that ID.
const FRESCOPA_AEP = {
  orgId: '0E061E2D61F93F260A495FD6@AdobeOrg',
  region: 'va7',
  tenantId: 'adobeshowcase',
};

const CONCIERGES = {
  'latam-es': {
    ...FRESCOPA_AEP,
    datastreamId: '7bdceffd-e548-4440-8f79-cfa5f793e951',
    style: 'latam-es',
  },
  'latam-pt': {
    ...FRESCOPA_AEP,
    datastreamId: '7bdceffd-e548-4440-8f79-cfa5f793e951',
    style: 'latam-pt',
  },
};

// Adobe's web agent supports one concierge per page: the first block claims it.
let claimed = false;

/**
 * The Web SDK attaches `window.alloy` only when it finds the named queue created before it
 * loads (the standard Web SDK base code).
 */
function createAlloyQueue() {
  if (typeof window[ALLOY_INSTANCE] === 'function') return;
  // the Web SDK reads its instance names from this global (name set by Adobe)
  // eslint-disable-next-line no-underscore-dangle
  window.__alloyNS = [...(window.__alloyNS || []), ALLOY_INSTANCE];
  window[ALLOY_INSTANCE] = (...args) => new Promise((resolve, reject) => {
    window[ALLOY_INSTANCE].q.push([resolve, reject, args]);
  });
  window[ALLOY_INSTANCE].q = [];
}

async function startConcierge(config, mount) {
  createAlloyQueue();
  const styleSrc = new URL(`./configs/${config.style}.js`, import.meta.url).href;
  await Promise.all([loadScript(ALLOY_SRC), loadScript(styleSrc), loadScript(AGENT_SRC)]);

  const { alloy, styleConfiguration, adobe } = window;
  if (typeof alloy !== 'function') throw new Error('Adobe Web SDK (alloy) did not load');
  if (!styleConfiguration) throw new Error(`style configuration missing (${styleSrc})`);
  if (typeof adobe?.concierge?.bootstrap !== 'function') throw new Error('web agent did not load');

  alloy('configure', {
    defaultConsent: 'in',
    edgeDomain: 'edge.adobedc.net',
    edgeBasePath: 'ee',
    orgId: config.orgId,
    datastreamId: config.datastreamId,
    idMigrationEnabled: false,
    thirdPartyCookiesEnabled: false,
    conversation: { region: config.region },
  });
  await alloy('sendEvent', {}).catch(() => {});

  await adobe.concierge.bootstrap({
    instanceName: ALLOY_INSTANCE,
    stylingConfigurations: styleConfiguration,
    selector: `#${mount.id}`,
    analytics: { tenantId: config.tenantId },
    stickySession: false,
  });
}

/**
 * Hides the block (and its section when it holds nothing else), so a concierge that
 * cannot load leaves no empty space.
 */
function hide(block) {
  const section = block.closest('.section');
  const wrapper = block.parentElement;
  if (section && section.children.length === 1 && wrapper?.parentElement === section) {
    section.hidden = true;
  } else {
    block.hidden = true;
  }
}

export default function decorate(block) {
  // the last non-empty cell names the concierge (`latam-es`, or `concierge | latam-es`)
  const name = [...block.querySelectorAll(':scope > div > div')]
    .map((cell) => cell.textContent.trim().toLowerCase())
    .filter(Boolean)
    .pop();
  const config = CONCIERGES[name];
  block.replaceChildren();
  if (!config || !hasConsent()) {
    hide(block);
    return;
  }
  if (claimed) {
    hide(block);
    return;
  }
  claimed = true;

  const mount = document.createElement('div');
  mount.id = 'brand-concierge-mount';
  mount.className = 'brand-concierge-mount';
  block.append(mount);
  block.dataset.concierge = name;

  const start = () => {
    startConcierge(config, mount).catch((err) => {
      // eslint-disable-next-line no-console
      console.error('Brand Concierge failed to start', err);
      hide(block);
    });
  };

  const observer = new IntersectionObserver((entries) => {
    if (!entries.some((e) => e.isIntersecting)) return;
    observer.disconnect();
    start();
  }, { rootMargin: '400px 0px' });
  observer.observe(block);
}
