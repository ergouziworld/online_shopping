import React, {
  createContext, useCallback, useContext, useMemo, useState,
} from 'react';

const SESSION_COOKIE = 'mlx_session';
const SESSION_KEY = 'mlx_session_user';
const USERS_KEY = 'mlx_registered_users';

const seedUsers = [
  {
    id: 'user-lin',
    name: '林小满',
    phone: '138 0926 7218',
    password: '123456',
    level: '满篮鲜会员',
    address: '江中公寓',
    coupons: 2,
    points: 168,
    orders: { unpaid: 1, pending: 0, shipping: 2, service: 0 },
  },
  {
    id: 'user-chen',
    name: '陈先生',
    phone: '159 4438 0912',
    password: '123456',
    level: '家庭采购账号',
    address: '松江里幼新天地店',
    coupons: 0,
    points: 46,
    orders: { unpaid: 0, pending: 1, shipping: 0, service: 1 },
  },
];

export const demoUsers = seedUsers;

const guestUser = {
  id: 'guest',
  name: '未登录用户',
  phone: '登录后购物车、订单分开保存',
  level: '游客模式',
  address: '请先登录',
  coupons: 0,
  points: 0,
  orders: { unpaid: 0, pending: 0, shipping: 0, service: 0 },
};

const AuthContext = createContext(null);

function normalizePhone(phone) {
  return String(phone || '').replace(/\D/g, '');
}

function formatPhone(phone) {
  const digits = normalizePhone(phone);
  if (digits.length !== 11) return phone;
  return `${digits.slice(0, 3)} ${digits.slice(3, 7)} ${digits.slice(7)}`;
}

function canUseStorage() {
  return typeof window !== 'undefined' && Boolean(window.localStorage);
}

function readJson(key, fallback) {
  if (!canUseStorage()) return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  if (!canUseStorage()) return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private-mode failures in the prototype.
  }
}

function readCookie(name) {
  if (typeof document === 'undefined') return '';
  const prefix = `${name}=`;
  return document.cookie
    .split(';')
    .map((item) => item.trim())
    .find((item) => item.startsWith(prefix))
    ?.slice(prefix.length) || '';
}

function writeSession(userId) {
  if (canUseStorage()) window.localStorage.setItem(SESSION_KEY, userId);
  if (typeof document !== 'undefined') {
    document.cookie = `${SESSION_COOKIE}=${encodeURIComponent(userId)}; path=/; max-age=604800; SameSite=Lax`;
  }
}

function clearSession() {
  if (canUseStorage()) window.localStorage.removeItem(SESSION_KEY);
  if (typeof document !== 'undefined') {
    document.cookie = `${SESSION_COOKIE}=; path=/; max-age=0; SameSite=Lax`;
  }
}

function readSession() {
  const cookieUser = decodeURIComponent(readCookie(SESSION_COOKIE));
  if (cookieUser) return cookieUser;
  if (canUseStorage()) return window.localStorage.getItem(SESSION_KEY) || null;
  return null;
}

function mergeUsers(savedUsers) {
  const byId = new Map();
  [...seedUsers, ...savedUsers].forEach((user) => byId.set(user.id, user));
  return Array.from(byId.values());
}

export function AuthProvider({ children }) {
  const [users, setUsers] = useState(() => mergeUsers(readJson(USERS_KEY, [])));
  const [currentUserId, setCurrentUserId] = useState(() => readSession());

  const currentUser = users.find((user) => user.id === currentUserId) || null;
  const displayUser = currentUser || guestUser;
  const accountKey = currentUser?.id || guestUser.id;

  const persistUsers = useCallback((nextUsers) => {
    setUsers(nextUsers);
    writeJson(USERS_KEY, nextUsers);
  }, []);

  const loginAs = useCallback((userId) => {
    const found = users.find((user) => user.id === userId);
    if (!found) return { ok: false, message: '账号不存在' };
    setCurrentUserId(found.id);
    writeSession(found.id);
    return { ok: true, user: found };
  }, [users]);

  const login = useCallback(({ phone, password }) => {
    const cleanPhone = normalizePhone(phone);
    const found = users.find((user) => normalizePhone(user.phone) === cleanPhone);
    if (!found) return { ok: false, message: '手机号未注册' };
    if (found.password !== password) return { ok: false, message: '密码不正确' };
    setCurrentUserId(found.id);
    writeSession(found.id);
    return { ok: true, user: found };
  }, [users]);

  const register = useCallback((form) => {
    const cleanPhone = normalizePhone(form.phone);
    const name = String(form.name || '').trim();
    const password = String(form.password || '');
    const address = String(form.address || '').trim() || '待补充收货地址';

    if (!name) return { ok: false, message: '请填写昵称' };
    if (cleanPhone.length !== 11) return { ok: false, message: '请填写 11 位手机号' };
    if (password.length < 6) return { ok: false, message: '密码至少 6 位' };
    if (users.some((user) => normalizePhone(user.phone) === cleanPhone)) {
      return { ok: false, message: '这个手机号已经注册' };
    }

    const nextUser = {
      id: `user-${cleanPhone}-${Date.now()}`,
      name,
      phone: formatPhone(cleanPhone),
      password,
      level: '满篮鲜会员',
      address,
      coupons: 1,
      points: 20,
      orders: { unpaid: 0, pending: 0, shipping: 0, service: 0 },
    };
    const nextUsers = [...users, nextUser];
    persistUsers(nextUsers);
    setCurrentUserId(nextUser.id);
    writeSession(nextUser.id);
    return { ok: true, user: nextUser };
  }, [persistUsers, users]);

  const logout = useCallback(() => {
    setCurrentUserId(null);
    clearSession();
  }, []);

  const value = useMemo(() => ({
    accountKey,
    currentUser,
    demoUsers,
    displayUser,
    isLoggedIn: Boolean(currentUser),
    login,
    loginAs,
    logout,
    register,
    users,
  }), [accountKey, currentUser, displayUser, login, loginAs, logout, register, users]);

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
