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
          加载中...
        </text>
        <text class="mt-1 text-xs text-neutral-500">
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
          class="flex size-10 items-center justify-center rounded-full border border-neutral-700 bg-neutral-800/80 backdrop-blur-sm transition-opacity active:opacity-80"
          @click="goBack"
        >
          <base-icon
            type="left"
            size="20"
            color="#f5c369"
          />
        </view>
        <text class="ml-3 text-title font-bold text-white">
          物业请求详情
        </text>
      </view>

      <!-- 请求卡片 -->
      <view
        v-if="requestDetail"
        class="mb-6 overflow-hidden rounded-2xl border border-neutral-700 bg-neutral-800/80 shadow-2xl backdrop-blur-md"
      >
        <!-- 头部装饰 -->
        <view class="h-2 bg-gradient-to-r from-secondary-500 via-primary-500 to-secondary-500" />
        
        <!-- 内容区域 -->
        <view class="p-5">
          <!-- 标题区域 -->
          <view class="mb-6 flex items-start justify-between">
            <view class="flex-1">
              <view class="mb-2 flex items-center gap-2">
                <base-icon
                  type="gear-filled"
                  size="20"
                  color="#f5c369"
                />
                <text class="text-subtitle font-semibold text-white">
                  服务请求
                </text>
              </view>
              <text class="text-hero font-bold leading-tight text-white">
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
            <view class="rounded-xl border border-neutral-700 bg-neutral-900/60 p-4">
              <view class="mb-2 flex items-center gap-2">
                <base-icon
                  type="calendar-filled"
                  size="16"
                  color="#a3a3a3"
                />
                <text class="text-caption text-neutral-400">
                  申请时间
                </text>
              </view>
              <text class="text-body text-white">
                {{ formatDate(requestDetail.create_time) || '2024-06-01 11:00:00' }}
              </text>
            </view>

            <!-- 申请用户 -->
            <view class="rounded-xl border border-neutral-700 bg-neutral-900/60 p-4">
              <view class="mb-2 flex items-center gap-2">
                <base-icon
                  type="person-filled"
                  size="16"
                  color="#a3a3a3"
                />
                <text class="text-caption text-neutral-400">
                  申请用户
                </text>
              </view>
              <text class="text-body text-white">
                {{ requestDetail.user_info_user_info_id_1_phone_number || '13800000000' }}
              </text>
            </view>

            <!-- 处理进度 -->
            <view class="rounded-xl border border-neutral-700 bg-neutral-900/60 p-4">
              <view class="mb-2 flex items-center justify-between">
                <view class="flex items-center gap-2">
                  <base-icon
                    type="refresh-filled"
                    size="16"
                    color="#a3a3a3"
                  />
                  <text class="text-caption text-neutral-400">
                    处理进度
                  </text>
                </view>
                <text class="text-caption font-medium text-secondary-500">
                  {{ requestDetail.process_progress ? '已更新' : '待更新' }}
                </text>
              </view>
              <text class="text-body text-white">
                {{ requestDetail.process_progress || '等待物业人员处理' }}
              </text>
            </view>

            <!-- 请求详情 -->
            <view class="rounded-xl border border-neutral-700 bg-neutral-900/60 p-4">
              <view class="mb-2 flex items-center gap-2">
                <base-icon
                  type="info-filled"
                  size="16"
                  color="#a3a3a3"
                />
                <text class="text-caption text-neutral-400">
                  请求详情
                </text>
              </view>
              <text class="text-body leading-relaxed text-white">
                {{ requestDetail.description || '电梯故障，急需维修' }}
              </text>
            </view>
          </view>

          <!-- 操作按钮 -->
          <view class="mt-8 border-t border-neutral-700 pt-6">
            <view
              class="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-secondary-500 to-secondary-600 py-4 font-semibold text-white shadow-lg transition-opacity active:opacity-90"
              @click="openEditPopup"
            >
              <base-icon
                type="compose"
                size="18"
                color="#ffffff"
              />
              <text>更新处理进度</text>
            </view>
          </view>
        </view>
      </view>

      <!-- 空状态 -->
      <view
        v-else-if="!loading"
        class="flex flex-col items-center justify-center py-20"
      >
        <view class="mb-6 flex size-24 items-center justify-center rounded-full border border-neutral-700 bg-neutral-800/80 backdrop-blur-sm">
          <base-icon
            type="help-filled"
            size="40"
            color="#737373"
          />
        </view>
        <text class="mb-2 text-body text-neutral-400">
          未找到请求详情
        </text>
        <text class="text-caption text-neutral-500">
          请检查请求ID是否正确
        </text>
        <view
          class="mt-6 rounded-full border border-neutral-700 bg-neutral-800/80 px-6 py-3 backdrop-blur-sm transition-opacity active:opacity-80"
          @click="goBack"
        >
          <text class="text-body text-white">
            返回列表
          </text>
        </view>
      </view>
    </scroll-view>

    <!-- 编辑弹窗 -->
    <uni-popup
      ref="editPopupRef"
      type="center"
    >
      <view class="w-80 rounded-2xl border border-neutral-700 bg-neutral-800/95 p-6 backdrop-blur-xl">
        <text class="mb-6 block text-title font-bold text-white">
          更新处理进度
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

        <!-- 弹窗操作按钮 -->
        <view class="mt-8 flex gap-3">
          <view
            class="flex flex-1 items-center justify-center rounded-xl border border-neutral-600 bg-neutral-700/80 py-3 font-medium text-white backdrop-blur-sm transition-opacity active:opacity-80"
            @click="closeEditPopup"
          >
            <text>取消</text>
          </view>
          <view
            class="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-secondary-500 to-secondary-600 py-3 font-semibold text-white shadow-lg transition-opacity active:opacity-90"
            @click="saveProgress"
          >
            <base-icon
              type="checkmarkempty"
              size="18"
              color="#ffffff"
            />
            <text>保存</text>
          </view>
        </view>
      </view>
    </uni-popup>
  </base-layout>
