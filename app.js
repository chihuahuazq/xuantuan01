const elementNotes = {
  木: "木气偏盛，适合学习、整理思路，也适合给计划留出一点生长空间。",
  火: "火气刚刚好，适合表达想法，但不需要急着证明自己。",
  土: "土气偏弱，今天需要一点秩序感。先从桌面或待办清单开始。",
  金: "金气清亮，适合做取舍、复盘和信息归档。",
  水: "水气柔和，适合独处、倾听，让情绪慢慢沉下来。"
};

const elementTasks = {
  木: ["写下最想生长的一个方向。", "找一份资料或一个人，补齐信息。", "给计划留一个不被打扰的 25 分钟。"],
  火: ["先说出真正想表达的一句话。", "把情绪和事实分开写。", "选择一个温和但明确的沟通时机。"],
  土: ["整理桌面上 10 件以内的小物。", "列出今天必须完成的 3 件事。", "先吃一顿稳定、温热的饭。"],
  金: ["删掉一个不必要的待办。", "把文件或聊天记录归档。", "做一个小决定，并写下理由。"],
  水: ["闭眼呼吸 12 次。", "给自己 15 分钟不回复消息。", "睡前写下今天被照顾到的瞬间。"]
};

const fortunes = [
  "缓行之日，先抱抱自己，再求外。",
  "答案不急着出现，先把心里的小毛线球理顺。",
  "今天只完成一件小事也很好，它会成为你往前走的证据。",
  "不必马上变勇敢，先把下一步变小一点。"
];

const featureDetails = {
  style: {
    title: "今日纳气穿搭 · 柔软稳定版",
    intro: "选择一件低饱和浅色上衣，搭配奶油白或浅灰下装。随身带一个粉紫或薄荷色小物，让视觉先帮情绪降噪。",
    scene: "见人、沟通、学习、面试准备。避免太强对比，让自己看起来更安定。",
    steps: ["先选最舒服的一件浅色衣物。", "加一个小面积暖粉或薄荷配饰。", "出门前对镜子说：今天慢一点也可以。"]
  },
  space: {
    title: "微风水调整 · 5 分钟轻空间",
    intro: "不做复杂摆阵，只做能马上看见变化的小调整。让桌面、床头和入口处先变轻。",
    scene: "适合焦虑、拖延、心里堵住的时候。空间先松一点，人也会跟着松一点。",
    steps: ["丢掉或收起眼前最碍眼的一样东西。", "把水杯、纸巾、常用物放到顺手处。", "打开窗或灯 1 分钟，给房间换一口气。"]
  },
  breath: {
    title: "五行调息 · 糖果呼吸",
    intro: "把五行变成五颗软糖：木生长、火表达、土稳定、金清明、水柔韧。今天只选一颗就够。",
    scene: "适合睡前、出门前、沟通前。它不是医疗建议，只是温柔的生活提醒。",
    steps: ["吸气 4 拍，想象一颗小糖慢慢发光。", "停 2 拍，确认身体还在这里。", "呼气 6 拍，把紧绷交还给空气。"]
  },
  list: {
    title: "时运清单 · 三张贴纸待办",
    intro: "把大问题拆成计划、沟通、复盘三张贴纸。完成一张，就给自己盖一个小爪印。",
    scene: "适合需要推进但不想逼迫自己的日子。你只需要看到下一步，不需要一次解决全部。",
    steps: ["计划贴纸：写下今天最小可完成动作。", "沟通贴纸：发出一条不讨好也不攻击的信息。", "复盘贴纸：晚上记录一个已经做到的证据。"]
  }
};

const animals = ["🐼", "🐱", "🐶", "🐰", "🦊", "🐨", "🐻‍❄️", "🦉"];
const plants = ["🌵", "🌸", "🌻", "🍀", "🪴", "🌿", "🌳", "🪷"];

let selectedElement = "木";
let selectedScope = "仅亲密好友";
let selectedAvatarMode = "default";
let selectedAvatar = "default";
let toastTimer;
const xuantuanConversation = [];

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
const USER_STORE = "xuanlife_users";
const CURRENT_USER_STORE = "xuanlife_current_user";
const GUEST_STORE = "xuanlife_guest_state";

const focusKeywords = {
  工作选择: "工作、选择与稳定感",
  关系沟通: "关系、边界与表达",
  学习计划: "学习、计划与启动",
  睡眠与身体: "睡眠、身体与恢复",
  金钱安全感: "金钱、支出与安全感"
};

function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[char]));
}

function loadUsers() {
  try {
    return JSON.parse(localStorage.getItem(USER_STORE) || "[]");
  } catch {
    return [];
  }
}

function saveUsers(users) {
  localStorage.setItem(USER_STORE, JSON.stringify(users));
}

function currentEmail() {
  return localStorage.getItem(CURRENT_USER_STORE) || "";
}

function defaultUser() {
  return {
    nickname: localStorage.getItem("dl_nickname") || "朋友",
    email: "",
    password: "",
    mood: 78,
    focus: "工作选择",
    note: "今天慢一点也可以。",
    avatar: localStorage.getItem("dl_avatar") || "default",
    completedActions: {},
    generatedActions: elementTasks["木"],
    moodHistory: []
  };
}

function getCurrentUser() {
  const email = currentEmail();
  const user = loadUsers().find((item) => item.email === email);
  if (user) return user;
  try {
    return { ...defaultUser(), ...JSON.parse(localStorage.getItem(GUEST_STORE) || "{}") };
  } catch {
    return defaultUser();
  }
}

function persistCurrentUser(patch) {
  const users = loadUsers();
  const email = currentEmail();
  if (!email) {
    const guest = { ...getCurrentUser(), ...patch };
    localStorage.setItem(GUEST_STORE, JSON.stringify(guest));
    return guest;
  }
  const index = users.findIndex((item) => item.email === email);
  if (index < 0) return getCurrentUser();
  users[index] = { ...users[index], ...patch };
  saveUsers(users);
  return users[index];
}

function dateKey(date = new Date()) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function shortDate(date) {
  return `${date.getMonth() + 1}/${date.getDate()}`;
}

function formatDateTime(date = new Date()) {
  return new Intl.DateTimeFormat("zh-CN", {
    year: "numeric",
    month: "long",
    day: "numeric",
    weekday: "long",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  }).format(date);
}

function updateCurrentDateTime() {
  const now = new Date();
  const dateText = `${now.getMonth() + 1} 月 ${now.getDate()} 日`;
  const fullText = `当前系统时间：${formatDateTime(now)}`;
  $("#todayDatePill") && ($("#todayDatePill").textContent = dateText);
  $("#todayDateTime") && ($("#todayDateTime").textContent = fullText);
  $("#miniTodayDate") && ($("#miniTodayDate").textContent = dateText);
  $("#miniDateTime") && ($("#miniDateTime").textContent = fullText);
}

