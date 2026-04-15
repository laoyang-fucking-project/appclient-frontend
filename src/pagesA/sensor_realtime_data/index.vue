<template>
  <base-layout>
    <view class="box-border min-h-screen bg-gradient-to-b from-tech-blue-50 via-tech-blue-100 to-tech-blue-50 pb-16">
      <!-- 顶部渐变头部 -->
      <view class="relative overflow-hidden bg-gradient-to-br from-tech-blue-800 via-tech-blue-700 to-tech-blue-900 px-4 pb-8 pt-10">
        <!-- 装饰元素 -->
        <view class="absolute right-4 top-4 size-32 rounded-full bg-tech-cyan-400 opacity-10" />
        <view class="absolute bottom-0 left-8 size-20 rounded-full bg-tech-cyan-400 opacity-15" />
        
        <!-- 返回按钮 + 标题 -->
        <view class="mb-6 flex items-center">
          <view
            class="mr-3 flex size-9 items-center justify-center rounded-xl bg-white bg-opacity-20"
            @click="goBack"
          >
            <base-icon
              type="left"
              size="20"
              color="#ffffff"
            />
          </view>
          <view class="flex-1">
            <text class="block text-subtitle font-semibold text-white">
              传感器实时数据
            </text>
            <text class="text-caption text-tech-cyan-300">
              Smart Sensor Monitor
            </text>
          </view>
          <view
            class="flex size-9 items-center justify-center rounded-xl bg-white bg-opacity-20"
            @click="refreshAll"
          >
            <base-icon
              type="refresh"
              size="18"
              color="#ffffff"
            />
          </view>
        </view>

        <!-- 设备信息卡片 -->
        <view
          v-if="deviceInfo"
          class="rounded-2xl border border-white border-opacity-20 bg-white bg-opacity-10 p-4"
        >
          <view class="mb-3 flex items-center justify-between">
            <view class="flex items-center gap-2">
              <view
                class="flex size-10 items-center justify-center rounded-xl"
                :class="deviceIconBg"
              >
                <base-icon
                  :type="deviceIcon"
                  size="22"
                  color="#ffffff"
                />
              </view>
              <view>
                <text class="block text-subtitle font-semibold text-white">
                  {{ deviceInfo.device_name }}
                </text>
                <text class="text-caption text-tech-cyan-300">
                  {{ deviceInfo.type_name || '传感器' }}
                </text>
              </view>
            </view>
            <uni-tag
              :text="deviceInfo.status_name || '未知'"
              :type="statusTagType"
              circle
              size="normal"
            />
          </view>
          <view class="flex items-center gap-4">
            <view class="flex items-center gap-1">
              <base-icon
                type="location-filled"
                size="14"
                color="#a5b3c0"
              />
              <text class="text-caption text-tech-cyan-300">
                {{ deviceInfo.room_name || '--' }}
              </text>
            </view>
            <view class="flex items-center gap-1">
              <base-icon
                type="calendar"
                size="14"
                color="#a5b3c0"
              />
              <text class="text-caption text-tech-cyan-300">
                {{ formatTime(deviceInfo.last_update_time) }}
              </text>
            </view>
          </view>
        </view>

        <!-- 设备信息骨架屏 -->
        <view
          v-else
          class="rounded-2xl border border-white border-opacity-20 bg-white bg-opacity-10 p-4"
        >
          <view class="flex items-center gap-3">
            <view class="size-10 rounded-xl bg-white bg-opacity-10" />
            <view>
              <view class="mb-2 h-4 w-24 rounded bg-white bg-opacity-10" />
              <view class="h-3 w-16 rounded bg-white bg-opacity-10" />
            </view>
          </view>
        </view>
      </view>

      <!-- 实时数据区 -->
      <view class="relative z-10 -mt-4 px-4">
        <view class="mb-4 rounded-2xl bg-white p-5 shadow-lg">
          <view class="mb-4 flex items-center justify-between">
            <text class="text-subtitle font-semibold text-tech-blue-700">
              实时数据
            </text>
            <view class="flex items-center gap-1">
              <view class="animate-blink size-2 rounded-full bg-success-500" />
              <text class="text-caption font-medium text-success-600">
                实时
              </text>
            </view>
          </view>
          <view class="flex items-center justify-center py-4">
            <view class="text-center">
              <text class="realtime-value block font-extrabold text-tech-blue-900">
                {{ currentDisplayValue }}
              </text>
              <text class="mt-1 block text-body text-tech-blue-500">
                {{ sensorUnit }}
              </text>
            </view>
          </view>
          <!-- 数据指标条 -->
          <view class="mt-2 flex items-center justify-around border-t border-tech-blue-100 pt-3">
            <view class="text-center">
              <text class="block text-body font-bold text-tech-blue-700">
                {{ minValue }}
              </text>
              <text class="text-caption text-tech-blue-500">
                最低值
              </text>
            </view>
            <view class="h-8 w-px bg-tech-blue-100" />
            <view class="text-center">
              <text class="block text-body font-bold text-tech-blue-700">
                {{ avgValue }}
              </text>
              <text class="text-caption text-tech-blue-500">
                平均值
              </text>
            </view>
            <view class="h-8 w-px bg-tech-blue-100" />
            <view class="text-center">
              <text class="block text-body font-bold text-tech-blue-700">
                {{ maxValue }}
              </text>
              <text class="text-caption text-tech-blue-500">
                最高值
              </text>
            </view>
          </view>
        </view>
      </view>

      <!-- 历史趋势图表 -->
      <view class="mb-4 px-4">
        <view class="rounded-2xl bg-white p-4 shadow-lg">
          <view class="mb-4 flex items-center justify-between">
            <text class="text-subtitle font-semibold text-tech-blue-700">
              历史趋势
            </text>
          </view>
          <!-- 时间筛选 -->
          <scroll-view
            scroll-x
            class="mb-4 w-full"
          >
            <view class="inline-flex gap-3 pb-2">
              <view 
                v-for="(tab, idx) in timeTabs" 
                :key="idx"
                class="shrink-0 rounded-full px-5 py-2 transition-all"
                :class="activeTimeTab == tab.value ? 'bg-gradient-to-r from-tech-blue-500 to-tech-blue-600 shadow-lg' : 'bg-tech-blue-100'"
                @click="switchTimeTab(tab.value)"
              >
                <text
                  class="text-caption font-medium"
                  :class="activeTimeTab == tab.value ? 'text-white' : 'text-tech-blue-600'"
                >
                  {{ tab.label }}
                </text>
              </view>
            </view>
          </scroll-view>
          <!-- 折线图 -->
          <view class="chart-box">
            <qiun-data-charts 
              v-if="trendChartData"
              type="line" 
              :chart-data="trendChartData" 
              :opts="trendChartOpts"
            />
            <view
              v-else
              class="flex h-full items-center justify-center"
            >
              <text class="text-body text-tech-blue-500">
                暂无趋势数据
              </text>
            </view>
          </view>
        </view>
      </view>

      <!-- 告警记录 -->
      <view class="mb-4 px-4">
        <view class="rounded-2xl bg-white p-4 shadow-lg">
          <view class="mb-4 flex items-center justify-between">
            <view class="flex items-center gap-2">
              <base-icon
                type="fire-filled"
                size="20"
                color="#ff3333"
              />
              <text class="text-subtitle font-semibold text-tech-blue-700">
                告警记录
              </text>
            </view>
            <uni-tag
              v-if="alertTotal > 0"
              :text="alertTotal + '条'"
              type="error"
              circle
              size="normal"
            />
          </view>

          <!-- 告警列表 -->
          <view v-if="alertList.length > 0">
            <view 
              v-for="(alert, aIdx) in alertList" 
              :key="aIdx"
              class="mb-3 flex items-start gap-3 rounded-xl border p-3"
              :class="alert.is_resolved == 1 ? 'bg-tech-blue-50 border-tech-blue-100' : 'bg-danger-50 border-danger-100'"
            >
              <view
                class="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg"
                :class="alertLevelBg(alert.alert_level)"
              >
                <base-icon
                  type="info-filled"
                  size="18"
                  color="#ffffff"
                />
              </view>
              <view class="min-w-0 flex-1">
                <view class="mb-1 flex items-center justify-between">
                  <text class="truncate text-body font-semibold text-tech-blue-700">
                    {{ alert.alert_type || '未知类型' }}
                  </text>
                  <uni-tag
                    :text="alert.is_resolved == 1 ? '已处理' : '未处理'"
                    :type="alert.is_resolved == 1 ? 'success' : 'error'"
                    size="normal"
                    circle
                  />
                </view>
                <text class="mb-1 block text-caption text-tech-blue-500">
                  等级：{{ alert.alert_level || '--' }}
                </text>
                <text class="mb-1 block text-caption text-tech-blue-600">
                  {{ alert.alert_message || '无详细信息' }}
                </text>
                <view class="flex items-center gap-1">
                  <base-icon
                    type="calendar"
                    size="12"
                    color="#a5b3c0"
                  />
                  <text class="text-caption text-tech-blue-500">
                    {{ formatTime(alert.create_time) }}
                  </text>
                </view>
              </view>
            </view>
          </view>

          <!-- 空状态 -->
          <view
            v-else
            class="flex flex-col items-center justify-center py-8"
          >
            <base-icon
              type="checkmarkempty"
              size="48"
              color="#69c369"
            />
            <text class="mt-3 text-body text-tech-blue-500">
              暂无告警记录
            </text>
            <text class="mt-1 text-caption text-tech-blue-400">
              设备运行正常 🎉
            </text>
          </view>

          <!-- 加载更多 -->
          <view
            v-if="alertList.length > 0 && alertList.length < alertTotal"
            class="flex items-center justify-center pt-2"
          >
            <view
              class="rounded-full bg-tech-blue-100 px-6 py-2"
              @click="loadMoreAlerts"
            >
              <text class="text-caption font-medium text-tech-blue-600">
                加载更多
              </text>
            </view>
          </view>
        </view>
      </view>

      <!-- 底部安全区 -->
      <view class="h-4" />
    </view>
  </base-layout>
