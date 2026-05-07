import { useState, useEffect } from 'react';
import axios from 'axios';

function HNStories() {
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [tab, setTab] = useState('top');
  const [version, setVersion] = useState(0);
  const [lastFetched, setLastFetched] = useState(null);
  const [backendFetchTime, setBackendFetchTime] = useState(null);

  useEffect(() => {
    let isCancelled = false;
    
    const load = async () => {
      setLoading(true);
      setError('');
      setStories([]);
      
      const url = tab === 'top' ? '/api/hn/top' : '/api/hn/new';
      const cacheBuster = `?_t=${Date.now()}`;
      console.log('Fetching:', url, 'version:', version);
      
        try {
        const response = await axios.get(url + cacheBuster);
        if (!isCancelled) {
          console.log('Got', response.data.stories?.length, 'stories');
          setStories(response.data.stories || []);
          setLastFetched(new Date().toLocaleTimeString());
          setBackendFetchTime(response.data.fetchTime || null);
          console.log('Backend fetched at:', response.data.fetchTime);
        }
      } catch (err) {
        if (!isCancelled) {
          setError('Failed: ' + err.message);
          console.error('Error:', err);
        }
      } finally {
        if (!isCancelled) {
          setLoading(false);
        }
      }
    };
    
    load();
    
    return () => { isCancelled = true; };
  }, [tab, version]);

  const switchTab = (newTab) => {
    if (newTab !== tab) {
      console.log('Switching to:', newTab);
      setTab(newTab);
    }
  };

  const refresh = () => {
    console.log('Refreshing, new version:', version + 1);
    setVersion(v => v + 1);
  };

  if (loading) {
    return <div className="container">Loading Hacker News stories...</div>;
  }

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>Hacker News - {tab === 'top' ? 'Top Stories' : 'New Stories'}</h2>
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          {lastFetched && <span style={{ fontSize: '12px', color: '#666' }}>Frontend: {lastFetched}</span>}
          {backendFetchTime && <span style={{ fontSize: '12px', color: '#666' }}> | Backend: {new Date(backendFetchTime).toLocaleTimeString()}</span>}
          <button onClick={refresh} disabled={loading}>
            {loading ? 'Refreshing...' : 'Refresh'}
          </button>
        </div>
      </div>
      
      <div style={{ marginBottom: '20px' }}>
        <button 
          onClick={() => switchTab('top')} 
          style={{ 
            padding: '8px 16px', 
            marginRight: '10px',
            backgroundColor: tab === 'top' ? '#007bff' : '#f0f0f0',
            color: tab === 'top' ? 'white' : 'black',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Top Stories
        </button>
        <button 
          onClick={() => switchTab('new')} 
          style={{ 
            padding: '8px 16px',
            backgroundColor: tab === 'new' ? '#007bff' : '#f0f0f0',
            color: tab === 'new' ? 'white' : 'black',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          New Stories
        </button>
      </div>
      
      {error && <div className="error">{error}</div>}
      {stories.length === 0 ? (
        <p>No stories available.</p>
      ) : (
        stories.map((story) => (
          <div key={story.id} className="article">
            <h3>
              <a href={story.url} target="_blank" rel="noopener noreferrer">
                {story.title}
              </a>
            </h3>
            <small>
              {story.score} points by {story.by} |{' '}
              {story.descendants || 0} comments |{' '}
              {new Date(story.time).toLocaleString()}
            </small>
          </div>
        ))
      )}
      {stories.length > 0 && (
        <p style={{ fontSize: '12px', color: '#999', marginTop: '20px' }}>
          Showing {stories.length} stories. Check browser console (F12) for request details.
        </p>
      )}
    </div>
  );
}

export default HNStories;