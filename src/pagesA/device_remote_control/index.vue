<template>
  <base-layout>
    <view
      class="box-border min-h-screen pb-16"
      style="background: linear-gradient(180deg, #1b1f24 0%, #363d47 100%);"
    >
      <!-- 顶部导航栏 -->
      <view class="flex items-center justify-between px-4 pb-4 pt-12">
        <view
          class="flex items-center"
          @click="goBack"
        >
          <base-icon
            type="left"
            size="22"
            color="#ffd066"
          />
          <text class="ml-1 text-sm text-secondary-300">
            返回
          </text>
        </view>
        <text class="text-base font-semibold text-neutral-50">
          设备控制
        </text>
        <view class="w-16" />
      </view>

      <!-- 加载状态 -->
      <view
        v-if="isLoading && !deviceInfo"
        class="mt-32 flex flex-col items-center justify-center"
      >
        <base-icon
          type="spinner-cycle"
          size="40"
          color="#ffd066"
        />
        <text class="mt-4 text-sm text-neutral-400">
          加载中...
        </text>
      </view>

      <!-- 设备信息区域 -->
      <view
        v-if="deviceInfo"
        class="px-4"
      >
        <!-- 设备信息卡片 -->
        <view
          class="relative mb-4 overflow-hidden rounded-2xl p-5"
          style="background: linear-gradient(135deg, rgba(255,208,102,0.15) 0%, rgba(135,153,171,0.1) 100%); border: 1px solid rgba(255,208,102,0.2);"
        >
          <view class="flex items-center justify-between">
            <view class="flex flex-1 items-center">
              <view
                class="flex size-14 items-center justify-center rounded-xl"
                :style="{ background: deviceIconBg }"
              >
                <base-icon
                  :type="deviceIcon"
                  size="28"
                  color="#ffd066"
                />
              </view>
              <view class="ml-4 flex-1">
                <text class="block truncate text-lg font-bold text-neutral-50">
                  {{ deviceInfo.device_name }}
                </text>
                <text class="mt-1 block text-xs text-neutral-400">
                  {{ deviceInfo.type_name || '未知类型' }} · {{ deviceInfo.room_name }}
                </text>
              </view>
            </view>
            <view class="flex flex-col items-end">
              <uni-tag
                :text="deviceStatusText"
                :type="deviceStatusType"
                size="normal"
                circle
              />
              <text class="mt-2 text-xs text-neutral-500">
                {{ formatTime(deviceInfo.last_update_time) }}
              </text>
            </view>
          </view>
        </view>

        <!-- 智能灯控制面板 -->
        <view
          v-if="deviceTypeId == 7"
          class="mb-4"
        >
          <!-- 开关控制 -->
          <view class="mb-4 rounded-2xl bg-neutral-50 p-5 shadow-lg">
            <view class="mb-5 flex items-center justify-between">
              <view class="flex items-center">
                <base-icon
                  type="smallcircle-filled"
                  size="18"
                  :color="localIsOn ? '#ffd066' : '#a3a3a3'"
                />
                <text class="ml-2 font-semibold text-primary-800">
                  灯光开关
                </text>
              </view>
              <view
                class="flex items-center"
                @click="toggleLight"
              >
                <view
                  class="flex h-8 w-14 items-center rounded-full px-1 transition-all"
                  :style="{ background: localIsOn ? 'linear-gradient(90deg, #ffd066, #e2bc8a)' : '#d4d4d4' }"
                >
                  <view
                    class="size-6 rounded-full bg-white shadow-md transition-all"
                    :style="{ marginLeft: localIsOn ? '22px' : '0px' }"
                  />
                </view>
              </view>
            </view>

            <!-- 亮度调节 -->
            <view class="mb-5">
              <view class="mb-3 flex items-center justify-between">
                <text class="text-sm font-medium text-primary-700">
                  亮度调节
                </text>
                <text class="text-lg font-bold text-secondary-500">
                  {{ localBrightness }}%
                </text>
              </view>
              <view class="relative flex h-10 items-center">
                <view class="relative h-2 w-full rounded-full bg-neutral-200">
                  <view
                    class="h-2 rounded-full"
                    :style="{ width: localBrightness + '%', background: 'linear-gradient(90deg, #ffd066, #e2bc8a)' }"
                  />
                </view>
                <input
                  type="range"
                  :value="localBrightness"
                  min="0"
                  max="100"
                  step="1"
                  class="brightness-slider"
                  @input="onBrightnessInput"
                >
              </view>
            </view>

            <!-- 色温切换 -->
            <view>
              <text class="mb-3 block text-sm font-medium text-primary-700">
                色温模式
              </text>
              <view class="flex gap-3">
                <view
                  v-for="(mode, idx) in colorTempModes"
                  :key="idx"
                  class="flex flex-1 flex-col items-center rounded-xl py-3 transition-all"
                  :class="selectedColorTemp == mode.value ? 'shadow-lg' : 'bg-neutral-100'"
                  :style="selectedColorTemp == mode.value ? { background: mode.activeBg } : {}"
                  @click="selectColorTemp(mode.value)"
                >
                  <base-icon
                    :type="mode.icon"
                    size="22"
                    :color="selectedColorTemp == mode.value ? '#fff' : '#8799ab'"
                  />
                  <text
                    class="mt-1 text-xs"
                    :class="selectedColorTemp == mode.value ? 'text-white font-semibold' : 'text-neutral-500'"
                  >
                    {{ mode.label }}
                  </text>
                </view>
              </view>
            </view>
          </view>

          <!-- 保存按钮 -->
          <view
            class="mb-4 flex items-center justify-center rounded-xl py-3 shadow-lg"
            style="background: linear-gradient(90deg, #ffd066, #e2bc8a);"
            @click="saveLightControl"
          >
            <base-icon
              type="checkmarkempty"
              size="18"
              color="#1b1f24"
            />
            <text class="ml-2 font-bold text-primary-900">
              保存设置
            </text>
          </view>
        </view>

        <!-- 智能插座控制面板 -->
        <view
          v-if="deviceTypeId == 6"
          class="mb-4"
        >
          <view class="mb-4 rounded-2xl bg-neutral-50 p-5 shadow-lg">
            <view class="mb-5 flex items-center justify-between">
              <view class="flex items-center">
                <base-icon
                  type="smallcircle-filled"
                  size="18"
                  :color="localIsOn ? '#ffd066' : '#a3a3a3'"
                />
                <text class="ml-2 font-semibold text-primary-800">
                  插座开关
                </text>
              </view>
              <view
                class="flex items-center"
                @click="toggleSocket"
              >
                <view
                  class="flex h-8 w-14 items-center rounded-full px-1 transition-all"
                  :style="{ background: localIsOn ? 'linear-gradient(90deg, #ffd066, #e2bc8a)' : '#d4d4d4' }"
                >
                  <view
                    class="size-6 rounded-full bg-white shadow-md transition-all"
                    :style="{ marginLeft: localIsOn ? '22px' : '0px' }"
                  />
                </view>
              </view>
            </view>

            <!-- 功率和用电量展示 -->
            <view class="flex gap-3">
              <view
                class="flex flex-1 flex-col items-center rounded-xl p-4"
                style="background: linear-gradient(135deg, rgba(255,208,102,0.1) 0%, rgba(255,208,102,0.05) 100%); border: 1px solid rgba(255,208,102,0.15);"
              >
                <text class="text-xs text-neutral-400">
                  当前功率
                </text>
                <text class="mt-1 text-2xl font-extrabold text-secondary-500">
                  {{ currentPower }}
                </text>
                <text class="mt-1 text-xs text-neutral-400">
                  W
                </text>
              </view>
              <view
                class="flex flex-1 flex-col items-center rounded-xl p-4"
                style="background: linear-gradient(135deg, rgba(105,195,105,0.1) 0%, rgba(105,195,105,0.05) 100%); border: 1px solid rgba(105,195,105,0.15);"
              >
                <text class="text-xs text-neutral-400">
                  今日用电
                </text>
                <text class="mt-1 text-2xl font-extrabold text-success-500">
                  {{ todayEnergy }}
                </text>
                <text class="mt-1 text-xs text-neutral-400">
                  kWh
                </text>
              </view>
            </view>
          </view>

          <view
            class="mb-4 flex items-center justify-center rounded-xl py-3 shadow-lg"
            style="background: linear-gradient(90deg, #ffd066, #e2bc8a);"
            @click="saveSocketControl"
          >
            <base-icon
              type="checkmarkempty"
              size="18"
              color="#1b1f24"
            />
            <text class="ml-2 font-bold text-primary-900">
              保存设置
            </text>
          </view>
        </view>

        <!-- 智能窗帘控制面板 -->
        <view
          v-if="deviceTypeId == 8"
          class="mb-4"
        >
          <view class="mb-4 rounded-2xl bg-neutral-50 p-5 shadow-lg">
            <view class="mb-4 flex items-center justify-between">
              <text class="font-semibold text-primary-800">
                窗帘开合度
              </text>
              <text class="text-xl font-bold text-secondary-500">
                {{ localBrightness }}%
              </text>
            </view>

            <!-- 窗帘可视化 -->
            <view
              class="relative mb-4 flex h-32 w-full items-end justify-center overflow-hidden rounded-xl"
              style="background: linear-gradient(180deg, #e6ecf4 0%, #c9d4e4 100%);"
            >
              <view class="absolute inset-x-0 top-0 h-3 rounded-t-xl bg-primary-600" />
              <view class="flex size-full pt-3">
                <view
                  class="transition-all"
                  :style="{ width: (localBrightness / 2) + '%', background: 'repeating-linear-gradient(90deg, #8799ab 0px, #8799ab 3px, #a5b3c0 3px, #a5b3c0 6px)' }"
                />
                <view class="flex-1" />
                <view
                  class="transition-all"
                  :style="{ width: (localBrightness / 2) + '%', background: 'repeating-linear-gradient(90deg, #a5b3c0 0px, #a5b3c0 3px, #8799ab 3px, #8799ab 6px)' }"
                />
              </view>
            </view>

            <!-- 滑块 -->
            <view class="relative mb-4 flex h-10 items-center">
              <view class="relative h-2 w-full rounded-full bg-neutral-200">
                <view
                  class="h-2 rounded-full"
                  :style="{ width: localBrightness + '%', background: 'linear-gradient(90deg, #6680a3, #3b547c)' }"
                />
              </view>
              <input
                type="range"
                :value="localBrightness"
                min="0"
                max="100"
                step="1"
                class="brightness-slider"
                @input="onCurtainInput"
              >
            </view>

            <!-- 快捷按钮 -->
            <view class="flex gap-3">
              <view
                class="flex flex-1 items-center justify-center rounded-xl py-3"
                :class="localBrightness == 0 ? 'shadow-md' : 'bg-neutral-100'"
                :style="localBrightness == 0 ? { background: 'linear-gradient(135deg, #3b547c, #6680a3)' } : {}"
                @click="setCurtain(0)"
              >
                <text
                  class="text-sm font-semibold"
                  :class="localBrightness == 0 ? 'text-white' : 'text-neutral-500'"
                >
                  全关
                </text>
              </view>
              <view
                class="flex flex-1 items-center justify-center rounded-xl py-3"
                :class="localBrightness == 50 ? 'shadow-md' : 'bg-neutral-100'"
                :style="localBrightness == 50 ? { background: 'linear-gradient(135deg, #3b547c, #6680a3)' } : {}"
                @click="setCurtain(50)"
              >
                <text
                  class="text-sm font-semibold"
                  :class="localBrightness == 50 ? 'text-white' : 'text-neutral-500'"
                >
                  一半
                </text>
              </view>
              <view
                class="flex flex-1 items-center justify-center rounded-xl py-3"
                :class="localBrightness == 100 ? 'shadow-md' : 'bg-neutral-100'"
                :style="localBrightness == 100 ? { background: 'linear-gradient(135deg, #3b547c, #6680a3)' } : {}"
                @click="setCurtain(100)"
              >
                <text
                  class="text-sm font-semibold"
                  :class="localBrightness == 100 ? 'text-white' : 'text-neutral-500'"
                >
                  全开
                </text>
              </view>
            </view>
          </view>

          <view
            class="mb-4 flex items-center justify-center rounded-xl py-3 shadow-lg"
            style="background: linear-gradient(90deg, #ffd066, #e2bc8a);"
            @click="saveCurtainControl"
          >
            <base-icon
              type="checkmarkempty"
              size="18"
              color="#1b1f24"
            />
            <text class="ml-2 font-bold text-primary-900">
              保存设置
            </text>
          </view>
        </view>

        <!-- 智能门锁控制面板 -->
        <view
          v-if="deviceTypeId == 4"
          class="mb-4"
        >
          <view class="mb-4 rounded-2xl bg-neutral-50 p-5 shadow-lg">
            <view class="flex flex-col items-center py-4">
              <view
                class="mb-4 flex size-24 items-center justify-center rounded-full"
                style="background: linear-gradient(135deg, rgba(255,208,102,0.2) 0%, rgba(226,188,138,0.1) 100%); border: 2px solid rgba(255,208,102,0.3);"
              >
                <base-icon
                  type="locked-filled"
                  size="44"
                  color="#e2bc8a"
                />
              </view>
              <text class="mb-1 text-lg font-bold text-primary-800">
                智能门锁
              </text>
              <text class="mb-6 text-xs text-neutral-400">
                点击下方按钮远程开锁
              </text>
              <view
                class="rounded-xl px-10 py-3 shadow-lg"
                style="background: linear-gradient(90deg, #ffd066, #e2bc8a);"
                @click="remoteLock"
              >
                <text class="font-bold text-primary-900">
                  🔓 远程开锁
                </text>
              </view>
            </view>
          </view>

          <!-- 最近开锁记录 -->
          <view class="mb-4 rounded-2xl bg-neutral-50 p-5 shadow-lg">
            <text class="mb-3 block font-semibold text-primary-800">
              最近开锁记录
            </text>
            <view
              v-if="lockLogs.length == 0"
              class="flex flex-col items-center py-6"
            >
              <base-icon
                type="info"
                size="32"
                color="#a3a3a3"
              />
              <text class="mt-2 text-sm text-neutral-400">
                暂无记录
              </text>
            </view>
            <view
              v-for="(log, idx) in lockLogs"
              :key="'lock-' + idx"
              class="flex items-center py-3"
              :class="idx < lockLogs.length - 1 ? 'border-b border-neutral-200' : ''"
            >
              <view class="mr-3 flex size-8 items-center justify-center rounded-full bg-secondary-50">
                <base-icon
                  type="locked"
                  size="16"
                  color="#e2bc8a"
                />
              </view>
              <view class="flex-1">
                <text class="block truncate text-sm text-primary-700">
                  {{ log.action_type || '远程开锁' }}
                </text>
                <text class="text-xs text-neutral-400">
                  {{ log.username || '用户' }}
                </text>
              </view>
              <text class="text-xs text-neutral-400">
                {{ formatTime(log.create_time) }}
              </text>
            </view>
          </view>
        </view>

        <!-- 传感器类设备展示（温度/湿度/烟雾） -->
        <view
          v-if="isSensorDevice"
          class="mb-4"
        >
          <view class="mb-4 rounded-2xl bg-neutral-50 p-5 shadow-lg">
            <view class="flex flex-col items-center py-6">
              <view
                class="mb-4 flex size-28 items-center justify-center rounded-full"
                style="background: linear-gradient(135deg, rgba(105,195,105,0.15) 0%, rgba(105,195,105,0.05) 100%); border: 2px solid rgba(105,195,105,0.2);"
              >
                <text
                  class="font-extrabold text-success-500"
                  style="font-size: 2rem;"
                >
                  {{ deviceInfo.current_value || '--' }}
                </text>
              </view>
              <text class="text-lg font-semibold text-primary-800">
                {{ sensorUnit }}
              </text>
              <text class="mt-1 text-xs text-neutral-400">
                实时数据
              </text>
            </view>
          </view>
        </view>

        <!-- 智能摄像头 -->
        <view
          v-if="deviceTypeId == 5"
          class="mb-4"
        >
          <view class="mb-4 rounded-2xl bg-neutral-50 p-5 shadow-lg">
            <view class="flex flex-col items-center py-6">
              <view
                class="mb-4 flex size-20 items-center justify-center rounded-full"
                style="background: linear-gradient(135deg, rgba(102,128,163,0.15) 0%, rgba(59,84,124,0.1) 100%); border: 2px solid rgba(102,128,163,0.2);"
              >
                <base-icon
                  type="videocam-filled"
                  size="36"
                  color="#6680a3"
                />
              </view>
              <text class="mb-1 text-lg font-bold text-primary-800">
                实时监控
              </text>
              <text class="text-xs text-neutral-400">
                设备{{ deviceInfo.status_name == '在线' ? '运行正常' : '当前离线' }}
              </text>
            </view>
          </view>
        </view>

        <!-- 操作记录 -->
        <view class="mb-4 rounded-2xl bg-neutral-50 p-5 shadow-lg">
          <view class="mb-4 flex items-center justify-between">
            <text class="font-semibold text-primary-800">
              操作记录
            </text>
            <view
              class="flex items-center"
              @click="loadControlLogs"
            >
              <base-icon
                type="refresh"
                size="16"
                color="#8799ab"
              />
              <text class="ml-1 text-xs text-neutral-400">
                刷新
              </text>
            </view>
          </view>

          <view
            v-if="controlLogs.length == 0"
            class="flex flex-col items-center py-8"
          >
            <base-icon
              type="list"
              size="36"
              color="#d4d4d4"
            />
            <text class="mt-3 text-sm text-neutral-400">
              暂无操作记录
            </text>
          </view>

          <view
            v-for="(log, idx) in controlLogs"
            :key="'log-' + idx"
            class="flex items-center py-3"
            :class="idx < controlLogs.length - 1 ? 'border-b border-neutral-200' : ''"
          >
            <view
              class="mr-3 flex size-9 items-center justify-center rounded-lg"
              :style="{ background: getLogIconBg(log.action_type) }"
            >
              <base-icon
                :type="getLogIcon(log.action_type)"
                size="18"
                color="#fff"
              />
            </view>
            <view class="min-w-0 flex-1">
              <text class="block truncate text-sm text-primary-700">
                {{ log.action_type || '操作' }}
              </text>
              <text class="block truncate text-xs text-neutral-400">
                {{ log.action_value || '' }}
              </text>
            </view>
            <text class="ml-2 shrink-0 text-xs text-neutral-400">
              {{ formatTime(log.create_time) }}
            </text>
          </view>

          <!-- 加载更多 -->
          <view
            v-if="logHasMore"
            class="mt-2 flex items-center justify-center py-3"
            @click="loadMoreLogs"
          >
            <text class="text-sm font-medium text-secondary-500">
              加载更多
            </text>
            <base-icon
              type="down"
              size="14"
              color="#e2bc8a"
              class="ml-1"
            />
          </view>
        </view>
      </view>

      <!-- 设备不存在 -->
      <view
        v-if="!isLoading && !deviceInfo"
        class="mt-32 flex flex-col items-center justify-center px-4"
      >
        <base-icon
          type="info-filled"
          size="48"
          color="#a3a3a3"
        />
        <text class="mt-4 text-base text-neutral-400">
          设备信息加载失败
        </text>
        <view
          class="mt-6 rounded-xl px-8 py-3"
          style="background: linear-gradient(90deg, #ffd066, #e2bc8a);"
          @click="goBack"
        >
          <text class="font-bold text-primary-900">
            返回
          </text>
        </view>
      </view>
    </view>
  </base-layout>
