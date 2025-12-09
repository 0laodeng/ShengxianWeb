// 修复admin.html中的产地直采模块
// 这个脚本将直接修改admin.html文件，添加更完善的调试信息和错误处理

const fs = require('fs');
const path = require('path');

// 读取admin.html文件
const adminHtmlPath = path.join(__dirname, 'admin.html');
let adminHtmlContent = fs.readFileSync(adminHtmlPath, 'utf8');

console.log('修复admin.html中的产地直采模块...');

// 查找loadProvinces函数的开始和结束位置
const loadProvincesStart = adminHtmlContent.indexOf('async function loadProvinces()');
if (loadProvincesStart === -1) {
    console.error('未找到loadProvinces函数！');
    process.exit(1);
}

// 简单的方式：查找函数结束位置（找到匹配的闭合大括号）
let braceCount = 0;
let loadProvincesEnd = loadProvincesStart;
let inString = false;
let currentChar;

for (let i = loadProvincesStart; i < adminHtmlContent.length; i++) {
    currentChar = adminHtmlContent[i];
    
    // 处理字符串
    if (currentChar === '"' || currentChar === '\'') {
        inString = !inString;
    }
    
    if (!inString) {
        if (currentChar === '{') {
            braceCount++;
        } else if (currentChar === '}') {
            braceCount--;
            if (braceCount === 0) {
                loadProvincesEnd = i + 1;
                break;
            }
        }
    }
}

if (loadProvincesEnd === loadProvincesStart) {
    console.error('无法找到loadProvinces函数的结束位置！');
    process.exit(1);
}

// 提取旧的函数
const oldLoadProvinces = adminHtmlContent.substring(loadProvincesStart, loadProvincesEnd);
console.log('找到loadProvinces函数，长度:', oldLoadProvinces.length, '字符');

// 定义新的函数
const newLoadProvinces = `async function loadProvinces() {
            console.log('loadProvinces函数被调用');
            let provinceList = document.getElementById('provinces-list');
            console.log('provinceList:', provinceList);
            console.log('apiClient:', apiClient);
            
            if (!provinceList) {
                console.error('provinceList元素未找到！');
                return;
            }
            
            try {
                console.log('开始加载省份数据...');
                provinceList.innerHTML = '<div class="loading">加载中...</div>';
                
                // 调用API获取所有省份
                console.log('调用apiClient.getAllProvinces()...');
                const response = await apiClient.getAllProvinces();
                console.log('收到getAllProvinces响应:', response);
                
                if (response.success) {
                    const provinces = response.provinces;
                    console.log('处理', provinces.length, '个省份数据');
                    provinceList.innerHTML = '';
                    
                    if (provinces.length === 0) {
                        provinceList.innerHTML = '<div class="empty-state">暂无省份数据，请点击"添加省份"按钮添加</div>';
                        return;
                    }
                    
                    provinces.forEach(province => {
                        console.log('处理省份:', province.name);
                        const provinceCard = document.createElement('div');
                        provinceCard.className = 'province-card';
                        
                        // 确保product.image存在
                        const safeProducts = province.products || [];
                        const productHTML = safeProducts.map(product => {
                            // 确保所有必要的属性都存在
                            const safeImage = product.image || 'https://via.placeholder.com/200x200?text=暂无图片';
                            const safeName = product.name || '未知商品';
                            const safeDescription = product.description || '暂无描述';
                            const safePrice = product.price || 0;
                            const safeOriginalPrice = product.originalPrice || product.original_price || safePrice;
                            const safeIsSeasonal = product.isSeasonal || product.is_seasonal || false;
                            
                            return `
                                <div class="local-product-item">
                                    <img src="${safeImage}" alt="${safeName}" class="local-product-image">
                                    <div class="local-product-info">
                                        <h4>${safeName}</h4>
                                        <p>${safeDescription}</p>
                                        <p class="local-product-price">¥${safePrice.toFixed(2)} ${safeOriginalPrice > safePrice ? `(折扣: ${(safePrice / safeOriginalPrice * 10).toFixed(1)}折)` : ''}</p>
                                        <span class="local-product-tags">
                                            ${safeIsSeasonal ? '<span class="tag seasonal">当季</span>' : ''}
                                        </span>
                                    </div>
                                    <div class="local-product-actions">
                                        <button class="btn edit-local-product-btn" data-province-id="${province.id}" data-product-id="${product.id}">编辑</button>
                                        <button class="btn danger delete-local-product-btn" data-province-id="${province.id}" data-product-id="${product.id}">删除</button>
                                    </div>
                                </div>
                            `;
                        }).join('');
                        
                        provinceCard.innerHTML = `
                            <div class="province-header">
                                <h3>${province.name}</h3>
                                <button class="btn primary add-local-product-btn" data-province-id="${province.id}">添加商品</button>
                            </div>
                            <div class="local-products-list">
                                ${safeProducts.length > 0 ? productHTML : '<div class="empty-state">暂无地方商品，请点击"添加商品"按钮添加</div>'}
                            </div>
                        `;
                        
                        provinceList.appendChild(provinceCard);
                    });
                    
                    console.log('省份数据加载完成');
                    
                    // 绑定添加地方商品事件
                    document.querySelectorAll('.add-local-product-btn').forEach(btn => {
                        btn.addEventListener('click', function() {
                            const provinceId = parseInt(this.getAttribute('data-province-id'));
                            openLocalProductModal(null, provinceId);
                        });
                    });
                    
                    // 绑定编辑地方商品事件
                    document.querySelectorAll('.edit-local-product-btn').forEach(btn => {
                        btn.addEventListener('click', function() {
                            const provinceId = parseInt(this.getAttribute('data-province-id'));
                            const productId = parseInt(this.getAttribute('data-product-id'));
                            openLocalProductModal({ id: productId }, provinceId);
                        });
                    });
                    
                    // 绑定删除地方商品事件
                    document.querySelectorAll('.delete-local-product-btn').forEach(btn => {
                        btn.addEventListener('click', function() {
                            const provinceId = parseInt(this.getAttribute('data-province-id'));
                            const productId = parseInt(this.getAttribute('data-product-id'));
                            
                            if (confirm('确定要删除这个地方商品吗？')) {
                                deleteLocalProduct(provinceId, productId);
                            }
                        });
                    });
                } else {
                    console.error('API调用失败:', response.message);
                    provinceList.innerHTML = '<div class="empty-state">加载失败: ' + (response.message || '未知错误') + '</div>';
                }
            } catch (error) {
                console.error('加载省份数据失败:', error);
                provinceList.innerHTML = '<div class="empty-state">加载失败: ' + (error.message || '未知错误') + '</div>';
            }
        }`;

// 替换旧的函数
adminHtmlContent = adminHtmlContent.replace(oldLoadProvinces, newLoadProvinces);

// 保存修改后的文件
fs.writeFileSync(adminHtmlPath, adminHtmlContent, 'utf8');

console.log('admin.html文件已修复！');
console.log('修复内容：');
console.log('1. 添加了更完善的调试信息');
console.log('2. 增加了对provinceList元素的检查和修复');
console.log('3. 增加了对product.image等属性的安全检查');
console.log('4. 修复了product.originalPrice和product.isSeasonal属性名的兼容性问题');
console.log('5. 改进了错误处理和用户反馈');
