const axios = require('axios');

const API = 'http://localhost:8000/api/tasks';

async function testApi() {
    try {
        console.log('Testing GET...');
        const res = await axios.get(API);
        console.log('GET 200 OK. Tasks:', res.data.length);

        console.log('Testing POST...');
        const postRes = await axios.post(API, { text: 'API Test Task' });
        console.log('POST 201 Created:', postRes.data._id);

        console.log('Testing DELETE...');
        await axios.delete(`${API}/${postRes.data._id}`);
        console.log('DELETE 200 OK');

    } catch (err) {
        if (err.response) {
            console.error('API Error:', err.response.status, err.response.data);
        } else {
            console.error('Network Error:', err.message);
        }
    }
}

testApi();
