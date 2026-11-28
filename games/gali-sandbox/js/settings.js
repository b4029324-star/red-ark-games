// Sandbox settings: persisted toggles for how the street behaves.
var Settings = (function () {
  var S = { fightBack: true, infect: true, detail: true, onChange: null };
  var KEY = 'gali.settings.v1';

  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return;
      var o = JSON.parse(raw);
      if (typeof o.fightBack === 'boolean') S.fightBack = o.fightBack;
      if (typeof o.infect === 'boolean') S.infect = o.infect;
      if (typeof o.detail === 'boolean') S.detail = o.detail;
    } catch (e) { /* storage blocked: keep defaults */ }
  }

  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify({ fightBack: S.fightBack, infect: S.infect, detail: S.detail }));
    } catch (e) { /* ignore */ }
  }

  S.set = function (key, value) {
    S[key] = !!value;
    save();
    if (S.onChange) S.onChange(key, S[key]);
  };

  S.load = load;
  S.save = save;
  load();
  return S;
})();
