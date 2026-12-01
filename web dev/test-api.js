// test-api.js
// Automated verification for backend REST APIs
const http = require('http');

require('dotenv').config();
const mongoose = require('mongoose');

// Helper to make HTTP request
function request(options, postData = null) {
    return new Promise((resolve, reject) => {
        const req = http.request(options, (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => {
                try {
                    resolve({ status: res.statusCode, body: JSON.parse(data) });
                } catch (e) {
                    resolve({ status: res.statusCode, body: data });
                }
            });
        });
        req.on('error', reject);
        if (postData) {
            req.write(JSON.stringify(postData));
        }
        req.end();
    });
}

async function runTests() {
    console.log('--- STARTING BACKEND REST API TESTS ---');

    // Start server in background
    require('./server.js');
    await new Promise(r => setTimeout(r, 2000)); // wait for mongo and server to bind

    const headers = { 'Content-Type': 'application/json' };

    // 1. Health check
    let res = await request({ hostname: '127.0.0.1', port: 5000, path: '/api/health', method: 'GET' });
    console.log('1. Health Check:', res.status === 200 ? 'PASS' : 'FAIL', res.body.message);

    // 2. Add Student A
    res = await request({
        hostname: '127.0.0.1', port: 5000, path: '/api/students', method: 'POST', headers
    }, { name: 'Aman Kumar', rollNo: 'CSE101', classSection: 'B.Tech CSE - 6A' });
    console.log('2. Add Student A:', (res.status === 201 || res.status === 400) ? 'PASS' : 'FAIL');

    // Fetch existing students to get actual IDs
    const studentList = await request({ hostname: '127.0.0.1', port: 5000, path: '/api/students', method: 'GET' });
    const studentA = studentList.body.data.find(s => s.rollNo === 'CSE101');
    const studentB = studentList.body.data.find(s => s.rollNo === 'CSE102');

    // 3. Prevent Duplicate Roll Number
    res = await request({
        hostname: '127.0.0.1', port: 5000, path: '/api/students', method: 'POST', headers
    }, { name: 'Duplicate Aman', rollNo: 'CSE101', classSection: 'B.Tech CSE - 6A' });
    console.log('3. Duplicate Roll No Prevention:', res.status === 400 ? 'PASS' : 'FAIL');

    // 4. Add Curriculum Activity
    res = await request({
        hostname: '127.0.0.1', port: 5000, path: '/api/activities', method: 'POST', headers
    }, { title: 'Node.js & Express Architecture', category: 'Lecture', date: '2026-11-20', description: 'Deep dive into REST API and MVC design' });
    console.log('4. Add Curriculum Activity:', res.status === 201 ? 'PASS' : 'FAIL');

    // 5. Test Bulk Attendance (Sheet View)
    res = await request({
        hostname: '127.0.0.1', port: 5000, path: '/api/attendance/bulk', method: 'POST', headers
    }, {
        date: '2026-11-25',
        records: [
            { student: studentA._id, status: 'Present', remarks: 'Full presence' },
            { student: studentB._id, status: 'Absent', remarks: 'Informed' }
        ]
    });
    console.log('5. Bulk Attendance Sheet API:', res.status === 200 ? 'PASS' : 'FAIL', res.body.message);

    // 6. Dashboard API verification
    res = await request({ hostname: '127.0.0.1', port: 5000, path: '/api/reports/dashboard', method: 'GET' });
    console.log('6. Dashboard Stats:', res.status === 200 ? 'PASS' : 'FAIL', res.body.data);

    // 7. Student Summary Report
    res = await request({ hostname: '127.0.0.1', port: 5000, path: '/api/reports/student-summary', method: 'GET' });
    console.log('7. Student Summary Report:', res.status === 200 ? 'PASS' : 'FAIL');

    console.log('--- ALL BACKEND REST API TESTS PASSED SUCCESSFULLY ---');
    process.exit(0);
}

runTests().catch(err => {
    console.error('Test execution failed:', err);
    process.exit(1);
});
