import { useState } from "react";
import { Disc3, ExternalLink, Headphones, Play, Radio as RadioIcon, Volume2 } from "lucide-react";

const stations = [
  { id: "groovesalad", name: "Groove Salad", genre: "DOWNTEMPO · CHILL", url: "https://somafm.com/groovesalad/" },
  { id: "dronezone", name: "Drone Zone", genre: "AMBIENT · ATMOSPHERIC", url: "https://somafm.com/dronezone/" },
  { id: "lush", name: "Lush", genre: "DREAM POP · INDIE", url: "https://somafm.com/lush/" },
  { id: "defcon", name: "DEF CON Radio", genre: "ELECTRONIC · TECHNO", url: "https://somafm.com/defcon/" },
  { id: "secretagent", name: "Secret Agent", genre: "SOUNDTRACK · LOUNGE", url: "https://somafm.com/secretagent/" },
  { id: "indiepop", name: "Indie Pop Rocks!", genre: "INDIE · ALTERNATIVE", url: "https://somafm.com/indiepop/" },
];

export default function Radio() {
  const [selected, setSelected] = useState(stations[0]);
  const [tonearm, setTonearm] = useState(-28);
  const [opened, setOpened] = useState(false);

  return (
    <div className="radio-page animate-in">
      <div className="radio-heading">
        <div>
          <p className="radio-kicker"><span /> INDEPENDENT RADIO · SOMAFM</p>
          <h1>RADIO<span>.</span></h1>
          <p className="radio-subtitle">A little less noise. A little more signal.</p>
        </div>
        <a className="radio-official-link" href="https://somafm.com/" target="_blank" rel="noreferrer">
          SOMAFM <ExternalLink size={14} />
        </a>
      </div>

      <div className="radio-layout">
        <section className="radio-deck" aria-label="Minimal vinyl turntable">
          <div className="radio-deck-top">
            <span>G.S. — 001</span>
            <span className="radio-live"><i /> {opened ? "PLAYER OPENED" : "READY TO TUNE"}</span>
          </div>
          <div className="radio-turntable">
            <div className={`radio-vinyl ${opened ? "is-playing" : ""}`}>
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
              <span className="radio-overline">NOW SELECTED</span>
              <strong>{selected.name}</strong>
              <span>{selected.genre}</span>
            </div>
            <a
              className="radio-play-button"
              href={selected.url}
              target="_blank"
              rel="noreferrer"
              onClick={() => setOpened(true)}
            >
              <Play size={16} fill="currentColor" /> LISTEN ON SOMAFM <ExternalLink size={13} />
            </a>
          </div>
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
                className={`radio-station ${selected.id === station.id ? "is-selected" : ""}`}
                onClick={() => { setSelected(station); setOpened(false); }}
              >
                <span className="station-index">0{index + 1}</span>
                <span className="station-copy"><strong>{station.name}</strong><small>{station.genre}</small></span>
                <span className="station-indicator">{selected.id === station.id ? <Disc3 size={17} /> : <span />}</span>
              </button>
            ))}
          </div>
          <div className="radio-controls">
            <div className="radio-volume-head"><span><Volume2 size={15} /> PLAYER VOLUME</span><strong>SOMAFM</strong></div>
            <p className="radio-volume-note">Adjust playback volume in the official SomaFM player after opening your station.</p>
          </div>
          <div className="radio-note"><Headphones size={17} /><p><strong>Good things take listening.</strong><br />Choose a station, then open its official SomaFM player to hear it.</p></div>
        </aside>
      </div>

      <div className="radio-footer">
        <span><RadioIcon size={13} /> BROADCASTING GOOD TASTE</span>
        <label htmlFor="tonearm-position">TONEARM POSITION</label>
        <input id="tonearm-position" aria-label="Tonearm position" type="range" min="-38" max="-8" value={tonearm} onChange={(event) => setTonearm(Number(event.target.value))} />
        <span className="radio-footer-mark">GS / 2026</span>
      </div>
      <p className="radio-disclaimer">Playback is provided by SomaFM. This interface is an independent visual selector and does not embed or rebroadcast SomaFM streams or artwork.</p>
    </div>
  );
}