</template>

<script setup>
const { proxy } = getCurrentInstance();

// 页面参数
const smartDeviceId = ref(null);

// 设备信息
const deviceInfo = ref(null);

// 实时数据
const currentDisplayValue = ref('--');
const sensorUnit = ref('');
const minValue = ref('--');
const avgValue = ref('--');
const maxValue = ref('--');

// 历史趋势
const timeTabs = ref([
  { label: '近1小时', value: '1h' },
  { label: '近24小时', value: '24h' },
  { label: '近7天', value: '7d' },
]);
const activeTimeTab = ref('24h');
const trendChartData = ref(null);

const trendChartOpts = ref({
  color: ["#1890FF"],
  padding: [15, 15, 0, 15],
  enableScroll: false,
  legend: {
    show: false,
  },
  xAxis: {
    disableGrid: true,
    fontColor: "#a5b3c0",
    fontSize: 10,
    rotateLabel: true,
    rotateAngle: -45,
  },
  yAxis: {
    gridType: "dash",
    dashLength: 2,
    gridColor: "rgba(165,179,192,0.2)",
    fontColor: "#a5b3c0",
    fontSize: 10,
  },
  extra: {
    line: {
      type: "curve",
      width: 2,
    },
  },
});

// 告警记录
const alertList = ref([]);
const alertTotal = ref(0);
const alertPage = ref(1);
const alertPageSize = ref(10);