</template>

<script setup>
const { proxy } = getCurrentInstance();

const smartDeviceId = ref(null);
const deviceInfo = ref(null);
const isLoading = ref(false);
const currentUserId = ref(null);

const localIsOn = ref(0);
const localBrightness = ref(0);
const selectedColorTemp = ref('warm');

const controlLogs = ref([]);
const lockLogs = ref([]);
const logPage = ref(1);
const logPageSize = ref(10);
const logHasMore = ref(false);

const isSaving = ref(false);

const colorTempModes = ref([
  { value: 'warm', label: '暖光', icon: 'fire', activeBg: 'linear-gradient(135deg, #e2bc8a, #ffd066)' },
  { value: 'neutral', label: '自然光', icon: 'sun', activeBg: 'linear-gradient(135deg, #ffc733, #ffb900)' },
  { value: 'cool', label: '冷光', icon: 'color', activeBg: 'linear-gradient(135deg, #6680a3, #91acca)' },
]);

const deviceTypeId = computed(() => {
  if (!deviceInfo.value) return 0;
  return deviceInfo.value.smart_device_type_enum_smart_device_type_enum_id_1 || 0;
});

const isSensorDevice = computed(() => {
  return [1, 2, 3].includes(deviceTypeId.value);
});

const sensorUnit = computed(() => {
  if (deviceTypeId.value == 1) return '温度 (°C)';
  if (deviceTypeId.value == 2) return '湿度 (%)';
  if (deviceTypeId.value == 3) return '烟雾浓度 (ppm)';
  return '数值';
});

