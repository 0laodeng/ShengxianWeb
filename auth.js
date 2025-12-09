// auth.js
const users = {};          // username -> {username, password, id}
let idSeq = 1;

async function login(username, password) {
  const u = users[username];
  if (!u) throw new Error('用户不存在');
  if (u.password !== password) throw new Error('密码错误');
  return { success: true, userId: u.id, token: 'fake-jwt-' + u.id };
}

async function register(username, password) {
  if (users[username]) throw new Error('用户已存在');
  const u = { id: idSeq++, username, password };
  users[username] = u;
  return { success: true, userId: u.id };
}

async function getUserInfo(userId) {
  const u = Object.values(users).find(i => i.id === Number(userId));
  if (!u) throw new Error('用户不存在');
  return { success: true, user: { id: u.id, username: u.username } };
}

module.exports = { login, register, getUserInfo };