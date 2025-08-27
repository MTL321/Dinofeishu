// 引入飞书SDK
import { Bitable } from '@lark-base-open/js-sdk';

// 初始化插件
function initPlugin() {
  console.log('表格快捷键插件已加载');
  
  // 监听键盘事件
  document.addEventListener('keydown', handleKeyDown);
}

// 处理键盘事件
function handleKeyDown(event) {
  // 判断当前是否在多维表格环境中
  if (!isInBitable()) return;
  
  // Ctrl+Shift+Up - 向上插入一行
  if (event.ctrlKey && event.shiftKey && event.key === 'ArrowUp') {
    event.preventDefault();
    insertRowAbove();
  }
  
  // Ctrl+Shift+Down - 向下插入一行
  if (event.ctrlKey && event.shiftKey && event.key === 'ArrowDown') {
    event.preventDefault();
    insertRowBelow();
  }
  
  // Ctrl+Shift+Right - 添加子记录
  if (event.ctrlKey && event.shiftKey && event.key === 'ArrowRight') {
    event.preventDefault();
    addSubRecord();
  }
}

// 判断是否在多维表格中
function isInBitable() {
  // 检查当前环境是否为多维表格
  return typeof Bitable !== 'undefined';
}

// 向上插入一行
async function insertRowAbove() {
  try {
    // 获取当前活跃表格
    const table = await Bitable.activeTable.getActiveTable();
    if (!table) {
      showMessage('请先选择一个表格', 'warning');
      return;
    }
    
    // 获取选中的记录
    const selectedRecords = await table.getSelectedRecords();
    if (selectedRecords.length === 0) {
      showMessage('请先选择一条记录', 'warning');
      return;
    }
    
    // 获取第一条选中记录的索引
    const recordIndex = selectedRecords[0].index;
    
    // 插入新行
    await table.insertRecords([{}], recordIndex);
    
    showMessage('已在上方插入新行', 'success');
  } catch (error) {
    console.error('向上插入行失败:', error);
    showMessage('操作失败，请重试', 'error');
  }
}

// 向下插入一行
async function insertRowBelow() {
  try {
    // 获取当前活跃表格
    const table = await Bitable.activeTable.getActiveTable();
    if (!table) {
      showMessage('请先选择一个表格', 'warning');
      return;
    }
    
    // 获取选中的记录
    const selectedRecords = await table.getSelectedRecords();
    if (selectedRecords.length === 0) {
      showMessage('请先选择一条记录', 'warning');
      return;
    }
    
    // 获取第一条选中记录的索引并加1
    const recordIndex = selectedRecords[0].index + 1;
    
    // 插入新行
    await table.insertRecords([{}], recordIndex);
    
    showMessage('已在下方插入新行', 'success');
  } catch (error) {
    console.error('向下插入行失败:', error);
    showMessage('操作失败，请重试', 'error');
  }
}

// 添加子记录
async function addSubRecord() {
  try {
    // 获取当前活跃表格
    const table = await Bitable.activeTable.getActiveTable();
    if (!table) {
      showMessage('请先选择一个表格', 'warning');
      return;
    }
    
    // 获取选中的记录
    const selectedRecords = await table.getSelectedRecords();
    if (selectedRecords.length === 0) {
      showMessage('请先选择一条记录', 'warning');
      return;
    }
    
    // 获取第一条选中记录
    const parentRecord = selectedRecords[0];
    
    // 添加子记录
    await parentRecord.addSubRecord({});
    
    showMessage('已添加子记录', 'success');
  } catch (error) {
    console.error('添加子记录失败:', error);
    showMessage('操作失败，请重试', 'error');
  }
}

// 显示消息提示
function showMessage(content, type = 'info') {
  // 调用飞书的消息提示API
  if (window.lark?.postMessage) {
    window.lark.postMessage({
      type: 'showMessage',
      content,
      messageType: type
    });
  } else {
    console.log(`${type}: ${content}`);
  }
}

// 启动插件
initPlugin();

// 插件卸载时清理事件监听
window.addEventListener('unload', () => {
  document.removeEventListener('keydown', handleKeyDown);
});
