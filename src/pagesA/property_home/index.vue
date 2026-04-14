<template>
  <base-layout>
    <!-- 主页面容器 -->
    <view class="min-h-screen bg-gradient-to-b from-neutral-900 to-neutral-950 pb-20">
      <!-- 科技感背景装饰 -->
      <view class="pointer-events-none absolute left-0 top-0 h-64 w-full overflow-hidden">
        <view class="absolute left-0 top-0 size-full bg-gradient-to-br from-neutral-800/30 via-transparent to-neutral-900/20" />
        <view class="absolute right-10 top-20 size-40 rounded-full bg-gradient-to-tr from-secondary-500/5 via-transparent to-transparent blur-3xl" />
        <view class="absolute bottom-10 left-10 size-32 rounded-full bg-gradient-to-bl from-primary-600/5 via-transparent to-transparent blur-3xl" />
      </view>

      <!-- 页面头部 -->
      <view class="relative z-10 p-4 pt-6">
        <view class="mb-6 flex items-center justify-between">
          <view>
            <view class="mb-1 flex items-center gap-2">
              <text class="text-hero font-extrabold text-white">
                物业工作台
              </text>
            </view>
            <view class="flex items-center gap-2">
              <base-icon type="person-filled" size="14" color="#f5c369" />
              <text class="text-subtitle font-medium text-secondary-500">
                {{ userInfo.username || '物业人员' }}
              </text>
              <text class="text-body text-neutral-400">
                ·
              </text>
              <text class="text-body text-primary-300">
                {{ userInfo.role_name || '物业' }}
              </text>
            </view>
          </view>
          <view class="flex items-center gap-3">
            <view
              class="active-scale flex size-10 items-center justify-center rounded-full border border-neutral-600 bg-gradient-to-r from-neutral-800 to-neutral-700 transition-transform"
              @click="refreshAllData"
            >
              <base-icon
                type="refresh"
                size="20"
                color="#f5c369"
              />
            </view>
            <view
              class="active-scale flex size-10 items-center justify-center rounded-full bg-gradient-to-r from-secondary-500 to-secondary-600 shadow-lg transition-transform"
              @click="goToAI"
            >
              <base-icon
                type="chat-filled"
                size="20"
                color="#ffffff"
              />
            </view>
          </view>
        </view>

        <!-- 今日数据概览 -->
        <view class="mb-6 grid grid-cols-2 gap-3">
          <view class="rounded-2xl border border-neutral-700 bg-neutral-800/70 p-4 backdrop-blur-sm">
            <view class="mb-2 flex items-center gap-2">
              <base-icon
                type="fire"
                size="18"
                color="#ff3333"
              />
              <text class="text-subtitle font-semibold text-white">
                紧急预警
              </text>
            </view>
            <text class="block text-title font-bold text-white">
              {{ urgentAlertsCount }}
            </text>
            <text class="text-caption text-neutral-400">
              待处理
            </text>
          </view>

          <view class="rounded-2xl border border-neutral-700 bg-neutral-800/70 p-4 backdrop-blur-sm">
            <view class="mb-2 flex items-center gap-2">
              <base-icon
                type="cart"
                size="18"
                color="#f5c369"
              />
              <text class="text-subtitle font-semibold text-white">
                服务请求
              </text>
            </view>
            <text class="block text-title font-bold text-white">
              {{ pendingRequestsCount }}
            </text>
            <text class="text-caption text-neutral-400">
              待处理
            </text>
          </view>

          <view class="rounded-2xl border border-neutral-700 bg-neutral-800/70 p-4 backdrop-blur-sm">
            <view class="mb-2 flex items-center gap-2">
              <base-icon
                type="gear"
                size="18"
                color="#33bf71"
              />
              <text class="text-subtitle font-semibold text-white">
                设备正常
              </text>
            </view>
            <text class="block text-title font-bold text-white">
              {{ normalDevicesCount }}
            </text>
            <text class="text-caption text-neutral-400">
              运行中
            </text>
          </view>

          <view class="rounded-2xl border border-neutral-700 bg-neutral-800/70 p-4 backdrop-blur-sm">
            <view class="mb-2 flex items-center gap-2">
              <base-icon
                type="person"
                size="18"
                color="#339cff"
              />
              <text class="text-subtitle font-semibold text-white">
                在线居民
              </text>
            </view>
            <text class="block text-title font-bold text-white">
              {{ onlineResidents }}
            </text>
            <text class="text-caption text-neutral-400">
              今日活跃
            </text>
          </view>
        </view>
      </view>

      <!-- 主要内容区域 -->
      <scroll-view
        scroll-y
        class="h-[calc(100vh-320px)] px-4"
      >
        <!-- 安全预警管理 -->
        <view class="mb-6">
          <view class="mb-4 flex items-center justify-between">
            <view class="flex items-center gap-2">
              <base-icon
                type="fire-filled"
                size="20"
                color="#ff3333"
              />
              <text class="text-subtitle font-semibold text-white">
                安全预警
              </text>
              <uni-badge
                :text="alerts.length.toString()"
                type="error"
                size="normal"
              />
            </view>
            <view
              class="active-scale flex items-center gap-1 rounded-full border border-neutral-700 bg-neutral-800/50 px-3 py-1 transition-transform"
              @click="filterAlerts = !filterAlerts"
            >
              <base-icon
                :type="filterAlerts ? 'checkmarkempty' : 'tune'"
                size="14"
                color="#f5c369"
              />
              <text class="text-caption text-neutral-300">
                {{ filterAlerts ? '显示全部' : '仅紧急' }}
              </text>
            </view>
          </view>

          <view
            v-if="alertsLoading"
            class="flex justify-center py-8"
          >
            <view class="size-8 animate-spin rounded-full border-2 border-secondary-500/30 border-t-secondary-500" />
          </view>

          <view
            v-else-if="displayAlerts.length == 0"
            class="flex flex-col items-center justify-center rounded-2xl border border-dashed border-neutral-700 bg-neutral-800/30 p-8"
          >
            <base-icon
              type="checkmarkempty"
              size="32"
              color="#33bf71"
            />
            <text class="mt-3 text-body text-neutral-400">
              暂无安全预警
            </text>
            <text class="mt-1 text-caption text-neutral-500">
              社区安全状况良好
            </text>
          </view>

          <view
            v-else
            class="space-y-3"
          >
            <view 
              v-for="alert in displayAlerts" 
              :key="alert.security_alert_id"
              class="active-scale rounded-xl border border-neutral-700 bg-neutral-800/60 p-4 backdrop-blur-sm transition-transform"
              @click="goToAlertDetail(alert.security_alert_id)"
            >
              <view class="mb-3 flex items-start justify-between">
                <view class="flex-1">
                  <view class="mb-1 flex items-center gap-2">
                    <uni-tag
                      :text="alert.type_name"
                      :type="getAlertTypeColor(alert.alert_type_enum_alert_type_enum_id_1)"
                      size="small"
                      circle
                    />
                    <uni-tag
                      :text="alert.level_name"
                      :type="getAlertLevelColor(alert.alert_level_enum_alert_level_enum_id_1)"
                      size="small"
                    />
                  </view>
                  <text class="line-clamp-1 block text-body font-medium text-white">
                    {{ alert.description || '安全预警事件' }}
                  </text>
                </view>
                <uni-tag
                  :text="alert.status_name"
                  :type="getAlertStatusColor(alert.alert_status_enum_alert_status_enum_id_1)"
                  size="small"
                />
              </view>

              <view class="flex items-center justify-between border-t border-neutral-700 pt-3">
                <view class="flex items-center gap-3">
                  <view class="flex items-center gap-1">
                    <base-icon
                      type="person"
                      size="12"
                      color="#a3a3a3"
                    />
                    <text class="text-caption text-neutral-400">
                      {{ alert.phone_number || '居民上报' }}
                    </text>
                  </view>
                  <view class="flex items-center gap-1">
                    <base-icon
                      type="headphones"
                      size="12"
                      color="#a3a3a3"
                    />
                    <text class="text-caption text-neutral-400">
                      {{ formatTime(alert.create_time) }}
                    </text>
                  </view>
                </view>
                <view class="flex items-center gap-2">
                  <text class="text-caption font-medium text-secondary-500">
                    处理进度
                  </text>
                  <text class="text-caption font-semibold text-white">
                    {{ alert.process_progress || '待分配' }}
                  </text>
                </view>
              </view>
            </view>
          </view>
        </view>

        <!-- 物业服务请求 -->
        <view class="mb-6">
          <view class="mb-4 flex items-center justify-between">
            <view class="flex items-center gap-2">
              <base-icon
                type="cart-filled"
                size="20"
                color="#f5c369"
              />
              <text class="text-subtitle font-semibold text-white">
                服务请求
              </text>
              <uni-badge
                :text="requests.length.toString()"
                type="warning"
                size="normal"
              />
            </view>
            <view
              class="active-scale flex items-center gap-1 rounded-full bg-gradient-to-r from-secondary-500 to-secondary-600 px-3 py-1 transition-transform"
              @click="showAddRequestPopup = true"
            >
              <base-icon
                type="plus"
                size="14"
                color="#ffffff"
              />
              <text class="text-caption font-medium text-white">
                新增
              </text>
            </view>
          </view>

          <view
            v-if="requestsLoading"
            class="flex justify-center py-8"
          >
            <view class="size-8 animate-spin rounded-full border-2 border-secondary-500/30 border-t-secondary-500" />
          </view>

          <view
            v-else-if="requests.length == 0"
            class="flex flex-col items-center justify-center rounded-2xl border border-dashed border-neutral-700 bg-neutral-800/30 p-8"
          >
            <base-icon
              type="cart"
              size="32"
              color="#737373"
            />
            <text class="mt-3 text-body text-neutral-400">
              暂无服务请求
            </text>
            <text class="mt-1 text-caption text-neutral-500">
              居民尚未提交请求
            </text>
          </view>

          <view
            v-else
            class="space-y-3"
          >
            <view 
              v-for="request in requests" 
              :key="request.property_service_request_id"
              class="active-scale rounded-xl border border-neutral-700 bg-neutral-800/60 p-4 backdrop-blur-sm transition-transform"
              @click="goToRequestDetail(request.property_service_request_id)"
            >
              <view class="mb-3 flex items-start justify-between">
                <view class="flex-1">
                  <view class="mb-2 flex items-center gap-2">
                    <uni-tag
                      :text="request.type_name"
                      type="primary"
                      size="small"
                      circle
                    />
                    <text class="text-body font-medium text-white">
                      {{ request.description ? request.description.substring(0, 40) + (request.description.length > 40 ? '...' : '') : '服务请求' }}
                    </text>
                  </view>
                  <view class="flex items-center gap-4">
                    <view class="flex items-center gap-1">
                      <base-icon
                        type="person"
                        size="12"
                        color="#a3a3a3"
                      />
                      <text class="text-caption text-neutral-400">
                        {{ request.phone_number || '居民' }}
                      </text>
                    </view>
                    <view class="flex items-center gap-1">
                      <base-icon
                        type="headphones"
                        size="12"
                        color="#a3a3a3"
                      />
                      <text class="text-caption text-neutral-400">
                        {{ formatTime(request.create_time) }}
                      </text>
                    </view>
                  </view>
                </view>
                <uni-tag
                  :text="request.status_name"
                  :type="getRequestStatusColor(request.request_status_enum_request_status_enum_id_1)"
                  size="small"
                />
              </view>

              <view class="flex items-center justify-between border-t border-neutral-700 pt-3">
                <view class="flex items-center gap-2">
                  <base-icon
                    type="flag"
                    size="14"
                    color="#f5c369"
                  />
                  <text class="text-caption text-neutral-300">
                    处理进度：
                  </text>
                  <text class="text-caption font-semibold text-white">
                    {{ request.process_progress || '待处理' }}
                  </text>
                </view>
                <view class="flex items-center gap-1 text-caption text-primary-400">
                  <text>查看详情</text>
                  <base-icon
                    type="arrow-right"
                    size="12"
                    color="#339cff"
                  />
                </view>
              </view>
            </view>
          </view>
        </view>

        <!-- 设备状态监控 -->
        <view class="mb-6">
          <view class="mb-4 flex items-center justify-between">
            <view class="flex items-center gap-2">
              <base-icon
                type="gear-filled"
                size="20"
                color="#33bf71"
              />
              <text class="text-subtitle font-semibold text-white">
                设备状态
              </text>
              <uni-badge
                :text="devices.length.toString()"
                type="success"
                size="normal"
              />
            </view>
            <view
              class="active-scale flex items-center gap-1 rounded-full border border-neutral-700 bg-neutral-800/50 px-3 py-1 transition-transform"
              @click="deviceFilter = deviceFilter == 'all' ? 'normal' : deviceFilter == 'normal' ? 'abnormal' : 'all'"
            >
              <base-icon
                :type="deviceFilter == 'all' ? 'circle-filled' : deviceFilter == 'normal' ? 'checkmarkempty' : 'closeempty'"
                size="14"
                color="#f5c369"
              />
              <text class="text-caption text-neutral-300">
                {{ deviceFilter == 'all' ? '全部设备' : deviceFilter == 'normal' ? '仅正常' : '仅异常' }}
              </text>
            </view>
          </view>

          <view
            v-if="devicesLoading"
            class="flex justify-center py-8"
          >
            <view class="size-8 animate-spin rounded-full border-2 border-secondary-500/30 border-t-secondary-500" />
          </view>

          <view
            v-else-if="displayDevices.length == 0"
            class="flex flex-col items-center justify-center rounded-2xl border border-dashed border-neutral-700 bg-neutral-800/30 p-8"
          >
            <base-icon
              type="gear"
              size="32"
              color="#737373"
            />
            <text class="mt-3 text-body text-neutral-400">
              暂无设备数据
            </text>
            <text class="mt-1 text-caption text-neutral-500">
              设备监控系统连接中
            </text>
          </view>

          <view v-else>
            <scroll-view
              scroll-x
              class="w-full pb-2"
            >
              <view class="inline-flex gap-3 pb-2">
                <view 
                  v-for="device in displayDevices" 
                  :key="device.device_status_id"
                  class="active-scale w-40 shrink-0 rounded-xl border border-neutral-700 bg-neutral-800/60 p-4 backdrop-blur-sm transition-transform"
                >
                  <view class="mb-3 flex items-center justify-between">
                    <view class="flex items-center gap-2">
                      <base-icon
                        :type="getDeviceIcon(device.device_type_enum_device_type_enum_id_1)"
                        size="18"
                        :color="getDeviceStatusColor(device.device_status_enum_device_status_enum_id_1)"
                      />
                      <text class="text-body font-medium text-white">
                        {{ device.device_name }}
                      </text>
                    </view>
                    <view :class="`w-2 h-2 rounded-full ${getDeviceStatusDotColor(device.device_status_enum_device_status_enum_id_1)}`" />
                  </view>

                  <text class="mb-1 block text-caption text-neutral-400">
                    {{ device.type_name }}
                  </text>
                  <view class="mt-3 flex items-center justify-between border-t border-neutral-700 pt-3">
                    <uni-tag
                      :text="device.status_name"
                      :type="getDeviceStatusTagColor(device.device_status_enum_device_status_enum_id_1)"
                      size="small"
                    />
                    <text class="text-caption text-neutral-500">
                      {{ formatTime(device.last_update_time) }}
                    </text>
                  </view>
                </view>
              </view>
            </scroll-view>
          </view>
        </view>

        <!-- 快速操作入口 -->
        <view class="mb-20">
          <text class="mb-4 block text-subtitle font-semibold text-white">
            快速操作
          </text>
          <view class="grid grid-cols-3 gap-3">
            <view
              class="active-scale flex flex-col items-center justify-center rounded-xl bg-gradient-to-br from-secondary-600 to-secondary-700 p-4 transition-transform"
              @click="goToAI"
            >
              <base-icon
                type="chat-filled"
                size="24"
                color="#ffffff"
              />
              <text class="mt-2 text-caption font-medium text-white">
                AI助手
              </text>
            </view>
            <view
              class="active-scale flex flex-col items-center justify-center rounded-xl bg-gradient-to-br from-primary-600 to-primary-700 p-4 transition-transform"
              @click="showAlertStats = true"
            >
              <base-icon
                type="headphones"
                size="24"
                color="#ffffff"
              />
              <text class="mt-2 text-caption font-medium text-white">
                数据统计
              </text>
            </view>
            <view
              class="active-scale flex flex-col items-center justify-center rounded-xl bg-gradient-to-br from-neutral-700 to-neutral-800 p-4 transition-transform"
              @click="showNotificationSettings = true"
            >
              <base-icon
                type="notification-filled"
                size="24"
                color="#ffffff"
              />
              <text class="mt-2 text-caption font-medium text-white">
                消息设置
              </text>
            </view>
          </view>
        </view>
      </scroll-view>

      <!-- 新增请求弹窗 -->
      <uni-popup
        ref="addRequestPopupRef"
        type="center"
      >
        <view class="mx-auto w-80 rounded-2xl bg-neutral-800 p-6">
          <text class="mb-4 block text-title font-bold text-white">
            新增服务请求
          </text>
          
          <uni-forms
            label-position="top"
            label-width="100%"
          >
            <uni-forms-item
              label="请求类型"
              name="type"
            >
              <uni-data-select
                v-model="newRequest.type"
                :localdata="requestTypes"
                placeholder="请选择请求类型"
                clear
                placement="bottom"
                class="box-border"
              />
            </uni-forms-item>

            <uni-forms-item
              label="请求详情"
              name="description"
            >
              <uni-easyinput
                v-model="newRequest.description"
                type="textarea"
                placeholder="请输入请求详情..."
                maxlength="-1"
                clearable
                class="box-border"
              />
            </uni-forms-item>
          </uni-forms>

          <view class="mt-6 flex gap-3">
            <view
              class="active-scale flex flex-1 items-center justify-center rounded-xl bg-neutral-700 py-3 transition-transform"
              @click="closeAddRequestPopup"
            >
              <text class="text-body font-medium text-neutral-300">
                取消
              </text>
            </view>
            <view
              class="active-scale flex flex-1 items-center justify-center rounded-xl bg-gradient-to-r from-secondary-500 to-secondary-600 py-3 transition-transform"
              @click="submitNewRequest"
            >
              <text class="text-body font-medium text-white">
                提交
              </text>
            </view>
          </view>
        </view>
      </uni-popup>

      <!-- 数据统计弹窗 -->
      <uni-popup
        ref="alertStatsPopupRef"
        type="center"
      >
        <view class="mx-auto w-80 rounded-2xl bg-neutral-800 p-6">
          <text class="mb-4 block text-title font-bold text-white">
            预警数据统计
          </text>
          
          <view class="space-y-4">
            <view
              v-for="stat in alertStats"
              :key="stat.type"
              class="flex items-center justify-between"
            >
              <view class="flex items-center gap-2">
                <view :class="`w-3 h-3 rounded-full ${stat.color}`" />
                <text class="text-body text-neutral-300">
                  {{ stat.type }}
                </text>
              </view>
              <text class="text-body font-semibold text-white">
                {{ stat.count }} 件
              </text>
            </view>
          </view>

          <view class="mt-6 border-t border-neutral-700 pt-4">
            <view class="mb-2 flex items-center justify-between">
              <text class="text-caption text-neutral-400">
                处理效率
              </text>
              <text class="text-body font-semibold text-secondary-500">
                {{ processEfficiency }}%
              </text>
            </view>
            <view class="h-2 w-full rounded-full bg-neutral-700">
              <view
                :style="`width: ${processEfficiency}%`"
                class="h-2 rounded-full bg-gradient-to-r from-secondary-500 to-secondary-600 transition-all duration-500"
              />
            </view>
          </view>

          <view
            class="active-scale mt-6 flex items-center justify-center rounded-xl bg-neutral-700 py-3 transition-transform"
            @click="closeAlertStatsPopup"
          >
            <text class="text-body font-medium text-neutral-300">
              关闭
            </text>
          </view>
        </view>
      </uni-popup>

      <!-- 全局加载状态 -->
      <view
        v-if="isLoading"
        class="fixed inset-0 z-50 flex items-center justify-center bg-neutral-900/90 backdrop-blur-sm"
      >
        <view class="flex flex-col items-center">
          <view class="relative mb-4 size-16">
            <view class="absolute inset-0 animate-ping rounded-full border-2 border-secondary-500/30" />
            <view class="absolute inset-2 animate-spin rounded-full border-2 border-secondary-500" />
            <view class="absolute inset-4 rounded-full bg-gradient-to-br from-secondary-500 to-secondary-600" />
          </view>
          <text class="text-sm font-light tracking-wider text-neutral-300">
            加载工作台数据...
          </text>
        </view>
      </view>
    </view>
  </base-layout>
