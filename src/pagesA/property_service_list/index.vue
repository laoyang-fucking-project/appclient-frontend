<template>
  <base-layout>
    <!-- 页面背景层 -->
    <view
      class="absolute left-0 top-0 h-screen w-full overflow-hidden"
      style="position: fixed;"
    >
      <!-- 主背景层：深色渐变 -->
      <view class="absolute inset-0 bg-gradient-to-br from-neutral-900 via-neutral-800 to-primary-900" />
      
      <!-- 几何光效点缀 -->
      <view class="absolute -left-10 top-1/4 size-60 rounded-full bg-gradient-to-tr from-secondary-500/10 via-transparent to-transparent blur-3xl" />
      <view class="absolute -right-10 bottom-1/3 size-80 rounded-full bg-gradient-to-tl from-primary-600/5 via-transparent to-transparent blur-3xl" />
      
      <!-- 顶部装饰线条 -->
      <view class="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-secondary-500/30 to-transparent" />
    </view>

    <!-- 页面内容 -->
    <view class="relative z-10 box-border p-2">
      <!-- 页面标题区 -->
      <view class="mb-6">
        <view class="mb-4 flex items-center justify-between">
          <view>
            <text class="text-hero font-extrabold tracking-tight text-white">
              物业服务
            </text>
            <text class="mt-1 block text-subtitle text-neutral-300">
              我的服务请求与进度跟踪
            </text>
          </view>
          <view class="relative">
            <view class="flex size-12 items-center justify-center rounded-full bg-gradient-to-br from-secondary-500 to-secondary-600 shadow-lg">
              <base-icon
                type="gear-filled"
                size="24"
                color="#ffffff"
              />
            </view>
            <view class="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full bg-danger-500">
              <text class="text-xs font-bold text-white">
                {{ requestCount }}
              </text>
            </view>
          </view>
        </view>
        
        <!-- 统计卡片 -->
        <view class="mb-4 rounded-2xl border border-neutral-700 bg-neutral-800/80 p-4 backdrop-blur-md">
          <view class="flex items-center justify-between">
            <view class="text-center">
              <text class="block text-2xl font-bold text-white">
                {{ stats.pending || 0 }}
              </text>
              <text class="mt-1 block text-xs text-neutral-400">
                待处理
              </text>
            </view>
            <view class="h-8 w-px bg-neutral-700" />
            <view class="text-center">
              <text class="block text-2xl font-bold text-white">
                {{ stats.processing || 0 }}
              </text>
              <text class="mt-1 block text-xs text-neutral-400">
                处理中
              </text>
            </view>
            <view class="h-8 w-px bg-neutral-700" />
            <view class="text-center">
              <text class="block text-2xl font-bold text-white">
                {{ stats.completed || 0 }}
              </text>
              <text class="mt-1 block text-xs text-neutral-400">
                已完成
              </text>
            </view>
          </view>
        </view>
      </view>

      <!-- 搜索和筛选区 -->
      <view class="mb-4 rounded-2xl border border-neutral-700 bg-neutral-800/60 p-4 backdrop-blur-sm">
        <view class="mb-4 flex items-center gap-3">
          <view class="flex-1">
            <uni-easyinput
              v-model="searchKeyword"
              placeholder="搜索请求内容..."
              clearable
              class="box-border"
              @input="handleSearchInput"
            />
          </view>
          <view
            class="shrink-0"
            @click="handleSearch"
          >
            <view class="flex size-12 items-center justify-center rounded-full bg-gradient-to-r from-primary-600 to-primary-700 shadow-lg transition-opacity active:opacity-90">
              <base-icon
                type="search"
                size="20"
                color="#ffffff"
              />
            </view>
          </view>
        </view>
        
        <!-- 请求类型筛选 -->
        <scroll-view
          scroll-x
          class="w-full"
        >
          <view class="inline-flex gap-3 pb-2">
            <view 
              v-for="type in requestTypes" 
              :key="type.value"
              :class="[
                'shrink-0 rounded-full px-5 py-2.5 transition-all',
                selectedType == type.value 
                  ? 'bg-gradient-to-r from-secondary-500 to-secondary-600 font-semibold text-neutral-900 shadow-lg' 
                  : 'border border-neutral-600 bg-neutral-700/50 text-neutral-300'
              ]"
              @click="handleTypeFilter(type.value)"
            >
              <text>{{ type.text }}</text>
            </view>
          </view>
        </scroll-view>
      </view>

      <!-- 新增请求按钮 -->
      <view class="mb-6">
        <view 
          class="flex items-center justify-between rounded-2xl bg-gradient-to-r from-secondary-500 to-secondary-600 p-4 shadow-xl transition-opacity active:opacity-90"
          @click="showAddForm"
        >
          <view class="flex items-center gap-3">
            <view class="flex size-10 items-center justify-center rounded-full bg-white/20">
              <base-icon
                type="plus-filled"
                size="20"
                color="#ffffff"
              />
            </view>
            <view>
              <text class="block font-semibold text-white">
                提交新请求
              </text>
              <text class="mt-1 block text-xs text-white/80">
                快速报修、预约、报名
              </text>
            </view>
          </view>
          <base-icon
            type="arrow-right"
            size="20"
            color="#ffffff"
          />
        </view>
      </view>

      <!-- 请求列表 -->
      <scroll-view 
        scroll-y 
        :refresher-enabled="true"
        :refresher-triggered="refreshing"
        class="h-[calc(100vh-420px)]"
        @refresherrefresh="handleRefresh"
        @scrolltolower="loadMore"
      >
        <view
          v-if="loading && requests.length == 0"
          class="py-10"
        >
          <!-- 自定义加载动画 -->
          <view class="flex flex-col items-center">
            <view class="relative mb-4 size-16">
              <view class="absolute inset-0 animate-ping rounded-full border-2 border-secondary-500/30" />
              <view class="absolute inset-2 animate-spin rounded-full border-2 border-secondary-500" />
              <view class="absolute inset-4 rounded-full bg-gradient-to-br from-secondary-500 to-secondary-600" />
            </view>
            <text class="text-sm font-light text-neutral-300">
              加载服务请求中...
            </text>
          </view>
        </view>

        <view
          v-else-if="requests.length == 0"
          class="py-20 text-center"
        >
          <view class="mx-auto mb-4 flex size-24 items-center justify-center rounded-full bg-neutral-800/50">
            <base-icon
              type="folder-add"
              size="40"
              color="#737373"
            />
          </view>
          <text class="block text-sm text-neutral-400">
            暂无服务请求
          </text>
          <text class="mt-2 block text-xs text-neutral-500">
            点击上方按钮提交新请求
          </text>
        </view>

        <!-- 请求列表 - 大卡片风格 -->
        <view
          v-else
          class="mb-4"
        >
          <view 
            v-for="request in requests" 
            :key="request.property_service_request_id"
            class="active-scale mb-4 overflow-hidden rounded-2xl border border-neutral-700 bg-neutral-800/70 shadow-2xl backdrop-blur-md transition-transform"
            @click="goToDetail(request.property_service_request_id)"
          >
            <!-- 卡片头部 -->
            <view class="relative h-32 overflow-hidden">
              <image 
                :src="getRequestImage(request.request_type_enum_request_type_enum_id_1)"
                mode="aspectFill"
                class="size-full"
              />
              <view class="absolute inset-0 bg-gradient-to-t from-neutral-900 via-transparent to-transparent opacity-70" />
              <view class="absolute left-3 top-3">
                <view 
                  :class="[
                    'rounded-full px-3 py-1 text-xs font-bold',
                    getStatusClass(request.request_status_enum_request_status_enum_id_1)
                  ]"
                >
                  {{ request.status_name || '待处理' }}
                </view>
              </view>
              <view class="absolute inset-x-0 bottom-0 p-4">
                <view class="flex items-center gap-2">
                  <base-icon 
                    :type="getRequestTypeIcon(request.request_type_enum_request_type_enum_id_1)" 
                    size="16" 
                    color="#f5c369"
                  />
                  <text class="text-lg font-bold text-white">
                    {{ request.type_name || '物业报修' }}
                  </text>
                </view>
              </view>
            </view>

            <!-- 卡片内容 -->
            <view class="p-4">
              <view class="mb-3 flex items-start gap-2">
                <base-icon
                  type="info"
                  size="16"
                  color="#f5c369"
                />
                <text class="line-clamp-2 flex-1 text-sm text-neutral-300">
                  {{ request.description || '请求详情' }}
                </text>
              </view>

              <!-- 进度条 -->
              <view class="mb-3">
                <view class="mb-1 flex justify-between text-xs text-neutral-400">
                  <text>处理进度</text>
                  <text>{{ getProgressText(request) }}</text>
                </view>
                <view class="h-2 overflow-hidden rounded-full bg-neutral-700">
                  <view 
                    :class="[
                      'h-full rounded-full transition-all duration-500',
                      getProgressBarClass(request.request_status_enum_request_status_enum_id_1)
                    ]"
                    :style="{ width: getProgressWidth(request) }"
                  />
                </view>
              </view>

              <view class="flex items-center justify-between border-t border-neutral-700 pt-3">
                <view class="flex items-center gap-2">
                  <base-icon
                    type="calendar"
                    size="14"
                    color="#a3a3a3"
                  />
                  <text class="text-xs text-neutral-400">
                    {{ formatDate(request.create_time) || '刚刚' }}
                  </text>
                </view>
                <view class="flex items-center gap-1 rounded-full bg-gradient-to-r from-primary-600 to-primary-700 px-3 py-1.5 shadow-md">
                  <text class="text-xs font-semibold text-white">
                    查看详情
                  </text>
                  <base-icon
                    type="arrow-right"
                    size="12"
                    color="#ffffff"
                  />
                </view>
              </view>
            </view>
          </view>
        </view>

        <!-- 加载更多 -->
        <view
          v-if="hasMore && !loading"
          class="py-4 text-center"
        >
          <text class="text-sm text-neutral-400">
            上拉加载更多
          </text>
        </view>
        <view
          v-else-if="!hasMore && requests.length > 0"
          class="py-4 text-center"
        >
          <text class="text-sm text-neutral-500">
            没有更多数据了
          </text>
        </view>
      </scroll-view>
    </view>

    <!-- 新增请求弹窗 -->
    <uni-popup
      ref="addPopupRef"
      type="center"
    >
      <view class="w-80 rounded-lg bg-white p-4">
        <view class="mb-4">
          <text class="text-title font-bold text-neutral-900">
            提交服务请求
          </text>
          <text class="mt-1 block text-caption text-neutral-500">
            请填写请求信息
          </text>
        </view>

        <uni-forms
          label-position="top"
          label-width="100%"
        >
          <!-- 请求类型 -->
          <uni-forms-item
            label="请求类型"
            name="request_type"
          >
            <uni-data-select
              v-model="newRequest.request_type_enum_request_type_enum_id_1"
              :localdata="requestTypes"
              placeholder="请选择请求类型"
              clear
              class="box-border"
            />
          </uni-forms-item>

          <!-- 请求详情 -->
          <uni-forms-item
            label="请求详情"
            name="description"
          >
            <uni-easyinput
              v-model="newRequest.description"
              type="textarea"
              placeholder="请详细描述您的请求..."
              :maxlength="-1"
              class="box-border"
            />
          </uni-forms-item>
        </uni-forms>

        <view class="mt-6 flex gap-3">
          <view 
            class="flex-1 rounded-lg bg-neutral-200 py-3 text-center font-medium text-neutral-700 transition-opacity active:opacity-90"
            @click="closeAddForm"
          >
            <text>取消</text>
          </view>
          <view 
            :class="[
              'flex-1 rounded-lg py-3 text-center font-medium transition-opacity active:opacity-90',
              canSubmit ? 'bg-gradient-to-r from-secondary-500 to-secondary-600 text-white' : 'bg-neutral-300 text-neutral-500'
            ]"
            @click="submitNewRequest"
          >
            <text>提交</text>
          </view>
        </view>
      </view>
    </uni-popup>
  </base-layout>