</template>

<script setup>
const { proxy } = getCurrentInstance();

// 响应式数据
const loading = ref(false);
const refreshing = ref(false);
const requestDetail = ref(null);
const editPopupRef = ref(null);
const editForm = ref({
  request_status_enum_request_status_enum_id_1: null,
  process_progress: '',
});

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

// 页面加载
onLoad(async (options) => {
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

// 打开编辑弹窗
const openEditPopup = () => {
  editPopupRef.value.open();
};

// 关闭编辑弹窗
const closeEditPopup = () => {
  editPopupRef.value.close();
  // 重置表单为原始值
  if (requestDetail.value) {
    editForm.value.request_status_enum_request_status_enum_id_1 = requestDetail.value.request_status_enum_request_status_enum_id_1;
    editForm.value.process_progress = requestDetail.value.process_progress || '';
  }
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
      await proxy.$app.ui.toast().level('success').duration(3000).message('更新成功');
      closeEditPopup();
      // 重新加载数据
      await loadRequestDetail(requestDetail.value.property_service_request_id);
    } else {
      await proxy.$app.ui.toast().level('error').duration(3000).message('更新失败');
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

/* 表单标签 */
::v-deep .uni-forms-item__label {
  color: #f5c369 !important;
  letter-spacing: 0.5px;
  font-weight: 600;
}

/* 下拉选择器样式 */
::v-deep .uni-data-select {
  background-color: rgba(26, 26, 26, 0.8) !important;
  border: 1px solid rgba(245, 195, 105, 0.3) !important;
  border-radius: 12px !important;
}

::v-deep .uni-data-select__input {
  color: #f5f5f5 !important;
}

::v-deep .uni-data-select__placeholder {
  color: #a3a3a3 !important;
}

::v-deep .uni-data-select__selector {
  background-color: rgba(26, 26, 26, 0.95) !important;
  border: 1px solid rgba(245, 195, 105, 0.3) !important;
  border-radius: 12px !important;
}

::v-deep .uni-data-select__selector-item {
  color: #f5f5f5 !important;
}

::v-deep .uni-data-select__selector-item:hover {
  background-color: rgba(245, 195, 105, 0.1) !important;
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
  background: rgba(38, 38, 38, 0.3);
  border-radius: 2px;
}

::-webkit-scrollbar-thumb {
  background: rgba(245, 195, 105, 0.5);
  border-radius: 2px;
}

::-webkit-scrollbar-thumb:hover {
  background: rgba(245, 195, 105, 0.7);
}
</style>