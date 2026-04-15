<template>
  <base-layout class="min-h-screen bg-gradient-to-b from-tech-blue-50 via-tech-blue-100 to-tech-blue-50">
    <!-- 都市天际线背景 -->
    <view
      class="absolute left-0 top-0 h-screen w-full overflow-hidden"
      style="position: fixed;"
    >
      <!-- 科技蓝渐变背景 -->
      <view class="absolute inset-0 bg-gradient-to-b from-tech-blue-50 via-tech-blue-100 to-tech-blue-50" />
      
      <!-- 科技蓝光效 -->
      <view class="absolute right-10 top-20 size-40 rounded-full bg-gradient-to-tr from-tech-blue-400/20 via-tech-blue-300/10 to-transparent blur-3xl" />
      <view class="absolute left-10 bottom-20 size-32 rounded-full bg-gradient-to-bl from-tech-cyan-400/15 via-transparent to-transparent blur-3xl" />
      
      <!-- 科技装饰点 -->
      <view class="absolute inset-x-0 bottom-0 h-32">
        <view class="flex justify-between px-6">
          <view
            v-for="i in 8"
            :key="i"
            class="h-4 w-1 animate-pulse rounded-full bg-tech-blue-400/30"
            :style="{animationDelay: `${i * 0.1}s`}"
          />
        </view>
      </view>
      
      <!-- 几何线条 -->
      <view class="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-tech-blue-300/40 to-transparent" />
    </view>

    <!-- 主内容区域 -->
    <view class="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 py-8">
      <!-- 品牌标识区域 -->
      <view class="animate-fade-in-down mb-12 flex flex-col items-center">
        <!-- 徽章式Logo -->
        <view class="relative mb-6">
          <view class="flex items-center justify-center rounded-2xl border border-tech-blue-100 bg-white shadow-lg" style="width: 120px; height: 120px;">
            <view class="flex size-16 items-center justify-center rounded-full bg-gradient-to-tr from-tech-blue-500 to-tech-blue-600">
              <base-icon
                type="headphones"
                size="36"
                color="#ffffff"
              />
            </view>
          </view>
          <view class="absolute -inset-1 rounded-2xl bg-gradient-to-r from-tech-blue-400/20 to-transparent blur-sm" />
        </view>
        
        <!-- 品牌文案 -->
        <text class="mb-2 text-center text-hero font-bold tracking-tight text-tech-blue-700">
          智慧社区
        </text>
        <text class="text-center text-subtitle font-semibold tracking-wide text-tech-blue-700">
          安全 · 便捷 · 智能
        </text>
        <text class="mt-1 text-center text-caption text-tech-blue-500">
          连接邻里，守护家园
        </text>
      </view>

      <!-- 登录卡片 -->
      <view class="animate-fade-in-up w-full max-w-sm overflow-hidden rounded-2xl border border-tech-blue-100 bg-white shadow-lg">
        <!-- 卡片头部 -->
        <view class="border-b border-tech-blue-100 bg-gradient-to-r from-tech-blue-50 to-white p-5">
          <text class="text-center text-title font-bold tracking-wide text-tech-blue-700">
            欢迎进入智慧社区
          </text>
          <text class="mt-1 block text-center text-caption text-tech-blue-500">
            请使用微信授权登录
          </text>
        </view>
        
        <!-- 登录表单区域 -->
        <view class="p-6">
          <!-- 微信登录模式 -->
          <view v-if="loginMode === 'wechat'">
            <base-login
              login_type="wechat"
              show_title=""
              relevanceTable="user_info"
              @loginSuccess="onLoginSuccess"
              @loginFail="onLoginFail"
            >
              <template #default>
                <view class="space-y-4">
                  <!-- 微信登录按钮 -->
                  <view
                    class="flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-tech-blue-500 to-tech-blue-600 px-6 font-semibold text-white shadow-lg transition-opacity active:opacity-90"
                    style="width: 80%; height: 48px; margin: 0 auto;"
                    @click="handleWechatLogin"
                  >
                    <base-icon
                      type="weixin"
                      size="24"
                      color="#ffffff"
                    />
                    <text class="text-body font-medium">
                      微信授权登录
                    </text>
                  </view>

                  <!-- 分隔线 -->
                  <view class="relative my-4 flex items-center justify-center">
                    <view class="h-px flex-1 bg-tech-blue-200" />
                    <text class="px-3 text-caption text-tech-blue-500">
                      或使用其他方式
                    </text>
                    <view class="h-px flex-1 bg-tech-blue-200" />
                  </view>

                  <!-- 账户密码登录入口 -->
                  <view
                    class="flex items-center justify-center gap-3 rounded-xl border border-tech-blue-500 bg-white px-6 py-3 font-medium text-tech-blue-600 transition-opacity active:opacity-90"
                    @click="loginMode = 'passwd'"
                  >
                    <base-icon
                      type="locked"
                      size="20"
                      color="#1890FF"
                    />
                    <text class="text-body">
                      账户密码登录
                    </text>
                  </view>

                  <!-- 去注册 -->
                  <view class="mt-3 text-center">
                    <text class="text-caption text-tech-blue-500">
                      还没有账号？
                    </text>
                    <text
                      class="ml-1 text-caption font-medium text-tech-blue-600"
                      @click="loginMode = 'register'"
                    >
                      去注册
                    </text>
                  </view>
                </view>
              </template>
            </base-login>
          </view>

          <!-- 账户密码登录模式 -->
          <view v-else-if="loginMode === 'passwd'">
            <view class="text-center mb-4">
              <text class="text-body text-tech-blue-600">
                请使用账户密码登录
              </text>
            </view>

            <button
              class="w-full box-border bg-gradient-to-r from-tech-blue-500 to-tech-blue-600 text-white rounded-full px-4 py-3 font-semibold transition-transform active:scale-95"
              @click="openPasswdLoginPopup"
            >
              账户密码登录
            </button>

            <!-- 模式切换 -->
            <view class="mt-4 flex items-center justify-center gap-4">
              <text
                class="text-caption text-tech-blue-600"
                @click="loginMode = 'wechat'"
              >
                微信登录
              </text>
              <text class="text-caption text-neutral-400">|</text>
              <text
                class="text-caption text-tech-blue-600"
                @click="loginMode = 'register'"
              >
                去注册
              </text>
            </view>
          </view>

          <!-- 注册模式 -->
          <view v-else-if="loginMode === 'register'">
            <uni-forms :modelValue="registerForm" label-position="top" label-width="100%" class="w-full">
              <uni-forms-item required label="手机号" name="phone_number">
                <uni-easyinput
                  type="text"
                  v-model="registerForm.phone_number"
                  placeholder="请输入手机号"
                  class="box-border"
                />
              </uni-forms-item>

              <uni-forms-item label="用户名" name="username">
                <uni-easyinput
                  type="text"
                  v-model="registerForm.username"
                  placeholder="请输入用户名（可选）"
                  class="box-border"
                />
              </uni-forms-item>

              <uni-forms-item required label="密码" name="password">
                <uni-easyinput
                  type="password"
                  v-model="registerForm.password"
                  placeholder="请输入密码（至少6位）"
                  class="box-border"
                />
              </uni-forms-item>

              <uni-forms-item required label="角色" name="role_enum_role_enum_id_1">
                <uni-data-select
                  v-model="registerForm.role_enum_role_enum_id_1"
                  :localdata="roleOptions"
                  placeholder="请选择角色"
                />
              </uni-forms-item>
            </uni-forms>

            <button
              class="mt-4 w-full box-border bg-gradient-to-r from-tech-blue-500 to-tech-blue-600 text-white rounded-full px-4 py-3 font-semibold transition-transform active:scale-95"
              @click="handleRegister"
            >
              注册
            </button>

            <!-- 模式切换 -->
            <view class="mt-4 text-center">
              <text class="text-caption text-tech-blue-500">
                已有账号？
              </text>
              <text
                class="ml-1 text-caption font-medium text-tech-blue-600"
                @click="loginMode = 'passwd'"
              >
                去登录
              </text>
            </view>
          </view>
        </view>
        
        <!-- 卡片底部 -->
        <view class="border-t border-tech-blue-100 bg-tech-blue-50/50 p-4">
          <text class="block text-center text-caption text-tech-blue-500">
            登录即代表同意
            <text class="text-tech-blue-600">
              《用户协议》
            </text>
            与
            <text class="text-tech-blue-600">
              《隐私政策》
            </text>
          </text>
        </view>
      </view>

      <!-- 特色功能提示 -->
      <view class="animate-fade-in-delayed mt-8 max-w-sm">
        <view class="grid grid-cols-3 gap-3">
          <view class="flex flex-col items-center rounded-xl border border-tech-blue-100 bg-white p-3 shadow-md">
            <base-icon
              type="headphones"
              size="20"
              color="#1890FF"
            />
            <text class="mt-2 text-center text-caption text-tech-blue-600">
              实时安全预警
            </text>
          </view>
          <view class="flex flex-col items-center rounded-xl border border-tech-blue-100 bg-white p-3 shadow-md">
            <base-icon
              type="gear"
              size="20"
              color="#1890FF"
            />
            <text class="mt-2 text-center text-caption text-tech-blue-600">
              智能物业服务
            </text>
          </view>
          <view class="flex flex-col items-center rounded-xl border border-tech-blue-100 bg-white p-3 shadow-md">
            <base-icon
              type="chat"
              size="20"
              color="#1890FF"
            />
            <text class="mt-2 text-center text-caption text-tech-blue-600">
              AI社区助手
            </text>
          </view>
        </view>
      </view>

      <!-- 版本信息 -->
      <view class="animate-fade-in-delayed mt-10">
        <text class="text-center text-caption text-tech-blue-600">
          © 2024 智慧社区平台 v1.0.0
        </text>
      </view>

      <!-- 账户密码登录弹窗 -->
      <uni-popup ref="passwdLoginPopup" type="center">
        <view class="bg-white p-6 w-80 rounded-2xl">
          <view class="mb-4 text-center">
            <text class="text-title font-bold text-tech-blue-700">
              账户密码登录
            </text>
          </view>

          <base-login
            login_type="passwd"
            show_title=""
            relevanceTable="user_info"
            @loginSuccess="onPasswdLoginSuccess"
            @loginFail="onPasswdLoginFail"
          >
            <template #default>
              <view class="space-y-4">
                <uni-forms label-position="top" label-width="100%" class="w-full">
                  <uni-forms-item required label="手机号" name="phone_number">
                    <uni-easyinput
                      type="text"
                      v-model="loginForm.phone_number"
                      placeholder="请输入手机号"
                      class="box-border"
                    />
                  </uni-forms-item>

                  <uni-forms-item required label="密码" name="password">
                    <uni-easyinput
                      type="password"
                      v-model="loginForm.password"
                      placeholder="请输入密码"
                      class="box-border"
                    />
                  </uni-forms-item>
                </uni-forms>

                <button
                  class="w-full box-border bg-gradient-to-r from-tech-blue-500 to-tech-blue-600 text-white rounded-full px-4 py-3 font-semibold transition-transform active:scale-95"
                  @click="handlePasswdLoginSubmit"
                >
                  登录
                </button>

                <view class="text-center">
                  <text
                    class="text-caption text-tech-blue-600"
                    @click="closePasswdLoginPopup"
                  >
                    返回
                  </text>
                </view>
              </view>
            </template>
          </base-login>
        </view>
      </uni-popup>

      <!-- 加载遮罩 -->
      <view
        v-if="loading"
        class="fixed inset-0 z-50 flex items-center justify-center bg-white/90 backdrop-blur-md"
      >
        <view class="flex flex-col items-center">
          <!-- 脉冲加载动画 -->
          <view class="relative mb-4 size-16">
            <view class="absolute inset-0 animate-ping rounded-full border-2 border-tech-blue-400/30" />
            <view class="absolute inset-2 animate-spin rounded-full border-2 border-tech-blue-500" />
            <view class="absolute inset-4 rounded-full bg-gradient-to-br from-tech-blue-500 to-tech-blue-600" />
          </view>
          <text class="text-sm font-light tracking-wider text-tech-blue-600">
            正在授权...
          </text>
        </view>
      </view>
    </view>
  </base-layout>
