import { useEffect, useRef, useState } from 'react';

function Forms({ isOpen, onClose, addTask}){

    const titleInputRef = useRef(null);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [priority, setPriority] = useState('Medium');
    const [status, setStatus] = useState('Pending');
    const [dueDate, setDueDate] = useState('');

    const [error, setError] = useState('');

    useEffect(() => {
        if (!isOpen) return undefined;

        titleInputRef.current?.focus();
        const handleKeyDown = (event) => {
            if (event.key === 'Escape') onClose();
        };
        document.addEventListener('keydown', handleKeyDown);

        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [isOpen, onClose]);

    const handleSubmit = (e) => {
    e.preventDefault();

    if (title.trim() === '') {
        setError('Task title is required.');
        return;
    }

    if (!priority) {
       setError('Please select a priority.');
       return;
    }

    if (!status) {
        setError('Please select a status.');
        return;
    }

    if (!dueDate) {
        setError('Please select a due date.');
        return;
    }

    const newTask = {
        title,
        description,
        priority,
        status,
        due_date: dueDate
    };

    addTask(newTask);

    setTitle('');
    setDescription('');
    setPriority('Medium');
    setStatus('Pending');
    setDueDate('');

    onClose();
};

    if (!isOpen) return null;
    
    return(
        <div id="task-modal" className="modal" onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose();
        }}>
            <div className="modal__dialog" role="dialog" aria-modal="true" aria-labelledby="modal-title">
            <div className="modal__header">
                <h2 id="modal-title" className="modal__title">New Task</h2>
                <button id="close-task-modal" onClick={onClose} className="icon-btn" type="button" aria-label="Close">✕</button>
            </div>

            <form id="task-form" noValidate onSubmit={handleSubmit}>
                <div className="form-group">
                <label className="form-label" htmlFor="task-title">Title</label>
                <input
                    ref={titleInputRef}
                    className="form-input"
                    value={title}
                    onChange={(e) => {
                        setTitle(e.target.value);
                        setError('');
                    }}
                    type="text"
                    id="task-title"
                    placeholder="e.g. Finish React practice"
                    aria-invalid={Boolean(error && !title.trim())}
                    aria-describedby={error && !title.trim() ? 'task-error' : undefined}
                />
                </div>

                <div className="form-group">
                <label className="form-label" htmlFor="task-desc">Description <span className="form-optional">(optional)</span></label>
                <textarea className="form-input" value={description} onChange={(e) => setDescription(e.target.value)} id="task-desc" rows="3" placeholder="Short details about the task"></textarea>
                </div>

                <div className="form-row">
                <div className="form-group">
                    <label className="form-label" htmlFor="task-priority">Priority</label>
                    <select className="form-input" id="task-priority" value={priority} onChange={(e) => setPriority(e.target.value)}>
                    <option value="Low">Low</option>
                    <option value="Medium" defaultValue>Medium</option>
                    <option value="High">High</option>
                    </select>
                </div>

                <div className="form-group">
                    <label className="form-label" htmlFor="task-status">Status</label>
                    <select className="form-input" id="task-status" value={status} onChange={(e) => setStatus(e.target.value)}>
                    <option value="Pending" defaultValue>Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                    </select>
                </div>
                </div>

                <div className="form-group">
                <label className="form-label" htmlFor="task-due">Due date</label>
                <input
                    className="form-input"
                    type="date"
                    id="task-due"
                    value={dueDate}
                    onChange={(e) => {
                        setDueDate(e.target.value);
                        setError('');
                    }}
                    aria-invalid={Boolean(error && !dueDate)}
                    aria-describedby={error && !dueDate ? 'task-error' : undefined}
                />
                </div>

                {error ? (
                    <p id="task-error" className="form-error">
                        {error}
                    </p>
                ) : null}

                <div className="modal__footer">
                <button id="cancel-task" onClick={onClose} className="btn btn--ghost" type="button">Cancel</button>
                <button className="btn btn--primary" type="submit">Add Task</button>
                </div>
            </form>
            </div>
        </div>
    );
}

export default Forms;