</template>

<script setup>
const { proxy } = getCurrentInstance();

// 响应式数据
const requests = ref([]);
const requestTypes = ref([]);
const searchKeyword = ref('');
const selectedType = ref('');
const loading = ref(false);
const refreshing = ref(false);
const hasMore = ref(true);
const currentPage = ref(1);
const pageSize = ref(10);
const requestCount = ref(0);
const stats = ref({
  pending: 0,
  processing: 0,
  completed: 0,
});

// 新增请求相关
const addPopupRef = ref(null);
const newRequest = ref({
  request_type_enum_request_type_enum_id_1: '',
  description: '',
});

// 防抖定时器
let searchTimer = null;

// 计算属性
const canSubmit = computed(() => {
  return newRequest.value.request_type_enum_request_type_enum_id_1 && 
         newRequest.value.description && 
         newRequest.value.description.trim().length > 0;
});

// 生命周期
onLoad(async () => {
  await loadRequestTypes();
  await loadRequests();
  await loadStats();
});

// 加载请求类型
async function loadRequestTypes() {
  try {
    const result = await proxy.$app.db.from('request_type_enum').list().order('request_type_enum_id', 'asc');
    if (result.success && result.data) {
      requestTypes.value = [
        { value: '', text: '全部类型' },
        ...result.data.map(item => ({
          value: item.request_type_enum_id,
          text: item.type_name,
        })),
      ];
    }
  } catch (error) {
    console.error('加载请求类型失败:', error);
    // 使用默认类型
    requestTypes.value = [
      { value: '', text: '全部类型' },
      { value: 1, text: '物业报修' },
      { value: 2, text: '访客预约' },
      { value: 3, text: '活动报名' },
    ];
  }
}

