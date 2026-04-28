import { ago } from '../utils/helpers';

export default function NoteCard({ note, index, unlocked, onView, onLock, onDelete }) {
  const isLocked = note.type === 'private' && !unlocked;

  return (
    <div
      className={'nc ' + (note.type === 'private' ? 'npr' : 'npu')}
      style={{ animationDelay: index * 0.06 + 's' }}
      onClick={() => onView(note)}
    >
      <div className="nc-tglow" />
      <div className="nc-h">
        <span className="nc-ti">{note.title}</span>
        <span className={'nbadge ' + (note.type === 'private' ? 'nbpr' : 'nbpu')}>
          {note.type === 'private' ? 'Private' : 'Public'}
        </span>
      </div>

      <div className="nc-b">
        {isLocked ? (
          <div className="nc-lock">
            <span style={{ fontSize: '12px' }}>🔒</span> Content locked
          </div>
        ) : (
          <p className="nc-pre">{note.content || 'Empty note'}</p>
        )}
      </div>

      <div className="nc-m">
        <span className="nc-d">
          Created: <b>{ago(note.created)}</b>
        </span>
        {note.updated !== note.created && (
          <span className="nc-d">
            Updated: <b>{ago(note.updated)}</b>
          </span>
        )}
      </div>

      <div className="nc-f" onClick={(e) => e.stopPropagation()}>
        {isLocked ? (
          <button className="abtn aop" onClick={() => onView(note)}>
            🔓 Unlock
          </button>
        ) : (
          <button className="abtn aop" onClick={() => onView(note)}>
            Open
          </button>
        )}
        {note.type === 'private' && unlocked && (
          <button className="abtn alk" onClick={() => onLock(note.id)}>
            Lock
          </button>
        )}
        <button className="abtn adl" onClick={(e) => onDelete(note.id, e)}>
          Delete
        </button>
      </div>
    </div>
  );
}
