import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { categories, products } from '../data/mockData';
import { useCart } from '../context/CartContext';

const C = {
  primary: '#0B9F78',
  primarySoft: '#EAF7F2',
  red: '#E94B35',
  bg: '#F6F7F5',
  white: '#FFFFFF',
  text: '#1F2A26',
  sub: '#73807A',
  border: '#E2E8E4',
};

function ProductRow({ product }) {
  const { addToCart } = useCart();

  return (
    <View style={styles.productRow}>
      <View style={[styles.productImage, { backgroundColor: product.color }]}>
        <Text style={styles.productIcon}>{product.icon}</Text>
      </View>
      <View style={styles.productInfo}>
        <View style={styles.titleRow}>
          <Text style={styles.productName} numberOfLines={1}>{product.name}</Text>
          <Text style={styles.productTag}>{product.tag}</Text>
        </View>
        <Text style={styles.productMeta} numberOfLines={1}>
          {product.variety} · {product.origin}
        </Text>
        <Text style={styles.traceText} numberOfLines={1}>{product.farmer}</Text>
        <View style={styles.bottomRow}>
          <Text style={styles.price}>
            ¥{product.price}
            <Text style={styles.unit}>/{product.unit}</Text>
          </Text>
          <TouchableOpacity style={styles.addButton} onPress={() => addToCart(product)}>
            <Ionicons name="add" size={18} color={C.white} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

export default function CategoryScreen({ route }) {
  const [active, setActive] = useState(route?.params?.categoryId || categories[0].id);
  const list = products.filter((item) => item.categoryId === active);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>分类</Text>
        <Text style={styles.subtitle}>按品类挑选，信息保持简单清楚</Text>
      </View>

      <View style={styles.tabWrap}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tabs}
        >
          {categories.map((cat) => (
            <TouchableOpacity
              key={cat.id}
              style={[styles.tab, active === cat.id && styles.tabActive]}
              onPress={() => setActive(cat.id)}
            >
              <Text style={styles.tabIcon}>{cat.icon}</Text>
              <Text style={[styles.tabText, active === cat.id && styles.tabTextActive]}>
                {cat.name}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <ScrollView style={styles.list} showsVerticalScrollIndicator={false}>
        <View style={styles.filterBar}>
          <Text style={styles.filterActive}>综合</Text>
          <Text style={styles.filter}>销量</Text>
          <Text style={styles.filter}>价格</Text>
        </View>
        {list.map((product) => (
          <ProductRow key={product.id} product={product} />
        ))}
        <View style={{ height: 96 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.bg },
  header: {
    paddingHorizontal: 18,
    paddingTop: 14,
    paddingBottom: 14,
    backgroundColor: C.white,
    borderBottomWidth: 1,
    borderBottomColor: C.border,
  },
  title: { fontSize: 24, fontWeight: '800', color: C.text },
  subtitle: { marginTop: 5, fontSize: 13, color: C.sub },
  tabWrap: {
    backgroundColor: C.white,
    borderBottomWidth: 1,
    borderBottomColor: C.border,
  },
  tabs: { paddingHorizontal: 12, paddingVertical: 10 },
  tab: {
    width: 70,
    height: 72,
    borderRadius: 8,
    marginRight: 8,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: C.bg,
  },
  tabActive: { backgroundColor: C.primarySoft, borderWidth: 1, borderColor: '#BFE5D8' },
  tabIcon: { fontSize: 24, marginBottom: 5 },
  tabText: { color: C.sub, fontSize: 12, fontWeight: '700' },
  tabTextActive: { color: C.primary },
  list: { flex: 1, paddingHorizontal: 14, paddingTop: 12 },
  filterBar: {
    height: 40,
    borderRadius: 8,
    paddingHorizontal: 14,
    marginBottom: 10,
    backgroundColor: C.white,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: C.border,
  },
  filterActive: { marginRight: 24, color: C.primary, fontWeight: '800' },
  filter: { marginRight: 24, color: C.sub, fontWeight: '600' },
  productRow: {
    marginBottom: 10,
    borderRadius: 8,
    padding: 12,
    backgroundColor: C.white,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: C.border,
  },
  productImage: {
    width: 76,
    height: 76,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    flexShrink: 0,
  },
  productIcon: { fontSize: 36 },
  productInfo: { flex: 1, minWidth: 0 },
  titleRow: { flexDirection: 'row', alignItems: 'center' },
  productName: { flex: 1, color: C.text, fontSize: 15, fontWeight: '800', minWidth: 0 },
  productTag: {
    marginLeft: 6,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    backgroundColor: C.primarySoft,
    color: C.primary,
    fontSize: 11,
    fontWeight: '700',
    flexShrink: 0,
  },
  productMeta: { marginTop: 5, color: C.sub, fontSize: 12 },
  traceText: { marginTop: 4, color: C.primary, fontSize: 12 },
  bottomRow: {
    marginTop: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  price: { color: C.red, fontSize: 18, fontWeight: '800' },
  unit: { color: C.sub, fontSize: 12, fontWeight: '500' },
  addButton: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: C.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