function seedMoodHistory(user) {
  const today = new Date();
  const existing = Array.isArray(user.moodHistory) ? user.moodHistory : [];
  const existingMap = new Map(existing.map((item) => [item.date, item]));
  const focus = user.focus || "工作选择";
  const base = Number(user.mood || 78);
  const history = [];

  for (let index = 29; index >= 0; index -= 1) {
    const day = new Date(today);
    day.setDate(today.getDate() - index);
    const key = dateKey(day);
    const saved = existingMap.get(key);
    const wave = Math.round(Math.sin((30 - index) / 2.8) * 8 + Math.cos((30 - index) / 5.2) * 5);
    const score = key === dateKey(today) ? base : Math.max(38, Math.min(96, saved?.score ?? base + wave - (index % 5)));
    const summary = saved?.summary || (score >= 82 ? "能量较亮，适合推进一件重要小事。" : score >= 68 ? "状态平稳，适合整理节奏和沟通。" : score >= 55 ? "能量略低，先减少负荷再行动。" : "这天需要更多照顾，不必逼自己表现很好。");
    const encouragement = saved?.encouragement || (score >= 82 ? "你已经在发光了，记得把节奏留给自己。" : score >= 68 ? "稳稳走就很好，清楚会一点点回来。" : score >= 55 ? "今天先把任务拆小，慢也算前进。" : "低落不是退步，是身体在提醒你补一口气。");
    history.push({ date: key, label: shortDate(day), score, summary, encouragement, focus });
  }

  if (currentEmail()) persistCurrentUser({ moodHistory: history });
  return history;
}

