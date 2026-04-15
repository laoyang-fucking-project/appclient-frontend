<template>
  <base-layout>
    <view class="box-border min-h-screen bg-gradient-to-b from-tech-blue-50 via-tech-blue-100 to-tech-blue-50 pb-16">
      <!-- 顶部渐变头部 -->
      <view class="relative overflow-hidden bg-gradient-to-br from-tech-blue-800 via-tech-blue-700 to-tech-blue-600 px-4 pb-12 pt-8">
        <!-- 装饰元素 -->
        <view
          class="absolute right-0 top-0 size-32 rounded-full bg-tech-cyan-400 opacity-10"
          style="transform: translate(30%, -30%);"
        />
        <view
          class="absolute bottom-0 left-0 size-24 rounded-full bg-tech-cyan-300 opacity-10"
          style="transform: translate(-30%, 30%);"
        />
        
        <view class="mb-4 flex items-center justify-between">
          <view
            class="flex size-9 items-center justify-center rounded-full bg-white bg-opacity-20"
            @click="goBack"
          >
            <base-icon
              type="left"
              size="20"
              color="#ffffff"
            />
          </view>
          <text class="text-title font-bold text-white">
            数据分析
          </text>
          <view
            class="flex size-9 items-center justify-center rounded-full bg-white bg-opacity-20"
            @click="refreshAllData"
          >
            <base-icon
              type="refresh"
              size="20"
              color="#ffffff"
            />
          </view>
        </view>
        <text class="block text-body text-tech-blue-200">
          智能家居运行数据一览
        </text>
      </view>

      <!-- 统计卡片区域 - 负margin上移 -->
      <view class="relative z-10 -mt-6 px-4">
        <view class="mb-4 grid grid-cols-2 gap-3">
          <!-- 设备总数 -->
          <view class="rounded-2xl bg-white p-4 shadow-lg">
            <view class="mb-2 flex items-center justify-between">
              <view class="flex size-10 items-center justify-center rounded-xl bg-tech-blue-100">
                <base-icon
                  type="gear-filled"
                  size="22"
                  color="#3b547c"
                />
              </view>
              <uni-tag
                text="总计"
                type="primary"
                circle
                size="normal"
              />
            </view>
            <text class="block text-title font-bold text-tech-blue-700">
              {{ statsData.totalDevices }}
            </text>
            <text class="text-caption text-tech-blue-500">
              设备总数
            </text>
          </view>

          <!-- 在线数 -->
          <view class="rounded-2xl bg-white p-4 shadow-lg">
            <view class="mb-2 flex items-center justify-between">
              <view class="flex size-10 items-center justify-center rounded-xl bg-tech-cyan-100">
                <base-icon
                  type="circle-filled"
                  size="22"
                  color="#13C2C2"
                />
              </view>
              <uni-tag
                text="运行中"
                type="success"
                circle
                size="normal"
              />
            </view>
            <text class="block text-title font-bold text-tech-blue-700">
              {{ statsData.onlineCount }}
            </text>
            <text class="text-caption text-tech-blue-500">
              在线设备
            </text>
          </view>

          <!-- 离线数 -->
          <view class="rounded-2xl bg-white p-4 shadow-lg">
            <view class="mb-2 flex items-center justify-between">
              <view class="flex size-10 items-center justify-center rounded-xl bg-champagne-gold-100">
                <base-icon
                  type="info-filled"
                  size="22"
                  color="#e2bc8a"
                />
              </view>
              <uni-tag
                text="离线"
                type="warning"
                circle
                size="normal"
              />
            </view>
            <text class="block text-title font-bold text-tech-blue-700">
              {{ statsData.offlineCount }}
            </text>
            <text class="text-caption text-tech-blue-500">
              离线设备
            </text>
          </view>

          <!-- 故障数 -->
          <view class="rounded-2xl bg-white p-4 shadow-lg">
            <view class="mb-2 flex items-center justify-between">
              <view class="flex size-10 items-center justify-center rounded-xl bg-danger-100">
                <base-icon
                  type="close"
                  size="22"
                  color="#ff0000"
                />
              </view>
              <uni-tag
                text="异常"
                type="error"
                circle
                size="normal"
              />
            </view>
            <text class="block text-title font-bold text-tech-blue-700">
              {{ statsData.faultCount }}
            </text>
            <text class="text-caption text-tech-blue-500">
              故障设备
            </text>
          </view>
        </view>

        <!-- 设备类型分布饼图 -->
        <view class="mb-4 rounded-2xl bg-white p-4 shadow-lg">
          <view class="mb-3 flex items-center justify-between">
            <view>
              <text class="block text-subtitle font-semibold text-tech-blue-700">
                设备类型分布
              </text>
              <text class="text-caption text-tech-blue-500">
                各类型设备占比
              </text>
            </view>
            <view class="flex size-8 items-center justify-center rounded-lg bg-tech-cyan-100">
              <base-icon
                type="tune"
                size="18"
                color="#13C2C2"
              />
            </view>
          </view>
          <view
            v-if="deviceTypeChartData"
            class="chart-box"
          >
            <qiun-data-charts
              type="ring"
              :chart-data="deviceTypeChartData"
              :opts="pieOpts"
            />
          </view>
          <view
            v-else
            class="flex h-48 items-center justify-center"
          >
            <text class="text-body text-tech-blue-500">
              暂无设备数据
            </text>
          </view>
        </view>

        <!-- 传感器数据趋势 -->
        <view class="mb-4 rounded-2xl bg-white p-4 shadow-lg">
          <view class="mb-3 flex items-center justify-between">
            <view>
              <text class="block text-subtitle font-semibold text-tech-blue-700">
                传感器趋势
              </text>
              <text class="text-caption text-tech-blue-500">
                温度 / 湿度变化
              </text>
            </view>
          </view>
          <!-- 时间筛选 -->
          <scroll-view
            scroll-x
            class="mb-3 w-full"
          >
            <view class="inline-flex gap-3 pb-2">
              <view
                v-for="item in timeFilters"
                :key="item.value"
                class="shrink-0 rounded-full px-5 py-2 transition-all"
                :class="currentTimeFilter == item.value ? 'bg-gradient-to-r from-tech-blue-500 to-tech-blue-600 shadow-lg' : 'bg-tech-blue-100'"
                @click="switchTimeFilter(item.value)"
              >
                <text :class="currentTimeFilter == item.value ? 'text-white text-caption font-semibold' : 'text-tech-blue-500 text-caption'">
                  {{ item.label }}
                </text>
              </view>
            </view>
          </scroll-view>
          <view
            v-if="sensorTrendChartData"
            class="chart-box"
          >
            <qiun-data-charts
              type="line"
              :chart-data="sensorTrendChartData"
              :opts="lineOpts"
            />
          </view>
          <view
            v-else
            class="flex h-48 items-center justify-center"
          >
            <text class="text-body text-tech-blue-500">
              暂无传感器数据
            </text>
          </view>
        </view>

        <!-- 设备告警统计 -->
        <view class="mb-4 rounded-2xl bg-white p-4 shadow-lg">
          <view class="mb-3 flex items-center justify-between">
            <view>
              <text class="block text-subtitle font-semibold text-tech-blue-700">
                告警统计
              </text>
              <text class="text-caption text-tech-blue-500">
                各类告警数量分布
              </text>
            </view>
            <view class="flex size-8 items-center justify-center rounded-lg bg-danger-100">
              <base-icon
                type="notification-filled"
                size="18"
                color="#ff3333"
              />
            </view>
          </view>
          <view
            v-if="alertChartData"
            class="chart-box"
          >
            <qiun-data-charts
              type="column"
              :chart-data="alertChartData"
              :opts="columnOpts"
            />
          </view>
          <view
            v-else
            class="flex h-48 items-center justify-center"
          >
            <text class="text-body text-tech-blue-500">
              暂无告警数据
            </text>
          </view>
        </view>

        <!-- 最近告警记录列表 -->
        <view class="mb-4 rounded-2xl bg-white p-4 shadow-lg">
          <view class="mb-3 flex items-center justify-between">
            <text class="text-subtitle font-semibold text-tech-blue-700">
              最近告警
            </text>
            <uni-tag
              :text="'共' + alertList.length + '条'"
              type="error"
              circle
              size="normal"
            />
          </view>
          <view v-if="alertList.length > 0">
            <view
              v-for="item in alertList"
              :key="item.device_alert_record_id"
              class="mb-3 flex items-center gap-3 rounded-xl bg-tech-blue-50 p-3"
              @click="goToSensorDetail(item.smart_home_device_smart_device_id_1)"
            >
              <view
                class="flex size-10 shrink-0 items-center justify-center rounded-xl"
                :class="item.alert_level == '高' ? 'bg-danger-100' : item.alert_level == '中' ? 'bg-warning-100' : 'bg-tech-blue-100'"
              >
                <base-icon
                  type="fire-filled"
                  size="20"
                  :color="item.alert_level == '高' ? '#ff0000' : item.alert_level == '中' ? '#ffb900' : '#3b547c'"
                />
              </view>
              <view class="min-w-0 flex-1">
                <view class="mb-1 flex items-center gap-2">
                  <text class="truncate text-body font-semibold text-tech-blue-700">
                    {{ item.device_name || '未知设备' }}
                  </text>
                  <uni-tag
                    :text="item.alert_level || '未知'"
                    :type="item.alert_level == '高' ? 'error' : item.alert_level == '中' ? 'warning' : 'primary'"
                    circle
                    size="normal"
                  />
                </view>
                <text class="block truncate text-caption text-tech-blue-500">
                  {{ item.alert_message || '无描述' }}
                </text>
                <text class="mt-1 block text-overline text-tech-blue-400">
                  {{ item.create_time || '' }}
                </text>
              </view>
              <base-icon
                type="right"
                size="16"
                color="#a5b3c0"
              />
            </view>
          </view>
          <view
            v-else
            class="flex flex-col items-center py-8"
          >
            <base-icon
              type="checkbox-filled"
              size="40"
              color="#13C2C2"
            />
            <text class="mt-2 text-body text-tech-blue-500">
              暂无告警记录
            </text>
          </view>
        </view>

        <!-- 能耗分析 -->
        <view class="mb-4 rounded-2xl bg-white p-4 shadow-lg">
          <view class="mb-3 flex items-center justify-between">
            <view>
              <text class="block text-subtitle font-semibold text-tech-blue-700">
                能耗分析
              </text>
              <text class="text-caption text-tech-blue-500">
                智能插座每日用电量
              </text>
            </view>
            <view class="flex size-8 items-center justify-center rounded-lg bg-champagne-gold-100">
              <base-icon
                type="fire"
                size="18"
                color="#e2bc8a"
              />
            </view>
          </view>
          <view
            v-if="energyChartData"
            class="chart-box"
          >
            <qiun-data-charts
              type="column"
              :chart-data="energyChartData"
              :opts="energyColumnOpts"
            />
          </view>
          <view
            v-else
            class="flex h-48 items-center justify-center"
          >
            <text class="text-body text-tech-blue-500">
              暂无能耗数据
            </text>
          </view>
        </view>

        <!-- 底部返回按钮 -->
        <view
          class="mb-4 flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-tech-blue-500 to-tech-blue-600 p-4 shadow-lg"
          @click="goBack"
        >
          <base-icon
            type="home"
            size="20"
            color="#ffffff"
          />
          <text class="text-subtitle font-semibold text-white">
            返回主页
          </text>
        </view>
      </view>
    </view>
  </base-layout>
