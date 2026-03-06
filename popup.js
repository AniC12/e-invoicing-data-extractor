async function getActiveTab() {
  return new Promise((resolve) => {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => resolve(tabs[0]));
  });
}

function originFromUrl(u) {
  try { return new URL(u).origin; } catch { return u; }
}

async function load() {
  const tab = await getActiveTab();
  document.getElementById('title').textContent = tab?.title || 'No active tab';
  document.getElementById('url').textContent = tab?.url || '';

  const origin = originFromUrl(tab?.url || '');
  chrome.storage.sync.get([origin], (data) => {
    document.getElementById('notes').value = data[origin] || '';
  });

  document.getElementById('copy').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(tab.url);
      setStatus('Copied');
    } catch (e) {
      const ta = document.createElement('textarea');
      ta.value = tab.url;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      setStatus('Copied');
    }
  });

  document.getElementById('save').addEventListener('click', () => {
    const origin = originFromUrl(tab.url || '');
    const notes = document.getElementById('notes').value;
    chrome.storage.sync.set({ [origin]: notes }, () => {
      setStatus('Saved');
    });
  });
}

function setStatus(msg) {
  const el = document.getElementById('status');
  el.textContent = msg;
  setTimeout(() => { el.textContent = ''; }, 1200);
}

document.addEventListener('DOMContentLoaded', load);
