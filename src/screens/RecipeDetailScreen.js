import React from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  StyleSheet, Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useCart } from '../context/CartContext';
import { products } from '../data/mockData';

const C = {
  primary: '#0D9EFF',
  red: '#FF4D4F',
  bg: '#F5F7FA',
  white: '#FFFFFF',
  text: '#1A1A1A',
  sub: '#8C8C8C',
  border: '#EBEBEB',
  green: '#52C41A',
};

export default function RecipeDetailScreen({ route, navigation }) {
  const { recipe } = route.params;
  const { addToCart, getTotalCount } = useCart();

  const linkedProducts = recipe.ingredients
    .map(ing => products.find(p => p.id === ing.productId))
    .filter(Boolean);

  function addAllToCart() {
    linkedProducts.forEach(p => addToCart(p));
    Alert.alert(
      '已加入购物车',
      `${linkedProducts.length} 件食材已加入购物车，去结算吧！`,
      [{ text: '知道了' }]
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      {/* 返回按钮 */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={24} color={C.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{recipe.name}</Text>
        <View style={{ width: 36 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* 大图 */}
        <View style={[styles.heroImg, { backgroundColor: recipe.bgColor }]}>
          <Text style={styles.heroEmoji}>{recipe.emoji}</Text>
          <View style={styles.heroMeta}>
            <View style={styles.metaItem}>
              <Ionicons name="time-outline" size={14} color={C.white} />
              <Text style={styles.metaText}> {recipe.time}</Text>
            </View>
            <View style={styles.metaDot} />
            <Text style={styles.metaText}>{recipe.servings}</Text>
            <View style={styles.metaDot} />
            <Text style={styles.metaText}>{recipe.difficulty}</Text>
          </View>
        </View>

        {/* 简介 */}
        <View style={styles.descCard}>
          <Text style={styles.recipeName}>{recipe.name}</Text>
          <Text style={styles.recipeDesc}>{recipe.desc}</Text>
          <View style={styles.tagRow}>
            {recipe.tags.map(t => (
              <View key={t} style={styles.tagChip}>
                <Text style={styles.tagText}>{t}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* 食材区域 — 核心差异化 */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>所需食材</Text>
            <Text style={styles.sectionSub}>共 {recipe.ingredients.length} 种</Text>
          </View>

          {recipe.ingredients.map((ing, i) => {
            const product = products.find(p => p.id === ing.productId);
            return (
              <View key={i} style={styles.ingredientRow}>
                <View style={[styles.ingredientImg, { backgroundColor: product?.bgColor || '#F5F5F5' }]}>
                  <Text style={styles.ingredientEmoji}>{ing.emoji}</Text>
                </View>
                <View style={styles.ingredientInfo}>
                  <Text style={styles.ingredientName}>{ing.name}</Text>
                  <Text style={styles.ingredientAmount}>用量：{ing.amount}</Text>
                </View>
                {product && (
                  <View style={styles.ingredientRight}>
                    <Text style={styles.ingredientPrice}>¥{product.price}</Text>
                    <Text style={styles.ingredientSpec}>{product.spec}</Text>
                  </View>
                )}
                {product && (
                  <View style={styles.checkIcon}>
                    <Ionicons name="checkmark-circle" size={20} color={C.green} />
                  </View>
                )}
              </View>
            );
          })}

          {/* 一键加购按钮 */}
          <TouchableOpacity style={styles.addAllBtn} onPress={addAllToCart}>
            <Ionicons name="cart" size={18} color={C.white} />
            <Text style={styles.addAllText}>一键加购全部食材</Text>
            <Text style={styles.addAllPrice}>
              约¥{linkedProducts.reduce((sum, p) => sum + p.price, 0).toFixed(1)}
            </Text>
          </TouchableOpacity>
        </View>

        {/* 烹饪步骤 */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>烹饪步骤</Text>
          </View>
          {recipe.steps.map((step, i) => (
            <View key={i} style={styles.stepRow}>
              <View style={styles.stepNum}>
                <Text style={styles.stepNumText}>{i + 1}</Text>
              </View>
              <View style={styles.stepContent}>
                <Text style={styles.stepText}>{step}</Text>
                {i < recipe.steps.length - 1 && <View style={styles.stepLine} />}
              </View>
            </View>
          ))}
        </View>

        <View style={{ height: 30 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.bg },

  header: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 12, paddingVertical: 10,
    backgroundColor: C.white, borderBottomWidth: 1, borderBottomColor: C.border,
  },
  backBtn: {
    width: 36, height: 36, borderRadius: 18,
    backgroundColor: C.bg, alignItems: 'center', justifyContent: 'center',
  },
  headerTitle: { flex: 1, textAlign: 'center', fontSize: 16, fontWeight: '700', color: C.text },

  heroImg: {
    height: 220, alignItems: 'center', justifyContent: 'center',
  },
  heroEmoji: { fontSize: 90 },
  heroMeta: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.35)', paddingVertical: 10,
  },
  metaItem: { flexDirection: 'row', alignItems: 'center' },
  metaText: { color: C.white, fontSize: 13 },
  metaDot: { width: 4, height: 4, borderRadius: 2, backgroundColor: C.white, marginHorizontal: 10 },

  descCard: {
    margin: 12, padding: 16,
    backgroundColor: C.white, borderRadius: 14,
    elevation: 1, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 4,
  },
  recipeName: { fontSize: 20, fontWeight: '700', color: C.text, marginBottom: 6 },
  recipeDesc: { fontSize: 14, color: C.sub, lineHeight: 22, marginBottom: 10 },
  tagRow: { flexDirection: 'row', gap: 8 },
  tagChip: { backgroundColor: '#F0F8FF', borderRadius: 8, paddingHorizontal: 10, paddingVertical: 4 },
  tagText: { fontSize: 12, color: C.primary },

  section: {
    margin: 12, marginTop: 0, padding: 16,
    backgroundColor: C.white, borderRadius: 14,
    elevation: 1, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 4,
    marginBottom: 12,
  },
  sectionHeader: {
    flexDirection: 'row', alignItems: 'center',
    justifyContent: 'space-between', marginBottom: 14,
  },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: C.text },
  sectionSub: { fontSize: 13, color: C.sub },

  // 食材行
  ingredientRow: {
    flexDirection: 'row', alignItems: 'center',
    paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: C.border,
  },
  ingredientImg: {
    width: 52, height: 52, borderRadius: 10,
    alignItems: 'center', justifyContent: 'center', marginRight: 12,
  },
  ingredientEmoji: { fontSize: 26 },
  ingredientInfo: { flex: 1 },
  ingredientName: { fontSize: 14, fontWeight: '600', color: C.text, marginBottom: 3 },
  ingredientAmount: { fontSize: 12, color: C.sub },
  ingredientRight: { alignItems: 'flex-end', marginRight: 8 },
  ingredientPrice: { fontSize: 14, fontWeight: '700', color: C.red },
  ingredientSpec: { fontSize: 11, color: C.sub },
  checkIcon: { marginLeft: 4 },

  // 一键加购
  addAllBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    backgroundColor: C.primary, borderRadius: 30,
    paddingVertical: 14, marginTop: 16, gap: 8,
  },
  addAllText: { color: C.white, fontSize: 16, fontWeight: '700' },
  addAllPrice: {
    color: 'rgba(255,255,255,0.85)', fontSize: 13,
    backgroundColor: 'rgba(0,0,0,0.15)', borderRadius: 10,
    paddingHorizontal: 8, paddingVertical: 2,
  },

  // 步骤
  stepRow: { flexDirection: 'row', marginBottom: 4 },
  stepNum: {
    width: 28, height: 28, borderRadius: 14,
    backgroundColor: C.primary, alignItems: 'center', justifyContent: 'center',
    marginRight: 12, marginTop: 2, flexShrink: 0,
  },
  stepNumText: { color: C.white, fontSize: 13, fontWeight: '700' },
  stepContent: { flex: 1 },
  stepText: { fontSize: 14, color: C.text, lineHeight: 22, paddingBottom: 8 },
  stepLine: { width: 1, height: 16, backgroundColor: C.border, marginLeft: 0, marginBottom: 4 },
});