</template>

<script setup>
const { proxy } = getCurrentInstance();

const isLoading = ref(false);
const currentUserId = ref(null);
const deviceList = ref([]);

// 统计数据
const statsData = ref({
  totalDevices: 0,
  onlineCount: 0,
  offlineCount: 0,
  faultCount: 0,
});

// 图表数据
const deviceTypeChartData = ref(null);
const sensorTrendChartData = ref(null);
const alertChartData = ref(null);
const energyChartData = ref(null);

// 告警列表
const alertList = ref([]);

// 时间筛选
const currentTimeFilter = ref('24h');
const timeFilters = ref([
  { label: '近24小时', value: '24h' },
  { label: '近7天', value: '7d' },
  { label: '近30天', value: '30d' },
]);

// 图表配置
const pieOpts = ref({
  color: ["#515c69", "#b89a68", "#69c369", "#ffb900", "#ff3333", "#8799ab", "#6680a3", "#e2bc8a"],
  padding: [5, 5, 5, 5],
  enableScroll: false,
  legend: {
    show: true,
    position: "bottom",
    lineHeight: 25,
    itemGap: 10,
    fontSize: 11,
    fontColor: "#515c69",
  },
  extra: {
    ring: {
      ringWidth: 40,
      activeOpacity: 0.5,
      activeRadius: 10,
      offsetAngle: 0,
      labelWidth: 15,
      border: true,
      borderWidth: 2,
      borderColor: "#FFFFFF",
    },
  },
});