// 加载请求列表
async function loadRequests(reset = false) {
  if (loading.value) return;
  
  loading.value = true;
  
  try {
    if (reset) {
      currentPage.value = 1;
      requests.value = [];
      hasMore.value = true;
    }
    
    // 获取当前用户信息
    const userRes = await proxy.$app.auth.getUser();
    if (!userRes.success) {
      await proxy.$app.ui.toast().level('error').message('请先登录').duration(3000);
      return;
    }
    
    const userId = userRes.data.user_info_id;
    
    // 构建查询条件
    let query = proxy.$app.db.from('property_service_request')
      .page()
      .page(currentPage.value, pageSize.value)
      .eq('user_info_user_info_id_1', userId)
      .order('create_time', 'desc');
    
    // 类型筛选
    if (selectedType.value) {
      query = query.eq('request_type_enum_request_type_enum_id_1', selectedType.value);
    }
    
    // 关键词搜索
    if (searchKeyword.value.trim()) {
      query = query.like('description', `%${searchKeyword.value.trim()}%`);
    }
    
    const result = await query;
    
    if (result.success && result.data) {
      const newRequests = result.data.records || [];
      
      if (reset) {
        requests.value = newRequests;
      } else {
        requests.value = [...requests.value, ...newRequests];
      }
      
      requestCount.value = result.data.total || 0;
      hasMore.value = requests.value.length < (result.data.total || 0);
      currentPage.value++;
    }
  } catch (error) {
    console.error('加载请求列表失败:', error);
    await proxy.$app.ui.toast().level('error').message('加载失败，请重试').duration(3000);
  } finally {
    loading.value = false;
    refreshing.value = false;
  }
}

