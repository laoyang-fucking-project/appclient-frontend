<template>
  <base-layout>
    <!-- 背景层 -->
    <view
      class="absolute left-0 top-0 h-screen w-full overflow-hidden"
      style="position: fixed; z-index: -1;"
    >
      <!-- 主背景层：科技蓝浅色渐变 -->
      <view class="absolute inset-0 bg-gradient-to-b from-tech-blue-50 via-tech-blue-100 to-tech-blue-50" />
    </view>

    <!-- 主内容区域 -->
    <view class="box-border min-h-screen p-4 pb-20">
      <!-- 页面标题 -->
      <view class="mb-8 pt-4">
        <view class="mb-2 flex items-center gap-3">
          <base-icon
            type="heart-filled"
            size="28"
            color="#1890FF"
          />
          <text class="text-hero font-extrabold tracking-tight text-tech-blue-700">
            关怀模式
          </text>
        </view>
        <text class="text-body text-tech-blue-500">
          为长辈优化界面，提供更贴心的使用体验
        </text>
      </view>

      <!-- 主功能卡片 -->
      <view class="mb-6 overflow-hidden rounded-2xl border border-tech-blue-200 bg-white shadow-xl">
        <!-- 卡片头部渐变 -->
        <view class="h-2 bg-gradient-to-r from-tech-blue-500 to-tech-blue-600" />
      
        <view class="p-6">
          <!-- 模式状态展示 -->
          <view class="mb-8 flex flex-col items-center">
            <view class="relative mb-4 size-32">
              <!-- 外圈光环 -->
              <view
                v-if="careModeEnabled"
                class="absolute inset-0 animate-pulse rounded-full border-4 border-tech-blue-300"
              />
              <!-- 内圈图标 -->
              <view class="absolute inset-4 flex items-center justify-center rounded-full bg-gradient-to-br from-tech-blue-50 to-tech-blue-100 shadow-inner">
                <base-icon
                  :type="careModeEnabled ? 'heart-filled' : 'heart'"
                  size="48"
                  :color="careModeEnabled ? '#1890FF' : '#737373'"
                />
              </view>
              <!-- 状态指示器 -->
              <view
                v-if="careModeEnabled"
                class="absolute -right-1 -top-1 flex size-8 items-center justify-center rounded-full bg-gradient-to-br from-tech-blue-500 to-tech-blue-600 shadow-lg"
              >
                <base-icon
                  type="checkmarkempty"
                  size="16"
                  color="#ffffff"
                />
              </view>
            </view>
          
            <text class="mb-2 text-title font-bold text-tech-blue-700">
              {{ careModeEnabled ? '关怀模式已开启' : '关怀模式已关闭' }}
            </text>
            <text class="max-w-xs text-center text-body text-tech-blue-500">
              {{ careModeEnabled ? '大字体、简化界面、语音播报已启用' : '点击下方开关开启长辈专属模式' }}
            </text>
          </view>

          <!-- 主开关 -->
          <view class="mb-8">
            <view class="flex items-center justify-between rounded-xl border border-tech-blue-200 bg-tech-blue-50 p-4">
              <view class="flex items-center gap-3">
                <view class="flex size-10 items-center justify-center rounded-lg bg-gradient-to-br from-tech-blue-100 to-tech-blue-200">
                  <base-icon
                    type="settings"
                    size="20"
                    color="#1890FF"
                  />
                </view>
                <view>
                  <text class="block text-subtitle font-semibold text-tech-blue-700">
                    一键开启关怀模式
                  </text>
                  <text class="text-caption text-tech-blue-500">
                    简化界面 · 大字体 · 语音辅助
                  </text>
                </view>
              </view>
            
              <view
                :class="['relative h-8 w-14 rounded-full transition-all duration-300', careModeEnabled ? 'bg-gradient-to-r from-tech-blue-500 to-tech-blue-600' : 'bg-neutral-300']"
                @click="toggleCareMode"
              >
                <view :class="['absolute top-1 size-6 rounded-full bg-white shadow-lg transition-transform duration-300', careModeEnabled ? 'left-7' : 'left-1']" />
              </view>
            </view>
          </view>

          <!-- 字体大小调节 -->
          <view class="mb-6 rounded-xl border border-tech-blue-200 bg-tech-blue-50 p-4">
            <view class="mb-3 flex items-center justify-between">
              <view class="flex items-center gap-3">
                <view class="flex size-10 items-center justify-center rounded-lg bg-gradient-to-br from-tech-blue-100 to-tech-blue-200">
                  <base-icon
                    type="headphones"
                    size="20"
                    color="#1890FF"
                  />
                </view>
                <view>
                  <text class="block text-subtitle font-semibold text-tech-blue-700">
                    字体大小调节
                  </text>
                  <text class="text-caption text-tech-blue-500">
                    调整界面文字显示大小
                  </text>
                </view>
              </view>
              <view class="rounded-lg bg-tech-blue-100 px-3 py-1">
                <text class="text-subtitle font-semibold text-tech-blue-600">
                  {{ fontSizeLabel }}
                </text>
              </view>
            </view>
            
            <view class="mt-4">
              <slider
                :value="fontSize * 100"
                min="100"
                max="150"
                step="10"
                activeColor="#1890FF"
                backgroundColor="#d4d4d4"
                block-size="20"
                block-color="#1890FF"
                @changing="onFontSizeChanging"
                @change="onFontSizeChange"
              />
              <view class="mt-2 flex justify-between text-caption text-tech-blue-500">
                <text>标准</text>
                <text>大号</text>
                <text>超大</text>
              </view>
            </view>
          </view>

          <!-- 语音播报开关 -->
          <view class="mb-6 rounded-xl border border-tech-blue-200 bg-tech-blue-50 p-4">
            <view class="flex items-center justify-between">
              <view class="flex items-center gap-3">
                <view class="flex size-10 items-center justify-center rounded-lg bg-gradient-to-br from-tech-blue-100 to-tech-blue-200">
                  <base-icon
                    type="sound-filled"
                    size="20"
                    color="#1890FF"
                  />
                </view>
                <view>
                  <text class="block text-subtitle font-semibold text-tech-blue-700">
                    语音播报
                  </text>
                  <text class="text-caption text-tech-blue-500">
                    开启后重要信息将自动语音播报
                  </text>
                </view>
              </view>
            
              <view
                :class="['relative h-8 w-14 rounded-full transition-all duration-300', speechEnabled ? 'bg-gradient-to-r from-tech-blue-500 to-tech-blue-600' : 'bg-neutral-300']"
                @click="toggleSpeechEnabled"
              >
                <view :class="['absolute top-1 size-6 rounded-full bg-white shadow-lg transition-transform duration-300', speechEnabled ? 'left-7' : 'left-1']" />
              </view>
            </view>
          </view>

          <!-- 效果预览区 -->
          <view class="rounded-xl border border-tech-blue-200 bg-tech-blue-50 p-4">
            <text class="mb-3 block text-subtitle font-semibold text-tech-blue-700">
              效果预览
            </text>
            <view class="rounded-lg bg-white p-4 border border-tech-blue-200">
              <text class="block text-tech-blue-700" :style="{ fontSize: fontSize + 'rem', lineHeight: 1.6 }">
                这是一段预览文字，展示关怀模式效果
              </text>
            </view>
          </view>

          <!-- 功能说明 -->
          <view class="mt-6 space-y-4">
            <view class="flex items-start gap-3 rounded-lg bg-tech-blue-50 p-3 border border-tech-blue-200">
              <view class="flex size-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-tech-blue-100 to-tech-blue-200">
                <base-icon
                  type="headphones"
                  size="16"
                  color="#1890FF"
                />
              </view>
              <view>
                <text class="mb-1 block text-subtitle font-semibold text-tech-blue-700">
                  大字体显示
                </text>
                <text class="text-caption text-tech-blue-500">
                  所有文字放大150%，阅读更轻松
                </text>
              </view>
            </view>

            <view class="flex items-start gap-3 rounded-lg bg-tech-blue-50 p-3 border border-tech-blue-200">
              <view class="w1-8 flex h-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-tech-blue-100 to-tech-blue-200">
                <base-icon
                  type="eye"
                  size="16"
                  color="#1890FF"
                />
              </view>
              <view>
                <text class="mb-1 block text-subtitle font-semibold text-tech-blue-700">
                  简化界面
                </text>
                <text class="text-caption text-tech-blue-500">
                  隐藏复杂功能，只保留核心操作
                </text>
              </view>
            </view>

            <view class="flex items-start gap-3 rounded-lg bg-tech-blue-50 p-3 border border-tech-blue-200">
              <view class="flex size-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-tech-blue-100 to-tech-blue-200">
                <base-icon
                  type="sound-filled"
                  size="16"
                  color="#1890FF"
                />
              </view>
              <view>
                <text class="mb-1 block text-subtitle font-semibold text-tech-blue-700">
                  语音播报
                </text>
                <text class="text-caption text-tech-blue-500">
                  重要信息自动语音提示
                </text>
              </view>
            </view>
          </view>
        </view>
      </view>

      <!-- 使用提示 -->
      <view class="rounded-xl border border-tech-blue-200 bg-tech-blue-50 p-4">
        <view class="flex items-start gap-3">
          <base-icon
            type="info"
            size="20"
            color="#1890FF"
          />
          <view class="flex-1">
            <text class="mb-2 block text-subtitle font-semibold text-tech-blue-700">
              使用提示
            </text>
            <text class="text-body text-tech-blue-600">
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
        <view class="rounded-xl border border-tech-blue-200 bg-white p-4">
          <text class="mb-3 block text-subtitle font-semibold text-tech-blue-700">
            语音播报测试
          </text>
          <text class="mb-4 text-body text-tech-blue-600">
            测试当前语音播报是否正常工作
          </text>
        
          <view class="flex gap-3">
            <view
              class="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-tech-blue-500 to-tech-blue-600 p-3 transition-opacity active:opacity-90"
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
              class="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-tech-blue-500 to-tech-blue-600 p-3 transition-opacity active:opacity-90"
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
      class="fixed inset-0 z-50 flex items-center justify-center bg-tech-blue-50/90 backdrop-blur-md"
    >
      <view class="flex flex-col items-center">
        <view class="relative mb-4 size-20">
          <view class="absolute inset-0 animate-ping rounded-full border-2 border-tech-blue-300" />
          <view class="absolute inset-2 animate-spin rounded-full border-2 border-tech-blue-500" />
          <view class="absolute inset-4 rounded-full bg-gradient-to-br from-tech-blue-500 to-tech-blue-600" />
        </view>
        <text class="text-sm font-light tracking-wider text-tech-blue-600">
          加载中...
        </text>
      </view>
    </view>

    <!-- 操作确认弹窗 -->
    <uni-popup
      ref="confirmPopup"
      type="center"
    >
      <view class="w-80 rounded-2xl border border-tech-blue-200 bg-white p-6">
        <text class="mb-3 block text-title font-bold text-tech-blue-700">
          {{ popupTitle }}
        </text>
        <text class="mb-6 text-body text-tech-blue-600">
          {{ popupMessage }}
        </text>

        <view class="flex gap-3">
          <view
            class="flex flex-1 items-center justify-center rounded-xl border border-tech-blue-500 bg-white p-3 transition-opacity active:opacity-90"
            @click="handleConfirmCancel"
          >
            <text class="font-semibold text-tech-blue-600">
              取消
            </text>
          </view>
          <view
            class="flex flex-1 items-center justify-center rounded-xl bg-gradient-to-r from-tech-blue-500 to-tech-blue-600 p-3 transition-opacity active:opacity-90"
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
const fontSize = ref(1.0);
const speechEnabled = ref(false);
const isLoading = ref(false);
const currentUser = ref(null);
const audioPlayer = ref(null);
const isPlaying = ref(false);
const confirmPopup = ref(null);
const popupTitle = ref('');
const popupMessage = ref('');
const pendingAction = ref(null);

