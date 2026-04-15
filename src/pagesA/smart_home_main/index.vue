<template>
  <base-layout>
    <view class="box-border min-h-screen bg-gradient-to-b from-tech-blue-50 via-tech-blue-100 to-tech-blue-50 pb-16">
      <!-- 顶部渐变头部 -->
      <view class="relative rounded-b-3xl bg-gradient-to-br from-tech-blue-500 via-tech-blue-600 to-tech-blue-700 px-4 pb-12 pt-8">
        <!-- 科技风装饰元素 -->
        <view class="absolute right-10 top-20 size-40 rounded-full bg-gradient-to-tr from-tech-blue-400/20 via-tech-blue-300/10 to-transparent blur-3xl" />
        <view class="absolute left-10 bottom-20 size-32 rounded-full bg-gradient-to-bl from-tech-cyan-400/15 via-transparent to-transparent blur-3xl" />
        <!-- 几何线条 -->
        <view class="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-tech-blue-300/40 to-transparent" />
        <view class="mb-4 flex items-center justify-between">
          <view>
            <text class="block text-title font-bold text-white">
              智能家居
            </text>
            <text class="mt-1 block text-caption text-tech-blue-200">
              全屋设备，尽在掌控
            </text>
          </view>
          <view class="flex items-center gap-3">
            <view
              class="flex size-10 items-center justify-center rounded-xl bg-gradient-to-r from-tech-blue-500 to-tech-blue-600"
              @click="goToAnalysis"
            >
              <base-icon
                type="bars"
                size="22"
                color="#ffd066"
              />
            </view>
            <view
              class="flex size-10 items-center justify-center rounded-xl bg-gradient-to-r from-tech-blue-500 to-tech-blue-600"
              @click="refreshData"
            >
              <base-icon
                type="refresh"
                size="22"
                color="#ffffff"
              />
            </view>
          </view>
        </view>

        <!-- 快捷操作区 -->
        <view class="mt-2 flex gap-3">
          <view
            class="flex flex-1 flex-col items-center justify-center gap-1 rounded-2xl bg-gradient-to-r from-tech-blue-500 to-tech-blue-600 py-3"
            @click="handleAllLightsOff"
          >
            <base-icon
              type="smallcircle"
              size="22"
              color="#ffd066"
            />
            <text class="text-caption font-medium text-white">
              全屋关灯
            </text>
          </view>
          <view
            class="flex flex-1 flex-col items-center justify-center gap-1 rounded-2xl bg-gradient-to-r from-tech-blue-500 to-tech-blue-600 py-3"
            @click="handleLeaveHome"
          >
            <base-icon
              type="locked"
              size="22"
              color="#87cf87"
            />
            <text class="text-caption font-medium text-white">
              离家模式
            </text>
          </view>
          <view
            class="flex flex-1 flex-col items-center justify-center gap-1 rounded-2xl bg-gradient-to-r from-tech-blue-500 to-tech-blue-600 py-3"
            @click="handleBackHome"
          >
            <base-icon
              type="home-filled"
              size="22"
              color="#ff9999"
            />
            <text class="text-caption font-medium text-white">
              回家模式
            </text>
          </view>
        </view>
      </view>

      <!-- 统计概览 -->
      <view class="-mt-6 mb-4 px-4">
        <view class="flex items-center justify-around rounded-2xl bg-white p-4 shadow-lg">
          <view class="flex flex-col items-center">
            <text class="text-title font-bold text-tech-blue-600">
              {{ statsTotal }}
            </text>
            <text class="text-caption text-neutral-400">
              设备总数
            </text>
          </view>
          <view class="h-8 w-px bg-neutral-200" />
          <view class="flex flex-col items-center">
            <text class="text-title font-bold text-success-500">
              {{ statsOnline }}
            </text>
            <text class="text-caption text-neutral-400">
              在线
            </text>
          </view>
          <view class="h-8 w-px bg-neutral-200" />
          <view class="flex flex-col items-center">
            <text class="text-title font-bold text-neutral-400">
              {{ statsOffline }}
            </text>
            <text class="text-caption text-neutral-400">
              离线
            </text>
          </view>
          <view class="h-8 w-px bg-neutral-200" />
          <view class="flex flex-col items-center">
            <text class="text-title font-bold text-danger-500">
              {{ statsFault }}
            </text>
            <text class="text-caption text-neutral-400">
              故障
            </text>
          </view>
        </view>
      </view>

      <!-- 筛选器 -->
      <view class="mb-4 px-4">
        <!-- 房间筛选 - 横向滚动药丸 -->
        <view class="mb-3">
          <text class="mb-2 block text-caption font-semibold text-tech-blue-700">
            房间
          </text>
          <scroll-view
            scroll-x
            class="w-full"
          >
            <view class="inline-flex gap-2 pb-2">
              <view
                v-for="(room, idx) in roomOptions"
                :key="'room-' + idx"
                class="shrink-0 rounded-full px-4 py-2 transition-all"
                :class="filterRoom == room.value ? 'bg-tech-blue-500 shadow-lg' : 'bg-white shadow'"
                @click="onRoomChange(room.value)"
              >
                <text :class="filterRoom == room.value ? 'text-white text-caption font-semibold' : 'text-neutral-600 text-caption'">
                  {{ room.text }}
                </text>
              </view>
            </view>
          </scroll-view>
        </view>

        <!-- 设备类型 + 状态筛选 -->
        <view class="flex gap-3">
          <view class="flex-1">
            <uni-data-select
              v-model="filterType"
              :localdata="typeOptions"
              placeholder="设备类型"
              @change="onFilterChange"
            />
          </view>
          <view class="flex-1">
            <uni-data-select
              v-model="filterStatus"
              :localdata="statusOptions"
              placeholder="设备状态"
              @change="onFilterChange"
            />
          </view>
        </view>
      </view>

      <!-- 设备列表 -->
      <view class="px-4">
        <view class="mb-3 flex items-center justify-between">
          <text class="text-subtitle font-semibold text-tech-blue-700">
            我的设备
          </text>
          <text class="text-caption text-neutral-400">
            共 {{ totalDevices }} 台
          </text>
        </view>

        <scroll-view
          scroll-y
          class="device-list-scroll"
          refresher-enabled
          :refresher-triggered="isRefreshing"
          @refresherrefresh="onPullDownRefresh"
          @scrolltolower="onLoadMore"
        >
          <!-- 设备网格 -->
          <view
            v-if="deviceList.length > 0"
            class="flex flex-wrap gap-3"
          >
            <view
              v-for="(device, dIdx) in deviceList"
              :key="'dev-' + dIdx"
              class="device-card box-border rounded-2xl bg-white p-4 shadow-lg"
              @click="onDeviceClick(device)"
            >
              <!-- 设备图标 + 状态指示灯 -->
              <view class="mb-3 flex items-center justify-between">
                <view
                  class="flex size-11 items-center justify-center rounded-xl"
                  :class="getDeviceIconBg(device)"
                >
                  <base-icon
                    :type="getDeviceIcon(device)"
                    size="24"
                    :color="getDeviceIconColor(device)"
                  />
                </view>
                <view class="flex items-center gap-1">
                  <view
                    class="size-2 rounded-full"
                    :class="getStatusDotClass(device)"
                  />
                  <text
                    class="text-overline"
                    :class="getStatusTextClass(device)"
                  >
                    {{ device.status_name || '未知' }}
                  </text>
                </view>
              </view>

              <!-- 设备名称 -->
              <text class="mb-1 block truncate text-body font-semibold text-tech-blue-700">
                {{ device.device_name }}
              </text>
              <text class="mb-2 block truncate text-caption text-tech-blue-600">
                {{ device.room_name }}
              </text>

              <!-- 数值/开关状态 -->
              <view
                v-if="isSensorType(device)"
                class="flex items-end gap-1"
              >
                <text class="text-subtitle font-bold text-tech-blue-600">
                  {{ device.current_value != null ? device.current_value : '--' }}
                </text>
                <text class="mb-0.5 text-caption text-neutral-400">
                  {{ getSensorUnit(device) }}
                </text>
              </view>
              <view
                v-else
                class="flex items-center gap-2"
              >
                <view
                  class="rounded-full px-2 py-0.5"
                  :class="device.is_on == 1 ? 'bg-success-50' : 'bg-neutral-100'"
                >
                  <text
                    class="text-caption"
                    :class="device.is_on == 1 ? 'text-success-600 font-semibold' : 'text-neutral-400'"
                  >
                    {{ device.is_on == 1 ? '已开启' : '已关闭' }}
                  </text>
                </view>
              </view>
            </view>
          </view>

          <!-- 空状态 -->
          <view
            v-if="deviceList.length == 0 && !isLoading"
            class="flex flex-col items-center justify-center py-16"
          >
            <image
              src="https://www.codeflying.net/preview/ai-girl-in-smart-furniture.jpg"
              mode="aspectFill"
              class="mb-4 size-40 rounded-2xl opacity-80"
            />
            <text class="mb-1 text-body text-tech-blue-600">
              暂无智能设备
            </text>
            <text class="text-caption text-tech-blue-500">
              请先添加您的智能家居设备
            </text>
          </view>

          <!-- 加载更多 -->
          <view
            v-if="deviceList.length > 0 && currentPage < totalPages"
            class="flex justify-center py-4"
          >
            <text class="text-caption text-tech-blue-500">
              上拉加载更多...
            </text>
          </view>
          <view
            v-if="deviceList.length > 0 && currentPage >= totalPages"
            class="flex justify-center py-4"
          >
            <text class="text-caption text-tech-blue-500">
              — 已加载全部 —
            </text>
          </view>
        </scroll-view>
      </view>
    </view>
  </base-layout>
