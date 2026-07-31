import React from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet, Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { recipes, products } from '../data/mockData';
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

function RecipeCard({ recipe, onOpen }) {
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
    <TouchableOpacity style={styles.card} onPress={onOpen} activeOpacity={0.86}>
      <View style={styles.cardTop}>
        <View style={styles.recipeIcon}>
          <Text style={styles.recipeEmoji}>{recipe.icon}</Text>
        </View>
        <View style={styles.recipeInfo}>
          <Text style={styles.recipeName}>{recipe.name}</Text>
          <Text style={styles.recipeDesc}>{recipe.desc}</Text>
          <View style={styles.timeRow}>
            <Ionicons name="time-outline" size={14} color={C.primary} />
            <Text style={styles.timeText}>{recipe.time}</Text>
          </View>
        </View>
      </View>

      <View style={styles.ingredients}>
        {ingredients.map((item) => (
          <View key={item.id} style={styles.ingredient}>
            <Text style={styles.ingredientIcon}>{item.icon}</Text>
            <View style={styles.ingredientTextWrap}>
              <Text style={styles.ingredientName} numberOfLines={1}>{item.name}</Text>
              <Text style={styles.ingredientMeta} numberOfLines={1}>{item.spec}</Text>
            </View>
          </View>
        ))}
      </View>

      <View style={styles.cardBottom}>
        <Text style={styles.total}>约 ¥{total.toFixed(1)}</Text>
        <View style={styles.actionRow}>
          <TouchableOpacity style={styles.detailButton} onPress={onOpen} activeOpacity={0.8}>
            <Text style={styles.detailText}>查看做法</Text>
          </TouchableOpacity>
        <TouchableOpacity style={styles.addButton} onPress={addIngredients}>
          <Ionicons name="cart-outline" size={16} color={C.white} />
          <Text style={styles.addText}>一键加购</Text>
        </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
}

export default function RecipeScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView style={styles.page} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>菜谱</Text>
          <Text style={styles.subtitle}>按一道菜买齐食材，更像一个真正的生鲜 App</Text>
        </View>

        <View style={styles.tip}>
          <Ionicons name="sparkles-outline" size={18} color={C.primary} />
          <Text style={styles.tipText}>推荐菜谱会优先使用平台可溯源商品</Text>
        </View>

        {recipes.map((recipe) => (
          <RecipeCard
            key={recipe.id}
            recipe={recipe}
            onOpen={() => navigation.navigate('RecipeDetail', { recipeId: recipe.id })}
          />
        ))}

        <View style={{ height: 96 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.bg },
  page: { flex: 1 },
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
  tip: {
    margin: 14,
    marginBottom: 4,
    paddingHorizontal: 12,
    height: 42,
    borderRadius: 8,
    backgroundColor: C.primarySoft,
    flexDirection: 'row',
    alignItems: 'center',
  },
  tipText: { marginLeft: 7, color: C.primary, fontSize: 13, fontWeight: '700' },
  card: {
    marginHorizontal: 14,
    marginTop: 10,
    padding: 14,
    borderRadius: 8,
    backgroundColor: C.white,
    borderWidth: 1,
    borderColor: C.border,
  },
  cardTop: { flexDirection: 'row' },
  recipeIcon: {
    width: 66,
    height: 66,
    borderRadius: 8,
    backgroundColor: C.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  recipeEmoji: { fontSize: 34 },
  recipeInfo: { flex: 1, minWidth: 0 },
  recipeName: { color: C.text, fontSize: 18, fontWeight: '800' },
  recipeDesc: { marginTop: 5, color: C.sub, fontSize: 13, lineHeight: 19 },
  timeRow: { marginTop: 7, flexDirection: 'row', alignItems: 'center' },
  timeText: { marginLeft: 4, color: C.primary, fontSize: 12, fontWeight: '700' },
  ingredients: { marginTop: 14 },
  ingredient: {
    minHeight: 42,
    borderTopWidth: 1,
    borderTopColor: C.border,
    flexDirection: 'row',
    alignItems: 'center',
  },
  ingredientIcon: { fontSize: 22, width: 34 },
  ingredientTextWrap: { flex: 1, minWidth: 0 },
  ingredientName: { color: C.text, fontSize: 13, fontWeight: '700' },
  ingredientMeta: { marginTop: 2, color: C.sub, fontSize: 12 },
  cardBottom: {
    marginTop: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  total: { color: C.red, fontSize: 16, fontWeight: '800' },
  actionRow: { flexDirection: 'row', alignItems: 'center' },
  detailButton: {
    height: 36,
    paddingHorizontal: 12,
    borderRadius: 18,
    backgroundColor: C.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  detailText: { color: C.primary, fontSize: 13, fontWeight: '800' },
  addButton: {
    height: 36,
    paddingHorizontal: 14,
    borderRadius: 18,
    backgroundColor: C.primary,
    flexDirection: 'row',
    alignItems: 'center',
  },
  addText: { marginLeft: 5, color: C.white, fontSize: 14, fontWeight: '800' },
});
