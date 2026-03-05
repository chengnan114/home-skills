<template>
  <div class="page">
    <!-- ========== 顶部搜索栏 ========== -->
    <header class="search-bar">
      <button class="search-bar__scan" aria-label="扫一扫">
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2">
          <rect x="3" y="3" width="7" height="7" rx="1"/>
          <rect x="14" y="3" width="7" height="7" rx="1"/>
          <rect x="3" y="14" width="7" height="7" rx="1"/>
          <rect x="14" y="14" width="7" height="7" rx="1"/>
        </svg>
      </button>
      <div class="search-bar__input">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#999" stroke-width="2">
          <circle cx="11" cy="11" r="7"/>
          <line x1="16.5" y1="16.5" x2="21" y2="21"/>
        </svg>
        <span>黄金</span>
      </div>
      <div class="search-bar__actions">
        <button aria-label="笑脸">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10"/>
            <path d="M8 14s1.5 2 4 2 4-2 4-2"/>
            <line x1="9" y1="9" x2="9.01" y2="9"/>
            <line x1="15" y1="9" x2="15.01" y2="9"/>
          </svg>
        </button>
        <button class="search-bar__msg" aria-label="消息">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
          </svg>
          <span class="badge">99</span>
        </button>
      </div>
    </header>

    <!-- ========== 快捷入口（4 大按钮） ========== -->
    <section class="quick-entry">
      <div class="quick-entry__item" v-for="item in quickEntries" :key="item.label">
        <div class="quick-entry__icon" :style="{ background: item.bg }">
          <span class="quick-entry__emoji">{{ item.icon }}</span>
          <span v-if="item.badge" class="quick-entry__badge">{{ item.badge }}</span>
        </div>
        <span class="quick-entry__label">{{ item.label }}</span>
      </div>
    </section>

    <!-- ========== 存款榜单 Banner ========== -->
    <section class="deposit-banner">
      <div class="deposit-banner__content">
        <div class="deposit-banner__tag">银行存款</div>
        <h2 class="deposit-banner__title">存款榜单 优中选优</h2>
        <p class="deposit-banner__sub">· 大数据帮您选品 ·</p>
        <button class="deposit-banner__btn">点击查看</button>
      </div>
      <div class="deposit-banner__illustration">
        <div class="deposit-banner__chart">
          <div class="deposit-banner__bar" style="height: 40%"></div>
          <div class="deposit-banner__bar" style="height: 65%"></div>
          <div class="deposit-banner__bar" style="height: 85%"></div>
          <div class="deposit-banner__bar" style="height: 55%"></div>
        </div>
      </div>
    </section>

    <!-- ========== 功能网格（10 宫格） ========== -->
    <section class="feature-grid">
      <div class="feature-grid__item" v-for="item in featureItems" :key="item.label">
        <div class="feature-grid__icon">
          <span>{{ item.icon }}</span>
        </div>
        <span class="feature-grid__label">{{ item.label }}</span>
      </div>
    </section>

    <!-- ========== 通知条 ========== -->
    <section class="notice-bar">
      <div class="notice-bar__left">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#666" stroke-width="2">
          <rect x="2" y="4" width="20" height="16" rx="2"/>
          <polyline points="22,4 12,13 2,4"/>
        </svg>
        <span class="notice-bar__tag">通知</span>
      </div>
      <div class="notice-bar__content">
        <div class="notice-bar__text" ref="noticeText">
          财富通知：风险评估已到期，点击重新测评
        </div>
      </div>
    </section>

    <!-- ========== 活动轮播 Banner ========== -->
    <section class="promo-banner">
      <div class="promo-banner__track" :style="{ transform: `translateX(-${currentSlide * 100}%)` }">
        <div class="promo-banner__slide promo-banner__slide--red" v-for="(slide, idx) in promoSlides" :key="idx">
          <div class="promo-banner__info">
            <h3 class="promo-banner__title">{{ slide.title }}</h3>
            <p class="promo-banner__desc">{{ slide.desc }}</p>
          </div>
          <div class="promo-banner__mascot">
            <div class="promo-mascot">
              <div class="promo-mascot__body"></div>
              <div class="promo-mascot__face"></div>
            </div>
          </div>
        </div>
      </div>
      <div class="promo-banner__dots">
        <span
          v-for="(_, idx) in promoSlides"
          :key="idx"
          class="promo-banner__dot"
          :class="{ 'promo-banner__dot--active': idx === currentSlide }"
          @click="currentSlide = idx"
        ></span>
      </div>
    </section>

    <!-- ========== 闪电贷 ========== -->
    <section class="loan-card">
      <div class="loan-card__header">
        <span class="loan-card__name">闪电贷</span>
        <span class="loan-card__bolt">⚡</span>
        <span class="loan-card__sub">极速放款</span>
      </div>
      <div class="loan-card__body">
        <div class="loan-card__info">
          <span class="loan-card__label">最高可借额度</span>
          <div class="loan-card__amount">
            <span class="loan-card__currency">¥</span>
            <span class="loan-card__value">300,000.00</span>
          </div>
        </div>
        <button class="loan-card__btn">获取额度</button>
      </div>
    </section>

    <!-- 底部占位，防止内容被 TabBar 遮挡 -->
    <div class="bottom-spacer"></div>

    <!-- ========== 底部 TabBar ========== -->
    <nav class="tab-bar">
      <div
        class="tab-bar__item"
        v-for="tab in tabs"
        :key="tab.label"
        :class="{ 'tab-bar__item--active': tab.active }"
        @click="switchTab(tab)"
      >
        <div class="tab-bar__icon">{{ tab.icon }}</div>
        <span class="tab-bar__label">{{ tab.label }}</span>
      </div>
    </nav>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

