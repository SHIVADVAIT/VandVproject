import axios from 'axios';

export async function fetchJobs() {
  const res = await axios.get('http://localhost:8080/api/jobs'); // Your Go API
  return res.data;
}