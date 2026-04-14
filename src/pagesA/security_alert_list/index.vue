<template>
  <base-layout>
    <!-- 页面背景 -->
    <view
      class="absolute left-0 top-0 h-screen w-full overflow-hidden"
      style="position: fixed;"
    >
      <view class="absolute inset-0 bg-gradient-to-br from-neutral-900 via-neutral-800 to-primary-900" />
      <view class="absolute -left-10 top-1/4 size-60 rounded-full bg-gradient-to-tr from-secondary-500/10 via-transparent to-transparent blur-3xl" />
      <view class="absolute -right-10 bottom-1/3 size-80 rounded-full bg-gradient-to-tl from-primary-600/5 via-transparent to-transparent blur-3xl" />
      <view class="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-secondary-500/30 to-transparent" />
    </view>

    <!-- 主内容区域 -->
    <view class="relative z-10 box-border p-2">
      <!-- 页面标题区域 -->
      <view class="mb-4">
        <view class="mb-3 flex items-center justify-between">
          <view>
            <text class="text-hero font-extrabold text-white">
              安全预警
            </text>
            <text class="mt-1 block text-caption text-neutral-400">
              实时掌握社区安全动态，共建平安家园
            </text>
          </view>
          <view class="flex items-center gap-2">
            <view 
              class="rounded-full border border-neutral-700 bg-neutral-800 bg-opacity-70 p-2 backdrop-blur-sm transition-opacity active:opacity-80"
              @click="showFilterPopup"
            >
              <base-icon
                type="tune-filled"
                size="20"
                color="#f5c369"
              />
            </view>
          </view>
        </view>

        <!-- 搜索区域 -->
        <view class="mb-4">
          <view class="relative">
            <uni-easyinput
              v-model="searchKeyword"
              type="text"
              placeholder="搜索预警描述或处理进度..."
              clearable
              class="box-border"
              @input="handleSearchInput"
            />
            <view class="absolute right-2 top-1/2 -translate-y-1/2">
              <base-icon
                type="search"
                size="18"
                color="#737373"
              />
            </view>
          </view>
        </view>

        <!-- 筛选标签区域 -->
        <scroll-view
          scroll-x
          class="mb-4 w-full"
          :show-scrollbar="false"
        >
          <view class="inline-flex gap-3 pb-2">
            <view 
              v-for="type in alertTypes" 
              :key="type.value"
              :class="[
                'shrink-0 rounded-full px-4 py-2 transition-all',
                activeTypeFilter == type.value 
                  ? 'bg-gradient-to-r from-secondary-500 to-secondary-600 shadow-lg' 
                  : 'border border-neutral-700 bg-neutral-800 bg-opacity-60 backdrop-blur-sm'
              ]"
              @click="toggleTypeFilter(type.value)"
            >
              <text
                :class="[
                  'text-sm font-medium',
                  activeTypeFilter == type.value ? 'text-neutral-900' : 'text-neutral-300'
                ]"
              >
                {{ type.text }}
              </text>
            </view>
            <view 
              v-for="level in alertLevels" 
              :key="level.value"
              :class="[
                'shrink-0 rounded-full px-4 py-2 transition-all',
                activeLevelFilter == level.value 
                  ? level.className
                  : 'border border-neutral-700 bg-neutral-800 bg-opacity-60 backdrop-blur-sm'
              ]"
              @click="toggleLevelFilter(level.value)"
            >
              <text
                :class="[
                  'text-sm font-medium',
                  activeLevelFilter == level.value ? 'text-white' : 'text-neutral-300'
                ]"
              >
                {{ level.text }}
              </text>
            </view>
          </view>
        </scroll-view>

        <!-- 数据统计卡片 -->
        <view class="mb-4 grid grid-cols-3 gap-3">
          <view class="rounded-xl border border-neutral-700 bg-neutral-800 bg-opacity-70 p-3 backdrop-blur-md">
            <text class="mb-1 block text-caption text-neutral-400">
              预警总数
            </text>
            <text class="block text-title text-white">
              {{ totalAlerts }}
            </text>
          </view>
          <view class="rounded-xl border border-neutral-700 bg-neutral-800 bg-opacity-70 p-3 backdrop-blur-md">
            <text class="mb-1 block text-caption text-neutral-400">
              待处理
            </text>
            <text class="block text-title text-warning-500">
              {{ pendingCount }}
            </text>
          </view>
          <view class="rounded-xl border border-neutral-700 bg-neutral-800 bg-opacity-70 p-3 backdrop-blur-md">
            <text class="mb-1 block text-caption text-neutral-400">
              高等级
            </text>
            <text class="block text-title text-danger-500">
              {{ highLevelCount }}
            </text>
          </view>
        </view>

        <!-- 预警列表 -->
        <scroll-view 
          scroll-y 
          :refresher-enabled="true"
          :refresher-triggered="refreshing"
          class="h-[calc(100vh-320px)]"
          @refresherrefresh="onRefresh"
          @scrolltolower="loadMore"
        >
          <view v-if="!loading && alertList.length > 0">
            <view 
              v-for="alert in alertList" 
              :key="alert.security_alert_id"
              class="active-scale mb-4 overflow-hidden rounded-2xl border border-neutral-700 bg-neutral-800 bg-opacity-70 shadow-2xl backdrop-blur-md transition-transform"
              @click="goToDetail(alert.security_alert_id)"
            >
              <!-- 卡片头部状态条 -->
              <view
                :class="[
                  'h-1 w-full',
                  getLevelColorClass(alert.alert_level_enum_alert_level_enum_id_1)
                ]"
              />
              
              <view class="p-4">
                <!-- 标题行 -->
                <view class="mb-3 flex items-start justify-between">
                  <view class="flex-1">
                    <view class="mb-1 flex items-center gap-2">
                      <base-icon 
                        :type="getTypeIcon(alert.alert_type_enum_alert_type_enum_id_1)" 
                        size="18" 
                        :color="getTypeColor(alert.alert_type_enum_alert_type_enum_id_1)"
                      />
                      <text class="text-subtitle font-semibold text-white">
                        {{ getTypeName(alert.alert_type_enum_alert_type_enum_id_1) }}预警
                      </text>
                      <view
                        :class="[
                          'rounded-full px-2 py-0.5 text-xs font-bold',
                          getLevelBadgeClass(alert.alert_level_enum_alert_level_enum_id_1)
                        ]"
                      >
                        {{ getLevelName(alert.alert_level_enum_alert_level_enum_id_1) }}
                      </view>
                    </view>
                    <text class="text-caption text-neutral-400">
                      {{ formatDate(alert.create_time) }}
                    </text>
                  </view>
                  <view
                    :class="[
                      'rounded-full px-3 py-1 text-xs font-medium',
                      getStatusBadgeClass(alert.alert_status_enum_alert_status_enum_id_1)
                    ]"
                  >
                    {{ getStatusName(alert.alert_status_enum_alert_status_enum_id_1) }}
                  </view>
                </view>

                <!-- 描述内容 -->
                <view class="mb-3">
                  <text class="line-clamp-2 text-body text-neutral-300">
                    {{ alert.description || '系统检测到安全异常，请关注处理进展。' }}
                  </text>
                </view>

                <!-- 处理进度 -->
                <view
                  v-if="alert.process_progress"
                  class="mb-3"
                >
                  <view class="mb-1 flex items-center gap-2">
                    <base-icon
                      type="redo"
                      size="14"
                      color="#f5c369"
                    />
                    <text class="text-caption font-medium text-secondary-500">
                      处理进度
                    </text>
                  </view>
                  <text class="text-body text-neutral-300">
                    {{ alert.process_progress }}
                  </text>
                </view>

                <!-- 底部信息 -->
                <view class="flex items-center justify-between border-t border-neutral-700 pt-3">
                  <view class="flex items-center gap-2">
                    <base-icon
                      type="person"
                      size="14"
                      color="#737373"
                    />
                    <text class="text-caption text-neutral-500">
                      上报：{{ alert.phone_number || '匿名用户' }}
                    </text>
                  </view>
                  <view class="flex items-center gap-1">
                    <text class="text-caption text-neutral-400">
                      查看详情
                    </text>
                    <base-icon
                      type="arrow-right"
                      size="14"
                      color="#737373"
                    />
                  </view>
                </view>
              </view>
            </view>

            <!-- 加载更多提示 -->
            <view
              v-if="hasMore"
              class="py-4 text-center"
            >
              <text class="text-caption text-neutral-400">
                上拉加载更多...
              </text>
            </view>
            <view
              v-else
              class="py-4 text-center"
            >
              <text class="text-caption text-neutral-500">
                没有更多数据了
              </text>
            </view>
          </view>

          <!-- 空状态 -->
          <view
            v-if="!loading && alertList.length == 0"
            class="py-12 text-center"
          >
            <view class="flex flex-col items-center justify-center">
              <base-icon
                type="checkmarkempty"
                size="48"
                color="#404040"
              />
              <text class="mb-2 mt-4 text-title text-neutral-500">
                暂无安全预警
              </text>
              <text class="text-body text-neutral-600">
                社区安全状况良好，继续保持
              </text>
            </view>
          </view>
        </scroll-view>
      </view>

      <!-- 自定义loading -->
      <view
        v-if="loading"
        class="fixed inset-0 z-50 flex items-center justify-center bg-neutral-900/90 backdrop-blur-md"
      >
        <view class="flex flex-col items-center">
          <view class="relative mb-4 size-20">
            <view class="absolute inset-0 animate-ping rounded-full border-2 border-secondary-500/30" />
            <view class="absolute inset-2 animate-spin rounded-full border-2 border-secondary-500" />
            <view class="absolute inset-4 rounded-full bg-gradient-to-br from-secondary-500 to-secondary-600" />
          </view>
          <text class="text-sm font-light tracking-wider text-neutral-300">
            正在加载安全数据...
          </text>
          <text class="mt-1 text-xs text-neutral-500">
            智慧社区，安全互联
          </text>
        </view>
      </view>

      <!-- 筛选弹窗 -->
      <uni-popup
        ref="filterPopupRef"
        type="center"
      >
        <view class="w-80 rounded-lg bg-white p-4">
          <text class="mb-4 block text-title font-bold text-neutral-900">
            筛选条件
          </text>
          
          <uni-forms
            label-position="top"
            label-width="100%"
          >
            <!-- 预警类型筛选 -->
            <uni-forms-item
              label="预警类型"
              name="type"
            >
              <uni-data-select
                v-model="filterForm.type"
                :localdata="alertTypes"
                placeholder="请选择类型"
                clearable
              />
            </uni-forms-item>

            <!-- 预警等级筛选 -->
            <uni-forms-item
              label="预警等级"
              name="level"
            >
              <uni-data-select
                v-model="filterForm.level"
                :localdata="alertLevels"
                placeholder="请选择等级"
                clearable
              />
            </uni-forms-item>

            <!-- 预警状态筛选 -->
            <uni-forms-item
              label="预警状态"
              name="status"
            >
              <uni-data-select
                v-model="filterForm.status"
                :localdata="alertStatuses"
                placeholder="请选择状态"
                clearable
              />
            </uni-forms-item>

            <!-- 时间范围筛选 -->
            <uni-forms-item
              label="时间范围"
              name="dateRange"
            >
              <view class="flex gap-2">
                <uni-datetime-picker
                  v-model="filterForm.startDate"
                  type="date"
                  placeholder="开始日期"
                  class="flex-1"
                />
                <text class="self-center text-neutral-400">
                  至
                </text>
                <uni-datetime-picker
                  v-model="filterForm.endDate"
                  type="date"
                  placeholder="结束日期"
                  class="flex-1"
                />
              </view>
            </uni-forms-item>
          </uni-forms>

          <view class="mt-6 flex gap-3">
            <view 
              class="flex-1 rounded-lg bg-neutral-100 py-3 text-center font-medium text-neutral-700 transition-opacity active:opacity-80"
              @click="resetFilter"
            >
              重置
            </view>
            <view 
              class="flex-1 rounded-lg bg-gradient-to-r from-secondary-500 to-secondary-600 py-3 text-center font-medium text-white transition-opacity active:opacity-90"
              @click="applyFilter"
            >
              应用
            </view>
          </view>
        </view>
      </uni-popup>
    </view>
  </base-layout>
