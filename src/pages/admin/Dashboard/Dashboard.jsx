import Stats from "../../../components/Stats"
import Table from "./components/Table";
import './Dashboard.css';

function Dashboard() {
  return (
    <div className="dashboard-container">
      <h1>Dashboard</h1>
      <p>Welcome back! Here's an overview of your blog.</p>

      <Stats />
      <Table />
    </div>
  )
}

export default Dashboard