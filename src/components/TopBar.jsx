function TopBar(){
    return(
        <header className="topbar">
        <div className="sidebar__brand" style={{padding:0}}>
            <span className="sidebar__logo">T</span>
            <span className="sidebar__name">TaskFlow</span>
         </div>
            {/*<h2 className="topbar__title" id="topbar-title">Dashboard</h2>
            {/*<div className="user">
            <span className="avatar" id="user-avatar">U</span>
            <div className="user__info">
                <span className="user__name" id="user-name">User</span>
                <span className="user__role" id="user-email">user@example.com</span>
            </div>
            </div>*/}
        </header>
    );
}

export default TopBar;