</template>

<script setup>
const { proxy } = getCurrentInstance();

// 响应式数据
const isLoading = ref(false);
const userInfo = ref({
  username: '',
  role_name: ''
});
const alerts = ref([]);
const requests = ref([]);
const devices = ref([]);
const filterAlerts = ref(false);
const deviceFilter = ref('all');
const showAddRequestPopup = ref(false);
const showAlertStats = ref(false);
const showNotificationSettings = ref(false);

// 统计数据
const urgentAlertsCount = ref(0);
const pendingRequestsCount = ref(0);
const normalDevicesCount = ref(0);
const onlineResidents = ref(0);

// 加载状态
const alertsLoading = ref(false);
const requestsLoading = ref(false);
const devicesLoading = ref(false);

// 新增请求数据
const newRequest = ref({
  type: '',
  description: '',
});

// 请求类型选项
const requestTypes = ref([
  { value: 1, text: '物业报修' },
  { value: 2, text: '访客预约' },
  { value: 3, text: '活动报名' },
]);

// 预警统计数据
const alertStats = ref([]);
const processEfficiency = ref(0);

// 弹窗引用
const addRequestPopupRef = ref(null);
const alertStatsPopupRef = ref(null);

// 计算属性
const displayAlerts = computed(() => {
  if (!filterAlerts.value) return alerts.value;
  return alerts.value.filter(alert => alert.alert_level_enum_alert_level_enum_id_1 == 3); // 仅显示高等级预警
});

