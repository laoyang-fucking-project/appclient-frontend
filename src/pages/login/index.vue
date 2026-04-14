<template>
  <base-layout class="min-h-screen bg-neutral-900">
    <!-- 都市天际线背景 -->
    <view
      class="absolute left-0 top-0 h-screen w-full overflow-hidden"
      style="position: fixed;"
    >
      <!-- 深色渐变背景 -->
      <view class="absolute inset-0 bg-gradient-to-b from-neutral-900 via-neutral-800 to-neutral-900" />
      
      <!-- 几何光效 -->
      <view class="absolute -left-20 top-1/4 size-80 rounded-full bg-gradient-to-r from-secondary-500/5 via-transparent to-transparent blur-3xl" />
      <view class="from-primary-600/3 absolute -right-20 bottom-1/3 size-96 rounded-full bg-gradient-to-l via-transparent to-transparent blur-3xl" />
      
      <!-- 模拟城市灯光 -->
      <view class="absolute inset-x-0 bottom-0 h-32">
        <view class="flex justify-between px-6">
          <view
            v-for="i in 8"
            :key="i"
            class="h-4 w-1 animate-pulse rounded-full bg-secondary-500/30"
            :style="{animationDelay: `${i * 0.1}s`}"
          />
        </view>
      </view>
      
      <!-- 顶部装饰线 -->
      <view class="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-secondary-500/20 to-transparent" />
    </view>

    <!-- 主内容区域 -->
    <view class="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 py-8">
      <!-- 品牌标识区域 -->
      <view class="animate-fade-in-down mb-12 flex flex-col items-center">
        <!-- 徽章式Logo -->
        <view class="relative mb-6">
          <view class="flex size-20 items-center justify-center rounded-2xl border border-neutral-700 bg-gradient-to-br from-neutral-800 to-neutral-900 shadow-2xl">
            <view class="flex size-12 items-center justify-center rounded-full bg-gradient-to-tr from-secondary-500 to-secondary-600">
              <base-icon
                type="headphones"
                size="28"
                color="#ffffff"
              />
            </view>
          </view>
          <view class="absolute -inset-1 rounded-2xl bg-gradient-to-r from-secondary-500/20 to-transparent blur-sm" />
        </view>
        
        <!-- 品牌文案 -->
        <text class="mb-2 text-center text-hero font-bold tracking-tight text-white">
          智慧社区
        </text>
        <text class="text-center text-subtitle font-medium tracking-wide text-neutral-300 opacity-90">
          安全 · 便捷 · 智能
        </text>
        <text class="mt-1 text-center text-caption text-neutral-500">
          连接邻里，守护家园
        </text>
      </view>

      <!-- 登录卡片 -->
      <view class="animate-fade-in-up w-full max-w-sm overflow-hidden rounded-2xl border border-neutral-700 bg-neutral-800/80 shadow-2xl backdrop-blur-md">
        <!-- 卡片头部 -->
        <view class="border-b border-neutral-700 bg-gradient-to-r from-neutral-800 to-neutral-900 p-5">
          <text class="text-center text-title font-semibold tracking-wide text-white">
            欢迎进入智慧社区
          </text>
          <text class="mt-1 block text-center text-caption text-neutral-400">
            请使用微信授权登录
          </text>
        </view>
        
        <!-- 登录表单区域 -->
        <view class="p-6">
          <base-login
            login_type="wechat"
            show_title=""
            relevance-table="user_info"
            @loginSuccess="onLoginSuccess"
            @loginFail="onLoginFail"
          >
            <!-- 自定义登录按钮样式 -->
            <template #default>
              <view class="space-y-4">
                <!-- 微信登录按钮 -->
                <view 
                  class="flex items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-green-500 to-green-600 px-6 py-4 font-semibold text-white shadow-lg transition-opacity active:opacity-90"
                  @click="handleWechatLogin"
                >
                  <base-icon
                    type="weixin"
                    size="24"
                    color="#ffffff"
                  />
                  <text class="text-body font-medium">
                    微信一键登录
                  </text>
                </view>
                
                <!-- 分隔线 -->
                <view class="relative my-4 flex items-center justify-center">
                  <view class="h-px flex-1 bg-neutral-700" />
                  <text class="px-3 text-caption text-neutral-500">
                    或使用其他方式
                  </text>
                  <view class="h-px flex-1 bg-neutral-700" />
                </view>
                
                <!-- 手机号登录入口 -->
                <view 
                  class="flex items-center justify-center gap-3 rounded-xl border border-neutral-600 bg-neutral-700/50 px-6 py-3 font-medium text-neutral-300 transition-opacity active:opacity-90"
                  @click="showPhoneLoginTip"
                >
                  <base-icon
                    type="phone"
                    size="20"
                    color="#a3a3a3"
                  />
                  <text class="text-body">
                    手机号登录
                  </text>
                </view>
              </view>
            </template>
          </base-login>
        </view>
        
        <!-- 卡片底部 -->
        <view class="border-t border-neutral-700 bg-neutral-900/60 p-4">
          <text class="block text-center text-caption text-neutral-500">
            登录即代表同意
            <text class="text-secondary-500">
              《用户协议》
            </text>
            与
            <text class="text-secondary-500">
              《隐私政策》
            </text>
          </text>
        </view>
      </view>

      <!-- 特色功能提示 -->
      <view class="animate-fade-in-delayed mt-8 max-w-sm">
        <view class="grid grid-cols-3 gap-3">
          <view class="flex flex-col items-center rounded-xl border border-neutral-700/50 bg-neutral-800/40 p-3">
            <base-icon
              type="headphones"
              size="20"
              color="#f5c369"
            />
            <text class="mt-2 text-center text-caption text-neutral-300">
              实时安全预警
            </text>
          </view>
          <view class="flex flex-col items-center rounded-xl border border-neutral-700/50 bg-neutral-800/40 p-3">
            <base-icon
              type="gear"
              size="20"
              color="#f5c369"
            />
            <text class="mt-2 text-center text-caption text-neutral-300">
              智能物业服务
            </text>
          </view>
          <view class="flex flex-col items-center rounded-xl border border-neutral-700/50 bg-neutral-800/40 p-3">
            <base-icon
              type="chat"
              size="20"
              color="#f5c369"
            />
            <text class="mt-2 text-center text-caption text-neutral-300">
              AI社区助手
            </text>
          </view>
        </view>
      </view>

      <!-- 版本信息 -->
      <view class="animate-fade-in-delayed mt-10">
        <text class="text-center text-caption text-neutral-600">
          © 2024 智慧社区平台 v1.0.0
        </text>
      </view>

      <!-- 加载遮罩 -->
      <view
        v-if="loading"
        class="fixed inset-0 z-50 flex items-center justify-center bg-neutral-900/90 backdrop-blur-md"
      >
        <view class="flex flex-col items-center">
          <!-- 脉冲加载动画 -->
          <view class="relative mb-4 size-16">
            <view class="absolute inset-0 animate-ping rounded-full border-2 border-secondary-500/30" />
            <view class="absolute inset-2 animate-spin rounded-full border-2 border-secondary-500" />
            <view class="absolute inset-4 rounded-full bg-gradient-to-br from-secondary-500 to-secondary-600" />
          </view>
          <text class="text-sm font-light tracking-wider text-neutral-300">
            正在连接社区网络...
          </text>
          <text class="mt-1 text-xs text-neutral-500">
            安全验证中，请稍候
          </text>
        </view>
      </view>
    </view>
  </base-layout>