function showToast(message) {
  const toast = $("#toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

function burstParticles(x, y, color = "#f7b8ca", count = 8) {
  for (let index = 0; index < count; index += 1) {
    const particle = document.createElement("span");
    const angle = (Math.PI * 2 * index) / count;
    const distance = 34 + Math.random() * 34;
    particle.className = "particle";
    particle.style.left = `${x}px`;
    particle.style.top = `${y}px`;
    particle.style.setProperty("--particle-color", color);
    particle.style.setProperty("--dx", `${Math.cos(angle) * distance}px`);
    particle.style.setProperty("--dy", `${Math.sin(angle) * distance}px`);
    document.body.appendChild(particle);
    setTimeout(() => particle.remove(), 900);
  }
}

function dropLeaves() {
  const leaves = ["🍂", "🍃", "✨", "🌿", "🍀", "🌸", "💮"];
  for (let index = 0; index < 7; index += 1) {
    const leaf = document.createElement("span");
    leaf.className = "leaf";
    leaf.textContent = leaves[Math.floor(Math.random() * leaves.length)];
    leaf.style.left = `${8 + Math.random() * 84}vw`;
    leaf.style.top = "-28px";
    leaf.style.setProperty("--fall-time", `${2.8 + Math.random() * 1.8}s`);
    document.body.appendChild(leaf);
    setTimeout(() => leaf.remove(), 5200);
  }
}

function createTaskCards(tasks) {
  const classes = ["peach-card", "lavender-card", "mint-card"];
  const icons = ["paw-icon", "star-icon", "moon-icon"];
  const user = getCurrentUser();
  const completed = user.completedActions || {};
  return tasks.map((task, index) => `
    <article class="small-card ${classes[index]}">
      <span class="tiny-icon ${icons[index]}"></span>
      <h3>贴纸行动建议 ${index + 1}</h3>
      <p>${escapeHTML(task)}</p>
      <button class="complete-button ${completed[`today-${index}`] ? "is-complete" : ""}" type="button" data-complete-key="today-${index}" aria-pressed="${completed[`today-${index}`] ? "true" : "false"}">
        ${completed[`today-${index}`] ? "已完成" : "标记完成"}
      </button>
    </article>
  `).join("");
}

function renderFeatureDetail(key) {
  const detail = featureDetails[key];
  const panel = $("#featureDetail");
  if (!detail || !panel) return;
  panel.innerHTML = `
    <div>
      <span class="sticker-label">已展开</span>
      <h3>${detail.title}</h3>
      <p>${detail.intro}</p>
    </div>
    <div class="detail-grid">
      <section>
        <h4>适合场景</h4>
        <p>${detail.scene}</p>
      </section>
      <section>
        <h4>三步完成</h4>
        <ol>${detail.steps.map((step, index) => `
          <li>
            <span>${step}</span>
            <button class="complete-button compact" type="button" data-complete-key="${key}-${index}" aria-pressed="false">标记完成</button>
          </li>
        `).join("")}</ol>
      </section>
    </div>
  `;
  syncCompletionButtons();
}

const aiDomainProfiles = {
  work: {
    label: "工作与职业",
    pattern: /离职|辞职|工作|上班|加班|领导|老板|同事|职场|职业|简历|面试|跳槽|绩效|裁员|offer|公司|项目|客户|创业/,
    title: "工作这件事，先让脚下稳一点",
    image: "你像站在一扇半开的门前，已经感到风向变了，但还需要确认脚下有没有一块能支撑你的地面。",
    reality: ["先分清：你想离开的是工作本身、环境关系、成长停滞，还是长期透支。", "真正重要的不是马上做决定，而是补齐存款、机会、身体状态和可退路这些信息。", "如果问题来自边界和消耗，先做一次低风险调整，再判断是否需要更大的改变。"],
    steps: ["写下 3 个最想改变的工作处境，并给每个处境标注“可谈、可避开、必须离开”。", "用 25 分钟更新简历或作品集，只做准备，不强迫自己立刻投递。", "找 1 位可信的人问真实行业情况，收集信息后再做下一步决定。"]
  },
  relationship: {
    label: "关系与感情",
    pattern: /感情|恋爱|分手|复合|喜欢|伴侣|对象|婚|结婚|他|她|关系|暧昧|冷暴力|吵架|前任|爱|不爱|安全感|边界/,
    title: "关系里的不安，先回到自己的感受",
    image: "这段关系像一杯被搅动的茶，先等情绪沉一点，你会更看清自己真正想要的是什么。",
    reality: ["你需要的可能不是立刻判断对错，而是确认自己想要回应、尊重、边界，还是一个明确承诺。", "不要只观察对方有没有改变，也听听自己是不是一直在压下委屈。", "温柔表达不是示弱，它是在保护关系，也是在保护你自己。"],
    steps: ["写下“我最想被理解的一句话”，不要先写指责。", "把事实和猜测分成两栏，避免让想象替你做决定。", "选择一个平静时间，用“我感到、我需要、我希望”说出边界。"]
  },
  family: {
    label: "家庭与亲密边界",
    pattern: /父母|妈妈|爸爸|家人|家庭|亲戚|孩子|婆婆|公婆|原生家庭|催婚|带娃|孝顺|争吵|家里/,
    title: "家庭问题里，也可以保留自己的边界",
    image: "家人的声音有时像一间很近的房间，声音很大，但你仍然可以慢慢找到属于自己的门把手。",
    reality: ["先确认这是责任、期待、愧疚，还是你真的愿意承担的部分。", "亲密关系里的边界不等于冷漠，它是让彼此都不被消耗的距离。", "如果一次沟通会升级冲突，可以先写下来，再选择更安全的表达方式。"],
    steps: ["写下这件事里你能承担和不能承担的边界。", "准备一句简短回应：我理解你的担心，但这件事我需要按自己的节奏处理。", "今天先做一件能让身体放松的小事，别在高压里继续争辩。"]
  },
  study: {
    label: "学习与目标",
    pattern: /学习|考试|考研|论文|作业|目标|拖延|计划|项目|复习|成绩|课程|证书|毕业|写不出来|效率/,
    title: "目标太大时，就从一小格开始",
    image: "这不是一座必须马上翻过去的山，而是一串可以一格一格点亮的台阶。",
    reality: ["拖延常常不是懒，而是任务太大、反馈太远、开始成本太高。", "先降低启动难度，比责备自己更有效。", "你今天需要的是重新启动，而不是一次性追回所有进度。"],
    steps: ["把任务拆成 15 分钟版本，只做最小开头。", "打开资料，先读第一页或写 80 个字，不评价质量。", "完成后记录一个证据：我已经开始了。"]
  },
  money: {
    label: "金钱与安全感",
    pattern: /钱|收入|工资|财|消费|债|欠款|房贷|车贷|房租|存款|投资|理财|还款|买房|花钱|没钱|经济/,
    title: "金钱焦虑需要清明，不需要自责",
    image: "钱像一条需要看清流向的小河，先画出河道，心里的水才不会到处乱撞。",
    reality: ["先看真实数字，不急着评价自己。", "把必要支出、可延后支出和情绪性支出分开，焦虑会因为可见而下降。", "重大投资、借贷或消费决定，最好留到情绪稳定后再确认。"],
    steps: ["记录今天所有支出，只记录，不批判。", "列一个 24 小时延迟消费清单，把冲动先放进去。", "给本周设一个小到能做到的安全感目标，例如少花一杯饮品的钱。"]
  },
  body: {
    label: "身体与健康",
    pattern: /健康|身体|生病|病|疼|痛|胖|减肥|饮食|运动|医院|医生|头晕|胃|心悸|疲惫|睡眠|失眠|熬夜/,
    title: "身体不是敌人，是正在发信号",
    image: "身体像轻轻拉住你的袖口，提醒你先慢下来听一听。",
    reality: ["生活建议不能替代医生诊断，明显不适、持续疼痛或安全风险请及时就医。", "不要用极端计划惩罚身体，稳定照顾比猛烈改变更长久。", "先从睡眠、饮水、规律进食这些底层照顾开始。"],
    steps: ["今天多喝一杯水，先把身体从紧绷里接回来。", "饭后走 8 到 10 分钟，不追求强度。", "睡前记录一个身体已经很努力的地方。"]
  },
  self: {
    label: "自我价值与内耗",
    pattern: /自卑|没用|失败|讨厌自己|不配|价值|迷茫|不知道自己|人生|方向|意义|内耗|敏感|玻璃心|比较|羡慕/,
    title: "你不是没有价值，只是太久没有被好好接住",
    image: "现在像心里有一盏灯被雾罩住了，不是灯灭了，是雾需要一点点散开。",
    reality: ["自我否定常常会把一次挫折说成整个人都不行，这并不公平。", "先把评价改成观察：发生了什么、我感到什么、我需要什么。", "你不需要马上证明自己，先恢复一点点行动感。"],
    steps: ["写下今天最刺痛你的那句话，再改写成不攻击自己的版本。", "列出一个你曾经撑过去的证据。", "做一件 10 分钟能完成的小事，让身体重新知道你有力量。"]
  },
  social: {
    label: "社交与表达",
    pattern: /社交|朋友|人际|说错话|尴尬|被讨厌|沟通|表达|拒绝|讨好|孤独|没人理解|不敢说|群聊/,
    title: "社交里的紧张，可以先放低一点",
    image: "你像把自己放在很多目光中间，其实大多数时候，别人没有你想象中看得那么严厉。",
    reality: ["害怕被讨厌，常常会让人过度解释和过度负责。", "真正舒服的关系，不需要你一直表演完美。", "表达可以短一点、诚实一点，不必一次把所有情绪说清。"],
    steps: ["写下一句你真实想说的话，删掉讨好和自责的部分。", "今天只联系一个让你相对放松的人。", "如果需要拒绝，用“我现在不方便，但谢谢你想到我”开始。"]
  },
  default: {
    label: "心情困惑",
    pattern: /.+/,
    title: "先别急，我们把它拆小一点",
    image: "这像一团还没有理顺的毛线，不代表你做不好，只代表它需要被温柔地分层。",
    reality: ["先确认这件事里哪些是事实，哪些是担心。", "把今天必须处理的部分圈出来，其余先放到明天。", "你不需要马上给出完美答案，只需要让下一步变清楚一点。"],
    steps: ["写下一句最真实的感受。", "列出一个你已经拥有的资源。", "做一个 10 分钟内可以完成的小动作。"]
  }
};

const aiEmotionProfiles = [
  { key: "crisis", pattern: /想死|不想活|自杀|轻生|伤害自己|结束生命|活不下去/, label: "高风险", care: "这已经不是需要独自扛住的时刻。请立刻联系身边可信的人，或联系当地紧急救助、心理危机热线、医院急诊。先把自己放到有人陪伴的地方。", step: "现在先离开可能伤害自己的物品和环境，给一个可信的人发消息：我现在很危险，需要你陪我。" },
  { key: "panic", pattern: /崩溃|喘不过气|心慌|恐慌|害怕|好怕|撑不住|快疯了|失控/, label: "强烈焦虑", care: "你的身体可能正处在高警觉里，先不分析人生，先把身体带回此刻。", step: "做 5 轮呼吸：吸气 4 拍，呼气 6 拍，同时看见身边 3 个具体物品。" },
  { key: "sad", pattern: /难过|想哭|委屈|失落|空|麻木|抑郁|低落|沮丧/, label: "低落", care: "这份难过需要被接住，不需要被立刻说服。", step: "给自己倒一杯温水，写下：我现在最需要被怎样对待。" },
  { key: "angry", pattern: /生气|愤怒|烦死|讨厌|不公平|被冒犯|忍不了/, label: "愤怒", care: "愤怒常常在提醒你：某个边界被碰到了。先别急着爆发，先听懂它。", step: "写下对方做了什么、你被触碰的边界是什么、你希望对方停止什么。" },
  { key: "tired", pattern: /累|疲惫|倦| burnout|没力气|不想动|困|耗尽/, label: "耗竭", care: "你不是不努力，可能是已经透支太久。", step: "今天把目标降到必要生存版：吃饭、洗漱、睡觉、完成一件最小必要事。" },
  { key: "confused", pattern: /纠结|迷茫|不知道|选择|怎么办|要不要|该不该|合适吗/, label: "纠结", care: "纠结说明你在认真对待自己的人生，不代表你软弱。", step: "画两栏：继续这样会得到什么、改变会失去什么，先看清代价。" },
  { key: "guilty", pattern: /内疚|愧疚|后悔|自责|都是我的错|怪我/, label: "自责", care: "自责会让你以为惩罚自己就能解决问题，但真正有用的是修复和学习。", step: "写下你能补救的一件事，以及你需要停止攻击自己的一句话。" }
];

const aiNeedProfiles = [
  { key: "decision", pattern: /要不要|该不该|选择|决定|合适吗|去不去|留不留|分不分|辞不辞/, line: "这更像一个决策题，需要先补信息，再做选择。", step: "给这个决定设置一个观察期限，例如 3 天或 1 周，到期再评估。" },
  { key: "communication", pattern: /怎么说|沟通|解释|开口|表达|拒绝|道歉|谈谈/, line: "这更像一个表达题，重点不是说得完美，而是说得清楚。", step: "先写一句不攻击也不讨好的表达：我感到……我需要……我希望……" },
  { key: "action", pattern: /怎么做|行动|改变|开始|推进|解决|完成|执行/, line: "这更像一个行动题，答案需要小到今天能做。", step: "把下一步缩到 10 分钟内能完成，不把它设计成一场考验。" },
  { key: "comfort", pattern: /安慰|陪陪|难受|怎么办才好|好痛苦|想哭/, line: "这更像一个需要被接住的时刻，先安放情绪，再处理问题。", step: "找一个安静角落，把手放在胸口，允许自己先难过 3 分钟。" }
];

function pickAIProfile(question, profiles) {
  return profiles.find((profile) => profile.pattern.test(question));
}

function detectAIDomain(question) {
  const keys = Object.keys(aiDomainProfiles).filter((key) => key !== "default");
  return keys.find((key) => aiDomainProfiles[key].pattern.test(question)) || "default";
}

function generateXuantuanAIReply(question) {
  const q = question.trim();
  const user = getCurrentUser();
  const name = user.nickname || "朋友";
  const domainKey = detectAIDomain(q);
  const domain = aiDomainProfiles[domainKey];
  const emotion = pickAIProfile(q, aiEmotionProfiles) || { key: "steady", label: "复杂情绪", care: "我先接住这个问题，再陪你把它拆成能看见的小块。", step: "先写下此刻最强烈的一个感受，不急着解释它。" };
  const need = pickAIProfile(q, aiNeedProfiles) || { key: "clarity", line: "这更像一个需要慢慢看清的心情题，先把它从脑子里移到纸上。", step: "写下：事实是什么、我担心什么、我能做什么。" };
  const hasTimePressure = /马上|立刻|今天|明天|现在|今晚|本周|月底|来不及|很急/.test(q);
  const hasRepeated = /一直|总是|反复|每次|长期|好多年|很久/.test(q);
  const focusLine = user.focus ? `你账户里的本月重点是「${user.focus}」，所以这次建议会优先照顾你的长期节奏。` : "如果你愿意，也可以在账户里写下本月重点，我会把建议和你的节奏连起来。";
  const noteLine = user.note ? `你给自己的提醒是：“${escapeHTML(user.note)}”。` : "今天先把问题变小一点，不急着把整段人生都想完。";
  const reality = [
    emotion.care,
    domain.reality[0],
    need.line,
    hasTimePressure ? "你提到时间很近，先做“止损版决定”，不要在高压下追求完美方案。" : domain.reality[1],
    hasRepeated ? "这个问题像是反复出现的模式，值得记录触发点，而不是只怪今天的自己。" : domain.reality[2],
    focusLine
  ];
  const steps = [
    emotion.step,
    need.step,
    domain.steps[0],
    domain.steps[1],
    domain.steps[2]
  ].filter(Boolean).slice(0, 4);
  const title = emotion.key === "crisis" ? "先保证安全，小玄团陪你找人一起撑住" : domain.title;
  const image = emotion.key === "crisis" ? "你现在像站在很暗的地方，最重要的不是独自想通，而是先让一束真实的帮助照进来。" : domain.image;

  return {
    title,
    image,
    reality,
    steps,
    note: `${escapeHTML(name)}，我听见你问的是：“${escapeHTML(q)}”。${noteLine} 你不需要一次把所有事都处理好，先走一小步就可以。`,
    chatText: `${image} ${emotion.care} 现在先做一步：${steps[0]} 然后再问自己：我此刻最需要安全、清楚，还是被理解？`,
    anonymousText: `我正在面对「${domain.label}」相关的困惑，情绪偏向「${emotion.label}」。不求被评判，只希望得到一点温柔支持。`
  };
}

function normalizeAgentReply(reply, question) {
  const fallback = generateXuantuanAIReply(question);
  return {
    title: reply?.title || fallback.title,
    image: reply?.image || fallback.image,
    reality: Array.isArray(reply?.reality) && reply.reality.length ? reply.reality.slice(0, 6) : fallback.reality,
    steps: Array.isArray(reply?.steps) && reply.steps.length ? reply.steps.slice(0, 4) : fallback.steps,
    note: reply?.note || fallback.note,
    chatText: reply?.chatText || fallback.chatText,
    anonymousText: reply?.anonymousText || fallback.anonymousText,
    source: reply?.source || fallback.source || "local"
  };
}

function agentPayload(question) {
  const user = getCurrentUser();
  return {
    question,
    user: {
      nickname: user.nickname || "朋友",
      mood: user.mood || 78,
      focus: user.focus || "心情整理",
      note: user.note || ""
    },
    history: xuantuanConversation.slice(-8)
  };
}

async function askXuantuanAgent(question) {
  try {
    const response = await fetch("./api/xuantuan-agent", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(agentPayload(question))
    });
    if (!response.ok) throw new Error(`agent unavailable: ${response.status}`);
    const reply = normalizeAgentReply(await response.json(), question);
    xuantuanConversation.push({ role: "user", content: question }, { role: "assistant", content: reply.chatText });
    return reply;
  } catch {
    const reply = normalizeAgentReply({ ...generateXuantuanAIReply(question), source: "local-agent" }, question);
    xuantuanConversation.push({ role: "user", content: question }, { role: "assistant", content: reply.chatText });
    return reply;
  }
}

function renderAgentReply(reply) {
  const sourceText = reply.source === "agent" ? "云端智能体" : "本地智能体";
  return `
    <div class="answer-title">
      <div class="mini-mascot answer-pet"></div>
      <div>
        <span class="mini-label">小玄团 AI 回复</span>
        <h3>${reply.title}</h3>
        <small class="agent-source">${sourceText}正在陪你分析</small>
      </div>
    </div>
    <h4>当下之象</h4>
    <p>${reply.image}</p>
    <h4>现实拆解</h4>
    <ul>${reply.reality.map((item) => `<li>${item}</li>`).join("")}</ul>
    <h4>三步行动</h4>
    <ul>${reply.steps.slice(0, 3).map((item) => `<li>${item}</li>`).join("")}</ul>
    <p class="soft-note">${reply.note}</p>
    <div class="anonymous-help">
      <p>是否需要朋友的能量支持？生成一段匿名求助，让同频的人看见。</p>
      <button class="pill-button soft-button sparkle-button" type="button" id="anonymousHelpInline" data-help-text="${escapeHTML(reply.anonymousText)}">✧ 生成匿名求助</button>
      <button class="text-button" type="button">不用了</button>
    </div>
  `;
}

function renderThinkingCard() {
  return `
    <div class="answer-title">
      <div class="mini-mascot answer-pet"></div>
      <div>
        <span class="mini-label">小玄团 AI 智能体</span>
        <h3>正在读懂你的问题</h3>
      </div>
    </div>
    <div class="agent-thinking">
      <span></span><span></span><span></span>
      <p>正在分析情绪、主题、诉求和适合今天的小行动...</p>
    </div>
  `;
}

function makeHealingReply(question) {
  return renderAgentReply(generateXuantuanAIReply(question));
}

function addDialogMessage(className, text) {
  const thread = $("#dialogThread");
  if (!thread) return;
  const bubble = document.createElement("p");
  bubble.className = className;
  bubble.textContent = text;
  thread.appendChild(bubble);
  thread.scrollTop = thread.scrollHeight;
}

function dialogReplyText(question) {
  return generateXuantuanAIReply(question).chatText;
}

function openAskDialog() {
  const dialog = $("#askDialog");
  dialog?.classList.add("open");
  dialog?.setAttribute("aria-hidden", "false");
  $("#dialogQuestion")?.focus();
}

function closeAskDialog() {
  const dialog = $("#askDialog");
  dialog?.classList.remove("open");
  dialog?.setAttribute("aria-hidden", "true");
}

function publishEnergyCard(text, scope, isAnonymous = false) {
  const feed = $("#energyFeed");
  if (!feed) return;
  const card = document.createElement("article");
  card.className = "energy-card calm";
  card.dataset.name = isAnonymous ? "匿名小星球" : "我的能量";
  card.innerHTML = `
    <div class="energy-card-top">
      <span class="energy-avatar gold">${isAnonymous ? "匿" : "☯"}</span>
      <div>
        <strong>${isAnonymous ? "匿名小星球" : "我的能量"}</strong>
        <small>刚刚 · ${scope}</small>
      </div>
      <span class="energy-status">能量平和</span>
    </div>
    <p>${text}</p>
    <div class="energy-actions">
      <button type="button" data-action="light">✧ 点亮</button>
      <button type="button" data-action="reply">◌ 回应</button>
      <button type="button" data-action="send">➤ 传递</button>
      <button type="button" data-action="boost">♨ 鼓励</button>
    </div>
  `;
  feed.prepend(card);
  card.scrollIntoView({ behavior: "smooth", block: "center" });
}

function openSheet(title, content) {
  const sheet = $("#energySheet");
  $("#sheetTitle").textContent = title;
  $("#sheetContent").innerHTML = content;
  sheet?.classList.add("open");
  sheet?.setAttribute("aria-hidden", "false");
}

function closeSheet() {
  const sheet = $("#energySheet");
  sheet?.classList.remove("open");
  sheet?.setAttribute("aria-hidden", "true");
}

function handleEnergyAction(button, event) {
  const card = button.closest(".energy-card");
  const name = card?.dataset.name || "朋友";
  const action = button.dataset.action;
  const rect = button.getBoundingClientRect();
  const x = rect.left + rect.width / 2;
  const y = rect.top + rect.height / 2;

  if (action === "light") {
    button.classList.add("social-action--lit");
    const count = Number(button.dataset.count || 0) + 1;
    button.dataset.count = String(count);
    button.textContent = `✧ ${count}人点亮`;
    burstParticles(x, y, "#e8a5b0", 6);
    showToast(`你点亮了 ${name} 的能量 ✧`);
    return;
  }

  if (action === "reply") {
    openSheet(`回应 ${name}`, `
      <div class="sheet-options" data-sheet-name="${name}">
        <button type="button" data-reply="同频了">同频了</button>
        <button type="button" data-reply="给你传递一点木气">给你传递一点木气</button>
        <button type="button" data-reply="今天会好的">今天会好的</button>
        <button type="button" data-reply="感受到你的能量">感受到你的能量</button>
      </div>
      <input class="sheet-input" id="customReply" maxlength="20" placeholder="写下你的回应（最多20字）" />
      <button class="pill-button primary-button full-button" type="button" id="sendCustomReply">发送回应</button>
    `);
    return;
  }

  if (action === "send") {
    openSheet(`传递能量给 ${name}`, `
      <p class="element-note">选择你想传递的五行能量。</p>
      <div class="sheet-options" data-sheet-name="${name}">
        <button class="energy-choice" style="border-left:3px solid #7FB069" type="button" data-send="木" data-color="#7FB069">🌳 木气 · 生长与希望</button>
        <button class="energy-choice" style="border-left:3px solid #E8A87C" type="button" data-send="火" data-color="#E8A87C">🔥 火气 · 热情与勇气</button>
        <button class="energy-choice" style="border-left:3px solid #D4C5A9" type="button" data-send="土" data-color="#D4C5A9">⛰ 土气 · 稳定与滋养</button>
        <button class="energy-choice" style="border-left:3px solid #E8DCC8" type="button" data-send="金" data-color="#E8DCC8">⚜ 金气 · 清明与决断</button>
        <button class="energy-choice" style="border-left:3px solid #A0C4D4" type="button" data-send="水" data-color="#A0C4D4">💧 水气 · 智慧与柔韧</button>
      </div>
    `);
    return;
  }

  if (action === "boost") {
    card?.classList.remove("is-boosted");
    card?.offsetHeight;
    card?.classList.add("is-boosted");
    burstParticles(x, y, "#f4a261", 12);
    dropLeaves();
    showToast(`鼓励已送达 ${name} ♨`);
  }

  event?.preventDefault();
}

function renderAvatarPicker() {
  const picker = $("#avatarPicker");
  const preview = $("#avatarPreview");
  if (!picker || !preview) return;

  if (selectedAvatarMode === "default") {
    picker.hidden = true;
    selectedAvatar = "default";
    preview.innerHTML = `
      <div class="mascot avatar-xuantuan" role="img" aria-label="粉色毛绒小玄团">
        <span class="ear left"></span>
        <span class="ear right"></span>
        <span class="tail"></span>
        <span class="face"><i></i><i></i><b></b></span>
        <span class="blush left"></span>
        <span class="blush right"></span>
        <span class="bell"></span>
      </div>
    `;
    return;
  }

  const items = selectedAvatarMode === "animal" ? animals : plants;
  if (!selectedAvatar.startsWith(`${selectedAvatarMode}:`)) {
    selectedAvatar = `${selectedAvatarMode}:${items[0]}`;
  }
  const current = selectedAvatar.split(":")[1];
  preview.innerHTML = `<span class="avatar-emoji">${current}</span>`;
  picker.hidden = false;
  picker.innerHTML = items.map((item) => `
    <button class="avatar-pick ${item === current ? "selected" : ""}" type="button" data-avatar="${item}">${item}</button>
  `).join("");
}

function completionCount(user = getCurrentUser()) {
  return Object.values(user.completedActions || {}).filter(Boolean).length;
}

function syncCompletionButtons() {
  const user = getCurrentUser();
  const completed = user.completedActions || {};
  $$("[data-complete-key]").forEach((button) => {
    const isDone = Boolean(completed[button.dataset.completeKey]);
    button.classList.toggle("is-complete", isDone);
    button.setAttribute("aria-pressed", String(isDone));
    button.textContent = isDone ? "已完成" : "标记完成";
  });
}

function renderRhythmChart(targetSelector = "#rhythmChartWrap", compact = false) {
  const target = $(targetSelector);
  if (!target) return;
  const user = getCurrentUser();
  const history = seedMoodHistory(user);
  const width = compact ? 360 : 680;
  const height = compact ? 210 : 310;
  const left = compact ? 18 : 24;
  const right = compact ? 18 : 24;
  const top = compact ? 20 : 24;
  const chartBottom = compact ? 150 : 230;
  const step = (width - left - right) / (history.length - 1);
  const points = history.map((item, index) => {
    const x = left + index * step;
    const y = chartBottom - ((item.score - 30) / 70) * (chartBottom - top);
    return { ...item, x, y };
  });
  const line = points.map((point, index) => `${index ? "L" : "M"}${point.x.toFixed(1)} ${point.y.toFixed(1)}`).join(" ");
  const area = `${line} L${points.at(-1).x.toFixed(1)} ${chartBottom} L${points[0].x.toFixed(1)} ${chartBottom} Z`;
  const dateLabels = points.map((point, index) => {
    const show = compact ? index % 5 === 0 || index === points.length - 1 : index % 3 === 0 || index === points.length - 1;
    return show ? `<text x="${point.x.toFixed(1)}" y="${height - 15}" text-anchor="middle">${point.label}</text>` : "";
  }).join("");

  target.innerHTML = `
    <svg class="${compact ? "mini-chart rhythm-chart" : "rhythm-chart"}" viewBox="0 0 ${width} ${height}" role="img" aria-label="过去 30 天心情指数曲线">
      <defs>
        <linearGradient id="pinkArea" x1="0" x2="0" y1="0" y2="1">
          <stop stop-color="#ffe3ee" stop-opacity=".9" />
          <stop offset="1" stop-color="#fff8f7" stop-opacity=".15" />
        </linearGradient>
      </defs>
      <path class="chart-fill" d="${area}" />
      <path class="chart-line" d="${line}" />
      <g class="chart-paws">
        ${points.map((point) => `
          <circle class="mood-point" cx="${point.x.toFixed(1)}" cy="${point.y.toFixed(1)}" r="${compact ? 4.5 : 6.5}" tabindex="0">
            <title>${point.date} 心情指数 ${point.score}。${point.summary} ${point.encouragement}</title>
          </circle>
        `).join("")}
      </g>
      <g class="chart-date-axis">${dateLabels}</g>
    </svg>
    <div class="rhythm-tooltip-list">
      ${history.map((item) => `<span title="${item.date} 心情指数 ${item.score}。${item.summary} ${item.encouragement}">${item.label}</span>`).join("")}
    </div>
  `;

  if ($("#rhythmRangePill")) {
    $("#rhythmRangePill").textContent = `${history[0].label} - ${history.at(-1).label}`;
  }
}

function renderRhythmInsights() {
  const target = $("#rhythmInsights");
  const mini = $("#miniRhythmSummary");
  const user = getCurrentUser();
  const history = seedMoodHistory(user);
  const avg = Math.round(history.reduce((sum, item) => sum + item.score, 0) / history.length);
  const lowDays = history.filter((item) => item.score < 62).length;
  const highDays = history.filter((item) => item.score >= 82).length;
  const focus = user.focus || "工作选择";
  const bestAction = completionCount(user) >= 3 ? "贴纸行动建议" : "睡前复盘";
  const reminder = avg >= 78
    ? "这 30 天整体能量偏亮，继续保持节奏，不必把高能量日全部塞满。"
    : lowDays >= 8
      ? "低能量日偏多，优先睡眠、饮食和求助，把目标拆到不会压垮自己的尺寸。"
      : "你正在从波动里找回稳定。保持记录，会比强行振作更有效。";

  const html = `
    <article class="small-card">
      <span class="tiny-icon paw-icon"></span>
      <h3>最常出现</h3>
      <p>${focusKeywords[focus] || focus}。过去 30 天平均心情指数 ${avg}，高能量日 ${highDays} 天，低能量日 ${lowDays} 天，焦点正在从感受变成可整理的线索。</p>
    </article>
    <article class="small-card lavender-card">
      <span class="tiny-icon star-icon"></span>
      <h3>最有效行动</h3>
      <p>${bestAction}。你已标记完成 ${completionCount(user)} 个行动，最能提升稳定感的是：先写清事实，再做一个 10 到 25 分钟的小动作。</p>
    </article>
    <article class="small-card mint-card">
      <span class="tiny-icon moon-icon"></span>
      <h3>本月提醒</h3>
      <p>${reminder} ${user.note ? `也记得你写给自己的话：${escapeHTML(user.note)}` : "今天先照顾身体，再处理复杂决定。"}</p>
    </article>
  `;
  if (target) target.innerHTML = html;
  if (mini) {
    mini.innerHTML = `
      <h2>本月复盘</h2>
      <p><span>最常出现</span><strong>${focus}</strong></p>
      <p><span>最有效行动</span><strong>${bestAction}</strong></p>
      <p><span>平均指数</span><strong>${avg}</strong></p>
      <p><span>本月提醒</span><strong>${lowDays >= 8 ? "先恢复" : "稳稳走"}</strong></p>
    `;
  }
}

function renderAccountState() {
  const user = getCurrentUser();
  const loggedIn = Boolean(currentEmail());
  $("#headerAccountName") && ($("#headerAccountName").textContent = loggedIn ? `${user.nickname} 已登录` : "未登录");
  $("#profileTitle") && ($("#profileTitle").textContent = loggedIn ? `${user.nickname} 的账户` : "当前未登录");
  $("#profileNickname") && ($("#profileNickname").value = user.nickname || "");
  $("#profileMood") && ($("#profileMood").value = user.mood || 78);
  $("#profileFocus") && ($("#profileFocus").value = user.focus || "工作选择");
  $("#profileNote") && ($("#profileNote").value = user.note || "");
  $("#accountSyncNote") && ($("#accountSyncNote").textContent = loggedIn
    ? `${user.nickname} 的资料已同步：今日心情 ${user.mood}，本月重点「${user.focus}」，已完成 ${completionCount(user)} 个行动。`
    : "请先注册或登录。本页面会使用本地存储保存演示账户。");
  $("#miniAccountState") && ($("#miniAccountState").textContent = loggedIn ? "已登录" : "未登录");
  $("#miniAccountTitle") && ($("#miniAccountTitle").textContent = loggedIn ? `${user.nickname} 的 XuanLife` : "请先在网站端注册或登录");
  $("#miniAccountNote") && ($("#miniAccountNote").textContent = loggedIn
    ? `今日心情 ${user.mood}，本月重点「${user.focus}」。${user.note || "今天慢一点也可以。"}`
    : "账户昵称、今日心情、本月重点和提醒会同步到小程序全部菜单。");
  $("#miniAvatarNote") && ($("#miniAvatarNote").textContent = loggedIn
    ? `${user.nickname} 的数字形象已同步，小玄团会在今日、问天和节律里陪你出现。`
    : "网站端保存的昵称和数字形象会显示在这里。");
  $("#miniEnergyPreview") && ($("#miniEnergyPreview").textContent = `今日能量指数 ${user.mood || 78}，${user.focus || "工作选择"}。${user.note || "先照顾自己，再慢慢前进。"}`);
}

function refreshPersonalizedUI() {
  const user = getCurrentUser();
  $("#nicknameInput") && ($("#nicknameInput").value = user.nickname || "");
  $("#sharePreview") && ($("#sharePreview").textContent = `今日能量指数 ${user.mood || 78}，${selectedElement}气偏盛。本月重点：${user.focus || "工作选择"}。${user.note || "缓行之日，先修内，再求外。"}`);
  $("#taskStack") && ($("#taskStack").innerHTML = createTaskCards(user.generatedActions || elementTasks[selectedElement] || elementTasks["木"]));
  renderAccountState();
  renderRhythmChart("#rhythmChartWrap");
  renderRhythmChart("#miniRhythmChartWrap", true);
  renderRhythmInsights();
  syncCompletionButtons();
}

$$(".element-ball").forEach((button) => {
  button.addEventListener("click", () => {
    $$(".element-ball").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    selectedElement = button.dataset.element || "木";
    const note = $("#elementNote");
    if (note) note.textContent = elementNotes[selectedElement] || elementNotes["木"];
    const preview = $("#sharePreview");
    if (preview) preview.textContent = `今日能量指数 78，${selectedElement}气偏盛。宜学习沟通，忌冲动。缓行之日，先修内，再求外。`;
  });
});

$("#taskButton")?.addEventListener("click", () => {
  const taskStack = $("#taskStack");
  if (!taskStack) return;
  const tasks = elementTasks[selectedElement] || elementTasks["木"];
  persistCurrentUser({ generatedActions: tasks });
  taskStack.innerHTML = createTaskCards(tasks);
  renderAccountState();
  showToast("三步行动已生成 ✦");
});

$("#shareSwitch")?.addEventListener("change", (event) => {
  const options = $("#shareOptions");
  if (options) options.hidden = !event.target.checked;
});

$$(".visibility-chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    const row = chip.closest(".visibility-row");
    $$(".visibility-chip", row).forEach((item) => item.classList.remove("active"));
    chip.classList.add("active");
    if (chip.dataset.scope) selectedScope = chip.dataset.scope;
  });
});

