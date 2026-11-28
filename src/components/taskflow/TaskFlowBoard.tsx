import { useEffect, useId, useReducer, useRef, useState, type DragEvent, type FormEvent } from 'react';
import { useLang, useT } from '../../lib/i18n.tsx';
import { Icon } from '../ui/Icon.tsx';

/**
 * TaskFlow — a small kanban board (Lab experiment).
 * Add, tag, move (drag & drop or arrow buttons) and delete tasks.
 * State is saved in localStorage per language. `preview` renders a static,
 * non-interactive copy of the board (used as the card image in
 * «Proyectos creativos & exploración»).
 */
export type Col = 'todo' | 'doing' | 'done';
export type Tag = 'design' | 'dev' | 'research';
export interface Task { id: string; title: string; tag: Tag; col: Col }

const COLS: Col[] = ['todo', 'doing', 'done'];
const TAGS: Tag[] = ['design', 'dev', 'research'];
const KEY = (lang: string) => `taskflow-v2-${lang}`;

type Action =
  | { type: 'load'; tasks: Task[] }
  | { type: 'add'; task: Task }
  | { type: 'move'; id: string; col: Col }
  | { type: 'remove'; id: string };

function reducer(state: Task[], a: Action): Task[] {
  switch (a.type) {
    case 'load': return a.tasks;
    case 'add': return [...state, a.task];
    case 'move': return state.map((t) => (t.id === a.id ? { ...t, col: a.col } : t));
    case 'remove': return state.filter((t) => t.id !== a.id);
  }
}

const uid = () => Math.random().toString(36).slice(2, 9);

export function useSeed(): Task[] {
  const t = useT();
  return t.taskflow.seed.map(([title, tag, col], i) => ({ id: `seed-${i}`, title: title!, tag: tag as Tag, col: col as Col }));
}

