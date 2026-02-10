import AnalyticsWidget from "../components/AnalyticsWidget";

function Dashboard() {
  return (
    <>
      <h2>Dashboard Overview</h2>
      <div className="row mt-4">
        <AnalyticsWidget title="Total Users" value="12,450" icon="bi-people" color="primary" />
        <AnalyticsWidget title="Revenue" value="₹8.5L" icon="bi-currency-rupee" color="success" />
        <AnalyticsWidget title="Subscriptions" value="1,280" icon="bi-box" color="warning" />
        <AnalyticsWidget title="Growth" value="18%" icon="bi-graph-up" color="info" />
      </div>
    </>
  );
}

export default Dashboard;