$("#publishEnergy")?.addEventListener("click", () => {
  const text = $("#sharePreview")?.textContent || "今日能量平和，先照顾自己，再慢慢前进。";
  publishEnergyCard(text, selectedScope);
  showToast(`已发布到能量广场 · ${selectedScope} ✧`);
});

$$(".feature-card-button").forEach((card) => {
  const activate = () => {
    $$(".feature-card-button").forEach((item) => item.classList.remove("active"));
    card.classList.add("active");
    renderFeatureDetail(card.dataset.feature);
  };
  card.addEventListener("click", activate);
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      activate();
    }
  });
});

$("#askButton")?.addEventListener("click", async () => {
  const input = $("#questionInput");
  const answerCard = $("#answerCard");
  const value = input?.value.trim();
  if (!value || !answerCard) return;
  answerCard.innerHTML = renderThinkingCard();
  const button = $("#askButton");
  if (button) {
    button.disabled = true;
    button.textContent = "小玄团正在思考...";
  }
  const reply = await askXuantuanAgent(value);
  answerCard.innerHTML = renderAgentReply(reply);
  answerCard.style.animation = "none";
  answerCard.offsetHeight;
  answerCard.style.animation = "";
  if (button) {
    button.disabled = false;
    button.textContent = "让小玄团 AI 回答";
  }
  showToast("小玄团已生成温柔建议 ✧");
});