// ===== 快捷入口数据 =====
const quickEntries = ref([
  { icon: '👤', label: '朝朝宝', bg: 'linear-gradient(135deg, #ff6b4a, #e8432c)', badge: '淘金季' },
  { icon: '💰', label: '借钱', bg: 'linear-gradient(135deg, #ffb347, #f5923a)' },
  { icon: '↔️', label: '转账', bg: 'linear-gradient(135deg, #ffb347, #f5923a)' },
  { icon: '📊', label: '账户总览', bg: 'linear-gradient(135deg, #ffb347, #f5923a)' },
])

// ===== 功能网格数据 =====
const featureItems = ref([
  { icon: '💳', label: '信用卡' },
  { icon: '📋', label: '收支明细' },
  { icon: '🏦', label: '他行卡转入' },
  { icon: '🏙️', label: '城市服务' },
  { icon: '🔥', label: '热门活动' },
  { icon: '🧓', label: '养老金融' },
  { icon: '📈', label: '风险评估' },
  { icon: '🥇', label: '黄金' },
  { icon: '💳', label: '银行卡' },
  { icon: '⋯', label: '全部' },
])

// ===== 轮播数据 =====
const promoSlides = ref([
  { title: '周四神券日 0元抽黄金', desc: '50万份福利券待领取' },
  { title: '新春理财季 收益翻倍', desc: '限时专属理财产品' },
  { title: '信用卡优惠 满减大促', desc: '多重好礼等你来' },
])
const currentSlide = ref(0)
let slideTimer = null

const startAutoSlide = () => {
  slideTimer = setInterval(() => {
    currentSlide.value = (currentSlide.value + 1) % promoSlides.value.length
  }, 3000)
}

// ===== Tab Bar 数据 =====
const tabs = ref([
  { icon: '🏠', label: '首页', active: true },
  { icon: '👥', label: '社区', active: false },
  { icon: '💎', label: '财富', active: false },
  { icon: '🎯', label: '生活', active: false },
  { icon: '👤', label: '我的', active: false },
])

const switchTab = (target) => {
  tabs.value.forEach((t) => (t.active = false))
  target.active = true
}

onMounted(() => {
  startAutoSlide()
})

onUnmounted(() => {
  if (slideTimer) clearInterval(slideTimer)
})
</script>

<style scoped>
/* ========== 页面容器 ========== */
.page {
  width: 100%;
  max-width: 750px;
  margin: 0 auto;
  min-height: 100vh;
  background: var(--color-bg);
  padding-bottom: 60px;
}

/* ========== 搜索栏 ========== */
.search-bar {
  display: flex;
  align-items: center;
  padding: 8px 16px;
  background: var(--color-white);
  gap: 12px;
}

.search-bar__scan {
  flex-shrink: 0;
  color: #333;
}

.search-bar__input {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 8px;
  height: 36px;
  padding: 0 12px;
  background: #f5f5f5;
  border-radius: var(--radius-full);
  color: var(--color-text-tertiary);
  font-size: 14px;
}

.search-bar__actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
  color: #333;
}

.search-bar__msg {
  position: relative;
}