const deviceIcon = computed(() => {
  const map = { 1: 'fire', 2: 'cloud-download', 3: 'sound', 4: 'locked', 5: 'videocam', 6: 'smallcircle-filled', 7: 'color-filled', 8: 'image' };
  return map[deviceTypeId.value] || 'gear';
});

const deviceIconBg = computed(() => {
  const map = {
    1: 'linear-gradient(135deg, rgba(255,102,102,0.2), rgba(255,51,51,0.1))',
    2: 'linear-gradient(135deg, rgba(102,128,163,0.2), rgba(59,84,124,0.1))',
    3: 'linear-gradient(135deg, rgba(255,185,0,0.2), rgba(204,148,0,0.1))',
    4: 'linear-gradient(135deg, rgba(226,188,138,0.2), rgba(184,154,104,0.1))',
    5: 'linear-gradient(135deg, rgba(102,128,163,0.2), rgba(59,84,124,0.1))',
    6: 'linear-gradient(135deg, rgba(105,195,105,0.2), rgba(84,156,84,0.1))',
    7: 'linear-gradient(135deg, rgba(255,208,102,0.2), rgba(226,188,138,0.1))',
    8: 'linear-gradient(135deg, rgba(135,153,171,0.2), rgba(108,122,138,0.1))',
  };
  return map[deviceTypeId.value] || 'linear-gradient(135deg, rgba(135,153,171,0.2), rgba(108,122,138,0.1))';
});

