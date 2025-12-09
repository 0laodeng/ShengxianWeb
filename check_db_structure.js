const sqlite3 = require('sqlite3').verbose();

// 创建数据库连接
const db = new sqlite3.Database('local_specialties.db');

console.log('数据库表结构：');

// 查询所有表
const queryAllTables = `
    SELECT name FROM sqlite_master 
    WHERE type='table' 
    AND name NOT LIKE 'sqlite_%'
`;

db.all(queryAllTables, (err, tables) => {
    if (err) {
        console.error('查询数据库表失败:', err);
        db.close();
        return;
    }
    
    console.log('数据库中的表：', tables.map(table => table.name));
    
    // 查询每个表的结构
    tables.forEach(table => {
        console.log(`\n${table.name}表的结构：`);
        
        const queryTableStructure = `
            PRAGMA table_info(${table.name});
        `;
        
        db.all(queryTableStructure, (err, columns) => {
            if (err) {
                console.error(`查询${table.name}表结构失败:`, err);
                return;
            }
            
            columns.forEach(column => {
                console.log(`  - ${column.name} (${column.type})`);
            });
            
            // 查询每个表的前3条数据
            console.log(`\n${table.name}表的示例数据（前3条）：`);
            
            const querySampleData = `
                SELECT * FROM ${table.name} 
                LIMIT 3;
            `;
            
            db.all(querySampleData, (err, rows) => {
                if (err) {
                    console.error(`查询${table.name}表示例数据失败:`, err);
                    return;
                }
                
                if (rows.length > 0) {
                    rows.forEach(row => {
                        console.log('  -', JSON.stringify(row, null, 2));
                    });
                } else {
                    console.log('  - 表中没有数据');
                }
                
                // 如果是最后一个表，关闭数据库连接
                if (table.name === tables[tables.length - 1].name) {
                    db.close();
                }
            });
        });
    });
});
