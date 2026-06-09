const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Mock traffic data
const getTrafficData = () => {
  const currentHour = new Date().getHours();
  
  // Generate mock time-series data for the last 24 hours
  const history = Array.from({ length: 24 }).map((_, i) => ({
    time: `${(currentHour - 23 + i + 24) % 24}:00`,
    visitors: Math.floor(Math.random() * 500) + 100,
    pageViews: Math.floor(Math.random() * 1500) + 300,
  }));

  return {
    today: {
      totalVisitors: history.reduce((acc, curr) => acc + curr.visitors, 0),
      activeUsers: Math.floor(Math.random() * 150) + 20,
      newUsers: 150,
      totalPageViews: history.reduce((acc, curr) => acc + curr.pageViews, 0),
      bounceRate: `${(Math.random() * 15 + 30).toFixed(1)}%`
    },
    history
  };
};

app.get('/api/traffic', (req, res) => {
  const type = req.query.type || 'daily';
  
  // 기존 데이터 구조를 유지하면서 요구사항대로 트래픽 수만 분기하여 하드코딩합니다.
  const data = getTrafficData();
  
  if (type === 'weekly') {
    data.today.totalVisitors = 3500;
  } else {
    data.today.totalVisitors = 500;
  }
  
  res.json(data);
});

app.listen(PORT, () => {
  console.log(`Backend server is running on http://localhost:${PORT}`);
});
