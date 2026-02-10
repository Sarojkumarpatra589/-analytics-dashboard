import AnalyticsWidget from "../components/AnalyticsWidget";

function Reports() {
  return (
    <>
      <h2>Reports Summary</h2>
      <div className="row mt-4">
        <AnalyticsWidget title="Reports Generated" value="78" icon="bi-file-earmark-text" color="info" />
        <AnalyticsWidget title="Pending Reports" value="5" icon="bi-hourglass-split" color="warning" />
      </div>
    </>
  );
}

export default Reports;