</template>

<script setup>
const { proxy } = getCurrentInstance();

const loading = ref(false);

// 登录模式：wechat-微信登录, passwd-账户密码登录, register-注册
const loginMode = ref('wechat');

// 账户密码登录表单
const loginForm = ref({
  phone_number: '',
  password: ''
});

// 注册表单
const registerForm = ref({
  phone_number: '',
  username: '',
  password: '',
  role_enum_role_enum_id_1: ''
});

// 角色选项
const roleOptions = ref([
  { value: 1, text: '居民' },
  { value: 2, text: '物业' }
]);

// 微信登录处理
async function handleWechatLogin() {
  // base-login组件会自动处理微信授权
  // 这里可以添加一些视觉反馈
  loading.value = true;
}

// 打开账户密码登录弹窗
function openPasswdLoginPopup() {
  proxy.$refs.passwdLoginPopup.open();
}

// 关闭账户密码登录弹窗
function closePasswdLoginPopup() {
  proxy.$refs.passwdLoginPopup.close();
}

// 账户密码登录提交
async function handlePasswdLoginSubmit() {
  // 验证手机号
  if (!loginForm.value.phone_number) {
    await proxy.$app.ui.toast()
      .level("error")
      .duration(3000)
      .message("请输入手机号");
    return;
  }
  if (!validatePhone(loginForm.value.phone_number)) {
    await proxy.$app.ui.toast()
      .level("error")
      .duration(3000)
      .message("手机号格式不正确");
    return;
  }

  // 验证密码
  if (!loginForm.value.password) {
    await proxy.$app.ui.toast()
      .level("error")
      .duration(3000)
      .message("请输入密码");
    return;
  }
  if (loginForm.value.password.length < 6) {
    await proxy.$app.ui.toast()
      .level("error")
      .duration(3000)
      .message("密码长度不能少于6位");
    return;
  }

  loading.value = true;
}

