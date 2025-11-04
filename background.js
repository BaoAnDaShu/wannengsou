// background.js
chrome.runtime.onInstalled.addListener(() => {
  console.log('多搜索引擎助手已安装');
});

// 监听标签页更新事件
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  // 检查页面是否加载完成
  if (changeInfo.status === 'complete' && tab.url) {
    // 检查是否是百度搜索页面
    if (tab.url.includes('baidu.com/s?')) {
      // 注入内容脚本
      chrome.scripting.executeScript({
        target: { tabId: tabId },
        files: ['content.js']
      });
    }
  }
});