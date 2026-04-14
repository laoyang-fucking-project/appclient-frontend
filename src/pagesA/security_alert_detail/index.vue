<template>
  <base-layout>
    <!-- 页面背景 -->
    <view
      class="absolute left-0 top-0 h-screen w-full overflow-hidden"
      style="position: fixed;"
    >
      <view class="absolute inset-0 bg-gradient-to-b from-neutral-900 via-neutral-800 to-primary-900" />
      <view class="absolute -left-10 top-1/4 size-60 rounded-full bg-gradient-to-tr from-secondary-500/10 via-transparent to-transparent blur-3xl" />
      <view class="absolute -right-10 bottom-1/3 size-80 rounded-full bg-gradient-to-tl from-primary-600/5 via-transparent to-transparent blur-3xl" />
      <view class="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-secondary-500/30 to-transparent" />
    </view>

    <!-- 主内容区域 -->
    <view class="relative z-10 p-4">
      <!-- 头部导航 -->
      <view class="mb-6 flex items-center justify-between">
        <view
          class="flex items-center gap-3"
          @click="goBack"
        >
          <base-icon
            type="arrow-left"
            size="24"
            color="#f5c369"
          />
          <text class="text-title font-bold text-white">
            安全预警详情
          </text>
        </view>
        <view
          v-if="isPropertyUser"
          class="flex items-center gap-2"
        >
          <view
            class="rounded-full bg-gradient-to-r from-secondary-500 to-secondary-600 px-3 py-1.5 shadow-md transition-opacity active:opacity-90"
            @click="showEditPopup"
          >
            <text class="text-sm font-semibold text-white">
              编辑
            </text>
          </view>
        </view>
      </view>

      <!-- 加载状态 -->
      <view
        v-if="isLoading"
        class="flex flex-col items-center justify-center py-20"
      >
        <view class="relative mb-4 size-16">
          <view class="absolute inset-0 animate-ping rounded-full border-2 border-secondary-500/30" />
          <view class="absolute inset-2 animate-spin rounded-full border-2 border-secondary-500" />
          <view class="absolute inset-4 rounded-full bg-gradient-to-br from-secondary-500 to-secondary-600" />
        </view>
        <text class="text-sm font-light text-neutral-300">
          正在加载预警详情...
        </text>
      </view>

      <!-- 预警详情卡片 -->
      <view
        v-else-if="alertDetail"
        class="space-y-4"
      >
        <!-- 预警状态卡片 -->
        <view class="rounded-2xl border border-neutral-700 bg-neutral-800 bg-opacity-70 p-5 shadow-2xl backdrop-blur-md">
          <view class="mb-4 flex items-center justify-between">
            <view class="flex items-center gap-2">
              <view
                class="size-3 rounded-full"
                :class="getAlertLevelColor(alertDetail.alert_level_enum_alert_level_enum_id_1)"
              />
              <text class="text-subtitle font-bold text-white">
                预警状态
              </text>
            </view>
            <view class="rounded-full bg-gradient-to-r from-primary-600 to-primary-700 px-3 py-1 shadow-md">
              <text class="text-xs font-semibold text-white">
                {{ alertDetail.status_name || '未知状态' }}
              </text>
            </view>
          </view>
          
          <view class="grid grid-cols-2 gap-3">
            <view class="space-y-1">
              <text class="text-xs text-neutral-400">
                预警类型
              </text>
              <view class="flex items-center gap-2">
                <base-icon
                  type="fire"
                  size="16"
                  :color="getAlertTypeIcon(alertDetail.alert_type_enum_alert_type_enum_id_1)"
                />
                <text class="text-body font-medium text-white">
                  {{ alertDetail.type_name || '未知类型' }}
                </text>
              </view>
            </view>
            
            <view class="space-y-1">
              <text class="text-xs text-neutral-400">
                预警等级
              </text>
              <view class="flex items-center gap-2">
                <base-icon
                  type="flag"
                  size="16"
                  :color="getAlertLevelColor(alertDetail.alert_level_enum_alert_level_enum_id_1)"
                />
                <text class="text-body font-medium text-white">
                  {{ alertDetail.level_name || '未知等级' }}
                </text>
              </view>
            </view>
          </view>
        </view>

        <!-- 基本信息卡片 -->
        <view class="rounded-2xl border border-neutral-700 bg-neutral-800 bg-opacity-70 p-5 shadow-2xl backdrop-blur-md">
          <view class="mb-4 flex items-center gap-2">
            <base-icon
              type="info"
              size="20"
              color="#f5c369"
            />
            <text class="text-subtitle font-bold text-white">
              基本信息
            </text>
          </view>
          
          <view class="space-y-3">
            <view class="flex items-start gap-3">
              <base-icon
                type="calendar"
                size="16"
                color="#a3a3a3"
              />
              <view class="flex-1">
                <text class="text-xs text-neutral-400">
                  上报时间
                </text>
                <text class="mt-1 block text-body text-white">
                  {{ formatDate(alertDetail.create_time) || '未知时间' }}
                </text>
              </view>
            </view>
            
            <view class="flex items-start gap-3">
              <base-icon
                type="person"
                size="16"
                color="#a3a3a3"
              />
              <view class="flex-1">
                <text class="text-xs text-neutral-400">
                  上报用户
                </text>
                <text class="mt-1 block text-body text-white">
                  {{ alertDetail.phone_number || '未知用户' }}
                </text>
              </view>
            </view>
          </view>
        </view>

        <!-- 预警描述卡片 -->
        <view class="rounded-2xl border border-neutral-700 bg-neutral-800 bg-opacity-70 p-5 shadow-2xl backdrop-blur-md">
          <view class="mb-4 flex items-center gap-2">
            <base-icon
              type="chatbubble"
              size="20"
              color="#f5c369"
            />
            <text class="text-subtitle font-bold text-white">
              预警描述
            </text>
          </view>
          
          <view class="min-h-[100px] rounded-xl bg-neutral-900/50 p-4">
            <text class="text-body leading-relaxed text-neutral-300">
              {{ alertDetail.description || '暂无详细描述' }}
            </text>
          </view>
        </view>

        <!-- 处理进度卡片 -->
        <view class="rounded-2xl border border-neutral-700 bg-neutral-800 bg-opacity-70 p-5 shadow-2xl backdrop-blur-md">
          <view class="mb-4 flex items-center justify-between">
            <view class="flex items-center gap-2">
              <base-icon
                type="refresh"
                size="20"
                color="#f5c369"
              />
              <text class="text-subtitle font-bold text-white">
                处理进度
              </text>
            </view>
            <view class="text-xs text-neutral-400">
              最后更新: {{ formatDate(alertDetail.create_time) || '未知' }}
            </view>
          </view>
          
          <view class="space-y-3">
            <!-- 进度条 -->
            <view class="relative h-2 overflow-hidden rounded-full bg-neutral-700">
              <view
                class="absolute left-0 top-0 h-full rounded-full bg-gradient-to-r from-secondary-500 to-secondary-600 transition-all duration-500" 
                :style="{ width: getProgressWidth(alertDetail.alert_status_enum_alert_status_enum_id_1) }"
              />
            </view>
            
            <!-- 进度状态 -->
            <view class="flex justify-between">
              <view class="text-center">
                <view
                  class="mx-auto mb-1 size-3 rounded-full"
                  :class="alertDetail.alert_status_enum_alert_status_enum_id_1 >= 1 ? 'bg-secondary-500' : 'bg-neutral-600'"
                />
                <text
                  class="text-xs"
                  :class="alertDetail.alert_status_enum_alert_status_enum_id_1 >= 1 ? 'text-secondary-500' : 'text-neutral-500'"
                >
                  待处理
                </text>
              </view>
              <view class="text-center">
                <view
                  class="mx-auto mb-1 size-3 rounded-full"
                  :class="alertDetail.alert_status_enum_alert_status_enum_id_1 >= 2 ? 'bg-secondary-500' : 'bg-neutral-600'"
                />
                <text
                  class="text-xs"
                  :class="alertDetail.alert_status_enum_alert_status_enum_id_1 >= 2 ? 'text-secondary-500' : 'text-neutral-500'"
                >
                  处理中
                </text>
              </view>
              <view class="text-center">
                <view
                  class="mx-auto mb-1 size-3 rounded-full"
                  :class="alertDetail.alert_status_enum_alert_status_enum_id_1 >= 3 ? 'bg-secondary-500' : 'bg-neutral-600'"
                />
                <text
                  class="text-xs"
                  :class="alertDetail.alert_status_enum_alert_status_enum_id_1 >= 3 ? 'text-secondary-500' : 'text-neutral-500'"
                >
                  已处理
                </text>
              </view>
            </view>
            
            <!-- 进度详情 -->
            <view class="mt-4 rounded-xl bg-neutral-900/50 p-4">
              <text class="text-body text-neutral-300">
                {{ alertDetail.process_progress || '暂无处理进度' }}
              </text>
            </view>
          </view>
        </view>

        <!-- 安全提示 -->
        <view class="rounded-2xl border border-primary-600/30 bg-gradient-to-r from-primary-700/30 to-primary-800/30 p-5 shadow-2xl backdrop-blur-md">
          <view class="mb-3 flex items-center gap-3">
            <base-icon
              type="headphones"
              size="20"
              color="#69c369"
            />
            <text class="text-subtitle font-bold text-white">
              安全提示
            </text>
          </view>
          <text class="text-body text-neutral-300">
            社区安全，人人有责。如遇紧急情况，请立即联系物业或拨打紧急电话。我们致力于为您提供安全、舒适的居住环境。
          </text>
        </view>
      </view>

      <!-- 空状态 -->
      <view
        v-else
        class="flex flex-col items-center justify-center py-20"
      >
        <base-icon
          type="info"
          size="48"
          color="#737373"
        />
        <text class="mt-4 text-body text-neutral-400">
          未找到预警信息
        </text>
        <view
          class="mt-6 rounded-full bg-gradient-to-r from-primary-600 to-primary-700 px-6 py-3 shadow-md transition-opacity active:opacity-90"
          @click="goBack"
        >
          <text class="text-sm font-semibold text-white">
            返回列表
          </text>
        </view>
      </view>
    </view>

    <!-- 编辑弹窗 -->
    <uni-popup
      ref="editPopupRef"
      type="center"
    >
      <view class="w-80 rounded-2xl border border-neutral-700 bg-neutral-800 bg-opacity-90 p-5 shadow-2xl backdrop-blur-md">
        <view class="mb-4 flex items-center justify-between">
          <text class="text-subtitle font-bold text-white">
            编辑处理进度
          </text>
          <base-icon
            type="close"
            size="20"
            color="#a3a3a3"
            @click="closeEditPopup"
          />
        </view>
        
        <uni-forms
          label-position="top"
          label-width="100%"
        >
          <!-- 预警状态 -->
          <uni-forms-item
            label="预警状态"
            name="status"
          >
            <uni-data-select
              v-model="editForm.status"
              :localdata="statusOptions"
              placeholder="请选择状态"
              clear
              placement="bottom"
              class="box-border"
            />
          </uni-forms-item>
          
          <!-- 处理进度 -->
          <uni-forms-item
            label="处理进度"
            name="progress"
          >
            <uni-easyinput
              v-model="editForm.progress"
              type="textarea"
              placeholder="请输入处理进度..."
              clearable
              maxlength="-1"
              class="box-border"
              @input="handleProgressInput"
            />
          </uni-forms-item>
        </uni-forms>
        
        <view class="mt-6 flex gap-3">
          <view
            class="flex-1 rounded-xl bg-gradient-to-r from-neutral-700 to-neutral-600 shadow-md transition-opacity active:opacity-90"
            @click="closeEditPopup"
          >
            <text class="block py-3 text-center text-body font-medium text-white">
              取消
            </text>
          </view>
          <view
            class="flex-1 rounded-xl bg-gradient-to-r from-secondary-500 to-secondary-600 shadow-md transition-opacity active:opacity-90"
            @click="saveEdit"
          >
            <text class="block py-3 text-center text-body font-medium text-white">
              保存
            </text>
          </view>
        </view>
      </view>
    </uni-popup>
  </base-layout>
