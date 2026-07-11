import Sidebar from "../../components/layout/Sidebar";
import Topbar from "../../components/layout/Topbar";

function DashboardPage() {
  return (
    <div style={{ display: "flex" }}>
      <Sidebar />

      <div style={{ flex: 1, padding: "20px" }}>
        <Topbar />

        <h2>Welcome to FAATPRO CRM</h2>

        <p>This is the Dashboard.</p>
      </div>
    </div>
  );
}

export default DashboardPage;