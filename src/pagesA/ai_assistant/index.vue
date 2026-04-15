<template>
  <base-layout>
    <!-- 背景层 -->
    <view
      class="absolute left-0 top-0 h-screen w-full overflow-hidden"
      style="position: fixed;"
    >
      <!-- 主背景层：科技蓝渐变 -->
      <view class="absolute inset-0 bg-gradient-to-b from-tech-blue-50 via-tech-blue-100 to-tech-blue-50" />

      <!-- 科技风装饰元素 -->
      <view class="absolute right-10 top-20 size-40 rounded-full bg-gradient-to-tr from-tech-blue-400/20 via-tech-blue-300/10 to-transparent blur-3xl" />
      <view class="absolute left-10 bottom-20 size-32 rounded-full bg-gradient-to-bl from-tech-cyan-400/15 via-transparent to-transparent blur-3xl" />

      <!-- 顶部装饰线条 -->
      <view class="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-tech-blue-300/40 to-transparent" />
    </view>

    <!-- 主内容区 -->
    <view class="relative z-10 flex min-h-screen flex-col p-2 pb-20">
      <!-- 顶部标题区 -->
      <view class="mb-6 pt-4">
        <view class="mb-2 flex items-center gap-3">
          <base-icon
            type="chatboxes-filled"
            size="28"
            color="#1890FF"
          />
          <text class="text-title text-tech-blue-700 font-bold">
            社区AI助手
          </text>
        </view>
        <text class="text-caption text-tech-blue-600 font-semibold">
          智能问答，语音播报，为您提供专业的社区服务指南
        </text>
      </view>

      <!-- 快捷问题入口 -->
      <view class="mb-6">
        <text class="mb-3 block text-subtitle text-tech-blue-700 font-semibold">
          快捷提问
        </text>
        <scroll-view
          scroll-x
          class="w-full"
        >
          <view class="inline-flex gap-3 pb-2">
            <view
              v-for="(item, idx) in quickQuestions"
              :key="idx"
              class="shrink-0 rounded-full border border-tech-blue-100 bg-gradient-to-r from-tech-blue-500 to-tech-blue-600 px-5 py-2.5 shadow-lg transition-all active:opacity-80"
              @click="handleQuickQuestion(item.text)"
            >
              <text class="text-sm font-medium text-white">
                {{ item.text }}
              </text>
            </view>
          </view>
        </scroll-view>
      </view>

      <!-- 聊天气泡区域 -->
      <scroll-view
        scroll-y
        class="mb-4 flex-1 rounded-2xl border border-tech-blue-100 bg-white p-3 shadow-md"
        :scroll-into-view="lastMsgAnchor"
        refresher-enabled
        :refresher-triggered="refreshing"
        @refresherrefresh="loadHistory"
      >
        <view class="flex flex-col gap-4">
          <!-- 欢迎语 -->
          <view class="flex justify-start">
            <view class="flex max-w-[85%] items-end gap-2">
              <!-- AI头像 -->
              <image
                src="https://www.codeflying.net/preview/ai-girl7.jpg"
                class="size-10 rounded-full border-2 border-tech-blue-400/40 object-cover shadow-md"
                mode="aspectFill"
              />
              <!-- 气泡内容 -->
              <view class="rounded-2xl border border-tech-blue-100 bg-white px-4 py-3 shadow-md">
                <text class="text-sm text-neutral-700">
                  您好！我是您的社区AI助手，可以为您解答物业报修、访客预约、活动报名等问题，支持语音播报哦~
                </text>
              </view>
            </view>
          </view>

          <!-- 历史消息 -->
          <view
            v-for="(msg, idx) in chatList"
            :id="'msg-' + msg.id"
            :key="msg.id"
            class="flex"
            :class="msg.role == 'user' ? 'justify-end' : 'justify-start'"
          >
            <view
              class="flex max-w-[85%] items-end gap-2"
              :class="msg.role == 'user' ? 'flex-row-reverse' : ''"
            >
              <!-- 头像 -->
              <image
                v-if="msg.role == 'user'"
                src="https://www.codeflying.net/preview/ai-boy4.jpg"
                class="size-10 rounded-full border-2 border-tech-blue-400/40 object-cover shadow-md"
                mode="aspectFill"
              />
              <image
                v-else
                src="https://www.codeflying.net/preview/ai-girl7.jpg"
                class="size-10 rounded-full border-2 border-tech-cyan-400/40 object-cover shadow-md"
                mode="aspectFill"
              />
              
              <!-- 气泡内容 -->
              <view
                class="rounded-2xl px-4 py-3 shadow-md"
                :class="msg.role == 'user' ? 'bg-tech-blue-500 text-white' : 'bg-white border border-tech-blue-100 text-neutral-700'"
              >
                <text
                  class="text-sm"
                  style="white-space: pre-line;"
                >
                  {{ msg.text }}
                </text>
                
                <!-- AI回答的语音控制 -->
                <view
                  v-if="msg.role == 'assistant' && msg.audioUrl"
                  class="mt-2 border-t border-tech-blue-100 pt-2"
                >
                  <view class="flex items-center gap-2">
                    <base-icon
                      :type="currentPlayingId == msg.id ? 'pause' : 'play'"
                      size="18"
                      :color="currentPlayingId == msg.id ? '#1890FF' : '#737373'"
                      class="active:opacity-70"
                      @click="toggleAudioPlay(msg.id, msg.audioUrl)"
                    />
                    <text class="text-xs text-neutral-500">
                      点击播放语音
                    </text>
                  </view>
                </view>

                <!-- 加载中状态 -->
                <view
                  v-if="msg.loading"
                  class="mt-2 flex items-center gap-2"
                >
                  <base-icon
                    type="spinner-cycle"
                    size="16"
                    class="animate-spin"
                    color="#1890FF"
                  />
                  <text class="text-xs text-neutral-500">
                    思考中...
                  </text>
                </view>
              </view>
            </view>
          </view>
          
          <view :id="lastMsgAnchor" />
        </view>
      </scroll-view>

      <!-- 底部输入栏 -->
      <view class="sticky inset-x-0 bottom-0 border-t border-tech-blue-100 bg-white pb-4 pt-3">
        <view class="flex items-center gap-2">
          <uni-easyinput
            v-model="inputText"
            type="text"
            placeholder="请输入您的问题..."
            :clearable="true"
            :disabled="isLoading"
            class="box-border flex-1"
            maxlength="-1"
            @confirm="handleSend"
          />

          <!-- 语音输入按钮 -->
          <view
            class="flex items-center justify-center rounded-full p-3 shadow-lg transition-all active:opacity-80"
            :class="isRecording ? 'bg-danger-500' : 'bg-white border border-tech-blue-200'"
            @click="toggleRecording"
          >
            <base-icon
              :type="isRecording ? 'mic-filled' : 'mic'"
              size="20"
              color="#1890FF"
            />
          </view>

          <view
            class="flex items-center justify-center rounded-full bg-gradient-to-r from-tech-blue-500 to-tech-blue-600 p-3 shadow-lg transition-opacity active:opacity-80"
            :class="{'opacity-50': isLoading || !inputText.trim()}"
            @click="handleSend"
          >
            <base-icon
              v-if="isLoading"
              type="spinner-cycle"
              size="20"
              class="animate-spin"
              color="#ffffff"
            />
            <base-icon
              v-else
              type="paperplane-filled"
              size="20"
              color="#ffffff"
            />
          </view>
        </view>

        <text class="mt-2 block text-center text-xs text-neutral-500">
          支持语音播报，点击AI回答旁的播放按钮即可收听
        </text>
      </view>
    </view>

    <!-- 加载中遮罩 -->
    <view
      v-if="isLoading"
      class="fixed inset-0 z-50 flex items-center justify-center bg-tech-blue-50/80 backdrop-blur-md"
    >
      <view class="flex flex-col items-center">
        <view class="relative mb-3 size-16">
          <view class="absolute inset-0 animate-ping rounded-full border-2 border-tech-blue-400/30" />
          <view class="absolute inset-2 animate-spin rounded-full border-2 border-tech-blue-500" />
          <view class="absolute inset-4 rounded-full bg-gradient-to-br from-tech-blue-500 to-tech-cyan-500" />
        </view>
        <text class="text-sm text-tech-blue-700">
          AI思考中...
        </text>
      </view>
    </view>
  </base-layout>
