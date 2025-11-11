# DeepSeek API 聊天应用

一个使用 Vue3 + Vite 前端和 Node.js + Express 后端的简易聊天应用，集成了 DeepSeek API。

## 功能特性

- 简洁美观的聊天界面
- 实时消息发送和接收
- 加载状态显示
- 错误处理和用户反馈

## 技术栈

### 前端

- Vue 3
- Vite
- CSS (原生样式)

### 后端

- Node.js
- Express
- DeepSeek API

## 项目结构

```
├── server.js           # 后端服务器代码
├── package-backend.json # 后端依赖配置
├── package.json        # 前端依赖配置
├── src/                # 前端源代码
│   ├── App.vue         # 主应用组件（聊天界面）
│   ├── main.js         # 前端入口文件
│   └── style.css       # 全局样式
└── README.md           # 项目说明文档
```

## 使用说明

### 1. 安装依赖

#### 前端依赖

```bash
npm install
```

#### 后端依赖

```bash
npm install --package-lock-only
npm install express cors
```

### 2. 配置 DeepSeek API

在 `server.js` 文件中，找到并替换以下代码中的 API 密钥：

```javascript
const apiKey = "your_deepseek_api_key"; // 请替换为实际的 API 密钥
```

### 3. 启动服务

#### 启动后端服务

普通启动：

```bash
node server.js
```

使用 nodemon 启动（支持代码变更后自动重启）：

```bash
# 方法1：使用全局安装的 nodemon
nodemon server.js

# 方法2：使用 package.json 脚本
npm run dev
```

#### 启动前端服务

普通启动：

```bash
npm run dev
```

使用 nodemon 启动（支持代码变更后自动重启）：

```bash
npm run dev:nodemon
```

### 4. 访问应用

在浏览器中打开 `http://localhost:5173` 即可使用聊天应用。

## 注意事项

1. 确保在启动前端前先启动后端服务
2. 请确保输入有效的 DeepSeek API 密钥
3. 目前使用的是 DeepSeek 的聊天模型，您可以根据需要在 `server.js` 中修改模型参数
4. 如有 CORS 相关问题，请检查后端的 CORS 配置

## API 说明

### 后端接口

#### POST /api/chat

- **功能**：向 DeepSeek API 发送消息并获取回复
- **请求体**：`{ "message": "用户消息内容" }`
- **成功响应**：`{ "response": "DeepSeek 返回的回复内容" }`
- **错误响应**：`{ "error": "错误信息", "details": "错误详情" }`

## 开发提示

- 如需修改聊天界面样式，请编辑 `App.vue` 文件中的 `<style>` 部分
- 如需调整消息处理逻辑，请修改 `App.vue` 文件中的 `sendMessage` 函数
- 如需更改 API 调用参数，请编辑 `server.js` 文件中的 `callDeepSeekAPI` 函数

## License

MIT
