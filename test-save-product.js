const axios = require('axios');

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

// API基础URL
const BASE_URL = 'http://localhost:3003/api';

// 简单的测试函数
async function testSaveProduct() {
    console.log('=== 测试商品保存功能 ===');
    console.log('测试数据:', JSON.stringify(testProduct, null, 2));
    
    try {
        // 测试添加商品
        console.log('\n1. 测试添加商品...');
        const addResponse = await axios.post(`${BASE_URL}/products`, testProduct);
        console.log('添加结果:', JSON.stringify(addResponse.data, null, 2));
        
        if (addResponse.data.success) {
            const newProductId = addResponse.data.product.id;
            console.log('新商品ID:', newProductId);
            
            // 测试更新商品
            console.log('\n2. 测试更新商品...');
            const updatedProduct = { ...testProduct, name: '更新后的测试商品', price: 39.99 };
            const updateResponse = await axios.put(`${BASE_URL}/products/${newProductId}`, updatedProduct);
            console.log('更新结果:', JSON.stringify(updateResponse.data, null, 2));
            
            // 测试获取商品
            console.log('\n3. 测试获取商品...');
            const getResponse = await axios.get(`${BASE_URL}/products/${newProductId}`);
            console.log('获取结果:', JSON.stringify(getResponse.data, null, 2));
            
            console.log('\n✅ 所有测试通过！');
        } else {
            console.log('\n❌ 添加商品失败:', addResponse.data.message);
        }
    } catch (error) {
        console.log('\n❌ 测试失败:', error.message);
        if (error.response) {
            console.log('响应数据:', JSON.stringify(error.response.data, null, 2));
            console.log('响应状态:', error.response.status);
            console.log('响应头:', error.response.headers);
        } else if (error.request) {
            console.log('请求数据:', error.request);
        }
    }
}

// 运行测试
testSaveProduct();