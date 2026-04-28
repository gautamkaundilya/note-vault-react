import { useState } from 'react';

export default function AddNoteModal({ onClose, onSave }) {
  const [form, setForm] = useState({ title: '', content: '', type: 'public', password: '' });
  const [showPw, setShowPw] = useState(false);

  const ok =
    form.title.trim() &&
    (form.type === 'public' || (form.type === 'private' && form.password.trim()));

  const handleSave = () => {
    if (!ok) return;
    onSave(form);
  };

  return (
    <div className="modal">
      <div className="macc macc-v" />
      <div className="mhd">
        <span className="mti">New Note</span>
        <button className="xb" onClick={onClose}>✕</button>
      </div>

      <div className="mbdy">
        <label className="lbl">Title</label>
        <input
          className="inp"
          placeholder="Note title..."
          value={form.title}
          onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
        />

        <label className="lbl">Content</label>
        <textarea
          className="inp"
          placeholder="Write your thoughts..."
          value={form.content}
          onChange={(e) => setForm((p) => ({ ...p, content: e.target.value }))}
        />

        <label className="lbl">Visibility</label>
        <div className="trow">
          <div
            className={'topt' + (form.type === 'public' ? ' tpu' : '')}
            onClick={() => setForm((p) => ({ ...p, type: 'public', password: '' }))}
          >
            <div className="ttl">
              <span className="tdot" />
              Public
            </div>
            <p className="tds">No password needed</p>
          </div>
          <div
            className={'topt' + (form.type === 'private' ? ' tpr' : '')}
            onClick={() => setForm((p) => ({ ...p, type: 'private' }))}
          >
            <div className="ttl">
              <span className="tdot" />
              Private
            </div>
            <p className="tds">Password protected</p>
          </div>
        </div>

        {form.type === 'private' && (
          <div>
            <label className="lbl">Password</label>
            <div className="pww">
              <input
                className="inp"
                type={showPw ? 'text' : 'password'}
                placeholder="Set a password..."
                value={form.password}
                onChange={(e) => setForm((p) => ({ ...p, password: e.target.value }))}
              />
              <button className="pwe" onClick={() => setShowPw((p) => !p)}>
                {showPw ? 'HIDE' : 'SHOW'}
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="mft">
        <button className="bsec" onClick={onClose}>Cancel</button>
        <button className="bpri" onClick={handleSave} disabled={!ok}>
          Save Note
        </button>
      </div>
    </div>
  );
}
