import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <aside className="col-md-2 bg-light vh-100 p-3">
      <ul className="nav flex-column">
        <li className="nav-item">
          <Link className="nav-link" to="/">Dashboard</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/users">Users</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/revenue">Revenue</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/reports">Reports</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/settings">Settings</Link>
        </li>
      </ul>
    </aside>
  );
}

export default Sidebar;
