import AnalyticsWidget from "../components/AnalyticsWidget";

function Users() {
  return (
    <>
      <h2>User Analytics</h2>
      <div className="row mt-4">
        <AnalyticsWidget title="Active Users" value="5,430" icon="bi-person-check" color="success" />
        <AnalyticsWidget title="New Users" value="320" icon="bi-person-plus" color="primary" />
        <AnalyticsWidget title="Churn Rate" value="2.1%" icon="bi-arrow-down" color="danger" />
      </div>
    </>
  );
}

export default Users;
