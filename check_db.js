const sqlite3 = require('sqlite3').verbose();

// 创建数据库连接
const db = new sqlite3.Database('local_specialties.db');

console.log('检查数据库中的数据...');

// 检查provinces表
console.log('\n=== provinces表数据 ===');
db.all("SELECT * FROM provinces", (err, rows) => {
    if (err) {
        console.error('查询provinces表失败:', err);
    } else {
        console.log(`共有 ${rows.length} 个省份`);
        rows.forEach(province => {
            console.log(`ID: ${province.id}, Name: ${province.name}, Description: ${province.description}`);
        });
    }
});

// 检查local_products表
console.log('\n=== local_products表数据 ===');
db.all("SELECT * FROM local_products", (err, rows) => {
    if (err) {
        console.error('查询local_products表失败:', err);
    } else {
        console.log(`共有 ${rows.length} 个地方商品`);
        // 只显示前5个商品
        rows.slice(0, 5).forEach(product => {
            console.log(`ID: ${product.id}, Name: ${product.name}, Province ID: ${product.province_id}, Price: ${product.price}`);
        });
        if (rows.length > 5) {
            console.log(`... 还有 ${rows.length - 5} 个商品`);
        }
    }
    
    // 关闭数据库连接
    db.close();
});