// 加载统计数据
async function loadStats() {
  try {
    const userRes = await proxy.$app.auth.getUser();
    if (!userRes.success) return;
    
    const userId = userRes.data.user_info_id;
    
    // 获取所有请求
    const result = await proxy.$app.db.from('property_service_request')
      .list()
      .eq('user_info_user_info_id_1', userId);
    
    if (result.success && result.data) {
      const allRequests = result.data;
      
      stats.value = {
        pending: allRequests.filter(r => r.request_status_enum_request_status_enum_id_1 == 1).length,
        processing: allRequests.filter(r => r.request_status_enum_request_status_enum_id_1 == 2).length,
        completed: allRequests.filter(r => r.request_status_enum_request_status_enum_id_1 == 3).length,
      };
    }
  } catch (error) {
    console.error('加载统计数据失败:', error);
  }
}

// 搜索输入处理（防抖）
function handleSearchInput() {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => {
    loadRequests(true);
  }, 500);
}

// 搜索按钮点击
function handleSearch() {
  loadRequests(true);
}

// 类型筛选
function handleTypeFilter(type) {
  selectedType.value = selectedType.value == type ? '' : type;
  loadRequests(true);
}

// 下拉刷新
function handleRefresh() {
  refreshing.value = true;
  loadRequests(true);
  loadStats();
}

