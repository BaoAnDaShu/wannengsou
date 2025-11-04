// popup.js
document.addEventListener('DOMContentLoaded', function() {
  const enableMultiSearch = document.getElementById('enableMultiSearch');
  const showGoogle = document.getElementById('showGoogle');
  const showBing = document.getElementById('showBing');
  const showDuckDuckGo = document.getElementById('showDuckDuckGo');
  const customEnginesList = document.getElementById('customEnginesList');
  const addEngineBtn = document.getElementById('addEngineBtn');
  
  // 加载设置
  chrome.storage.sync.get({
    enableMultiSearch: true,
    showGoogle: true,
    showBing: true,
    showDuckDuckGo: true,
    customEngines: []
  }, function(items) {
    enableMultiSearch.checked = items.enableMultiSearch;
    showGoogle.checked = items.showGoogle;
    showBing.checked = items.showBing;
    showDuckDuckGo.checked = items.showDuckDuckGo;
    
    // 显示自定义搜索引擎
    renderCustomEngines(items.customEngines);
  });
  
  // 保存设置
  function saveSettings() {
    const customEngines = [];
    document.querySelectorAll('.engine-item').forEach(item => {
      const nameInput = item.querySelector('.engine-name');
      const urlInput = item.querySelector('.engine-url');
      if (nameInput && urlInput && nameInput.value && urlInput.value) {
        customEngines.push({
          name: nameInput.value,
          url: urlInput.value
        });
      }
    });
    
    chrome.storage.sync.set({
      enableMultiSearch: enableMultiSearch.checked,
      showGoogle: showGoogle.checked,
      showBing: showBing.checked,
      showDuckDuckGo: showDuckDuckGo.checked,
      customEngines: customEngines
    });
  }
  
  // 为所有选项添加事件监听器
  [enableMultiSearch, showGoogle, showBing, showDuckDuckGo].forEach(checkbox => {
    checkbox.addEventListener('change', saveSettings);
  });
  
  // 添加自定义引擎
  addEngineBtn.addEventListener('click', function() {
    const engineItem = document.createElement('div');
    engineItem.className = 'engine-item';
    engineItem.innerHTML = `
      <input type="text" class="engine-name" placeholder="引擎名称">
      <input type="text" class="engine-url" placeholder="搜索URL模板，如：https://example.com/search?q={query}">
      <button class="remove-engine">-</button>
    `;
    customEnginesList.appendChild(engineItem);
    
    // 为删除按钮添加事件
    engineItem.querySelector('.remove-engine').addEventListener('click', function() {
      customEnginesList.removeChild(engineItem);
      saveSettings();
    });
    
    // 为输入框添加事件
    const inputs = engineItem.querySelectorAll('input');
    inputs.forEach(input => {
      input.addEventListener('change', saveSettings);
    });
  });
  
  // 渲染自定义搜索引擎列表
  function renderCustomEngines(engines) {
    customEnginesList.innerHTML = '';
    engines.forEach(engine => {
      const engineItem = document.createElement('div');
      engineItem.className = 'engine-item';
      engineItem.innerHTML = `
        <input type="text" class="engine-name" placeholder="引擎名称" value="${engine.name}">
        <input type="text" class="engine-url" placeholder="搜索URL模板" value="${engine.url}">
        <button class="remove-engine">-</button>
      `;
      customEnginesList.appendChild(engineItem);
      
      // 为删除按钮添加事件
      engineItem.querySelector('.remove-engine').addEventListener('click', function() {
        customEnginesList.removeChild(engineItem);
        saveSettings();
      });
      
      // 为输入框添加事件
      const inputs = engineItem.querySelectorAll('input');
      inputs.forEach(input => {
        input.addEventListener('change', saveSettings);
      });
    });
  }
});