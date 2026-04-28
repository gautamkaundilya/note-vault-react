import { useState, useEffect } from 'react';
import NoteCard from './components/NoteCard';
import AddNoteModal from './components/AddNoteModal';
import UnlockModal from './components/UnlockModal';
import ViewNoteModal from './components/ViewNoteModal';
import { loadNotes, saveNotes } from './utils/storage';
import { uid } from './utils/helpers';

export default function App() {
  const [notes, setNotes] = useState(loadNotes);
  const [tab, setTab] = useState('all');
  const [modal, setModal] = useState(null);   // null | 'add' | 'unlock' | 'view'
  const [active, setActive] = useState(null);
  const [unlocked, setUnlocked] = useState({}); // { [noteId]: true }

  useEffect(() => saveNotes(notes), [notes]);

  const publicCount = notes.filter((n) => n.type === 'public').length;
  const privateCount = notes.filter((n) => n.type === 'private').length;

  const filtered = notes.filter(
    (n) =>
      tab === 'all' ||
      (tab === 'public' && n.type === 'public') ||
      (tab === 'private' && n.type === 'private')
  );

  const closeModal = () => {
    setModal(null);
    setActive(null);
  };

  const handleView = (note) => {
    if (note.type === 'private' && !unlocked[note.id]) {
      setActive(note);
      setModal('unlock');
    } else {
      setActive(note);
      setModal('view');
    }
  };

  const handleUnlock = (noteId) => {
    setUnlocked((p) => ({ ...p, [noteId]: true }));
    setModal('view');
  };

  const handleLock = (noteId) => {
    setUnlocked((p) => {
      const copy = { ...p };
      delete copy[noteId];
      return copy;
    });
    closeModal();
  };

  const handleSaveNote = (form) => {
    const n = {
      id: uid(),
      title: form.title.trim(),
      content: form.content.trim(),
      type: form.type,
      password: form.password,
      created: Date.now(),
      updated: Date.now(),
    };
    setNotes((p) => [n, ...p]);
    closeModal();
  };

  const handleDelete = (noteId, e) => {
    e.stopPropagation();
    setNotes((p) => p.filter((n) => n.id !== noteId));
    setUnlocked((p) => {
      const copy = { ...p };
      delete copy[noteId];
      return copy;
    });
  };

  const handleSwitch = (noteId, swMode, swPw) => {
    const now = Date.now();
    const updated = notes.map((n) =>
      n.id === noteId
        ? {
            ...n,
            type: swMode === 'to-private' ? 'private' : 'public',
            password: swMode === 'to-private' ? swPw : '',
            updated: now,
          }
        : n
    );
    setNotes(updated);
    const updatedNote = updated.find((n) => n.id === noteId);
    setActive(updatedNote);

    if (swMode === 'to-public') {
      setUnlocked((p) => {
        const copy = { ...p };
        delete copy[noteId];
        return copy;
      });
    } else {
      setUnlocked((p) => ({ ...p, [noteId]: true }));
    }
  };

  return (
    <div style={{ fontFamily: 'system-ui,sans-serif', background: '#0d0d1a', minHeight: '680px', borderRadius: '16px', overflow: 'hidden', position: 'relative', color: '#e8e4ff', border: '1px solid #2a2a45' }}>
      {/* Background orbs */}
      <div className="orb o1" />
      <div className="orb o2" />
      <div className="orb o3" />

      {/* Top bar */}
      <div className="topbar">
        <div className="brand">
          <div className="brand-icon">📓</div>
          <div>
            <div className="brand-name">NoteVault</div>
            <div className="brand-sub">Secure Notes</div>
          </div>
        </div>
        <div className="pills-row">
          <div className="pill">
            <span className="pdot" style={{ background: '#3ecf8e' }} />
            {publicCount} public
          </div>
          <div className="pill">
            <span className="pdot" style={{ background: '#ff5580' }} />
            {privateCount} private
          </div>
        </div>
      </div>

      {/* Filter tabs */}
      <div className="ftabs">
        <button className={'ft' + (tab === 'all' ? ' fa' : '')} onClick={() => setTab('all')}>
          All ({notes.length})
        </button>
        <button className={'ft' + (tab === 'public' ? ' fp' : '')} onClick={() => setTab('public')}>
          Public ({publicCount})
        </button>
        <button className={'ft' + (tab === 'private' ? ' fv' : '')} onClick={() => setTab('private')}>
          Private ({privateCount})
        </button>
      </div>

      {/* Notes grid */}
      <div className="nscroll">
        {filtered.length === 0 ? (
          <div className="empty">
            <div className="ei">📭</div>
            <p className="et">No notes yet</p>
          </div>
        ) : (
          <div className="ngrid">
            {filtered.map((note, i) => (
              <NoteCard
                key={note.id}
                note={note}
                index={i}
                unlocked={!!unlocked[note.id]}
                onView={handleView}
                onLock={handleLock}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}
        {/* FAB */}
        <div className="fab-wrap">
          <button className="fab" onClick={() => setModal('add')}>＋</button>
        </div>
      </div>

      {/* Modals */}
      {modal && (
        <div className="ovl">
          <div className="ovbg" onClick={closeModal} />

          {modal === 'add' && (
            <AddNoteModal onClose={closeModal} onSave={handleSaveNote} />
          )}

          {modal === 'unlock' && active && (
            <UnlockModal note={active} onClose={closeModal} onUnlock={handleUnlock} />
          )}

          {modal === 'view' && active && (
            <ViewNoteModal
              note={active}
              onClose={closeModal}
              onLock={handleLock}
              onSwitch={handleSwitch}
            />
          )}
        </div>
      )}
    </div>
  );
}