</template>

<script setup>
const { proxy } = getCurrentInstance();

// 快捷问题列表
const quickQuestions = ref([
  { text: '如何办理物业报修？' },
  { text: '访客预约流程' },
  { text: '社区活动报名' },
  { text: '安全预警查看' },
  { text: '设备状态查询' },
]);

// 聊天记录
const chatList = ref([]);
const inputText = ref('');
const isLoading = ref(false);
const refreshing = ref(false);
const lastMsgAnchor = ref('');

// 音频播放相关
const audioPlayer = ref(null);
const currentPlayingId = ref('');

// 录音相关
const recorder = ref(null);
const isRecording = ref(false);

// 当前用户信息
const currentUser = ref(null);
// 会话ID
const conversationId = ref('');

onLoad(async () => {
  await loadUserInfo();
  await loadHistory();
});

onUnload(() => {
  // 销毁音频播放器
  if (audioPlayer.value) {
    audioPlayer.value.destroy();
    audioPlayer.value = null;
  }
  // 销毁录音器
  if (recorder.value) {
    recorder.value.destroy();
    recorder.value = null;
  }
});

// 加载用户信息
async function loadUserInfo() {
  try {
    const res = await proxy.$app.auth.getUser();
    if (res.success) {
      currentUser.value = res.data;
    }
  } catch (error) {
    console.error('获取用户信息失败:', error);
  }
}

