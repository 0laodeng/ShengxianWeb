// 测试商品API的脚本
const axios = require('axios');

async function testAddProduct() {
    console.log('测试添加商品API...');
    
    try {
        const productData = {
            name: '测试商品',
            category: 'dairy',
            price: 9.99,
            image: 'https://via.placeholder.com/150',
            description: '这是一个测试商品',
            stock: 100,
            isSpecialOffer: false,
            isFlashSale: true,
            flashSaleEndTime: new Date(Date.now() + 86400000).toISOString() // 一天后
        };
        
        console.log('发送的请求数据:', { product: productData });
        
        const response = await axios.post('http://localhost:3003/api/products', {
            product: productData
        }, {
            headers: {
                'Content-Type': 'application/json'
            }
        });
        
        console.log('添加商品成功:', response.data);
        return response.data.product.id;
    } catch (error) {
        console.error('添加商品失败:', error);
        if (error.response) {
            console.error('响应状态码:', error.response.status);
            console.error('响应数据:', error.response.data);
        } else if (error.request) {
            console.error('没有收到响应:', error.request);
        } else {
            console.error('请求配置错误:', error.message);
        }
    }
}

async function testUpdateProduct(id) {
    console.log('测试更新商品API...');
    
    try {
        const updatedData = {
            name: '更新后的测试商品',
            price: 19.99,
            isSpecialOffer: true
        };
        
        const response = await axios.put(`http://localhost:3003/api/products/${id}`, {
            product: updatedData
        }, {
            headers: {
                'Content-Type': 'application/json'
            }
        });
        
        console.log('更新商品成功:', response.data);
    } catch (error) {
        console.error('更新商品失败:', error.response?.data || error.message);
    }
}

async function runTests() {
    console.log('开始测试商品API...');
    const productId = await testAddProduct();
    if (productId) {
        await testUpdateProduct(productId);
    }
    console.log('测试完成！');
}

runTests();
