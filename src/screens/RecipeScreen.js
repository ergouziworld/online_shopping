import React, { useState } from 'react';
import {
  View, Text, FlatList, TouchableOpacity, StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { recipes } from '../data/mockData';

const C = {
  primary: '#0D9EFF',
  bg: '#F5F7FA',
  white: '#FFFFFF',
  text: '#1A1A1A',
  sub: '#8C8C8C',
  border: '#EBEBEB',
};

const TAGS = ['全部', '快手菜', '家常菜', '健康', '素食', '早餐'];

export default function RecipeScreen({ navigation }) {
  const [activeTag, setActiveTag] = useState('全部');

  const filtered = activeTag === '全部'
    ? recipes
    : recipes.filter(r => r.tags.some(t => t.includes(activeTag.replace('菜', ''))));

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      {/* 标题栏 */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>食谱</Text>
        <View style={styles.aiBadge}>
          <Ionicons name="sparkles" size={12} color={C.primary} />
          <Text style={styles.aiBadgeText}>AI推荐</Text>
        </View>
      </View>

      {/* 标签筛选 */}
      <View style={styles.tagBar}>
        <FlatList
          horizontal
          data={TAGS}
          keyExtractor={t => t}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tagList}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[styles.tag, activeTag === item && styles.tagActive]}
              onPress={() => setActiveTag(item)}
            >
              <Text style={[styles.tagText, activeTag === item && styles.tagTextActive]}>{item}</Text>
            </TouchableOpacity>
          )}
        />
      </View>

      {/* 食谱列表 */}
      <FlatList
        data={filtered}
        keyExtractor={r => r.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate('RecipeDetail', { recipe: item })}
            activeOpacity={0.85}
          >
            {/* 大图区 */}
            <View style={[styles.cardImg, { backgroundColor: item.bgColor }]}>
              <Text style={styles.cardEmoji}>{item.emoji}</Text>
              <View style={styles.timeBadge}>
                <Ionicons name="time-outline" size={11} color={C.white} />
                <Text style={styles.timeTxt}> {item.time}</Text>
              </View>
              <View style={styles.diffBadge}>
                <Text style={styles.diffTxt}>{item.difficulty}</Text>
              </View>
            </View>

            {/* 信息区 */}
            <View style={styles.cardBody}>
              <View style={styles.cardTop}>
                <Text style={styles.cardName}>{item.name}</Text>
                <Text style={styles.cardServings}>{item.servings}</Text>
              </View>
              <Text style={styles.cardDesc} numberOfLines={1}>{item.desc}</Text>

              {/* 食材预览 */}
              <View style={styles.ingredientRow}>
                <Ionicons name="basket-outline" size={13} color={C.sub} />
                <Text style={styles.ingredientLabel}> 食材：</Text>
                {item.ingredients.map((ing, i) => (
                  <Text key={i} style={styles.ingredientName}>
                    {ing.emoji}{ing.name}{i < item.ingredients.length - 1 ? ' · ' : ''}
                  </Text>
                ))}
              </View>

              {/* 标签 + 一键购买 */}
              <View style={styles.cardBottom}>
                <View style={styles.tagsRow}>
                  {item.tags.slice(0, 3).map(t => (
                    <View key={t} style={styles.tagChip}>
                      <Text style={styles.tagChipText}>{t}</Text>
                    </View>
                  ))}
                </View>
                <TouchableOpacity
                  style={styles.buyBtn}
                  onPress={() => navigation.navigate('RecipeDetail', { recipe: item })}
                >
                  <Ionicons name="cart-outline" size={13} color={C.white} />
                  <Text style={styles.buyBtnText}> 查看食材</Text>
                </TouchableOpacity>
              </View>
            </View>
          </TouchableOpacity>
        )}
        ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.bg },

  header: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 16, paddingVertical: 12,
    backgroundColor: C.white,
  },
  headerTitle: { fontSize: 20, fontWeight: '700', color: C.text },
  aiBadge: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#E6F7FF', borderRadius: 10,
    paddingHorizontal: 8, paddingVertical: 3, marginLeft: 10,
  },
  aiBadgeText: { fontSize: 12, color: C.primary, fontWeight: '600', marginLeft: 2 },

  tagBar: {
    backgroundColor: C.white, borderBottomWidth: 1, borderBottomColor: C.border,
  },
  tagList: { paddingHorizontal: 12, paddingVertical: 10, gap: 8 },
  tag: {
    paddingHorizontal: 14, paddingVertical: 6,
    borderRadius: 20, backgroundColor: C.bg,
    borderWidth: 1, borderColor: C.border,
  },
  tagActive: { backgroundColor: '#E6F7FF', borderColor: C.primary },
  tagText: { fontSize: 13, color: C.sub },
  tagTextActive: { color: C.primary, fontWeight: '600' },

  list: { padding: 12, paddingBottom: 90 },
  card: {
    backgroundColor: C.white, borderRadius: 14,
    overflow: 'hidden', elevation: 2,
    shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 6,
  },
  cardImg: {
    height: 160, alignItems: 'center', justifyContent: 'center',
  },
  cardEmoji: { fontSize: 70 },
  timeBadge: {
    position: 'absolute', bottom: 10, left: 12,
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.45)', borderRadius: 10,
    paddingHorizontal: 8, paddingVertical: 3,
  },
  timeTxt: { color: C.white, fontSize: 12 },
  diffBadge: {
    position: 'absolute', bottom: 10, right: 12,
    backgroundColor: 'rgba(0,0,0,0.45)', borderRadius: 10,
    paddingHorizontal: 8, paddingVertical: 3,
  },
  diffTxt: { color: C.white, fontSize: 12 },

  cardBody: { padding: 14 },
  cardTop: {
    flexDirection: 'row', alignItems: 'center',
    justifyContent: 'space-between', marginBottom: 6,
  },
  cardName: { fontSize: 17, fontWeight: '700', color: C.text },
  cardServings: { fontSize: 13, color: C.sub },
  cardDesc: { fontSize: 13, color: C.sub, marginBottom: 10 },

  ingredientRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10, flexWrap: 'wrap' },
  ingredientLabel: { fontSize: 13, color: C.sub },
  ingredientName: { fontSize: 13, color: C.text },

  cardBottom: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  tagsRow: { flexDirection: 'row', gap: 6 },
  tagChip: {
    backgroundColor: '#F5F7FA', borderRadius: 6,
    paddingHorizontal: 8, paddingVertical: 3,
  },
  tagChipText: { fontSize: 11, color: C.sub },

  buyBtn: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: C.primary, borderRadius: 20,
    paddingHorizontal: 14, paddingVertical: 6,
  },
  buyBtnText: { color: C.white, fontSize: 13, fontWeight: '600' },
});
