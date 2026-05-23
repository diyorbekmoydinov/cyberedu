// HunterEdu API Configuration
const API_BASE_URL = 'https://cool-years-melt.loca.lt/api';

async function apiFetch(endpoint, options = {}) {
    const token = localStorage.getItem('HunterEdu_token');
    
    const headers = {
        'Content-Type': 'application/json',
        ...options.headers
    };

    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        ...options,
        headers
    });

    if (response.status === 401) {
        // Token expired or invalid
        localStorage.removeItem('HunterEdu_token');
        localStorage.removeItem('HunterEdu_session');
        window.location.href = 'login.html';
    }

    return response;
}