</template>

<script setup>
const { proxy } = getCurrentInstance();

// 用户信息
const userId = ref(null);

// 加载状态
const isLoading = ref(false);
const isRefreshing = ref(false);
const isOperating = ref(false);

// 统计数据
const statsTotal = ref(0);
const statsOnline = ref(0);
const statsOffline = ref(0);
const statsFault = ref(0);

// 筛选条件
const filterRoom = ref('all');
const filterType = ref('all');
const filterStatus = ref('all');

// 房间选项
const roomOptions = ref([
  { value: 'all', text: '全部' },
  { value: '客厅', text: '客厅' },
  { value: '卧室', text: '卧室' },
  { value: '厨房', text: '厨房' },
  { value: '卫生间', text: '卫生间' },
]);

// 设备类型选项（传感器：温度/湿度/烟雾；控制器：门锁/摄像头/插座/灯/窗帘）
const typeOptions = ref([
  { value: 'all', text: '全部类型' },
  { value: 'sensor', text: '传感器' },
  { value: 'controller', text: '控制器' },
]);

// 状态选项
const statusOptions = ref([
  { value: 'all', text: '全部状态' },
  { value: 1, text: '在线' },
  { value: 2, text: '离线' },
  { value: 3, text: '故障' },
]);

// 传感器类型ID集合（温度1、湿度2、烟雾3）
const sensorTypeIds = [1, 2, 3];
// 控制器类型ID集合（门锁4、摄像头5、插座6、灯7、窗帘8）
const controllerTypeIds = [4, 5, 6, 7, 8];