const displayDevices = computed(() => {
  if (deviceFilter.value == 'all') return devices.value;
  if (deviceFilter.value == 'normal') return devices.value.filter(device => device.device_status_enum_device_status_enum_id_1 == 1);
  return devices.value.filter(device => device.device_status_enum_device_status_enum_id_1 !== 1);
});

// 格式化时间
function formatTime(timeStr) {
  if (!timeStr) return '刚刚';
  const date = new Date(timeStr);
  const now = new Date();
  const diff = now - date;
  
  if (diff < 60000) return '刚刚';
  if (diff < 3600000) return `${Math.floor(diff / 60000)}分钟前`;
  if (diff < 86400000) return `${Math.floor(diff / 3600000)}小时前`;
  
  const month = ('0' + (date.getMonth() + 1)).slice(-2);
  const day = ('0' + date.getDate()).slice(-2);
  return `${month}-${day}`;
}

// 获取预警类型颜色
function getAlertTypeColor(typeId) {
  const colors = { 1: 'error', 2: 'warning' };
  return colors[typeId] || 'default';
}

// 获取预警等级颜色
function getAlertLevelColor(levelId) {
  const colors = { 1: 'success', 2: 'warning', 3: 'error' };
  return colors[levelId] || 'default';
}

// 获取预警状态颜色
function getAlertStatusColor(statusId) {
  const colors = { 1: 'warning', 2: 'primary', 3: 'success' };
  return colors[statusId] || 'default';
}