const deviceStatusText = computed(() => {
  if (!deviceInfo.value) return '未知';
  return deviceInfo.value.status_name || '未知';
});

const deviceStatusType = computed(() => {
  if (!deviceInfo.value) return 'default';
  const statusId = deviceInfo.value.smart_device_status_enum_smart_device_status_enum_id_1;
  if (statusId == 1) return 'success';
  if (statusId == 2) return 'warning';
  if (statusId == 3) return 'error';
  return 'default';
});

const currentPower = computed(() => {
  if (!deviceInfo.value || !deviceInfo.value.current_value) return '0';
  return localIsOn.value ? (deviceInfo.value.current_value || 0).toFixed(1) : '0';
});

const todayEnergy = computed(() => {
  if (!deviceInfo.value || !deviceInfo.value.current_value) return '0.0';
  const val = deviceInfo.value.current_value || 0;
  return (val * 0.024).toFixed(1);
});

function formatDate(date, format) {
  if (!format) format = "YYYY-MM-DD HH:mm:ss";
  const pad = function(n) { return String(n).padStart(2, "0"); };
  const map = {
    YYYY: date.getFullYear(),
    MM: pad(date.getMonth() + 1),
    DD: pad(date.getDate()),
    HH: pad(date.getHours()),
    mm: pad(date.getMinutes()),
    ss: pad(date.getSeconds()),
  };
  return format.replace(/YYYY|MM|DD|HH|mm|ss/g, function(match) { return map[match]; });
}

