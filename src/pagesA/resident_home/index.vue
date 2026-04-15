<template>
  <base-layout>
    <!-- 高级背景层 -->
    <view
      class="absolute left-0 top-0 h-screen w-full overflow-hidden"
      style="position: fixed;"
    >
      <!-- 主背景层：科技蓝浅色渐变 -->
      <view class="absolute inset-0 bg-gradient-to-b from-tech-blue-50 via-tech-blue-100 to-tech-blue-50" />
      
      <!-- 科技风光效点缀 -->
      <view class="absolute right-10 top-20 size-40 rounded-full bg-gradient-to-tr from-tech-blue-400/20 via-tech-blue-300/10 to-transparent blur-3xl" />
      <view class="absolute left-10 bottom-20 size-32 rounded-full bg-gradient-to-bl from-tech-cyan-400/15 via-transparent to-transparent blur-3xl" />

      <!-- 几何线条 -->
      <view class="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-tech-blue-300/40 to-transparent" />
    </view>

    <!-- 页面内容容器 -->
    <view class="relative z-10 box-border min-h-screen p-2 pb-16">
      <!-- 头部区域 -->
      <view class="mb-6">
        <view class="mb-4 flex items-center justify-between">
          <view>
            <text class="block text-hero font-bold text-tech-blue-700">
              智慧社区
            </text>
            <text class="mt-1 block text-body text-tech-blue-600">
              安全 · 便捷 · 智能
            </text>
          </view>
          <view class="flex items-center gap-2">
            <view class="flex items-center gap-2">
              <text class="text-subtitle font-semibold text-tech-blue-700">
                {{ currentUser?.username || '居民' }}
              </text>
              <view class="rounded-full bg-tech-blue-500 px-3 py-1">
                <text class="text-caption font-medium text-white">
                  {{ currentUser?.role_name || '居民' }}
                </text>
              </view>
            </view>
            <view
              class="active-scale flex size-10 items-center justify-center rounded-full bg-gradient-to-r from-tech-blue-500 to-tech-blue-600 transition-transform"
              @click="goToSettings"
            >
              <base-icon
                type="gear"
                size="20"
                color="#ffffff"
              />
            </view>
          </view>
        </view>
        
        <!-- 欢迎语 -->
        <view class="rounded-2xl border border-tech-blue-100 bg-white p-4 shadow-lg">
          <view class="flex items-center gap-3">
            <view class="flex size-12 items-center justify-center rounded-xl bg-gradient-to-br from-tech-blue-500 to-tech-blue-600">
              <base-icon
                type="home-filled"
                size="24"
                color="#ffffff"
              />
            </view>
            <view class="flex-1">
              <text class="block text-subtitle font-semibold text-tech-blue-700">
                {{ currentUser?.username || '居民' }}，欢迎回家
              </text>
              <text class="mt-1 block text-caption text-tech-blue-500">
                {{ currentUser?.role_name || '居民' }} · 社区安全，生活美好
              </text>
            </view>
          </view>
        </view>
      </view>

      <!-- 安全预警概览 -->
      <view class="mb-6">
        <view class="mb-4 flex items-center justify-between">
          <view>
            <text class="block text-title font-bold text-tech-blue-700">
              社区安全预警
            </text>
            <text class="mt-1 block text-caption text-tech-blue-500">
              实时掌握社区安全动态
            </text>
          </view>
          <view
            class="active-scale flex items-center gap-1 rounded-full bg-gradient-to-r from-tech-blue-500 to-tech-blue-600 px-3 py-1.5 transition-transform"
            @click="goToAlertList"
          >
            <text class="text-caption font-medium text-white">
              查看更多
            </text>
            <base-icon
              type="arrow-right"
              size="14"
              color="#ffffff"
            />
          </view>
        </view>

        <!-- 预警卡片列表 -->
        <scroll-view
          scroll-x
          class="mb-2 w-full"
          :show-scrollbar="false"
        >
          <view class="inline-flex gap-3 pb-2">
            <view
              v-for="alert in alerts"
              :key="alert.security_alert_id"
              class="active-scale w-72 shrink-0 rounded-2xl border border-tech-blue-100 bg-white p-4 shadow-lg transition-transform"
              @click="goToAlertDetail(alert.security_alert_id)"
            >
              <view class="mb-3 flex items-center justify-between">
                <view class="flex items-center gap-2">
                  <view 
                    class="flex size-8 items-center justify-center rounded-full"
                    :class="getAlertTypeClass(alert.alert_type_enum_alert_type_enum_id_1)"
                  >
                    <base-icon 
                      :type="getAlertTypeIcon(alert.alert_type_enum_alert_type_enum_id_1)" 
                      size="16" 
                      color="#ffffff"
                    />
                  </view>
                  <text class="text-subtitle font-semibold text-tech-blue-700">
                    {{ alert.type_name || '预警' }}
                  </text>
                </view>
                <view 
                  class="rounded-full px-3 py-1 text-xs font-medium"
                  :class="getAlertLevelClass(alert.alert_level_enum_alert_level_enum_id_1)"
                >
                  {{ alert.level_name || '未知' }}
                </view>
              </view>
              
              <view class="mb-3">
                <text class="line-clamp-2 text-body text-tech-blue-600">
                  {{ alert.description || '系统检测到安全事件，请关注处理进展。' }}
                </text>
              </view>
              
              <view class="flex items-center justify-between border-t border-tech-blue-100 pt-3">
                <view class="flex items-center gap-2">
                  <base-icon
                    type="headphones"
                    size="14"
                    color="#a3a3a3"
                  />
                  <text class="text-caption text-tech-blue-500">
                    {{ formatTime(alert.create_time) }}
                  </text>
                </view>
                <view class="flex items-center gap-1">
                  <view 
                    class="size-2 rounded-full"
                    :class="getStatusDotClass(alert.alert_status_enum_alert_status_enum_id_1)"
                  />
                  <text class="text-caption text-tech-blue-500">
                    {{ alert.status_name || '待处理' }}
                  </text>
                </view>
              </view>
            </view>
            
            <!-- 空状态 -->
            <view
              v-if="alerts.length == 0 && !isLoading"
              class="active-scale flex w-72 shrink-0 flex-col items-center justify-center rounded-2xl border border-dashed border-tech-blue-200 bg-white p-4 shadow-lg transition-transform"
              @click="goToAlertList"
            >
              <view class="mb-3 flex size-12 items-center justify-center rounded-full bg-gradient-to-br from-tech-blue-500/20 to-tech-blue-600/20">
                <base-icon
                  type="checkmarkempty"
                  size="24"
                  color="#8799ab"
                />
              </view>
              <text class="mb-1 text-subtitle font-medium text-tech-blue-600">
                暂无预警信息
              </text>
              <text class="text-caption text-tech-blue-500">
                社区安全状况良好
              </text>
            </view>
          </view>
        </scroll-view>
      </view>

      <!-- 物业服务入口 -->
      <view class="mb-6">
        <view class="mb-4 flex items-center justify-between">
          <view>
            <text class="block text-title font-bold text-tech-blue-700">
              物业服务
            </text>
            <text class="mt-1 block text-caption text-tech-blue-500">
              便捷办理社区事务
            </text>
          </view>
          <view
            class="active-scale flex items-center gap-1 rounded-full bg-gradient-to-r from-tech-blue-500 to-tech-blue-600 px-3 py-1.5 transition-transform"
            @click="goToServiceList"
          >
            <text class="text-caption font-medium text-white">
              我的请求
            </text>
            <base-icon
              type="arrow-right"
              size="14"
              color="#ffffff"
            />
          </view>
        </view>

        <!-- 服务入口网格 -->
        <view class="grid grid-cols-3 gap-3">
          <view
            class="active-scale flex flex-col items-center justify-center rounded-2xl border border-tech-blue-100 bg-white p-4 shadow-lg transition-transform"
            @click="goToServiceListWithType(1)"
          >
            <view class="mb-3 flex size-12 items-center justify-center rounded-xl bg-gradient-to-br from-warning-500 to-warning-600">
              <base-icon
                type="gear-filled"
                size="24"
                color="#ffffff"
              />
            </view>
            <text class="mb-1 text-subtitle font-medium text-tech-blue-700">
              物业报修
            </text>
            <text class="text-center text-caption text-tech-blue-500">
              设备故障维修
            </text>
          </view>
          
          <view
            class="active-scale flex flex-col items-center justify-center rounded-2xl border border-tech-blue-100 bg-white p-4 shadow-lg transition-transform"
            @click="goToServiceListWithType(2)"
          >
            <view class="mb-3 flex size-12 items-center justify-center rounded-xl bg-gradient-to-br from-success-500 to-success-600">
              <base-icon
                type="personadd-filled"
                size="24"
                color="#ffffff"
              />
            </view>
            <text class="mb-1 text-subtitle font-medium text-tech-blue-700">
              访客预约
            </text>
            <text class="text-center text-caption text-tech-blue-500">
              预约来访登记
            </text>
          </view>
          
          <view
            class="active-scale flex flex-col items-center justify-center rounded-2xl border border-tech-blue-100 bg-white p-4 shadow-lg transition-transform"
            @click="goToServiceListWithType(3)"
          >
            <view class="mb-3 flex size-12 items-center justify-center rounded-xl bg-gradient-to-br from-tech-blue-500 to-tech-blue-600">
              <base-icon
                type="calendar-filled"
                size="24"
                color="#ffffff"
              />
            </view>
            <text class="mb-1 text-subtitle font-medium text-tech-blue-700">
              活动报名
            </text>
            <text class="text-center text-caption text-tech-blue-500">
              社区活动参与
            </text>
          </view>
        </view>
      </view>

      <!-- 功能入口 -->
      <view class="grid grid-cols-3 gap-3">
        <!-- 智能家居入口 -->
        <view
          class="active-scale rounded-2xl border border-tech-blue-100 bg-white p-4 shadow-lg transition-transform"
          @click="goToSmartHome"
        >
          <view class="flex items-start gap-3">
            <view class="flex size-10 items-center justify-center rounded-xl bg-gradient-to-br from-tech-blue-500 to-tech-blue-600">
              <base-icon
                type="home-filled"
                size="20"
                color="#ffffff"
              />
            </view>
            <view class="flex-1">
              <text class="block text-subtitle font-semibold text-tech-blue-700">
                智能家居
              </text>
              <text class="mt-1 block text-caption text-tech-blue-500">
                控制家中智能设备
              </text>
            </view>
          </view>
        </view>
        
        <!-- AI助手入口 -->
        <view
          class="active-scale rounded-2xl border border-tech-blue-100 bg-white p-4 shadow-lg transition-transform"
          @click="goToAIAssistant"
        >
          <view class="flex items-start gap-3">
            <view class="flex size-10 items-center justify-center rounded-xl bg-gradient-to-br from-tech-blue-500 to-tech-blue-600">
              <base-icon
                type="chatbubble-filled"
                size="20"
                color="#ffffff"
              />
            </view>
            <view class="flex-1">
              <text class="block text-subtitle font-semibold text-tech-blue-700">
                AI助手
              </text>
              <text class="mt-1 line-clamp-2 block text-caption text-tech-blue-500">
                智能问答，获取社区服务指南
              </text>
            </view>
          </view>
          <view class="mt-3 border-t border-tech-blue-100 pt-3">
            <text class="text-caption font-medium text-tech-blue-600">
              24小时在线服务
            </text>
          </view>
        </view>

        <!-- 关怀模式入口 -->
        <view
          class="active-scale rounded-2xl border border-tech-blue-100 bg-white p-4 shadow-lg transition-transform"
          @click="goToCareMode"
        >
          <view class="flex items-start gap-3">
            <view class="flex size-10 items-center justify-center rounded-xl bg-gradient-to-br from-success-500 to-success-600">
              <base-icon
                type="heart-filled"
                size="20"
                color="#ffffff"
              />
            </view>
            <view class="flex-1">
              <text class="block text-subtitle font-semibold text-tech-blue-700">
                关怀模式
              </text>
              <text class="mt-1 line-clamp-2 block text-caption text-tech-blue-500">
                简化界面，大字体，语音播报
              </text>
            </view>
          </view>
          <view class="mt-3 border-t border-tech-blue-100 pt-3">
            <text class="text-caption font-medium text-tech-blue-600">
              适老化设计
            </text>
          </view>
        </view>
      </view>

      <!-- 社区动态提示 -->
      <view class="mt-6 rounded-2xl border border-tech-blue-100 bg-white p-4 shadow-lg">
        <view class="flex items-center gap-3">
          <view class="flex size-8 items-center justify-center rounded-full bg-gradient-to-br from-tech-blue-500 to-tech-blue-600">
            <base-icon
              type="info"
              size="16"
              color="#ffffff"
            />
          </view>
          <view class="flex-1">
            <text class="block text-caption font-medium text-neutral-900">
              社区公告
            </text>
            <text class="mt-1 block text-caption text-neutral-500">
              今日社区设备运行正常，安全指数良好
            </text>
          </view>
        </view>
      </view>

      <!-- 加载状态 -->
      <view
        v-if="isLoading"
        class="fixed inset-0 z-50 flex items-center justify-center bg-tech-blue-50/95 backdrop-blur-md"
      >
        <view class="flex flex-col items-center">
          <view class="relative mb-4 size-20">
            <view class="absolute inset-0 animate-ping rounded-full border-2 border-tech-blue-500/30" />
            <view class="absolute inset-2 animate-spin rounded-full border-2 border-tech-blue-500" />
            <view class="absolute inset-4 rounded-full bg-gradient-to-br from-tech-blue-500 to-tech-blue-600" />
          </view>
          <text class="text-sm font-light tracking-wider text-neutral-700">
            加载社区数据...
          </text>
          <text class="mt-1 text-xs text-neutral-500">
            智慧社区，安全互联
          </text>
        </view>
      </view>
    </view>
  </base-layout>