</template>

<script setup>
const { proxy } = getCurrentInstance();

// 响应式数据
const searchKeyword = ref('');
const alertList = ref([]);
const loading = ref(false);
const refreshing = ref(false);
const hasMore = ref(true);
const currentPage = ref(1);
const pageSize = ref(10);
const totalAlerts = ref(0);
const pendingCount = ref(0);
const highLevelCount = ref(0);

// 筛选相关
const activeTypeFilter = ref(null);
const activeLevelFilter = ref(null);
const filterPopupRef = ref(null);
const filterForm = ref({
  type: null,
  level: null,
  status: null,
  startDate: '',
  endDate: '',
});

// 枚举数据
const alertTypes = ref([
  { value: 1, text: '火情' },
  { value: 2, text: '燃气' },
]);

const alertLevels = ref([
  { value: 1, text: '低', className: 'bg-success-500' },
  { value: 2, text: '中', className: 'bg-warning-500' },
  { value: 3, text: '高', className: 'bg-danger-500' },
]);

const alertStatuses = ref([
  { value: 1, text: '待处理' },
  { value: 2, text: '处理中' },
  { value: 3, text: '已处理' },
]);

// 防抖定时器
let searchTimer = null;

// 页面加载
onLoad(async () => {
  await loadAlertData();
});

