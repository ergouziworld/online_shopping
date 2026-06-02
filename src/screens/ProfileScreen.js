import React from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  StyleSheet, Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

const C = {
  primary: '#0D9EFF',
  red: '#FF4D4F',
  gold: '#FFC53D',
  bg: '#F5F7FA',
  white: '#FFFFFF',
  text: '#1A1A1A',
  sub: '#8C8C8C',
  border: '#EBEBEB',
  memberBg: '#1A1A2E',
};

const ORDER_STATUS = [
  { icon: 'wallet-outline', label: '待付款' },
  { icon: 'cube-outline', label: '待发货' },
  { icon: 'bicycle-outline', label: '待收货' },
  { icon: 'star-outline', label: '待评价' },
  { icon: 'return-down-back-outline', label: '退款/售后' },
  { icon: 'list-outline', label: '全部订单' },
];

const TOOLS = [
  { emoji: '📍', label: '收货地址' },
  { emoji: '🎧', label: '客服中心' },
  { emoji: '🧾', label: '发票中心' },
  { emoji: '⭐', label: '我的收藏' },
  { emoji: '🏢', label: '企业商城' },
  { emoji: '🎁', label: '优惠券' },
  { emoji: '💰', label: '我的积分' },
  { emoji: '📋', label: '购买记录' },
];