// 获取请求状态颜色
function getRequestStatusColor(statusId) {
  const colors = { 1: 'warning', 2: 'primary', 3: 'success' };
  return colors[statusId] || 'default';
}

// 获取设备图标
function getDeviceIcon(typeId) {
  const icons = { 1: 'videocam', 2: 'locked', 3: 'fire' };
  return icons[typeId] || 'gear';
}

// 获取设备状态颜色
function getDeviceStatusColor(statusId) {
  const colors = { 1: '#33bf71', 2: '#ff3333', 3: '#737373' };
  return colors[statusId] || '#737373';
}

// 获取设备状态点颜色
function getDeviceStatusDotColor(statusId) {
  const colors = { 1: 'bg-success-500', 2: 'bg-danger-500', 3: 'bg-neutral-500' };
  return colors[statusId] || 'bg-neutral-500';
}

// 获取设备状态标签颜色
function getDeviceStatusTagColor(statusId) {
  const colors = { 1: 'success', 2: 'error', 3: 'default' };
  return colors[statusId] || 'default';
}

// 加载所有数据
async function loadAllData() {
  try {
    isLoading.value = true;
    
    // 获取当前用户信息
    const userRes = await proxy.$app.auth.getUser();
    if (!userRes.success) {
      await proxy.$app.ui.toast().level('error').message('请先登录');
      await proxy.$app.router.navigate.to().url('/pages/login/index').type('page');
      return;
    }
    
    // 保存用户信息
    userInfo.value = {
      username: userRes.data.username || '物业人员',
      role_name: userRes.data.role_name || '物业'
    };

    // 并行加载数据
    await Promise.all([
      loadAlerts(),
      loadRequests(),
      loadDevices(),
    ]);

    // 计算统计数据
    calculateStats();
    
  } catch (error) {
    console.error('加载数据失败:', error);
    await proxy.$app.ui.toast().level('error').message('数据加载失败');
  } finally {
    isLoading.value = false;
  }
}

