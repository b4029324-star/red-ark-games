/*
  Pause bridge for the RED ARK game player.
  Loaded before each game so the host page can freeze its animation loop,
  timers, media and Web Audio with a single postMessage:

    iframe.contentWindow.postMessage({ type: 'mgc-pause', paused: true }, '*')

  Resume with paused:false. Nothing here changes gameplay when no message
  arrives, so opening a game directly still behaves exactly as before.
*/
(function () {
  'use strict';

  var paused = false;
  var offset = 0;          // virtual time removed while paused
  var pausedAt = 0;
  var parkSeq = 0;
  var parked = new Map();  // synthetic id -> wrapped frame callback
  var queuedTimeouts = [];
  var pausedMedia = [];
  var pausedContexts = [];
  var contexts = [];

  var nativeRAF = window.requestAnimationFrame.bind(window);
  var nativeCAF = window.cancelAnimationFrame.bind(window);
  var nativeTimeout = window.setTimeout.bind(window);
  var nativeInterval = window.setInterval.bind(window);
  var nativeNow = performance.now.bind(performance);

  /* ---- Web Audio: remember every context a game creates ---- */
  var NativeAC = window.AudioContext || window.webkitAudioContext;
  if (NativeAC) {
    function WrappedAudioContext() {
      var ctx = new NativeAC(...arguments);
      contexts.push(ctx);
      return ctx;
    }
    WrappedAudioContext.prototype = NativeAC.prototype;
    Object.setPrototypeOf(WrappedAudioContext, NativeAC);
    window.AudioContext = WrappedAudioContext;
    if (window.webkitAudioContext) window.webkitAudioContext = WrappedAudioContext;
  }

  /* ---- virtual clock so a long pause is not one huge delta ---- */
  window.requestAnimationFrame = function (cb) {
    var frame = function (ts) { cb(ts - offset); };
    if (paused) {
      var id = -(++parkSeq);
      parked.set(id, frame);
      return id;
    }
    return nativeRAF(frame);
  };

  window.cancelAnimationFrame = function (id) {
    if (parked.delete(id)) return;
    nativeCAF(id);
  };

  window.setTimeout = function (fn, ms) {
    var args = Array.prototype.slice.call(arguments, 2);
    if (typeof fn !== 'function') return nativeTimeout(fn, ms);
    var run = function () {
      if (paused) { queuedTimeouts.push(run); return; }
      fn.apply(window, args);
    };
    return nativeTimeout(run, ms);
  };

  window.setInterval = function (fn, ms) {
    var args = Array.prototype.slice.call(arguments, 2);
    if (typeof fn !== 'function') return nativeInterval(fn, ms);
    return nativeInterval(function () {
      if (!paused) fn.apply(window, args);
    }, ms);
  };

  function pauseMedia() {
    pausedMedia = [];
    var els = document.querySelectorAll('audio,video');
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (!el.paused) {
        try { el.pause(); pausedMedia.push(el); } catch (e) { /* ignore */ }
      }
    }
    pausedContexts = [];
    for (var j = 0; j < contexts.length; j++) {
      if (contexts[j].state === 'running') {
        try { contexts[j].suspend(); pausedContexts.push(contexts[j]); } catch (e) { /* ignore */ }
      }
    }
  }

  function resumeMedia() {
    for (var i = 0; i < pausedMedia.length; i++) {
      try { pausedMedia[i].play().catch(function () {}); } catch (e) { /* ignore */ }
    }
    pausedMedia = [];
    for (var j = 0; j < pausedContexts.length; j++) {
      try { pausedContexts[j].resume(); } catch (e) { /* ignore */ }
    }
    pausedContexts = [];
  }

  function setPaused(next) {
    next = !!next;
    if (next === paused) return;

    if (next) {
      paused = true;
      pausedAt = nativeNow();
      pauseMedia();
      return;
    }

    offset += nativeNow() - pausedAt;
    paused = false;
    resumeMedia();

    // Restart every parked animation loop; each schedules its next frame.
    var frames = Array.from(parked.values());
    parked.clear();
    for (var i = 0; i < frames.length; i++) nativeRAF(frames[i]);

    var timers = queuedTimeouts;
    queuedTimeouts = [];
    for (var j = 0; j < timers.length; j++) timers[j]();
  }

  window.mgcPause = setPaused;

  window.addEventListener('message', function (event) {
    var data = event.data;
    if (data && data.type === 'mgc-pause') setPaused(data.paused);
  });
})();
