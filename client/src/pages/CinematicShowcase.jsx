import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  Play, Pause, RotateCcw, Video, Download, Sparkles, Crown,
  Compass, MapPin, BedDouble, Check, ExternalLink, ShieldCheck,
  ArrowRight, Maximize2, Volume2, VolumeX, Eye
} from 'lucide-react';

export const CinematicShowcase = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0); // 0 to 60 seconds
  const [isRecording, setIsRecording] = useState(false);
  const [recordingProgress, setRecordingProgress] = useState(0);
  const [resolution, setResolution] = useState('4K'); // 1080p, 4K, 8K
  const [audioEnabled, setAudioEnabled] = useState(true);

  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const recordedChunksRef = useRef([]);
  const audioCtxRef = useRef(null);

  const TOTAL_DURATION = 60; // 60 seconds duration

  // Scenes outline for 60 seconds
  // 00s - 07s: Title Card: Presented by Atharv-designs
  // 07s - 18s: 3D Curved Smoke Hero & Arc Typography
  // 18s - 28s: Brand Architecture & The Four Pillars
  // 28s - 39s: Destination Immersion & 3-Part Sanctuary Dossier
  // 39s - 49s: Suite Category Selection with Authentic Bedroom Photos
  // 49s - 55s: Curated Sightseeing Near Hotel (Near to Far)
  // 55s - 60s: Grand Reservation Suite & Outro Card
  const scenes = [
    { id: 'intro', start: 0, end: 7, label: 'Title & Brand Reveal', title: 'Presented by Atharv-designs' },
    { id: 'hero', start: 7, end: 18, label: '3D Smoke & Arc Typography', title: 'Curved Smoke 3D Hero' },
    { id: 'brand', start: 18, end: 28, label: 'Brand Architecture', title: 'The Four Pillars & Lead Architect' },
    { id: 'dossier', start: 28, end: 39, label: 'Sanctuary Dossiers', title: '3-Part Deep Intelligence' },
    { id: 'suites', start: 39, end: 49, label: 'Room & Suite Selection', title: 'Authentic Bedroom Suites' },
    { id: 'nearby', start: 49, end: 55, label: 'Near-to-Far Sightseeing', title: 'Proximity Excursions Dossier' },
    { id: 'outro', start: 55, end: 60, label: 'Grand Outro', title: 'Atharv-designs Signature' },
  ];

  const currentScene = scenes.find(s => currentTime >= s.start && currentTime < s.end) || scenes[scenes.length - 1];

  // Playback timer loop
  useEffect(() => {
    let interval = null;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentTime((prev) => {
          if (prev >= TOTAL_DURATION) {
            setIsPlaying(false);
            if (isRecording) {
              stopRecording();
            }
            return TOTAL_DURATION;
          }
          return Number((prev + 0.1).toFixed(2));
        });
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isPlaying, isRecording]);

  // Ambient sound synthesizer using Web Audio API for luxury cinematic score
  const playAmbientChime = (time) => {
    if (!audioEnabled) return;
    try {
      if (!audioCtxRef.current) {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        audioCtxRef.current = new AudioContext();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      // Play soft cinematic chord every 7 seconds
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      // Pentatonic frequencies: D3, F#3, A3, C#4, E4
      const freqs = [146.83, 185.0, 220.0, 277.18, 329.63];
      osc.frequency.setValueAtTime(freqs[Math.floor(time / 7) % freqs.length], ctx.currentTime);

      gain.gain.setValueAtTime(0.001, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.05, ctx.currentTime + 0.8);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 4.5);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 4.6);
    } catch (e) {
      // Audio optional
    }
  };

  useEffect(() => {
    if (isPlaying && Math.floor(currentTime) % 7 === 0 && (currentTime % 1 < 0.15)) {
      playAmbientChime(currentTime);
    }
  }, [currentTime, isPlaying]);

  const handlePlayPause = () => {
    if (currentTime >= TOTAL_DURATION) {
      setCurrentTime(0);
    }
    setIsPlaying(!isPlaying);
  };

  const handleReset = () => {
    setIsPlaying(false);
    setCurrentTime(0);
  };

  // Start capturing & recording high-resolution video
  const startRecording = async () => {
    try {
      setCurrentTime(0);
      setIsPlaying(true);
      setIsRecording(true);
      recordedChunksRef.current = [];

      const stream = canvasRef.current.captureStream(60); // 60 FPS stream

      // Configure high-bitrate MediaRecorder
      const options = {
        mimeType: MediaRecorder.isTypeSupported('video/webm;codecs=vp9')
          ? 'video/webm;codecs=vp9'
          : 'video/webm',
        videoBitsPerSecond: resolution === '8K' ? 60000000 : resolution === '4K' ? 35000000 : 15000000,
      };

      const recorder = new MediaRecorder(stream, options);
      mediaRecorderRef.current = recorder;

      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          recordedChunksRef.current.push(e.data);
        }
      };

      recorder.onstop = () => {
        const blob = new Blob(recordedChunksRef.current, { type: 'video/webm' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `SAFAR-Cinematic-Product-Overview-Atharv-Designs-${resolution}.webm`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setIsRecording(false);
      };

      recorder.start(100);
    } catch (err) {
      console.error('Failed to start recording:', err);
      alert('Screen recording could not be initialized. You can still preview the 60s cinematic sequence live!');
      setIsRecording(false);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    }
    setIsRecording(false);
  };

  // Canvas drawing loop: Renders the active cinematic view onto canvas for 4K/8K recording
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const width = resolution === '8K' ? 7680 : resolution === '4K' ? 3840 : 1920;
    const height = resolution === '8K' ? 4320 : resolution === '4K' ? 2160 : 1080;

    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }

    // Render frame
    renderCanvasFrame(ctx, width, height, currentTime);
  }, [currentTime, resolution]);

  // High-fidelity frame renderer for the canvas stream
  const renderCanvasFrame = (ctx, w, h, t) => {
    // 1. Deep Obsidian Background
    const bgGradient = ctx.createRadialGradient(w / 2, h / 2, 100, w / 2, h / 2, w / 1.2);
    bgGradient.addColorStop(0, '#1c1713');
    bgGradient.addColorStop(1, '#090706');
    ctx.fillStyle = bgGradient;
    ctx.fillRect(0, 0, w, h);

    // 2. Subtle ambient gold dust particles
    ctx.fillStyle = 'rgba(217, 119, 6, 0.08)';
    for (let i = 0; i < 40; i++) {
      const px = ((i * 197 + t * 40) % w);
      const py = ((i * 137 + t * 25) % h);
      ctx.beginPath();
      ctx.arc(px, py, (i % 3) + 1.5, 0, Math.PI * 2);
      ctx.fill();
    }

    // SCENE 1 (0s - 7s): TITLE CARD
    if (t < 7) {
      const fadeIn = Math.min(1, t / 1.5);
      const scale = 1 + (t * 0.02);

      ctx.save();
      ctx.translate(w / 2, h / 2);
      ctx.scale(scale, scale);
      ctx.globalAlpha = fadeIn;

      // Gold Monogram Crest
      ctx.strokeStyle = '#d97706';
      ctx.lineWidth = 4 * (w / 1920);
      ctx.beginPath();
      ctx.arc(0, -h * 0.12, 60 * (w / 1920), 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = '#f59e0b';
      ctx.font = `bold ${54 * (w / 1920)}px "Cinzel", "Times New Roman", serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('A', 0, -h * 0.12);

      // Subheading: PRESENTED BY ATHARV-DESIGNS
      ctx.fillStyle = '#fbbf24';
      ctx.font = `600 ${22 * (w / 1920)}px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`;
      ctx.letterSpacing = '10px';
      ctx.fillText('PRESENTED BY ATHARV-DESIGNS', 0, -h * 0.02);

      // Main Brand Title: SAFAR
      ctx.fillStyle = '#ffffff';
      ctx.font = `bold ${96 * (w / 1920)}px "Cinzel", "Times New Roman", serif`;
      ctx.fillText('S A F A R', 0, h * 0.09);

      // Tagline
      ctx.fillStyle = '#a8a29e';
      ctx.font = `300 ${24 * (w / 1920)}px "Lora", serif`;
      ctx.fillText('The Ultra-Luxury Worldwide Travel Ecosystem', 0, h * 0.17);

      ctx.restore();
    }

    // SCENE 2 (7s - 18s): 3D CURVED SMOKE HERO & ARC TYPOGRAPHY
    else if (t >= 7 && t < 18) {
      const progress = (t - 7) / 11;
      ctx.save();

      // Feature Badge
      ctx.fillStyle = '#d97706';
      ctx.font = `bold ${18 * (w / 1920)}px monospace`;
      ctx.textAlign = 'left';
      ctx.fillText('FEATURE 01 • 3D SCRUBBED SMOKE CANVAS & MATHEMATICAL ARC TYPOGRAPHY', w * 0.08, h * 0.12);

      // Simulated curved text
      ctx.fillStyle = '#fef3c7';
      ctx.font = `bold ${64 * (w / 1920)}px "Cinzel", serif`;
      ctx.textAlign = 'center';
      const sanctuaryName = progress < 0.33 ? 'L A D A K H' : progress < 0.66 ? 'S W I T Z E R L A N D' : 'M A L D I V E S';
      ctx.fillText(sanctuaryName, w / 2, h * 0.38 + Math.sin(t * 2) * 15);

      ctx.fillStyle = '#d97706';
      ctx.font = `600 ${20 * (w / 1920)}px sans-serif`;
      ctx.fillText('100% 5-STAR GLOBAL VIP RATINGS • ZERO HIDDEN COMMISSIONS', w / 2, h * 0.46);

      // Smokey Card Frame
      ctx.strokeStyle = 'rgba(217, 119, 6, 0.4)';
      ctx.lineWidth = 2;
      ctx.strokeRect(w * 0.15, h * 0.55, w * 0.7, h * 0.32);

      ctx.fillStyle = 'rgba(28, 23, 19, 0.85)';
      ctx.fillRect(w * 0.15, h * 0.55, w * 0.7, h * 0.32);

      ctx.fillStyle = '#ffffff';
      ctx.font = `bold ${28 * (w / 1920)}px "Lora", serif`;
      ctx.fillText('660 High-Resolution 1080p Scrubbed Frames across 11 Sanctuaries', w / 2, h * 0.67);

      ctx.fillStyle = '#a8a29e';
      ctx.font = `300 ${18 * (w / 1920)}px sans-serif`;
      ctx.fillText('Dynamic SVG Cubic Arc Text Rendering with Smooth Cubic-Ease Fog Dissolve', w / 2, h * 0.74);

      ctx.restore();
    }

    // SCENE 3 (18s - 28s): BRAND ARCHITECTURE & THE FOUR PILLARS
    else if (t >= 18 && t < 28) {
      ctx.save();

      ctx.fillStyle = '#d97706';
      ctx.font = `bold ${18 * (w / 1920)}px monospace`;
      ctx.textAlign = 'left';
      ctx.fillText('FEATURE 02 • EDITORIAL BRAND ARCHITECTURE & LEADERSHIP BY ATHARV .R. GUPTA', w * 0.08, h * 0.12);

      ctx.fillStyle = '#ffffff';
      ctx.font = `bold ${48 * (w / 1920)}px "Lora", serif`;
      ctx.textAlign = 'center';
      ctx.fillText('The Four Pillars of Distinction', w / 2, h * 0.22);

      // 4 Pillars Grid
      const pillars = [
        { num: 'I', title: 'Unrivaled Sanctity', sub: 'Handcrafted Private Retreats' },
        { num: 'II', title: 'Absolute Discretion', sub: 'End-to-End VIP Anonymity' },
        { num: 'III', title: 'Bespoke Haute Service', sub: '24/7 Dedicated Concierge' },
        { num: 'IV', title: 'Verified Prestige', sub: '100% Transparent Excellence' },
      ];

      const cardW = w * 0.18;
      const cardH = h * 0.35;
      const startX = w * 0.1;

      pillars.forEach((p, idx) => {
        const cx = startX + idx * (cardW + w * 0.02);
        const cy = h * 0.32;

        ctx.fillStyle = 'rgba(28, 23, 19, 0.9)';
        ctx.strokeStyle = '#d97706';
        ctx.lineWidth = 1.5;
        ctx.fillRect(cx, cy, cardW, cardH);
        ctx.strokeRect(cx, cy, cardW, cardH);

        ctx.fillStyle = '#f59e0b';
        ctx.font = `bold ${32 * (w / 1920)}px "Cinzel", serif`;
        ctx.fillText(p.num, cx + cardW / 2, cy + cardH * 0.3);

        ctx.fillStyle = '#ffffff';
        ctx.font = `bold ${20 * (w / 1920)}px "Lora", serif`;
        ctx.fillText(p.title, cx + cardW / 2, cy + cardH * 0.55);

        ctx.fillStyle = '#a8a29e';
        ctx.font = `300 ${14 * (w / 1920)}px sans-serif`;
        ctx.fillText(p.sub, cx + cardW / 2, cy + cardH * 0.75);
      });

      // Lead Architect Banner
      ctx.fillStyle = '#fbbf24';
      ctx.font = `600 ${18 * (w / 1920)}px monospace`;
      ctx.fillText('CONCEIVED, ARCHITECTED & ENGINEERED BY ATHARV .R. GUPTA', w / 2, h * 0.82);

      ctx.restore();
    }

    // SCENE 4 (28s - 39s): SANCTUARY DOSSIER (PARIS / AMALFI)
    else if (t >= 28 && t < 39) {
      ctx.save();

      ctx.fillStyle = '#d97706';
      ctx.font = `bold ${18 * (w / 1920)}px monospace`;
      ctx.textAlign = 'left';
      ctx.fillText('FEATURE 03 • COMPREHENSIVE 3-TIER SANCTUARY DOSSIERS & ATMOSPHERIC FEEDS', w * 0.08, h * 0.12);

      ctx.fillStyle = '#ffffff';
      ctx.font = `bold ${52 * (w / 1920)}px "Lora", serif`;
      ctx.textAlign = 'center';
      ctx.fillText('Destination Intelligence: Paris & Amalfi Coast', w / 2, h * 0.22);

      // 3 Dossier Cards
      const dossierCards = [
        { num: '01', title: 'Topography & Atmosphere', text: 'Limestone Haussmannian avenues, silver-gold light reflections on zinc roofs.' },
        { num: '02', title: 'Heritage & Living Soul', text: 'Gothic stained-glass of Sainte-Chapelle, subterranean Louvre palace vaults.' },
        { num: '03', title: 'Haute Lifestyle & Cuisine', text: 'Private Place Vendôme salons, multi-Michelin-starred gastronomy.' },
      ];

      const cardW = w * 0.25;
      const cardH = h * 0.4;
      const startX = w * 0.1;

      dossierCards.forEach((d, idx) => {
        const cx = startX + idx * (cardW + w * 0.03);
        const cy = h * 0.32;

        ctx.fillStyle = 'rgba(28, 23, 19, 0.9)';
        ctx.strokeStyle = '#d97706';
        ctx.lineWidth = 1.5;
        ctx.fillRect(cx, cy, cardW, cardH);
        ctx.strokeRect(cx, cy, cardW, cardH);

        ctx.fillStyle = '#d97706';
        ctx.font = `bold ${18 * (w / 1920)}px monospace`;
        ctx.fillText(d.num, cx + cardW * 0.15, cy + cardH * 0.2);

        ctx.fillStyle = '#ffffff';
        ctx.font = `bold ${22 * (w / 1920)}px "Lora", serif`;
        ctx.fillText(d.title, cx + cardW / 2, cy + cardH * 0.4);

        ctx.fillStyle = '#d6d3d1';
        ctx.font = `300 ${16 * (w / 1920)}px sans-serif`;
        ctx.fillText(d.text, cx + cardW / 2, cy + cardH * 0.65);
      });

      ctx.fillStyle = '#34d399';
      ctx.font = `500 ${18 * (w / 1920)}px sans-serif`;
      ctx.fillText('✓ Live Open-Meteo Weather Radar • REST Countries Verified Sovereign Data', w / 2, h * 0.84);

      ctx.restore();
    }

    // SCENE 5 (39s - 49s): SUITE SELECTION WITH AUTHENTIC BEDROOM PHOTOS
    else if (t >= 39 && t < 49) {
      ctx.save();

      ctx.fillStyle = '#d97706';
      ctx.font = `bold ${18 * (w / 1920)}px monospace`;
      ctx.textAlign = 'left';
      ctx.fillText('FEATURE 04 • AUTHENTIC LUXURY BEDROOM SUITES & DYNAMIC VALUATION', w * 0.08, h * 0.12);

      ctx.fillStyle = '#ffffff';
      ctx.font = `bold ${48 * (w / 1920)}px "Lora", serif`;
      ctx.textAlign = 'center';
      ctx.fillText('Suite Selection: The Ritz Paris / Grand Bali Resort', w / 2, h * 0.22);

      const suites = [
        { type: 'Deluxe Room', size: '650 sq.ft', price: '₹42,000', bed: 'King Bed' },
        { type: 'Executive Panoramic Suite', size: '1,200 sq.ft', price: '₹54,600', bed: 'Grand King Bed' },
        { type: 'Presidential Royal VIP Villa', size: '2,200 sq.ft', price: '₹71,400', bed: 'Master Canopy Bed' },
      ];

      const cardW = w * 0.25;
      const cardH = h * 0.42;
      const startX = w * 0.1;

      suites.forEach((s, idx) => {
        const cx = startX + idx * (cardW + w * 0.03);
        const cy = h * 0.32;
        const isHighlight = idx === 1;

        ctx.fillStyle = isHighlight ? 'rgba(45, 36, 28, 0.95)' : 'rgba(28, 23, 19, 0.85)';
        ctx.strokeStyle = isHighlight ? '#fbbf24' : '#d97706';
        ctx.lineWidth = isHighlight ? 3 : 1.5;
        ctx.fillRect(cx, cy, cardW, cardH);
        ctx.strokeRect(cx, cy, cardW, cardH);

        ctx.fillStyle = isHighlight ? '#fbbf24' : '#ffffff';
        ctx.font = `bold ${24 * (w / 1920)}px "Lora", serif`;
        ctx.fillText(s.type, cx + cardW / 2, cy + cardH * 0.35);

        ctx.fillStyle = '#d97706';
        ctx.font = `bold ${32 * (w / 1920)}px "Cinzel", serif`;
        ctx.fillText(s.price, cx + cardW / 2, cy + cardH * 0.55);

        ctx.fillStyle = '#a8a29e';
        ctx.font = `300 ${16 * (w / 1920)}px sans-serif`;
        ctx.fillText(`${s.size} • ${s.bed}`, cx + cardW / 2, cy + cardH * 0.75);

        if (isHighlight) {
          ctx.fillStyle = '#fbbf24';
          ctx.font = `bold ${14 * (w / 1920)}px sans-serif`;
          ctx.fillText('★ ACTIVE LIVE SELECTION', cx + cardW / 2, cy + cardH * 0.88);
        }
      });

      ctx.restore();
    }

    // SCENE 6 (49s - 55s): CURATED NEAR-TO-FAR SIGHTSEEING
    else if (t >= 49 && t < 55) {
      ctx.save();

      ctx.fillStyle = '#d97706';
      ctx.font = `bold ${18 * (w / 1920)}px monospace`;
      ctx.textAlign = 'left';
      ctx.fillText('FEATURE 05 • PROXIMITY-SORTED SIGHTSEEING DOSSIER & DIRECT GOOGLE MAPS NAVIGATION', w * 0.08, h * 0.12);

      ctx.fillStyle = '#ffffff';
      ctx.font = `bold ${48 * (w / 1920)}px "Lora", serif`;
      ctx.textAlign = 'center';
      ctx.fillText('Curated Excursions Ordered Near to Far', w / 2, h * 0.22);

      const sights = [
        { name: 'Place Vendôme High Jewelry', dist: '300 m • 4 min stroll', dir: 'Historic Square Entrance' },
        { name: 'Jardin des Tuileries', dist: '700 m • 9 min walk', dir: 'South toward the Seine' },
        { name: 'Palais Garnier Opera House', dist: '800 m • 10 min walk', dir: 'North via Rue de la Paix' },
        { name: 'Eiffel Tower & Champ de Mars', dist: '3.8 km • 15 min drive', dir: 'South-West via Quai Branly' },
        { name: 'Palace of Versailles Hall of Mirrors', dist: '21.5 km • 35 min excursion', dir: 'South-West Excursion' },
      ];

      const startY = h * 0.32;
      const rowH = h * 0.08;

      sights.forEach((s, idx) => {
        const cy = startY + idx * (rowH + h * 0.015);
        ctx.fillStyle = 'rgba(28, 23, 19, 0.9)';
        ctx.strokeStyle = 'rgba(217, 119, 6, 0.3)';
        ctx.lineWidth = 1;
        ctx.fillRect(w * 0.15, cy, w * 0.7, rowH);
        ctx.strokeRect(w * 0.15, cy, w * 0.7, rowH);

        ctx.fillStyle = '#fbbf24';
        ctx.font = `bold ${20 * (w / 1920)}px "Lora", serif`;
        ctx.textAlign = 'left';
        ctx.fillText(s.name, w * 0.18, cy + rowH * 0.6);

        ctx.fillStyle = '#34d399';
        ctx.font = `bold ${16 * (w / 1920)}px monospace`;
        ctx.fillText(`📍 ${s.dist}`, w * 0.52, cy + rowH * 0.6);

        ctx.fillStyle = '#a8a29e';
        ctx.font = `300 ${15 * (w / 1920)}px sans-serif`;
        ctx.fillText(`🧭 ${s.dir}`, w * 0.70, cy + rowH * 0.6);
      });

      ctx.restore();
    }

    // SCENE 7 (55s - 60s): GRAND OUTRO
    else {
      const outroProgress = (t - 55) / 5;
      ctx.save();
      ctx.translate(w / 2, h / 2);

      // Gold Seal
      ctx.strokeStyle = '#d97706';
      ctx.lineWidth = 5 * (w / 1920);
      ctx.beginPath();
      ctx.arc(0, -h * 0.10, 70 * (w / 1920), 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = '#f59e0b';
      ctx.font = `bold ${64 * (w / 1920)}px "Cinzel", serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('A', 0, -h * 0.10);

      ctx.fillStyle = '#fef3c7';
      ctx.font = `bold ${52 * (w / 1920)}px "Lora", serif`;
      ctx.fillText('S A F A R', 0, h * 0.05);

      ctx.fillStyle = '#fbbf24';
      ctx.font = `600 ${22 * (w / 1920)}px monospace`;
      ctx.fillText('PRESENTED BY ATHARV-DESIGNS', 0, h * 0.14);

      ctx.fillStyle = '#d6d3d1';
      ctx.font = `300 ${20 * (w / 1920)}px "Lora", serif`;
      ctx.fillText('Atharv .R. Gupta • Lead Architect & Creative Technologist', 0, h * 0.22);

      ctx.fillStyle = '#78716c';
      ctx.font = `400 ${16 * (w / 1920)}px monospace`;
      ctx.fillText('LIVE AT: HTTPS://SAFAR-WORLD.VERCEL.APP', 0, h * 0.29);

      ctx.restore();
    }

    // Persistent Cinematic Letterbox Bars (Top & Bottom)
    const letterboxH = h * 0.05;
    ctx.fillStyle = '#050403';
    ctx.fillRect(0, 0, w, letterboxH);
    ctx.fillRect(0, h - letterboxH, w, letterboxH);

    // Persistent Bottom Right Watermark
    ctx.fillStyle = 'rgba(251, 191, 36, 0.7)';
    ctx.font = `600 ${14 * (w / 1920)}px monospace`;
    ctx.textAlign = 'right';
    ctx.fillText('ATHARV-DESIGNS • SAFAR 2026', w - (w * 0.04), h - (letterboxH / 2.3));

    // Persistent Time Code (Left)
    ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
    ctx.font = `500 ${14 * (w / 1920)}px monospace`;
    ctx.textAlign = 'left';
    const mins = Math.floor(t / 60);
    const secs = Math.floor(t % 60);
    const ms = Math.floor((t % 1) * 10);
    ctx.fillText(`REC 4K/8K • 0${mins}:${secs < 10 ? '0' : ''}${secs}.${ms} / 01:00.0`, w * 0.04, h - (letterboxH / 2.3));
  };

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 flex flex-col font-serif select-none">
      {/* Top Director Bar */}
      <header className="px-6 py-4 bg-warm-950/95 border-b border-amber-500/25 backdrop-blur-md flex flex-wrap items-center justify-between gap-4 sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <Link
            to="/"
            className="flex items-center gap-2 text-stone-300 hover:text-amber-400 text-xs font-sans transition-colors"
          >
            <span>← Back to Live Website</span>
          </Link>
          <span className="text-amber-500/40">|</span>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
            <h1 className="text-sm font-bold text-stone-100 uppercase tracking-widest font-mono">
              SAFAR 60s Cinematic Portfolio Showcase
            </h1>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-3">
          {/* Audio Toggle */}
          <button
            onClick={() => setAudioEnabled(!audioEnabled)}
            className="p-2 rounded-xl bg-warm-900 border border-amber-500/20 text-stone-300 hover:text-amber-300 transition-all text-xs flex items-center gap-1 font-sans cursor-pointer"
            title="Toggle Ambient Soundtrack"
          >
            {audioEnabled ? <Volume2 className="w-4 h-4 text-amber-400" /> : <VolumeX className="w-4 h-4 text-stone-500" />}
          </button>

          {/* Resolution Selector */}
          <div className="flex items-center rounded-xl bg-warm-900 border border-amber-500/20 p-1 text-xs font-mono">
            {['1080p', '4K', '8K'].map((res) => (
              <button
                key={res}
                onClick={() => setResolution(res)}
                className={`px-2.5 py-1 rounded-lg transition-all ${
                  resolution === res
                    ? 'bg-amber-400 text-stone-950 font-bold'
                    : 'text-stone-400 hover:text-stone-200'
                }`}
              >
                {res}
              </button>
            ))}
          </div>

          {/* Record 60s Video Button */}
          <button
            onClick={isRecording ? stopRecording : startRecording}
            className={`px-4 py-2 rounded-xl font-bold text-xs flex items-center gap-2 transition-all shadow-lg cursor-pointer font-sans ${
              isRecording
                ? 'bg-rose-600 hover:bg-rose-500 text-white animate-pulse'
                : 'bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 shadow-amber-500/25'
            }`}
          >
            <Video className="w-4 h-4" />
            <span>{isRecording ? 'Stop & Save Video' : `⏺ Record ${resolution} Portfolio Video`}</span>
          </button>
        </div>
      </header>

      {/* Main Theater Display */}
      <main className="flex-1 flex flex-col items-center justify-center p-4 sm:p-8 bg-black">
        <div className="relative w-full max-w-6xl aspect-video rounded-3xl overflow-hidden border border-amber-500/30 shadow-[0_25px_70px_rgba(0,0,0,0.95)] bg-stone-950">
          {/* Active Canvas Layer (4K/8K Recording Source) */}
          <canvas
            ref={canvasRef}
            className="w-full h-full object-contain"
          />

          {/* On-Screen Watermark Pill */}
          <div className="absolute top-6 left-6 px-3.5 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-amber-500/40 text-[11px] text-amber-300 font-mono flex items-center gap-2 shadow-xl">
            <Crown className="w-3.5 h-3.5 text-amber-400" />
            <span>Presented by Atharv-designs</span>
          </div>

          {/* Active Scene Indicator Pill */}
          <div className="absolute top-6 right-6 px-3.5 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-amber-500/40 text-[11px] text-stone-300 font-mono flex items-center gap-2 shadow-xl">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
            <span>{currentScene.title}</span>
          </div>
        </div>

        {/* Timeline Controller Bar */}
        <div className="w-full max-w-6xl mt-6 p-5 rounded-2xl bg-warm-950/90 border border-amber-500/25 shadow-xl font-sans">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-3">
            <div className="flex items-center gap-3">
              <button
                onClick={handlePlayPause}
                className="w-10 h-10 rounded-full bg-amber-400 hover:bg-amber-300 text-stone-950 flex items-center justify-center shadow-md transition-all cursor-pointer shrink-0"
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
              </button>
              <button
                onClick={handleReset}
                className="w-9 h-9 rounded-full bg-warm-900 hover:bg-warm-850 text-stone-300 hover:text-white flex items-center justify-center border border-amber-500/20 transition-all cursor-pointer shrink-0"
                title="Restart from 0:00"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <div className="text-xs font-mono">
                <span className="text-amber-300 font-bold text-sm">
                  0{Math.floor(currentTime / 60)}:{Math.floor(currentTime % 60) < 10 ? '0' : ''}{Math.floor(currentTime % 60)}
                </span>
                <span className="text-stone-500 mx-1">/</span>
                <span className="text-stone-400">01:00</span>
              </div>
            </div>

            {/* Current Scene Badge */}
            <div className="text-xs text-stone-300 font-serif">
              Current Chapter: <span className="text-amber-300 font-semibold">{currentScene.label}</span>
            </div>
          </div>

          {/* Scrubber Progress Slider */}
          <div className="relative w-full">
            <input
              type="range"
              min="0"
              max={TOTAL_DURATION}
              step="0.1"
              value={currentTime}
              onChange={(e) => setCurrentTime(parseFloat(e.target.value))}
              className="w-full h-2 rounded-lg bg-warm-900 accent-amber-400 cursor-pointer"
            />

            {/* Scene Markers */}
            <div className="flex justify-between text-[10px] text-stone-500 font-mono mt-1 px-1">
              {scenes.map((s) => (
                <span
                  key={s.id}
                  onClick={() => setCurrentTime(s.start)}
                  className={`cursor-pointer hover:text-amber-400 transition-colors ${
                    currentTime >= s.start && currentTime < s.end ? 'text-amber-300 font-bold' : ''
                  }`}
                >
                  {s.label} ({s.start}s)
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Feature Highlights Grid for Video Brief */}
        <div className="w-full max-w-6xl mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-sans">
          <div className="p-3.5 rounded-xl bg-warm-950/70 border border-amber-500/20">
            <span className="text-[10px] text-amber-400 uppercase font-mono block">Presented By</span>
            <span className="text-stone-100 font-serif font-bold text-sm">Atharv-designs</span>
          </div>
          <div className="p-3.5 rounded-xl bg-warm-950/70 border border-amber-500/20">
            <span className="text-[10px] text-amber-400 uppercase font-mono block">Video Duration</span>
            <span className="text-stone-100 font-bold text-sm">60 Seconds Exact</span>
          </div>
          <div className="p-3.5 rounded-xl bg-warm-950/70 border border-amber-500/20">
            <span className="text-[10px] text-amber-400 uppercase font-mono block">Target Resolution</span>
            <span className="text-stone-100 font-bold text-sm">{resolution} Ultra-Smooth</span>
          </div>
          <div className="p-3.5 rounded-xl bg-warm-950/70 border border-amber-500/20">
            <span className="text-[10px] text-amber-400 uppercase font-mono block">Direct Download</span>
            <span className="text-emerald-400 font-bold text-sm">1-Click MP4/WebM</span>
          </div>
        </div>
      </main>
    </div>
  );
};
