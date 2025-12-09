const http = require('http');

console.log('=== 测试 HTTP 服务器 listen 方法 ===');

// 创建最基本的服务器
const server = http.createServer((req, res) => {
    res.end('Hello World');
});

const PORT = 3004;

// 尝试监听端口
console.log(`尝试在端口 ${PORT} 上监听...`);

server.listen(PORT, '0.0.0.0', (err) => {
    if (err) {
        console.error('监听失败:', err);
        return;
    }
    
    console.log('监听成功!');
    
    // 获取服务器地址信息
    const address = server.address();
    console.log('服务器地址信息:', address);
    
    if (address) {
        const host = address.address === '0.0.0.0' ? 'localhost' : address.address;
        const port = address.port;
        console.log(`服务器运行在 http://${host}:${port}`);
        
        // 检查服务器是否真的在监听
        try {
            require('net').connect(port, host, () => {
                console.log('✅ 可以连接到服务器');
                process.exit(0);
            }).on('error', (err) => {
                console.error('❌ 无法连接到服务器:', err);
                process.exit(1);
            });
        } catch (err) {
            console.error('❌ 连接测试出错:', err);
            process.exit(1);
        }
    } else {
        console.error('❌ 服务器地址信息为空');
        process.exit(1);
    }
});

// 监听错误事件
server.on('error', (err) => {
    console.error('服务器错误事件:', err);
    console.error('错误代码:', err.code);
    console.error('错误地址:', err.address);
    console.error('错误端口:', err.port);
});

// 5秒后如果没有响应，超时退出
setTimeout(() => {
    console.error('❌ 测试超时');
    process.exit(1);
}, 5000);