</template>

<script setup>
const { proxy } = getCurrentInstance();

// 响应式数据
const isLoading = ref(true);
const alerts = ref([]);
const currentUser = ref(null);

// 防抖函数
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// 时间格式化函数 - MM-DD HH:mm格式
function formatTime(datetimeStr) {
  if (!datetimeStr) return '';
  
  const date = new Date(datetimeStr);
  const pad = n => String(n).padStart(2, '0');
  
  return `${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

// 获取预警类型样式
function getAlertTypeClass(typeId) {
  switch(typeId) {
    case 1: // 火情
      return 'bg-gradient-to-br from-danger-600 to-danger-700';
    case 2: // 燃气
      return 'bg-gradient-to-br from-warning-600 to-warning-700';
    default:
      return 'bg-gradient-to-br from-neutral-600 to-neutral-700';
  }
}

// 获取预警类型图标
function getAlertTypeIcon(typeId) {
  switch(typeId) {
    case 1: // 火情
      return 'fire-filled';
    case 2: // 燃气
      return 'gas-filled';
    default:
      return 'info-filled';
  }
}

// 获取预警等级样式
function getAlertLevelClass(levelId) {
  switch(levelId) {
    case 1: // 低 - 绿色
      return 'bg-success-500 text-white';
    case 2: // 中 - 橙色
      return 'bg-warning-500 text-white';
    case 3: // 高 - 红色
      return 'bg-danger-500 text-white';
    default:
      return 'bg-neutral-500 text-white';
  }
}

// 获取状态点样式
function getStatusDotClass(statusId) {
  switch(statusId) {
    case 1: // 待处理 - 红色
      return 'bg-danger-500';
    case 2: // 处理中 - 橙色
      return 'bg-warning-500';
    case 3: // 已处理 - 绿色
      return 'bg-success-500';
    default:
      return 'bg-neutral-500';
  }
}

// 加载安全预警数据
async function loadSecurityAlerts() {
  try {
    isLoading.value = true;
    
    // 获取当前登录用户
    const userRes = await proxy.$app.auth.getUser();
    if (!userRes.success) {
      await proxy.$app.ui.toast().level('error').message('请先登录');
      return;
    }
    currentUser.value = userRes.data;
    
    // 分页查询安全预警数据，按创建时间降序，获取最新3条
    const result = await proxy.$app.db.from('security_alert')
      .page().page(1, 3).order('create_time', 'desc');
    
    if (result.code == 0 && result.data && result.data.records) {
      alerts.value = result.data.records;
    } else {
      alerts.value = [];
    }
  } catch (error) {
    console.error('加载安全预警数据失败:', error);
    await proxy.$app.ui.toast().level('error').message('加载预警数据失败');
    alerts.value = [];
  } finally {
    isLoading.value = false;
  }
}

// 跳转到安全预警列表
const debouncedGoToAlertList = debounce(async () => {
  await proxy.$app.router.navigate.to().url('/pages/security_alert_list/index').type('page');
}, 300);

function goToAlertList() {
  debouncedGoToAlertList();
}

// 跳转到安全预警详情
const debouncedGoToAlertDetail = debounce(async (alertId) => {
  await proxy.$app.router.navigate.to().url(`/pages/security_alert_detail/index?security_alert_id=${alertId}`).type('page');
}, 300);

function goToAlertDetail(alertId) {
  debouncedGoToAlertDetail(alertId);
}

// 跳转到物业服务列表
const debouncedGoToServiceList = debounce(async () => {
  await proxy.$app.router.navigate.to().url('/pages/property_service_list/index').type('page');
}, 300);

function goToServiceList() {
  debouncedGoToServiceList();
}

// 跳转到智能家居主页
const debouncedGoToSmartHome = debounce(async () => {
  await proxy.$app.router.navigate.to().url('/pages/smart_home_main/index').type('page');
}, 300);

function goToSmartHome() {
  debouncedGoToSmartHome();
}

// 跳转到指定类型的物业服务列表
const debouncedGoToServiceListWithType = debounce(async (typeId) => {
  await proxy.$app.router.navigate.to().url(`/pages/property_service_list/index?type=${typeId}`).type('page');
}, 300);

function goToServiceListWithType(typeId) {
  debouncedGoToServiceListWithType(typeId);
}

// 跳转到AI助手
const debouncedGoToAIAssistant = debounce(async () => {
  await proxy.$app.router.navigate.to().url('/pages/ai_assistant/index').type('page');
}, 300);

function goToAIAssistant() {
  debouncedGoToAIAssistant();
}

// 跳转到关怀模式
const debouncedGoToCareMode = debounce(async () => {
  await proxy.$app.router.navigate.to().url('/pages/care_mode/index').type('page');
}, 300);

function goToCareMode() {
  debouncedGoToCareMode();
}

// 跳转到设置页面
const debouncedGoToSettings = debounce(async () => {
  await proxy.$app.ui.toast().message('设置功能开发中').then();
}, 300);

function goToSettings() {
  debouncedGoToSettings();
}

// 防抖刷新数据
const debouncedRefresh = debounce(() => {
  loadSecurityAlerts();
}, 500);

// 页面加载
onMounted(() => {
  loadSecurityAlerts();
});

// 下拉刷新
onPullDownRefresh(async () => {
  await loadSecurityAlerts();
  uni.stopPullDownRefresh();
});

// 页面显示时刷新数据
onShow(() => {
  debouncedRefresh();
});
</script>

<style>
/* 自定义动画 */
@keyframes ping {
  75%, 100% {
    transform: scale(2);
    opacity: 0;
  }
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

.animate-ping {
  animation: ping 1s cubic-bezier(0, 0, 0.2, 1) infinite;
}

.animate-spin {
  animation: spin 1s linear infinite;
}

/* 点击缩放效果 */
.active-scale:active {
  transform: scale(0.98);
}

.transition-transform {
  transition: transform 0.2s ease-in-out;
}

/* 文本截断 */
.line-clamp-2 {
  overflow: hidden;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}

/* 滚动条隐藏 */
.scroll-view-hide-scrollbar ::-webkit-scrollbar {
  display: none;
}

/* 背景模糊 */
.backdrop-blur-sm {
  backdrop-filter: blur(4px);
}

.backdrop-blur-md {
  backdrop-filter: blur(12px);
}

/* 网格布局 */
.grid {
  display: grid;
}

.grid-cols-2 {
  grid-template-columns: repeat(2, 1fr);
}

.grid-cols-3 {
  grid-template-columns: repeat(3, 1fr);
}

.gap-3 {
  gap: 0.75rem;
}

/* 内联flex用于横向滚动 */
.inline-flex {
  display: inline-flex;
}

/* 防止换行 */
.shrink-0 {
  flex-shrink: 0;
}

/* 安全区域 */
.pb-20 {
  padding-bottom: 5rem;
}
</style>