// The "try a word" activity: bronze (choose), silver (type the English), gold (type the Latin).
{
  const $ = id => document.getElementById(id);
  const box = $('ans'), msg = $('msg');
  const level = (name, cls, ask, word) => { $('lvl').textContent = name; $('lvl').className = 'lvl ' + cls; $('ask').textContent = ask; $('word').textContent = word; };
  const typed = (label, answer, done) => {
    box.innerHTML = '<form><input id="try-in" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false"><button>Check</button></form>';
    const input = $('try-in');
    input.setAttribute('aria-label', label);
    input.placeholder = label;
    input.focus({ preventScroll: true });
    box.firstChild.addEventListener('submit', e => {
      e.preventDefault();
      const v = input.value.trim().toLowerCase().replace(/^(a|the) /, '');
      if (!v) return;
      if (v === answer) done(); else { msg.textContent = 'Not quite. It starts with “' + answer.slice(0, 2) + '”.'; input.select(); }
    });
  };
  const gold = () => {
    level('Gold', 'go', 'Now type the Latin', 'hand');
    msg.textContent = 'That’s silver. One step left.';
    typed('Type the Latin', 'manus', () => {
      level('Gold', 'go', 'You know this one', 'manus');
      box.innerHTML = '';
      msg.textContent = 'Three steps, one word learnt. You’ll find it inside manual, manuscript and manufacture.';
    });
  };
  const silver = () => {
    level('Silver', 'si', 'Now type the English', 'manus');
    msg.textContent = 'That’s bronze. This time there are no choices.';
    typed('Type the English', 'hand', gold);
  };
  box.addEventListener('click', e => {
    const b = e.target.closest('#ans > button');
    if (!b) return;
    if (b.textContent === 'hand') silver(); else { b.disabled = true; msg.textContent = 'Not that one. Think of a manual job.'; }
  });
}
