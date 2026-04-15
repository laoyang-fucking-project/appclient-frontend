<template>
  <base-layout>
    <!-- 页面背景 -->
    <view
      class="absolute left-0 top-0 h-screen w-full overflow-hidden"
      style="position: fixed;"
    >
      <view class="absolute inset-0 bg-gradient-to-b from-tech-blue-50 via-tech-blue-100 to-tech-blue-50" />
      <view class="absolute right-10 top-20 size-40 rounded-full bg-gradient-to-tr from-tech-blue-400/20 via-tech-blue-300/10 to-transparent blur-3xl" />
      <view class="absolute left-10 bottom-20 size-32 rounded-full bg-gradient-to-bl from-tech-cyan-400/15 via-transparent to-transparent blur-3xl" />
      <view class="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-tech-blue-300/40 to-transparent" />
    </view>

    <!-- 主内容区域 -->
    <view class="relative z-10 box-border p-2">
      <!-- 页面标题区域 -->
      <view class="mb-4">
        <view class="mb-3 flex items-center justify-between">
          <view>
            <text class="text-hero font-extrabold text-tech-blue-700">
              安全预警
            </text>
            <text class="mt-1 block text-caption text-tech-blue-600 font-semibold">
              实时掌握社区安全动态，共建平安家园
            </text>
          </view>
        </view>

        <!-- 筛选器区域 -->
        <view class="mb-4 flex gap-2">
          <view class="flex-1">
            <uni-data-select
              v-model="activeTypeFilter"
              :localdata="alertTypes"
              placeholder="预警类型"
              @change="onFilterChange"
            />
          </view>
          <view class="flex-1">
            <uni-data-select
              v-model="activeLevelFilter"
              :localdata="alertLevels"
              placeholder="预警等级"
              @change="onFilterChange"
            />
          </view>
          <view class="flex-1">
            <uni-data-select
              v-model="activeStatusFilter"
              :localdata="alertStatuses"
              placeholder="预警状态"
              @change="onFilterChange"
            />
          </view>
        </view>

        <!-- 预警列表 -->
        <scroll-view 
          scroll-y 
          :refresher-enabled="true"
          :refresher-triggered="refreshing"
          class="h-[calc(100vh-180px)]"
          @refresherrefresh="onRefresh"
          @scrolltolower="loadMore"
        >
          <view v-if="!loading && alertList.length > 0">
            <view 
              v-for="alert in alertList" 
              :key="alert.security_alert_id"
              class="active-scale mb-4 overflow-hidden rounded-2xl border border-tech-blue-100 bg-white shadow-md transition-transform"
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
                      <text class="text-subtitle font-semibold text-tech-blue-700">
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
                    <text class="text-caption text-tech-blue-500">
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
                  <text class="line-clamp-2 text-body text-tech-blue-600">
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
                      color="#1890FF"
                    />
                    <text class="text-caption font-medium text-tech-blue-600">
                      处理进度
                    </text>
                  </view>
                  <text class="text-body text-tech-blue-600">
                    {{ alert.process_progress }}
                  </text>
                </view>

                <!-- 底部信息 -->
                <view class="flex items-center justify-between border-t border-tech-blue-100 pt-3">
                  <view class="flex items-center gap-2">
                    <base-icon
                      type="person"
                      size="14"
                      color="#737373"
                    />
                    <text class="text-caption text-tech-blue-500">
                      上报：{{ alert.phone_number || '匿名用户' }}
                    </text>
                  </view>
                  <view class="flex items-center gap-1">
                    <text class="text-caption text-tech-blue-500">
                      查看详情
                    </text>
                    <base-icon
                      type="arrow-right"
                      size="14"
                      color="#1890FF"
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
              <text class="text-caption text-tech-blue-500">
                上拉加载更多...
              </text>
            </view>
            <view
              v-else
              class="py-4 text-center"
            >
              <text class="text-caption text-tech-blue-500">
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
                color="#1890FF"
              />
              <text class="mb-2 mt-4 text-title text-tech-blue-600">
                暂无预警信息
              </text>
            </view>
          </view>
        </scroll-view>
      </view>

      <!-- 自定义loading -->
      <view
        v-if="loading"
        class="fixed inset-0 z-50 flex items-center justify-center bg-white/90 backdrop-blur-md"
      >
        <view class="flex flex-col items-center">
          <view class="relative mb-4 size-20">
            <view class="absolute inset-0 animate-ping rounded-full border-2 border-tech-blue-500/30" />
            <view class="absolute inset-2 animate-spin rounded-full border-2 border-tech-blue-500" />
            <view class="absolute inset-4 rounded-full bg-gradient-to-br from-tech-blue-500 to-tech-blue-600" />
          </view>
          <text class="text-sm font-light tracking-wider text-tech-blue-600">
            正在加载安全数据...
          </text>
          <text class="mt-1 text-xs text-tech-blue-500">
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
const alertList = ref([]);
const loading = ref(false);
const refreshing = ref(false);
const hasMore = ref(true);
const currentPage = ref(1);
const pageSize = ref(10);

// 筛选相关
const activeTypeFilter = ref(null);
const activeLevelFilter = ref(null);
const activeStatusFilter = ref(null);

// 枚举数据
const alertTypes = ref([
  { value: null, text: '全部' },
  { value: 1, text: '火情' },
  { value: 2, text: '燃气' },
]);

const alertLevels = ref([
  { value: null, text: '全部' },
  { value: 1, text: '低', className: 'bg-success-500' },
  { value: 2, text: '中', className: 'bg-warning-500' },
  { value: 3, text: '高', className: 'bg-danger-500' },
]);

const alertStatuses = ref([
  { value: null, text: '全部' },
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
    
    if (activeStatusFilter.value) {
      query.eq('alert_status_enum_alert_status_enum_id_1', activeStatusFilter.value);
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
      
      const totalAlerts = result.data.total || 0;
      hasMore.value = alertList.value.length < totalAlerts;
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

// 筛选变化处理
function onFilterChange() {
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
    case 1: return 'bg-danger-500/20 text-danger-500';
    case 2: return 'bg-warning-500/20 text-warning-500';
    case 3: return 'bg-success-500/20 text-success-500';
    default: return 'bg-neutral-500/20 text-neutral-500';
  }
}
</script>

<style>
/* 表单样式穿透 - 科技蓝风格 */
::v-deep .uni-easyinput__content {
  background-color: #ffffff !important;
  border: 1px solid #e6ecf4 !important;
  border-radius: 12px !important;
  color: #262626 !important;
}

::v-deep .uni-easyinput__content-input {
  background-color: transparent !important;
  color: #262626 !important;
  border-radius: 12px !important;
}

::v-deep .uni-easyinput__placeholder {
  color: #a3a3a3 !important;
}

::v-deep .uni-easyinput__content.input-focus {
  border-color: #1890FF !important;
  box-shadow: 0 0 0 2px rgba(24, 144, 255, 0.2) !important;
  background: #ffffff !important;
}

/* 下拉选择器样式 */
::v-deep .uni-data-select {
  background-color: #ffffff !important;
  border: 1px solid #e6ecf4 !important;
  border-radius: 12px !important;
  color: #262626 !important;
}

::v-deep .uni-data-select__input {
  color: #262626 !important;
}

::v-deep .uni-data-select__placeholder {
  color: #a3a3a3 !important;
}

/* 日期选择器样式 */
::v-deep .uni-date-editor--x {
  background-color: #ffffff !important;
  border: 1px solid #e6ecf4 !important;
  border-radius: 12px !important;
}

::v-deep .uni-date__x-input {
  background-color: transparent !important;
  color: #262626 !important;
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