// 字体大小显示文本
const fontSizeLabel = computed(() => {
    if (fontSize.value <= 1.1) return '标准';
    if (fontSize.value <= 1.3) return '大号';
    return '超大';
});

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
            fontSize.value = setting.font_size || 1.0;
            speechEnabled.value = setting.speech_enabled == true || setting.speech_enabled == 1;
            console.log('加载关怀模式设置:', setting);
        } else {
            // 没有设置记录，创建默认设置
            careModeEnabled.value = false;
            fontSize.value = 1.0;
            speechEnabled.value = false;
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
                font_size: fontSize.value,
                speech_enabled: speechEnabled.value,
            }).eq('care_mode_setting_id', settingId);
        } else {
            // 创建新设置
            result = await proxy.$app.db.from('care_mode_setting').insert().values({
                user_info_user_info_id_1: currentUser.value.user_info_id,
                enabled: enabled,
                font_size: fontSize.value,
                speech_enabled: speechEnabled.value,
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

// 保存字体大小设置
const onFontSizeChanging = (e) => {
    // 滑动过程中实时更新显示
    fontSize.value = e.detail.value / 100;
};

const onFontSizeChange = async (e) => {
    // 滑动结束后保存
    fontSize.value = e.detail.value / 100;
    await saveFontSize();
};

// 切换语音播报开关
const toggleSpeechEnabled = async () => {
    speechEnabled.value = !speechEnabled.value;
    await saveSpeechEnabled();
};

const saveFontSize = async () => {
    if (!currentUser.value) return;
    
    try {
        const queryResult = await proxy.$app.db.from('care_mode_setting').list().eq('user_info_user_info_id_1', currentUser.value.user_info_id);
        
        if (queryResult.success && queryResult.data && queryResult.data.length > 0) {
            const settingId = queryResult.data[0].care_mode_setting_id;
            await proxy.$app.db.from('care_mode_setting').update().set({
                font_size: fontSize.value,
            }).eq('care_mode_setting_id', settingId);
        } else {
            await proxy.$app.db.from('care_mode_setting').insert().values({
                user_info_user_info_id_1: currentUser.value.user_info_id,
                enabled: false,
                font_size: fontSize.value,
                speech_enabled: false,
            });
        }
        
        await proxy.$app.ui.toast().level('success').message('设置已保存').duration(2000);
    } catch (error) {
        console.error('保存字体大小失败:', error);
        await proxy.$app.ui.toast().level('error').message('保存失败').duration(3000);
    }
};

// 保存语音播报设置
const saveSpeechEnabled = async () => {
    if (!currentUser.value) return;
    
    try {
        const queryResult = await proxy.$app.db.from('care_mode_setting').list().eq('user_info_user_info_id_1', currentUser.value.user_info_id);
        
        if (queryResult.success && queryResult.data && queryResult.data.length > 0) {
            const settingId = queryResult.data[0].care_mode_setting_id;
            await proxy.$app.db.from('care_mode_setting').update().set({
                speech_enabled: speechEnabled.value,
            }).eq('care_mode_setting_id', settingId);
        } else {
            await proxy.$app.db.from('care_mode_setting').insert().values({
                user_info_user_info_id_1: currentUser.value.user_info_id,
                enabled: false,
                font_size: 1.0,
                speech_enabled: speechEnabled.value,
            });
        }
        
        await proxy.$app.ui.toast().level('success').message('设置已保存').duration(2000);
    } catch (error) {
        console.error('保存语音播报设置失败:', error);
        await proxy.$app.ui.toast().level('error').message('保存失败').duration(3000);
    }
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
  background: rgba(230, 247, 255, 0.95) !important;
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