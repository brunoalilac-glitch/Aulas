# Terra: sober drawn icons (Phosphor Icons, MIT) in place of emoji in the student app UI.
import os, re
D = os.path.dirname(os.path.abspath(__file__))
def ph(name, cls="pi"):
    s = open(os.path.join(D, "icons", name + ".svg")).read().strip()
    s = s.replace('<svg xmlns="http://www.w3.org/2000/svg"', f'<svg class="{cls}" aria-hidden="true" width="1em" height="1em"', 1)
    return s.replace('"', "'")
P = [
  # level icons (data used raw in templates)
  ('emoji: "🌱"', 'emoji: "' + ph("plant") + '"', 1),
  ('emoji: "🧭"', 'emoji: "' + ph("compass") + '"', 1),
  ('emoji: "🚀"', 'emoji: "' + ph("rocket-launch") + '"', 1),
  ('emoji: "💬"', 'emoji: "' + ph("chat-circle-dots") + '"', 1),
  ('emoji: "🎯"', 'emoji: "' + ph("target") + '"', 1),
  ('emoji: "🏆"', 'emoji: "' + ph("trophy") + '"', 1),
  # onboarding choices
  ('<span class="em">🎯</span>', '<span class="em">' + ph("target") + '</span>', 1),
  ('<span class="em">🧭</span>', '<span class="em">' + ph("compass") + '</span>', 1),
  ('<span class="em">🌱</span>', '<span class="em">' + ph("plant") + '</span>', 1),
  ('<h1>Bem-vindo ao <b>Start it</b>! 👋</h1>', '<h1>Bem-vindo ao <b>Start it</b>!</h1>', 1),
  # settings
  ('data-retest>🎯 Refazer', 'data-retest>' + ph("target") + ' Refazer', 1),
  ('data-retour>👆 Ver o tour', 'data-retour>' + ph("hand-pointing") + ' Ver o tour', 1),
  ('data-retut>✨ Ver o tutorial', 'data-retut>' + ph("sparkle") + ' Ver o tutorial', 1),
  # grammar card tag
  ('<span class="gtag">🧩 Grammar</span>', '<span class="gtag">' + ph("puzzle-piece") + ' Grammar</span>', 1),
  ('<span class="gwhere">📍 ', '<span class="gwhere">' + ph("map-pin") + ' ', 1),
  # songs
  ('<h3>🎵 ${esc(sg.t)}', '<h3>' + ph("music-notes") + ' ${esc(sg.t)}', 1),
  # level picker / onboarding / tour copy: no trailing emoji
  ('Não sei 🤷', 'Não sei', 1),
  ('"Começar! 🚀"', '"Começar!"', 1),
  ('<span class="tiny">👆 Toque no item destacado</span>', '<span class="tiny">' + ph("hand-pointing") + ' Toque no item destacado</span>', 1),
  ('Vou te mostrar como tudo funciona. 😊', 'Vou te mostrar como tudo funciona.', 1),
  ('"Suas estrelas ⭐ Ganhe', '"Suas estrelas. Ganhe', 1),
  ('Bons estudos! 🚀"', 'Bons estudos!"', 1),
  ('Vou mostrar as partes principais. 📚"', 'Vou mostrar as partes principais."', 1),
  ('`Você tem ⭐ ${wallet()} estrelas!', '`Você tem ${wallet()} estrelas!', 1),
  ('comprar seu primeiro efeito. 🎉`', 'comprar seu primeiro efeito.`', 1),
  ('`Este custa ⭐ ${costOf(kind, id)}.', '`Este custa ${costOf(kind, id)} estrelas.', 1),
  ('Acerte e ganhe suas primeiras estrelas. ⭐</p>', 'Acerte e ganhe suas primeiras estrelas.</p>', 1),
  ('"Aura liberada! 🎉"', '"Aura liberada!"', 2),
  ('data-tutunlock>✨ Liberar a aura', 'data-tutunlock>' + ph("sparkle") + ' Liberar a aura', 1),
  ('"Great job! 🎉"', '"Great job!"', 1),
  ('Answer me! 😄', 'Answer me!', 1),
  ('encontra alguém. 👋"', 'encontra alguém."', 1),
  # module headings and song lesson titles
  ('t: "✨ Extra lessons"', 't: "Extra lessons"', None),
  # celebration burst: sober shapes instead of party emoji
  ('const EMOJI = ["🎉", "⭐", "🔥", "👏", "💯", "🥳", "✨", "🙌"];', 'const EMOJI = ["★", "✦", "●", "★", "✧", "◆"];', 1),
  # Toolkit: button in the top bar, section on the home page
  ('<button class="iconbtn setbtn" data-settings', '<button class="iconbtn kitbtn" data-kit aria-label="Toolkit" title="Toolkit: verbs, questions, numbers, alphabet, places">${kic("books")}</button><button class="iconbtn setbtn" data-settings', 1),
  ('<footer class="foot">${WORDMARK(true)}<span>Your progress', '${appKitHome()}<footer class="foot">${WORDMARK(true)}<span>Your progress', 1),
  # lesson names instead of internal keys (A1-1)
  ('Continue: ${esc(last.id)} ${esc(last.title)}', 'Continue: ${esc(exShortA(last.id))} · ${esc(last.title)}', 1),
  ('Start with lesson ${lvIds(L0)[0]}', 'Start: ${esc(exShortA(lvIds(L0)[0]))} · ${esc(NODE[lvIds(L0)[0]].title)}', 1),
  ('<p class="mfrom">${esc(m.id)} · ${esc(m.title)}</p>', '<p class="mfrom">${esc(exShortA(m.id))} · ${esc(m.title)}</p>', 1),
  ('return `Start it · ${id} ${n ? n.title : ""}`;', 'return `Start it · ${n ? n.title : ""}`;', 1),
]
def apply(js):
    for a, b, n in P:
        c = js.count(a)
        if c == 0 or (n and c != n): raise SystemExit(f"patch mismatch: {a!r} found {c}")
        js = js.replace(a, b)
    js = re.sub(r'"🎵 ([^"]+)"', r'"\1"', js)  # song lesson titles keep their own music section
    # tutorial pointing hand: draw it instead of the emoji
    js = js.replace('hand.textContent = "👆"', 'hand.innerHTML = "' + ph("hand-pointing") + '"').replace('hand.textContent = "👇"', 'hand.innerHTML = "' + ph("hand-pointing", "pi flip") + '"')
    js = js.replace('<div class="thand">👆</div>', '<div class="thand">' + ph("hand-pointing") + '</div>')
    return js
