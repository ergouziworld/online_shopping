import React from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { categories, products, promises } from '../data/mockData';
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

function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <View style={styles.productCard}>
      <View style={[styles.productImage, { backgroundColor: product.color }]}>
        <Text style={styles.productIcon}>{product.icon}</Text>
      </View>
      <View style={styles.productInfo}>
        <View style={styles.productTitleRow}>
          <Text style={styles.productName} numberOfLines={1}>{product.name}</Text>
          <Text style={styles.productTag}>{product.tag}</Text>
        </View>
        <Text style={styles.productMeta}>{product.origin} · {product.pickedAt}</Text>
        <Text style={styles.productTrace}>{product.report}</Text>
        <View style={styles.productBottom}>
          <Text style={styles.price}>¥{product.price}<Text style={styles.unit}>/{product.unit}</Text></Text>
          <TouchableOpacity style={styles.addButton} onPress={() => addToCart(product)}>
            <Ionicons name="add" size={20} color={C.white} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

export default function HomeScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView style={styles.page} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View>
            <Text style={styles.brand}>满篮鲜</Text>
            <Text style={styles.subtitle}>农户入驻，平台统一品控</Text>
          </View>
          <View style={styles.mark}>
            <Text style={styles.markText}>鲜</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.searchBox} onPress={() => navigation.navigate('AiSearch')}>
          <Ionicons name="search-outline" size={18} color={C.sub} />
          <Text style={styles.searchText}>AI搜索：适合火锅、高蛋白、100元晚餐</Text>
        </TouchableOpacity>

        <View style={styles.hero}>
          <View style={styles.heroText}>
            <Text style={styles.heroTitle}>AI驱动的农产品供应链</Text>
            <Text style={styles.heroSub}>平台不囤货，负责审核、推荐、客服、运营和售后</Text>
          </View>
          <Text style={styles.heroIcon}>🧺</Text>
        </View>

        <View style={styles.aiPanel}>
          <View style={styles.aiPanelHead}>
            <Ionicons name="sparkles-outline" size={19} color={C.primary} />
            <Text style={styles.aiPanelTitle}>AI 能力中心</Text>
          </View>
          <View style={styles.aiGrid}>
            {[
              { label: 'AI搜索', desc: '商品+套餐', icon: 'search-outline', route: 'AiSearch' },
              { label: 'AI菜谱', desc: '营养分析', icon: 'restaurant-outline', tab: '菜谱' },
              { label: 'AI推荐', desc: '一起购买', icon: 'sparkles-outline', route: 'AiSearch' },
              { label: '补货预测', desc: '周期提醒', icon: 'time-outline', route: 'AiSearch' },
            ].map((item) => (
              <TouchableOpacity
                key={item.label}
                style={styles.aiItem}
                onPress={() => (item.tab ? navigation.navigate(item.tab) : navigation.navigate(item.route))}
              >
                <Ionicons name={item.icon} size={22} color={C.primary} />
                <Text style={styles.aiItemTitle}>{item.label}</Text>
                <Text style={styles.aiItemDesc}>{item.desc}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.promiseRow}>
          {promises.map((item) => (
            <View key={item} style={styles.promiseItem}>
              <Ionicons name="checkmark-circle" size={15} color={C.primary} />
              <Text style={styles.promiseText}>{item}</Text>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>商品分类</Text>
          <View style={styles.categoryGrid}>
            {categories.slice(0, 4).map((cat) => (
              <TouchableOpacity
                key={cat.id}
                style={styles.categoryItem}
                onPress={() => navigation.navigate('分类', { categoryId: cat.id })}
              >
                <View style={[styles.categoryIcon, { backgroundColor: cat.color }]}>
                  <Text style={styles.categoryEmoji}>{cat.icon}</Text>
                </View>
                <Text style={styles.categoryName}>{cat.name}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHead}>
            <Text style={styles.sectionTitle}>溯源精选</Text>
            <Text style={styles.sectionMore}>共 {products.length} 件</Text>
          </View>
          {products.slice(0, 5).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </View>

        <View style={styles.bottomSpace} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.bg },
  page: { flex: 1, backgroundColor: C.bg },
  header: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  brand: { fontSize: 28, fontWeight: '800', color: C.text },
  subtitle: { marginTop: 4, fontSize: 13, color: C.sub },
  mark: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: C.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  markText: { color: C.white, fontSize: 18, fontWeight: '800' },
  searchBox: {
    marginHorizontal: 16,
    height: 42,
    borderRadius: 21,
    paddingHorizontal: 14,
    backgroundColor: C.white,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: C.border,
  },
  searchText: { marginLeft: 8, color: C.sub, fontSize: 14 },
  hero: {
    margin: 16,
    borderRadius: 8,
    backgroundColor: C.primarySoft,
    padding: 18,
    minHeight: 116,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  heroText: { flex: 1, paddingRight: 12 },
  heroTitle: { fontSize: 22, lineHeight: 30, fontWeight: '800', color: C.text },
  heroSub: { marginTop: 8, fontSize: 13, lineHeight: 20, color: C.sub },
  heroIcon: { fontSize: 54 },
  promiseRow: {
    marginHorizontal: 16,
    marginBottom: 8,
    padding: 12,
    borderRadius: 8,
    backgroundColor: C.white,
    flexDirection: 'row',
  },
  promiseItem: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  promiseText: { marginLeft: 4, fontSize: 11, color: C.text, fontWeight: '600' },
  aiPanel: {
    marginHorizontal: 16,
    marginBottom: 8,
    padding: 14,
    borderRadius: 8,
    backgroundColor: C.white,
    borderWidth: 1,
    borderColor: C.border,
  },
  aiPanelHead: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  aiPanelTitle: { marginLeft: 6, color: C.text, fontSize: 17, fontWeight: '900' },
  aiGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  aiItem: {
    width: '48%',
    padding: 12,
    borderRadius: 8,
    backgroundColor: C.primarySoft,
    marginBottom: 10,
  },
  aiItemTitle: { marginTop: 8, color: C.text, fontSize: 14, fontWeight: '900' },
  aiItemDesc: { marginTop: 3, color: C.sub, fontSize: 12 },
  section: { marginHorizontal: 16, marginTop: 12 },
  sectionHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  sectionTitle: { fontSize: 18, fontWeight: '800', color: C.text, marginBottom: 12 },
  sectionMore: { color: C.sub, fontSize: 12, marginBottom: 12 },
  categoryGrid: {
    backgroundColor: C.white,
    borderRadius: 8,
    paddingVertical: 14,
    flexDirection: 'row',
  },
  categoryItem: { flex: 1, alignItems: 'center' },
  categoryIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  categoryEmoji: { fontSize: 22 },
  categoryName: { fontSize: 12, color: C.text, fontWeight: '600' },
  productCard: {
    marginBottom: 10,
    borderRadius: 8,
    padding: 12,
    backgroundColor: C.white,
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: C.border,
  },
  productImage: {
    width: 78,
    height: 78,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  productIcon: { fontSize: 38 },
  productInfo: { flex: 1 },
  productTitleRow: { flexDirection: 'row', alignItems: 'center' },
  productName: { flex: 1, fontSize: 15, fontWeight: '800', color: C.text },
  productTag: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    backgroundColor: C.primarySoft,
    color: C.primary,
    fontSize: 11,
    fontWeight: '700',
  },
  productMeta: { marginTop: 5, fontSize: 12, color: C.sub },
  productTrace: { marginTop: 4, fontSize: 12, color: C.primary },
  productBottom: {
    marginTop: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  price: { color: C.red, fontSize: 18, fontWeight: '800' },
  unit: { fontSize: 12, fontWeight: '500', color: C.sub },
  addButton: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: C.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottomSpace: { height: 90 },
});
