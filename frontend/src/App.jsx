import { useState, useEffect } from 'react'

function App() {
  const [trafficData, setTrafficData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTraffic = async () => {
      try {
        const response = await fetch('/api/traffic');
        if (!response.ok) {
          throw new Error('Failed to fetch traffic data');
        }
        const data = await response.json();
        setTrafficData(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchTraffic();
  }, []);

  if (loading) {
    return <div className="loading-container">Loading Dashboard...</div>;
  }

  if (error) {
    return <div className="loading-container" style={{color: '#ef4444'}}>Error: {error}</div>;
  }

  const { today, history } = trafficData;
  const maxVisitors = Math.max(...history.map(h => h.visitors), 1);

  return (
    <div className="dashboard-container">
      <header className="header">
        <h1>Traffic Overview</h1>
        <p>Today's live traffic status and analytics</p>
      </header>

      <div className="metrics-grid">
        <div className="metric-card">
          <div className="metric-title">Total Visitors</div>
          <div className="metric-value">{today.totalVisitors.toLocaleString()}</div>
        </div>
        <div className="metric-card">
          <div className="metric-title">Active Users</div>
          <div className="metric-value">{today.activeUsers.toLocaleString()}</div>
        </div>
        <div className="metric-card">
          <div className="metric-title">Page Views</div>
          <div className="metric-value">{today.totalPageViews.toLocaleString()}</div>
        </div>
        <div className="metric-card">
          <div className="metric-title">Bounce Rate</div>
          <div className="metric-value">{today.bounceRate}</div>
        </div>
        <div className="metric-card">
          <div className="metric-title">신규 가입자</div>
          <div className="metric-value">{today.newUsers}명</div>
        </div>
      </div>

      <div className="chart-section">
        <h2 className="chart-title">Visitors Over Last 24 Hours</h2>
        <div className="chart-bars">
          {history.map((point, index) => {
            const heightPercent = (point.visitors / maxVisitors) * 100;
            return (
              <div key={index} className="bar-container" title={`${point.time}: ${point.visitors} visitors`}>
                <div 
                  className="bar" 
                  style={{ height: `${heightPercent}%` }}
                ></div>
                {index % 4 === 0 && <span className="bar-label">{point.time}</span>}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  )
}

export default App
