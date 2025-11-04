# 多搜索引擎助手

一个浏览器插件，可以在百度搜索的同时搜索Google、Bing等其他搜索引擎的结果，并支持自定义搜索引擎。

## 功能特点

- 在百度搜索结果页面以左右分屏的方式显示多个搜索引擎的结果
- 支持Google、Bing、DuckDuckGo等主流搜索引擎
- 支持自定义搜索引擎
- 可通过弹窗界面配置启用的搜索引擎
- 每个搜索引擎结果在独立的面板中显示，便于比较

## 安装和使用

### 安装

1. 克隆或下载此项目
2. 打开浏览器的扩展程序页面（例如Chrome浏览器：chrome://extensions/）
3. 启用"开发者模式"
4. 点击"加载已解压的扩展程序"，选择此项目的文件夹

### 使用

1. 在百度进行搜索
2. 插件会将页面分为左右两部分，左侧显示百度搜索结果，右侧以三个垂直面板显示其他搜索引擎的结果
3. 点击插件图标可以配置显示哪些搜索引擎

## 技术实现

- 使用Chrome Extension Manifest V3
- 包含content script、background script和popup界面
- 使用chrome.storage.sync存储用户配置
- 通过动态调整页面布局和iframe嵌入其他搜索引擎的搜索结果

## 文件结构

- manifest.json: 插件配置文件
- popup.html: 弹窗界面
- popup.js: 弹窗界面逻辑
- content.js: 内容脚本，注入到网页中并调整页面布局
- background.js: 后台脚本
- icons/: 图标文件
- test.html: 测试页面