// 账户密码登录成功回调
async function onPasswdLoginSuccess() {
  closePasswdLoginPopup();
  await onLoginSuccess();
}

// 账户密码登录失败回调
async function onPasswdLoginFail() {
  loading.value = false;
  await proxy.$app.ui.toast()
    .level("error")
    .duration(4000)
    .message("登录失败，请检查账号密码");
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
    .message("授权失败，请重试");
}

// 验证手机号格式
function validatePhone(phone) {
  const phoneRegex = /^1[3-9]\d{9}$/;
  return phoneRegex.test(phone);
}

// 注册处理
async function handleRegister() {
  // 验证手机号
  if (!registerForm.value.phone_number) {
    await proxy.$app.ui.toast()
      .level("error")
      .duration(3000)
      .message("请输入手机号");
    return;
  }
  if (!validatePhone(registerForm.value.phone_number)) {
    await proxy.$app.ui.toast()
      .level("error")
      .duration(3000)
      .message("手机号格式不正确");
    return;
  }

  // 验证密码
  if (!registerForm.value.password) {
    await proxy.$app.ui.toast()
      .level("error")
      .duration(3000)
      .message("请输入密码");
    return;
  }
  if (registerForm.value.password.length < 6) {
    await proxy.$app.ui.toast()
      .level("error")
      .duration(3000)
      .message("密码长度不能少于6位");
    return;
  }

  // 验证角色
  if (!registerForm.value.role_enum_role_enum_id_1) {
    await proxy.$app.ui.toast()
      .level("error")
      .duration(3000)
      .message("请选择角色");
    return;
  }

  try {
    loading.value = true;

    const result = await proxy.$app.auth.register({
      phone_number: registerForm.value.phone_number,
      username: registerForm.value.username || '',
      password: registerForm.value.password,
      role_enum_role_enum_id_1: registerForm.value.role_enum_role_enum_id_1
    });

    if (result.success) {
      await proxy.$app.ui.toast()
        .level("success")
        .duration(3000)
        .message("注册成功");

      // 注册成功后自动登录并跳转
      const userRes = await proxy.$app.auth.getUser();
      if (userRes.success) {
        const userData = userRes.data;
        const userRole = userData.role_enum_role_enum_id_1;

        if (userRole == 1) {
          await proxy.$app.router.navigate.to()
            .url('/pages/resident_home/index')
            .type('page');
        } else if (userRole == 2) {
          await proxy.$app.router.navigate.to()
            .url('/pages/property_home/index')
            .type('page');
        } else {
          await proxy.$app.router.navigate.to()
            .url('/pages/resident_home/index')
            .type('page');
        }
      } else {
        await proxy.$app.router.navigate.to()
          .url('/pages/resident_home/index')
          .type('page');
      }
    } else {
      await proxy.$app.ui.toast()
        .level("error")
        .duration(3000)
        .message(result.message || "注册失败，请重试");
    }
  } catch (error) {
    console.error('注册失败:', error);
    await proxy.$app.ui.toast()
      .level("error")
      .duration(3000)
      .message("注册失败，请重试");
  } finally {
    loading.value = false;
  }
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
  background-color: #ffffff !important;
  border: 1px solid rgba(24, 144, 255, 0.3) !important;
  border-radius: 12px !important;
  color: #262626 !important;
}

::v-deep .uni-easyinput__content-input {
  background-color: transparent !important;
  color: #262626 !important;
  border-radius: 12px !important;
}

::v-deep .uni-easyinput__placeholder {
  color: #a3a3a3 !important;
}

::v-deep .uni-easyinput__content.input-focus {
  border-color: #1890FF !important;
  box-shadow: 0 0 0 2px rgba(24, 144, 255, 0.2) !important;
  background: #ffffff !important;
}

::v-deep .uni-forms-item__label {
  color: #1890FF !important;
  letter-spacing: 0.5px;
  font-weight: 600;
}
</style>