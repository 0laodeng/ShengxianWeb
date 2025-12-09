const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// 连接到后端API使用的数据库
const dbPath = path.join(__dirname, 'db', 'shengxianda.db');
const db = new sqlite3.Database(dbPath);

console.log('检查后端API数据库 (db/shengxianda.db) 中的数据...');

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

// 检查local_products表结构
console.log('\n=== local_products表结构 ===');
db.all("PRAGMA table_info(local_products)", (err, rows) => {
    if (err) {
        console.error('查询local_products表结构失败:', err);
    } else {
        rows.forEach(column => {
            console.log(`Name: ${column.name}, Type: ${column.type}, Not Null: ${column.notnull}, Default: ${column.dflt_value}, Primary Key: ${column.pk}`);
        });
    }
});

// 检查local_products表数据
console.log('\n=== local_products表数据 ===');
db.all("SELECT * FROM local_products LIMIT 5", (err, rows) => {
    if (err) {
        console.error('查询local_products表数据失败:', err);
    } else {
        console.log(`共有 ${rows.length} 个地方商品`);
        rows.forEach(product => {
            console.log(`ID: ${product.id}, Name: ${product.name}, Province ID: ${product.province_id}, Price: ${product.price}, Image: ${product.image}`);
        });
    }
    
    // 关闭数据库连接
    db.close();
});