$("#openAskDialog")?.addEventListener("click", openAskDialog);
$("#closeAskDialog")?.addEventListener("click", closeAskDialog);
$("#askDialog")?.addEventListener("click", (event) => {
  if (event.target.id === "askDialog") closeAskDialog();
});

$("#dialogAskButton")?.addEventListener("click", async () => {
  const input = $("#dialogQuestion");
  const value = input?.value.trim();
  if (!value) return;
  addDialogMessage("user-bubble", value);
  addDialogMessage("pet-bubble", "小玄团正在分析你的问题、情绪和适合今天的一小步...");
  input.value = "";
  const reply = await askXuantuanAgent(value);
  const thread = $("#dialogThread");
  const lastPetBubble = thread?.querySelector(".pet-bubble:last-child");
  if (lastPetBubble) lastPetBubble.textContent = reply.chatText;
});

$("#dialogQuestion")?.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    $("#dialogAskButton")?.click();
  }
});

document.addEventListener("click", (event) => {
  const anonymousButton = event.target.closest("#anonymousHelp, #anonymousHelpInline");
  if (anonymousButton) {
    const directText = anonymousButton.dataset.helpText;
    const pool = [
      "今日困惑：面临选择，需要一点方向感。不求答案，只求共鸣。",
      "今天能量有些低，不确定下一步该怎么走。如果你看到了，给我一点温暖就好。",
      "有时候迷茫也是一种力量。在这条路上，希望有人能感受到我的频率。"
    ];
    const text = directText || pool[Math.floor(Math.random() * pool.length)];
    publishEnergyCard(text, "匿名可见", true);
    showToast("匿名求助已发布 ✧");
  }

  const miniActionButton = event.target.closest("[data-mini-action]");
  if (miniActionButton) {
    const actionMap = {
      light: "你点亮了一位同频朋友的能量",
      reply: "已发送一句温柔回应",
      send: "已传递一份稳定能量",
      boost: "鼓励已送达"
    };
    miniActionButton.classList.add("social-action--lit");
    showToast(actionMap[miniActionButton.dataset.miniAction] || "小程序动作已同步");
  }

  const actionButton = event.target.closest(".energy-actions button[data-action]");
  if (actionButton) handleEnergyAction(actionButton, event);

  const completeButton = event.target.closest("[data-complete-key]");
  if (completeButton) {
    const user = getCurrentUser();
    const key = completeButton.dataset.completeKey;
    const completedActions = { ...(user.completedActions || {}), [key]: !Boolean(user.completedActions?.[key]) };
    persistCurrentUser({ completedActions });
    syncCompletionButtons();
    renderRhythmInsights();
    renderAccountState();
    showToast(completedActions[key] ? "已标记完成 ✦" : "已取消完成标记");
  }

  const replyButton = event.target.closest("[data-reply]");
  if (replyButton) {
    const name = replyButton.closest(".sheet-options")?.dataset.sheetName || "朋友";
    showToast(`已回应 ${name} · "${replyButton.dataset.reply}"`);
    burstParticles(window.innerWidth / 2, window.innerHeight - 120, "#e8a5b0", 8);
    closeSheet();
  }

  const customReply = event.target.closest("#sendCustomReply");
  if (customReply) {
    const input = $("#customReply");
    const name = $(".sheet-options")?.dataset.sheetName || "朋友";
    const text = input?.value.trim() || "感受到你的能量";
    showToast(`已回应 ${name} · "${text}"`);
    closeSheet();
  }

  const sendButton = event.target.closest("[data-send]");
  if (sendButton) {
    const name = sendButton.closest(".sheet-options")?.dataset.sheetName || "朋友";
    const element = sendButton.dataset.send;
    const color = sendButton.dataset.color || "#f6d98b";
    burstParticles(window.innerWidth / 2, window.innerHeight / 2, color, 12);
    showToast(`${element}气已传递给 ${name} ➤`);
    closeSheet();
  }
});

