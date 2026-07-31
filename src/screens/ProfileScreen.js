import React, { useMemo, useState } from 'react';
import {
  Alert, Modal, Text, TextInput, ScrollView, TouchableOpacity, StyleSheet, View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { demoUsers, useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const C = {
  primary: '#0B9F78',
  primarySoft: '#EAF7F2',
  bg: '#F6F7F5',
  white: '#FFFFFF',
  text: '#1F2A26',
  sub: '#73807A',
  border: '#E2E8E4',
  red: '#E94B35',
};

const orders = [
  { key: 'unpaid', icon: 'wallet-outline', label: '待付款' },
  { key: 'pending', icon: 'cube-outline', label: '待发货' },
  { key: 'shipping', icon: 'bicycle-outline', label: '待收货' },
  { key: 'service', icon: 'chatbox-outline', label: '售后' },
];

const tools = [
  { icon: 'location-outline', label: '收货地址' },
  { icon: 'document-text-outline', label: '检测报告' },
  { icon: 'heart-outline', label: '常购清单' },
  { icon: 'headset-outline', label: '联系客服' },
];

const initialForm = {
  name: '',
  phone: '',
  password: '',
  address: '',
};

export default function ProfileScreen() {
  const {
    currentUser, displayUser, isLoggedIn, login, logout, register,
  } = useAuth();
  const { getTotalCount, getTotalPrice } = useCart();
  const [authVisible, setAuthVisible] = useState(false);
  const [authMode, setAuthMode] = useState('login');
  const [accepted, setAccepted] = useState(true);
  const [form, setForm] = useState(initialForm);
  const [formError, setFormError] = useState('');

  const cartCount = getTotalCount();
  const cartTotal = getTotalPrice();
  const avatarText = displayUser.name.slice(0, 1);
  const sessionText = isLoggedIn ? 'Cookie 会话已保存' : '登录后自动保存会话';

  const orderTotal = useMemo(
    () => orders.reduce((sum, item) => sum + displayUser.orders[item.key], 0),
    [displayUser.orders]
  );

  const openAuth = (mode = 'login') => {
    setAuthMode(mode);
    setAccepted(true);
    setFormError('');
    setForm(initialForm);
    setAuthVisible(true);
  };

  const closeAuth = () => {
    setAuthVisible(false);
    setFormError('');
  };

  const updateForm = (key, value) => {
    setForm(prev => ({ ...prev, [key]: value }));
  };

  const fillDemo = (user) => {
    setAuthMode('login');
    setForm({
      name: '',
      phone: user.phone.replace(/\s/g, ''),
      password: user.password,
      address: '',
    });
    setFormError('');
  };

  const submitAuth = () => {
    if (!accepted) {
      setFormError('请先同意用户协议和隐私政策');
      return;
    }
    const result = authMode === 'login' ? login(form) : register(form);
    if (!result.ok) {
      setFormError(result.message);
      return;
    }
    closeAuth();
    Alert.alert(authMode === 'login' ? '登录成功' : '注册成功', '账号会话已保存。');
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView style={styles.page} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{avatarText}</Text>
          </View>
          <View style={styles.userInfo}>
            <View style={styles.nameRow}>
              <Text style={styles.name}>{displayUser.name}</Text>
              <Text style={styles.level}>{displayUser.level}</Text>
            </View>
            <Text style={styles.desc}>{displayUser.phone}</Text>
            <Text style={styles.sessionText}>{sessionText}</Text>
          </View>
          {isLoggedIn ? (
            <TouchableOpacity style={styles.headerAction} onPress={logout}>
              <Text style={styles.headerActionText}>退出</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity style={styles.headerActionPrimary} onPress={() => openAuth('login')}>
              <Text style={styles.headerActionPrimaryText}>登录</Text>
            </TouchableOpacity>
          )}
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>账号安全</Text>
          {isLoggedIn ? (
            <>
              <View style={styles.securityRow}>
                <Text style={styles.securityLabel}>登录手机</Text>
                <Text style={styles.securityValue}>{currentUser.phone}</Text>
              </View>
              <View style={styles.securityRow}>
                <Text style={styles.securityLabel}>收货地址</Text>
                <Text style={styles.securityValue}>{currentUser.address}</Text>
              </View>
              <View style={styles.securityRow}>
                <Text style={styles.securityLabel}>会话状态</Text>
                <Text style={styles.cookieValue}>Cookie 已登录</Text>
              </View>
            </>
          ) : (
            <>
              <Text style={styles.loginCopy}>登录后，购物车、订单、常购清单会按手机号单独保存。</Text>
              <View style={styles.loginActions}>
                <TouchableOpacity style={styles.loginButton} onPress={() => openAuth('login')}>
                  <Text style={styles.loginButtonText}>登录账号</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.registerButton} onPress={() => openAuth('register')}>
                  <Text style={styles.registerButtonText}>注册</Text>
                </TouchableOpacity>
              </View>
            </>
          )}
        </View>

        <View style={styles.statsCard}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{displayUser.coupons}</Text>
            <Text style={styles.statLabel}>红包卡券</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{displayUser.points}</Text>
            <Text style={styles.statLabel}>我的积分</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{cartCount}</Text>
            <Text style={styles.statLabel}>购物车件数</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>¥{cartTotal.toFixed(0)}</Text>
            <Text style={styles.statLabel}>当前合计</Text>
          </View>
        </View>

        <View style={styles.card}>
          <View style={styles.cardTitleRow}>
            <Text style={styles.cardTitle}>我的订单</Text>
            <Text style={styles.cardMeta}>共 {orderTotal} 单</Text>
          </View>
          <View style={styles.orderGrid}>
            {orders.map((item) => (
              <TouchableOpacity key={item.label} style={styles.orderItem}>
                <View>
                  <Ionicons name={item.icon} size={23} color={C.text} />
                  {displayUser.orders[item.key] > 0 && (
                    <View style={styles.orderBadge}>
                      <Text style={styles.orderBadgeText}>{displayUser.orders[item.key]}</Text>
                    </View>
                  )}
                </View>
                <Text style={styles.orderText}>{item.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>常用功能</Text>
          {tools.map((item) => (
            <TouchableOpacity key={item.label} style={styles.toolRow}>
              <Ionicons name={item.icon} size={21} color={C.primary} />
              <Text style={styles.toolText}>{item.label}</Text>
              <View style={{ flex: 1 }} />
              <Ionicons name="chevron-forward" size={18} color={C.sub} />
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.note}>
          <Text style={styles.noteTitle}>平台承诺</Text>
          <Text style={styles.noteText}>农户可以入驻，但商品信息、检测报告和售后标准由平台统一管理。</Text>
        </View>

        <View style={{ height: 96 }} />
      </ScrollView>

      <Modal
        visible={authVisible}
        transparent
        animationType="fade"
        onRequestClose={closeAuth}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.authSheet}>
            <View style={styles.authHead}>
              <Text style={styles.authTitle}>满篮鲜账号</Text>
              <TouchableOpacity style={styles.closeButton} onPress={closeAuth}>
                <Ionicons name="close" size={22} color={C.text} />
              </TouchableOpacity>
            </View>

            <View style={styles.modeTabs}>
              <TouchableOpacity
                style={[styles.modeTab, authMode === 'login' && styles.modeTabActive]}
                onPress={() => {
                  setAuthMode('login');
                  setFormError('');
                }}
              >
                <Text style={[styles.modeText, authMode === 'login' && styles.modeTextActive]}>
                  登录
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modeTab, authMode === 'register' && styles.modeTabActive]}
                onPress={() => {
                  setAuthMode('register');
                  setFormError('');
                }}
              >
                <Text style={[styles.modeText, authMode === 'register' && styles.modeTextActive]}>
                  注册
                </Text>
              </TouchableOpacity>
            </View>

            {authMode === 'register' && (
              <TextInput
                style={styles.input}
                value={form.name}
                onChangeText={(value) => updateForm('name', value)}
                placeholder="昵称"
                placeholderTextColor={C.sub}
              />
            )}
            <TextInput
              style={styles.input}
              value={form.phone}
              onChangeText={(value) => updateForm('phone', value)}
              placeholder="手机号"
              placeholderTextColor={C.sub}
              keyboardType="phone-pad"
            />
            <TextInput
              style={styles.input}
              value={form.password}
              onChangeText={(value) => updateForm('password', value)}
              placeholder="密码"
              placeholderTextColor={C.sub}
              secureTextEntry
            />
            {authMode === 'register' && (
              <TextInput
                style={styles.input}
                value={form.address}
                onChangeText={(value) => updateForm('address', value)}
                placeholder="默认收货地址"
                placeholderTextColor={C.sub}
              />
            )}

            {authMode === 'login' && (
              <View style={styles.demoWrap}>
                <Text style={styles.demoTitle}>示例账号</Text>
                <View style={styles.demoButtons}>
                  {demoUsers.map((user) => (
                    <TouchableOpacity key={user.id} style={styles.demoButton} onPress={() => fillDemo(user)}>
                      <Text style={styles.demoButtonText}>{user.name}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            )}

            <TouchableOpacity
              style={styles.agreementRow}
              onPress={() => setAccepted(prev => !prev)}
              activeOpacity={0.75}
            >
              <Ionicons
                name={accepted ? 'checkmark-circle' : 'ellipse-outline'}
                size={18}
                color={accepted ? C.primary : C.sub}
              />
              <Text style={styles.agreementText}>同意《用户协议》和《隐私政策》</Text>
            </TouchableOpacity>

            {!!formError && <Text style={styles.errorText}>{formError}</Text>}

            <TouchableOpacity style={styles.submitButton} onPress={submitAuth}>
              <Text style={styles.submitText}>{authMode === 'login' ? '登录' : '注册并登录'}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.bg },
  page: { flex: 1 },
  header: {
    padding: 18,
    backgroundColor: C.white,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: C.border,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: C.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  avatarText: { color: C.white, fontSize: 22, fontWeight: '800' },
  userInfo: { flex: 1, minWidth: 0 },
  nameRow: { flexDirection: 'row', alignItems: 'center' },
  name: { color: C.text, fontSize: 18, fontWeight: '800' },
  level: {
    marginLeft: 8,
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 4,
    backgroundColor: C.primarySoft,
    color: C.primary,
    fontSize: 11,
    fontWeight: '800',
    overflow: 'hidden',
  },
  desc: { marginTop: 5, color: C.sub, fontSize: 13 },
  sessionText: { marginTop: 4, color: C.primary, fontSize: 12, fontWeight: '700' },
  headerAction: {
    height: 34,
    paddingHorizontal: 13,
    borderRadius: 17,
    backgroundColor: '#EEF2EF',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 10,
  },
  headerActionText: { color: C.sub, fontSize: 13, fontWeight: '800' },
  headerActionPrimary: {
    height: 34,
    paddingHorizontal: 16,
    borderRadius: 17,
    backgroundColor: C.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 10,
  },
  headerActionPrimaryText: { color: C.white, fontSize: 13, fontWeight: '900' },
  card: {
    marginHorizontal: 16,
    marginTop: 14,
    padding: 14,
    borderRadius: 8,
    backgroundColor: C.white,
    borderWidth: 1,
    borderColor: C.border,
  },
  cardTitle: { color: C.text, fontSize: 16, fontWeight: '800', marginBottom: 12 },
  cardTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cardMeta: { color: C.sub, fontSize: 12, marginBottom: 12 },
  securityRow: {
    minHeight: 42,
    borderTopWidth: 1,
    borderTopColor: C.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  securityLabel: { color: C.sub, fontSize: 13 },
  securityValue: { color: C.text, fontSize: 13, fontWeight: '700', maxWidth: '58%', textAlign: 'right' },
  cookieValue: { color: C.primary, fontSize: 13, fontWeight: '800' },
  loginCopy: { color: C.sub, fontSize: 13, lineHeight: 20 },
  loginActions: { marginTop: 14, flexDirection: 'row' },
  loginButton: {
    flex: 1,
    height: 42,
    borderRadius: 21,
    backgroundColor: C.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  loginButtonText: { color: C.white, fontSize: 15, fontWeight: '900' },
  registerButton: {
    width: 92,
    height: 42,
    borderRadius: 21,
    backgroundColor: C.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  registerButtonText: { color: C.primary, fontSize: 15, fontWeight: '900' },
  statsCard: {
    marginHorizontal: 16,
    marginTop: 14,
    paddingVertical: 13,
    borderRadius: 8,
    backgroundColor: C.white,
    borderWidth: 1,
    borderColor: C.border,
    flexDirection: 'row',
  },
  statItem: { flex: 1, alignItems: 'center' },
  statValue: { color: C.text, fontSize: 17, fontWeight: '900' },
  statLabel: { marginTop: 5, color: C.sub, fontSize: 11 },
  orderGrid: { flexDirection: 'row', justifyContent: 'space-between' },
  orderItem: { width: '25%', alignItems: 'center' },
  orderBadge: {
    position: 'absolute',
    top: -7,
    right: -10,
    minWidth: 16,
    height: 16,
    paddingHorizontal: 4,
    borderRadius: 8,
    backgroundColor: C.red,
    alignItems: 'center',
    justifyContent: 'center',
  },
  orderBadgeText: { color: C.white, fontSize: 10, fontWeight: '800' },
  orderText: { marginTop: 7, color: C.text, fontSize: 12, fontWeight: '600' },
  toolRow: {
    minHeight: 46,
    flexDirection: 'row',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: C.border,
  },
  toolText: { marginLeft: 10, color: C.text, fontSize: 14, fontWeight: '600' },
  note: {
    margin: 16,
    padding: 14,
    borderRadius: 8,
    backgroundColor: C.primarySoft,
  },
  noteTitle: { color: C.primary, fontSize: 15, fontWeight: '800' },
  noteText: { marginTop: 8, color: C.text, fontSize: 13, lineHeight: 20 },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(31, 42, 38, 0.42)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 18,
  },
  authSheet: {
    width: '100%',
    maxWidth: 390,
    borderRadius: 8,
    backgroundColor: C.white,
    padding: 18,
  },
  authHead: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  authTitle: { color: C.text, fontSize: 20, fontWeight: '900' },
  closeButton: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#F1F3F2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modeTabs: {
    height: 42,
    padding: 4,
    borderRadius: 8,
    backgroundColor: C.bg,
    flexDirection: 'row',
    marginBottom: 12,
  },
  modeTab: {
    flex: 1,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modeTabActive: { backgroundColor: C.white },
  modeText: { color: C.sub, fontSize: 14, fontWeight: '800' },
  modeTextActive: { color: C.primary },
  input: {
    height: 44,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: C.border,
    paddingHorizontal: 12,
    marginTop: 10,
    color: C.text,
    fontSize: 14,
    backgroundColor: '#FAFBFA',
  },
  demoWrap: { marginTop: 12 },
  demoTitle: { color: C.sub, fontSize: 12, fontWeight: '700' },
  demoButtons: { marginTop: 8, flexDirection: 'row' },
  demoButton: {
    height: 32,
    paddingHorizontal: 12,
    borderRadius: 16,
    backgroundColor: C.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  demoButtonText: { color: C.primary, fontSize: 12, fontWeight: '800' },
  agreementRow: {
    marginTop: 14,
    flexDirection: 'row',
    alignItems: 'center',
  },
  agreementText: { marginLeft: 7, color: C.sub, fontSize: 12 },
  errorText: { marginTop: 10, color: C.red, fontSize: 12, fontWeight: '700' },
  submitButton: {
    height: 44,
    borderRadius: 22,
    backgroundColor: C.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 16,
  },
  submitText: { color: C.white, fontSize: 16, fontWeight: '900' },
});
