import React from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  StyleSheet, StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useCart } from '../context/CartContext';
import { categories, products, recipes } from '../data/mockData';

const C = {
  primary: '#0D9EFF',
  red: '#FF4D4F',
  bg: '#F5F7FA',
  white: '#FFFFFF',
  text: '#1A1A1A',
  sub: '#8C8C8C',
  border: '#EBEBEB',
  headerBg: '#E8F4FF',
};

function QuantityControl({ product }) {
  const { addToCart, removeFromCart, getQuantity } = useCart();
  const qty = getQuantity(product.id);

  if (qty === 0) {
    return (
      <TouchableOpacity style={styles.addBtn} onPress={() => addToCart(product)}>
        <Ionicons name="cart-outline" size={15} color={C.white} />
      </TouchableOpacity>
    );
  }
  return (
    <View style={styles.qtyRow}>
      <TouchableOpacity style={styles.qtyBtn} onPress={() => removeFromCart(product.id)}>
        <Text style={styles.qtyBtnText}>−</Text>
      </TouchableOpacity>
      <Text style={styles.qtyNum}>{qty}</Text>
      <TouchableOpacity style={[styles.qtyBtn, styles.qtyBtnAdd]} onPress={() => addToCart(product)}>
        <Text style={[styles.qtyBtnText, { color: C.white }]}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

function ProductCard({ product }) {
  const discount = Math.round((product.price / product.originalPrice) * 10) / 10;
  return (
    <View style={styles.productCard}>
      <View style={[styles.productImg, { backgroundColor: product.bgColor }]}>
        {product.isNew && <View style={styles.newTag}><Text style={styles.newTagText}>新品</Text></View>}
        <Text style={styles.productEmoji}>{product.emoji}</Text>
      </View>
      <View style={styles.productBody}>
        <Text style={styles.productName} numberOfLines={2}>{product.name}</Text>
        <Text style={styles.productSpec}>{product.spec}</Text>
        <View style={styles.productBottom}>
          <View>
            <Text style={styles.productPrice}>
              <Text style={styles.priceUnit}>¥</Text>{product.price}
            </Text>
            <Text style={styles.productOldPrice}>¥{product.originalPrice}</Text>
          </View>
          <QuantityControl product={product} />
        </View>
      </View>
    </View>
  );
}

export default function HomeScreen({ navigation }) {
  const { getTotalCount } = useCart();
  const hotProducts = products.filter(p => p.hot).slice(0, 6);
  const recommended = products.slice(0, 10);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor={C.headerBg} />

      {/* 顶部导航栏 */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.locationRow}>
          <Ionicons name="location-outline" size={16} color={C.primary} />
          <Text style={styles.locationText}>江中公寓</Text>
          <Ionicons name="chevron-down" size={13} color={C.sub} />
          <View style={styles.deliveryBadge}>
            <Text style={styles.deliveryText}>可约22:00配送</Text>
          </View>
        </TouchableOpacity>
        <View style={styles.headerRight}>
          <TouchableOpacity style={styles.iconBtn}>
            <Ionicons name="car-outline" size={22} color={C.text} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconBtn}>
            <Ionicons name="qr-code-outline" size={22} color={C.text} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconBtn}>
            <Ionicons name="reorder-three-outline" size={24} color={C.text} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* 搜索栏 */}
        <View style={styles.searchWrap}>
          <View style={styles.searchBar}>
            <Ionicons name="camera-outline" size={20} color={C.sub} style={{ marginRight: 6 }} />
            <Ionicons name="search-outline" size={16} color={C.sub} />
            <Text style={styles.searchPlaceholder}>搜索水果蔬菜肉蛋奶</Text>
          </View>
          <TouchableOpacity style={styles.searchBtn}>
            <Text style={styles.searchBtnText}>搜索</Text>
          </TouchableOpacity>
        </View>

        {/* 分类图标 */}
        <View style={styles.catSection}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.catRow}>
            {categories.map(cat => (
              <TouchableOpacity
                key={cat.id}
                style={styles.catItem}
                onPress={() => navigation.navigate('分类', { categoryId: cat.id })}
              >
                <View style={[styles.catIcon, { backgroundColor: cat.color }]}>
                  <Text style={styles.catEmoji}>{cat.emoji}</Text>
                </View>
                <Text style={styles.catName}>{cat.name}</Text>
              </TouchableOpacity>
            ))}
            {/* 更多入口 */}
            <TouchableOpacity style={styles.catItem}>
              <View style={[styles.catIcon, { backgroundColor: '#F5F5F5' }]}>
                <MaterialCommunityIcons name="view-grid-outline" size={22} color={C.sub} />
              </View>
              <Text style={styles.catName}>全部</Text>
            </TouchableOpacity>
          </ScrollView>
        </View>

        {/* 活动快捷入口 */}
        <View style={styles.activityRow}>
          {[
            { emoji: '❄️', name: '冰品季' },
            { emoji: '🔥', name: '限时特惠' },
            { emoji: '✨', name: '新品上市' },
            { emoji: '🥗', name: '营养早餐' },
            { emoji: '👑', name: '会员专享' },
          ].map((item, i) => (
            <TouchableOpacity key={i} style={styles.actItem}>
              <Text style={styles.actEmoji}>{item.emoji}</Text>
              <Text style={styles.actName}>{item.name}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* 晚间清仓 */}
        <View style={styles.section}>
          <View style={styles.sectionHead}>
            <View style={styles.flashTag}>
              <Text style={styles.flashTagText}>晚间清仓</Text>
            </View>
            <Text style={styles.flashSub}> 低至7折 · 限时限量</Text>
            <View style={{ flex: 1 }} />
            <TouchableOpacity>
              <Text style={styles.moreText}>全部 ›</Text>
            </TouchableOpacity>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.flashList}>
            {hotProducts.map(p => (
              <View key={p.id} style={styles.flashCard}>
                <View style={[styles.flashImg, { backgroundColor: p.bgColor }]}>
                  <Text style={styles.flashEmoji}>{p.emoji}</Text>
                </View>
                <Text style={styles.flashPrice}>
                  <Text style={{ fontSize: 11 }}>¥</Text>{p.price}
                </Text>
                <Text style={styles.flashOldPrice}>¥{p.originalPrice}</Text>
                <TouchableOpacity style={styles.flashAddBtn}>
                  <Text style={styles.flashAddText}>+</Text>
                </TouchableOpacity>
              </View>
            ))}
          </ScrollView>
        </View>

        {/* 食谱推荐 — 差异化核心 */}
        <View style={styles.section}>
          <View style={styles.sectionHead}>
            <Text style={styles.sectionTitle}>今日食谱推荐</Text>
            <View style={styles.recipeBadge}>
              <Text style={styles.recipeBadgeText}>AI推荐</Text>
            </View>
            <View style={{ flex: 1 }} />
            <TouchableOpacity onPress={() => navigation.navigate('食谱')}>
              <Text style={styles.moreText}>查看全部 ›</Text>
            </TouchableOpacity>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.recipeList}>
            {recipes.slice(0, 4).map(r => (
              <TouchableOpacity
                key={r.id}
                style={styles.recipeCard}
                onPress={() => navigation.navigate('RecipeDetail', { recipe: r })}
              >
                <View style={[styles.recipeImg, { backgroundColor: r.bgColor }]}>
                  <Text style={styles.recipeEmoji}>{r.emoji}</Text>
                  <View style={styles.recipeTimeBadge}>
                    <Ionicons name="time-outline" size={10} color={C.white} />
                    <Text style={styles.recipeTimeTxt}>{r.time}</Text>
                  </View>
                </View>
                <View style={styles.recipeBody}>
                  <Text style={styles.recipeName}>{r.name}</Text>
                  <Text style={styles.recipeServings}>{r.servings} · {r.difficulty}</Text>
                  <View style={styles.ingredientRow}>
                    {r.ingredients.map((ing, i) => (
                      <View key={i} style={styles.ingredientTag}>
                        <Text style={styles.ingredientText}>{ing.emoji} {ing.name}</Text>
                      </View>
                    ))}
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* 为你推荐 */}
        <View style={styles.section}>
          <View style={styles.recommendHeader}>
            <View style={styles.recommendLine} />
            <Text style={styles.recommendTitle}>为你推荐</Text>
            <Text style={styles.recommendSub}>RECOMMEND</Text>
            <View style={styles.recommendLine} />
          </View>
          <View style={styles.productGrid}>
            {recommended.map(p => <ProductCard key={p.id} product={p} />)}
          </View>
        </View>

        <View style={{ height: 90 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.headerBg },
  scroll: { flex: 1, backgroundColor: C.bg },

  // 头部
  header: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 14, paddingVertical: 10,
    backgroundColor: C.headerBg,
  },
  locationRow: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  locationText: { fontSize: 15, fontWeight: '600', color: C.text, marginLeft: 2, marginRight: 3 },
  deliveryBadge: {
    backgroundColor: '#D6EEFF', borderRadius: 10,
    paddingHorizontal: 8, paddingVertical: 2, marginLeft: 8,
  },
  deliveryText: { fontSize: 11, color: C.primary },
  headerRight: { flexDirection: 'row' },
  iconBtn: { marginLeft: 10 },

  // 搜索
  searchWrap: {
    flexDirection: 'row', alignItems: 'center',
    marginHorizontal: 12, marginTop: 8, marginBottom: 4,
  },
  searchBar: {
    flex: 1, flexDirection: 'row', alignItems: 'center',
    backgroundColor: C.white, borderRadius: 22,
    paddingHorizontal: 12, paddingVertical: 9,
    marginRight: 8, elevation: 1,
    shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 4,
  },
  searchPlaceholder: { fontSize: 14, color: '#BDBDBD', marginLeft: 4 },
  searchBtn: {
    backgroundColor: C.primary, borderRadius: 22,
    paddingHorizontal: 16, paddingVertical: 10,
  },
  searchBtnText: { color: C.white, fontSize: 14, fontWeight: '600' },

  // 分类
  catSection: { backgroundColor: C.white, marginTop: 8, paddingVertical: 14 },
  catRow: { paddingHorizontal: 8 },
  catItem: { alignItems: 'center', marginHorizontal: 10 },
  catIcon: {
    width: 54, height: 54, borderRadius: 27,
    alignItems: 'center', justifyContent: 'center', marginBottom: 6,
  },
  catEmoji: { fontSize: 26 },
  catName: { fontSize: 12, color: C.text },

  // 活动行
  activityRow: {
    flexDirection: 'row', justifyContent: 'space-around',
    backgroundColor: C.white, paddingVertical: 12,
    marginTop: 1,
  },
  actItem: { alignItems: 'center' },
  actEmoji: { fontSize: 22, marginBottom: 4 },
  actName: { fontSize: 11, color: C.text },

  // 通用 section
  section: { backgroundColor: C.white, marginTop: 8, paddingTop: 14, paddingBottom: 8 },
  sectionHead: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 14, marginBottom: 12,
  },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: C.text },
  moreText: { fontSize: 13, color: C.sub },

  // 闪购
  flashTag: { backgroundColor: '#FF4D4F', borderRadius: 4, paddingHorizontal: 6, paddingVertical: 2 },
  flashTagText: { color: C.white, fontSize: 12, fontWeight: '700' },
  flashSub: { fontSize: 12, color: C.sub, marginLeft: 4 },
  flashList: { paddingHorizontal: 14 },
  flashCard: {
    width: 88, alignItems: 'center',
    marginRight: 12, backgroundColor: '#FAFAFA',
    borderRadius: 10, padding: 8,
  },
  flashImg: {
    width: 70, height: 70, borderRadius: 10,
    alignItems: 'center', justifyContent: 'center', marginBottom: 6,
  },
  flashEmoji: { fontSize: 32 },
  flashPrice: { fontSize: 14, fontWeight: '700', color: C.red },
  flashOldPrice: { fontSize: 11, color: C.sub, textDecorationLine: 'line-through' },
  flashAddBtn: {
    width: 24, height: 24, borderRadius: 12,
    backgroundColor: C.primary, alignItems: 'center', justifyContent: 'center', marginTop: 4,
  },
  flashAddText: { color: C.white, fontSize: 18, lineHeight: 22 },

  // 食谱
  recipeBadge: {
    backgroundColor: '#E6F7FF', borderRadius: 4,
    paddingHorizontal: 6, paddingVertical: 2, marginLeft: 8,
  },
  recipeBadgeText: { fontSize: 11, color: C.primary, fontWeight: '600' },
  recipeList: { paddingHorizontal: 14 },
  recipeCard: {
    width: 160, marginRight: 12,
    backgroundColor: C.white, borderRadius: 12,
    overflow: 'hidden', elevation: 2,
    shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 6,
  },
  recipeImg: {
    height: 110, alignItems: 'center', justifyContent: 'center',
  },
  recipeEmoji: { fontSize: 44 },
  recipeTimeBadge: {
    position: 'absolute', bottom: 6, right: 8,
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.45)', borderRadius: 8,
    paddingHorizontal: 5, paddingVertical: 2,
  },
  recipeTimeTxt: { color: C.white, fontSize: 10, marginLeft: 2 },
  recipeBody: { padding: 10 },
  recipeName: { fontSize: 14, fontWeight: '700', color: C.text, marginBottom: 3 },
  recipeServings: { fontSize: 11, color: C.sub, marginBottom: 6 },
  ingredientRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 4 },
  ingredientTag: { backgroundColor: '#F0F8FF', borderRadius: 4, paddingHorizontal: 5, paddingVertical: 2 },
  ingredientText: { fontSize: 11, color: C.primary },

  // 推荐
  recommendHeader: {
    flexDirection: 'row', alignItems: 'center',
    justifyContent: 'center', paddingVertical: 12, gap: 8,
  },
  recommendLine: { flex: 1, height: 1, backgroundColor: C.border, marginHorizontal: 8 },
  recommendTitle: { fontSize: 15, fontWeight: '700', color: C.text },
  recommendSub: { fontSize: 11, color: C.sub },

  // 商品网格
  productGrid: {
    flexDirection: 'row', flexWrap: 'wrap',
    paddingHorizontal: 10,
  },
  productCard: {
    width: '47%', margin: '1.5%',
    backgroundColor: C.white, borderRadius: 12,
    overflow: 'hidden', elevation: 1,
    shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 4,
  },
  productImg: {
    height: 130, alignItems: 'center', justifyContent: 'center',
  },
  productEmoji: { fontSize: 52 },
  newTag: {
    position: 'absolute', top: 6, left: 6,
    backgroundColor: C.primary, borderRadius: 4,
    paddingHorizontal: 5, paddingVertical: 2,
  },
  newTagText: { color: C.white, fontSize: 10, fontWeight: '700' },
  productBody: { padding: 10 },
  productName: { fontSize: 13, fontWeight: '600', color: C.text, marginBottom: 3, lineHeight: 18 },
  productSpec: { fontSize: 11, color: C.sub, marginBottom: 8 },
  productBottom: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between' },
  productPrice: { fontSize: 16, fontWeight: '700', color: C.red },
  priceUnit: { fontSize: 12 },
  productOldPrice: { fontSize: 11, color: C.sub, textDecorationLine: 'line-through' },

  // 加购按钮
  addBtn: {
    width: 30, height: 30, borderRadius: 15,
    backgroundColor: C.primary, alignItems: 'center', justifyContent: 'center',
  },
  qtyRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  qtyBtn: {
    width: 26, height: 26, borderRadius: 13,
    borderWidth: 1.5, borderColor: C.primary,
    alignItems: 'center', justifyContent: 'center',
  },
  qtyBtnAdd: { backgroundColor: C.primary, borderColor: C.primary },
  qtyBtnText: { fontSize: 16, color: C.primary, lineHeight: 20 },
  qtyNum: { fontSize: 14, fontWeight: '600', color: C.text, minWidth: 18, textAlign: 'center' },
});
