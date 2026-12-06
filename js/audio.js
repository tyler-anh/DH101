/* ==========================================================================
   Procedural Cinematic Ambient Soundtrack Engine (Web Audio API)
   Zero network audio overhead (0 KB) • Seamless across SPA route transitions
   ========================================================================== */
window.DH101 = window.DH101 || {};

window.DH101.AudioEngine = (() => {
  const TRACKS = {
    orbital: {
      name: "Orbital Drift",
      chordDuration: 7.5,
      chords: [
        [146.83, 220.0, 261.63, 329.63, 440.0], // Dm9
        [116.54, 174.61, 220.0, 293.66, 349.23], // Bbmaj7
        [174.61, 220.0, 261.63, 329.63, 392.0], // Fmaj9
        [130.81, 196.0, 261.63, 293.66, 392.0]  // Csus2
      ],
      sparkleNotes: [587.33, 659.25, 880.0, 1046.5, 783.99],
      filterBase: 540,
      wave: "sine"
    },
    archive: {
      name: "Deep Archive",
      chordDuration: 8.5,
      chords: [
        [130.81, 196.0, 233.08, 293.66, 392.0], // Cm9
        [103.83, 155.56, 196.0, 261.63, 311.13], // Abmaj7
        [155.56, 196.0, 233.08, 293.66, 349.23], // Ebmaj9
        [116.54, 174.61, 233.08, 261.63, 349.23]  // Bbsus2
      ],
      sparkleNotes: [523.25, 587.33, 783.99, 932.33, 698.46],
      filterBase: 440,
      wave: "triangle"
    },
    solaris: {
      name: "Solaris Pulse",
      chordDuration: 6.2,
      chords: [
        [164.81, 246.94, 293.66, 369.99, 493.88], // Em9
        [130.81, 196.0, 246.94, 329.63, 392.0],   // Cmaj7
        [196.0, 246.94, 293.66, 369.99, 440.0],   // Gmaj9
        [146.83, 220.0, 293.66, 329.66, 440.0]    // Dsus2
      ],
      sparkleNotes: [659.25, 739.99, 987.77, 1174.66, 880.0],
      filterBase: 660,
      wave: "sine"
    }
  };

  let ctx = null;
  let masterGain = null;
  let padFilter = null;
  let delayNode = null;
  let delayFeedback = null;
  let isPlaying = false;
  let userMuted = false;
  let currentTrackKey = "orbital";
  let volume = 0.24;
  let chordIndex = 0;
  let chordTimer = null;
  let sparkleTimer = null;
  let activeNodes = [];
  let listenersAttached = false;
  const subscribers = new Set();

  function notify() {
    const state = getState();
    subscribers.forEach((cb) => {
      try { cb(state); } catch (_) { /* ignore */ }
    });
  }

  function ensureContext() {
    if (ctx) return ctx;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;

    ctx = new AudioCtx();
    masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);

    padFilter = ctx.createBiquadFilter();
    padFilter.type = "lowpass";
    padFilter.frequency.setValueAtTime(TRACKS[currentTrackKey].filterBase, ctx.currentTime);
    padFilter.Q.setValueAtTime(0.7, ctx.currentTime);

    // Subtle slow breathing LFO on the filter cutoff
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.type = "sine";
    lfo.frequency.setValueAtTime(0.08, ctx.currentTime);
    lfoGain.gain.setValueAtTime(160, ctx.currentTime);
    lfo.connect(lfoGain);
    lfoGain.connect(padFilter.frequency);
    lfo.start();

    // Warm spatial echo loop
    delayNode = ctx.createDelay(2.0);
    delayNode.delayTime.setValueAtTime(0.42, ctx.currentTime);
    delayFeedback = ctx.createGain();
    delayFeedback.gain.setValueAtTime(0.32, ctx.currentTime);

    const delayFilter = ctx.createBiquadFilter();
    delayFilter.type = "lowpass";
    delayFilter.frequency.setValueAtTime(1100, ctx.currentTime);

    padFilter.connect(masterGain);
    padFilter.connect(delayNode);
    delayNode.connect(delayFilter);
    delayFilter.connect(delayFeedback);
    delayFeedback.connect(delayNode);
    delayFilter.connect(masterGain);

    masterGain.connect(ctx.destination);
    return ctx;
  }

  function playChord() {
    if (!ctx || !isPlaying) return;
    const track = TRACKS[currentTrackKey];
    const chord = track.chords[chordIndex % track.chords.length];
    chordIndex = (chordIndex + 1) % track.chords.length;

    const now = ctx.currentTime;
    const dur = track.chordDuration;

    chord.forEach((freq, i) => {
      const oscA = ctx.createOscillator();
      const oscB = ctx.createOscillator();
      const voiceGain = ctx.createGain();

      oscA.type = i === 0 ? "sine" : track.wave;
      oscB.type = "sine";

      // Gentle detune creates lush cinematic choir/pad warmth
      oscA.frequency.setValueAtTime(freq, now);
      oscB.frequency.setValueAtTime(freq * 1.0035, now);

      const peak = i === 0 ? 0.11 : 0.055;
      voiceGain.gain.setValueAtTime(0.0001, now);
      voiceGain.gain.linearRampToValueAtTime(peak, now + 2.2);
      voiceGain.gain.setValueAtTime(peak * 0.85, now + dur - 2.4);
      voiceGain.gain.exponentialRampToValueAtTime(0.0001, now + dur + 0.6);

      oscA.connect(voiceGain);
      oscB.connect(voiceGain);
      voiceGain.connect(padFilter);

      oscA.start(now);
      oscB.start(now);
      oscA.stop(now + dur + 0.7);
      oscB.stop(now + dur + 0.7);

      activeNodes.push(oscA, oscB);
    });

    if (activeNodes.length > 40) {
      activeNodes = activeNodes.slice(-20);
    }

    chordTimer = window.setTimeout(playChord, (dur - 1.1) * 1000);
  }

  function scheduleSparkle() {
    if (!ctx || !isPlaying) return;
    const track = TRACKS[currentTrackKey];
    const note = track.sparkleNotes[Math.floor(Math.random() * track.sparkleNotes.length)];
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(note, now);

    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.032, now + 0.08);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 3.4);

    osc.connect(g);
    g.connect(delayNode);
    g.connect(masterGain);

    osc.start(now);
    osc.stop(now + 3.6);

    const nextWait = 2600 + Math.random() * 3400;
    sparkleTimer = window.setTimeout(scheduleSparkle, nextWait);
  }

  function startPlayback(fromUserGesture = true) {
    if (userMuted && !fromUserGesture) return false;
    const audioCtx = ensureContext();
    if (!audioCtx) return false;

    if (audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }

    if (isPlaying) return true;
    userMuted = false;
    isPlaying = true;
    try { sessionStorage.setItem("dh101_audio_muted", "0"); } catch (_) {}

    const now = audioCtx.currentTime;
    masterGain.gain.cancelScheduledValues(now);
    masterGain.gain.setValueAtTime(Math.max(masterGain.gain.value, 0.0001), now);
    masterGain.gain.linearRampToValueAtTime(volume, now + 1.6);

    padFilter.frequency.setTargetAtTime(TRACKS[currentTrackKey].filterBase, now, 0.5);
    playChord();
    sparkleTimer = window.setTimeout(scheduleSparkle, 1200);
    notify();
    return true;
  }

  function pausePlayback(manual = true) {
    if (manual) {
      userMuted = true;
      try { sessionStorage.setItem("dh101_audio_muted", "1"); } catch (_) {}
    }
    window.clearTimeout(chordTimer);
    window.clearTimeout(sparkleTimer);
    isPlaying = false;
    if (ctx && masterGain) {
      const now = ctx.currentTime;
      masterGain.gain.cancelScheduledValues(now);
      masterGain.gain.setTargetAtTime(0.0001, now, 0.25);
    }
    notify();
  }

  function toggle() {
    if (isPlaying) {
      pausePlayback(true);
    } else {
      userMuted = false;
      startPlayback(true);
    }
  }

  function setVolume(val) {
    volume = Math.max(0, Math.min(0.6, Number(val)));
    if (ctx && masterGain && isPlaying) {
      masterGain.gain.setTargetAtTime(volume, ctx.currentTime, 0.1);
    }
    notify();
  }

  function setTrack(trackKey) {
    if (!TRACKS[trackKey] || trackKey === currentTrackKey) return;
    currentTrackKey = trackKey;
    chordIndex = 0;
    if (isPlaying) {
      window.clearTimeout(chordTimer);
      window.clearTimeout(sparkleTimer);
      if (ctx && padFilter) {
        padFilter.frequency.setTargetAtTime(TRACKS[currentTrackKey].filterBase, ctx.currentTime, 0.6);
      }
      playChord();
      sparkleTimer = window.setTimeout(scheduleSparkle, 900);
    }
    notify();
  }

  function armAutoStart() {
    if (listenersAttached) return;
    listenersAttached = true;

    try {
      userMuted = sessionStorage.getItem("dh101_audio_muted") === "1";
    } catch (_) {
      userMuted = false;
    }

    const unlockHandler = (e) => {
      // Do not hijack explicit mute/pause clicks
      if (e.target && e.target.closest && e.target.closest("[data-audio-ignore-autostart]")) {
        return;
      }
      if (!userMuted && !isPlaying) {
        startPlayback(false);
      }
      window.removeEventListener("pointerdown", unlockHandler);
      window.removeEventListener("keydown", keyUnlockHandler);
    };

    const keyUnlockHandler = (e) => {
      if (e.key === "Tab" || e.key === "Shift" || e.key === "Escape") return;
      unlockHandler(e);
    };

    window.addEventListener("pointerdown", unlockHandler, { passive: true });
    window.addEventListener("keydown", keyUnlockHandler, { passive: true });
  }

  function getState() {
    return {
      isPlaying,
      userMuted,
      trackKey: currentTrackKey,
      trackName: TRACKS[currentTrackKey].name,
      volume,
      tracks: Object.entries(TRACKS).map(([key, t]) => ({ key, name: t.name }))
    };
  }

  function subscribe(fn) {
    subscribers.add(fn);
    fn(getState());
    return () => subscribers.delete(fn);
  }

  return {
    armAutoStart,
    startPlayback,
    pausePlayback,
    toggle,
    setVolume,
    setTrack,
    getState,
    subscribe
  };
})();