.badge {
  position: absolute;
  top: -6px;
  right: -10px;
  min-width: 18px;
  height: 18px;
  padding: 0 4px;
  font-size: 10px;
  font-weight: bold;
  color: #fff;
  background: var(--cmb-red);
  border-radius: var(--radius-full);
  display: flex;
  align-items: center;
  justify-content: center;
  line-height: 1;
}

/* ========== 快捷入口 ========== */
.quick-entry {
  display: flex;
  justify-content: space-around;
  padding: 20px 16px 16px;
  background: var(--color-white);
}

.quick-entry__item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  cursor: pointer;
}

.quick-entry__icon {
  position: relative;
  width: 52px;
  height: 52px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.3s;
}

.quick-entry__item:active .quick-entry__icon {
  transform: scale(0.92);
}

.quick-entry__emoji {
  font-size: 24px;
  filter: grayscale(0) brightness(1.2);
}

.quick-entry__badge {
  position: absolute;
  top: -4px;
  left: 50%;
  transform: translateX(-50%);
  font-size: 10px;
  color: #fff;
  background: var(--cmb-red);
  padding: 1px 6px;
  border-radius: var(--radius-full);
  white-space: nowrap;
  line-height: 1.4;
}

.quick-entry__label {
  font-size: 12px;
  color: var(--color-text-primary);
  font-weight: 500;
}

/* ========== 存款榜单 Banner ========== */
.deposit-banner {
  margin: 12px 16px 0;
  padding: 20px;
  background: linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%);
  border-radius: var(--radius-lg);
  display: flex;
  align-items: center;
  justify-content: space-between;
  overflow: hidden;
  cursor: pointer;
  transition: opacity 0.3s;
}

.deposit-banner:active {
  opacity: 0.85;
}

.deposit-banner__content {
  flex: 1;
}

.deposit-banner__tag {
  display: inline-block;
  font-size: 11px;
  color: var(--cmb-red);
  background: rgba(255, 255, 255, 0.7);
  padding: 2px 8px;
  border-radius: var(--radius-full);
  margin-bottom: 8px;
}

.deposit-banner__title {
  font-size: 20px;
  font-weight: bold;
  color: #8b3a1a;
  line-height: 1.3;
  margin-bottom: 4px;
}

.deposit-banner__sub {
  font-size: 13px;
  color: #a0522d;
  margin-bottom: 16px;
}

.deposit-banner__btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 8px 24px;
  background: linear-gradient(135deg, #4caf50, #2db84b);
  color: #fff;
  font-size: 14px;
  font-weight: 600;
  border-radius: var(--radius-full);
  transition: all 0.3s;
}

.deposit-banner__btn:active {
  transform: scale(0.96);
  opacity: 0.9;
}

.deposit-banner__illustration {
  width: 100px;
  height: 80px;
  flex-shrink: 0;
  display: flex;
  align-items: flex-end;
  justify-content: center;
}

.deposit-banner__chart {
  display: flex;
  align-items: flex-end;
  gap: 6px;
  height: 100%;
}

.deposit-banner__bar {
  width: 16px;
  background: linear-gradient(to top, #e8432c, #f5923a);
  border-radius: 4px 4px 0 0;
  transition: height 0.6s ease;
}

/* ========== 功能网格 ========== */
.feature-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 4px 0;
  padding: 20px 16px;
  background: var(--color-white);
  margin-top: 12px;
}

.feature-grid__item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 8px 0;
  cursor: pointer;
  transition: background 0.3s;
  border-radius: var(--radius-md);
}

.feature-grid__item:active {
  background: #f0f0f0;
}

.feature-grid__icon {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  background: #f8f8f8;
  border-radius: var(--radius-md);
}

.feature-grid__label {
  font-size: 12px;
  color: var(--color-text-primary);
  line-height: 1.4;
}

/* ========== 通知条 ========== */
.notice-bar {
  display: flex;
  align-items: center;
  padding: 10px 16px;
  background: var(--color-white);
  margin-top: 12px;
  gap: 8px;
  overflow: hidden;
}

.notice-bar__left {
  display: flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
}

.notice-bar__tag {
  font-size: 13px;
  color: var(--color-text-secondary);
  font-weight: 500;
}

.notice-bar__content {
  flex: 1;
  overflow: hidden;
}

