import React from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet, Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const C = {
  primary: '#0B9F78',
  red: '#E94B35',
  bg: '#F6F7F5',
  white: '#FFFFFF',
  text: '#1F2A26',
  sub: '#73807A',
  border: '#E2E8E4',
};

export default function CartScreen() {
  const { cartItems, addToCart, removeFromCart, clearCart, getTotalCount, getTotalPrice } = useCart();
  const { displayUser, isLoggedIn } = useAuth();
  const count = getTotalCount();
  const total = getTotalPrice();

  const checkout = () => {
    if (cartItems.length === 0) return;
    if (!isLoggedIn) {
      Alert.alert('请先登录', '到「我的」选择一个演示账号后，订单会按用户单独保存。');
      return;
    }
    Alert.alert('下单成功', '订单已提交，平台将按批次完成质检与配送。');
    clearCart();
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>购物车</Text>
          <Text style={styles.accountText}>
            {isLoggedIn ? `${displayUser.name} 的购物车` : '游客购物车，登录后单独保存'}
          </Text>
        </View>
        {cartItems.length > 0 && (
          <TouchableOpacity onPress={clearCart}>
            <Text style={styles.clear}>清空</Text>
          </TouchableOpacity>
        )}
      </View>

      {cartItems.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyIcon}>🧺</Text>
          <Text style={styles.emptyTitle}>购物车是空的</Text>
          <Text style={styles.emptyText}>去首页挑选一些新鲜食材吧</Text>
        </View>
      ) : (
        <>
          <ScrollView style={styles.list} showsVerticalScrollIndicator={false}>
            {cartItems.map((item) => (
              <View key={item.id} style={styles.item}>
                <View style={[styles.image, { backgroundColor: item.color }]}>
                  <Text style={styles.icon}>{item.icon}</Text>
                </View>
                <View style={styles.info}>
                  <Text style={styles.name}>{item.name}</Text>
                  <Text style={styles.meta}>{item.spec} · {item.origin}</Text>
                  <Text style={styles.price}>¥{item.price}</Text>
                </View>
                <View style={styles.qty}>
                  <TouchableOpacity style={styles.qtyBtn} onPress={() => removeFromCart(item.id)}>
                    <Text style={styles.qtyText}>-</Text>
                  </TouchableOpacity>
                  <Text style={styles.qtyNum}>{item.quantity}</Text>
                  <TouchableOpacity style={[styles.qtyBtn, styles.qtyAdd]} onPress={() => addToCart(item)}>
                    <Text style={[styles.qtyText, { color: C.white }]}>+</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
            <View style={{ height: 96 }} />
          </ScrollView>

          <View style={styles.bar}>
            <View>
              <Text style={styles.barSub}>共 {count} 件</Text>
              <Text style={styles.total}>¥{total.toFixed(2)}</Text>
            </View>
            <TouchableOpacity style={styles.checkout} onPress={checkout}>
              <Text style={styles.checkoutText}>结算</Text>
            </TouchableOpacity>
          </View>
        </>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.bg },
  header: {
    paddingHorizontal: 18,
    paddingVertical: 14,
    backgroundColor: C.white,
    borderBottomWidth: 1,
    borderBottomColor: C.border,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: { fontSize: 22, fontWeight: '800', color: C.text },
  accountText: { marginTop: 4, color: C.sub, fontSize: 12 },
  clear: { color: C.sub, fontSize: 14, fontWeight: '600' },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingBottom: 80 },
  emptyIcon: { fontSize: 58, marginBottom: 12 },
  emptyTitle: { fontSize: 18, color: C.text, fontWeight: '800' },
  emptyText: { marginTop: 8, color: C.sub, fontSize: 13 },
  list: { flex: 1, padding: 12 },
  item: {
    marginBottom: 10,
    borderRadius: 8,
    padding: 12,
    backgroundColor: C.white,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: C.border,
  },
  image: { width: 66, height: 66, borderRadius: 8, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  icon: { fontSize: 32 },
  info: { flex: 1 },
  name: { color: C.text, fontSize: 15, fontWeight: '800' },
  meta: { marginTop: 5, color: C.sub, fontSize: 12 },
  price: { marginTop: 7, color: C.red, fontSize: 17, fontWeight: '800' },
  qty: { flexDirection: 'row', alignItems: 'center' },
  qtyBtn: {
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: C.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyAdd: { backgroundColor: C.primary },
  qtyText: { color: C.primary, fontSize: 17, lineHeight: 20 },
  qtyNum: { minWidth: 28, textAlign: 'center', color: C.text, fontWeight: '800' },
  bar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 60,
    height: 68,
    paddingHorizontal: 18,
    backgroundColor: C.white,
    borderTopWidth: 1,
    borderTopColor: C.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  barSub: { color: C.sub, fontSize: 12 },
  total: { marginTop: 3, color: C.red, fontSize: 22, fontWeight: '800' },
  checkout: {
    height: 44,
    minWidth: 118,
    borderRadius: 22,
    backgroundColor: C.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkoutText: { color: C.white, fontSize: 16, fontWeight: '800' },
});
