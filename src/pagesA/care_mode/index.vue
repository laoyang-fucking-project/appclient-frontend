<template>
  <base-layout>
    <!-- 背景层 -->
    <view
      class="absolute left-0 top-0 h-screen w-full overflow-hidden"
      style="position: fixed; z-index: -1;"
    >
      <!-- 主背景层：深色渐变 -->
      <view class="absolute inset-0 bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-900" />
    
      <!-- 几何光效点缀 -->
      <view class="absolute -left-10 top-1/4 size-60 rounded-full bg-gradient-to-tr from-secondary-500/5 via-transparent to-transparent blur-3xl" />
      <view class="from-primary-600/3 absolute -right-10 bottom-1/3 size-80 rounded-full bg-gradient-to-tl via-transparent to-transparent blur-3xl" />
    
      <!-- 装饰网格 -->
      <view
        class="absolute inset-0 opacity-5"
        style="background-image: linear-gradient(to right, #f5c369 1px, transparent 1px), linear-gradient(to bottom, #f5c369 1px, transparent 1px); background-size: 20px 20px;"
      />
    </view>

    <!-- 主内容区域 -->
    <view class="box-border min-h-screen p-4 pb-20">
      <!-- 页面标题 -->
      <view class="mb-8 pt-4">
        <view class="mb-2 flex items-center gap-3">
          <base-icon
            type="heart-filled"
            size="28"
            color="#f5c369"
          />
          <text class="text-hero font-extrabold tracking-tight text-white">
            关怀模式
          </text>
        </view>
        <text class="text-body text-neutral-400">
          为长辈优化界面，提供更贴心的使用体验
        </text>
      </view>

      <!-- 主功能卡片 -->
      <view class="mb-6 overflow-hidden rounded-2xl border border-neutral-700 bg-neutral-800 bg-opacity-70 shadow-2xl backdrop-blur-md">
        <!-- 卡片头部渐变 -->
        <view class="h-2 bg-gradient-to-r from-secondary-500 via-secondary-600 to-primary-500" />
      
        <view class="p-6">
          <!-- 模式状态展示 -->
          <view class="mb-8 flex flex-col items-center">
            <view class="relative mb-4 size-32">
              <!-- 外圈光环 -->
              <view
                v-if="careModeEnabled"
                class="absolute inset-0 animate-pulse rounded-full border-4 border-secondary-500/30"
              />
              <!-- 内圈图标 -->
              <view class="absolute inset-4 flex items-center justify-center rounded-full bg-gradient-to-br from-neutral-800 to-neutral-900 shadow-inner">
                <base-icon
                  :type="careModeEnabled ? 'heart-filled' : 'heart'"
                  size="48"
                  :color="careModeEnabled ? '#f5c369' : '#737373'"
                />
              </view>
              <!-- 状态指示器 -->
              <view
                v-if="careModeEnabled"
                class="absolute -right-1 -top-1 flex size-8 items-center justify-center rounded-full bg-gradient-to-br from-secondary-500 to-secondary-600 shadow-lg"
              >
                <base-icon
                  type="checkmarkempty"
                  size="16"
                  color="#1b1f24"
                />
              </view>
            </view>
          
            <text class="mb-2 text-title font-bold text-white">
              {{ careModeEnabled ? '关怀模式已开启' : '关怀模式已关闭' }}
            </text>
            <text class="max-w-xs text-center text-body text-neutral-400">
              {{ careModeEnabled ? '大字体、简化界面、语音播报已启用' : '点击下方开关开启长辈专属模式' }}
            </text>
          </view>

          <!-- 主开关 -->
          <view class="mb-8">
            <view class="flex items-center justify-between rounded-xl border border-neutral-700 bg-neutral-900 bg-opacity-50 p-4">
              <view class="flex items-center gap-3">
                <view class="flex size-10 items-center justify-center rounded-lg bg-gradient-to-br from-secondary-500/20 to-secondary-600/20">
                  <base-icon
                    type="settings"
                    size="20"
                    color="#f5c369"
                  />
                </view>
                <view>
                  <text class="block text-subtitle font-semibold text-white">
                    一键开启关怀模式
                  </text>
                  <text class="text-caption text-neutral-500">
                    简化界面 · 大字体 · 语音辅助
                  </text>
                </view>
              </view>
            
              <view
                :class="['relative h-8 w-14 rounded-full transition-all duration-300', careModeEnabled ? 'bg-gradient-to-r from-secondary-500 to-secondary-600' : 'bg-neutral-700']"
                @click="toggleCareMode"
              >
                <view :class="['absolute top-1 size-6 rounded-full bg-white shadow-lg transition-transform duration-300', careModeEnabled ? 'left-7' : 'left-1']" />
              </view>
            </view>
          </view>

          <!-- 功能说明 -->
          <view class="space-y-4">
            <view class="flex items-start gap-3 rounded-lg bg-neutral-900 bg-opacity-30 p-3">
              <view class="flex size-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-primary-500/20 to-primary-600/20">
                <base-icon
                  type="headphones"
                  size="16"
                  color="#8799ab"
                />
              </view>
              <view>
                <text class="mb-1 block text-subtitle font-semibold text-white">
                  大字体显示
                </text>
                <text class="text-caption text-neutral-400">
                  所有文字放大150%，阅读更轻松
                </text>
              </view>
            </view>
          
            <view class="flex items-start gap-3 rounded-lg bg-neutral-900 bg-opacity-30 p-3">
              <view class="w1-8 flex h-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-success-500/20 to-success-600/20">
                <base-icon
                  type="eye"
                  size="16"
                  color="#69c369"
                />
              </view>
              <view>
                <text class="mb-1 block text-subtitle font-semibold text-white">
                  简化界面
                </text>
                <text class="text-caption text-neutral-400">
                  隐藏复杂功能，只保留核心操作
                </text>
              </view>
            </view>
          
            <view class="flex items-start gap-3 rounded-lg bg-neutral-900 bg-opacity-30 p-3">
              <view class="flex size-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-warning-500/20 to-warning-600/20">
                <base-icon
                  type="sound-filled"
                  size="16"
                  color="#ffb900"
                />
              </view>
              <view>
                <text class="mb-1 block text-subtitle font-semibold text-white">
                  语音播报
                </text>
                <text class="text-caption text-neutral-400">
                  重要信息自动语音提示
                </text>
              </view>
            </view>
          </view>
        </view>
      </view>

      <!-- 使用提示 -->
      <view class="rounded-xl border border-primary-800/30 bg-gradient-to-r from-primary-900/30 to-primary-800/20 p-4 backdrop-blur-sm">
        <view class="flex items-start gap-3">
          <base-icon
            type="info"
            size="20"
            color="#8799ab"
          />
          <view class="flex-1">
            <text class="mb-2 block text-subtitle font-semibold text-white">
              使用提示
            </text>
            <text class="text-body text-neutral-300">
              开启关怀模式后，系统界面将自动调整。如需恢复原界面，请再次关闭此开关。语音播报功能需要设备扬声器正常工作。
            </text>
          </view>
        </view>
      </view>

      <!-- 语音测试区域 -->
      <view
        v-if="careModeEnabled"
        class="mt-6"
      >
        <view class="rounded-xl border border-neutral-700 bg-neutral-800 bg-opacity-50 p-4 backdrop-blur-sm">
          <text class="mb-3 block text-subtitle font-semibold text-white">
            语音播报测试
          </text>
          <text class="mb-4 text-body text-neutral-400">
            测试当前语音播报是否正常工作
          </text>
        
          <view class="flex gap-3">
            <view
              class="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-secondary-500 to-secondary-600 p-3 transition-opacity active:opacity-90"
              @click="testVoice"
            >
              <base-icon
                type="sound-filled"
                size="18"
                color="#ffffff"
              />
              <text class="font-semibold text-white">
                测试语音
              </text>
            </view>
          
            <view
              v-if="audioPlayer"
              class="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary-500 to-primary-600 p-3 transition-opacity active:opacity-90"
              @click="toggleAudioPlayback"
            >
              <base-icon
                :type="isPlaying ? 'pause' : 'play'"
                size="18"
                color="#ffffff"
              />
              <text class="font-semibold text-white">
                {{ isPlaying ? '暂停' : '播放' }}
              </text>
            </view>
          </view>
        </view>
      </view>
    </view>

    <!-- 加载状态 -->
    <view
      v-if="isLoading"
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
      </view>
    </view>

    <!-- 操作确认弹窗 -->
    <uni-popup
      ref="confirmPopup"
      type="center"
    >
      <view class="w-80 rounded-2xl border border-neutral-700 bg-neutral-800 bg-opacity-90 p-6 backdrop-blur-md">
        <text class="mb-3 block text-title font-bold text-white">
          {{ popupTitle }}
        </text>
        <text class="mb-6 text-body text-neutral-300">
          {{ popupMessage }}
        </text>
      
        <view class="flex gap-3">
          <view
            class="flex flex-1 items-center justify-center rounded-xl bg-neutral-700 p-3 transition-opacity active:opacity-90"
            @click="handleConfirmCancel"
          >
            <text class="font-semibold text-white">
              取消
            </text>
          </view>
          <view
            class="flex flex-1 items-center justify-center rounded-xl bg-gradient-to-r from-secondary-500 to-secondary-600 p-3 transition-opacity active:opacity-90"
            @click="handleConfirmOk"
          >
            <text class="font-semibold text-white">
              确认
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
const careModeEnabled = ref(false);
const isLoading = ref(false);
const currentUser = ref(null);
const audioPlayer = ref(null);
const isPlaying = ref(false);
const confirmPopup = ref(null);
const popupTitle = ref('');
const popupMessage = ref('');
const pendingAction = ref(null);