// 加载安全预警
async function loadAlerts() {
  try {
    alertsLoading.value = true;
    // 查询待处理(1)和处理中(2)的预警
    const result = await proxy.$app.db.from('security_alert')
      .page().page(1, 20)
      .in('alert_status_enum_alert_status_enum_id_1', [1, 2])
      .order('create_time', 'desc');
    
    if (result.code == 0 && result.data) {
      alerts.value = result.data.records || [];
    }
  } catch (error) {
    console.error('加载预警失败:', error);
  } finally {
    alertsLoading.value = false;
  }
}

// 加载服务请求
async function loadRequests() {
  try {
    requestsLoading.value = true;
    // 查询待处理(1)和处理中(2)的请求
    const result = await proxy.$app.db.from('property_service_request')
      .page().page(1, 20)
      .in('request_status_enum_request_status_enum_id_1', [1, 2])
      .order('create_time', 'desc');
    
    if (result.code == 0 && result.data) {
      requests.value = result.data.records || [];
    }
  } catch (error) {
    console.error('加载请求失败:', error);
  } finally {
    requestsLoading.value = false;
  }
}

// 加载设备状态
async function loadDevices() {
  try {
    devicesLoading.value = true;
    const result = await proxy.$app.db.from('device_status')
      .page().page(1, 20).order('last_update_time', 'desc');
    
    if (result.code == 0 && result.data) {
      devices.value = result.data.records || [];
    }
  } catch (error) {
    console.error('加载设备失败:', error);
  } finally {
    devicesLoading.value = false;
  }
}

