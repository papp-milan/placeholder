import "./radio.css";
import { useEffect, useRef, useState } from "react";
import { Disc3, Headphones, LoaderCircle, Pause, Play, Radio as RadioIcon, Volume2 } from "lucide-react";

const stations = [
  { id: "groovesalad", name: "Groove Salad", genre: "DOWNTEMPO · CHILL", streams: ["https://ice1.somafm.com/groovesalad-128-mp3", "https://ice5.somafm.com/groovesalad-128-mp3", "https://ice6.somafm.com/groovesalad-128-mp3"] },
  { id: "dronezone", name: "Drone Zone", genre: "AMBIENT · ATMOSPHERIC", streams: ["https://ice1.somafm.com/dronezone-128-mp3", "https://ice5.somafm.com/dronezone-128-mp3", "https://ice6.somafm.com/dronezone-128-mp3"] },
  { id: "lush", name: "Lush", genre: "DREAM POP · INDIE", streams: ["https://ice1.somafm.com/lush-128-mp3", "https://ice5.somafm.com/lush-128-mp3", "https://ice6.somafm.com/lush-128-mp3"] },
  { id: "defcon", name: "DEF CON Radio", genre: "ELECTRONIC · TECHNO", streams: ["https://ice1.somafm.com/defcon-128-mp3", "https://ice5.somafm.com/defcon-128-mp3", "https://ice6.somafm.com/defcon-128-mp3"] },
  { id: "secretagent", name: "Secret Agent", genre: "SOUNDTRACK · LOUNGE", streams: ["https://ice1.somafm.com/secretagent-128-mp3", "https://ice5.somafm.com/secretagent-128-mp3", "https://ice6.somafm.com/secretagent-128-mp3"] },
  { id: "indiepop", name: "Indie Pop Rocks!", genre: "INDIE · ALTERNATIVE", streams: ["https://ice1.somafm.com/indiepop-128-mp3", "https://ice5.somafm.com/indiepop-128-mp3", "https://ice6.somafm.com/indiepop-128-mp3"] },
];

