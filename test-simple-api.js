// 简单的API测试脚本
const axios = require('axios');

async function testSimpleGet() {
    console.log('测试简单GET请求...');
    try {
        const response = await axios.get('http://localhost:3003/api/products');
        console.log('GET请求成功:', response.data);
    } catch (error) {
        console.error('GET请求失败:', error.message);
        if (error.response) {
            console.error('响应状态码:', error.response.status);
            console.error('响应数据:', error.response.data);
        }
    }
}

async function testPing() {
    console.log('测试简单ping...');
    try {
        const response = await axios.get('http://localhost:3003/ping');
        console.log('Ping请求成功:', response.data);
    } catch (error) {
        console.error('Ping请求失败:', error.message);
    }
}

async function runTests() {
    console.log('开始简单API测试...');
    await testPing();
    await testSimpleGet();
    console.log('测试完成！');
}

runTests();