function formatTime(timeStr) {
  if (!timeStr) return '--';
  var d = new Date(timeStr);
  if (isNaN(d.getTime())) return timeStr;
  return formatDate(d, "MM-DD HH:mm");
}

function getLogIcon(actionType) {
  if (!actionType) return 'gear';
  if (actionType.indexOf('开') > -1 || actionType.indexOf('打开') > -1) return 'smallcircle-filled';
  if (actionType.indexOf('关') > -1) return 'closeempty';
  if (actionType.indexOf('亮度') > -1) return 'color-filled';
  if (actionType.indexOf('窗帘') > -1) return 'image';
  if (actionType.indexOf('锁') > -1) return 'locked';
  return 'gear';
}

function getLogIconBg(actionType) {
  if (!actionType) return '#8799ab';
  if (actionType.indexOf('开') > -1 || actionType.indexOf('打开') > -1) return '#69c369';
  if (actionType.indexOf('关') > -1) return '#a3a3a3';
  if (actionType.indexOf('亮度') > -1) return '#ffd066';
  if (actionType.indexOf('窗帘') > -1) return '#6680a3';
  if (actionType.indexOf('锁') > -1) return '#e2bc8a';
  return '#8799ab';
}

onLoad(async (options) => {
  if (options && options.smart_device_id) {
    smartDeviceId.value = Number(options.smart_device_id);
  }
  await initPage();
});

