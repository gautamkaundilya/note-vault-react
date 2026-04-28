import { useState } from 'react';

export default function UnlockModal({ note, onClose, onUnlock }) {
  const [pw, setPw] = useState('');
  const [error, setError] = useState('');
  const [showPw, setShowPw] = useState(false);

  const tryUnlock = () => {
    if (pw === note.password) {
      onUnlock(note.id);
    } else {
      setError('Wrong password. Try again.');
    }
  };

  return (
    <div className="modal">
      <div className="macc macc-r" />
      <div className="mhd">
        <span className="mti">Unlock Note</span>
        <button className="xb" onClick={onClose}>✕</button>
      </div>

      <div className="mbdy">
        <span className="uico">🔒</span>
        <div className="uinm">"{note.title}"</div>

        <label className="lbl">Password</label>
        <div className="pww">
          <input
            className="inp"
            type={showPw ? 'text' : 'password'}
            placeholder="Enter password..."
            value={pw}
            onChange={(e) => { setPw(e.target.value); setError(''); }}
            onKeyDown={(e) => e.key === 'Enter' && tryUnlock()}
          />
          <button className="pwe" onClick={() => setShowPw((p) => !p)}>
            {showPw ? 'HIDE' : 'SHOW'}
          </button>
        </div>
        {error && <p className="err">{error}</p>}
      </div>

      <div className="mft">
        <button className="bsec" onClick={onClose}>Cancel</button>
        <button className="bpri" onClick={tryUnlock}>Unlock</button>
      </div>
    </div>
  );
}
