document.addEventListener('DOMContentLoaded', () => {
    const sidebar = document.getElementById('sidebar');
    const menuBtn = document.getElementById('menuBtn');
    const userInput = document.getElementById('userInput');
    const sendBtn = document.getElementById('sendBtn');
    const chatContent = document.getElementById('chatContent');
    const welcomeScreen = document.querySelector('.welcome-screen');
    const messageList = document.getElementById('messageList');
    const suggestionCards = document.querySelectorAll('.card');
    const newChatBtn = document.querySelector('.new-chat-btn');
    const geminiLogo = document.querySelector('.gemini-logo');
    
    // --- 背景音乐控制 ---
    const bgMusic = document.getElementById('bgMusic');
    const musicToggle = document.getElementById('musicToggle');
    let isMusicPlaying = false;

    // 设置初始音量
    bgMusic.volume = 0.3;

    const toggleMusic = () => {
        if (isMusicPlaying) {
            bgMusic.pause();
            musicToggle.classList.remove('playing');
            musicToggle.querySelector('.material-symbols-rounded').innerText = 'music_off';
            isMusicPlaying = false;
        } else {
            bgMusic.play().then(() => {
                musicToggle.classList.add('playing');
                musicToggle.querySelector('.material-symbols-rounded').innerText = 'music_note';
                isMusicPlaying = true;
            }).catch(e => {
                console.log("播放失败:", e);
                // 如果失败了，重置状态
                isMusicPlaying = false;
                musicToggle.classList.remove('playing');
            });
        }
    };

    musicToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleMusic();
    });

    // 解决浏览器自动播放限制：用户首次点击或触摸页面任何地方时尝试播放
    const startMusicOnFirstInteraction = () => {
        if (!isMusicPlaying) {
            // 在移动端，必须在用户交互的回调函数中直接调用 play()
            bgMusic.play().then(() => {
                isMusicPlaying = true;
                musicToggle.classList.add('playing');
                musicToggle.querySelector('.material-symbols-rounded').innerText = 'music_note';
            }).catch(e => {
                console.log("移动端自动播放尝试失败:", e);
            });
        }
        document.removeEventListener('click', startMusicOnFirstInteraction);
        document.removeEventListener('touchstart', startMusicOnFirstInteraction);
    };
    
    document.addEventListener('click', startMusicOnFirstInteraction);
    document.addEventListener('touchstart', startMusicOnFirstInteraction);

    // --- 烟花状态控制 ---
    let isFireworksActive = false;
    const fwCanvas = document.getElementById('fireworksCanvas');
    const fwCtx = fwCanvas.getContext('2d');
    let fwWidth, fwHeight;
    const fireworks = [];
    const particles = [];
    let keyEffectHistory = [];
    const MAX_HISTORY = 7;
    const TOTAL_EFFECTS = 19;

    // 新聊天逻辑函数
    const startNewChat = () => {
        document.body.classList.remove('keqing-theme');
        welcomeScreen.style.display = 'block';
        messageList.style.display = 'none';
        messageList.innerHTML = '';
        userInput.value = '';
        userInput.style.height = 'auto';
        sendBtn.classList.remove('active');
        
        // 重置烟花
        isFireworksActive = false;
        fwCanvas.style.display = 'none';
        
        // 手机端点击后自动关闭侧边栏（如果已打开）
        if (window.innerWidth <= 768) {
            sidebar.classList.add('collapsed');
        }
    };

    // 绑定新聊天按钮
    newChatBtn.addEventListener('click', startNewChat);
    
    // 点击左上角 Logo 也返回首页
    geminiLogo.style.cursor = 'pointer';
    geminiLogo.addEventListener('click', startNewChat);

    // 侧边栏折叠切换
     menuBtn.addEventListener('click', () => {
         sidebar.classList.toggle('collapsed');
     });

     // 初始化手机端侧边栏状态
     if (window.innerWidth <= 768) {
         sidebar.classList.add('collapsed');
     }

    // 输入框自动高度
    userInput.addEventListener('input', () => {
        userInput.style.height = 'auto';
        userInput.style.height = (userInput.scrollHeight) + 'px';
        
        if (userInput.value.trim() !== '') {
            sendBtn.classList.add('active');
        } else {
            sendBtn.classList.remove('active');
        }
    });

    // 模拟发送消息
    const sendMessage = async () => {
        const text = userInput.value.trim();
        if (text === '') return;

        // 隐藏欢迎界面，显示消息列表
        welcomeScreen.style.display = 'none';
        messageList.style.display = 'block';

        // 添加用户消息
        if (text === '写写代码') {
            const userMsgHtml = `
                <div class="user-query-with-img">
                    <p>帮我做一下这道题</p>
                    <div class="image-preview">
                        <img src="question.jpg" alt="Question" style="max-width: 300px; border-radius: 8px; margin-top: 10px;">
                    </div>
                </div>
            `;
            const container = appendMessage('user', '');
            container.innerHTML = userMsgHtml;
        } else {
            const container = appendMessage('user', '');
            container.innerText = text;
        }

        // 清空输入框
        userInput.value = '';
        userInput.style.height = 'auto';
        sendBtn.classList.remove('active');

        // 模拟 Gemini 回复
        setTimeout(async () => {
            const responseContainer = appendMessage('gemini', '');
            let responseHtml = '生日快乐！🎂';
            
            if (text === '见见刻晴') {
                responseHtml = '哼，生日到了啊？<br>' +
                          '时间这种东西，最公平也最无情，不过今天例外。<br>' +
                          '作为璃月七星之一，我向来讲究效率与规划，但在你生日这一天——<br>' +
                          '不必急着向前走。<br>' +
                          '愿你今年的每一份努力，都不是徒劳；<br>' +
                          '每一个选择，都更接近你真正想要的答案。<br>' +
                          '若迷茫，也无妨——雷霆会劈开迷雾，方向终会显现。<br>' +
                          '好了，祝福已经说完。<br>' +
                          '现在，去吃蛋糕吧。<br>' +
                          '……生日快乐。';
            } else if (text === '写写代码') {
                responseHtml = '根据您提供的图片内容，这道题目要求在给定 <span class="math">k</span> 次操作下最大化数组的中位数。这是一个典型的二分答案问题。下面是使用 C++ 编写的解决方案：<br><br>' +
                          '<div class="code-block">' +
                          '  <div class="code-header"><span>cpp</span><span>复制代码</span></div>' +
                          '  <div class="code-content"><pre><code>' +
                          '#include &lt;iostream&gt;\n' +
                          '#include &lt;vector&gt;\n' +
                          '#include &lt;algorithm&gt;\n\n' +
                          'using namespace std;\n\n' +
                          'bool check(long long x, int n, int k, const vector&lt;int&gt;&amp; a) {\n' +
                          '    long long ops = 0;\n' +
                          '    for (int i = n / 2; i &lt; n; ++i) {\n' +
                          '        if (x &gt; a[i]) ops += (x - a[i]);\n' +
                          '        if (ops &gt; k) return false;\n' +
                          '    }\n' +
                          '    return ops &lt;= k;\n' +
                          '}\n\n' +
                          'int main() {\n' +
                          '    int n; long long k;\n' +
                          '    cin >> n >> k;\n' +
                          '    vector&lt;int&gt; a(n);\n' +
                          '    for (int i = 0; i &lt; n; ++i) cin >> a[i];\n' +
                          '    sort(a.begin(), a.end());\n' +
                          '    long long l = a[n/2], r = 2e9, ans = l;\n' +
                          '    while (l &lt;= r) {\n' +
                          '        long long mid = l + (r - l) / 2;\n' +
                          '        if (check(mid, n, k, a)) {\n' +
                          '            ans = mid; l = mid + 1;\n' +
                          '        } else r = mid - 1;\n' +
                          '    }\n' +
                          '    cout << ans << endl;\n' +
                          '    return 0;\n' +
                          '}' +
                          '</code></pre></div>' +
                          '</div><br>' +
                          '该算法的时间复杂度为 <span class="math-block">O(n log n + n log V)</span>，其中 <span class="math">V</span> 是答案的范围。<br><br>' +
                          '其实人生也像这个算法一样，虽然总会面临各种各样的约束（<span class="math">k</span>），但只要我们找准了目标，通过不断的尝试与优化（二分搜索），总能在那份属于自己的序列中，找到最大化的幸福（中位数）。<br><br>' +
                          '愿你在新的一岁里：<br>' +
                          '逻辑永远清晰，人生没有 Bug。<br>' +
                          '无论遇到多复杂的难题，都能找到最优雅的解法。<br><br>' +
                          '生日快乐！🎂';
            } else if (text === '拍拍丁丁') {
                responseHtml = '生日快乐，QSS<br>不知道你喜不喜欢我们的这个创意<br>O_o' +
                          '<div class="choice-pills">' +
                          '  <button class="choice-pill">喜欢</button>' +
                          '  <button class="choice-pill">非常喜欢</button>' +
                          '</div>';

            } else if (text === '戳戳朝奉') {
                responseHtml = '戳戳我的😋<br>生日快乐呀！虽然天南海北路多，但友谊地久天长！<br>ヾ(≧▽≦*)o<br><br>一起来van！' +
                          '<div class="choice-pills">' +
                          '  <button class="choice-pill">放烟花</button>' +
                          '</div>';

            } else if (text === '喜欢' || text === '非常喜欢') {
                responseHtml = '太好啦！就知道你会喜欢！😋<br>' +
                          '我们的故事仍然在继续，以后咱们多多见面，书写更多的共同故事。<br>' +
                          '我已经开始期待我们的旅游了！😋<br><br>' +
                          '有诗：<br>' +
                          '祁连玉暖映华庭，<br>' +
                          '士隐高怀澹若星。<br>' +
                          '深径花藏三径露，<br>' +
                          '月檐光转九霄翎。<br>' +
                          '不辞云外千山雪，<br>' +
                          '月满人间一岁馨。<br>' +
                          '快意长随春水至，<br>' +
                          '乐邀松鹤话沧溟。<br>' +
                          '<div class="choice-pills">' +
                          '  <button class="choice-pill">月</button>' +
                          '  <button class="choice-pill">月</button>' +
                          '</div>';
            } else if (text === '月') {
                responseHtml = '😋';
            } else if (text === '放烟花') { 
                responseHtml = '🎆 烟花已准备就绪！<br>' +
                               '快看屏幕，这是为你准备的专属烟花秀！<br><br>' +
                               '✨ <b>交互指南：</b><br>' +
                               '🖱️ <b>点击屏幕任意处：</b> 发射超级组合烟花（可叠加7种效果）<br>' +
                               '⌨️ <b>按下键盘任意键：</b> 随机发射不同颜色和种类的烟花<br>' +
                               '（点击或按键次数越多，烟花越绚丽哦！）';
                
                // 激活烟花
                if (!isFireworksActive) {
                    initFireworks();
                    isFireworksActive = true;
                    fwCanvas.style.display = 'block';
                    // 自动发射几枚作为开场
                    setTimeout(() => autoLaunch(5), 500);
                }
            }
            
            await typeEffect(responseContainer, responseHtml, 40);
        }, 1000);
    };

    // 处理选项卡点击
    messageList.addEventListener('click', (e) => {
        if (e.target.classList.contains('choice-pill')) {
            const choice = e.target.innerText;
            userInput.value = choice;
            sendMessage();
            const pillsContainer = e.target.parentElement;
            if (pillsContainer) {
                pillsContainer.style.opacity = '0.5';
                pillsContainer.style.pointerEvents = 'none';
            }
        }
    });

    const appendMessage = (role, text) => {
        const msgDiv = document.createElement('div');
        msgDiv.className = `message ${role}`;
        
        const avatar = role === 'user' ? 
            '<img src="profile_photo.jpg" alt="User">' : 
            '<span class="material-symbols-rounded gemini-icon">&#xf8d0;</span>';

        msgDiv.innerHTML = `
            <div class="message-wrapper">
                <div class="avatar">${avatar}</div>
                <div class="text-content"></div>
            </div>
        `;
        
        const textContent = msgDiv.querySelector('.text-content');
        messageList.appendChild(msgDiv);
        chatContent.scrollTop = chatContent.scrollHeight;
        
        return textContent;
    };

    // 打字机效果
    const typeEffect = async (element, html, speed = 40) => {
        const parser = new DOMParser();
        const doc = parser.parseFromString(`<div>${html}</div>`, 'text/html');
        const container = doc.body.firstChild;
        
        let currentHtml = '';
        
        const walk = async (node, isCode = false) => {
            const inCode = isCode || node.tagName === 'PRE' || node.tagName === 'CODE' || (node.classList && node.classList.contains('code-content'));
            const currentSpeed = inCode ? 5 : speed;

            if (node.nodeType === Node.TEXT_NODE) {
                const text = node.textContent;
                const chars = Array.from(text);
                for (const char of chars) {
                    if (char === '<') currentHtml += '&lt;';
                    else if (char === '>') currentHtml += '&gt;';
                    else if (char === '&') currentHtml += '&amp;';
                    else currentHtml += char;
                    
                    element.innerHTML = currentHtml;
                    chatContent.scrollTop = chatContent.scrollHeight;
                    await new Promise(resolve => setTimeout(resolve, currentSpeed));
                }
            } else if (node.nodeType === Node.ELEMENT_NODE) {
                if (node.tagName === 'BR') {
                    currentHtml += '<br>';
                    element.innerHTML = currentHtml;
                } else {
                    const tagName = node.tagName.toLowerCase();
                    let attrs = '';
                    for (const attr of node.attributes) {
                        attrs += ` ${attr.name}="${attr.value}"`;
                    }
                    
                    const startTag = `<${tagName}${attrs}>`;
                    const endTag = `</${tagName}>`;
                    
                    if (node.childNodes.length === 0) {
                        currentHtml += startTag + endTag;
                        element.innerHTML = currentHtml;
                    } else {
                        currentHtml += startTag;
                        for (const child of node.childNodes) {
                            await walk(child, inCode);
                        }
                        currentHtml += endTag;
                        element.innerHTML = currentHtml;
                    }
                }
            }
        };

        for (const child of container.childNodes) {
            await walk(child);
        }
    };

    sendBtn.addEventListener('click', sendMessage);
    
    userInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });

    suggestionCards.forEach(card => {
        card.addEventListener('click', () => {
            const text = card.querySelector('p').innerText;
            if (text === '见见刻晴') {
                document.body.classList.add('keqing-theme');
            } else {
                document.body.classList.remove('keqing-theme');
            }
            userInput.value = text;
            userInput.dispatchEvent(new Event('input'));
            sendMessage();
        });
    });

    // ==========================================
    // 烟花逻辑核心代码
    // ==========================================

    function initFireworks() {
        resizeFw();
        window.addEventListener('resize', resizeFw);
        fwLoop();
        
        // 绑定全局交互事件
        // 鼠标点击：虽然CSS pointer-events:none，但window能监听到点击
        window.addEventListener('mousedown', (e) => {
            if (!isFireworksActive) return;
            // 鼠标点击任意位置发射超级烟花
            const mx = e.clientX;
            const my = e.clientY;
            launchComboFirework(mx, my);
        });

        // 键盘按下：避开输入框
        window.addEventListener('keydown', (e) => {
            if (!isFireworksActive) return;
            // 如果焦点在输入框，不触发烟花，以免影响打字
            if (document.activeElement === userInput) return;
            
            // 随机发射单发烟花
            launchSingleFirework();
        });
    }

    function resizeFw() {
        fwWidth = fwCanvas.width = window.innerWidth;
        fwHeight = fwCanvas.height = window.innerHeight;
    }

    function autoLaunch(count) {
        let i = 0;
        const timer = setInterval(() => {
            launchComboFirework(fwWidth / 2 + (Math.random() - 0.5) * 400, fwHeight * 0.3 + (Math.random() - 0.5) * 200);
            i++;
            if (i >= count) clearInterval(timer);
        }, 300);
    }

    function random(min, max) {
        return Math.random() * (max - min) + min;
    }

    // 发射单发（键盘）
    function launchSingleFirework() {
        const effectId = Math.floor(random(0, TOTAL_EFFECTS));
        keyEffectHistory.push(effectId);
        if (keyEffectHistory.length > MAX_HISTORY) keyEffectHistory.shift();

        const sx = random(fwWidth * 0.2, fwWidth * 0.8);
        const tx = random(sx - 100, sx + 100);
        const ty = random(fwHeight * 0.1, fwHeight * 0.4);
        
        fireworks.push(new Firework(sx, fwHeight, tx, ty, [effectId]));
    }

    // 发射组合（鼠标）
    function launchComboFirework(targetX, targetY) {
        let comboEffects = [...keyEffectHistory];
        while (comboEffects.length < MAX_HISTORY) {
            comboEffects.push(Math.floor(random(0, TOTAL_EFFECTS)));
        }
        // 从底部中间发射
        fireworks.push(new Firework(fwWidth / 2, fwHeight, targetX, targetY, comboEffects));
    }

    // 烟花类
    class Firework {
        constructor(sx, sy, tx, ty, effectTypes) {
            this.x = sx; this.y = sy;
            this.sx = sx; this.sy = sy;
            this.tx = tx; this.ty = ty;
            this.distanceToTarget = Math.hypot(tx - sx, ty - sy);
            this.distanceTraveled = 0;
            this.coordinates = [];
            this.coordinateCount = 3;
            while(this.coordinateCount--) this.coordinates.push([this.x, this.y]);
            this.angle = Math.atan2(ty - sy, tx - sx);
            this.speed = 2;
            this.acceleration = 1.05;
            this.brightness = random(50, 70);
            this.effectTypes = effectTypes;
        }
        update(index) {
            this.coordinates.pop();
            this.coordinates.unshift([this.x, this.y]);
            if (this.speed < 8) this.speed *= this.acceleration;
            const vx = Math.cos(this.angle) * this.speed;
            const vy = Math.sin(this.angle) * this.speed;
            this.distanceTraveled = Math.hypot(this.sx - this.x + vx, this.sy - this.y + vy);

            if (this.distanceTraveled >= this.distanceToTarget) {
                this.explode();
                fireworks.splice(index, 1);
            } else {
                this.x += vx; this.y += vy;
            }
        }
        draw() {
            fwCtx.beginPath();
            fwCtx.moveTo(this.coordinates[this.coordinates.length - 1][0], this.coordinates[this.coordinates.length - 1][1]);
            fwCtx.lineTo(this.x, this.y);
            fwCtx.strokeStyle = `hsl(${random(0, 360)}, 100%, ${this.brightness}%)`;
            fwCtx.stroke();
        }
        explode() {
            this.effectTypes.forEach(effId => {
                const count = 30;
                for (let i = 0; i < count; i++) particles.push(new Particle(this.x, this.y, effId));
            });
        }
    }

    // 粒子类
    class Particle {
        constructor(x, y, typeId) {
            this.x = x; this.y = y;
            this.typeId = typeId;
            this.angle = random(0, Math.PI * 2);
            this.speed = random(1, 10);
            this.friction = 0.95;
            this.gravity = 1;
            this.hue = random(0, 360);
            this.brightness = random(50, 80);
            this.alpha = 1;
            this.decay = random(0.01, 0.02);
            this.setupEffectProps();
        }
        setupEffectProps() {
            const colors = [0, 20, 40, 60, 100, 0, 30, 60, 120, 180, 240, 280];
            if (this.typeId >= 5 && this.typeId <= 11) {
                this.hue = colors[this.typeId];
                this.brightness = random(60, 80);
            } else if (this.typeId === 0) { // 雪花
                this.hue = 200; this.brightness = 90; this.gravity = 0.5;
            } else if (this.typeId === 1) { // 光球
                this.decay = 0.03;
            } else if (this.typeId === 3) { // 原石
                this.hue = 260;
            } else if (this.typeId === 4) { // 摩拉
                this.hue = 45;
            }
        }
        update(index) {
            this.speed *= this.friction;
            this.x += Math.cos(this.angle) * this.speed;
            this.y += Math.sin(this.angle) * this.speed + this.gravity;
            this.alpha -= this.decay;
            if (this.alpha <= this.decay) particles.splice(index, 1);
        }
        draw() {
            fwCtx.save();
            fwCtx.globalAlpha = this.alpha;
            
            if (this.typeId === 0) { // 雪花
                fwCtx.translate(this.x, this.y);
                fwCtx.strokeStyle = `hsla(${this.hue}, 100%, ${this.brightness}%, ${this.alpha})`;
                fwCtx.beginPath();
                fwCtx.moveTo(-5,0); fwCtx.lineTo(5,0); fwCtx.moveTo(0,-5); fwCtx.lineTo(0,5);
                fwCtx.stroke();
            } else if (this.typeId === 1) { // 光球
                const g = fwCtx.createRadialGradient(this.x, this.y, 0, this.x, this.y, 10);
                g.addColorStop(0, `hsla(${random(0,360)}, 100%, 80%, ${this.alpha})`);
                g.addColorStop(1, `hsla(${random(0,360)}, 100%, 0%, 0)`);
                fwCtx.fillStyle = g; fwCtx.beginPath(); fwCtx.arc(this.x, this.y, 15, 0, Math.PI*2); fwCtx.fill();
            } else if (this.typeId === 2) { // 粒子
                fwCtx.fillStyle = `hsla(${this.hue}, 100%, ${this.brightness}%, ${this.alpha})`;
                fwCtx.fillRect(this.x, this.y, 3, 3);
            } else if (this.typeId === 3) { // 原石
                fwCtx.translate(this.x, this.y);
                fwCtx.fillStyle = `hsla(260, 80%, 70%, ${this.alpha})`;
                fwCtx.beginPath(); fwCtx.moveTo(0,-8); fwCtx.lineTo(6,0); fwCtx.lineTo(0,8); fwCtx.lineTo(-6,0); fwCtx.fill();
            } else if (this.typeId === 4) { // 摩拉
                fwCtx.translate(this.x, this.y);
                fwCtx.fillStyle = `hsla(45, 90%, 60%, ${this.alpha})`;
                fwCtx.beginPath(); fwCtx.arc(0,0,6,0,Math.PI*2); fwCtx.fill();
            } else if (this.typeId >= 5 && this.typeId <= 11) { // 颜色
                fwCtx.beginPath(); fwCtx.arc(this.x, this.y, 2, 0, Math.PI*2);
                fwCtx.fillStyle = `hsla(${this.hue}, 100%, ${this.brightness}%, ${this.alpha})`; fwCtx.fill();
            } else if (this.typeId === 12) { // 星星
                drawStar(fwCtx, this.x, this.y, 5, 8, 4);
                fwCtx.fillStyle = `hsla(60, 100%, 70%, ${this.alpha})`; fwCtx.fill();
            } else if (this.typeId === 13) drawText(fwCtx, "qss", this.x, this.y, `hsla(300, 100%, 70%, ${this.alpha})`);
            else if (this.typeId === 14) drawText(fwCtx, "zcf", this.x, this.y, `hsla(180, 100%, 70%, ${this.alpha})`);
            else if (this.typeId === 15) drawText(fwCtx, "dmc", this.x, this.y, `hsla(120, 100%, 70%, ${this.alpha})`);
            else if (this.typeId === 16) {
                fwCtx.font = "bold 16px Arial"; fwCtx.fillStyle = `hsla(${random(0,360)}, 100%, 70%, ${this.alpha})`;
                fwCtx.textAlign = "center"; fwCtx.fillText("生日快乐", this.x, this.y);
            } else if (this.typeId === 17) {
                fwCtx.font = "20px Arial"; fwCtx.textAlign = "center"; fwCtx.fillText("🎂", this.x, this.y);
            } else if (this.typeId === 18) {
                fwCtx.font = "20px Arial"; fwCtx.textAlign = "center";
                const emojis = ["🎁", "🎈", "🎉", "🕯️"];
                fwCtx.fillText(emojis[Math.floor(this.hue)%emojis.length], this.x, this.y);
            }
            fwCtx.restore();
        }
    }

    function drawText(ctx, text, x, y, color) {
        ctx.font = "14px Courier New"; ctx.fillStyle = color; ctx.textAlign = "center"; ctx.fillText(text, x, y);
    }
    function drawStar(ctx, cx, cy, spikes, outerRadius, innerRadius) {
        let rot = Math.PI/2*3; let x = cx; let y = cy; let step = Math.PI/spikes;
        ctx.beginPath(); ctx.moveTo(cx, cy-outerRadius);
        for(let i=0; i<spikes; i++){
            x=cx+Math.cos(rot)*outerRadius; y=cy+Math.sin(rot)*outerRadius; ctx.lineTo(x,y); rot+=step;
            x=cx+Math.cos(rot)*innerRadius; y=cy+Math.sin(rot)*innerRadius; ctx.lineTo(x,y); rot+=step;
        }
        ctx.lineTo(cx, cy-outerRadius); ctx.closePath();
    }

    function fwLoop() {
        if (!isFireworksActive) {
            requestAnimationFrame(fwLoop);
            return;
        }
        requestAnimationFrame(fwLoop);
        
        // 拖尾效果
        fwCtx.globalCompositeOperation = 'destination-out';
        fwCtx.fillStyle = 'rgba(0, 0, 0, 0.2)';
        fwCtx.fillRect(0, 0, fwWidth, fwHeight);
        
        fwCtx.globalCompositeOperation = 'lighter';

        let i = fireworks.length;
        while(i--) {
            fireworks[i].draw();
            fireworks[i].update(i);
        }
        let j = particles.length;
        while(j--) {
            particles[j].draw();
            particles[j].update(j);
        }
    }
});