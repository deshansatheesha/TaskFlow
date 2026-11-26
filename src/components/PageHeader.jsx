function PageHeader({ onOpenTask }){
  const currentHour = new Date().getHours();

  const greeting = currentHour < 12
    ? "Good Morning, Buddy! ☀️"
    : currentHour < 17
    ? "Good Afternoon, Buddy! 🌤️"
    : currentHour < 21
    ? "Good Evening, Buddy! 🌆"
    : "Good Night, Buddy? 🌙";


    return(
         <section className="page-header">
          <div>
            <h1 className="page-header__title">Hey there! 👋</h1>
            <h1 className="page-header__title">{greeting}</h1>
            <p className="page-header__subtitle">Here's what's happening with your tasks today.</p>
          </div>
          <button id="open-task-modal" className="btn btn--primary" type="button" onClick={onOpenTask}>
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 5v14M5 12h14"/></svg>
            New Task
          </button>
        </section>
    );
}

export default PageHeader;