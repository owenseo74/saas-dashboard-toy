import { useState, useEffect } from 'react'

function App() {
  const [type, setType] = useState('daily');
  const [trafficData, setTrafficData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTraffic = async () => {
      setLoading(true);
      try {
        const response = await fetch(`/api/traffic?type=${type}`);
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
  }, [type]);

  const { today, history } = trafficData || {};
  const maxVisitors = history ? Math.max(...history.map(h => h.visitors), 1) : 1;

  return (
    <div className="dashboard-container">
      <header className="header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1>Traffic Overview</h1>
          <p>Today's live traffic status and analytics</p>
        </div>
        <div className="toggle-buttons">
          <button 
            className={`toggle-btn ${type === 'daily' ? 'active' : ''}`}
            onClick={() => setType('daily')}
          >
            일간
          </button>
          <button 
            className={`toggle-btn ${type === 'weekly' ? 'active' : ''}`}
            onClick={() => setType('weekly')}
          >
            주간
          </button>
        </div>
      </header>

      {error && (
        <div className="loading-container" style={{color: '#ef4444', height: '50vh'}}>Error: {error}</div>
      )}

      {loading && !error ? (
        <div className="loading-container" style={{height: '50vh'}}>데이터를 불러오는 중입니다...</div>
      ) : trafficData && !error ? (
        <>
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
        </>
      ) : null}
    </div>
  )
}

export default App