const lineOpts = ref({
  color: ["#ff3333", "#339cff"],
  padding: [15, 15, 0, 15],
  enableScroll: false,
  legend: {
    show: true,
    position: "bottom",
    lineHeight: 25,
    itemGap: 15,
    fontSize: 11,
    fontColor: "#515c69",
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

const columnOpts = ref({
  color: ["#ff3333", "#ffb900", "#515c69"],
  padding: [15, 15, 0, 15],
  enableScroll: false,
  legend: {
    show: true,
    position: "bottom",
    lineHeight: 25,
    itemGap: 15,
    fontSize: 11,
    fontColor: "#515c69",
  },
  xAxis: {
    disableGrid: true,
    fontColor: "#a5b3c0",
    fontSize: 10,
  },
  yAxis: {
    gridType: "dash",
    dashLength: 2,
    gridColor: "rgba(165,179,192,0.2)",
    fontColor: "#a5b3c0",
    fontSize: 10,
  },
  extra: {
    column: {
      type: "group",
      width: 20,
      seriesGap: 2,
      categoryGap: 3,
    },
  },
});

const energyColumnOpts = ref({
  color: ["#b89a68"],
  padding: [15, 15, 0, 15],
  enableScroll: false,
  legend: {
    show: true,
    position: "bottom",
    lineHeight: 25,
    itemGap: 15,
    fontSize: 11,
    fontColor: "#515c69",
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
    column: {
      type: "group",
      width: 25,
      seriesGap: 2,
      categoryGap: 3,
    },
  },
});

// 日期格式化
function formatDate(date, format) {
  if (!format) {
    format = "YYYY-MM-DD HH:mm:ss";
  }
  const pad = function(n) { return String(n).padStart(2, "0"); };
  var map = {
    YYYY: date.getFullYear(),
    MM: pad(date.getMonth() + 1),
    DD: pad(date.getDate()),
    HH: pad(date.getHours()),
    mm: pad(date.getMinutes()),
    ss: pad(date.getSeconds()),
  };
  return format.replace(/YYYY|MM|DD|HH|mm|ss/g, function(match) { return map[match]; });
}

// 防抖
function debounce(func, wait) {
  var timeout = null;
  return function() {
    var args = arguments;
    var context = this;
    if (timeout) {
      clearTimeout(timeout);
    }
    timeout = setTimeout(function() {
      func.apply(context, args);
    }, wait);
  };
}

// 初始化数据
async function initData() {
  isLoading.value = true;
  proxy.$app.ui.loading.showLoading('加载中...');

  var userRes = await proxy.$app.auth.getUser();
  if (!userRes.success) {
    proxy.$app.ui.loading.hideLoading();
    await proxy.$app.ui.toast().level('error').message('请先登录');
    return;
  }
  currentUserId.value = userRes.data.user_info_id;

  await loadDeviceStats();
  await loadSensorTrend();
  await loadAlertStats();
  await loadEnergyData();

  proxy.$app.ui.loading.hideLoading();
  isLoading.value = false;
}

// 加载设备统计
async function loadDeviceStats() {
  var result = await proxy.$app.db.from('smart_home_device').list().eq('user_info_user_info_id_1', currentUserId.value);
  if (result.success && result.data) {
    deviceList.value = result.data;
    var total = result.data.length;
    var online = 0;
    var offline = 0;
    var fault = 0;
    var typeMap = {};

    for (var i = 0; i < result.data.length; i++) {
      var device = result.data[i];
      // status_name 是平铺追加的字段
      var statusName = device.status_name || '';
      if (statusName == '在线') {
        online++;
      } else if (statusName == '离线') {
        offline++;
      } else if (statusName == '故障') {
        fault++;
      }

      var typeName = device.type_name || '其他';
      if (!typeMap[typeName]) {
        typeMap[typeName] = 0;
      }
      typeMap[typeName]++;
    }

    statsData.value = {
      totalDevices: total,
      onlineCount: online,
      offlineCount: offline,
      faultCount: fault,
    };

    // 饼图数据
    var pieData = [];
    var typeKeys = Object.keys(typeMap);
    for (var j = 0; j < typeKeys.length; j++) {
      pieData.push({
        name: typeKeys[j],
        value: typeMap[typeKeys[j]],
      });
    }

    if (pieData.length > 0) {
      deviceTypeChartData.value = JSON.parse(JSON.stringify({
        series: [{
          data: pieData,
        }],
      }));
    } else {
      deviceTypeChartData.value = null;
    }
  }
}

// 获取时间范围
function getTimeRange(filterValue) {
  var now = new Date();
  var startDate = new Date();
  if (filterValue == '24h') {
    startDate.setHours(startDate.getHours() - 24);
  } else if (filterValue == '7d') {
    startDate.setDate(startDate.getDate() - 7);
  } else if (filterValue == '30d') {
    startDate.setDate(startDate.getDate() - 30);
  }
  return {
    start: formatDate(startDate, "YYYY-MM-DD HH:mm:ss"),
    end: formatDate(now, "YYYY-MM-DD HH:mm:ss"),
  };
}

// 加载传感器趋势
async function loadSensorTrend() {
  var range = getTimeRange(currentTimeFilter.value);

  // 获取当前用户的温度和湿度传感器设备
  var tempDevices = [];
  var humidDevices = [];
  for (var i = 0; i < deviceList.value.length; i++) {
    var d = deviceList.value[i];
    if (d.type_name == '温度传感器') {
      tempDevices.push(d.smart_device_id);
    } else if (d.type_name == '湿度传感器') {
      humidDevices.push(d.smart_device_id);
    }
  }

  var allDeviceIds = tempDevices.concat(humidDevices);
  if (allDeviceIds.length == 0) {
    sensorTrendChartData.value = null;
    return;
  }

  // 查询传感器数据记录
  var sensorResult = await proxy.$app.db.from('sensor_data_record')
    .page().page(1, 200)
    .gte('record_time', range.start)
    .lte('record_time', range.end)
    .order('record_time', 'asc');

  if (sensorResult.code == 0 && sensorResult.data && sensorResult.data.records) {
    var records = sensorResult.data.records;

    // 按时间分组
    var tempMap = {};
    var humidMap = {};
    var timeLabels = [];
    var timeLabelSet = {};

    for (var k = 0; k < records.length; k++) {
      var record = records[k];
      var deviceId = record.smart_home_device_smart_device_id_1;
      var timeKey = '';

      if (currentTimeFilter.value == '24h') {
        // 按小时分组
        if (record.record_time) {
          timeKey = record.record_time.substring(11, 13) + ':00';
        }
      } else {
        // 按天分组
        if (record.record_time) {
          timeKey = record.record_time.substring(5, 10);
        }
      }

      if (!timeKey) { continue; }

      if (!timeLabelSet[timeKey]) {
        timeLabelSet[timeKey] = true;
        timeLabels.push(timeKey);
      }

      var isTemp = tempDevices.indexOf(deviceId) !== -1;
      var isHumid = humidDevices.indexOf(deviceId) !== -1;

      if (isTemp) {
        if (!tempMap[timeKey]) {
          tempMap[timeKey] = { sum: 0, count: 0 };
        }
        tempMap[timeKey].sum += record.sensor_value || 0;
        tempMap[timeKey].count++;
      }
      if (isHumid) {
        if (!humidMap[timeKey]) {
          humidMap[timeKey] = { sum: 0, count: 0 };
        }
        humidMap[timeKey].sum += record.sensor_value || 0;
        humidMap[timeKey].count++;
      }
    }

    timeLabels.sort();

    var tempData = [];
    var humidData = [];
    for (var m = 0; m < timeLabels.length; m++) {
      var tl = timeLabels[m];
      if (tempMap[tl]) {
        tempData.push(Math.round((tempMap[tl].sum / tempMap[tl].count) * 10) / 10);
      } else {
        tempData.push(0);
      }
      if (humidMap[tl]) {
        humidData.push(Math.round((humidMap[tl].sum / humidMap[tl].count) * 10) / 10);
      } else {
        humidData.push(0);
      }
    }

    if (timeLabels.length > 0) {
      sensorTrendChartData.value = JSON.parse(JSON.stringify({
        categories: timeLabels,
        series: [
          { name: '温度(°C)', data: tempData },
          { name: '湿度(%)', data: humidData },
        ],
      }));
    } else {
      sensorTrendChartData.value = null;
    }
  } else {
    sensorTrendChartData.value = null;
  }
}

// 加载告警统计
async function loadAlertStats() {
  // 查询告警记录
  var alertResult = await proxy.$app.db.from('device_alert_record')
    .page().page(1, 100)
    .order('create_time', 'desc');

  if (alertResult.code == 0 && alertResult.data && alertResult.data.records) {
    var records = alertResult.data.records;

    // 过滤当前用户设备的告警
    var userDeviceIds = [];
    for (var i = 0; i < deviceList.value.length; i++) {
      userDeviceIds.push(deviceList.value[i].smart_device_id);
    }

    var filteredRecords = [];
    for (var j = 0; j < records.length; j++) {
      if (userDeviceIds.indexOf(records[j].smart_home_device_smart_device_id_1) !== -1) {
        filteredRecords.push(records[j]);
      }
    }

    // 最近告警列表（最多5条）
    alertList.value = filteredRecords.slice(0, 5);

    // 按告警类型分组统计
    var alertTypeMap = {};
    for (var k = 0; k < filteredRecords.length; k++) {
      var alertType = filteredRecords[k].alert_type || '其他';
      if (!alertTypeMap[alertType]) {
        alertTypeMap[alertType] = 0;
      }
      alertTypeMap[alertType]++;
    }

    var categories = Object.keys(alertTypeMap);
    var values = [];
    for (var n = 0; n < categories.length; n++) {
      values.push(alertTypeMap[categories[n]]);
    }

    if (categories.length > 0) {
      alertChartData.value = JSON.parse(JSON.stringify({
        categories: categories,
        series: [{
          name: '告警次数',
          data: values,
        }],
      }));
    } else {
      alertChartData.value = null;
    }
  } else {
    alertList.value = [];
    alertChartData.value = null;
  }
}

// 加载能耗数据
async function loadEnergyData() {
  // 获取智能插座设备
  var socketDeviceIds = [];
  for (var i = 0; i < deviceList.value.length; i++) {
    if (deviceList.value[i].type_name == '智能插座') {
      socketDeviceIds.push(deviceList.value[i].smart_device_id);
    }
  }

  if (socketDeviceIds.length == 0) {
    energyChartData.value = null;
    return;
  }

  // 查询近7天的传感器数据
  var now = new Date();
  var startDate = new Date();
  startDate.setDate(startDate.getDate() - 7);
  var startStr = formatDate(startDate, "YYYY-MM-DD HH:mm:ss");
  var endStr = formatDate(now, "YYYY-MM-DD HH:mm:ss");

  var energyResult = await proxy.$app.db.from('sensor_data_record')
    .page().page(1, 200)
    .gte('record_time', startStr)
    .lte('record_time', endStr)
    .order('record_time', 'asc');

  if (energyResult.code == 0 && energyResult.data && energyResult.data.records) {
    var records = energyResult.data.records;

    // 过滤插座设备的记录
    var dailyMap = {};
    for (var j = 0; j < records.length; j++) {
      var rec = records[j];
      if (socketDeviceIds.indexOf(rec.smart_home_device_smart_device_id_1) !== -1) {
        var dayKey = '';
        if (rec.record_time) {
          dayKey = rec.record_time.substring(5, 10);
        }
        if (!dayKey) { continue; }
        if (!dailyMap[dayKey]) {
          dailyMap[dayKey] = 0;
        }
        dailyMap[dayKey] += rec.sensor_value || 0;
      }
    }

    var days = Object.keys(dailyMap).sort();
    var dayValues = [];
    for (var m = 0; m < days.length; m++) {
      dayValues.push(Math.round(dailyMap[days[m]] * 100) / 100);
    }

    if (days.length > 0) {
      energyChartData.value = JSON.parse(JSON.stringify({
        categories: days,
        series: [{
          name: '用电量(kWh)',
          data: dayValues,
        }],
      }));
    } else {
      energyChartData.value = null;
    }
  } else {
    energyChartData.value = null;
  }
}

// 切换时间筛选
var debouncedLoadSensor = debounce(async function() {
  proxy.$app.ui.loading.showLoading('加载中...');
  await loadSensorTrend();
  proxy.$app.ui.loading.hideLoading();
}, 300);

function switchTimeFilter(val) {
  currentTimeFilter.value = val;
  debouncedLoadSensor();
}

// 刷新所有数据
var debouncedRefresh = debounce(async function() {
  await proxy.$app.ui.toast().level('none').message('正在刷新数据...');
  await initData();
  await proxy.$app.ui.toast().level('success').message('刷新完成');
}, 500);

function refreshAllData() {
  debouncedRefresh();
}

// 跳转传感器实时数据页
async function goToSensorDetail(deviceId) {
  await proxy.$app.router.navigate.to().url('/pages/sensor_realtime_data/index?smart_device_id=' + deviceId).type('page');
}

// 返回主页
async function goBack() {
  await proxy.$app.router.navigate.back();
}

// 生命周期
onLoad(function() {
  initData();
});
</script>

<style>
.chart-box {
  width: 100%;
  height: 250px;
}
</style>