// 加载预警数据
async function loadAlertData(reset = false) {
  if (loading.value) return;
  
  loading.value = true;
  
  try {
    if (reset) {
      currentPage.value = 1;
      alertList.value = [];
      hasMore.value = true;
    }

    // 构建查询条件
    const query = proxy.$app.db.from('security_alert').page().page(currentPage.value, pageSize.value);
    
    // 添加筛选条件
    if (activeTypeFilter.value) {
      query.eq('alert_type_enum_alert_type_enum_id_1', activeTypeFilter.value);
    }
    
    if (activeLevelFilter.value) {
      query.eq('alert_level_enum_alert_level_enum_id_1', activeLevelFilter.value);
    }
    
    if (filterForm.value.status) {
      query.eq('alert_status_enum_alert_status_enum_id_1', filterForm.value.status);
    }
    
    if (filterForm.value.startDate) {
      query.gte('create_time', `${filterForm.value.startDate} 00:00:00`);
    }
    
    if (filterForm.value.endDate) {
      query.lte('create_time', `${filterForm.value.endDate} 23:59:59`);
    }
    
    // 添加搜索条件
    if (searchKeyword.value) {
      query.or(q => {
        q.like('description', `%${searchKeyword.value}%`);
        q.like('process_progress', `%${searchKeyword.value}%`);
      });
    }
    
    // 按时间降序排序
    query.order('create_time', 'desc');
    
    const result = await query;
    
    if (result.success && result.code == 0) {
      const newData = result.data.records || [];
      
      if (reset) {
        alertList.value = newData;
      } else {
        alertList.value = [...alertList.value, ...newData];
      }
      
      totalAlerts.value = result.data.total || 0;
      hasMore.value = alertList.value.length < totalAlerts.value;
      
      // 计算统计数据
      calculateStatistics();
    } else {
      await proxy.$app.ui.toast().level('error').message('加载失败').duration(3000);
    }
  } catch (error) {
    console.error('加载预警数据失败:', error);
    await proxy.$app.ui.toast().level('error').message('网络异常').duration(3000);
  } finally {
    loading.value = false;
    refreshing.value = false;
  }
}

