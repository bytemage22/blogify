import { Outlet } from "react-router-dom"

import Sidebar from '../components/Sidebar';

function AdminLayout() {
  return (
    <div>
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