import React from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet, Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { products, recipes } from '../data/mockData';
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

export default function RecipeDetailScreen({ navigation, route }) {
  const recipe = recipes.find((item) => item.id === route.params?.recipeId) || recipes[0];
  const { addToCart } = useCart();
  const ingredients = recipe.productIds
    .map((id) => products.find((item) => item.id === id))
    .filter(Boolean);
  const total = ingredients.reduce((sum, item) => sum + item.price, 0);

  const addIngredients = () => {
    ingredients.forEach((item) => addToCart(item));
    Alert.alert('已加入购物车', `${recipe.name} 的食材已加入购物车`);
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
          activeOpacity={0.75}
        >
          <Ionicons name="chevron-back" size={24} color={C.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>菜谱详情</Text>
        <View style={styles.headerSpace} />
      </View>

      <ScrollView style={styles.page} showsVerticalScrollIndicator={false}>
        <View style={styles.hero}>
          <View style={styles.heroIcon}>
            <Text style={styles.heroEmoji}>{recipe.icon}</Text>
          </View>
          <View style={styles.heroInfo}>
            <Text style={styles.title}>{recipe.name}</Text>
            <Text style={styles.desc}>{recipe.desc}</Text>
            <View style={styles.metaRow}>
              <View style={styles.metaPill}>
                <Ionicons name="time-outline" size={14} color={C.primary} />
                <Text style={styles.metaText}>{recipe.time}</Text>
              </View>
              <View style={styles.metaPill}>
                <Ionicons name="people-outline" size={14} color={C.primary} />
                <Text style={styles.metaText}>{recipe.servings}</Text>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHead}>
            <Text style={styles.sectionTitle}>需要食材</Text>
            <Text style={styles.total}>约 ¥{total.toFixed(1)}</Text>
          </View>
          {ingredients.map((item) => (
            <View key={item.id} style={styles.ingredientCard}>
              <View style={[styles.productIcon, { backgroundColor: item.color }]}>
                <Text style={styles.productEmoji}>{item.icon}</Text>
              </View>
              <View style={styles.productInfo}>
                <Text style={styles.productName} numberOfLines={1}>{item.name}</Text>
                <Text style={styles.productMeta} numberOfLines={1}>
                  {item.origin} · {item.pickedAt}
                </Text>
                <Text style={styles.reportText} numberOfLines={1}>{item.report}</Text>
              </View>
              <View style={styles.priceBlock}>
                <Text style={styles.price}>¥{item.price}</Text>
                <Text style={styles.unit}>/{item.unit}</Text>
              </View>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>简单做法</Text>
          {recipe.steps.map((step, index) => (
            <View key={step} style={styles.stepRow}>
              <View style={styles.stepNo}>
                <Text style={styles.stepNoText}>{index + 1}</Text>
              </View>
              <Text style={styles.stepText}>{step}</Text>
            </View>
          ))}
        </View>

        <View style={{ height: 96 }} />
      </ScrollView>

      <View style={styles.footer}>
        <View>
          <Text style={styles.footerLabel}>食材合计</Text>
          <Text style={styles.footerPrice}>¥{total.toFixed(1)}</Text>
        </View>
        <TouchableOpacity style={styles.buyButton} onPress={addIngredients} activeOpacity={0.85}>
          <Ionicons name="cart-outline" size={18} color={C.white} />
          <Text style={styles.buyText}>一键加购</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.bg },
  header: {
    height: 52,
    paddingHorizontal: 12,
    backgroundColor: C.white,
    borderBottomWidth: 1,
    borderBottomColor: C.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: { color: C.text, fontSize: 16, fontWeight: '800' },
  headerSpace: { width: 36 },
  page: { flex: 1 },
  hero: {
    margin: 14,
    padding: 14,
    borderRadius: 8,
    backgroundColor: C.primarySoft,
    flexDirection: 'row',
  },
  heroIcon: {
    width: 76,
    height: 76,
    borderRadius: 8,
    backgroundColor: C.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  heroEmoji: { fontSize: 40 },
  heroInfo: { flex: 1, minWidth: 0 },
  title: { color: C.text, fontSize: 22, fontWeight: '900' },
  desc: { marginTop: 6, color: C.sub, fontSize: 13, lineHeight: 19 },
  metaRow: { marginTop: 10, flexDirection: 'row' },
  metaPill: {
    height: 28,
    paddingHorizontal: 9,
    borderRadius: 14,
    backgroundColor: C.white,
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 8,
  },
  metaText: { marginLeft: 4, color: C.primary, fontSize: 12, fontWeight: '800' },
  section: {
    marginHorizontal: 14,
    marginBottom: 12,
    padding: 14,
    borderRadius: 8,
    backgroundColor: C.white,
    borderWidth: 1,
    borderColor: C.border,
  },
  sectionHead: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  sectionTitle: { color: C.text, fontSize: 18, fontWeight: '900' },
  total: { color: C.red, fontSize: 16, fontWeight: '900' },
  ingredientCard: {
    minHeight: 76,
    borderTopWidth: 1,
    borderTopColor: C.border,
    flexDirection: 'row',
    alignItems: 'center',
  },
  productIcon: {
    width: 54,
    height: 54,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  productEmoji: { fontSize: 28 },
  productInfo: { flex: 1, minWidth: 0 },
  productName: { color: C.text, fontSize: 14, fontWeight: '800' },
  productMeta: { marginTop: 4, color: C.sub, fontSize: 12 },
  reportText: { marginTop: 4, color: C.primary, fontSize: 12, fontWeight: '700' },
  priceBlock: { alignItems: 'flex-end', marginLeft: 8 },
  price: { color: C.red, fontSize: 15, fontWeight: '900' },
  unit: { color: C.sub, fontSize: 11 },
  stepRow: {
    marginTop: 12,
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  stepNo: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: C.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  stepNoText: { color: C.white, fontSize: 12, fontWeight: '900' },
  stepText: { flex: 1, color: C.text, fontSize: 14, lineHeight: 21 },
  footer: {
    height: 72,
    paddingHorizontal: 16,
    borderTopWidth: 1,
    borderTopColor: C.border,
    backgroundColor: C.white,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  footerLabel: { color: C.sub, fontSize: 12 },
  footerPrice: { marginTop: 2, color: C.red, fontSize: 20, fontWeight: '900' },
  buyButton: {
    height: 44,
    paddingHorizontal: 22,
    borderRadius: 22,
    backgroundColor: C.primary,
    flexDirection: 'row',
    alignItems: 'center',
  },
  buyText: { marginLeft: 6, color: C.white, fontSize: 15, fontWeight: '900' },
});