// 设备列表
const deviceList = ref([]);
const currentPage = ref(1);
const pageSize = ref(10);
const totalDevices = ref(0);
const totalPages = ref(1);

// 全部设备缓存（用于批量操作）
const allDevicesCache = ref([]);

// 防抖定时器
let filterDebounceTimer = null;

// 页面加载
onLoad(async () => {
  await checkLogin();
  await loadDeviceStats();
  await loadDevices(1);
});

// 检查登录
async function checkLogin() {
  const res = await proxy.$app.auth.getUser();
  if (res.success && res.data) {
    userId.value = res.data.user_info_id;
  } else {
    await proxy.$app.ui.toast().level('error').message('请先登录');
    return;
  }
}

// 加载设备统计
async function loadDeviceStats() {
  if (!userId.value) return;
  const res = await proxy.$app.db.from('smart_home_device').page().page(1, 200).eq('user_info_user_info_id_1', userId.value);
  if (res.code == 0 && res.data) {
    const records = res.data.records || [];
    allDevicesCache.value = records;
    statsTotal.value = res.data.total || 0;
    statsOnline.value = records.filter(d => d.smart_device_status_enum_smart_device_status_enum_id_1 == 1).length;
    statsOffline.value = records.filter(d => d.smart_device_status_enum_smart_device_status_enum_id_1 == 2).length;
    statsFault.value = records.filter(d => d.smart_device_status_enum_smart_device_status_enum_id_1 == 3).length;
  }
}