// loading
const isLoading = ref(false);

// 防抖
let refreshTimer = null;

function formatDate(date, format) {
  if (!format) { format = "YYYY-MM-DD HH:mm:ss"; }
  const pad = n => String(n).padStart(2, "0");
  const map = {
    YYYY: date.getFullYear(),
    MM: pad(date.getMonth() + 1),
    DD: pad(date.getDate()),
    HH: pad(date.getHours()),
    mm: pad(date.getMinutes()),
    ss: pad(date.getSeconds()),
  };
  return format.replace(/YYYY|MM|DD|HH|mm|ss/g, match => map[match]);
}

function formatTime(timeStr) {
  if (!timeStr) { return '--'; }
  return timeStr.substring(0, 16);
}

// 设备图标
const deviceIcon = computed(() => {
  if (!deviceInfo.value) { return 'gear'; }
  const typeName = deviceInfo.value.type_name || '';
  if (typeName.indexOf('温度') >= 0) { return 'fire'; }
  if (typeName.indexOf('湿度') >= 0) { return 'cloud-download'; }
  if (typeName.indexOf('烟雾') >= 0) { return 'sound'; }
  return 'gear-filled';
});

const deviceIconBg = computed(() => {
  if (!deviceInfo.value) { return 'bg-primary-500'; }
  const typeName = deviceInfo.value.type_name || '';
  if (typeName.indexOf('温度') >= 0) { return 'bg-warning-500'; }
  if (typeName.indexOf('湿度') >= 0) { return 'bg-primary-500'; }
  if (typeName.indexOf('烟雾') >= 0) { return 'bg-danger-500'; }
  return 'bg-primary-600';
});

