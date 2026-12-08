;(() => {
/**
 * Bidyut Innovation splash — synthesised techno soundtrack (Web Audio API).
 * No audio files: everything is generated in the browser.
 *
 * 130 BPM in A minor (Am – F – C – G). The bar grid is aligned so the DROP
 * lands exactly on the lightning strike (2.3 s):
 *   0 – 0.45 s   pad swells in, logo shimmer
 *   bar 1        build-up: filter opens, 16th hats rise, snare roll speeds up, noise riser
 *   2.3 s        DROP: impact + crash, four-on-the-floor kick, claps, offbeat bass,
 *                16th arpeggio with echo, pad pumping with the kick (sidechain)
 *   ready        chord stab + bright arpeggio ("SYSTEM READY")
 *   exit         downlifter whoosh, final impact, everything fades
 *
 * Browsers allow audio only after a user gesture, so the controller calls
 * enable() from a tap / click / key press. All timing is on the splash clock,
 * so enabling mid-sequence joins in sync and skips what is already past.
 */

const BPM = 130;
const BEAT = 60 / BPM; // 0.4615 s
const S16 = BEAT / 4; // one 16th note
const DROP = 2.3; // seconds from splash start = the lightning strike
const GRID0 = DROP - 4 * BEAT; // bar 1 (the build-up) starts here
const SPLIT = 'A F C G'; // chord per bar from the drop onward
const CHORDS = {
  A: { bass: 55, arp: [440, 523.25, 659.25, 880], pad: [220, 261.63, 329.63, 392] },
  F: { bass: 43.65, arp: [349.23, 440, 523.25, 698.46], pad: [174.61, 220, 261.63, 329.63] },
  C: { bass: 65.41, arp: [523.25, 659.25, 783.99, 1046.5], pad: [261.63, 329.63, 392, 493.88] },
  G: { bass: 49, arp: [392, 493.88, 587.33, 783.99], pad: [196, 246.94, 293.66, 392] },
};
const ARP_ORDER = [0, 1, 2, 3, 2, 1, 2, 3, 0, 2, 1, 3, 2, 3, 1, 2];

window.createSplashSound = function createSplashSound({ t0, musicSrc } = {}) {
  const AC = typeof window !== 'undefined' && (window.AudioContext || window.webkitAudioContext);
  let ctx = null;
  let master = null;
  let duck = null; // sidechain bus (bass + pad), pumped by the kick
  let echo = null; // tempo-synced delay send for the arp
  let noiseBuf = null;
  let started = false;
  let muted = false;
  let stopped = false;
  let timer = 0;
  let nextStep = 0;
  let pad = null;

  const elapsed = () => (performance.now() - t0) / 1000;
  const at = (splashT) => ctx.currentTime + (splashT - elapsed()); // splash time → audio time

  /* ---------- instruments ---------- */
  const env = (g, time, peak, attack, dur) => {
    g.gain.setValueAtTime(0.0001, time);
    g.gain.exponentialRampToValueAtTime(peak, time + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, time + dur);
  };

  const tone = (time, freq, dur, o = {}) => {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = o.type || 'sine';
    osc.frequency.setValueAtTime(freq, time);
    if (o.to) osc.frequency.exponentialRampToValueAtTime(o.to, time + (o.glide || dur));
    if (o.detune) osc.detune.value = o.detune;
    env(g, time, o.gain ?? 0.15, o.attack ?? 0.005, dur);
    let node = osc;
    if (o.lp) {
      const f = ctx.createBiquadFilter();
      f.type = 'lowpass';
      f.Q.value = o.q ?? 1;
      f.frequency.setValueAtTime(o.lp, time);
      if (o.lpTo) f.frequency.exponentialRampToValueAtTime(o.lpTo, time + (o.lpTime || dur));
      osc.connect(f);
      node = f;
    }
    node.connect(g).connect(o.out || master);
    if (o.send) g.connect(o.send);
    osc.start(time);
    osc.stop(time + dur + 0.05);
  };

  const noise = (time, dur, o = {}) => {
    const src = ctx.createBufferSource();
    src.buffer = noiseBuf;
    const f = ctx.createBiquadFilter();
    f.type = o.filter || 'bandpass';
    f.Q.value = o.q ?? 1;
    f.frequency.setValueAtTime(o.freq ?? 1000, time);
    if (o.to) f.frequency.exponentialRampToValueAtTime(o.to, time + dur);
    const g = ctx.createGain();
    env(g, time, o.gain ?? 0.2, o.attack ?? 0.002, dur);
    src.connect(f).connect(g).connect(o.out || master);
    src.start(time, Math.random() * 1.5);
    src.stop(time + dur + 0.05);
  };

  const kick = (t) => {
    tone(t, 160, 0.32, { to: 42, glide: 0.11, gain: 0.95, attack: 0.002 });
    tone(t, 2600, 0.012, { type: 'square', gain: 0.06, attack: 0.001 }); // click
    // sidechain pump on bass + pad
    duck.gain.cancelScheduledValues(t);
    duck.gain.setValueAtTime(0.22, t);
    duck.gain.setTargetAtTime(1, t + 0.03, 0.07);
  };
  const clap = (t, g = 0.28) => {
    [0, 0.012, 0.024].forEach((d) => noise(t + d, 0.09, { freq: 1500, q: 1.2, gain: g * 0.6 }));
    noise(t + 0.03, 0.22, { freq: 1400, q: 0.9, gain: g * 0.5 });
  };
  const snare = (t, g) => {
    noise(t, 0.12, { freq: 1900, q: 0.8, gain: g });
    tone(t, 220, 0.08, { to: 150, gain: g * 0.5, type: 'triangle' });
  };
  const hat = (t, g = 0.06, open = false) => noise(t, open ? 0.22 : 0.035, { filter: 'highpass', freq: 8000, gain: g });
  const bass = (t, f) =>
    tone(t, f, S16 * 1.7, { type: 'sawtooth', gain: 0.22, lp: 900, lpTo: 160, lpTime: S16 * 1.6, q: 6, out: duck });
  const pluck = (t, f, g = 0.06, cutoff = 4200) =>
    tone(t, f, 0.16, { type: 'square', gain: g, lp: cutoff, lpTo: 500, lpTime: 0.14, q: 4, send: echo });

  /* pad: Am → chords follow the progression, through the sidechain bus */
  const startPad = (time) => {
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.Q.value = 3;
    lp.frequency.setValueAtTime(320, time);
    const out = ctx.createGain();
    out.gain.setValueAtTime(0.0001, time);
    out.gain.exponentialRampToValueAtTime(0.09, time + 1.2);
    lp.connect(out).connect(duck);
    const voices = CHORDS.A.pad.flatMap((f) =>
      [-9, 9].map((cents) => {
        const o = ctx.createOscillator();
        o.type = 'sawtooth';
        o.frequency.setValueAtTime(f, time);
        o.detune.value = cents;
        o.connect(lp);
        o.start(time);
        return o;
      }),
    );
    return {
      lp,
      out,
      setChord(name, t) {
        const fs = CHORDS[name].pad;
        voices.forEach((o, i) => o.frequency.setTargetAtTime(fs[Math.floor(i / 2)], t, 0.02));
      },
      stop(t, fade = 0.8) {
        out.gain.setTargetAtTime(0.0001, t, fade / 4);
        voices.forEach((o) => o.stop(t + fade + 0.3));
      },
    };
  };

  /* ---------- the sequencer (16th-note steps on the splash clock) ---------- */
  const playStep = (k, t) => {
    const T = GRID0 + k * S16; // splash time of this step
    const inBeat = k % 4;
    if (T < DROP - 1e-3) {
      // ---- build-up bar ----
      const p = k / 16; // 0 → 1 across the bar
      hat(t, 0.015 + 0.05 * p);
      if (k >= 4) pluck(t, CHORDS.A.arp[ARP_ORDER[k % 16]], 0.03 + 0.03 * p, 900 + 3000 * p);
      const roll = k < 8 ? inBeat === 0 : k < 12 ? inBeat % 2 === 0 : true; // quarters → 8ths → 16ths
      if (roll) snare(t, 0.06 + 0.16 * p);
      return;
    }
    // ---- groove after the drop ----
    const j = k - 16; // step index since the drop
    const bar = Math.floor(j / 16);
    const chord = SPLIT.split(' ')[bar % 4];
    if (j % 16 === 0) pad.setChord(chord, t);
    if (inBeat === 0) kick(t);
    if (j % 8 === 4) clap(t);
    if (inBeat === 2) {
      hat(t, 0.07, j % 16 === 14);
      bass(t, CHORDS[chord].bass);
    } else hat(t, 0.025);
    if (inBeat === 3) bass(t, CHORDS[chord].bass * 2); // octave bounce
    pluck(t, CHORDS[chord].arp[ARP_ORDER[j % 16]], 0.055);
  };

  const scheduler = () => {
    if (stopped || !ctx) return;
    const horizon = ctx.currentTime + 0.14;
    for (;;) {
      const T = GRID0 + nextStep * S16;
      const t = at(T);
      if (t > horizon) break;
      if (t >= ctx.currentTime - 0.01) playStep(nextStep, Math.max(t, ctx.currentTime));
      nextStep += 1;
    }
  };

  /* ---------- one-shot cues (UI + story moments) ---------- */
  const CUES = [
    // HUD corners snap in
    ...[0.15, 0.21, 0.27, 0.33].map((t) => [t, (x) => tone(x, 2637, 0.03, { type: 'square', gain: 0.03 })]),
    // logo resolves: glassy shimmer (E6 + B6)
    [0.1, (x) => { tone(x, 1318.5, 1.1, { type: 'triangle', gain: 0.045, attack: 0.35 }); tone(x, 1975.5, 1.1, { gain: 0.03, attack: 0.45 }); }],
    // noise riser through the build-up
    [GRID0, (x) => noise(x, DROP - GRID0, { freq: 350, to: 6500, q: 1.6, gain: 0.16, attack: DROP - GRID0 - 0.05 })],
    // pad filter opens during the build
    [GRID0, (x) => { if (pad) { pad.lp.frequency.setValueAtTime(320, x); pad.lp.frequency.exponentialRampToValueAtTime(2600, x + (DROP - GRID0)); } }],
    // logo glide whoosh
    [1.05, (x) => noise(x, 0.8, { freq: 600, to: 3000, q: 2.5, gain: 0.07, attack: 0.25 })],
    // robot materialises: rising scanner
    [1.3, (x) => tone(x, 330, 1.0, { to: 1320, gain: 0.035, attack: 0.2, type: 'triangle' })],
    // glitch stutter on the title
    ...[[2.22, 880], [2.25, 1318.5], [2.28, 659.25]].map(([t, f]) => [t, (x) => tone(x, f, 0.03, { type: 'square', gain: 0.04 })]),
    // THE DROP = the lightning strike: crack, crash, sub boom
    [DROP, (x) => {
      noise(x, 0.3, { filter: 'highpass', freq: 1800, gain: 0.38, attack: 0.002 });
      noise(x + 0.08, 0.2, { filter: 'highpass', freq: 2600, gain: 0.22 });
      noise(x, 1.6, { filter: 'highpass', freq: 5000, gain: 0.16, attack: 0.004 }); // crash cymbal
      tone(x, 110, 1.4, { to: 30, gain: 0.5, attack: 0.003 }); // sub boom
    }],
    // boot log: typing ticks + [OK] beeps (A6, in key)
    ...Array.from({ length: 5 }, (_, i) => 2 + i * 0.32).flatMap((t) => [
      ...Array.from({ length: 6 }, (_, n) => [t + n * 0.055, (x) => noise(x, 0.015, { filter: 'highpass', freq: 5000, gain: 0.035 })]),
      [t + 0.35, (x) => tone(x, 1760, 0.06, { gain: 0.045 })],
    ]),
    // callouts lock on (E5 → A5)
    ...[2.8, 3.02, 3.24].map((t) => [t, (x) => { tone(x, 659.25, 0.05, { type: 'triangle', gain: 0.05 }); tone(x + 0.06, 880, 0.07, { type: 'triangle', gain: 0.05 }); }]),
    // all systems online
    [3.7, (x) => { tone(x, 1318.5, 0.1, { type: 'triangle', gain: 0.05 }); tone(x + 0.1, 1760, 0.18, { type: 'triangle', gain: 0.05 }); }],
  ];

  const scheduleCues = () => {
    const e = elapsed();
    CUES.forEach(([t, play]) => {
      if (t >= e - 0.02) play(at(t));
    });
  };

  const startMusicFile = async (time) => {
    try {
      const res = await fetch(musicSrc);
      const buf = await ctx.decodeAudioData(await res.arrayBuffer());
      const src = ctx.createBufferSource();
      src.buffer = buf;
      src.loop = true;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, time);
      g.gain.exponentialRampToValueAtTime(0.6, time + 1.2);
      src.connect(g).connect(master);
      src.start(Math.max(time, ctx.currentTime));
      pad = {
        lp: ctx.createBiquadFilter(),
        setChord() {},
        stop(t, fade = 0.8) {
          g.gain.setTargetAtTime(0.0001, t, fade / 4);
          src.stop(t + fade + 0.3);
        },
      };
    } catch {
      /* file missing: carry on with the effects only */
    }
  };

  /* ---------- public API ---------- */
  return {
    get supported() {
      return !!AC;
    },
    get running() {
      return !!ctx && ctx.state === 'running' && !muted;
    },
    /** Call from a user gesture. Resolves true if audio is running. */
    async enable() {
      if (!AC) return false;
      try {
        if (!ctx) {
          ctx = new AC();
          const comp = ctx.createDynamicsCompressor();
          comp.threshold.value = -12;
          comp.ratio.value = 8;
          comp.attack.value = 0.003;
          comp.release.value = 0.12;
          master = ctx.createGain();
          master.gain.value = 0.42;
          master.connect(comp).connect(ctx.destination);
          duck = ctx.createGain();
          duck.connect(master);
          // tempo-synced echo (dotted 8th) for the arp
          echo = ctx.createDelay(1);
          echo.delayTime.value = S16 * 3;
          const fb = ctx.createGain();
          fb.gain.value = 0.32;
          const tone_ = ctx.createBiquadFilter();
          tone_.type = 'lowpass';
          tone_.frequency.value = 2400;
          const wet = ctx.createGain();
          wet.gain.value = 0.5;
          echo.connect(tone_).connect(fb).connect(echo);
          tone_.connect(wet).connect(master);
          noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
          const d = noiseBuf.getChannelData(0);
          for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
        }
        if (ctx.state !== 'running') await ctx.resume();
        if (ctx.state !== 'running') return false;
        muted = false;
        master.gain.cancelScheduledValues(ctx.currentTime);
        master.gain.setTargetAtTime(0.42, ctx.currentTime, 0.05);
        if (!started) {
          started = true;
          const now = ctx.currentTime + 0.02;
          if (musicSrc) startMusicFile(now);
          else pad = startPad(now);
          scheduleCues();
          if (!musicSrc) {
            nextStep = Math.max(0, Math.ceil((elapsed() - GRID0) / S16));
            scheduler();
            timer = window.setInterval(scheduler, 25);
          }
        }
        return true;
      } catch {
        return false;
      }
    },
    /** Offline rendering / testing: schedule every beat step up to splash time T. */
    scheduleUntil(T) {
      if (!ctx) return;
      clearInterval(timer);
      while (GRID0 + nextStep * S16 <= T) {
        playStep(nextStep, Math.max(0, at(GRID0 + nextStep * S16)));
        nextStep += 1;
      }
    },
    mute() {
      muted = true;
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
      if (ctx && master) master.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.05);
    },
    /** "SYSTEM READY": chord stab + bright arpeggio */
    ready(delay = 0) {
      if (!this.running) return;
      const t = ctx.currentTime + 0.01 + delay;
      [220, 261.63, 329.63, 493.88, 659.25].forEach((f) =>
        tone(t, f, 0.5, { type: 'sawtooth', gain: 0.045, lp: 4200, lpTo: 600, lpTime: 0.45, q: 3 }),
      );
      [880, 1046.5, 1318.5, 1760].forEach((f, i) => tone(t + 0.05 + i * S16 * 0.5, f, 0.28, { type: 'triangle', gain: 0.06, send: echo }));
    },
    /** Spoken welcome (Web Speech API); the music dips while the voice talks. */
    speak(text) {
      if (!this.running || !text || !('speechSynthesis' in window)) return;
      try {
        const synth = window.speechSynthesis;
        const u = new SpeechSynthesisUtterance(text);
        const voices = synth.getVoices();
        u.voice =
          voices.find((v) => /en-IN/i.test(v.lang)) ||
          voices.find((v) => /en-GB/i.test(v.lang) && /google|male|daniel/i.test(v.name)) ||
          voices.find((v) => /^en/i.test(v.lang)) ||
          null;
        u.lang = (u.voice && u.voice.lang) || 'en-IN';
        u.rate = 0.95;
        u.pitch = 0.8;
        u.volume = 1;
        const level = (v) => {
          if (ctx && master && !muted) master.gain.setTargetAtTime(v, ctx.currentTime, 0.12);
        };
        u.onstart = () => level(0.2); // duck the beat under the voice
        u.onend = () => level(0.42);
        u.onerror = () => level(0.42);
        synth.cancel();
        synth.speak(u);
      } catch {
        /* no voice available: the music still plays */
      }
    },
    /** exit: downlifter + final impact, beat stops, everything fades */
    exit(delay = 0) {
      if (!this.running) return;
      const t = ctx.currentTime + 0.01 + delay;
      stopped = true;
      clearInterval(timer);
      noise(t + 0.05, 0.8, { freq: 300, to: 6000, q: 1.4, gain: 0.12, attack: 0.3 });
      noise(t + 0.85, 1.1, { filter: 'highpass', freq: 5200, gain: 0.12 });
      tone(t + 0.85, 120, 1.1, { to: 30, gain: 0.4, attack: 0.003 });
      if (pad) pad.stop(t + 0.85, 1);
    },
    destroy() {
      stopped = true;
      clearInterval(timer);
      if (!ctx) return;
      const c = ctx;
      try {
        master.gain.setTargetAtTime(0.0001, c.currentTime, 0.2);
      } catch {
        /* ignore */
      }
      setTimeout(() => c.close().catch(() => {}), 1200);
      ctx = null;
    },
  };
}
})()
