<template>
  <base-layout>
    <!-- 页面背景 -->
    <view
      class="absolute left-0 top-0 h-screen w-full overflow-hidden"
      style="position: fixed;"
    >
      <view class="absolute inset-0 bg-gradient-to-b from-tech-blue-50 via-tech-blue-100 to-tech-blue-50" />
    </view>

    <!-- 自定义loading -->
    <view
      v-if="loading"
      class="fixed inset-0 z-50 flex items-center justify-center bg-tech-blue-50/90 backdrop-blur-md"
    >
      <view class="flex flex-col items-center">
        <view class="relative mb-4 size-20">
          <view class="absolute inset-0 animate-ping rounded-full border-2 border-tech-blue-500/30" />
          <view class="absolute inset-2 animate-spin rounded-full border-2 border-tech-blue-500" />
          <view class="absolute inset-4 rounded-full bg-gradient-to-br from-tech-blue-500 to-tech-blue-600" />
        </view>
        <text class="text-sm font-light tracking-wider text-tech-blue-600">
          加载中...
        </text>
        <text class="mt-1 text-xs text-tech-blue-500">
          智慧社区，服务至上
        </text>
      </view>
    </view>

    <!-- 页面内容 -->
    <scroll-view
      scroll-y
      class="relative z-10 box-border h-screen p-4"
      :refresher-triggered="refreshing"
      refresher-enabled
      @refresherrefresh="onRefresh"
    >
      <!-- 返回按钮 -->
      <view class="mb-6 flex items-center">
        <view
          class="flex size-10 items-center justify-center rounded-full border border-tech-blue-500 bg-white backdrop-blur-sm transition-opacity active:opacity-80"
          @click="goBack"
        >
          <base-icon
            type="left"
            size="20"
            color="#1890FF"
          />
        </view>
        <text class="ml-3 text-title font-bold text-tech-blue-700">
          物业请求详情
        </text>
      </view>

      <!-- 请求卡片 -->
      <view
        v-if="requestDetail"
        class="mb-6 overflow-hidden rounded-2xl border border-tech-blue-200 bg-white shadow-2xl"
      >
        <!-- 头部装饰 -->
        <view class="h-2 bg-gradient-to-r from-tech-blue-500 via-tech-blue-400 to-tech-blue-500" />
        
        <!-- 内容区域 -->
        <view class="p-5">
          <!-- 标题区域 -->
          <view class="mb-6 flex items-start justify-between">
            <view class="flex-1">
              <view class="mb-2 flex items-center gap-2">
                <base-icon
                  type="gear-filled"
                  size="20"
                  color="#1890FF"
                />
                <text class="text-subtitle font-semibold text-tech-blue-700">
                  服务请求
                </text>
              </view>
              <text class="text-hero font-bold leading-tight text-tech-blue-700">
                {{ requestDetail.request_type_enum_request_type_enum_id_1_type_name || '物业报修' }}
              </text>
            </view>
            <view class="shrink-0">
              <view
                :class="[
                  'rounded-full px-4 py-2 text-xs font-bold',
                  statusColorClass
                ]"
              >
                {{ requestDetail.request_status_enum_request_status_enum_id_1_status_name || '待处理' }}
              </view>
            </view>
          </view>

          <!-- 信息卡片 -->
          <view class="space-y-4">
            <!-- 申请时间 -->
            <view class="rounded-xl border border-tech-blue-200 bg-tech-blue-50 p-4">
              <view class="mb-2 flex items-center gap-2">
                <base-icon
                  type="calendar-filled"
                  size="16"
                  color="#1890FF"
                />
                <text class="text-caption text-tech-blue-500">
                  申请时间
                </text>
              </view>
              <text class="text-body text-tech-blue-700">
                {{ formatDate(requestDetail.create_time) || '2024-06-01 11:00:00' }}
              </text>
            </view>

            <!-- 申请用户 -->
            <view class="rounded-xl border border-tech-blue-200 bg-tech-blue-50 p-4">
              <view class="mb-2 flex items-center gap-2">
                <base-icon
                  type="person-filled"
                  size="16"
                  color="#1890FF"
                />
                <text class="text-caption text-tech-blue-500">
                  申请用户
                </text>
              </view>
              <text class="text-body text-tech-blue-700">
                {{ requestDetail.user_info_user_info_id_1_phone_number || '13800000000' }}
              </text>
            </view>

            <!-- 处理进度 -->
            <view class="rounded-xl border border-tech-blue-200 bg-tech-blue-50 p-4">
              <view class="mb-2 flex items-center justify-between">
                <view class="flex items-center gap-2">
                  <base-icon
                    type="refresh-filled"
                    size="16"
                    color="#1890FF"
                  />
                  <text class="text-caption text-tech-blue-500">
                    处理进度
                  </text>
                </view>
              </view>
              <text class="text-body text-tech-blue-700">
                {{ requestDetail.process_progress || '暂无处理进度' }}
              </text>
            </view>

            <!-- 请求详情 -->
            <view class="rounded-xl border border-tech-blue-200 bg-tech-blue-50 p-4">
              <view class="mb-2 flex items-center gap-2">
                <base-icon
                  type="info-filled"
                  size="16"
                  color="#1890FF"
                />
                <text class="text-caption text-tech-blue-500">
                  请求详情
                </text>
              </view>
              <text class="text-body leading-relaxed text-tech-blue-700">
                {{ requestDetail.description || '电梯故障，急需维修' }}
              </text>
            </view>
          </view>

          <!-- 状态更新区域（仅物业角色可见） -->
          <view
            v-if="isPropertyRole"
            class="mt-6 border-t border-tech-blue-200 pt-6"
          >
            <text class="mb-4 block text-subtitle font-semibold text-tech-blue-700">
              状态更新
            </text>
            <uni-forms
              label-position="top"
              label-width="100%"
            >
              <!-- 状态选择 -->
              <uni-forms-item
                name="status"
                label="请求状态"
              >
                <uni-data-select
                  v-model="editForm.request_status_enum_request_status_enum_id_1"
                  :localdata="statusOptions"
                  placeholder="请选择状态"
                  clear
                  placement="bottom"
                  class="box-border"
                />
              </uni-forms-item>

              <!-- 处理进度 -->
              <uni-forms-item
                name="progress"
                label="处理进度"
              >
                <uni-easyinput
                  v-model="editForm.process_progress"
                  type="textarea"
                  placeholder="请输入处理进度..."
                  clearable
                  maxlength="-1"
                  class="box-border"
                  @input="handleProgressInput"
                />
              </uni-forms-item>
            </uni-forms>

            <!-- 保存按钮 -->
            <button
              class="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-tech-blue-500 to-tech-blue-600 py-4 font-semibold text-white shadow-lg transition-opacity active:opacity-90 border-none"
              @click="saveProgress"
            >
              <base-icon
                type="checkmarkempty"
                size="18"
                color="#ffffff"
              />
              <text>保存</text>
            </button>
          </view>
        </view>
      </view>

      <!-- 空状态 -->
      <view
        v-else-if="!loading"
        class="flex flex-col items-center justify-center py-20"
      >
        <view class="mb-6 flex size-24 items-center justify-center rounded-full border border-tech-blue-200 bg-white">
          <base-icon
            type="help-filled"
            size="40"
            color="#1890FF"
          />
        </view>
        <text class="mb-2 text-body text-tech-blue-600">
          未找到请求详情
        </text>
        <text class="text-caption text-tech-blue-500">
          请检查请求ID是否正确
        </text>
        <view
          class="mt-6 rounded-full border border-tech-blue-500 bg-white px-6 py-3 transition-opacity active:opacity-80"
          @click="goBack"
        >
          <text class="text-body text-tech-blue-600">
            返回列表
          </text>
        </view>
      </view>
    </scroll-view>
  </base-layout>