const statusTagType = computed(() => {
  if (!deviceInfo.value) { return 'default'; }
  const statusName = deviceInfo.value.status_name || '';
  if (statusName == '在线') { return 'success'; }
  if (statusName == '离线') { return 'warning'; }
  if (statusName == '故障') { return 'error'; }
  return 'default';
});

function alertLevelBg(level) {
  if (level == '高' || level == 'high') { return 'bg-danger-500'; }
  if (level == '中' || level == 'medium') { return 'bg-warning-500'; }
  return 'bg-tech-blue-500';
}

// 获取传感器单位
function getSensorUnit(typeName) {
  if (!typeName) { return ''; }
  if (typeName.indexOf('温度') >= 0) { return '℃'; }
  if (typeName.indexOf('湿度') >= 0) { return '%'; }
  if (typeName.indexOf('烟雾') >= 0) { return 'ppm'; }
  return '';
}

// 加载设备信息
async function loadDeviceInfo() {
  if (!smartDeviceId.value) { return; }
  const result = await proxy.$app.db.from('smart_home_device').get().eq('smart_device_id', smartDeviceId.value);
  if (result.success && result.data) {
    deviceInfo.value = result.data;
    sensorUnit.value = getSensorUnit(result.data.type_name);
    if (result.data.current_value !== null && result.data.current_value !== undefined) {
      currentDisplayValue.value = String(result.data.current_value);
    } else {
      currentDisplayValue.value = '--';
    }
  }
}

// 加载历史趋势数据
async function loadTrendData() {
  if (!smartDeviceId.value) { return; }

  const now = new Date();
  let startTime = '';

  if (activeTimeTab.value == '1h') {
    const start = new Date(now.getTime() - 60 * 60 * 1000);
    startTime = formatDate(start);
  } else if (activeTimeTab.value == '24h') {
    const start = new Date(now.getTime() - 24 * 60 * 60 * 1000);
    startTime = formatDate(start);
  } else if (activeTimeTab.value == '7d') {
    const start = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    startTime = formatDate(start);
  }

  const endTime = formatDate(now);

  const result = await proxy.$app.db.from('sensor_data_record')
    .page().page(1, 200)
    .eq('smart_home_device_smart_device_id_1', smartDeviceId.value)
    .gte('record_time', startTime)
    .lte('record_time', endTime)
    .order('record_time', 'asc');

  if (result.code == 0 && result.data && result.data.records) {
    const records = result.data.records;
    if (records.length == 0) {
      trendChartData.value = null;
      minValue.value = '--';
      avgValue.value = '--';
      maxValue.value = '--';
      return;
    }

    const categories = [];
    const dataValues = [];

    records.forEach(function(r) {
      if (r.record_time) {
        let label = '';
        if (activeTimeTab.value == '1h') {
          label = r.record_time.substring(11, 16);
        } else if (activeTimeTab.value == '24h') {
          label = r.record_time.substring(11, 16);
        } else {
          label = r.record_time.substring(5, 10);
        }
        categories.push(label);
      } else {
        categories.push('');
      }
      dataValues.push(r.sensor_value !== null && r.sensor_value !== undefined ? Number(r.sensor_value) : 0);
    });

    // 计算统计值
    const validValues = dataValues.filter(function(v) { return !isNaN(v); });
    if (validValues.length > 0) {
      const min = Math.min.apply(null, validValues);
      const max = Math.max.apply(null, validValues);
      const sum = validValues.reduce(function(a, b) { return a + b; }, 0);
      const avg = sum / validValues.length;
      minValue.value = min.toFixed(1);
      avgValue.value = avg.toFixed(1);
      maxValue.value = max.toFixed(1);
    } else {
      minValue.value = '--';
      avgValue.value = '--';
      maxValue.value = '--';
    }

    trendChartData.value = JSON.parse(JSON.stringify({
      categories: categories,
      series: [{
        name: deviceInfo.value ? (deviceInfo.value.type_name || '数值') : '数值',
        data: dataValues,
      }],
    }));
  } else {
    trendChartData.value = null;
    minValue.value = '--';
    avgValue.value = '--';
    maxValue.value = '--';
  }
}

