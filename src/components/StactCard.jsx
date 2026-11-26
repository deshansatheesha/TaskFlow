function StactCard({mytasks}){

  const totaltasks = mytasks.length;

  const inprogess_tasks = mytasks.filter(task => task.status === 'In Progress').length;
  const completed_tasks = mytasks.filter(task => task.status === 'Completed').length;
  const today_date = new Date().toISOString().split('T')[0];

  const overdue_tasks = mytasks.filter(task => task.status !== "Completed" && 
                                      task.due_date &&
                                      task.due_date < today_date).length;

    return(
        <section className="stats">
          <article className="stat-card">
            <div className="stat-card__icon stat-card__icon--blue">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>
            </div>
            <div>
              <p className="stat-card__label">Total Tasks</p>
              <p className="stat-card__value" id="stat-total">{totaltasks}</p>
            </div>
          </article>

          <article className="stat-card">
            <div className="stat-card__icon stat-card__icon--amber">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
            </div>
            <div>
              <p className="stat-card__label">In Progress</p>
              <p className="stat-card__value" id="stat-progress">{inprogess_tasks}</p>
            </div>
          </article>

          <article className="stat-card">
            <div className="stat-card__icon stat-card__icon--green">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="M22 4L12 14.01l-3-3"/></svg>
            </div>
            <div>
              <p className="stat-card__label">Completed</p>
              <p className="stat-card__value" id="stat-done">{completed_tasks}</p>
            </div>
          </article>

          <article className="stat-card">
            <div className="stat-card__icon stat-card__icon--red">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><path d="M12 9v4M12 17h.01"/></svg>
            </div>
            <div>
              <p className="stat-card__label">Overdue</p>
              <p className="stat-card__value" id="stat-overdue">{overdue_tasks}</p>
            </div>
          </article>
        </section>
    );
}

export default StactCard;