async function initPage() {
  isLoading.value = true;
  const userRes = await proxy.$app.auth.getUser();
  if (userRes.success && userRes.data) {
    currentUserId.value = userRes.data.user_info_id;
  }
  if (smartDeviceId.value) {
    await loadDeviceInfo();
    await loadControlLogs();
    if (deviceTypeId.value == 4) {
      await loadLockLogs();
    }
  }
  isLoading.value = false;
}

async function loadDeviceInfo() {
  const res = await proxy.$app.db.from('smart_home_device').get().eq('smart_device_id', smartDeviceId.value);
  if (res.success && res.data) {
    deviceInfo.value = res.data;
    localIsOn.value = res.data.is_on || 0;
    localBrightness.value = res.data.brightness || 0;
  }
}

async function loadControlLogs() {
  const res = await proxy.$app.db.from('device_control_log').page().page(1, logPageSize.value).eq('smart_home_device_smart_device_id_1', smartDeviceId.value).order('create_time', 'desc');
  if (res.success && res.data) {
    controlLogs.value = res.data.records || [];
    logPage.value = 1;
    logHasMore.value = (res.data.total || 0) > logPageSize.value;
  }
}

async function loadMoreLogs() {
  logPage.value = logPage.value + 1;
  const res = await proxy.$app.db.from('device_control_log').page().page(logPage.value, logPageSize.value).eq('smart_home_device_smart_device_id_1', smartDeviceId.value).order('create_time', 'desc');
  if (res.success && res.data) {
    var newRecords = res.data.records || [];
    controlLogs.value = controlLogs.value.concat(newRecords);
    logHasMore.value = controlLogs.value.length < (res.data.total || 0);
  }
}

