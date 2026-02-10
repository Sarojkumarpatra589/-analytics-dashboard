import AnalyticsWidget from "../components/AnalyticsWidget";

function Revenue() {
  return (
    <>
      <h2>Revenue Analytics</h2>
      <div className="row mt-4">
        <AnalyticsWidget title="Monthly Revenue" value="₹2.3L" icon="bi-cash" color="success" />
        <AnalyticsWidget title="Quarterly Revenue" value="₹6.8L" icon="bi-wallet2" color="primary" />
        <AnalyticsWidget title="Refunds" value="₹12K" icon="bi-arrow-counterclockwise" color="danger" />
      </div>
    </>
  );
}

export default Revenue;