// 加载更多
function loadMore() {
  if (!loading.value && hasMore.value) {
    loadRequests();
  }
}

// 跳转到详情页
function goToDetail(requestId) {
  proxy.$app.router.navigate.to()
    .url(`/pages/property_service_detail/index?property_service_request_id=${requestId}`)
    .type('page');
}

// 显示新增表单
function showAddForm() {
  // 重置表单
  newRequest.value = {
    request_type_enum_request_type_enum_id_1: '',
    description: '',
  };
  
  nextTick(() => {
    addPopupRef.value.open();
  });
}

// 关闭新增表单
function closeAddForm() {
  addPopupRef.value.close();
}

// 提交新请求
async function submitNewRequest() {
  if (!canSubmit.value) {
    await proxy.$app.ui.toast().level('warning').message('请填写完整信息').duration(3000);
    return;
  }
  
  try {
    // 获取当前用户
    const userRes = await proxy.$app.auth.getUser();
    if (!userRes.success) {
      await proxy.$app.ui.toast().level('error').message('请先登录').duration(3000);
      return;
    }
    
    const userId = userRes.data.user_info_id;
    
    // 构建请求数据
    const requestData = {
      request_type_enum_request_type_enum_id_1: newRequest.value.request_type_enum_request_type_enum_id_1,
      request_status_enum_request_status_enum_id_1: 1, // 默认待处理
      user_info_user_info_id_1: userId,
      description: newRequest.value.description.trim(),
      create_time: formatDate(new Date(), 'YYYY-MM-DD HH:mm:ss'),
      process_progress: '已收到您的请求，等待处理',
    };
    
    // 显示加载
    proxy.$app.ui.loading.showLoading('提交中...');
    
    // 提交请求
    const result = await proxy.$app.db.from('property_service_request')
      .insert()
      .values(requestData);
    
    if (result.success) {
      await proxy.$app.ui.toast().level('success').message('提交成功').duration(3000);
      closeAddForm();
      // 重新加载数据
      await loadRequests(true);
      await loadStats();
    } else {
      await proxy.$app.ui.toast().level('error').message('提交失败').duration(3000);
    }
  } catch (error) {
    console.error('提交请求失败:', error);
    await proxy.$app.ui.toast().level('error').message('提交失败，请重试').duration(3000);
  } finally {
    proxy.$app.ui.loading.hideLoading();
  }
}

// 工具函数：获取请求图片
function getRequestImage(typeId) {
  const images = {
    1: 'https://www.codeflying.net/preview/business-meeting.jpg', // 报修
    2: 'https://www.codeflying.net/preview/family-home.jpg',     // 访客
    3: 'https://www.codeflying.net/preview/join-hands.jpg',       // 活动
  };
  return images[typeId] || 'https://www.codeflying.net/preview/business-team.jpg';
}

