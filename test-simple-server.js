// 测试简单服务器
const http = require('http');

// 创建HTTP请求选项
const options = {
    hostname: 'localhost',
    port: 3004,
    path: '/api/test',
    method: 'POST',
    headers: {
        'Content-Type': 'application/json'
    }
};

console.log('正在测试连接到 http://localhost:3004...');

// 创建请求
const req = http.request(options, (res) => {
    console.log(`状态码: ${res.statusCode}`);
    console.log(`响应头: ${JSON.stringify(res.headers)}`);
    
    res.on('data', (chunk) => {
        console.log(`响应数据: ${chunk}`);
    });
    
    res.on('end', () => {
        console.log('响应结束');
        console.log('测试成功！');
    });
});

// 发送请求数据
req.write(JSON.stringify({ test: 'data' }));

// 处理请求错误
req.on('error', (e) => {
    console.error(`请求错误: ${e.message}`);
    console.error(`错误类型: ${e.code}`);
    console.error(`错误栈: ${e.stack}`);
});

// 结束请求
req.end();