// 计算统计数据
function calculateStats() {
  // 紧急预警数量（高等级）
  urgentAlertsCount.value = alerts.value.filter(alert => alert.alert_level_enum_alert_level_enum_id_1 == 3).length;
  
  // 待处理请求数量
  pendingRequestsCount.value = requests.value.filter(req => req.request_status_enum_request_status_enum_id_1 == 1).length;
  
  // 正常设备数量
  normalDevicesCount.value = devices.value.filter(device => device.device_status_enum_device_status_enum_id_1 == 1).length;
  
  // 模拟在线居民数量
  onlineResidents.value = Math.floor(Math.random() * 50) + 100;
  
  // 预警统计数据
  const typeStats = {};
  alerts.value.forEach(alert => {
    const type = alert.type_name || '未知';
    typeStats[type] = (typeStats[type] || 0) + 1;
  });
  
  alertStats.value = Object.entries(typeStats).map(([type, count], index) => ({
    type,
    count,
    color: index == 0 ? 'bg-error-500' : index == 1 ? 'bg-warning-500' : 'bg-primary-500',
  }));
  
  // 处理效率（已处理/总数量）
  const processedAlerts = alerts.value.filter(alert => alert.alert_status_enum_alert_status_enum_id_1 == 3).length;
  const totalAlerts = alerts.value.length;
  processEfficiency.value = totalAlerts > 0 ? Math.round((processedAlerts / totalAlerts) * 100) : 0;
}

