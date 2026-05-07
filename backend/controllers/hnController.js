import axios from "axios";

const HN_API_BASE = "https://hacker-news.firebaseio.com/v0";

// Get top stories from Hacker News
export const getTopStories = async (req, res) => {
  try {
    // Add cache control headers to prevent caching
    res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
    res.setHeader('Pragma', 'no-cache');
    res.setHeader('Expires', '0');
    
    const fetchTime = new Date().toISOString();
    console.log('[BACKEND] Fetching TOP stories from HN API at:', fetchTime);
    
    // Get top story IDs (limit to 10 for faster response)
    const topStoriesResponse = await axios.get(`${HN_API_BASE}/topstories.json`);
    const storyIds = topStoriesResponse.data.slice(0, 10);

    // Fetch details for each story
    const stories = [];
    for (const id of storyIds) {
      try {
        const storyResponse = await axios.get(`${HN_API_BASE}/item/${id}.json`);
        const story = storyResponse.data;
        
        if (story && story.title) {
          stories.push({
            id: story.id,
            title: story.title,
            url: story.url || `https://news.ycombinator.com/item?id=${story.id}`,
            score: story.score,
            by: story.by,
            time: new Date(story.time * 1000).toISOString(),
            descendants: story.descendants || 0
          });
        }
      } catch (err) {
        console.error(`Error fetching story ${id}:`, err.message);
      }
    }

    console.log('[BACKEND] Returning', stories.length, 'top stories, fetched at:', fetchTime);
    res.json({ stories, fetchTime });
  } catch (error) {
    console.error("Hacker News API error:", error);
    res.status(500).json({ error: "Failed to fetch Hacker News stories" });
  }
};

// Get new stories from Hacker News
export const getNewStories = async (req, res) => {
  try {
    // Add cache control headers
    res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
    res.setHeader('Pragma', 'no-cache');
    res.setHeader('Expires', '0');
    
    const fetchTime = new Date().toISOString();
    console.log('[BACKEND] Fetching NEW stories from HN API at:', fetchTime);
    
    const newStoriesResponse = await axios.get(`${HN_API_BASE}/newstories.json`);
    // Get a pool of 50 stories and pick 10 at a random offset to show different stories on each refresh
    const allIds = newStoriesResponse.data.slice(0, 50);
    const maxStart = Math.max(1, allIds.length - 10);
    const startIndex = Math.floor(Math.random() * maxStart);
    const storyIds = allIds.slice(startIndex, startIndex + 10);
    console.log(`[BACKEND] Fetching 10 new stories from index ${startIndex} (pool of ${allIds.length})`);

    const stories = [];
    for (const id of storyIds) {
      try {
        const storyResponse = await axios.get(`${HN_API_BASE}/item/${id}.json`);
        const story = storyResponse.data;
        
        if (story && story.title) {
          stories.push({
            id: story.id,
            title: story.title,
            url: story.url || `https://news.ycombinator.com/item?id=${story.id}`,
            score: story.score,
            by: story.by,
            time: new Date(story.time * 1000).toISOString(),
            descendants: story.descendants || 0
          });
        }
      } catch (err) {
        console.error(`Error fetching story ${id}:`, err.message);
      }
    }

    console.log('[BACKEND] Returning', stories.length, 'new stories, fetched at:', fetchTime);
    res.json({ stories, fetchTime });
  } catch (error) {
    console.error("Hacker News API error:", error);
    res.status(500).json({ error: "Failed to fetch Hacker News stories" });
  }
};