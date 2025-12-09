// api-server.js
const auth   = require('./auth');
const products = require('./products');

// -------------- 路由表 --------------
const routeDefs = [
  // 认证
  { method: 'POST', path: '/login', handler: d => auth.login(d.username, d.password) },
  { method: 'POST', path: '/register', handler: d => auth.register(d.username, d.password) },
  { method: 'GET',  path: '/user', handler: d => auth.getUserInfo(d.userId) },

  // 商品
  { method: 'GET', path: '/api/products', handler: () => products.getAllProducts() },
  { method: 'GET', path: '/api/products/special-offers', handler: () => products.getSpecialOfferProducts() },
  { method: 'GET', path: '/api/products/flash-sales', handler: () => products.getFlashSaleProducts() },
  { method: 'GET', path: '/api/products/category/:category', handler: d => products.getProductsByCategory(d.category) },
  { method: 'GET', path: '/api/products/:id', handler: d => products.getProductById(d.id) },
  { method: 'POST', path: '/api/products', handler: d => products.addProduct(d.product) },
  { method: 'PUT', path: '/api/products/:id', handler: d => products.updateProduct(d.id, d.product) },
  { method: 'DELETE', path: '/api/products/:id', handler: d => products.deleteProduct(d.id) },
];

// -------------- 路由预编译 --------------
const compiledRoutes = routeDefs.map(r => {
  const keys = [];
  const reg = r.path.replace(/:([^/]+)/g, (_, k) => {
    keys.push(k);
    return '([^/]+)';
  });
  return { ...r, keys, regex: new RegExp(`^${reg}$`) };
});

// -------------- 主类 --------------
class ApiServer {
  async handleRequest(method, url, data = {}) {
    console.log(`[API] ${method} ${url}`);
    const route = this.matchRoute(method, url);
    if (!route) return httpWrap(404, { success: false, message: '接口未找到' });

    // 合并路径参数 + body 数据
    const merged = { ...data, ...route.params };

    try {
      const payload = await route.handler(merged);
      // 业务层返回非对象时包一层
      const body = typeof payload === 'object' ? payload : { data: payload };
      return httpWrap(200, body);
    } catch (e) {
      console.error('[API] 处理错误:', e);
      return httpWrap(200, { success: false, message: e.message || '服务器内部错误' });
    }
  }

  matchRoute(method, url) {
    for (const r of compiledRoutes) {
      if (r.method !== method) continue;
      const m = url.match(r.regex);
      if (!m) continue;
      const params = {};
      r.keys.forEach((k, i) => { params[k] = decodeURIComponent(m[i + 1]); });
      return { ...r, params };
    }
    return null;
  }
}

// 统一的 HTTP 响应格式
function httpWrap(status, body) {
  return { status, headers: { 'Content-Type': 'application/json' }, body };
}

module.exports = new ApiServer();