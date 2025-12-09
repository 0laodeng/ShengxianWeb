const http = require('http');

// 测试商品数据
const testProduct = {
    name: '测试商品',
    category: '水果',
    price: 29.99,
    image: 'https://via.placeholder.com/200x200',
    description: '这是一个测试商品',
    isSpecialOffer: false,
    isFlashSale: false,
    stock: 100
};

// 创建请求选项
const options = {
    hostname: 'localhost',
    port: 3001,
    path: '/api/products',
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(JSON.stringify(testProduct))
    }
};

// 创建请求
const req = http.request(options, (res) => {
    console.log(`状态码: ${res.statusCode}`);
    console.log(`响应头: ${JSON.stringify(res.headers)}`);
    
    res.on('data', (d) => {
        process.stdout.write(d);
    });
    
    res.on('end', () => {
        console.log('\n响应结束');
    });
});

// 处理请求错误
req.on('error', (e) => {
    console.error(`请求错误: ${e.message}`);
    console.error('错误栈:', e.stack);
});

// 写入请求体
req.write(JSON.stringify(testProduct));
req.end();
