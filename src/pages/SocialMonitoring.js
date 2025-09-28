import React from 'react';
import './SocialMonitoring.css';

export default function SocialMonitoring() {
  return (
    <div className="social-monitoring">
      <header className="social-monitoring-header">
        <h2>Social Media Monitoring</h2>
        <span className="social-monitoring-sub">NLP-powered disaster detection from social platforms</span>
        <span className="live-monitoring">● Live Monitoring</span>
        <button className="refresh-btn">Refresh</button>
      </header>
      <div className="social-monitoring-cards">
        <div className="sm-card total-posts">
          <div className="sm-card-title">Total Posts</div>
          <div className="sm-card-value">2,593</div>
          <div className="sm-card-desc">↑ 23% from last hour</div>
        </div>
        <div className="sm-card high-priority">
          <div className="sm-card-title">High Priority</div>
          <div className="sm-card-value">2</div>
          <div className="sm-card-desc">Requires attention</div>
        </div>
        <div className="sm-card verified-sources">
          <div className="sm-card-title">Verified Sources</div>
          <div className="sm-card-value">2</div>
          <div className="sm-card-desc">Trusted accounts</div>
        </div>
        <div className="sm-card ai-accuracy">
          <div className="sm-card-title">AI Accuracy</div>
          <div className="sm-card-value">87%</div>
          <div className="sm-card-desc">NLP processing</div>
        </div>
      </div>
      <div className="social-monitoring-search">
        <input type="text" placeholder="Search posts by content or keywords..." />
        <div className="sm-search-filters">
          <button className="active">All</button>
          <button>High Priority</button>
          <button>Medium Priority</button>
          <button>Low Priority</button>
        </div>
      </div>
      <div className="social-monitoring-main">
        <div className="social-monitoring-posts">
          <div className="sm-post high-priority">
            <div className="sm-post-header">
              <span className="sm-user">@delhi_citizen_1</span>
              <span className="sm-time">5 minutes ago</span>
              <span className="sm-platform">Twitter</span>
            </div>
            <div className="sm-post-content">Heavy flooding in Lajpat Nagar area! Water up to knee level. Roads completely blocked. #DelhiFloods #Emergency</div>
            <div className="sm-post-meta">
              <span>45</span> <span>23</span> <span>12</span>
            </div>
            <div className="sm-keywords">Keywords: <span>flooding</span> <span>emergency</span> <span>blocked roads</span></div>
            <div className="sm-linked-report">Linked Reports: <span className="sm-report-id">DR2024047</span></div>
            <div className="sm-location">Lajpat Nagar, Delhi</div>
            <div className="sm-priority-label">High Priority</div>
            <div className="sm-ai-score">AI: 89%</div>
            <div className="sm-sentiment">Sentiment: negative</div>
            <button className="sm-view-original">View Original</button>
          </div>
          <div className="sm-post high-priority">
            <div className="sm-post-header">
              <span className="sm-user">Delhi Traffic Updates</span>
              <span className="sm-verified">Verified</span>
              <span className="sm-time">12 minutes ago</span>
              <span className="sm-platform">Facebook</span>
            </div>
            <div className="sm-post-content">Traffic alert: Major fire reported at Karol Bagh market. Fire brigade on site. Avoid the area. Alternative routes suggested.</div>
            <div className="sm-post-meta">
              <span>156</span> <span>18</span> <span>34</span>
            </div>
            <div className="sm-keywords">Keywords: <span>fire</span> <span>traffic alert</span> <span>avoid area</span></div>
            <div className="sm-linked-report">Linked Reports: <span className="sm-report-id">DR2024046</span></div>
            <div className="sm-location">Karol Bagh, Delhi</div>
            <div className="sm-priority-label">High Priority</div>
            <div className="sm-ai-score">AI: 94%</div>
            <div className="sm-sentiment">Sentiment: negative</div>
            <button className="sm-view-original">View Original</button>
          </div>
          <div className="sm-post medium-priority">
            <div className="sm-post-header">
              <span className="sm-user">@rohini_resident</span>
              <span className="sm-time">1 hour ago</span>
              <span className="sm-platform">Instagram</span>
            </div>
            <div className="sm-post-content">Water logging at Ring Road, traffic slow but not stopped. #DelhiRain</div>
            <div className="sm-post-meta">
              <span>56</span> <span>12</span> <span>8</span>
            </div>
            <div className="sm-keywords">Keywords: <span>rain</span> <span>traffic</span></div>
            <div className="sm-linked-report">Linked Reports: <span className="sm-report-id">DR2024045</span></div>
            <div className="sm-location">Ring Road, Delhi</div>
            <div className="sm-priority-label">Medium</div>
            <div className="sm-ai-score">AI: 76%</div>
          </div>
        </div>
        <div className="social-monitoring-side">
          <div className="sm-trending">
            <div className="sm-trending-title"># Trending Keywords</div>
            <ul>
              <li>#DelhiFloods <span>1247</span></li>
              <li>#KarolBagFire <span>856</span></li>
              <li>#TrafficAlert <span>634</span></li>
              <li>#DelhiRain <span>423</span></li>
              <li>#Emergency <span>345</span></li>
              <li>#RoadBlock <span>234</span></li>
            </ul>
          </div>
          <div className="sm-platform-status">
            <div className="sm-platform-title">Platform Status</div>
            <ul>
              <li>Twitter <span className="sm-status-dot online" /> 1247</li>
              <li>Facebook <span className="sm-status-dot online" /> 856</li>
              <li>Instagram <span className="sm-status-dot online" /> 423</li>
              <li>LinkedIn <span className="sm-status-dot offline" /> 67</li>
            </ul>
          </div>
          <div className="sm-ai-processing">
            <div className="sm-ai-title">AI Processing</div>
            <div>Posts Processed: <span>2,593</span></div>
            <div>Accuracy Rate: <span>87%</span></div>
            <div>False Positives: <span>12%</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}