</template>

<script setup>
const { proxy } = getCurrentInstance();

// 响应式数据
const loading = ref(false);
const refreshing = ref(false);
const requestDetail = ref(null);
const editForm = ref({
  request_status_enum_request_status_enum_id_1: null,
  process_progress: '',
});
const currentUser = ref(null);

// 状态选项
const statusOptions = ref([
  { value: 1, text: '待处理' },
  { value: 2, text: '处理中' },
  { value: 3, text: '已完成' },
]);

// 计算属性：状态颜色
const statusColorClass = computed(() => {
  const status = requestDetail.value?.request_status_enum_request_status_enum_id_1_status_name;
  switch (status) {
    case '待处理':
      return 'bg-warning-500/20 text-warning-500 border border-warning-500/30';
    case '处理中':
      return 'bg-primary-500/20 text-primary-500 border border-primary-500/30';
    case '已完成':
      return 'bg-success-500/20 text-success-500 border border-success-500/30';
    default:
      return 'bg-neutral-500/20 text-neutral-500 border border-neutral-500/30';
  }
});

// 计算属性：是否为物业角色
const isPropertyRole = computed(() => {
  return currentUser.value?.role_enum_role_enum_id_1 === 2;
});

// 页面加载
onLoad(async (options) => {
  // 获取当前用户信息
  try {
    const userRes = await proxy.$app.auth.getUser();
    if (userRes.success) {
      currentUser.value = userRes.data;
    }
  } catch (error) {
    console.error('获取用户信息失败:', error);
  }

  const requestId = options.property_service_request_id;
  if (requestId) {
    await loadRequestDetail(requestId);
  } else {
    await proxy.$app.ui.toast().level('error').duration(3000).message('请求ID无效');
    setTimeout(() => {
      goBack();
    }, 1500);
  }
});

