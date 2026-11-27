import { useEffect, useMemo, useState } from 'react';
import {
  ArrowDownWideNarrow,
  CalendarDays,
  Check,
  CheckCheck,
  ChevronDown,
  Circle,
  Clock3,
  ListTodo,
  Plus,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';

const STORAGE_KEY = 'daymark.tasks.v1';
const FILTERS = ['All tasks', 'In progress', 'Completed'];

function readTasks() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

function formatDate(date) {
  return new Intl.DateTimeFormat('en', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  }).format(date);
}

function greetingForHour(hour) {
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
}

function App() {
  const [tasks, setTasks] = useState(readTasks);
  const [filter, setFilter] = useState('All tasks');
  const [title, setTitle] = useState('');
  const [note, setNote] = useState('');
  const [priority, setPriority] = useState('Normal');
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editNote, setEditNote] = useState('');
  const [announcement, setAnnouncement] = useState('');

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch {
      setAnnouncement('Your browser could not save changes locally.');
    }
  }, [tasks]);

  const completedCount = tasks.filter((task) => task.completed).length;
  const activeCount = tasks.length - completedCount;
  const completionRate = tasks.length ? Math.round((completedCount / tasks.length) * 100) : 0;

  const visibleTasks = useMemo(() => {
    const filtered = tasks.filter((task) => {
      if (filter === 'In progress') return !task.completed;
      if (filter === 'Completed') return task.completed;
      return true;
    });
    return [...filtered].sort((a, b) => {
      if (a.completed !== b.completed) return Number(a.completed) - Number(b.completed);
      return b.createdAt - a.createdAt;
    });
  }, [filter, tasks]);

  function addTask(event) {
    event.preventDefault();
    const cleanTitle = title.trim();
    if (!cleanTitle) return;
    const newTask = {
      id: globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random()}`,
      title: cleanTitle,
      note: note.trim(),
      priority,
      completed: false,
      createdAt: Date.now(),
    };
    setTasks((current) => [newTask, ...current]);
    setTitle('');
    setNote('');
    setPriority('Normal');
    setAnnouncement(`Added ${cleanTitle}.`);
  }

  function toggleTask(id) {
    const target = tasks.find((task) => task.id === id);
    setTasks((current) => current.map((task) => task.id === id ? { ...task, completed: !task.completed } : task));
    if (target) setAnnouncement(target.completed ? `${target.title} marked active.` : `${target.title} completed.`);
  }

  function beginEdit(task) {
    setEditingId(task.id);
    setEditTitle(task.title);
    setEditNote(task.note ?? '');
  }

  function saveEdit(id) {
    const cleanTitle = editTitle.trim();
    if (!cleanTitle) return;
    setTasks((current) => current.map((task) => task.id === id ? { ...task, title: cleanTitle, note: editNote.trim() } : task));
    setEditingId(null);
    setAnnouncement('Task updated.');
  }

  function deleteTask(task) {
    setTasks((current) => current.filter((item) => item.id !== task.id));
    setAnnouncement(`Deleted ${task.title}.`);
  }

  function clearCompleted() {
    const removed = tasks.filter((task) => task.completed).length;
    if (!removed) return;
    setTasks((current) => current.filter((task) => !task.completed));
    setAnnouncement(`Cleared ${removed} completed ${removed === 1 ? 'task' : 'tasks'}.`);
  }

  const today = new Date();
  const greeting = greetingForHour(today.getHours());

  return (
    <div className="app-shell min-h-screen bg-canvas text-ink">
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Daymark home">
          <span className="brand-mark"><Check size={19} strokeWidth={3} /></span>
          <span className="brand-name">daymark<span className="brand-period">.</span></span>
        </a>
        <div className="topbar-right">
          <span className="date-chip"><CalendarDays size={15} /> {formatDate(today)}</span>
          <span className="profile-avatar" aria-label="Your profile">S</span>
        </div>
      </header>

      <main id="top" className="page-wrap">
        <section className="welcome-row" aria-labelledby="welcome-heading">
          <div>
            <p className="eyebrow"><span className="eyebrow-dot" /> YOUR PERSONAL SPACE</p>
            <h1 id="welcome-heading">{greeting},<br className="mobile-break" /> make today <span>count.</span></h1>
            <p className="welcome-copy">A little progress is still progress. Let’s make it a good one.</p>
          </div>
          <div className="day-card" aria-label={`${completedCount} of ${tasks.length} tasks completed`}>
            <div className="day-card-top"><span>DAILY PROGRESS</span><Sparkles size={16} /></div>
            <div className="progress-number">{completionRate}<span>%</span></div>
            <div className="progress-track"><span style={{ width: `${completionRate}%` }} /></div>
            <p>{completedCount} of {tasks.length} {tasks.length === 1 ? 'task' : 'tasks'} complete</p>
          </div>
        </section>

        <div className="content-grid">
          <aside className="sidebar" aria-label="Task overview">
            <section className="overview-card">
              <div className="overview-icon"><ListTodo size={20} /></div>
              <p className="overview-label">TODAY’S FOCUS</p>
              <p className="overview-count">{activeCount}<span> {activeCount === 1 ? 'task' : 'tasks'} left</span></p>
              <p className="overview-hint">One thing at a time. You’ve got this.</p>
              <div className="overview-divider" />
              <div className="mini-stat"><span><span className="stat-dot active-dot" /> In progress</span><strong>{activeCount}</strong></div>
              <div className="mini-stat"><span><span className="stat-dot done-dot" /> Completed</span><strong>{completedCount}</strong></div>
            </section>
            <div className="sidebar-note"><span className="note-sparkle"><Sparkles size={15} /></span><p><strong>Small steps add up.</strong><br />Keep showing up for yourself.</p></div>
          </aside>

          <section className="tasks-panel" aria-labelledby="tasks-heading">
            <div className="panel-heading">
              <div>
                <p className="eyebrow panel-eyebrow">YOUR LIST</p>
                <h2 id="tasks-heading">The to-do list<span className="heading-count">{tasks.length}</span></h2>
              </div>
              <button className="clear-button" type="button" onClick={clearCompleted} disabled={completedCount === 0}>
                <Trash2 size={15} /> Clear completed
              </button>
            </div>

            <form className="add-form" onSubmit={addTask}>
              <label className="sr-only" htmlFor="new-task">Add a task</label>
              <div className="add-title-row">
                <span className="add-icon"><Plus size={20} /></span>
                <input id="new-task" value={title} onChange={(event) => setTitle(event.target.value)} placeholder="What needs to get done?" maxLength={120} required autoComplete="off" />
                <button className="add-submit" type="submit" aria-label="Add task"><Plus size={18} /><span>Add task</span></button>
              </div>
              <div className="add-form-footer">
                <label className="note-input-wrap"><span className="sr-only">Optional details</span><input value={note} onChange={(event) => setNote(event.target.value)} placeholder="Add a little detail (optional)" maxLength={240} /></label>
                <label className="priority-select"><ArrowDownWideNarrow size={14} /><span className="sr-only">Priority</span><select value={priority} onChange={(event) => setPriority(event.target.value)}><option>Normal</option><option>High</option><option>Low</option></select><ChevronDown size={13} /></label>
              </div>
            </form>

            <div className="filter-row" role="tablist" aria-label="Filter tasks">
              {FILTERS.map((item) => {
                const count = item === 'All tasks' ? tasks.length : item === 'In progress' ? activeCount : completedCount;
                return <button key={item} className={`filter-tab ${filter === item ? 'selected' : ''}`} type="button" role="tab" aria-selected={filter === item} onClick={() => setFilter(item)}>{item}<span>{count}</span></button>;
              })}
            </div>

            <div className="task-list" aria-live="polite">
              {visibleTasks.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-illustration"><CheckCheck size={28} /></div>
                  <h3>{tasks.length === 0 ? 'A fresh page.' : filter === 'Completed' ? 'Nothing checked off yet.' : 'All caught up.'}</h3>
                  <p>{tasks.length === 0 ? 'Add your first task above and give your day a little direction.' : filter === 'Completed' ? 'Your completed tasks will find a home here.' : 'You’ve cleared your list. Take a breath and enjoy the space.'}</p>
                </div>
              ) : visibleTasks.map((task) => (
                <article className={`task-item ${task.completed ? 'is-complete' : ''}`} key={task.id}>
                  {editingId === task.id ? (
                    <div className="edit-task-form">
                      <label className="sr-only" htmlFor={`edit-${task.id}`}>Task title</label>
                      <input id={`edit-${task.id}`} className="edit-title-input" value={editTitle} onChange={(event) => setEditTitle(event.target.value)} maxLength={120} autoFocus onKeyDown={(event) => { if (event.key === 'Enter') saveEdit(task.id); if (event.key === 'Escape') setEditingId(null); }} />
                      <label className="sr-only" htmlFor={`edit-note-${task.id}`}>Task details</label>
                      <input id={`edit-note-${task.id}`} className="edit-note-input" value={editNote} onChange={(event) => setEditNote(event.target.value)} placeholder="Details (optional)" maxLength={240} />
                      <div className="edit-actions"><button className="save-edit" type="button" onClick={() => saveEdit(task.id)}>Save changes</button><button className="cancel-edit" type="button" onClick={() => setEditingId(null)}>Cancel</button></div>
                    </div>
                  ) : (
                    <>
                      <button className="task-check" type="button" onClick={() => toggleTask(task.id)} aria-label={task.completed ? `Mark ${task.title} as in progress` : `Mark ${task.title} as complete`} aria-pressed={task.completed}>{task.completed ? <Check size={15} strokeWidth={3} /> : <Circle size={21} strokeWidth={1.6} />}</button>
                      <div className="task-copy"><h3>{task.title}</h3>{task.note && <p>{task.note}</p>}<span className={`priority-tag priority-${task.priority.toLowerCase()}`}><span />{task.priority}</span></div>
                      <div className="task-actions"><span className="task-time"><Clock3 size={13} /> Today</span><button type="button" onClick={() => beginEdit(task)} className="icon-button" aria-label={`Edit ${task.title}`}><span className="pencil-icon" /></button><button type="button" onClick={() => deleteTask(task)} className="icon-button delete-icon" aria-label={`Delete ${task.title}`}><Trash2 size={16} /></button></div>
                    </>
                  )}
                </article>
              ))}
            </div>
            <div className="list-footer"><span><span className="footer-sparkle"><Sparkles size={13} /></span> Keep your focus, keep your pace.</span><span>{activeCount} remaining</span></div>
          </section>
        </div>
        <footer className="page-footer"><span>Made for a more mindful day.</span><span>DAYMARK © {today.getFullYear()}</span></footer>
      </main>
      <div className="sr-only" role="status" aria-live="polite">{announcement}</div>
    </div>
  );
}

export default App;
