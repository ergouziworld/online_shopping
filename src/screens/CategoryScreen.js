import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, FlatList,
  StyleSheet, ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useCart } from '../context/CartContext';
import { categories, products } from '../data/mockData';

const C = {
  primary: '#0D9EFF',
  red: '#FF4D4F',
  bg: '#F5F7FA',
  white: '#FFFFFF',
  text: '#1A1A1A',
  sub: '#8C8C8C',
  border: '#EBEBEB',
  sidebarBg: '#F8F9FB',
};

const SUB_CATS = {
  '1': ['热卖推荐', '进口水果', '热带水果', '浆果', '瓜类'],
  '2': ['热卖推荐', '叶菜类', '根茎类', '菌菇类', '有机蔬菜'],
  '3': ['热卖推荐', '猪肉', '鸡肉', '牛羊肉', '加工肉品'],
  '4': ['热卖推荐', '鸡蛋', '鸭蛋', '鹌鹑蛋'],
  '5': ['热卖推荐', '纯牛奶', '酸奶', '奶酪', '进口乳品'],
};

function QuantityControl({ product }) {
  const { addToCart, removeFromCart, getQuantity } = useCart();
  const qty = getQuantity(product.id);

  if (qty === 0) {
    return (
      <TouchableOpacity style={styles.addBtn} onPress={() => addToCart(product)}>
        <Text style={styles.addBtnText}>+</Text>
      </TouchableOpacity>
    );
  }
  return (
    <View style={styles.qtyRow}>
      <TouchableOpacity style={styles.qtyBtn} onPress={() => removeFromCart(product.id)}>
        <Text style={styles.qtyBtnMinus}>−</Text>
      </TouchableOpacity>
      <Text style={styles.qtyNum}>{qty}</Text>
      <TouchableOpacity style={[styles.qtyBtn, styles.qtyBtnPlus]} onPress={() => addToCart(product)}>
        <Text style={styles.qtyBtnPlusText}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

export default function CategoryScreen({ route }) {
  const initCatId = route?.params?.categoryId || '1';
  const [activeCat, setActiveCat] = useState(initCatId);
  const [activeSub, setActiveSub] = useState('热卖推荐');

  const filteredProducts = products.filter(p => p.categoryId === activeCat);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      {/* 顶部搜索 */}
      <View style={styles.topBar}>
        <View style={styles.searchBar}>
          <Ionicons name="search-outline" size={16} color={C.sub} />
          <Text style={styles.searchText}>搜索商品</Text>
        </View>
      </View>

      <View style={styles.body}>
        {/* 左侧分类导航 */}
        <ScrollView style={styles.sidebar} showsVerticalScrollIndicator={false}>
          {categories.map(cat => (
            <TouchableOpacity
              key={cat.id}
              style={[styles.sideItem, activeCat === cat.id && styles.sideItemActive]}
              onPress={() => { setActiveCat(cat.id); setActiveSub('热卖推荐'); }}
            >
              {activeCat === cat.id && <View style={styles.activeBar} />}
              <Text style={styles.sideEmoji}>{cat.emoji}</Text>
              <Text style={[styles.sideName, activeCat === cat.id && styles.sideNameActive]}>
                {cat.name}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* 右侧商品区 */}
        <View style={styles.rightArea}>
          {/* 子分类 tab */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.subTabBar}
            contentContainerStyle={styles.subTabContent}
          >
            {(SUB_CATS[activeCat] || []).map(sub => (
              <TouchableOpacity
                key={sub}
                style={[styles.subTab, activeSub === sub && styles.subTabActive]}
                onPress={() => setActiveSub(sub)}
              >
                <Text style={[styles.subTabText, activeSub === sub && styles.subTabTextActive]}>
                  {sub}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* 排序栏 */}
          <View style={styles.sortBar}>
            {['销量', '价格 ↑', '新品'].map(s => (
              <TouchableOpacity key={s} style={styles.sortItem}>
                <Text style={styles.sortText}>{s}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* 商品列表 */}
          <FlatList
            data={filteredProducts}
            keyExtractor={item => item.id}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.listContent}
            renderItem={({ item }) => (
              <View style={styles.productRow}>
                <View style={[styles.productImg, { backgroundColor: item.bgColor }]}>
                  <Text style={styles.productEmoji}>{item.emoji}</Text>
                  <View style={styles.tagBadge}>
                    <Text style={styles.tagText}>{item.tag}</Text>
                  </View>
                </View>
                <View style={styles.productInfo}>
                  <Text style={styles.productName} numberOfLines={2}>{item.name}</Text>
                  <Text style={styles.productSpec}>{item.spec}</Text>
                  <Text style={styles.productDesc}>月{Math.floor(Math.random() * 900 + 100) * 10}+人已下单</Text>
                  <View style={styles.priceRow}>
                    <View>
                      <Text style={styles.price}>
                        <Text style={styles.priceUnit}>¥</Text>{item.price}
                        <Text style={styles.priceUnit}>/{item.unit}</Text>
                      </Text>
                      <Text style={styles.oldPrice}>¥{item.originalPrice}</Text>
                    </View>
                    <QuantityControl product={item} />
                  </View>
                </View>
              </View>
            )}
            ItemSeparatorComponent={() => <View style={styles.separator} />}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.white },
  topBar: {
    paddingHorizontal: 12, paddingVertical: 8,
    backgroundColor: C.white, borderBottomWidth: 1, borderBottomColor: C.border,
  },
  searchBar: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: C.sidebarBg, borderRadius: 20,
    paddingHorizontal: 12, paddingVertical: 8,
  },
  searchText: { fontSize: 14, color: '#BDBDBD', marginLeft: 6 },

  body: { flex: 1, flexDirection: 'row' },

  // 左侧栏
  sidebar: { width: 78, backgroundColor: C.sidebarBg },
  sideItem: {
    paddingVertical: 16, alignItems: 'center',
    borderBottomWidth: 1, borderBottomColor: C.border,
    position: 'relative',
  },
  sideItemActive: { backgroundColor: C.white },
  activeBar: {
    position: 'absolute', left: 0, top: '25%', bottom: '25%',
    width: 3, backgroundColor: C.primary, borderRadius: 3,
  },
  sideEmoji: { fontSize: 22, marginBottom: 4 },
  sideName: { fontSize: 12, color: C.sub },
  sideNameActive: { color: C.primary, fontWeight: '600' },

  // 右侧区
  rightArea: { flex: 1, backgroundColor: C.white },
  subTabBar: { maxHeight: 44, borderBottomWidth: 1, borderBottomColor: C.border },
  subTabContent: { paddingHorizontal: 10, alignItems: 'center' },
  subTab: { paddingHorizontal: 12, paddingVertical: 10 },
  subTabActive: { borderBottomWidth: 2, borderBottomColor: C.primary },
  subTabText: { fontSize: 13, color: C.sub },
  subTabTextActive: { color: C.primary, fontWeight: '600' },

  // 排序
  sortBar: {
    flexDirection: 'row', paddingHorizontal: 14,
    paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: C.border,
  },
  sortItem: { marginRight: 20 },
  sortText: { fontSize: 13, color: C.sub },

  // 商品行
  listContent: { paddingBottom: 90 },
  productRow: {
    flexDirection: 'row', padding: 14, backgroundColor: C.white,
  },
  productImg: {
    width: 90, height: 90, borderRadius: 8,
    alignItems: 'center', justifyContent: 'center', marginRight: 12,
  },
  productEmoji: { fontSize: 40 },
  tagBadge: {
    position: 'absolute', top: 0, left: 0,
    backgroundColor: C.primary, borderTopLeftRadius: 8, borderBottomRightRadius: 8,
    paddingHorizontal: 5, paddingVertical: 2,
  },
  tagText: { color: C.white, fontSize: 10, fontWeight: '600' },
  productInfo: { flex: 1 },
  productName: { fontSize: 14, fontWeight: '600', color: C.text, marginBottom: 4, lineHeight: 20 },
  productSpec: { fontSize: 12, color: C.sub, marginBottom: 3 },
  productDesc: { fontSize: 11, color: C.sub, marginBottom: 8 },
  priceRow: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between' },
  price: { fontSize: 16, fontWeight: '700', color: C.red },
  priceUnit: { fontSize: 12, fontWeight: '400' },
  oldPrice: { fontSize: 11, color: C.sub, textDecorationLine: 'line-through' },
  separator: { height: 1, backgroundColor: C.border, marginLeft: 14 },

  // 加购控件
  addBtn: {
    width: 30, height: 30, borderRadius: 15,
    backgroundColor: C.primary, alignItems: 'center', justifyContent: 'center',
  },
  addBtnText: { color: C.white, fontSize: 22, lineHeight: 28 },
  qtyRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  qtyBtn: {
    width: 26, height: 26, borderRadius: 13,
    borderWidth: 1.5, borderColor: C.primary,
    alignItems: 'center', justifyContent: 'center',
  },
  qtyBtnMinus: { fontSize: 16, color: C.primary, lineHeight: 20 },
  qtyBtnPlus: { backgroundColor: C.primary },
  qtyBtnPlusText: { fontSize: 16, color: C.white, lineHeight: 20 },
  qtyNum: { fontSize: 14, fontWeight: '600', color: C.text, minWidth: 18, textAlign: 'center' },
});
