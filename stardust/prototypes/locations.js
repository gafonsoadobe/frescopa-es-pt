/*
 * Store-locator map (locations) — embed passthrough (stardust/dynamic-features.md row 11, v-store-locator-map):
 * the same public Google Maps JS API key and map options as the source block
 * (https://frescopa.coffee/blocks/store-locator/store-locator.js). The source key is not
 * billing-enabled, so Google itself renders the development-mode tiles and the
 * "This page can't load Google Maps correctly." dialog — exactly as on the live page.
 */
(() => {
  const MAPS_KEY = 'AIzaSyB4er8NcF-CGHY4ELZbqMlqzAkgsyt798g';
  const el = document.getElementById('locator-map');
  if (!el) return;

  window.frescopaInitMap = async () => {
    const { Map } = await google.maps.importLibrary('maps');
    const map = new Map(el, {
      center: { lat: Number(el.dataset.lat), lng: Number(el.dataset.lng) },
      zoom: Number(el.dataset.zoom),
      disableDefaultUI: true,
      keyboardShortcuts: false,
      styles: [{ featureType: 'all', stylers: [{ lightness: -5 }, { saturation: -100 }, { visibility: 'simplified' }] }],
    });
    // eslint-disable-next-line no-new
    new google.maps.InfoWindow({ map });
  };

  const load = () => {
    const s = document.createElement('script');
    s.src = `https://maps.googleapis.com/maps/api/js?libraries=maps&key=${MAPS_KEY}&v=weekly&callback=frescopaInitMap`;
    s.async = true;
    document.head.append(s);
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', load);
  else load();
})();