// 加载历史记录
async function loadHistory() {
  if (!currentUser.value) return;
  
  refreshing.value = true;
  try {
    const res = await proxy.$app.db.from('ai_chat_record')
      .page()
      .page(1, 20)
      .eq('user_info_user_info_id_1', currentUser.value.user_info_id)
      .order('create_time', 'desc');
    
    if (res.success && res.data.records.length > 0) {
      // 转换历史记录格式
      const history = res.data.records.reverse().map(item => ({
        id: `hist_${item.ai_chat_record_id}`,
        role: 'assistant',
        text: item.answer_text || '',
        audioUrl: item.audio_url || '',
      }));
      
      // 添加用户提问记录
      const userQuestions = res.data.records.reverse().map(item => ({
        id: `user_${item.ai_chat_record_id}`,
        role: 'user',
        text: item.question_text || '',
        loading: false,
      }));
      
      // 合并并排序
      const allMessages = [];
      res.data.records.forEach(item => {
        allMessages.push({
          id: `user_${item.ai_chat_record_id}`,
          role: 'user',
          text: item.question_text || '',
          loading: false,
        });
        allMessages.push({
          id: `hist_${item.ai_chat_record_id}`,
          role: 'assistant',
          text: item.answer_text || '',
          audioUrl: item.audio_url || '',
        });
      });
      
      chatList.value = allMessages;
      scrollToBottom();
    }
  } catch (error) {
    console.error('加载历史记录失败:', error);
  } finally {
    refreshing.value = false;
  }
}

// 处理发送消息
async function handleSend() {
  const question = inputText.value.trim();
  if (!question || isLoading.value || !currentUser.value) return;
  
  // 添加用户消息
  const userMsgId = `user_${Date.now()}`;
  chatList.value.push({
    id: userMsgId,
    role: 'user',
    text: question,
    loading: false,
  });
  inputText.value = '';
  scrollToBottom(userMsgId);
  
  // 添加AI思考消息
  const aiMsgId = `ai_${Date.now()}`;
  chatList.value.push({
    id: aiMsgId,
    role: 'assistant',
    text: '',
    loading: true,
    audioUrl: '',
  });
  scrollToBottom(aiMsgId);
  
  isLoading.value = true;
  
  try {
    // 调用AI接口获取回答
    const prompt = "角色：您是一名专业的社区服务AI助手。任务：回答用户关于社区服务的问题，包括物业报修、访客预约、活动报名、安全预警、设备状态查询等。输出：直接回复，语气友好专业，提供具体操作步骤。";
    
    const res = await proxy.$app.ai.chat()
      .text(question)
      .prompt(prompt)
      .conversationId(conversationId.value);
    
    if (res.success && res.data) {
      const answer = res.data.answer;
      conversationId.value = res.data.conversation_id;
      
      // 更新AI消息
      const aiMsgIndex = chatList.value.findIndex(m => m.id == aiMsgId);
      if (aiMsgIndex !== -1) {
        chatList.value[aiMsgIndex].text = answer;
        chatList.value[aiMsgIndex].loading = false;
        
        // 生成语音
        await generateAndSaveAudio(aiMsgId, answer, question);
      }
      
      scrollToBottom(aiMsgId);
    } else {
      throw new Error(res.message || 'AI服务错误');
    }
  } catch (error) {
    console.error('AI回答失败:', error);
    const aiMsgIndex = chatList.value.findIndex(m => m.id == aiMsgId);
    if (aiMsgIndex !== -1) {
      chatList.value[aiMsgIndex].text = '抱歉，暂时无法回答您的问题，请稍后再试。';
      chatList.value[aiMsgIndex].loading = false;
    }
    await proxy.$app.ui.toast().level('error').message('服务暂时不可用');
  } finally {
    isLoading.value = false;
  }
}