// 格式化日期函数
function formatDate(date, format = "YYYY-MM-DD HH:mm:ss") {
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

// 加载关怀模式设置
const loadCareModeSetting = async () => {
    if (!currentUser.value) return;
    
    isLoading.value = true;
    try {
        // 查询当前用户的关怀模式设置
        const result = await proxy.$app.db.from('care_mode_setting').list().eq('user_info_user_info_id_1', currentUser.value.user_info_id);
        
        if (result.success && result.data && result.data.length > 0) {
            // 找到用户的设置
            const setting = result.data[0];
            careModeEnabled.value = setting.enabled == true || setting.enabled == 1;
            console.log('加载关怀模式设置:', setting);
        } else {
            // 没有设置记录，创建默认设置
            careModeEnabled.value = false;
            console.log('未找到关怀模式设置，使用默认值');
        }
    } catch (error) {
        console.error('加载关怀模式设置失败:', error);
        await proxy.$app.ui.toast().level('error').message('加载设置失败').duration(3000);
    } finally {
        isLoading.value = false;
    }
};

// 保存关怀模式设置
const saveCareModeSetting = async (enabled) => {
    if (!currentUser.value) return;
    
    isLoading.value = true;
    try {
        // 先查询是否已存在设置
        const queryResult = await proxy.$app.db.from('care_mode_setting').list().eq('user_info_user_info_id_1', currentUser.value.user_info_id);
        
        let result;
        if (queryResult.success && queryResult.data && queryResult.data.length > 0) {
            // 更新现有设置
            const settingId = queryResult.data[0].care_mode_setting_id;
            result = await proxy.$app.db.from('care_mode_setting').update().set({
                enabled: enabled,
            }).eq('care_mode_setting_id', settingId);
        } else {
            // 创建新设置
            result = await proxy.$app.db.from('care_mode_setting').insert().values({
                user_info_user_info_id_1: currentUser.value.user_info_id,
                enabled: enabled,
            });
        }
        
        if (result.success) {
            careModeEnabled.value = enabled;
            await proxy.$app.ui.toast().level('success').message(`关怀模式已${enabled ? '开启' : '关闭'}`).duration(3000);
            
            // 应用界面调整
            applyInterfaceAdjustments(enabled);
        } else {
            throw new Error(result.message || '保存失败');
        }
    } catch (error) {
        console.error('保存关怀模式设置失败:', error);
        await proxy.$app.ui.toast().level('error').message('保存设置失败').duration(3000);
        // 恢复原状态
        careModeEnabled.value = !enabled;
    } finally {
        isLoading.value = false;
    }
};

// 应用界面调整
const applyInterfaceAdjustments = (enabled) => {
    if (enabled) {
        // 开启关怀模式：应用大字体和简化样式
        document.documentElement.style.fontSize = '150%';
        // 这里可以添加更多界面调整逻辑
        console.log('应用关怀模式界面调整');
    } else {
        // 关闭关怀模式：恢复原样式
        document.documentElement.style.fontSize = '100%';
        console.log('恢复原界面样式');
    }
};

// 切换关怀模式
const toggleCareMode = () => {
    const newState = !careModeEnabled.value;
    popupTitle.value = newState ? '开启关怀模式' : '关闭关怀模式';
    popupMessage.value = newState 
        ? '确认开启关怀模式？系统将调整为大字体、简化界面并启用语音播报功能。' 
        : '确认关闭关怀模式？系统将恢复为标准界面显示。';
    pendingAction.value = () => saveCareModeSetting(newState);
    
    // 显示确认弹窗
    nextTick(() => {
        confirmPopup.value.open();
    });
};

// 测试语音播报
const testVoice = async () => {
    if (!careModeEnabled.value) {
        await proxy.$app.ui.toast().level('warning').message('请先开启关怀模式').duration(3000);
        return;
    }
    
    isLoading.value = true;
    try {
        // 生成测试语音
        const testText = '您好，这是关怀模式语音测试。当前时间' + formatDate(new Date(), 'HH点mm分') + '，祝您使用愉快。';
        const result = await proxy.$app.ai.textToSpeech().text(testText);
        
        if (result.success && result.data) {
            // 创建音频播放器
            if (audioPlayer.value) {
                audioPlayer.value.destroy();
            }
            
            audioPlayer.value = new proxy.$audioPlayer({
                src: result.data,
                autoplay: true,
                loop: false,
            });
            
            // 监听播放状态
            audioPlayer.value.on('play', () => {
                isPlaying.value = true;
            });
            
            audioPlayer.value.on('pause', () => {
                isPlaying.value = false;
            });
            
            audioPlayer.value.on('ended', () => {
                isPlaying.value = false;
            });
            
            await proxy.$app.ui.toast().level('success').message('语音测试开始').duration(2000);
        } else {
            throw new Error(result.message || '语音生成失败');
        }
    } catch (error) {
        console.error('语音测试失败:', error);
        await proxy.$app.ui.toast().level('error').message('语音测试失败').duration(3000);
    } finally {
        isLoading.value = false;
    }
};

// 切换音频播放状态
const toggleAudioPlayback = () => {
    if (!audioPlayer.value) return;
    
    if (isPlaying.value) {
        audioPlayer.value.pause();
    } else {
        audioPlayer.value.play();
    }
};

// 确认弹窗处理
const handleConfirmOk = () => {
    confirmPopup.value.close();
    if (pendingAction.value) {
        pendingAction.value();
    }
};

const handleConfirmCancel = () => {
    confirmPopup.value.close();
    pendingAction.value = null;
};

// 获取当前用户信息
const getCurrentUser = async () => {
    isLoading.value = true;
    try {
        const result = await proxy.$app.auth.getUser();
        if (result.success) {
            currentUser.value = result.data;
            console.log('当前用户:', currentUser.value);
            // 加载用户的关怀模式设置
            await loadCareModeSetting();
        } else {
            throw new Error('获取用户信息失败');
        }
    } catch (error) {
        console.error('获取用户信息失败:', error);
        await proxy.$app.ui.toast().level('error').message('获取用户信息失败').duration(3000);
    } finally {
        isLoading.value = false;
    }
};

// 页面加载
onLoad(() => {
    getCurrentUser();
});

// 页面卸载时清理资源
onUnload(() => {
    if (audioPlayer.value) {
        audioPlayer.value.destroy();
        audioPlayer.value = null;
    }
});
</script>

<style>
/* 自定义样式 */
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

/* 卡片点击效果 */
.active-scale:active {
  transform: scale(0.98);
}

/* 开关动画 */
@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}

.animate-pulse {
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.animate-spin {
  animation: spin 1s linear infinite;
}

/* 关怀模式大字体样式 */
.care-mode-large-text {
  font-size: 1.5em !important;
  line-height: 1.8 !important;
}

.care-mode-simplified .complex-element {
  display: none !important;
}
</style>