// 刷新所有数据
function refreshAllData() {
  proxy.$app.ui.toast().level('none').message('刷新数据中...');
  loadAllData();
}

// 跳转到预警详情
function goToAlertDetail(alertId) {
  proxy.$app.router.navigate.to().url(`/pages/security_alert_detail/index?security_alert_id=${alertId}`).type('page');
}

// 跳转到请求详情
function goToRequestDetail(requestId) {
  proxy.$app.router.navigate.to().url(`/pages/property_service_detail/index?property_service_request_id=${requestId}`).type('page');
}

// 跳转到AI助手
function goToAI() {
  proxy.$app.router.navigate.to().url('/pages/ai_assistant/index').type('page');
}

// 打开新增请求弹窗
async function openAddRequestPopup() {
  await nextTick();
  if (addRequestPopupRef.value) {
    addRequestPopupRef.value.open();
  }
}

// 关闭新增请求弹窗
function closeAddRequestPopup() {
  if (addRequestPopupRef.value) {
    addRequestPopupRef.value.close();
  }
  newRequest.value = { type: '', description: '' };
}

// 提交新请求
async function submitNewRequest() {
  if (!newRequest.value.type) {
    await proxy.$app.ui.toast().level('error').message('请选择请求类型');
    return;
  }
  
  if (!newRequest.value.description) {
    await proxy.$app.ui.toast().level('error').message('请输入请求详情');
    return;
  }

  try {
    // 获取当前用户
    const userRes = await proxy.$app.auth.getUser();
    if (!userRes.success) {
      await proxy.$app.ui.toast().level('error').message('用户信息获取失败');
      return;
    }

    // 创建新请求
    const result = await proxy.$app.db.from('property_service_request').insert().values({
      request_type_enum_request_type_enum_id_1: newRequest.value.type,
      request_status_enum_request_status_enum_id_1: 1, // 待处理
      user_info_user_info_id_1: userRes.data.user_info_id,
      description: newRequest.value.description,
      create_time: new Date().toISOString().replace('T', ' ').substring(0, 19),
      process_progress: '已提交，等待处理',
    });

    if (result.success) {
      await proxy.$app.ui.toast().level('success').message('请求提交成功');
      closeAddRequestPopup();
      loadRequests(); // 重新加载请求列表
    } else {
      await proxy.$app.ui.toast().level('error').message('提交失败：' + result.message);
    }
  } catch (error) {
    console.error('提交请求失败:', error);
    await proxy.$app.ui.toast().level('error').message('提交失败');
  }
}

