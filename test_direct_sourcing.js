const http = require('http');

// 测试产地直采API
function testDirectSourcingAPI() {
    console.log('测试产地直采API...');
    
    const options = {
        hostname: 'localhost',
        port: 3001,
        path: '/api/direct-sourcing/provinces',
        method: 'GET'
    };
    
    const req = http.request(options, (res) => {
        console.log(`状态码: ${res.statusCode}`);
        
        let data = '';
        
        res.on('data', (chunk) => {
            data += chunk;
        });
        
        res.on('end', () => {
            try {
                const result = JSON.parse(data);
                console.log('API响应:', JSON.stringify(result, null, 2));
                
                if (result.success) {
                    console.log(`成功获取到 ${result.provinces.length} 个省份`);
                    result.provinces.forEach(province => {
                        console.log(`${province.name}: ${province.products.length} 个商品`);
                    });
                } else {
                    console.error('API调用失败:', result.message);
                }
            } catch (error) {
                console.error('解析API响应失败:', error);
                console.error('原始响应:', data);
            }
        });
    });
    
    req.on('error', (error) => {
        console.error('请求失败:', error);
    });
    
    req.end();
}

testDirectSourcingAPI();