// 切换时间筛选
async function switchTimeTab(val) {
  if (activeTimeTab.value == val) { return; }
  activeTimeTab.value = val;
  proxy.$app.ui.loading.showLoading('加载中');
  await loadTrendData();
  proxy.$app.ui.loading.hideLoading();
}

// 加载告警记录
async function loadAlertRecords(isLoadMore) {
  if (!smartDeviceId.value) { return; }

  if (!isLoadMore) {
    alertPage.value = 1;
    alertList.value = [];
  }

  const result = await proxy.$app.db.from('device_alert_record')
    .page().page(alertPage.value, alertPageSize.value)
    .eq('smart_home_device_smart_device_id_1', smartDeviceId.value)
    .order('create_time', 'desc');

  if (result.code == 0 && result.data) {
    alertTotal.value = result.data.total || 0;
    if (result.data.records && result.data.records.length > 0) {
      if (isLoadMore) {
        alertList.value = alertList.value.concat(result.data.records);
      } else {
        alertList.value = result.data.records;
      }
    }
  }
}

// 加载更多告警
async function loadMoreAlerts() {
  alertPage.value = alertPage.value + 1;
  proxy.$app.ui.loading.showLoading('加载中');
  await loadAlertRecords(true);
  proxy.$app.ui.loading.hideLoading();
}

// 返回
async function goBack() {
  await proxy.$app.router.navigate.back();
}

// 刷新全部数据（防抖）
function refreshAll() {
  if (refreshTimer) { clearTimeout(refreshTimer); }
  refreshTimer = setTimeout(async function() {
    proxy.$app.ui.loading.showLoading('刷新中');
    await loadDeviceInfo();
    await loadTrendData();
    await loadAlertRecords(false);
    proxy.$app.ui.loading.hideLoading();
    await proxy.$app.ui.toast().level('success').message('数据已刷新');
  }, 300);
}

// 初始化加载
async function initPage() {
  isLoading.value = true;
  proxy.$app.ui.loading.showLoading('加载中');

  // 校验登录
  const userRes = await proxy.$app.auth.getUser();
  if (!userRes.success) {
    proxy.$app.ui.loading.hideLoading();
    await proxy.$app.ui.toast().level('error').message('请先登录');
    isLoading.value = false;
    return;
  }

  await loadDeviceInfo();
  await loadTrendData();
  await loadAlertRecords(false);

  proxy.$app.ui.loading.hideLoading();
  isLoading.value = false;
}

onLoad((options) => {
  if (options && options.smart_device_id) {
    smartDeviceId.value = Number(options.smart_device_id);
  }
  initPage();
});
</script>

<style>
.realtime-value {
  font-size: 3rem;
  line-height: 3.6rem;
}

.chart-box {
  width: 100%;
  height: 250px;
}

@keyframes blink-anim {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.3;
  }
}

.animate-blink {
  animation: blink-anim 1.5s ease-in-out infinite;
}
</style>