async function loadLockLogs() {
  const res = await proxy.$app.db.from('device_control_log').page().page(1, 5).eq('smart_home_device_smart_device_id_1', smartDeviceId.value).order('create_time', 'desc');
  if (res.success && res.data) {
    lockLogs.value = res.data.records || [];
  }
}

async function toggleLight() {
  localIsOn.value = localIsOn.value ? 0 : 1;
}

function onBrightnessInput(e) {
  nextTick(() => {
    localBrightness.value = Number(e.detail.value);
  });
}

function selectColorTemp(val) {
  selectedColorTemp.value = val;
}

async function saveLightControl() {
  if (isSaving.value) return;
  isSaving.value = true;
  proxy.$app.ui.loading.showLoading('保存中...');
  var now = formatDate(new Date());
  await proxy.$app.db.from('smart_home_device').update().set({
    is_on: localIsOn.value,
    brightness: localBrightness.value,
    last_update_time: now,
  }).eq('smart_device_id', smartDeviceId.value);

  await proxy.$app.db.from('device_control_log').insert().values({
    smart_home_device_smart_device_id_1: smartDeviceId.value,
    user_info_user_info_id_1: currentUserId.value,
    action_type: localIsOn.value ? '打开灯光' : '关闭灯光',
    action_value: '亮度:' + localBrightness.value + '% 色温:' + selectedColorTemp.value,
    create_time: now,
  });

  proxy.$app.ui.loading.hideLoading();
  await proxy.$app.ui.toast().level('success').message('灯光设置已保存');
  await loadControlLogs();
  await loadDeviceInfo();
  isSaving.value = false;
}