// 生成并保存音频
async function generateAndSaveAudio(msgId, answer, question) {
  try {
    // 生成语音
    const audioRes = await proxy.$app.ai.textToSpeech().text(answer);
    if (audioRes.success && audioRes.data) {
      const audioUrl = audioRes.data;
      
      // 更新消息的音频URL
      const msgIndex = chatList.value.findIndex(m => m.id == msgId);
      if (msgIndex !== -1) {
        chatList.value[msgIndex].audioUrl = audioUrl;
      }
      
      // 保存到数据库
      await saveChatRecord(question, answer, audioUrl);
    }
  } catch (error) {
    console.error('生成音频失败:', error);
    // 即使音频生成失败，也保存文字记录
    await saveChatRecord(question, answer, '');
  }
}

// 保存聊天记录到数据库
async function saveChatRecord(question, answer, audioUrl) {
  try {
    const recordData = {
      user_info_user_info_id_1: currentUser.value.user_info_id,
      question_text: question,
      answer_text: answer,
      audio_url: audioUrl,
      create_time: formatDate(new Date()),
    };
    
    await proxy.$app.db.from('ai_chat_record').insert().values(recordData);
  } catch (error) {
    console.error('保存聊天记录失败:', error);
  }
}

// 处理快捷问题
function handleQuickQuestion(text) {
  if (isLoading.value) return;
  inputText.value = text;
  nextTick(() => {
    handleSend();
  });
}

// 切换录音状态
function toggleRecording() {
  if (isRecording.value) {
    // 停止录音
    if (recorder.value) {
      recorder.value.stop();
    }
  } else {
    // 开始录音
    if (!recorder.value) {
      recorder.value = proxy.$app.audio.recorder();

      // 监听录音开始
      recorder.value.on('onStart', () => {
        isRecording.value = true;
        proxy.$app.ui.toast().message('开始录音...').then();
      });

      // 监听录音结束
      recorder.value.on('onStop', async (data) => {
        isRecording.value = false;

        // 上传录音并转换为文字
        try {
          proxy.$app.ui.loading.showLoading('识别中...');

          // 上传录音文件
          const uploadRes = await recorder.value.upload(data);

          if (uploadRes && uploadRes.url) {
            // 这里模拟语音识别，实际项目中需要调用语音识别API
            // 目前先用提示让用户手动输入
            await proxy.$app.ui.toast().message('录音已保存，请手动输入问题');
          }
        } catch (error) {
          console.error('录音上传失败:', error);
          await proxy.$app.ui.toast().level('error').message('录音上传失败');
        } finally {
          proxy.$app.ui.loading.hideLoading();
        }
      });

      // 监听录音时间更新
      recorder.value.on('onTimeUpdate', (time) => {
        // 可以显示录音时长
      });
    }

    recorder.value.start();
  }
}

// 切换音频播放
function toggleAudioPlay(msgId, audioUrl) {
  if (currentPlayingId.value == msgId) {
    // 暂停当前播放
    if (audioPlayer.value) {
      audioPlayer.value.pause();
    }
    currentPlayingId.value = '';
  } else {
    // 停止其他播放
    if (audioPlayer.value) {
      audioPlayer.value.pause();
    }
    
    // 创建新的播放器
    audioPlayer.value = new proxy.$audioPlayer({
      src: audioUrl,
      autoplay: true,
      loop: false,
    });
    
    // 监听播放结束
    audioPlayer.value.on('ended', () => {
      currentPlayingId.value = '';
    });
    
    currentPlayingId.value = msgId;
  }
}

// 滚动到底部
function scrollToBottom(anchorId) {
  lastMsgAnchor.value = anchorId ? 'msg-' + anchorId : '';
}

// 时间格式化函数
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
</script>

<style scoped>
/* 自定义动画 */
@keyframes bubble-in {
  0% { transform: scale(0.92) translateY(10px); opacity: 0; }
  100% { transform: scale(1) translateY(0); opacity: 1; }
}

.animate-bubble-in {
  animation: bubble-in 0.36s cubic-bezier(0.39, 0.58, 0.57, 1.01);
}

/* 输入框样式穿透 */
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

/* 滚动条样式 */
::-webkit-scrollbar {
  width: 4px;
}

::-webkit-scrollbar-track {
  background: rgba(24, 144, 255, 0.1);
  border-radius: 2px;
}

::-webkit-scrollbar-thumb {
  background: rgba(24, 144, 255, 0.4);
  border-radius: 2px;
}

::-webkit-scrollbar-thumb:hover {
  background: rgba(24, 144, 255, 0.6);
}
</style>