// 打开预警统计弹窗
async function openAlertStatsPopup() {
  calculateStats(); // 重新计算统计数据
  await nextTick();
  if (alertStatsPopupRef.value) {
    alertStatsPopupRef.value.open();
  }
}

// 关闭预警统计弹窗
function closeAlertStatsPopup() {
  if (alertStatsPopupRef.value) {
    alertStatsPopupRef.value.close();
  }
}

// 监听弹窗显示状态变化
watch(showAddRequestPopup, (val) => {
  if (val) {
    openAddRequestPopup();
  }
});

watch(showAlertStats, (val) => {
  if (val) {
    openAlertStatsPopup();
  }
});

// 生命周期
onMounted(() => {
  loadAllData();
});

// 防抖刷新
const debouncedRefresh = debounce(loadAllData, 1000);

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
</script>

<style>
/* 自定义动画 */
@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

@keyframes ping {
  0% {
    transform: scale(1);
    opacity: 1;
  }
  100% {
    transform: scale(2);
    opacity: 0;
  }
}

.animate-spin {
  animation: spin 1s linear infinite;
}

.animate-ping {
  animation: ping 1.5s ease-in-out infinite;
}

.transition-transform {
  transition: transform 0.2s ease;
}

.active-scale:active {
  transform: scale(0.95);
}

/* 样式穿透 */
::v-deep .uni-easyinput__content {
  background-color: rgba(38, 38, 38, 0.8) !important;
  border: 1px solid rgba(115, 115, 115, 0.5) !important;
  border-radius: 12px !important;
  color: #f5f5f5 !important;
}

::v-deep .uni-easyinput__content-input {
  background-color: transparent !important;
  color: #f5f5f5 !important;
  border-radius: 12px !important;
}

::v-deep .uni-easyinput__placeholder {
  color: #737373 !important;
}

::v-deep .uni-easyinput__content.input-focus {
  border-color: #f5c369 !important;
  box-shadow: 0 0 0 2px rgba(245, 195, 105, 0.2) !important;
  background: rgba(26, 26, 26, 0.9) !important;
}

::v-deep .uni-forms-item__label {
  color: #f5c369 !important;
  letter-spacing: 0.5px;
  font-weight: 600;
}

::v-deep .uni-data-select {
  background-color: rgba(38, 38, 38, 0.8) !important;
  border: 1px solid rgba(115, 115, 115, 0.5) !important;
  border-radius: 12px !important;
  color: #f5f5f5 !important;
}

::v-deep .uni-data-select__input {
  color: #f5f5f5 !important;
}

::v-deep .uni-data-select__placeholder {
  color: #737373 !important;
}

/* 滚动条样式 */
scroll-view ::-webkit-scrollbar {
  display: none;
}

/* 文本截断 */
.line-clamp-1 {
  overflow: hidden;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 1;
}

.line-clamp-2 {
  overflow: hidden;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}
</style>