$("#closeSheet")?.addEventListener("click", closeSheet);
$("#energySheet")?.addEventListener("click", (event) => {
  if (event.target.id === "energySheet") closeSheet();
});

$$(".avatar-mode").forEach((button) => {
  button.addEventListener("click", () => {
    $$(".avatar-mode").forEach((item) => item.classList.remove("selected"));
    button.classList.add("selected");
    selectedAvatarMode = button.dataset.avatarMode || "default";
    renderAvatarPicker();
  });
});

$("#avatarPicker")?.addEventListener("click", (event) => {
  const button = event.target.closest(".avatar-pick");
  if (!button) return;
  selectedAvatar = `${selectedAvatarMode}:${button.dataset.avatar}`;
  renderAvatarPicker();
});

$("#saveAvatar")?.addEventListener("click", () => {
  const nickname = $("#nicknameInput")?.value.trim() || "朋友";
  localStorage.setItem("dl_nickname", nickname);
  localStorage.setItem("dl_avatar", selectedAvatar);
  persistCurrentUser({ nickname, avatar: selectedAvatar });
  const note = $("#avatarSaveNote");
  if (note) note.textContent = `已保存 ✨ ${nickname} 的形象会陪你继续前进`;
  refreshPersonalizedUI();
  showToast("数字形象已保存 ✨");
});