// 加载设备列表
async function loadDevices(page) {
  if (!userId.value) return;
  isLoading.value = true;
  proxy.$app.ui.loading.showLoading('加载中');

  let query = proxy.$app.db.from('smart_home_device').page().page(page, pageSize.value).eq('user_info_user_info_id_1', userId.value);

  // 房间筛选
  if (filterRoom.value && filterRoom.value !== 'all') {
    query = query.eq('room_name', filterRoom.value);
  }

  // 设备类型筛选
  if (filterType.value && filterType.value !== 'all') {
    if (filterType.value == 'sensor') {
      query = query.in('smart_device_type_enum_smart_device_type_enum_id_1', sensorTypeIds);
    } else if (filterType.value == 'controller') {
      query = query.in('smart_device_type_enum_smart_device_type_enum_id_1', controllerTypeIds);
    }
  }

  // 状态筛选
  if (filterStatus.value && filterStatus.value !== 'all') {
    query = query.eq('smart_device_status_enum_smart_device_status_enum_id_1', filterStatus.value);
  }

  query = query.order('last_update_time', 'desc');

  const res = await query;

  if (res.code == 0 && res.data) {
    const records = res.data.records || [];
    if (page == 1) {
      deviceList.value = records;
    } else {
      deviceList.value = deviceList.value.concat(records);
    }
    totalDevices.value = res.data.total || 0;
    currentPage.value = res.data.current || page;
    totalPages.value = Math.ceil((res.data.total || 0) / pageSize.value);
  } else {
    await proxy.$app.ui.toast().level('error').message('加载设备失败');
  }

  proxy.$app.ui.loading.hideLoading();
  isLoading.value = false;
}

// 房间筛选切换
function onRoomChange(val) {
  filterRoom.value = val;
  onFilterChange();
}

// 筛选条件变化（防抖）
function onFilterChange() {
  if (filterDebounceTimer) {
    clearTimeout(filterDebounceTimer);
  }
  filterDebounceTimer = setTimeout(async () => {
    currentPage.value = 1;
    await loadDevices(1);
  }, 300);
}

// 下拉刷新
async function onPullDownRefresh() {
  isRefreshing.value = true;
  currentPage.value = 1;
  await loadDeviceStats();
  await loadDevices(1);
  isRefreshing.value = false;
}

// 加载更多
async function onLoadMore() {
  if (currentPage.value >= totalPages.value) return;
  if (isLoading.value) return;
  await loadDevices(currentPage.value + 1);
}

// 刷新数据
async function refreshData() {
  currentPage.value = 1;
  await loadDeviceStats();
  await loadDevices(1);
  await proxy.$app.ui.toast().level('success').message('已刷新');
}

// 判断是否传感器类型
function isSensorType(device) {
  return sensorTypeIds.includes(device.smart_device_type_enum_smart_device_type_enum_id_1);
}

// 获取传感器单位
function getSensorUnit(device) {
  const typeId = device.smart_device_type_enum_smart_device_type_enum_id_1;
  if (typeId == 1) return '℃';
  if (typeId == 2) return '%';
  if (typeId == 3) return '';
  return '';
}

// 获取设备图标
function getDeviceIcon(device) {
  const typeId = device.smart_device_type_enum_smart_device_type_enum_id_1;
  if (typeId == 1) return 'fire'; // 温度
  if (typeId == 2) return 'cloud-download'; // 湿度
  if (typeId == 3) return 'sound'; // 烟雾
  if (typeId == 4) return 'locked'; // 门锁
  if (typeId == 5) return 'videocam'; // 摄像头
  if (typeId == 6) return 'flash'; // 插座 - 用gear代替
  if (typeId == 7) return 'smallcircle-filled'; // 灯
  if (typeId == 8) return 'list'; // 窗帘
  return 'gear';
}

// 获取设备图标背景色
function getDeviceIconBg(device) {
  const typeId = device.smart_device_type_enum_smart_device_type_enum_id_1;
  if (typeId == 1) return 'bg-danger-50';
  if (typeId == 2) return 'bg-primary-50';
  if (typeId == 3) return 'bg-warning-50';
  if (typeId == 4) return 'bg-secondary-50';
  if (typeId == 5) return 'bg-primary-50';
  if (typeId == 6) return 'bg-warning-50';
  if (typeId == 7) return 'bg-secondary-50';
  if (typeId == 8) return 'bg-success-50';
  return 'bg-neutral-100';
}

// 获取设备图标颜色
function getDeviceIconColor(device) {
  const typeId = device.smart_device_type_enum_smart_device_type_enum_id_1;
  if (typeId == 1) return '#ff3333';
  if (typeId == 2) return '#6680a3';
  if (typeId == 3) return '#ffb900';
  if (typeId == 4) return '#b89a68';
  if (typeId == 5) return '#6680a3';
  if (typeId == 6) return '#ffb900';
  if (typeId == 7) return '#e2bc8a';
  if (typeId == 8) return '#69c369';
  return '#737373';
}

