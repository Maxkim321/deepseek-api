import express from 'express';
import cors from 'cors';
import axios from 'axios';
import dotenv from 'dotenv';

// 加载环境变量
if (process.env.NODE_ENV !== 'production') {
  dotenv.config();
}

const app = express();
const PORT = process.env.PORT || 3000;

// 配置中间件
app.use(cors());
app.use(express.json());

// DeepSeek API 调用函数 - 使用axios封装
async function callDeepSeekAPI(prompt) {
  // 从环境变量读取配置
  const apiKey = process.env.DEEPSEEK_API_KEY;
  const apiUrl = process.env.DEEPSEEK_API_URL || 'https://api.deepseek.com/v1/chat/completions';
  const model = process.env.DEEPSEEK_MODEL || 'deepseek-chat';
  const maxTokens = parseInt(process.env.MAX_TOKENS || '500');
  const temperature = parseFloat(process.env.TEMPERATURE || '0.7');
  
  // 验证必要的环境变量
  if (!apiKey) {
    throw new Error('DeepSeek API key is missing. Please set DEEPSEEK_API_KEY in your .env file.');
  }
  
  try {
    const response = await axios({
      url: apiUrl,
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      data: {
        model: model,
        messages: [{ role: 'user', content: prompt }],
        max_tokens: maxTokens,
        temperature: temperature
      },
      timeout: 30000 // 设置30秒超时
    });
    
    return response.data;
  } catch (error) {
    // 更友好的错误处理
    if (error.response) {
      // 服务器返回了错误状态码
      throw new Error(`API request failed with status ${error.response.status}: ${JSON.stringify(error.response.data)}`);
    } else if (error.request) {
      // 请求已发送但未收到响应
      throw new Error('No response received from DeepSeek API');
    } else {
      // 请求配置出错
      throw new Error(`Request error: ${error.message}`);
    }
  }
}

// API 端点
app.post('/api/chat', async (req, res) => {
  try {
    const { message } = req.body;
    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    const response = await callDeepSeekAPI(message);
    const botResponse = response.choices?.[0]?.message?.content || 'No response from DeepSeek API';
    
    res.json({ response: botResponse });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: 'Failed to get response from DeepSeek API', details: error.message });
  }
});

// 启动服务器
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});