function Boot() {
  return (
    <div>
      <h1 style={{textAlign:"center"}}>PLANTERA</h1>

      <nav className="navbar navbar-expand-lg navbar-light bg-light">
        <a className="navbar-brand" href="#">Prime</a>

         <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav">
            <li className="nav-item active">
              <a className="nav-link" href="#">Home</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">About</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">Contact</a>
            </li>
            <li className="nav-item">
              <a className="nav-link disabled" href="#">Login</a>
            </li>
          </ul>
        </div>
      </nav>

      <form>

  <div className="mb-3">
    <label htmlFor="name" className="form-label">
      Full Name
    </label>
    <input
      type="text"
      className="form-control"
      id="name"
      placeholder="Enter your name"
      required
    />
  </div>


  <div className="mb-3">
    <label htmlFor="email" className="form-label">
      Email address
    </label>
    <input
      type="email"
      className="form-control"
      id="email"
      placeholder="Enter your email"
      required
    />
    <div className="form-text">
      We'll never share your email with anyone else.
    </div>
  </div>


  <div className="mb-3">
    <label htmlFor="password" className="form-label">
      Password
    </label>
    <input
      type="password"
      className="form-control"
      id="password"
      placeholder="Enter password"
      required
    />
  </div>

 
  <div className="mb-3">
    <label htmlFor="repassword" className="form-label">
      Confirm Password
    </label>
    <input
      type="password"
      className="form-control"
      id="repassword"
      placeholder="Re-enter password"
      required
    />
  </div>

  <button type="submit" className="btn btn-primary w-100">
    Submit
  </button>
</form>


      <p>
        Welcome to PlantEra, your ultimate destination for all things plants!
        Whether you're a seasoned gardener or just starting out, we've got
        everything you need to nurture your green thumb.
      </p>

      <p style={{textAlign:"center"}}>© copyright@abc.com</p>
    </div>
  );
}
export default Boot;
