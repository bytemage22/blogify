import { Outlet } from "react-router-dom"
import './layouts.css';

import Sidebar from '../components/Sidebar';

function AdminLayout() {
  return (
    <div className="admin-layout">
      <div>
        <Sidebar />
      </div>

      <main>
        <Outlet />
      </main>
    </div>
  )
}

export default AdminLayout