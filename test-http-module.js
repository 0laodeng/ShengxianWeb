// 测试http模块
const http = require('http');

console.log('开始测试http模块...');

// 测试1: 检查http模块是否可用
console.log('1. http模块:', http);
console.log('2. http.createServer:', typeof http.createServer);
console.log('3. http.request:', typeof http.request);

// 测试2: 创建服务器并监听
console.log('\n4. 创建服务器...');
const server = http.createServer((req, res) => {
    console.log('收到请求:', req.method, req.url);
    res.end('测试响应');
});

console.log('5. 服务器对象:', server);
console.log('6. 服务器监听方法:', typeof server.listen);

// 测试3: 尝试监听端口
console.log('\n7. 尝试监听端口 3007...');
server.listen(3007, () => {
    console.log('8. 服务器已成功启动，端口:', 3007);
    console.log('9. 服务器地址:', server.address());
    
    // 测试4: 尝试向自己发送请求
    console.log('\n10. 尝试向自己发送请求...');
    const req = http.request({
        hostname: 'localhost',
        port: 3007,
        path: '/',
        method: 'GET'
    }, (res) => {
        console.log('11. 请求成功，状态码:', res.statusCode);
        res.on('data', (chunk) => {
            console.log('12. 响应数据:', chunk.toString());
        });
        res.on('end', () => {
            console.log('13. 响应结束');
            console.log('\n测试完成！');
            server.close();
        });
    });
    
    req.on('error', (e) => {
        console.error('14. 请求错误:', e.message);
        console.error('15. 错误代码:', e.code);
        server.close();
    });
    
    req.end();
});

server.on('error', (err) => {
    console.error('16. 服务器错误:', err.message);
    console.error('17. 错误代码:', err.code);
});

console.log('18. 测试脚本继续执行...');