// 工具函数：获取请求类型图标
function getRequestTypeIcon(typeId) {
  const icons = {
    1: 'gear-filled',    // 报修
    2: 'personadd-filled', // 访客
    3: 'calendar-filled',   // 活动
  };
  return icons[typeId] || 'help-filled';
}

// 工具函数：获取状态样式
function getStatusClass(statusId) {
  const classes = {
    1: 'bg-warning-500 text-neutral-900',      // 待处理
    2: 'bg-primary-500 text-white',           // 处理中
    3: 'bg-success-500 text-white',            // 已完成
  };
  return classes[statusId] || 'bg-neutral-500 text-white';
}

// 工具函数：获取进度条样式
function getProgressBarClass(statusId) {
  const classes = {
    1: 'bg-warning-500',      // 待处理
    2: 'bg-primary-500',      // 处理中
    3: 'bg-success-500',       // 已完成
  };
  return classes[statusId] || 'bg-neutral-500';
}

// 工具函数：获取进度文本
function getProgressText(request) {
  if (request.request_status_enum_request_status_enum_id_1 == 1) return '等待受理';
  if (request.request_status_enum_request_status_enum_id_1 == 2) return '处理中';
  if (request.request_status_enum_request_status_enum_id_1 == 3) return '已完成';
  return '未知状态';
}

// 工具函数：获取进度宽度
function getProgressWidth(request) {
  if (request.request_status_enum_request_status_enum_id_1 == 1) return '30%';
  if (request.request_status_enum_request_status_enum_id_1 == 2) return '60%';
  if (request.request_status_enum_request_status_enum_id_1 == 3) return '100%';
  return '0%';
}

// 工具函数：日期格式化
function formatDate(date, format = 'YYYY-MM-DD HH:mm') {
  if (!date) return '';
  
  const d = new Date(date);
  if (isNaN(d.getTime())) return '';
  
  const pad = n => String(n).padStart(2, '0');
  const map = {
    YYYY: d.getFullYear(),
    MM: pad(d.getMonth() + 1),
    DD: pad(d.getDate()),
    HH: pad(d.getHours()),
    mm: pad(d.getMinutes()),
    ss: pad(d.getSeconds()),
  };
  
  return (format || 'YYYY-MM-DD HH:mm').replace(/YYYY|MM|DD|HH|mm|ss/g, match => map[match]);
}
</script>

<style>
/* 激活缩放效果 */
.active-scale:active {
  transform: scale(0.98);
}

/* 表单样式穿透 - 遵循全局规范 */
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

/* 弹窗表单输入框样式覆盖 */
::v-deep .uni-popup .uni-easyinput__content {
  background-color: #f8f9fa !important;
  border: 1px solid #e2e6ea !important;
  color: #1b1f24 !important;
}

::v-deep .uni-popup .uni-easyinput__content-input {
  background-color: transparent !important;
  color: #1b1f24 !important;
}

::v-deep .uni-popup .uni-easyinput__placeholder {
  color: #a3a3a3 !important;
}

::v-deep .uni-popup .uni-easyinput__content.input-focus {
  border-color: #8799ab !important;
  box-shadow: 0 0 0 2px rgba(135, 153, 171, 0.2) !important;
  background: #ffffff !important;
}

::v-deep .uni-popup .uni-forms-item__label {
  color: #515c69 !important;
}

/* 下拉选择器在弹窗中的样式 */
::v-deep .uni-popup .uni-data-select {
  background-color: #f8f9fa !important;
  border: 1px solid #e2e6ea !important;
}

::v-deep .uni-popup .uni-data-select__input {
  color: #1b1f24 !important;
}

/* 动画效果 */
@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}

.animate-ping {
  animation: ping 1s cubic-bezier(0, 0, 0.2, 1) infinite;
}

@keyframes ping {
  75%, 100% {
    transform: scale(2);
    opacity: 0;
  }
}

.animate-spin {
  animation: spin 1s linear infinite;
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
</style>