async function toggleSocket() {
  localIsOn.value = localIsOn.value ? 0 : 1;
}

async function saveSocketControl() {
  if (isSaving.value) return;
  isSaving.value = true;
  proxy.$app.ui.loading.showLoading('保存中...');
  var now = formatDate(new Date());
  await proxy.$app.db.from('smart_home_device').update().set({
    is_on: localIsOn.value,
    last_update_time: now,
  }).eq('smart_device_id', smartDeviceId.value);

  await proxy.$app.db.from('device_control_log').insert().values({
    smart_home_device_smart_device_id_1: smartDeviceId.value,
    user_info_user_info_id_1: currentUserId.value,
    action_type: localIsOn.value ? '打开插座' : '关闭插座',
    action_value: localIsOn.value ? '已通电' : '已断电',
    create_time: now,
  });

  proxy.$app.ui.loading.hideLoading();
  await proxy.$app.ui.toast().level('success').message('插座设置已保存');
  await loadControlLogs();
  await loadDeviceInfo();
  isSaving.value = false;
}

function onCurtainInput(e) {
  nextTick(() => {
    localBrightness.value = Number(e.detail.value);
  });
}

function setCurtain(val) {
  localBrightness.value = val;
}

async function saveCurtainControl() {
  if (isSaving.value) return;
  isSaving.value = true;
  proxy.$app.ui.loading.showLoading('保存中...');
  var now = formatDate(new Date());
  await proxy.$app.db.from('smart_home_device').update().set({
    brightness: localBrightness.value,
    last_update_time: now,
  }).eq('smart_device_id', smartDeviceId.value);

  var actionLabel = '窗帘调节';
  if (localBrightness.value == 0) actionLabel = '窗帘全关';
  if (localBrightness.value == 50) actionLabel = '窗帘半开';
  if (localBrightness.value == 100) actionLabel = '窗帘全开';

  await proxy.$app.db.from('device_control_log').insert().values({
    smart_home_device_smart_device_id_1: smartDeviceId.value,
    user_info_user_info_id_1: currentUserId.value,
    action_type: actionLabel,
    action_value: '开合度:' + localBrightness.value + '%',
    create_time: now,
  });

  proxy.$app.ui.loading.hideLoading();
  await proxy.$app.ui.toast().level('success').message('窗帘设置已保存');
  await loadControlLogs();
  await loadDeviceInfo();
  isSaving.value = false;
}

async function remoteLock() {
  const confirmRes = await proxy.$app.ui.model().title('安全确认').message('确认远程开锁？请确保门外人员安全可信。').confirmText('确认').cancelText('取消');
  if (!confirmRes.confirm) return;

  if (isSaving.value) return;
  isSaving.value = true;
  proxy.$app.ui.loading.showLoading('开锁中...');
  var now = formatDate(new Date());

  await proxy.$app.db.from('smart_home_device').update().set({
    last_update_time: now,
  }).eq('smart_device_id', smartDeviceId.value);

  await proxy.$app.db.from('device_control_log').insert().values({
    smart_home_device_smart_device_id_1: smartDeviceId.value,
    user_info_user_info_id_1: currentUserId.value,
    action_type: '远程开锁',
    action_value: '已开锁',
    create_time: now,
  });

  proxy.$app.ui.loading.hideLoading();
  await proxy.$app.ui.toast().level('success').message('开锁成功');
  await loadLockLogs();
  await loadControlLogs();
  isSaving.value = false;
}

async function goBack() {
  await proxy.$app.router.navigate.back();
}
</script>

<style>
.brightness-slider {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  opacity: 0;
  cursor: pointer;
  -webkit-appearance: none;
  appearance: none;
  margin: 0;
  padding: 0;
}
</style>