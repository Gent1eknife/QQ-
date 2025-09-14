// ==UserScript==
// @name         qq空间自动点赞
// @author       gentle_knife
// @version      2025.09.14
// @description  qq空间自动点赞 点赞好友说说
// @match        https://user.qzone.qq.com/*
// ==/UserScript==


var likedCount = 0;
var maxLikeCount = 10; 
var timer = null; // 保存定时器ID
var time = 2000; // 先定义time变量

function Setting(){
    if(document.getElementById('Setting'))
        return;
    // 创建面板容器
    var panel = document.createElement('div');
    panel.id = 'Setting';
    panel.style.position = 'fixed';
    panel.style.top = '20px';
    panel.style.right = '20px';
    panel.style.background = 'white';
    panel.style.border = '1px solid #ccc';
    panel.style.borderRadius = '8px';
    panel.style.padding = '20px';
    panel.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
    panel.style.zIndex = '9999';
    panel.style.fontFamily = 'Arial, sans-serif';
    panel.style.minWidth = '250px';
    
    // 创建标题
    var title = document.createElement('h3');
    title.textContent = 'QQ空间自动点赞设置';
    title.style.margin = '0 0 15px 0';
    title.style.color = '#333';
    panel.appendChild(title);
    
    // 创建最大点赞数设置
    var maxLikesDiv = document.createElement('div');
    maxLikesDiv.style.marginBottom = '15px';
    maxLikesDiv.innerHTML = `
        <label style="display:block; margin-bottom:5px; color:#666;">最大点赞数:</label>
        <input type="number" id="maxLikesInput" min="1" max="100" value="${maxLikeCount}"
               style="width:100%; padding:8px; border:1px solid #ddd; border-radius:4px;">
    `;
    panel.appendChild(maxLikesDiv);


    // 创建点赞间隔设置
    var intervalDiv = document.createElement('div');
    intervalDiv.style.marginBottom = '15px';
    intervalDiv.innerHTML = `
        <label style="display:block; margin-bottom:5px; color:#666;">点赞间隔(秒):</label>
        <input type="number" id="intervalInput" min="1" max="10" value="${time/1000}"
               style="width:100%; padding:8px; border:1px solid #ddd; border-radius:4px;">
    `;
    panel.appendChild(intervalDiv);

    // 创建开始按钮
    var startButton = document.createElement('button');
    startButton.id = 'startAutoLike';
    startButton.textContent = '开始点赞';
    startButton.style.width = '100%';
    startButton.style.padding = '10px';
    startButton.style.background = '#4CAF50';
    startButton.style.color = 'white';
    startButton.style.border = 'none';
    startButton.style.borderRadius = '4px';
    startButton.style.cursor = 'pointer';
    startButton.style.fontSize = '16px';
    panel.appendChild(startButton);

    // 添加到页面
    document.body.appendChild(panel);
    
    // 添加按钮事件监听
    document.getElementById('startAutoLike').addEventListener('click', Start);
}

function Start(){
    try{
        var maxLikesInput = document.getElementById('maxLikesInput');
        var intervalInput = document.getElementById('intervalInput');
        if (maxLikesInput && intervalInput) {
            maxLikeCount = parseInt(maxLikesInput.value, 10);
            time = parseInt(intervalInput.value, 10) * 1000;

            console.log("QQ空间自动点赞脚本已配置，每" + (time/1000) + "秒执行一次，最多点赞" + maxLikeCount + "个");

            var panel = document.getElementById('Setting');
            panel.style.display='none';

            // 重置计数器并开始脚本
            likedCount = 0;
            if (timer) {
                clearInterval(timer);
            }
            timer = window.setInterval(doAll, time);
        }
    }catch (error){
    console.log(error);
    }
} 









function dianZan() {
    var list=document.getElementsByClassName("item qz_like_btn_v3 ");
    var i=0
    for(i=0;i<list.length&& likedCount < maxLikeCount;i++) {
        if(list[i].attributes[6].value=='like') {
            list[i].click();
            likedCount++;
        }
    }
    if(likedCount>=maxLikeCount){
        if(timer){
            clearInterval(timer);
        }
    }
}
function doAll() {
    dianZan();
    window.scrollBy(0,600);
}

Setting();