let loadPromise = null;

export function mountCampaignExhibitions() {
  if (loadPromise) return loadPromise;
  loadPromise = new Promise((resolve, reject) => {
    const existing = document.querySelector('script[data-hb-campaigns="1"]');
    if (existing) { resolve(); return; }
    const s = document.createElement("script");
    s.src = "/assets/exhibitions-campaigns.js?v=1798584104879";
    s.dataset.hbCampaigns = "1";
    s.async = false;
    s.onload = () => resolve();
    s.onerror = (err) => reject(new Error("Failed to load exhibitions-campaigns.js: " + err));
    document.body.appendChild(s);
  });
  return loadPromise;
}