$("#skipAvatar")?.addEventListener("click", () => {
  showToast("已跳过，之后也可以回来创建 ✧");
});

$("#registerButton")?.addEventListener("click", () => {
  const nickname = $("#authNickname")?.value.trim() || "朋友";
  const email = $("#authEmail")?.value.trim().toLowerCase();
  const password = $("#authPassword")?.value || "";
  if (!email || password.length < 4) {
    showToast("请填写邮箱，并设置至少 4 位密码");
    return;
  }
  const users = loadUsers();
  if (users.some((user) => user.email === email)) {
    showToast("这个邮箱已注册，请直接登录");
    return;
  }
  const user = {
    ...defaultUser(),
    nickname,
    email,
    password,
    mood: Number($("#profileMood")?.value || 78),
    focus: $("#profileFocus")?.value || "工作选择",
    note: $("#profileNote")?.value.trim() || "今天慢一点也可以。",
    generatedActions: elementTasks[selectedElement]
  };
  user.moodHistory = seedMoodHistory(user);
  users.push(user);
  saveUsers(users);
  localStorage.setItem(CURRENT_USER_STORE, email);
  localStorage.setItem("dl_nickname", nickname);
  showToast("注册成功，资料已同步 ✦");
  refreshPersonalizedUI();
});

$("#loginButton")?.addEventListener("click", () => {
  const email = $("#authEmail")?.value.trim().toLowerCase();
  const password = $("#authPassword")?.value || "";
  const user = loadUsers().find((item) => item.email === email && item.password === password);
  if (!user) {
    showToast("邮箱或密码不正确");
    return;
  }
  localStorage.setItem(CURRENT_USER_STORE, email);
  localStorage.setItem("dl_nickname", user.nickname || "朋友");
  localStorage.setItem("dl_avatar", user.avatar || "default");
  showToast(`欢迎回来，${user.nickname || "朋友"} ✦`);
  refreshPersonalizedUI();
});