// 状态指示灯样式
function getStatusDotClass(device) {
  const statusId = device.smart_device_status_enum_smart_device_status_enum_id_1;
  if (statusId == 1) return 'bg-success-500';
  if (statusId == 2) return 'bg-neutral-300';
  if (statusId == 3) return 'bg-danger-500';
  return 'bg-neutral-300';
}

// 状态文字样式
function getStatusTextClass(device) {
  const statusId = device.smart_device_status_enum_smart_device_status_enum_id_1;
  if (statusId == 1) return 'text-success-600';
  if (statusId == 2) return 'text-neutral-400';
  if (statusId == 3) return 'text-danger-500';
  return 'text-neutral-400';
}

// 设备卡片点击
async function onDeviceClick(device) {
  const deviceId = device.smart_device_id;
  if (isSensorType(device)) {
    await proxy.$app.router.navigate.to().url('/pages/sensor_realtime_data/index?smart_device_id=' + deviceId).type('page');
  } else {
    await proxy.$app.router.navigate.to().url('/pages/device_remote_control/index?smart_device_id=' + deviceId).type('page');
  }
}

// 跳转数据分析页
async function goToAnalysis() {
  await proxy.$app.router.navigate.to().url('/pages/smart_home_analysis/index').type('page');
}

// 格式化当前时间
function formatNow() {
  const now = new Date();
  const pad = n => String(n).padStart(2, '0');
  return now.getFullYear() + '-' + pad(now.getMonth() + 1) + '-' + pad(now.getDate()) + ' ' + pad(now.getHours()) + ':' + pad(now.getMinutes()) + ':' + pad(now.getSeconds());
}

// 全屋关灯
async function handleAllLightsOff() {
  if (isOperating.value) return;
  if (!userId.value) return;
  isOperating.value = true;
  proxy.$app.ui.loading.showLoading('执行中');

  // 查找所有灯类设备（type_id=7）
  const lightDevices = allDevicesCache.value.filter(d => d.smart_device_type_enum_smart_device_type_enum_id_1 == 7 && d.is_on == 1);

  let successCount = 0;
  for (let i = 0; i < lightDevices.length; i++) {
    const res = await proxy.$app.db.from('smart_home_device').update().set({ is_on: 0 }).eq('smart_device_id', lightDevices[i].smart_device_id);
    if (res.success) {
      successCount++;
      // 写入控制记录
      await proxy.$app.db.from('device_control_log').insert().values({
        smart_home_device_smart_device_id_1: lightDevices[i].smart_device_id,
        user_info_user_info_id_1: userId.value,
        action_type: '关灯',
        action_value: '关闭',
        create_time: formatNow(),
      });
    }
  }

  proxy.$app.ui.loading.hideLoading();
  isOperating.value = false;

  if (lightDevices.length == 0) {
    await proxy.$app.ui.toast().level('none').message('暂无需要关闭的灯');
  } else {
    await proxy.$app.ui.toast().level('success').message('已关闭 ' + successCount + ' 盏灯');
  }

  await loadDeviceStats();
  await loadDevices(1);
}

// 离家模式
async function handleLeaveHome() {
  if (isOperating.value) return;
  if (!userId.value) return;

  const confirmRes = await proxy.$app.ui.model().title('离家模式').message('将关闭灯、插座，关闭窗帘，确认执行？').confirmText('确认').cancelText('取消');
  if (!confirmRes.confirm) return;

  isOperating.value = true;
  proxy.$app.ui.loading.showLoading('执行中');

  const nowStr = formatNow();
  // 关闭灯（type 7）
  const lights = allDevicesCache.value.filter(d => d.smart_device_type_enum_smart_device_type_enum_id_1 == 7);
  for (let i = 0; i < lights.length; i++) {
    await proxy.$app.db.from('smart_home_device').update().set({ is_on: 0, brightness: 0 }).eq('smart_device_id', lights[i].smart_device_id);
    await proxy.$app.db.from('device_control_log').insert().values({
      smart_home_device_smart_device_id_1: lights[i].smart_device_id,
      user_info_user_info_id_1: userId.value,
      action_type: '离家模式',
      action_value: '关闭灯',
      create_time: nowStr,
    });
  }

  // 关闭插座（type 6）
  const sockets = allDevicesCache.value.filter(d => d.smart_device_type_enum_smart_device_type_enum_id_1 == 6);
  for (let i = 0; i < sockets.length; i++) {
    await proxy.$app.db.from('smart_home_device').update().set({ is_on: 0 }).eq('smart_device_id', sockets[i].smart_device_id);
    await proxy.$app.db.from('device_control_log').insert().values({
      smart_home_device_smart_device_id_1: sockets[i].smart_device_id,
      user_info_user_info_id_1: userId.value,
      action_type: '离家模式',
      action_value: '关闭插座',
      create_time: nowStr,
    });
  }

  // 关闭窗帘（type 8）brightness=0
  const curtains = allDevicesCache.value.filter(d => d.smart_device_type_enum_smart_device_type_enum_id_1 == 8);
  for (let i = 0; i < curtains.length; i++) {
    await proxy.$app.db.from('smart_home_device').update().set({ is_on: 0, brightness: 0 }).eq('smart_device_id', curtains[i].smart_device_id);
    await proxy.$app.db.from('device_control_log').insert().values({
      smart_home_device_smart_device_id_1: curtains[i].smart_device_id,
      user_info_user_info_id_1: userId.value,
      action_type: '离家模式',
      action_value: '关闭窗帘',
      create_time: nowStr,
    });
  }

  proxy.$app.ui.loading.hideLoading();
  isOperating.value = false;
  await proxy.$app.ui.toast().level('success').message('离家模式已启动');
  await loadDeviceStats();
  await loadDevices(1);
}

