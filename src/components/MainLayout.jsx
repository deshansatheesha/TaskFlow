function MainLayout({mytasks,select_deletetask,updateTaskStatus}){

  const to_do_tasks = mytasks.filter(task => task.status === 'Pending');
  const inprogress_tasks = mytasks.filter(task => task.status === 'In Progress');
  const complete_taskes = mytasks.filter(task => task.status === 'Completed');

  const today_date = new Date().toISOString().split('T')[0];

  const recentTasks = [...mytasks]
  .sort((a, b) => b.id - a.id)
  .slice(0, 5);

  // Get today's date in YYYY-MM-DD format
  const today = new Date();

  const today_date_upcomming = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0")
  ].join("-");

  // Get upcoming tasks
  const upcomingTasks = mytasks
    .filter(task =>
      task.due_date &&
      task.due_date >= today_date_upcomming &&
      task.status !== "Completed"
    )
    .sort((a, b) => a.due_date.localeCompare(b.due_date))
    .slice(0, 5);
    
  return(
        <div className="layout">   
          <section className="board">
            <div className="section-head">
              <h2 className="section-head__title">Project Board</h2>
            </div>

            <div className="columns" id="board">

              <div className="column">
                <div className="column__header">
                  <span className="column__dot column__dot--gray"></span>
                  <h3 className="column__title">To Do</h3>
                  <span className="column__count" id="count-todo">{to_do_tasks.length}</span>
                </div>
                 <div className="column__list" id="list-progress">
                  {to_do_tasks.length > 0 ? (

                    to_do_tasks.map(task => {

                    const actionLabel = { "Pending": "Start", "In Progress": "Complete", "Completed": "Reopen" }[task.status];

                    const isOverdue = task.due_date && task.due_date < today_date;

                      return(
                          <article className="task-card" key={task.id}>
                              <div className="task-card__tags">
                                <span className={`priority priority--${task.priority}`}>{task.priority}</span>
                                <button className="link-btn link-btn--danger" data-action="delete" onClick={() => select_deletetask(task.id)} type="button">Delete</button>
                              </div>
                              <h4 className="task-card__title">{task.title}</h4>
                              {task.description ? (<p className="task-card__desc">{task.description}</p>) : ""}
                              <div className="task-card__footer">
                                <span className={`task-card__due${isOverdue ? '--overdue' : ''}`}>📅 {task.due_date}</span>
                                <button className="link-btn" data-action="move" 
                                onClick={() => updateTaskStatus(
                                  task.id,
                                  task.status === "Pending" ? "In Progress" : 
                                  task.status === "In Progress" ? "Completed" :
                                  "In Progress"
                                )} 
                                type="button">{actionLabel} →</button>
                              </div>
                        </article>
                      );
                    })
                  ):(<p className="empty">No tasks here yet</p>)}
                </div>
              </div>

              <div className="column">
                <div className="column__header">
                  <span className="column__dot column__dot--amber"></span>
                  <h3 className="column__title">In Progress</h3>
                  <span className="column__count" id="count-progress">{inprogress_tasks.length}</span>
                </div>
                <div className="column__list" id="list-progress">
                  {inprogress_tasks.length > 0 ? (
                    inprogress_tasks.map(task => {

                    const isOverdue = task.due_date && task.due_date < today_date;

                    const actionLabel = { "Pending": "Start", "In Progress": "Complete", "Completed": "Reopen" }[task.status];

                      return(
                          <article className="task-card" key={task.id}>
                              <div className="task-card__tags">
                                <span className={`priority priority--${task.priority}`}>{task.priority}</span>
                                <button className="link-btn link-btn--danger" data-action="delete" onClick={() => select_deletetask(task.id)} type="button">Delete</button>
                              </div>
                              <h4 className="task-card__title">{task.title}</h4>
                              {task.description ? (<p className="task-card__desc">{task.description}</p>) : ""}
                              <div className="task-card__footer">
                                <span className={`task-card__due${isOverdue ? '--overdue' : ''}`}>📅 {task.due_date}</span>
                                <button className="link-btn" data-action="move"
                                onClick={() => updateTaskStatus(
                                  task.id,
                                  task.status === "Pending" ? "In Progress" : 
                                  task.status === "In Progress" ? "Completed" :
                                  "In Progress"
                                )} 
                                type="button">{actionLabel} →</button>
                              </div>
                        </article>
                      );
                  })
                  ) : (<p className="empty">No tasks here yet</p>)}
                    
                </div>
              </div>

              <div className="column">
                <div className="column__header">
                  <span className="column__dot column__dot--green"></span>
                  <h3 className="column__title">Done</h3>
                  <span className="column__count" id="count-done">{complete_taskes.length}</span>
                </div>
                 <div className="column__list" id="list-progress">
                  {complete_taskes.length > 0 ? (
                    complete_taskes.map(task => {

                    const isOverdue = task.due_date && task.due_date < today_date;

                    const actionLabel = { "Pending": "Start", "In Progress": "Complete", "Completed": "Reopen" }[task.status];

                      return(
                          <article className="task-card task-card--done" key={task.id}>
                              <div className="task-card__tags">
                                <span className={`priority priority--${task.priority}`}>{task.priority}</span>
                                <button className="link-btn link-btn--danger" data-action="delete" onClick={() => select_deletetask(task.id)} type="button">Delete</button>
                              </div>
                              <h4 className="task-card__title ">{task.title}</h4>
                              {task.description ? (<p className="task-card__desc">{task.description}</p>) : ""}
                              <div className="task-card__footer">
                                <span className={`task-card__due${isOverdue ? '--overdue' : ''}`}>📅 {task.due_date}</span>
                                <button className="link-btn" data-action="move" 
                                onClick={() => updateTaskStatus(
                                  task.id,
                                  task.status === "Pending" ? "In Progress" : 
                                  task.status === "In Progress" ? "Completed" :
                                  "In Progress"
                                )} 
                                type="button">{actionLabel} →</button>
                              </div>
                        </article>
                      );
                  })
                  ) : (<p className="empty">No tasks here yet</p>)}
                 
                </div>
              </div>

            </div>
          </section>

          <aside className="panel">

            <section className="card">

              <h2 className="card__title">
                ⏰ Upcoming Tasks
              </h2>

              {upcomingTasks.length > 0 ? (

                <ul className="deadline-list">

                  {upcomingTasks.map(task => {

                    const dueDate = new Date(`${task.due_date}T00:00:00`);

                    const month = dueDate.toLocaleString("en-US", {
                      month: "short"
                    });

                    const day = dueDate.getDate();

                    const isToday = task.due_date === today_date_upcomming;

                    return (
                      <li className="deadline" key={task.id}>

                        <div className="deadline__date">
                          <span>{month.toUpperCase()}</span>
                          <strong>{day}</strong>
                        </div>

                        <div className="deadline__info">

                          <p className="deadline__name">
                            {task.title}
                          </p>

                          <p className="deadline__meta">
                            {isToday ? "Due Today" : `Due ${task.due_date}`}
                            {" · "}
                            {task.priority} Priority
                          </p>

                        </div>

                      </li>
                    );
                  })}

                </ul>

              ) : (

                <p className="card__empty">
                  No upcoming tasks
                </p>

              )}

            </section>
    
            <section className="card">
              <h2 className="card__title">🆕 Recently Added</h2>
              {recentTasks.length > 0 ? (
                <ul className="recent-list">

                  {recentTasks.map(task => (
                    <li className="recent-item" key={task.id}>

                      <span className={`recent-item__dot ${
                        task.status === "Pending"
                          ? "recent-item__dot--todo"
                          : task.status === "In Progress"
                          ? "recent-item__dot--progress"
                          : "recent-item__dot--done"
                      }`}></span>

                      <div>
                        <p className="recent-item__title">
                          {task.title}
                        </p>

                        <p className="recent-item__meta">
                          {task.priority} Priority · {task.status}
                        </p>
                      </div>
                      
                    </li>
                    
                  ))}

                </ul>
              ) : (
                <p className="card__empty">
                  No tasks added yet
                </p>
              )}
                 </section>

                    </aside>
                  </div>
              );
}

export default MainLayout;