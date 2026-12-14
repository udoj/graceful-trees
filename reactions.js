(() => {
  const choices = [['❤️','Heart'],['🕯️','Candle'],['🙏','Praying hands'],['😊','Smile']];
  for (const section of document.querySelectorAll('.book-replies')) {
    const key = 'golden-book:reaction:' + section.closest('article').id;
    const row = document.createElement('div');
    row.className = 'reactions';
    row.setAttribute('role','group');
    row.setAttribute('aria-label','Quick reactions');
    const status = document.createElement('small');
    status.setAttribute('role','status');
    const share = document.createElement('a');
    share.textContent = 'Share reaction on GitHub ↗';
    const draft = new URL(section.querySelector('a[href*="/new?"]').href);
    const body = draft.searchParams.get('body');
    let selected = [];
    let saved = true;
    try {
      const stored = JSON.parse(localStorage.getItem(key) || '[]');
      selected = choices.map(c => c[0]).filter(icon => Array.isArray(stored) && stored.includes(icon));
    } catch { saved = false; }
    function update() {
      for (const button of row.querySelectorAll('button')) {
        button.setAttribute('aria-pressed',String(selected.includes(button.textContent)));
      }
      share.hidden = !selected.length;
      draft.searchParams.set('body',body + selected.join(' '));
      share.href = draft.href;
      status.textContent = selected.length
        ? (saved ? 'Saved in this browser. ' : 'This page only. ') + 'Tap again to remove. '
        : 'Choose a reaction. Only you can see it until you share. ';
    }
    for (const [icon,label] of choices) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = icon;
      button.setAttribute('aria-label',label);
      button.title = label;
      button.onclick = () => {
        selected = selected.includes(icon) ? selected.filter(x => x !== icon) : [...selected,icon];
        try { localStorage.setItem(key,JSON.stringify(selected)); saved = true; }
        catch { saved = false; }
        update();
      };
      row.append(button);
    }
    section.querySelector('h3').after(row,status,share);
    update();
  }
})();