// 加载请求详情
const loadRequestDetail = async (requestId) => {
  loading.value = true;
  try {
    const result = await proxy.$app.db.from('property_service_request').get().eq('property_service_request_id', requestId);
    if (result.success && result.data) {
      requestDetail.value = result.data;
      // 初始化编辑表单
      editForm.value.request_status_enum_request_status_enum_id_1 = requestDetail.value.request_status_enum_request_status_enum_id_1;
      editForm.value.process_progress = requestDetail.value.process_progress || '';
    } else {
      await proxy.$app.ui.toast().level('error').duration(3000).message('加载请求详情失败');
    }
  } finally {
    loading.value = false;
    refreshing.value = false;
  }
};

// 下拉刷新
const onRefresh = async () => {
  refreshing.value = true;
  if (requestDetail.value?.property_service_request_id) {
    await loadRequestDetail(requestDetail.value.property_service_request_id);
  }
};

// 处理进度输入
const handleProgressInput = () => {
  nextTick(() => {
    // 输入处理逻辑
  });
};

// 保存进度
const saveProgress = async () => {
  // 表单验证
  if (!editForm.value.request_status_enum_request_status_enum_id_1) {
    await proxy.$app.ui.toast().level('error').duration(3000).message('请选择请求状态');
    return;
  }

  if (!editForm.value.process_progress?.trim()) {
    await proxy.$app.ui.toast().level('error').duration(3000).message('请输入处理进度');
    return;
  }

  loading.value = true;
  try {
    const updateData = {
      request_status_enum_request_status_enum_id_1: editForm.value.request_status_enum_request_status_enum_id_1,
      process_progress: editForm.value.process_progress.trim(),
    };

    const result = await proxy.$app.db.from('property_service_request')
      .update()
      .set(updateData)
      .eq('property_service_request_id', requestDetail.value.property_service_request_id);

    if (result.success) {
      await proxy.$app.ui.toast().level('success').duration(3000).message('保存成功');
      // 重新加载数据
      await loadRequestDetail(requestDetail.value.property_service_request_id);
    } else {
      await proxy.$app.ui.toast().level('error').duration(3000).message('保存失败');
    }
  } finally {
    loading.value = false;
  }
};

// 返回上一页
const goBack = async () => {
  await proxy.$app.router.navigate.back();
};

// 日期格式化函数
const formatDate = (dateString) => {
  if (!dateString) return '';
  const date = new Date(dateString);
  const pad = n => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
};
</script>

<style>
/* 输入框样式穿透 */
::v-deep .uni-easyinput__content {
  background-color: rgba(230, 247, 255, 0.8) !important;
  border: 1px solid rgba(24, 144, 255, 0.3) !important;
  border-radius: 12px !important;
  color: #0050B3 !important;
}

::v-deep .uni-easyinput__content-input {
  background-color: transparent !important;
  color: #0050B3 !important;
  border-radius: 12px !important;
}

::v-deep .uni-easyinput__placeholder {
  color: #40A9FF !important;
}

::v-deep .uni-easyinput__content.input-focus {
  border-color: #1890FF !important;
  box-shadow: 0 0 0 2px rgba(24, 144, 255, 0.2) !important;
  background: rgba(186, 231, 255, 0.9) !important;
}

/* 表单标签 */
::v-deep .uni-forms-item__label {
  color: #0050B3 !important;
  letter-spacing: 0.5px;
  font-weight: 600;
}

/* 下拉选择器样式 */
::v-deep .uni-data-select {
  background-color: rgba(230, 247, 255, 0.8) !important;
  border: 1px solid rgba(24, 144, 255, 0.3) !important;
  border-radius: 12px !important;
}

::v-deep .uni-data-select__input {
  color: #0050B3 !important;
}

::v-deep .uni-data-select__placeholder {
  color: #40A9FF !important;
}

::v-deep .uni-data-select__selector {
  background-color: rgba(255, 255, 255, 0.95) !important;
  border: 1px solid rgba(24, 144, 255, 0.3) !important;
  border-radius: 12px !important;
}

::v-deep .uni-data-select__selector-item {
  color: #0050B3 !important;
}

::v-deep .uni-data-select__selector-item:hover {
  background-color: rgba(24, 144, 255, 0.1) !important;
}

/* 弹窗动画 */
.uni-popup__wrapper {
  animation: popupFadeIn 0.3s ease-out;
}

@keyframes popupFadeIn {
  from {
    opacity: 0;
    transform: scale(0.95);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

/* 卡片悬停效果 */
.active-scale:active {
  transform: scale(0.98);
  transition: transform 0.1s ease;
}

/* 滚动条样式 */
::-webkit-scrollbar {
  width: 4px;
}

::-webkit-scrollbar-track {
  background: rgba(186, 231, 255, 0.3);
  border-radius: 2px;
}

::-webkit-scrollbar-thumb {
  background: rgba(24, 144, 255, 0.5);
  border-radius: 2px;
}

::-webkit-scrollbar-thumb:hover {
  background: rgba(24, 144, 255, 0.7);
}
</style>