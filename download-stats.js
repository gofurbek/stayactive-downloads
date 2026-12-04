(async function () {
  'use strict';
  const status = document.getElementById('download-stats-status');
  if (!status) return;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 12000);
  try {
    let exe = 0, zip = 0, complete = false;
    for (let page = 1; page <= 10; page++) {
      const response = await fetch('https://api.github.com/repos/gofurbek/stayactive-downloads/releases?per_page=100&page=' + page, {
        credentials: 'omit', signal: controller.signal,
        headers: { Accept: 'application/vnd.github+json' }
      });
      if (!response.ok) throw new Error('Statistics unavailable');
      const releases = await response.json();
      if (!Array.isArray(releases)) throw new Error('Invalid statistics');
      for (const release of releases) {
        if (release.draft) continue;
        for (const asset of release.assets || []) {
          if (!Number.isSafeInteger(asset.download_count) || asset.download_count < 0) continue;
          if (asset.name === 'StayActive.exe') exe += asset.download_count;
          if (asset.name === 'StayActive-Windows-portable.zip') zip += asset.download_count;
        }
      }
      if (releases.length < 100) { complete = true; break; }
    }
    if (!complete) throw new Error('Too many release pages');
    const format = new Intl.NumberFormat();
    document.getElementById('downloads-total').textContent = format.format(exe + zip);
    document.getElementById('downloads-exe').textContent = format.format(exe);
    document.getElementById('downloads-zip').textContent = format.format(zip);
    status.textContent = 'Source: GitHub release assets · checked ' + new Date().toLocaleString() + '. GitHub may update counts with a delay.';
  } catch (_) {
    status.textContent = 'Live counts are temporarily unavailable. Please try again later or view the GitHub releases.';
  } finally {
    clearTimeout(timeout);
    status.setAttribute('aria-busy', 'false');
  }
})();
