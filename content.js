// content.js
// 获取当前页面的搜索查询词
function getBaiduQuery() {
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get('wd') || urlParams.get('word') || '';
}

// 替换查询词
function replaceQueryInUrl(url, query) {
  return url.replace('{query}', encodeURIComponent(query));
}

// 创建多屏搜索结果容器
function createMultiScreenResults(query, engines) {
  // 隐藏原始百度内容，为多屏布局腾出空间
  const mainContent = document.querySelector('#content_left') || document.querySelector('#container');
  if (mainContent) {
    mainContent.style.width = '33%';
    mainContent.style.float = 'left';
    mainContent.style.overflow = 'auto';
  }
  
  // 创建容器
  const container = document.createElement('div');
  container.id = 'multi-search-container';
  container.style.cssText = `
    display: flex;
    width: 67%;
    height: calc(100vh - 120px);
    float: right;
    position: relative;
  `;
  
  // 为每个搜索引擎创建一个面板
  engines.forEach((engine, index) => {
    const panel = document.createElement('div');
    panel.className = 'search-panel';
    panel.style.cssText = `
      flex: 1;
      display: flex;
      flex-direction: column;
      padding: 10px;
      border: 1px solid #ddd;
      margin: 0 5px;
      background: white;
      overflow: hidden;
    `;
    
    // 创建面板标题
    const title = document.createElement('div');
    title.textContent = engine.name;
    title.style.cssText = `
      font-weight: bold;
      text-align: center;
      padding: 8px;
      background: #f8f9fa;
      border-bottom: 1px solid #ddd;
      margin-bottom: 10px;
    `;
    
    // 创建搜索结果iframe
    const searchUrl = engine.url.includes('{query}') 
      ? replaceQueryInUrl(engine.url, query) 
      : engine.url + encodeURIComponent(query);
      
    const iframe = document.createElement('iframe');
    iframe.src = searchUrl;
    iframe.style.cssText = `
      width: 100%;
      height: calc(100% - 40px);
      border: none;
      overflow: auto;
    `;
    
    // 将元素添加到面板
    panel.appendChild(title);
    panel.appendChild(iframe);
    container.appendChild(panel);
  });
  
  // 添加容器到页面
  document.body.appendChild(container);
  
  // 添加样式到头部
  const style = document.createElement('style');
  style.textContent = `
    #multi-search-container {
      margin-top: 20px;
    }
    .search-panel {
      min-width: 0; /* 防止面板变宽 */
    }
  `;
  document.head.appendChild(style);
  
  return container;
}

// 主函数
async function performMultiSearch() {
  // 获取搜索查询词
  const query = getBaiduQuery();
  if (!query) {
    console.log('未找到搜索查询词');
    return;
  }
  
  // 获取用户设置
  const settings = await new Promise(resolve => {
    chrome.storage.sync.get({
      enableMultiSearch: true,
      showGoogle: true,
      showBing: true,
      showDuckDuckGo: true,
      customEngines: []
    }, resolve);
  });
  
  if (!settings.enableMultiSearch) {
    return;
  }
  
  // 定义默认搜索引擎
  const defaultEngines = [];
  
  if (settings.showGoogle) {
    defaultEngines.push({
      name: 'Google',
      url: `https://www.google.com/search?q=${encodeURIComponent(query)}`
    });
  }
  
  if (settings.showBing) {
    defaultEngines.push({
      name: 'Bing',
      url: `https://www.bing.com/search?q=${encodeURIComponent(query)}`
    });
  }
  
  if (settings.showDuckDuckGo) {
    defaultEngines.push({
      name: 'DuckDuckGo',
      url: `https://duckduckgo.com/?q=${encodeURIComponent(query)}`
    });
  }
  
  // 添加自定义搜索引擎
  const allEngines = [...defaultEngines, ...settings.customEngines];
  
  // 限制最多显示3个搜索引擎结果
  const enginesToShow = allEngines.slice(0, 3);
  
  if (enginesToShow.length > 0) {
    // 创建多屏搜索结果
    createMultiScreenResults(query, enginesToShow);
  }
}

// 等待页面加载完成
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', performMultiSearch);
} else {
  // 检查是否是百度搜索结果页面
  if (window.location.href.includes('baidu.com/s?')) {
    performMultiSearch();
  }
}