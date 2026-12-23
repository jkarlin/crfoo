(() => {
  const TARGET_URL = 'https://example.com/';
  const statusEl = document.getElementById('status');
  const setStatus = (msg) => { if (statusEl) statusEl.textContent = 'Status: ' + msg; };

  function triggerMainFrameRedirect() {
    setStatus('Attempting cross-site top-level navigation to ' + TARGET_URL);
    window.location.href = TARGET_URL;
  }

  // 1. Classic tab-under: window.open() consumes transient user activation,
  //    then the ad script immediately redirects this (original) tab.
  document.getElementById('btn-tabunder').addEventListener('click', () => {
    window.open('https://example.com/?tab=new', '_blank');
    // Switch back to this tab to see the DevTools Issue & ReportingObserver output.
    triggerMainFrameRedirect();
  });

  // 2. Spontaneous main-frame redirect after transient activation (5s) expires.
  document.getElementById('btn-delayed').addEventListener('click', () => {
    setStatus('Waiting 5.5s for user activation to expire (do not click)...');
    setTimeout(triggerMainFrameRedirect, 5500);
  });

  // 3. Ad iframe (tagged via ?ad_filterlist_demo_param=1) navigating top frame.
  document.getElementById('btn-iframe').addEventListener('click', () => {
    setStatus('Creating ad iframe; will redirect top frame in 5.5s (do not click)...');
    const container = document.getElementById('iframe-container');
    container.innerHTML = '';
    const iframe = document.createElement('iframe');
    iframe.id = 'demo-ad-iframe';
    iframe.src = 'index.html?iframe=1&ad_filterlist_demo_param=1';
    container.appendChild(iframe);
  });

  // Control: direct ad-script navigation WITH transient user activation (should succeed).
  document.getElementById('btn-gesture').addEventListener('click', () => {
    triggerMainFrameRedirect();
  });

  // 4. Optional immediate trigger on load with ?auto=1 (no click needed).
  if (new URLSearchParams(location.search).get('auto') === '1') {
    setStatus('?auto=1: triggering gestureless ad navigation in 1s...');
    setTimeout(triggerMainFrameRedirect, 1000);
  }
})();
