<script setup>
import { ref } from 'vue';

const messages = ref([
  { role: 'system', content: '你好！我是基于 DeepSeek API 的助手。有什么可以帮助你的吗？' }
]);
const inputMessage = ref('');
const isLoading = ref(false);

async function sendMessage() {
  if (!inputMessage.value.trim() || isLoading.value) return;
  
  const userMessage = inputMessage.value.trim();
  messages.value.push({ role: 'user', content: userMessage });
  inputMessage.value = '';
  isLoading.value = true;
  
  try {
    const response = await fetch('http://localhost:3000/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ message: userMessage })
    });
    
    const data = await response.json();
    if (data.response) {
      messages.value.push({ role: 'assistant', content: data.response });
    } else if (data.error) {
      messages.value.push({ role: 'assistant', content: '抱歉，出现了错误：' + data.error });
    }
  } catch (error) {
    console.error('Error sending message:', error);
    messages.value.push({ role: 'assistant', content: '抱歉，无法连接到服务器。请确保后端服务正在运行。' });
  } finally {
    isLoading.value = false;
    // 滚动到底部
    setTimeout(() => {
      const chatContainer = document.querySelector('.chat-container');
      if (chatContainer) {
        chatContainer.scrollTop = chatContainer.scrollHeight;
      }
    }, 100);
  }
}
</script>

<template>
  <div class="chat-app">
    <h1>基于DeepSeek API的聊天助手</h1>
    <div class="chat-container">
      <div 
        v-for="(msg, index) in messages" 
        :key="index"
        :class="['message', msg.role]"
      >
        <div class="message-content">{{ msg.content }}</div>
      </div>
      <div v-if="isLoading" class="message assistant loading">
        <div class="loading-spinner"></div>
        <span>思考中...</span>
      </div>
    </div>
    <div class="input-container">
      <input
        v-model="inputMessage"
        @keyup.enter="sendMessage"
        placeholder="输入消息..."
        type="text"
        :disabled="isLoading"
      />
      <button @click="sendMessage" :disabled="isLoading || !inputMessage.trim()">
        {{ isLoading ? '发送中...' : '发送' }}
      </button>
    </div>
  </div>
</template>

<style>
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
  background-color: #f5f5f5;
}

.chat-app {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
  height: 100vh;
  display: flex;
  flex-direction: column;
}

h1 {
  text-align: center;
  color: #333;
  margin-bottom: 20px;
}

.chat-container {
  flex: 1;
  overflow-y: auto;
  background-color: white;
  border-radius: 8px;
  padding: 20px;
  margin-bottom: 20px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.message {
  margin-bottom: 16px;
  display: flex;
}

.message.user {
  justify-content: flex-end;
}

.message.assistant,
.message.system {
  justify-content: flex-start;
}

.message-content {
  max-width: 70%;
  padding: 12px 16px;
  border-radius: 18px;
  line-height: 1.4;
  word-wrap: break-word;
}

.user .message-content {
  background-color: #007AFF;
  color: white;
}

.assistant .message-content,
.system .message-content {
  background-color: #E5E5EA;
  color: #333;
}

.system .message-content {
  background-color: #D1F0FF;
  font-style: italic;
}

.input-container {
  display: flex;
  gap: 10px;
}

input {
  flex: 1;
  padding: 12px 16px;
  border: 1px solid #ddd;
  border-radius: 24px;
  font-size: 16px;
  outline: none;
}

input:focus {
  border-color: #007AFF;
}

button {
  padding: 12px 24px;
  background-color: #007AFF;
  color: white;
  border: none;
  border-radius: 24px;
  font-size: 16px;
  cursor: pointer;
  transition: background-color 0.2s;
}

button:hover:not(:disabled) {
  background-color: #0056CC;
}

button:disabled {
  background-color: #ccc;
  cursor: not-allowed;
}

.loading {
  align-items: center;
}
/* 加载动画 */
.loading-spinner {
  width: 20px;
  height: 20px;
  border: 2px solid #f3f3f3;
  border-top: 2px solid #007AFF;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin-right: 10px;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

/* 滚动条样式 */
.chat-container::-webkit-scrollbar {
  width: 8px;
}

.chat-container::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 4px;
}

.chat-container::-webkit-scrollbar-thumb {
  background: #888;
  border-radius: 4px;
}

.chat-container::-webkit-scrollbar-thumb:hover {
  background: #555;
}
</style>