// 回家模式
async function handleBackHome() {
  if (isOperating.value) return;
  if (!userId.value) return;

  const confirmRes = await proxy.$app.ui.model().title('回家模式').message('将打开灯、插座，窗帘拉开至50%，确认执行？').confirmText('确认').cancelText('取消');
  if (!confirmRes.confirm) return;

  isOperating.value = true;
  proxy.$app.ui.loading.showLoading('执行中');

  const nowStr = formatNow();
  // 打开灯（type 7）
  const lights = allDevicesCache.value.filter(d => d.smart_device_type_enum_smart_device_type_enum_id_1 == 7);
  for (let i = 0; i < lights.length; i++) {
    await proxy.$app.db.from('smart_home_device').update().set({ is_on: 1, brightness: 80 }).eq('smart_device_id', lights[i].smart_device_id);
    await proxy.$app.db.from('device_control_log').insert().values({
      smart_home_device_smart_device_id_1: lights[i].smart_device_id,
      user_info_user_info_id_1: userId.value,
      action_type: '回家模式',
      action_value: '打开灯',
      create_time: nowStr,
    });
  }

  // 打开插座（type 6）
  const sockets = allDevicesCache.value.filter(d => d.smart_device_type_enum_smart_device_type_enum_id_1 == 6);
  for (let i = 0; i < sockets.length; i++) {
    await proxy.$app.db.from('smart_home_device').update().set({ is_on: 1 }).eq('smart_device_id', sockets[i].smart_device_id);
    await proxy.$app.db.from('device_control_log').insert().values({
      smart_home_device_smart_device_id_1: sockets[i].smart_device_id,
      user_info_user_info_id_1: userId.value,
      action_type: '回家模式',
      action_value: '打开插座',
      create_time: nowStr,
    });
  }

  // 窗帘拉开至50%（type 8）
  const curtains = allDevicesCache.value.filter(d => d.smart_device_type_enum_smart_device_type_enum_id_1 == 8);
  for (let i = 0; i < curtains.length; i++) {
    await proxy.$app.db.from('smart_home_device').update().set({ is_on: 1, brightness: 50 }).eq('smart_device_id', curtains[i].smart_device_id);
    await proxy.$app.db.from('device_control_log').insert().values({
      smart_home_device_smart_device_id_1: curtains[i].smart_device_id,
      user_info_user_info_id_1: userId.value,
      action_type: '回家模式',
      action_value: '窗帘50%',
      create_time: nowStr,
    });
  }

  proxy.$app.ui.loading.hideLoading();
  isOperating.value = false;
  await proxy.$app.ui.toast().level('success').message('回家模式已启动');
  await loadDeviceStats();
  await loadDevices(1);
}
</script>

<style>
.device-list-scroll {
  height: calc(100vh - 520px);
  min-height: 300px;
}

.device-card {
  width: calc(50% - 6px);
  min-height: 150px;
}

.bg-opacity-10 {
  background-color: rgba(255, 255, 255, 0.1);
}

.bg-opacity-15 {
  background-color: rgba(255, 255, 255, 0.15);
}

.opacity-10 {
  opacity: 0.1;
}

.opacity-15 {
  opacity: 0.15;
}

.opacity-80 {
  opacity: 0.8;
}
</style>