// 计算统计数据
function calculateStatistics() {
  pendingCount.value = alertList.value.filter(item => item.alert_status_enum_alert_status_enum_id_1 == 1).length;
  highLevelCount.value = alertList.value.filter(item => item.alert_level_enum_alert_level_enum_id_1 == 3).length;
}

// 搜索输入处理
function handleSearchInput() {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => {
    loadAlertData(true);
  }, 500);
}

// 切换类型筛选
function toggleTypeFilter(type) {
  if (activeTypeFilter.value == type) {
    activeTypeFilter.value = null;
  } else {
    activeTypeFilter.value = type;
  }
  loadAlertData(true);
}

// 切换等级筛选
function toggleLevelFilter(level) {
  if (activeLevelFilter.value == level) {
    activeLevelFilter.value = null;
  } else {
    activeLevelFilter.value = level;
  }
  loadAlertData(true);
}

// 显示筛选弹窗
function showFilterPopup() {
  proxy.$refs.filterPopupRef.open();
}

// 应用筛选
function applyFilter() {
  proxy.$refs.filterPopupRef.close();
  loadAlertData(true);
}

// 重置筛选
function resetFilter() {
  filterForm.value = {
    type: null,
    level: null,
    status: null,
    startDate: '',
    endDate: '',
  };
  activeTypeFilter.value = null;
  activeLevelFilter.value = null;
  proxy.$refs.filterPopupRef.close();
  loadAlertData(true);
}

// 下拉刷新
function onRefresh() {
  refreshing.value = true;
  loadAlertData(true);
}

// 加载更多
function loadMore() {
  if (!hasMore.value || loading.value) return;
  currentPage.value++;
  loadAlertData();
}

// 跳转到详情页
function goToDetail(alertId) {
  proxy.$app.router.navigate.to().url(`/pages/security_alert_detail/index?security_alert_id=${alertId}`).type('page');
}