</template>

<script setup>
const { proxy } = getCurrentInstance();

// 响应式数据
const isLoading = ref(false);
const alertDetail = ref(null);
const isPropertyUser = ref(false);
const securityAlertId = ref(null);

// 编辑表单
const editForm = reactive({
  status: null,
  progress: '',
});

// 弹窗引用
const editPopupRef = ref(null);

// 状态选项
const statusOptions = ref([
  { value: 1, text: '待处理' },
  { value: 2, text: '处理中' },
  { value: 3, text: '已处理' },
]);

// 页面加载
onLoad(async (options) => {
  if (options.security_alert_id) {
    securityAlertId.value = options.security_alert_id;
    await loadAlertDetail();
    await checkUserRole();
  } else {
    await proxy.$app.ui.toast().level('error').duration(3000).message('缺少预警ID参数');
    setTimeout(() => {
      goBack();
    }, 1500);
  }
});

// 加载预警详情
async function loadAlertDetail() {
  isLoading.value = true;
  try {
    const result = await proxy.$app.db.from('security_alert').get().eq('security_alert_id', parseInt(securityAlertId.value));
    
    if (result.success && result.data) {
      alertDetail.value = result.data;
      // 初始化编辑表单
      editForm.status = alertDetail.value.alert_status_enum_alert_status_enum_id_1;
      editForm.progress = alertDetail.value.process_progress || '';
    } else {
      await proxy.$app.ui.toast().level('error').duration(3000).message('加载预警详情失败');
    }
  } catch (error) {
    console.error('加载预警详情出错:', error);
    await proxy.$app.ui.toast().level('error').duration(3000).message('加载失败，请重试');
  } finally {
    isLoading.value = false;
  }
}

