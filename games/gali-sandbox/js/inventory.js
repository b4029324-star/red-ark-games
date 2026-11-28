// The bag: every limb you tear off is a real prop you can hold, swing and
// throw, and it stays listed here while you carry it.
var Inventory = (function () {
  var I = { items: [], max: 8, onChange: null };
  var serial = 0;

  function fire() {
    if (I.onChange) I.onChange();
  }

  function park(entry) {
    if (entry.prop && entry.prop.alive && typeof Props !== 'undefined') Props.park(entry.prop);
  }

  I.add = function (type, label, prop) {
    var entry = { id: ++serial, type: type, label: label, prop: prop };
    I.items.push(entry);
    while (I.items.length > I.max) {
      var old = I.items.shift();
      park(old);
    }
    fire();
    return entry;
  };

  I.entryFor = function (prop) {
    for (var i = 0; i < I.items.length; i++) if (I.items[i].prop === prop) return I.items[i];
    return null;
  };

  // A part that left the bag (thrown away) is no longer carried.
  I.forget = function (prop) {
    var e = I.entryFor(prop);
    if (!e) return false;
    I.items.splice(I.items.indexOf(e), 1);
    fire();
    return true;
  };

  I.drop = function (entry) {
    var i = I.items.indexOf(entry);
    if (i < 0) return false;
    I.items.splice(i, 1);
    park(entry);
    fire();
    return true;
  };

  I.count = function () { return I.items.length; };

  I.clear = function () {
    for (var i = 0; i < I.items.length; i++) park(I.items[i]);
    I.items.length = 0;
    fire();
  };

  // labels in the order they were first picked up, with a count each
  I.summary = function () {
    var out = [], seen = {};
    for (var i = 0; i < I.items.length; i++) {
      var l = I.items[i].label;
      if (!seen[l]) { seen[l] = { label: l, n: 0 }; out.push(seen[l]); }
      seen[l].n++;
    }
    return out;
  };

  return I;
})();