export function TaskFlowBoard({ preview = false }: { preview?: boolean }) {
  const t = useT();
  const f = t.taskflow;
  const lang = useLang();
  const seed = useSeed();
  const [tasks, dispatch] = useReducer(reducer, seed);
  const [loaded, setLoaded] = useState(false);
  const [title, setTitle] = useState('');
  const [tag, setTag] = useState<Tag>('design');
  const [dragId, setDragId] = useState<string | null>(null);
  const [over, setOver] = useState<Col | null>(null);
  const [announce, setAnnounce] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const fid = useId();

  // Load saved board after hydration (pre-rendered HTML always shows the seed).
  useEffect(() => {
    if (preview) return;
    try {
      const raw = localStorage.getItem(KEY(lang));
      if (raw) dispatch({ type: 'load', tasks: JSON.parse(raw) as Task[] });
    } catch { /* storage unavailable: keep the seed */ }
    setLoaded(true);
  }, [preview, lang]);

  useEffect(() => {
    if (preview || !loaded) return;
    try { localStorage.setItem(KEY(lang), JSON.stringify(tasks)); } catch { /* ignore */ }
  }, [tasks, preview, loaded, lang]);

  const done = tasks.filter((x) => x.col === 'done').length;
  const pct = tasks.length ? Math.round((done / tasks.length) * 100) : 0;

  const add = (e: FormEvent) => {
    e.preventDefault();
    const v = title.trim();
    if (!v) { inputRef.current?.focus(); return; }
    dispatch({ type: 'add', task: { id: uid(), title: v.slice(0, 120), tag, col: 'todo' } });
    setTitle('');
    setAnnounce(`${f.announceAdd}: ${v}`);
    inputRef.current?.focus();
  };
  const move = (task: Task, col: Col) => {
    dispatch({ type: 'move', id: task.id, col });
    setAnnounce(`${f.announceMove} ${f.columns[col]}: ${task.title}`);
  };
  const remove = (task: Task) => {
    dispatch({ type: 'remove', id: task.id });
    setAnnounce(`${f.announceRemove}: ${task.title}`);
  };
  const onDrop = (e: DragEvent, col: Col) => {
    e.preventDefault();
    const id = e.dataTransfer.getData('text/plain') || dragId;
    const task = tasks.find((x) => x.id === id);
    if (task && task.col !== col) move(task, col);
    setDragId(null);
    setOver(null);
  };

  return (
    <div className={`tf ${preview ? 'tf--preview' : ''}`} aria-hidden={preview || undefined} inert={preview || undefined}>
      {!preview && (
        <form className="tf__add" onSubmit={add}>
          <label htmlFor={`${fid}-t`} className="sr-only">{f.addLabel}</label>
          <input
            ref={inputRef}
            id={`${fid}-t`}
            className="tf__input"
            value={title}
            maxLength={120}
            placeholder={f.addPlaceholder}
            onChange={(e) => setTitle(e.target.value)}
          />
          <label htmlFor={`${fid}-g`} className="sr-only">{f.tagLabel}</label>
          <select id={`${fid}-g`} className="tf__select" value={tag} onChange={(e) => setTag(e.target.value as Tag)}>
            {TAGS.map((g) => <option key={g} value={g}>{f.tags[g]}</option>)}
          </select>
          <button type="submit" className="btn tf__submit">{f.add} <Icon name="arrow-right" size={14} /></button>
        </form>
      )}

      <div className="tf__progress">
        <span className="label">{f.progress}</span>
        <span className="tf__bar" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label={f.progress}>
          <span style={{ width: `${pct}%` }} />
        </span>
        <span className="label num">{String(done).padStart(2, '0')} / {String(tasks.length).padStart(2, '0')} · {pct}%</span>
      </div>

      <div className="tf__board">
        {COLS.map((col, ci) => {
          const list = tasks.filter((x) => x.col === col);
          return (
            <section
              key={col}
              className={`tf__col ${over === col ? 'is-over' : ''}`}
              aria-labelledby={`${fid}-${col}`}
              onDragOver={(e) => { if (!preview) { e.preventDefault(); setOver(col); } }}
              onDragLeave={() => setOver((o) => (o === col ? null : o))}
              onDrop={(e) => onDrop(e, col)}
            >
              <h3 id={`${fid}-${col}`} className="tf__col-head label">
                <span><span className="num">{String(ci + 1).padStart(2, '0')}</span> {f.columns[col]}</span>
                <span className="num label--muted">{String(list.length).padStart(2, '0')}</span>
              </h3>
              <ul className="tf__list">
                {list.length === 0 && <li className="tf__empty label label--muted">{f.empty}</li>}
                {list.map((task) => (
                  <li
                    key={task.id}
                    className={`tf__card ${dragId === task.id ? 'is-drag' : ''}`}
                    draggable={!preview}
                    onDragStart={(e) => { e.dataTransfer.setData('text/plain', task.id); e.dataTransfer.effectAllowed = 'move'; setDragId(task.id); }}
                    onDragEnd={() => { setDragId(null); setOver(null); }}
                  >
                    <span className={`tf__tag tf__tag--${task.tag} label`}>{f.tags[task.tag]}</span>
                    <p className="tf__title">{task.title}</p>
                    {!preview && (
                      <div className="tf__actions">
                        <button type="button" className="tf__icon" disabled={ci === 0} onClick={() => move(task, COLS[ci - 1]!)} aria-label={`${f.moveLeft}: ${task.title}`}>
                          <Icon name="arrow-left" size={14} />
                        </button>
                        <button type="button" className="tf__icon" disabled={ci === COLS.length - 1} onClick={() => move(task, COLS[ci + 1]!)} aria-label={`${f.moveRight}: ${task.title}`}>
                          <Icon name="arrow-right" size={14} />
                        </button>
                        <button type="button" className="tf__icon tf__icon--del" onClick={() => remove(task)} aria-label={`${f.remove}: ${task.title}`}>
                          <Icon name="close" size={14} />
                        </button>
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>

      {!preview && (
        <div className="tf__foot">
          <p className="label label--muted">{f.saved}</p>
          <button type="button" className="tf__reset label link-u" onClick={() => { dispatch({ type: 'load', tasks: seed }); setAnnounce(f.reset); }}>
            {f.reset}
          </button>
        </div>
      )}
      <p className="sr-only" aria-live="polite">{announce}</p>
    </div>
  );
}
