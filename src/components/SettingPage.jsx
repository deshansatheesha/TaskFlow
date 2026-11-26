function SettingPage(){
    return(
        <>
       <section className="page-header">
            <div>
              <h1 className="page-header__title">Settings</h1>
              <p className="page-header__subtitle">Manage your account details and password.</p>
            </div>
          </section>

          <div className="settings">

            <section className="card">
              <h2 className="card__title">Profile</h2>
              <p className="card__desc">Update your username and email address.</p>

              <form id="profile-form">
                <div className="form-group">
                  <label className="form-label" htmlFor="profile-name">Username</label>
                  <input className="form-input" type="text" id="profile-name" placeholder="Your name" />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="profile-email">Email</label>
                  <input className="form-input" type="email" id="profile-email" placeholder="you@example.com" />
                </div>

                <p id="profile-error" className="form-error" hidden></p>
                <p id="profile-success" className="form-success" hidden></p>

                <button type="submit" className="btn btn--primary">Save Changes</button>
              </form>
            </section>

            <section className="card">
              <h2 className="card__title">Change Password</h2>
              <p className="card__desc">Use at least 6 characters.</p>

              <form id="password-form">
                <div className="form-group">
                  <label className="form-label" htmlFor="current-password">Current password</label>
                  <input className="form-input" type="password" id="current-password" placeholder="Current password" />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label" htmlFor="new-password">New password</label>
                    <input className="form-input" type="password" id="new-password" placeholder="New password" />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="confirm-password">Confirm</label>
                    <input className="form-input" type="password" id="confirm-password" placeholder="Repeat new password" />
                  </div>
                </div>

                <p id="password-error" className="form-error" hidden></p>
                <p id="password-success" className="form-success" hidden></p>

                <button type="submit" className="btn btn--primary">Update Password</button>
              </form>
            </section>

            <section className="card card--danger">
              <h2 className="card__title">Delete Account</h2>
              <p className="card__desc">This removes your account and logs you out. It cannot be undone.</p>
              <button id="delete-account-btn" className="btn btn--danger" type="button">Delete My Account</button>
            </section>

          </div> 
          </>
    );
}

export default SettingPage;