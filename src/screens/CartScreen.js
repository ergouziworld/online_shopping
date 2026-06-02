import React, { useState } from 'react';
import {
  View, Text, FlatList, TouchableOpacity,
  StyleSheet, Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useCart } from '../context/CartContext';

const C = {
  primary: '#0D9EFF',
  red: '#FF4D4F',
  bg: '#F5F7FA',
  white: '#FFFFFF',
  text: '#1A1A1A',
  sub: '#8C8C8C',
  border: '#EBEBEB',
};

export default function CartScreen() {
  const { cartItems, addToCart, removeFromCart, clearCart, getTotalCount, getTotalPrice } = useCart();
  const [selected, setSelected] = useState(new Set());
  const [selectAll, setSelectAll] = useState(false);

  const totalCount = getTotalCount();
  const totalPrice = getTotalPrice();

  function toggleSelect(id) {
    setSelected(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }

  function toggleSelectAll() {
    if (selectAll) {
      setSelected(new Set());
    } else {
      setSelected(new Set(cartItems.map(i => i.id)));
    }
    setSelectAll(!selectAll);
  }

  function handleCheckout() {
    if (cartItems.length === 0) {
      Alert.alert('提示', '购物车是空的，先去选购吧！');
      return;
    }
    Alert.alert('确认结算', `共 ${totalCount} 件，合计 ¥${totalPrice.toFixed(2)}`, [
      { text: '取消', style: 'cancel' },
      {
        text: '确认支付', onPress: () => {
          clearCart();
          Alert.alert('下单成功', '您的订单已提交，预计30分钟内送达！');
        },
      },
    ]);
  }

  if (cartItems.length === 0) {
    return (
      <SafeAreaView style={styles.safe} edges={['top']}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>购物车</Text>
        </View>
        <View style={styles.emptyWrap}>
          <Text style={styles.emptyEmoji}>🛒</Text>
          <Text style={styles.emptyText}>购物车是空的</Text>
          <Text style={styles.emptySubText}>去首页挑选新鲜好物吧~</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      {/* 头部 */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>购物车</Text>
        <TouchableOpacity onPress={clearCart}>
          <Text style={styles.clearText}>清空</Text>
        </TouchableOpacity>
      </View>

      {/* 商家信息栏 */}
      <View style={styles.storeBar}>
        <Ionicons name="storefront-outline" size={16} color={C.primary} />
        <Text style={styles.storeName}> 鲜到家自营</Text>
        <Ionicons name="chevron-forward" size={14} color={C.sub} />
        <View style={{ flex: 1 }} />
        <View style={styles.promoBadge}>
          <Text style={styles.promoText}>满49元减5元</Text>
        </View>
      </View>

      {/* 商品列表 */}
      <FlatList
        data={cartItems}
        keyExtractor={item => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={styles.cartItem}>
            {/* 勾选框 */}
            <TouchableOpacity style={styles.checkbox} onPress={() => toggleSelect(item.id)}>
              {selected.has(item.id)
                ? <Ionicons name="checkmark-circle" size={22} color={C.primary} />
                : <Ionicons name="ellipse-outline" size={22} color={C.border} />
              }
            </TouchableOpacity>

            {/* 商品图 */}
            <View style={[styles.itemImg, { backgroundColor: item.bgColor }]}>
              <Text style={styles.itemEmoji}>{item.emoji}</Text>
            </View>

            {/* 商品信息 */}
            <View style={styles.itemInfo}>
              <Text style={styles.itemName} numberOfLines={2}>{item.name}</Text>
              <Text style={styles.itemSpec}>{item.spec}</Text>
              <View style={styles.itemPriceRow}>
                <Text style={styles.itemPrice}>¥{item.price}</Text>
                <Text style={styles.itemOldPrice}>¥{item.originalPrice}</Text>
              </View>
            </View>

            {/* 数量控制 */}
            <View style={styles.qtyControl}>
              <TouchableOpacity
                style={styles.qtyBtn}
                onPress={() => removeFromCart(item.id)}
              >
                <Text style={styles.qtyMinus}>−</Text>
              </TouchableOpacity>
              <Text style={styles.qtyNum}>{item.quantity}</Text>
              <TouchableOpacity
                style={[styles.qtyBtn, styles.qtyBtnPlus]}
                onPress={() => addToCart(item)}
              >
                <Text style={styles.qtyPlus}>+</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />

      {/* 底部结算栏 */}
      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.selectAllBtn} onPress={toggleSelectAll}>
          {selectAll
            ? <Ionicons name="checkmark-circle" size={22} color={C.primary} />
            : <Ionicons name="ellipse-outline" size={22} color={C.border} />
          }
          <Text style={styles.selectAllText}>全选</Text>
        </TouchableOpacity>

        <View style={styles.totalWrap}>
          <Text style={styles.totalLabel}>合计：</Text>
          <Text style={styles.totalPrice}>
            <Text style={{ fontSize: 13 }}>¥</Text>
            {totalPrice.toFixed(2)}
          </Text>
        </View>

        <TouchableOpacity style={styles.checkoutBtn} onPress={handleCheckout}>
          <Text style={styles.checkoutText}>结算({totalCount})</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.bg },

  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 16, paddingVertical: 12, backgroundColor: C.white,
    borderBottomWidth: 1, borderBottomColor: C.border,
  },
  headerTitle: { fontSize: 18, fontWeight: '700', color: C.text },
  clearText: { fontSize: 14, color: C.sub },

  storeBar: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 16, paddingVertical: 10,
    backgroundColor: C.white, marginTop: 8,
    borderBottomWidth: 1, borderBottomColor: C.border,
  },
  storeName: { fontSize: 14, fontWeight: '600', color: C.text },
  promoBadge: {
    backgroundColor: '#FFF1F0', borderRadius: 4,
    paddingHorizontal: 8, paddingVertical: 3,
    borderWidth: 1, borderColor: '#FFCCC7',
  },
  promoText: { fontSize: 12, color: C.red },

  list: { paddingBottom: 80 },
  cartItem: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: C.white, paddingVertical: 14, paddingHorizontal: 12,
  },
  checkbox: { marginRight: 10 },
  itemImg: {
    width: 76, height: 76, borderRadius: 10,
    alignItems: 'center', justifyContent: 'center', marginRight: 12,
  },
  itemEmoji: { fontSize: 36 },
  itemInfo: { flex: 1 },
  itemName: { fontSize: 14, fontWeight: '600', color: C.text, marginBottom: 4, lineHeight: 20 },
  itemSpec: { fontSize: 12, color: C.sub, marginBottom: 8 },
  itemPriceRow: { flexDirection: 'row', alignItems: 'center' },
  itemPrice: { fontSize: 16, fontWeight: '700', color: C.red, marginRight: 6 },
  itemOldPrice: { fontSize: 12, color: C.sub, textDecorationLine: 'line-through' },

  qtyControl: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  qtyBtn: {
    width: 28, height: 28, borderRadius: 14,
    borderWidth: 1.5, borderColor: C.primary,
    alignItems: 'center', justifyContent: 'center',
  },
  qtyBtnPlus: { backgroundColor: C.primary, borderColor: C.primary },
  qtyMinus: { fontSize: 18, color: C.primary, lineHeight: 22 },
  qtyPlus: { fontSize: 18, color: C.white, lineHeight: 22 },
  qtyNum: { fontSize: 15, fontWeight: '600', color: C.text, minWidth: 20, textAlign: 'center' },

  separator: { height: 1, backgroundColor: C.border, marginLeft: 14 },

  // 空购物车
  emptyWrap: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  emptyEmoji: { fontSize: 70, marginBottom: 16 },
  emptyText: { fontSize: 18, fontWeight: '600', color: C.text, marginBottom: 8 },
  emptySubText: { fontSize: 14, color: C.sub },

  // 底部结算
  bottomBar: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: C.white, paddingHorizontal: 16, paddingVertical: 12,
    borderTopWidth: 1, borderTopColor: C.border,
  },
  selectAllBtn: { flexDirection: 'row', alignItems: 'center', marginRight: 16 },
  selectAllText: { fontSize: 14, color: C.text, marginLeft: 4 },
  totalWrap: { flex: 1, flexDirection: 'row', alignItems: 'baseline' },
  totalLabel: { fontSize: 13, color: C.text },
  totalPrice: { fontSize: 20, fontWeight: '700', color: C.red },
  checkoutBtn: {
    backgroundColor: C.primary, borderRadius: 24,
    paddingHorizontal: 24, paddingVertical: 12,
  },
  checkoutText: { color: C.white, fontSize: 15, fontWeight: '700' },
});
