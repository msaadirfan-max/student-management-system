import { BrowserRouter as Router, NavLink } from "react-router-dom";
import AppRoutes from "./routes/AppRoutes";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import './styles/App.css';

function App() {
  return (
    <Router>
      <header>
        <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm">
          <div className="container">
            <NavLink className="navbar-brand fw-bold" to="/">
              🎓 Student Management System
            </NavLink>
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
              <ul className="navbar-nav ms-auto">
                {[
                  { path: "/", label: "Home" },
                  { path: "/students", label: "Student List" },
                  { path: "/add", label: "Add Student" },
                ].map(({ path, label }) => (
                  <li className="nav-item" key={path}>
                    <NavLink
                      to={path}
                      end={path === "/"}
                      className={({ isActive }) =>
                        "nav-link px-3" + (isActive ? " active fw-bold" : "")
                      }
                    >
                      {label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </nav>
      </header>

      <main className="container my-5">
        <div className="p-4 rounded shadow-sm bg-light">
          <AppRoutes />
        </div>
      </main>
    </Router>
  );
}

export default App;
