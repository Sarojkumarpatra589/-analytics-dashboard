function AnalyticsWidget({ title, value, icon, color }) {
  return (
    <div className="col-md-3 mb-4">
      <div className={`card text-white bg-${color} h-100 shadow`}>
        <div className="card-body">
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <h6>{title}</h6>
              <h3>{value}</h3>
            </div>
            <i className={`bi ${icon} fs-1`}></i>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AnalyticsWidget;