$("#saveProfileButton")?.addEventListener("click", () => {
  if (!currentEmail()) {
    showToast("请先注册或登录账户");
    return;
  }
  const nickname = $("#profileNickname")?.value.trim() || "朋友";
  const mood = Number($("#profileMood")?.value || 78);
  const focus = $("#profileFocus")?.value || "工作选择";
  const note = $("#profileNote")?.value.trim() || "今天慢一点也可以。";
  const user = persistCurrentUser({ nickname, mood, focus, note });
  localStorage.setItem("dl_nickname", nickname);
  seedMoodHistory({ ...user, nickname, mood, focus, note });
  showToast("个人资料已同步到全部功能模块 ✦");
  refreshPersonalizedUI();
});

$("#logoutButton")?.addEventListener("click", () => {
  localStorage.removeItem(CURRENT_USER_STORE);
  showToast("已退出登录");
  refreshPersonalizedUI();
});

updateCurrentDateTime();
setInterval(updateCurrentDateTime, 1000);
renderAvatarPicker();
renderFeatureDetail($(".feature-card-button.active")?.dataset.feature || "style");
refreshPersonalizedUI();

$$(".tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    const view = tab.dataset.view;
    $$(".tab").forEach((item) => item.classList.remove("active"));
    $$(".mini-view").forEach((item) => item.classList.remove("active"));
    tab.classList.add("active");
    $(`#view-${view}`)?.classList.add("active");
  });
});

const fortuneCard = $("#fortuneCard");
const flipFortune = $("#flipFortune");
let fortuneIndex = 0;

if (fortuneCard && flipFortune) {
  flipFortune.addEventListener("click", () => {
    fortuneIndex = (fortuneIndex + 1) % fortunes.length;
    fortuneCard.classList.remove("is-flipping");
    fortuneCard.offsetHeight;
    fortuneCard.classList.add("is-flipping");
    const text = fortuneCard.querySelector("p");
    if (text) text.textContent = fortunes[fortuneIndex];
  });
}

const sendQuestion = $("#sendQuestion");
const appQuestion = $("#appQuestion");
const appChat = $("#appChat");

if (sendQuestion && appQuestion && appChat) {
  const sendMiniQuestion = async () => {
    const value = appQuestion.value.trim();
    if (!value) return;

    const userBubble = document.createElement("p");
    userBubble.className = "user-bubble";
    userBubble.textContent = value;

    const petBubble = document.createElement("p");
    petBubble.className = "pet-bubble";
    petBubble.textContent = "小玄团 AI 正在分析这个问题...";

    appChat.append(userBubble, petBubble);
    appQuestion.value = "";
    appChat.scrollTop = appChat.scrollHeight;
    const reply = await askXuantuanAgent(value);
    petBubble.textContent = `${reply.title}。${reply.chatText}`;
    appChat.scrollTop = appChat.scrollHeight;
  };
  sendQuestion.addEventListener("click", sendMiniQuestion);
  appQuestion.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      sendMiniQuestion();
    }
  });
}