// 工具函数：格式化日期
function formatDate(dateString) {
  if (!dateString) return '';
  const date = new Date(dateString);
  const pad = n => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

// 工具函数：获取类型名称
function getTypeName(typeId) {
  const type = alertTypes.value.find(t => t.value == typeId);
  return type ? type.text : '未知';
}

// 工具函数：获取类型图标
function getTypeIcon(typeId) {
  switch (typeId) {
    case 1: return 'fire-filled';
    case 2: return 'gas-filled';
    default: return 'info-filled';
  }
}

// 工具函数：获取类型颜色
function getTypeColor(typeId) {
  switch (typeId) {
    case 1: return '#ff0000';
    case 2: return '#ff9900';
    default: return '#737373';
  }
}

// 工具函数：获取等级名称
function getLevelName(levelId) {
  const level = alertLevels.value.find(l => l.value == levelId);
  return level ? level.text : '未知';
}

// 工具函数：获取等级颜色类
function getLevelColorClass(levelId) {
  switch (levelId) {
    case 1: return 'bg-success-500';
    case 2: return 'bg-warning-500';
    case 3: return 'bg-danger-500';
    default: return 'bg-neutral-500';
  }
}

// 工具函数：获取等级徽章类
function getLevelBadgeClass(levelId) {
  switch (levelId) {
    case 1: return 'bg-success-500/20 text-success-500';
    case 2: return 'bg-warning-500/20 text-warning-500';
    case 3: return 'bg-danger-500/20 text-danger-500';
    default: return 'bg-neutral-500/20 text-neutral-500';
  }
}

// 工具函数：获取状态名称
function getStatusName(statusId) {
  const status = alertStatuses.value.find(s => s.value == statusId);
  return status ? status.text : '未知';
}

// 工具函数：获取状态徽章类
function getStatusBadgeClass(statusId) {
  switch (statusId) {
    case 1: return 'bg-warning-500/20 text-warning-500';
    case 2: return 'bg-primary-500/20 text-primary-500';
    case 3: return 'bg-success-500/20 text-success-500';
    default: return 'bg-neutral-500/20 text-neutral-500';
  }
}
</script>

<style>
/* 表单样式穿透 - 遵循全局统一规范 */
::v-deep .uni-easyinput__content {
  background-color: rgba(26, 26, 26, 0.8) !important;
  border: 1px solid rgba(245, 195, 105, 0.3) !important;
  border-radius: 12px !important;
  color: #f5f5f5 !important;
}

::v-deep .uni-easyinput__content-input {
  background-color: transparent !important;
  color: #f5f5f5 !important;
  border-radius: 12px !important;
}

::v-deep .uni-easyinput__placeholder {
  color: #a3a3a3 !important;
}

::v-deep .uni-easyinput__content.input-focus {
  border-color: #f5c369 !important;
  box-shadow: 0 0 0 2px rgba(245, 195, 105, 0.2) !important;
  background: rgba(38, 38, 38, 0.9) !important;
}

/* 下拉选择器样式 */
::v-deep .uni-data-select {
  background-color: rgba(26, 26, 26, 0.8) !important;
  border: 1px solid rgba(245, 195, 105, 0.3) !important;
  border-radius: 12px !important;
  color: #f5f5f5 !important;
}

::v-deep .uni-data-select__input {
  color: #f5f5f5 !important;
}

::v-deep .uni-data-select__placeholder {
  color: #a3a3a3 !important;
}

/* 日期选择器样式 */
::v-deep .uni-date-editor--x {
  background-color: rgba(26, 26, 26, 0.8) !important;
  border: 1px solid rgba(245, 195, 105, 0.3) !important;
  border-radius: 12px !important;
}

::v-deep .uni-date__x-input {
  background-color: transparent !important;
  color: #f5f5f5 !important;
}

::v-deep .uni-date__x-input:empty::before {
  content: attr(placeholder);
  color: #737373 !important;
  font-style: italic !important;
}

/* 点击缩放效果 */
.active-scale:active {
  transform: scale(0.98);
}

/* 动画定义 */
@keyframes ping {
  75%, 100% {
    transform: scale(2);
    opacity: 0;
  }
}

.animate-ping {
  animation: ping 1s cubic-bezier(0, 0, 0.2, 1) infinite;
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

.animate-spin {
  animation: spin 1s linear infinite;
}
</style>