</template>

<script setup>
const { proxy } = getCurrentInstance();

const loading = ref(false);

// 微信登录处理
async function handleWechatLogin() {
  // base-login组件会自动处理微信授权
  // 这里可以添加一些视觉反馈
  loading.value = true;
}

// 登录成功回调
async function onLoginSuccess() {
  try {
    loading.value = true;
    
    // 获取当前用户信息以判断角色
    const userRes = await proxy.$app.auth.getUser();
    
    if (userRes.success) {
      const userData = userRes.data;
      const userRole = userData.role_enum_role_enum_id_1;
      
      // 根据角色跳转到不同首页
      if (userRole == 1) {
        // 居民角色
        await proxy.$app.router.navigate.to()
          .url('/pages/resident_home/index')
          .type('page');
      } else if (userRole == 2) {
        // 物业角色
        await proxy.$app.router.navigate.to()
          .url('/pages/property_home/index')
          .type('page');
      } else {
        // 默认跳转到居民首页
        await proxy.$app.router.navigate.to()
          .url('/pages/resident_home/index')
          .type('page');
      }
    } else {
      // 获取用户信息失败，跳转到默认首页
      await proxy.$app.router.navigate.to()
        .url('/pages/resident_home/index')
        .type('page');
    }
  } catch (error) {
    console.error('登录跳转失败:', error);
    await proxy.$app.ui.toast()
      .level("error")
      .duration(3000)
      .message("登录成功，但跳转失败");
  } finally {
    loading.value = false;
  }
}

// 登录失败回调
async function onLoginFail() {
  loading.value = false;
  await proxy.$app.ui.toast()
    .level("error")
    .duration(4000)
    .message("微信授权登录失败，请重试");
}

// 显示手机号登录提示
async function showPhoneLoginTip() {
  await proxy.$app.ui.toast()
    .level("info")
    .duration(3000)
    .message("手机号登录功能即将开放，请先使用微信登录");
}

onMounted(() => {
  // 页面加载完成后的初始化
  console.log('登录页面已加载');
});
</script>

<style>
/* 自定义动画 */
@keyframes fade-in-down {
  from {
    opacity: 0;
    transform: translateY(-20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes fade-in-up {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes fade-in-delayed {
  0% {
    opacity: 0;
  }
  50% {
    opacity: 0;
  }
  100% {
    opacity: 1;
  }
}

.animate-fade-in-down {
  animation: fade-in-down 0.8s ease-out both;
}

.animate-fade-in-up {
  animation: fade-in-up 0.8s ease-out 0.2s both;
}

.animate-fade-in-delayed {
  animation: fade-in-delayed 1.2s ease-out 0.4s both;
}

/* 按钮激活状态 */
.active\:opacity-90:active {
  opacity: 0.9;
}

/* 全局表单样式穿透 */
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
</style>