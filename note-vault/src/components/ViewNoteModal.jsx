import { useState } from 'react';
import { fdt, plagCheck } from '../utils/helpers';

function PlagResult({ text }) {
  const [state, setState] = useState('idle');
  const [res, setRes] = useState(null);

  const run = () => {
    setState('loading');
    setTimeout(() => {
      setRes(plagCheck(text));
      setState('done');
    }, 1400);
  };

  if (state === 'idle')
    return (
      <button className="plag-btn" onClick={run}>
        🔍 Check Plagiarism
      </button>
    );

  if (state === 'loading')
    return (
      <div className="plag-loading">
        <div className="spinner" />
        <span>Checking originality...</span>
      </div>
    );

  const { pct, status, msg, sources } = res;
  const clr = status === 'ok' ? '#3ecf8e' : status === 'warn' ? '#f5c842' : '#ff5580';

  return (
    <div>
      <div className="plag-section">
        <div className="plag-title">
          <span>📊</span>Plagiarism Report
        </div>
        <div className="plag-meta">
          <span className="plag-pct" style={{ color: clr }}>{pct}%</span>
          <span className={'plag-status plag-' + status}>
            {status === 'ok' ? '✓ Original' : status === 'warn' ? '⚠ Review' : '✗ High Plagiarism'}
          </span>
        </div>
        <div className="plag-bar-bg">
          <div className="plag-bar-fill" style={{ width: pct + '%', background: clr }} />
        </div>
        <p className="plag-detail" style={{ marginBottom: sources.length ? 8 : 0 }}>{msg}</p>
        {sources.length > 0 && (
          <div>
            {sources.map((s, i) => (
              <div
                key={i}
                style={{
                  display: 'flex', justifyContent: 'space-between',
                  fontSize: '11px', color: '#7a7698',
                  padding: '3px 0', borderTop: '1px solid #1e1e35',
                }}
              >
                <span>{s.name}</span>
                <span style={{ color: clr, fontWeight: 600 }}>{s.match}</span>
              </div>
            ))}
          </div>
        )}
      </div>
      <button
        className="plag-btn"
        style={{ marginTop: 8 }}
        onClick={() => { setState('idle'); setRes(null); }}
      >
        Re-check
      </button>
    </div>
  );
}

export default function ViewNoteModal({ note, onClose, onLock, onSwitch }) {
  const [swMode, setSwMode] = useState(null);   // null | 'to-private' | 'to-public'
  const [swPw, setSwPw] = useState('');
  const [swErr, setSwErr] = useState('');
  const [showSwPw, setShowSwPw] = useState(false);

  const doSwitch = () => {
    if (swMode === 'to-private' && !swPw.trim()) { setSwErr('Password required.'); return; }
    if (swMode === 'to-public' && swPw !== note.password) { setSwErr('Wrong password.'); return; }
    onSwitch(note.id, swMode, swPw);
    setSwMode(null); setSwPw(''); setSwErr('');
  };

  return (
    <div className="modal">
      <div className={'macc ' + (note.type === 'private' ? 'macc-r' : 'macc-p')} />
      <div className="mhd">
        <span className="mti">Note Details</span>
        <button className="xb" onClick={onClose}>✕</button>
      </div>

      <div className="mbdy">
        <div className="vbr">
          <span className={'nbadge ' + (note.type === 'private' ? 'nbpr' : 'nbpu')}>
            {note.type === 'private' ? '🔒 Private' : '🌐 Public'}
          </span>
          <span className="dchip">Created: {fdt(note.created)}</span>
          {note.updated !== note.created && (
            <span className="dchip">Updated: {fdt(note.updated)}</span>
          )}
        </div>

        <div className="vti">{note.title}</div>
        <div className="vcont">{note.content || 'No content.'}</div>

        {/* Switch visibility */}
        <div className="swsec">
          {!swMode && (
            <div className="swrow">
              <div className="swinf">
                {note.type === 'private' ? (
                  <span>Convert to <b>Public</b><br />Removes password</span>
                ) : (
                  <span>Convert to <b>Private</b><br />Add password</span>
                )}
              </div>
              {note.type === 'private' ? (
                <button className="swbp" onClick={() => setSwMode('to-public')}>Make Public</button>
              ) : (
                <button className="swbr" onClick={() => setSwMode('to-private')}>Make Private</button>
              )}
            </div>
          )}
          {swMode && (
            <div className="swcf">
              <p className="swcfl">
                {swMode === 'to-private' ? 'Set new password:' : 'Enter current password to confirm:'}
              </p>
              <div className="pww">
                <input
                  className="inp"
                  type={showSwPw ? 'text' : 'password'}
                  placeholder={swMode === 'to-private' ? 'New password...' : 'Current password...'}
                  value={swPw}
                  onChange={(e) => { setSwPw(e.target.value); setSwErr(''); }}
                  onKeyDown={(e) => e.key === 'Enter' && doSwitch()}
                />
                <button className="pwe" onClick={() => setShowSwPw((p) => !p)}>
                  {showSwPw ? 'HIDE' : 'SHOW'}
                </button>
              </div>
              {swErr && <p className="err">{swErr}</p>}
              <div className="swcfb">
                <button className="bsec" onClick={() => { setSwMode(null); setSwPw(''); setSwErr(''); }}>
                  Cancel
                </button>
                <button className="bpri" onClick={doSwitch} disabled={!swPw.trim()}>
                  Confirm
                </button>
              </div>
            </div>
          )}
        </div>

        <PlagResult key={note.id} text={note.content || ''} />
      </div>

      <div className="mft">
        {note.type === 'private' && (
          <button className="bsec" onClick={() => onLock(note.id)}>Lock Note</button>
        )}
        <button className="bsec mla" onClick={onClose}>Close</button>
      </div>
    </div>
  );
}