export default function Radio() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const playRequestedRef = useRef(false);
  const [selected, setSelected] = useState(stations[0]);
  const [streamIndex, setStreamIndex] = useState(0);
  const [tonearm, setTonearm] = useState(-28);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [volume, setVolume] = useState(72);
  const [error, setError] = useState("");

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume / 100;
  }, [volume]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !playRequestedRef.current) return;
    setIsLoading(true);
    setError("");
    audio.load();
    audio.play().catch(() => {
      // The media element's onError handler performs server failover.
    });
  }, [selected, streamIndex]);

  const togglePlayback = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playRequestedRef.current || isPlaying) {
      playRequestedRef.current = false;
      audio.pause();
      setIsPlaying(false);
      setIsLoading(false);
      return;
    }
    playRequestedRef.current = true;
    setError("");
    setIsLoading(true);
    try {
      await audio.play();
    } catch {
      // The media element's onError handler performs server failover.
    }
  };

  const chooseStation = (station: typeof stations[number]) => {
    if (station.id === selected.id) return;
    setSelected(station);
    setStreamIndex(0);
    setError("");
    setIsLoading(playRequestedRef.current);
  };

  return (
    <div className="radio-page animate-in">
      <audio
        ref={audioRef}
        src={selected.streams[streamIndex]}
        crossOrigin="anonymous"
        preload="none"
        onPlaying={() => { setIsPlaying(true); setIsLoading(false); setError(""); }}
        onWaiting={() => setIsLoading(true)}
        onCanPlay={() => setIsLoading(false)}
        onPause={() => { setIsPlaying(false); if (!playRequestedRef.current) setIsLoading(false); }}
        onError={() => {
          if (!playRequestedRef.current) return;
          if (streamIndex < selected.streams.length - 1) {
            setIsLoading(true);
            setStreamIndex((current) => current + 1);
            return;
          }
          playRequestedRef.current = false;
          setIsPlaying(false);
          setIsLoading(false);
          setError("This station is temporarily unavailable on both SomaFM servers. Please retry in a moment.");
        }}
      />
      <div className="radio-heading">
        <div>
          <p className="radio-kicker"><span /> INDEPENDENT RADIO · SOMAFM</p>
          <h1>RADIO<span>.</span></h1>
          <p className="radio-subtitle">A little less noise. A little more signal.</p>
        </div>
        <div className="radio-stream-status" aria-live="polite">
          <span className={isPlaying ? "is-live" : ""} />
          {isLoading ? "CONNECTING" : isPlaying ? "ON AIR" : "OFF AIR"}
        </div>
      </div>

      <div className="radio-layout">
        <section className="radio-deck" aria-label="Vinyl turntable and audio player">
          <div className="radio-deck-top">
            <span>G.S. — 001</span>
            <span className="radio-live"><i /> {isLoading ? "TUNING IN" : isPlaying ? "LIVE STREAM" : "READY TO TUNE"}</span>
          </div>
          <div className="radio-turntable">
            <div className={`radio-vinyl ${isPlaying ? "is-playing" : ""}`}>
              <div className="radio-groove groove-one" />
              <div className="radio-groove groove-two" />
              <div className="radio-groove groove-three" />
              <div className="radio-label">
                <span className="label-orbit" />
                <span className="label-dot" />
                <strong>GOOD<br />SIGNAL</strong>
                <small>FM · 24/7</small>
              </div>
              <span className="radio-spindle" />
            </div>
            <div className="radio-tonearm" style={{ transform: `rotate(${tonearm}deg)` }} onPointerDown={(event) => event.currentTarget.setPointerCapture(event.pointerId)} onPointerMove={(event) => { if (event.buttons === 1) setTonearm((current) => Math.max(-38, Math.min(-8, current + (event.movementX - event.movementY) * 0.12))); }}>
              <span className="tonearm-pivot" />
              <span className="tonearm-bar" />
              <span className="tonearm-head" />
            </div>
          </div>
          <div className="radio-deck-bottom">
            <div className="radio-now-playing">
              <span className="radio-overline">{isPlaying ? "NOW PLAYING" : "STATION SELECTED"}</span>
              <strong>{selected.name}</strong>
              <span>{selected.genre}</span>
            </div>
            <button className="radio-play-button" type="button" onClick={togglePlayback}>
              {isLoading ? <LoaderCircle size={16} className="radio-loader" /> : isPlaying ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" />}
              {isLoading ? "CONNECTING..." : isPlaying ? "PAUSE STREAM" : "PLAY STREAM"}
            </button>
          </div>
          {error && <p className="radio-error" role="alert">{error}</p>}
        </section>

        <aside className="radio-side">
          <div className="radio-side-head">
            <div><p className="radio-overline">PICK A FREQUENCY</p><h2>Stations<span>.</span></h2></div>
            <span className="radio-count">0{stations.length}</span>
          </div>
          <div className="radio-station-list">
            {stations.map((station, index) => (
              <button
                key={station.id}
                type="button"
                className={`radio-station ${selected.id === station.id ? "is-selected" : ""}`}
                onClick={() => chooseStation(station)}
                aria-pressed={selected.id === station.id}
              >
                <span className="station-index">0{index + 1}</span>
                <span className="station-copy"><strong>{station.name}</strong><small>{station.genre}</small></span>
                <span className="station-indicator">{selected.id === station.id ? <Disc3 size={17} /> : <span />}</span>
              </button>
            ))}
          </div>
          <div className="radio-controls">
            <div className="radio-volume-head"><span><Volume2 size={15} /> PLAYER VOLUME</span><strong>{volume}%</strong></div>
            <input aria-label="Player volume" type="range" min="0" max="100" value={volume} onChange={(event) => setVolume(Number(event.target.value))} />
            <div className="radio-volume-scale"><span>0%</span><span>100%</span></div>
          </div>
          <div className="radio-note"><Headphones size={17} /><p><strong>Good things take listening.</strong><br />Live SomaFM audio, right here in the player. Pick a station and press play.</p></div>
        </aside>
      </div>

      <div className="radio-footer">
        <span><RadioIcon size={13} /> BROADCASTING GOOD TASTE</span>
        <label htmlFor="tonearm-position">TONEARM POSITION</label>
        <input id="tonearm-position" aria-label="Tonearm position" type="range" min="-38" max="-8" value={tonearm} onChange={(event) => setTonearm(Number(event.target.value))} />
        <span className="radio-footer-mark">GS / 2026</span>
      </div>
      <p className="radio-disclaimer">Audio streams are delivered directly from SomaFM. This player does not proxy or rebroadcast the audio.</p>
    </div>
  );
}
