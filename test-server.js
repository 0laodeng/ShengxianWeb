const http = require('http');
const fs = require('fs');
const path = require('path');

// 创建日志目录
const logDir = path.join(__dirname, 'logs');
if (!fs.existsSync(logDir)) {
    fs.mkdirSync(logDir);
}

// 日志记录函数
function logToFile(message) {
    const now = new Date();
    const timestamp = now.toISOString().replace('T', ' ').substring(0, 19);
    const logMessage = `[${timestamp}] ${message}\n`;
    
    console.log(logMessage.trim());
    
    const logFileName = `app-${now.toISOString().substring(0, 10)}.log`;
    const logFilePath = path.join(logDir, logFileName);
    
    fs.appendFileSync(logFilePath, logMessage);
}

// 创建HTTP服务器
const server = http.createServer((req, res) => {
    logToFile(`[Server] 收到请求: ${req.method} ${req.url}`);
    
    // 添加CORS头
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    
    // 处理预检请求
    if (req.method === 'OPTIONS') {
        res.writeHead(204);
        res.end();
        return;
    }
    
    // 简单的API响应
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ success: true, message: '服务器运行正常' }));
});

// 启动服务器
const PORT = 3004;
server.listen(PORT, () => {
    logToFile(`服务器正在运行，端口: ${PORT}`);
    logToFile(`访问地址: http://localhost:${PORT}`);
});

// 捕获未处理的异常
process.on('uncaughtException', (err) => {
    logToFile(`未处理的异常: ${err.message}`);
    logToFile(`异常堆栈: ${err.stack}`);
    process.exit(1);
});

// 捕获未处理的Promise拒绝
process.on('unhandledRejection', (reason, promise) => {
    logToFile(`未处理的Promise拒绝: ${reason}`);
    logToFile(`Promise: ${promise}`);
});