.notice-bar__text {
  font-size: 13px;
  color: var(--color-text-secondary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* ========== 活动轮播 Banner ========== */
.promo-banner {
  margin: 12px 16px 0;
  border-radius: var(--radius-lg);
  overflow: hidden;
  position: relative;
}

.promo-banner__track {
  display: flex;
  transition: transform 0.5s ease;
}

.promo-banner__slide {
  min-width: 100%;
  padding: 24px 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.promo-banner__slide--red {
  background: linear-gradient(135deg, #ff4444 0%, #cc0000 100%);
}

.promo-banner__info {
  flex: 1;
}

.promo-banner__title {
  font-size: 20px;
  font-weight: bold;
  color: #fff;
  line-height: 1.3;
  margin-bottom: 8px;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
}

.promo-banner__desc {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.85);
}

.promo-banner__mascot {
  width: 80px;
  height: 80px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* 招财猫简化形象 */
.promo-mascot {
  position: relative;
  width: 64px;
  height: 64px;
}

.promo-mascot__body {
  width: 64px;
  height: 64px;
  background: linear-gradient(135deg, #ffd700, #ffaa00);
  border-radius: 50%;
  position: relative;
}

.promo-mascot__body::before,
.promo-mascot__body::after {
  content: '';
  position: absolute;
  width: 16px;
  height: 16px;
  background: #ffd700;
  border-radius: 50% 50% 0 0;
  top: -6px;
}

.promo-mascot__body::before {
  left: 8px;
  transform: rotate(-15deg);
}

.promo-mascot__body::after {
  right: 8px;
  transform: rotate(15deg);
}

.promo-mascot__face {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 32px;
  height: 20px;
}

.promo-mascot__face::before,
.promo-mascot__face::after {
  content: '';
  position: absolute;
  width: 8px;
  height: 8px;
  background: #333;
  border-radius: 50%;
  top: 0;
}

.promo-mascot__face::before {
  left: 2px;
}

.promo-mascot__face::after {
  right: 2px;
}

.promo-banner__dots {
  position: absolute;
  bottom: 12px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 6px;
}

.promo-banner__dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.4);
  cursor: pointer;
  transition: all 0.3s;
}

.promo-banner__dot--active {
  width: 16px;
  border-radius: 3px;
  background: #fff;
}

/* ========== 闪电贷 ========== */
.loan-card {
  margin: 12px 16px 0;
  padding: 20px;
  background: var(--color-white);
  border-radius: var(--radius-lg);
}

.loan-card__header {
  display: flex;
  align-items: center;
  gap: 4px;
  margin-bottom: 12px;
}

.loan-card__name {
  font-size: 16px;
  font-weight: bold;
  color: var(--color-text-primary);
}

.loan-card__bolt {
  font-size: 14px;
}

.loan-card__sub {
  font-size: 12px;
  color: var(--color-text-tertiary);
}

.loan-card__body {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
}

.loan-card__label {
  font-size: 12px;
  color: var(--color-text-tertiary);
  display: block;
  margin-bottom: 4px;
}

.loan-card__amount {
  display: flex;
  align-items: baseline;
}

.loan-card__currency {
  font-size: 20px;
  font-weight: bold;
  color: var(--color-text-primary);
  margin-right: 2px;
}

.loan-card__value {
  font-size: 32px;
  font-weight: bold;
  color: var(--color-text-primary);
  letter-spacing: -0.5px;
  line-height: 1;
}

.loan-card__btn {
  flex-shrink: 0;
  padding: 10px 20px;
  font-size: 14px;
  font-weight: 600;
  color: var(--color-text-primary);
  border: 1px solid #ddd;
  border-radius: var(--radius-full);
  transition: all 0.3s;
}

.loan-card__btn:active {
  background: #f5f5f5;
  border-color: #bbb;
}

/* ========== 底部占位 ========== */
.bottom-spacer {
  height: 60px;
}

/* ========== 底部 TabBar ========== */
.tab-bar {
  position: fixed;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 100%;
  max-width: 750px;
  height: 56px;
  display: flex;
  align-items: center;
  justify-content: space-around;
  background: var(--color-white);
  border-top: 1px solid var(--color-border);
  z-index: 100;
  padding-bottom: env(safe-area-inset-bottom, 0);
}

.tab-bar__item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  cursor: pointer;
  transition: all 0.3s;
  padding: 4px 0;
}

.tab-bar__icon {
  font-size: 22px;
  transition: transform 0.3s;
}

.tab-bar__item--active .tab-bar__icon {
  transform: scale(1.1);
}

.tab-bar__label {
  font-size: 10px;
  color: var(--color-text-tertiary);
}

.tab-bar__item--active .tab-bar__label {
  color: var(--cmb-red);
  font-weight: 600;
}
</style>
