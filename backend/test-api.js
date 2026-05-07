import axios from "axios";

const API_URL = "http://localhost:5000";

const testAPI = async () => {
  try {
    // Test registration
    console.log("Testing registration...");
    const registerRes = await axios.post(`${API_URL}/auth/register`, {
      username: "testuser2",
      password: "testpass123"
    });
    console.log("Registration success:", registerRes.data);

    // Test login
    console.log("\nTesting login...");
    const loginRes = await axios.post(`${API_URL}/auth/login`, {
      username: "testuser2",
      password: "testpass123"
    });
    console.log("Login success:", loginRes.data);
    const token = loginRes.data.token;

    // Test add article (protected)
    console.log("\nTesting add article...");
    const articleRes = await axios.post(
      `${API_URL}/articles`,
      {
        title: "Test Article",
        content: "This is a test article content."
      },
      {
        headers: { Authorization: `Bearer ${token}` }
      }
    );
    console.log("Add article success:", articleRes.data);

    // Test list articles (public)
    console.log("\nTesting list articles...");
    const articlesRes = await axios.get(`${API_URL}/articles`);
    console.log("Articles:", articlesRes.data);

    console.log("\nAll tests passed!");
    process.exit(0);
  } catch (error) {
    console.error("Test failed:", error.response?.data || error.message);
    process.exit(1);
  }
};

testAPI();