// 检查用户角色
async function checkUserRole() {
  try {
    const userRes = await proxy.$app.auth.getUser();
    if (userRes.success && userRes.data) {
      // 根据角色判断是否为物业人员（假设role_name为"物业"）
      isPropertyUser.value = userRes.data.role_name == '物业';
    }
  } catch (error) {
    console.error('获取用户信息出错:', error);
    isPropertyUser.value = false;
  }
}

// 获取预警等级颜色
function getAlertLevelColor(levelId) {
  switch (levelId) {
    case 1: return 'bg-success-500'; // 低
    case 2: return 'bg-warning-500'; // 中
    case 3: return 'bg-danger-500';  // 高
    default: return 'bg-neutral-500';
  }
}

// 获取预警类型图标颜色
function getAlertTypeIcon(typeId) {
  switch (typeId) {
    case 1: return '#ff0000'; // 火情
    case 2: return '#ffb900'; // 燃气
    default: return '#f5c369';
  }
}

// 获取进度条宽度
function getProgressWidth(statusId) {
  switch (statusId) {
    case 1: return '33%';
    case 2: return '66%';
    case 3: return '100%';
    default: return '0%';
  }
}

// 格式化日期
function formatDate(dateString) {
  if (!dateString) return '';
  const date = new Date(dateString);
  const pad = n => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

// 处理进度输入
function handleProgressInput() {
  nextTick(() => {
    // 输入处理逻辑
  });
}

// 显示编辑弹窗
function showEditPopup() {
  if (editPopupRef.value) {
    editPopupRef.value.open();
  }
}

// 关闭编辑弹窗
function closeEditPopup() {
  if (editPopupRef.value) {
    editPopupRef.value.close();
  }
}

// 保存编辑
async function saveEdit() {
  if (!editForm.status) {
    await proxy.$app.ui.toast().level('warning').duration(3000).message('请选择预警状态');
    return;
  }

  if (!editForm.progress.trim()) {
    await proxy.$app.ui.toast().level('warning').duration(3000).message('请输入处理进度');
    return;
  }

  const loadingToast = proxy.$app.ui.loading.showLoading('保存中...');
  
  try {
    const updateData = {
      alert_status_enum_alert_status_enum_id_1: editForm.status,
      process_progress: editForm.progress.trim(),
    };

    const result = await proxy.$app.db.from('security_alert').update().set(updateData).eq('security_alert_id', parseInt(securityAlertId.value));
    
    if (result.success) {
      await proxy.$app.ui.toast().level('success').duration(3000).message('更新成功');
      closeEditPopup();
      await loadAlertDetail(); // 重新加载数据
    } else {
      await proxy.$app.ui.toast().level('error').duration(3000).message('更新失败');
    }
  } catch (error) {
    console.error('保存编辑出错:', error);
    await proxy.$app.ui.toast().level('error').duration(3000).message('保存失败，请重试');
  } finally {
    proxy.$app.ui.loading.hideLoading();
  }
}

// 返回上一页
async function goBack() {
  await proxy.$app.router.navigate.back();
}
</script>

<style>
/* 表单样式穿透 */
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

::v-deep .uni-forms-item__label {
  color: #f5c369 !important;
  letter-spacing: 0.5px;
  font-weight: 600;
  margin-bottom: 8px !important;
}

::v-deep .uni-data-select {
  border: none !important;
}

::v-deep .uni-data-select__input {
  background-color: rgba(26, 26, 26, 0.8) !important;
  border: 1px solid rgba(245, 195, 105, 0.3) !important;
  border-radius: 12px !important;
  color: #f5f5f5 !important;
  padding: 8px 12px !important;
}

::v-deep .uni-data-select__input-text {
  color: #f5f5f5 !important;
}

::v-deep .uni-data-select__input-placeholder {
  color: #a3a3a3 !important;
}

::v-deep .uni-data-select__selector {
  background-color: #262626 !important;
  border: 1px solid #404040 !important;
  border-radius: 12px !important;
}

::v-deep .uni-data-select__selector-item {
  color: #f5f5f5 !important;
  border-bottom: 1px solid #404040 !important;
}

::v-deep .uni-data-select__selector-item:hover {
  background-color: #404040 !important;
}

/* 按钮点击效果 */
.active\:opacity-90:active {
  opacity: 0.9;
}

.transition-opacity {
  transition: opacity 0.2s ease;
}

/* 动画效果 */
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

/* 文本截断 */
.line-clamp-2 {
  overflow: hidden;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}

.leading-relaxed {
  line-height: 1.625;
}
</style>