# Small text patches applied to the bundle at build time (Terra: drawn icons instead of emoji in the hub chrome).
def svg(d, s=20):
    return (f'<svg class="ti" width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{d}</svg>').replace('"', "'")
SEARCH = svg('<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/>', 18)
MOON = svg('<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>')
SUN = svg('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>')
GEAR = svg('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>')
KEYS = svg('<rect x="2.5" y="6" width="19" height="12" rx="2.5"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/>')
CHART = svg('<path d="M4 20V10M10 20V4M16 20v-7M21 20H3"/>', 16)
PLAY = svg('<path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/>', 16)
P = [
  ('🔎<input', SEARCH + '<input', 1),
  ('"🌙" : "☀️"', f'"{MOON}" : "{SUN}"', None),
  ('title="Settings">⚙️', 'title="Settings">' + GEAR, 1),
  ('title="Shortcuts">⌨️', 'title="Shortcuts">' + KEYS, None),
  ('data-act="results">📊 Results', 'data-act="results">' + CHART + ' Results', 1),
  ('👥 My students', 'My students', 1),
  ('>▶</button>', '>' + PLAY + '</button>', None),
  ('▶ Open</button>', PLAY + ' Open</button>', 2),
  ('<span class="new2">✨ ', '<span class="new2">', 1),
  ('"<span>🎬 video</span>"', '"<span>video</span>"', 1),
  ('"<span>📝 notes</span>"', '"<span>notes</span>"', 1),
  ('<span>🚀 project</span>', '<span>project</span>', 1),
  ('Open a class, share the tab, and press → to begin.', 'Open a class to present it, or share it with the class.', 1),
  ('${AV ? `<img class="av" src="${AV}" alt="">` : ""}', '', 2),
]
def apply(js):
    for a, b, n in P:
        c = js.count(a)
        if c == 0 or (n and c != n): raise SystemExit(f'patch mismatch: {a!r} found {c}')
        js = js.replace(a, b)
    return js