export default function ProfileScreen() {
  const noop = () => Alert.alert('提示', '该功能正在开发中~');

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* 用户信息头 */}
        <View style={styles.userHeader}>
          <View style={styles.avatarWrap}>
            <Text style={styles.avatarEmoji}>👨‍🍳</Text>
          </View>
          <View style={styles.userInfo}>
            <Text style={styles.userName}>鲜食达人</Text>
            <Text style={styles.userId}>ID：fresh_2026</Text>
          </View>
          <View style={styles.headerRight}>
            <TouchableOpacity style={styles.iconBtn} onPress={noop}>
              <Ionicons name="settings-outline" size={22} color={C.text} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconBtn} onPress={noop}>
              <Ionicons name="chatbubble-outline" size={22} color={C.text} />
            </TouchableOpacity>
            <TouchableOpacity style={[styles.iconBtn, styles.qrBtn]} onPress={noop}>
              <Ionicons name="qr-code-outline" size={20} color={C.white} />
              <Text style={styles.qrText}>付款码</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* 会员卡 */}
        <TouchableOpacity style={styles.memberCard} onPress={noop} activeOpacity={0.9}>
          <View style={styles.memberLeft}>
            <Text style={styles.memberIcon}>👑</Text>
            <Text style={styles.memberTitle}>鲜享会员</Text>
            <Text style={styles.memberSub}>开通可省¥1200/年</Text>
          </View>
          <View style={styles.memberRight}>
            <View style={styles.memberBenefits}>
              <View style={styles.benefit}>
                <Text style={styles.benefitTitle}>会员88折</Text>
                <Text style={styles.benefitSub}>全场商品</Text>
              </View>
              <View style={styles.benefitDivider} />
              <View style={styles.benefit}>
                <Text style={styles.benefitTitle}>免费领菜</Text>
                <Text style={styles.benefitSub}>每周1次</Text>
              </View>
              <View style={styles.benefitDivider} />
              <View style={styles.benefit}>
                <Text style={styles.benefitTitle}>免运费</Text>
                <Text style={styles.benefitSub}>无门槛</Text>
              </View>
            </View>
          </View>
          <TouchableOpacity style={styles.memberOpenBtn} onPress={noop}>
            <Text style={styles.memberOpenText}>立即开通</Text>
          </TouchableOpacity>
        </TouchableOpacity>

        {/* 资产栏 */}
        <View style={styles.assetsCard}>
          {[
            { label: '红包卡券', value: '0张' },
            { label: '我的积分', value: '0' },
            { label: '我的钱包', value: '¥0' },
            { label: '省钱卡', value: '开通省¥75' },
          ].map((item, i) => (
            <TouchableOpacity key={i} style={styles.assetItem} onPress={noop}>
              <Text style={styles.assetValue}>{item.value}</Text>
              <Text style={styles.assetLabel}>{item.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* 我的订单 */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>我的订单</Text>
            <TouchableOpacity onPress={noop}>
              <Text style={styles.cardMore}>全部订单 ›</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.orderRow}>
            {ORDER_STATUS.map((item, i) => (
              <TouchableOpacity key={i} style={styles.orderItem} onPress={noop}>
                <Ionicons name={item.icon} size={26} color={C.text} />
                <Text style={styles.orderLabel}>{item.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* 通知提示 */}
        <TouchableOpacity style={styles.noticeBar} onPress={noop}>
          <Ionicons name="notifications-outline" size={16} color={C.primary} />
          <Text style={styles.noticeText}>  打开消息通知，及时获取订单配送信息</Text>
          <View style={{ flex: 1 }} />
          <TouchableOpacity style={styles.noticeBtn} onPress={noop}>
            <Text style={styles.noticeBtnText}>去开启</Text>
          </TouchableOpacity>
        </TouchableOpacity>

        {/* 活动区 */}
        <View style={styles.card}>
          <View style={styles.activityGrid}>
            {[
              { emoji: '👥', label: '万人团', bg: '#FFF0F6' },
              { emoji: '⚡', label: '9.9秒杀', bg: '#FFF7E6' },
              { emoji: '💸', label: '满减活动', bg: '#F6FFED' },
              { emoji: '🎁', label: '买1送1', bg: '#E6F7FF' },
            ].map((item, i) => (
              <TouchableOpacity key={i} style={[styles.activityItem, { backgroundColor: item.bg }]} onPress={noop}>
                <Text style={styles.activityEmoji}>{item.emoji}</Text>
                <Text style={styles.activityLabel}>{item.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* 工具网格 */}
        <View style={styles.card}>
          <View style={styles.toolGrid}>
            {TOOLS.map((item, i) => (
              <TouchableOpacity key={i} style={styles.toolItem} onPress={noop}>
                <Text style={styles.toolEmoji}>{item.emoji}</Text>
                <Text style={styles.toolLabel}>{item.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={{ height: 90 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.bg },

  // 用户头部
  userHeader: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 16, paddingVertical: 16,
    backgroundColor: C.white,
  },
  avatarWrap: {
    width: 60, height: 60, borderRadius: 30,
    backgroundColor: '#E8F4FF', alignItems: 'center', justifyContent: 'center',
    marginRight: 12,
  },
  avatarEmoji: { fontSize: 32 },
  userInfo: { flex: 1 },
  userName: { fontSize: 17, fontWeight: '700', color: C.text, marginBottom: 3 },
  userId: { fontSize: 12, color: C.sub },
  headerRight: { flexDirection: 'row', alignItems: 'center' },
  iconBtn: { marginLeft: 10 },
  qrBtn: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: C.primary, borderRadius: 16,
    paddingHorizontal: 10, paddingVertical: 6, marginLeft: 10,
  },
  qrText: { color: C.white, fontSize: 12, marginLeft: 3 },

  // 会员卡
  memberCard: {
    backgroundColor: C.memberBg, margin: 12, borderRadius: 14,
    padding: 16, flexDirection: 'row', alignItems: 'center',
    overflow: 'hidden',
  },
  memberLeft: { marginRight: 12 },
  memberIcon: { fontSize: 24, marginBottom: 4 },
  memberTitle: { color: C.gold, fontSize: 14, fontWeight: '700' },
  memberSub: { color: 'rgba(255,255,255,0.6)', fontSize: 11 },
  memberRight: { flex: 1 },
  memberBenefits: { flexDirection: 'row', alignItems: 'center' },
  benefit: { alignItems: 'center', flex: 1 },
  benefitTitle: { color: C.white, fontSize: 13, fontWeight: '600' },
  benefitSub: { color: 'rgba(255,255,255,0.6)', fontSize: 11, marginTop: 2 },
  benefitDivider: { width: 1, height: 30, backgroundColor: 'rgba(255,255,255,0.2)' },
  memberOpenBtn: {
    backgroundColor: C.gold, borderRadius: 16,
    paddingHorizontal: 12, paddingVertical: 6, marginLeft: 10,
  },
  memberOpenText: { color: '#1A1A2E', fontSize: 12, fontWeight: '700' },

  // 资产
  assetsCard: {
    flexDirection: 'row', backgroundColor: C.white,
    marginHorizontal: 12, marginBottom: 8, borderRadius: 14, paddingVertical: 16,
  },
  assetItem: { flex: 1, alignItems: 'center' },
  assetValue: { fontSize: 16, fontWeight: '700', color: C.text, marginBottom: 4 },
  assetLabel: { fontSize: 12, color: C.sub },

  // 通用卡片
  card: {
    backgroundColor: C.white, marginHorizontal: 12,
    marginBottom: 8, borderRadius: 14, padding: 14,
  },
  cardHeader: {
    flexDirection: 'row', alignItems: 'center',
    justifyContent: 'space-between', marginBottom: 14,
  },
  cardTitle: { fontSize: 15, fontWeight: '700', color: C.text },
  cardMore: { fontSize: 13, color: C.sub },

  // 订单状态
  orderRow: { flexDirection: 'row', justifyContent: 'space-around' },
  orderItem: { alignItems: 'center', flex: 1 },
  orderLabel: { fontSize: 12, color: C.text, marginTop: 6 },

  // 通知
  noticeBar: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#E6F7FF', marginHorizontal: 12,
    marginBottom: 8, borderRadius: 10, padding: 12,
  },
  noticeText: { fontSize: 13, color: C.primary, flex: 1 },
  noticeBtn: {
    backgroundColor: C.primary, borderRadius: 12,
    paddingHorizontal: 10, paddingVertical: 4,
  },
  noticeBtnText: { color: C.white, fontSize: 12 },

  // 活动
  activityGrid: { flexDirection: 'row', justifyContent: 'space-between' },
  activityItem: {
    flex: 1, marginHorizontal: 4, borderRadius: 10,
    paddingVertical: 12, alignItems: 'center',
  },
  activityEmoji: { fontSize: 22, marginBottom: 6 },
  activityLabel: { fontSize: 12, color: C.text, fontWeight: '600' },

  // 工具
  toolGrid: { flexDirection: 'row', flexWrap: 'wrap' },
  toolItem: { width: '25%', alignItems: 'center', paddingVertical: 12 },
  toolEmoji: { fontSize: 26, marginBottom: 6 },
  toolLabel: { fontSize: 12, color: C.text },
});
