import React, { useMemo, useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import {
  aiSearchScenarios, nutritionProfiles, products,
} from '../data/mockData';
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

function getProducts(ids) {
  return ids.map((id) => products.find((item) => item.id === id)).filter(Boolean);
}

export default function AiSearchScreen({ navigation }) {
  const { addToCart } = useCart();
  const [activeId, setActiveId] = useState(aiSearchScenarios[0].id);
  const active = aiSearchScenarios.find((item) => item.id === activeId) || aiSearchScenarios[0];
  const resultProducts = useMemo(() => getProducts(active.products), [active]);

  const addBundle = () => {
    resultProducts.forEach((item) => addToCart(item));
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.back} onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={23} color={C.text} />
        </TouchableOpacity>
        <View>
          <Text style={styles.title}>AI 搜索</Text>
          <Text style={styles.subtitle}>自然语言生成商品、套餐和菜谱</Text>
        </View>
      </View>

      <ScrollView style={styles.page} showsVerticalScrollIndicator={false}>
        <View style={styles.searchBox}>
          <Ionicons name="sparkles-outline" size={18} color={C.primary} />
          <Text style={styles.searchText}>{active.query}</Text>
        </View>

        <View style={styles.chipRow}>
          {aiSearchScenarios.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={[styles.chip, activeId === item.id && styles.chipActive]}
              onPress={() => setActiveId(item.id)}
            >
              <Text style={[styles.chipText, activeId === item.id && styles.chipTextActive]}>
                {item.query}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.aiCard}>
          <View style={styles.aiHead}>
            <Ionicons name="bulb-outline" size={20} color={C.primary} />
            <Text style={styles.aiTitle}>AI 理解结果</Text>
          </View>
          <Text style={styles.aiLine}>意图：{active.intent}</Text>
          <Text style={styles.aiLine}>预算：{active.budget}</Text>
          <Text style={styles.aiReason}>{active.reason}</Text>
          <View style={styles.recipeWrap}>
            {active.recipes.map((item) => (
              <Text key={item} style={styles.recipeTag}>{item}</Text>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHead}>
            <Text style={styles.sectionTitle}>推荐商品</Text>
            <TouchableOpacity style={styles.bundleBtn} onPress={addBundle}>
              <Ionicons name="cart-outline" size={15} color={C.white} />
              <Text style={styles.bundleText}>一键加购</Text>
            </TouchableOpacity>
          </View>
          {resultProducts.map((product) => (
            <View key={product.id} style={styles.productRow}>
              <View style={[styles.productIcon, { backgroundColor: product.color }]}>
                <Text style={styles.productEmoji}>{product.icon}</Text>
              </View>
              <View style={styles.productInfo}>
                <Text style={styles.productName}>{product.name}</Text>
                <Text style={styles.productMeta}>{product.origin} · {product.report}</Text>
              </View>
              <Text style={styles.price}>¥{product.price}</Text>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>AI 营养师</Text>
          {nutritionProfiles.map((item) => (
            <View key={item.id} style={styles.profileCard}>
              <Text style={styles.profileTitle}>{item.title}</Text>
              <Text style={styles.profileDesc}>{item.desc}</Text>
            </View>
          ))}
        </View>

        <View style={{ height: 96 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.bg },
  header: {
    minHeight: 62,
    paddingHorizontal: 14,
    backgroundColor: C.white,
    borderBottomWidth: 1,
    borderBottomColor: C.border,
    flexDirection: 'row',
    alignItems: 'center',
  },
  back: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 6,
  },
  title: { color: C.text, fontSize: 20, fontWeight: '900' },
  subtitle: { marginTop: 3, color: C.sub, fontSize: 12 },
  page: { flex: 1 },
  searchBox: {
    margin: 14,
    height: 46,
    borderRadius: 23,
    paddingHorizontal: 14,
    backgroundColor: C.white,
    borderWidth: 1,
    borderColor: C.border,
    flexDirection: 'row',
    alignItems: 'center',
  },
  searchText: { marginLeft: 8, color: C.text, fontSize: 15, fontWeight: '800' },
  chipRow: { paddingHorizontal: 14, flexDirection: 'row', flexWrap: 'wrap' },
  chip: {
    height: 32,
    paddingHorizontal: 12,
    borderRadius: 16,
    backgroundColor: C.white,
    borderWidth: 1,
    borderColor: C.border,
    justifyContent: 'center',
    marginRight: 8,
    marginBottom: 8,
  },
  chipActive: { backgroundColor: C.primary, borderColor: C.primary },
  chipText: { color: C.sub, fontSize: 12, fontWeight: '800' },
  chipTextActive: { color: C.white },
  aiCard: {
    margin: 14,
    padding: 14,
    borderRadius: 8,
    backgroundColor: C.primarySoft,
  },
  aiHead: { flexDirection: 'row', alignItems: 'center' },
  aiTitle: { marginLeft: 7, color: C.text, fontSize: 17, fontWeight: '900' },
  aiLine: { marginTop: 10, color: C.text, fontSize: 13, fontWeight: '700' },
  aiReason: { marginTop: 8, color: C.sub, fontSize: 13, lineHeight: 20 },
  recipeWrap: { marginTop: 12, flexDirection: 'row', flexWrap: 'wrap' },
  recipeTag: {
    marginRight: 8,
    marginBottom: 8,
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 4,
    backgroundColor: C.white,
    color: C.primary,
    fontSize: 12,
    fontWeight: '800',
  },
  section: {
    marginHorizontal: 14,
    marginBottom: 12,
    padding: 14,
    borderRadius: 8,
    backgroundColor: C.white,
    borderWidth: 1,
    borderColor: C.border,
  },
  sectionHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  sectionTitle: { color: C.text, fontSize: 18, fontWeight: '900', marginBottom: 10 },
  bundleBtn: {
    height: 32,
    paddingHorizontal: 12,
    borderRadius: 16,
    backgroundColor: C.primary,
    flexDirection: 'row',
    alignItems: 'center',
  },
  bundleText: { marginLeft: 4, color: C.white, fontSize: 12, fontWeight: '900' },
  productRow: {
    minHeight: 62,
    borderTopWidth: 1,
    borderTopColor: C.border,
    flexDirection: 'row',
    alignItems: 'center',
  },
  productIcon: {
    width: 44,
    height: 44,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  productEmoji: { fontSize: 24 },
  productInfo: { flex: 1, minWidth: 0 },
  productName: { color: C.text, fontSize: 14, fontWeight: '800' },
  productMeta: { marginTop: 3, color: C.sub, fontSize: 12 },
  price: { color: C.red, fontSize: 15, fontWeight: '900' },
  profileCard: {
    borderTopWidth: 1,
    borderTopColor: C.border,
    paddingVertical: 10,
  },
  profileTitle: { color: C.text, fontSize: 14, fontWeight: '900' },
  profileDesc: { marginTop: 4, color: C.sub, fontSize: 12, lineHeight: 18 },
});
