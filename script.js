const typingElement = document.getElementById('typingText');
const fullText = 'AI Customer Support For Modern Businesses';
let charIndex = 0;
let showCursor = true;

const animateTyping = () => {
  if (charIndex <= fullText.length) {
    typingElement.textContent = fullText.slice(0, charIndex);
    charIndex += 1;
    setTimeout(animateTyping, 70);
  } else {
    setTimeout(() => {
      charIndex = 0;
      animateTyping();
    }, 4000);
  }
};

const initTheme = () => {
  const stored = localStorage.getItem('theme');
  if (stored === 'light') document.body.classList.add('light');
};

const updateModeLabel = () => {
  const button = document.getElementById('modeToggle');
  button.textContent = document.body.classList.contains('light') ? '☀️' : '🌙';
};

const toggleTheme = () => {
  document.body.classList.toggle('light');
  localStorage.setItem('theme', document.body.classList.contains('light') ? 'light' : 'dark');
  updateModeLabel();
};

const showToast = (message) => {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toast.hideTimeout);
  toast.hideTimeout = setTimeout(() => toast.classList.remove('show'), 3200);
};

const updateScrollProgress = () => {
  const progress = document.getElementById('progressBar');
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const percent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  progress.style.width = `${percent}%`;
  const topbar = document.getElementById('topbar');
  if (scrollTop > 40) topbar.classList.add('scrolled');
  else topbar.classList.remove('scrolled');
};

const chatHistoryEl = document.getElementById('chatHistory');
const chatInput = document.getElementById('chatInput');
const sendBtn = document.getElementById('sendBtn');
const voiceBtn = document.getElementById('voiceBtn');
const voiceStatus = document.getElementById('voiceStatus');
const chatSearch = document.getElementById('chatSearch');
const downloadBtn = document.getElementById('downloadBtn');
const ratingPanel = document.getElementById('ratingPanel');
const speedValue = document.getElementById('speedValue');
const fileDrop = document.getElementById('fileDrop');
const fileUpload = document.getElementById('fileUpload');
const autoReplyToggle = document.getElementById('autoReplyToggle');
const smartSuggestToggle = document.getElementById('smartSuggestToggle');
const openLoginBtn = document.getElementById('openLoginBtn');
const loginModal = document.getElementById('loginModal');
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');
const registerPassword = document.getElementById('registerPassword');
const passwordStrength = document.getElementById('passwordStrength');
const closeButtons = document.querySelectorAll('[data-close]');
const errorPage = document.getElementById('errorPage');
const closeErrorBtn = document.getElementById('closeErrorBtn');
const sessionPopup = document.getElementById('sessionPopup');
const extendSessionBtn = document.getElementById('extendSessionBtn');
const notificationPanel = document.getElementById('notificationPanel');
const faqButtons = document.querySelectorAll('.faq-item button');
const brainCanvas = document.getElementById('brainCanvas');

const responses = {
  'how can i contact support?': 'You can contact support via email at hello@technova.ai, phone, or through our live chat anytime.',
  'what are your business plans?': 'We offer Starter, Business, and Enterprise plans designed to scale with your customer service strategy.',
  'how secure is the platform?': 'The platform is built with enterprise-grade security, end-to-end encryption, and secure cloud storage for every conversation.',
  'default': 'Nova is reviewing your request. I can help with pricing, setup, and support workflows.'
};

const formatMessage = (message, sender) => {
  const div = document.createElement('div');
  div.className = `message ${sender}`;
  div.textContent = message;
  return div;
};

const saveChatHistory = () => {
  const messages = Array.from(chatHistoryEl.querySelectorAll('.message')).map((node) => ({
    text: node.textContent,
    sender: node.classList.contains('user') ? 'user' : 'bot'
  }));
  localStorage.setItem('technovaChat', JSON.stringify(messages));
};

const loadChatHistory = () => {
  const stored = JSON.parse(localStorage.getItem('technovaChat') || '[]');
  if (stored.length) {
    stored.forEach((item) => chatHistoryEl.appendChild(formatMessage(item.text, item.sender)));
    chatHistoryEl.scrollTop = chatHistoryEl.scrollHeight;
  } else {
    chatHistoryEl.appendChild(formatMessage('Hello, I am Nova. Ask me anything about TechNova support.', 'bot'));
  }
};

let chatMessageCount = 0;

const generateTicketId = () => `TN-${Math.floor(100000 + Math.random() * 900000)}`;

const detectSentiment = (text) => {
  const lower = text.toLowerCase();
  if (/angry|upset|frustrat|problem|issue|complaint|bad/.test(lower)) return 'Concerned';
  if (/thank|great|love|good|awesome|happy|excellent/.test(lower)) return 'Positive';
  if (/how|what|why|help|confused|unclear|lost/.test(lower)) return 'Curious';
  return 'Neutral';
};

const appendMessage = (message, sender, meta = '') => {
  const div = document.createElement('div');
  div.className = `message ${sender}`;
  const text = document.createElement('p');
  text.textContent = message;
  div.appendChild(text);
  if (meta) {
    const metaLine = document.createElement('span');
    metaLine.className = 'message-meta';
    metaLine.textContent = meta;
    div.appendChild(metaLine);
  }
  chatHistoryEl.appendChild(div);
  chatHistoryEl.scrollTop = chatHistoryEl.scrollHeight;
  return div;
};

const filterChatHistory = () => {
  if (!chatSearch) return;
  const query = chatSearch.value.toLowerCase();
  chatHistoryEl.querySelectorAll('.message').forEach((message) => {
    message.style.display = message.textContent.toLowerCase().includes(query) ? 'grid' : 'none';
  });
};

const downloadChatReport = () => {
  const lines = Array.from(chatHistoryEl.querySelectorAll('.message')).map((node) => {
    const role = node.classList.contains('user') ? 'User' : 'Nova';
    return `${role}: ${node.textContent}`;
  });
  const blob = new Blob([`TechNova Support Transcript\n\n${lines.join('\n')}`], { type: 'application/pdf' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `technova-chat-report-${Date.now()}.pdf`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  showToast('Chat report downloaded.');
};

const showNotification = (message) => {
  if (!notificationPanel) return;
  const item = document.createElement('div');
  item.className = 'notification-item';
  item.textContent = message;
  notificationPanel.appendChild(item);
  setTimeout(() => item.remove(), 4200);
};

const updateLiveFeed = () => {
  const feedList = document.querySelector('.recent-activity ul');
  if (!feedList) return;
  const updates = [
    'Nova routed a new customer request to the security team.',
    'AI resolved a user question in under 2 seconds.',
    'A new support ticket was auto-generated from chat.',
    'Customer satisfaction metrics updated in real-time.',
    'Live agent availability changed to online.'
  ];
  const entry = document.createElement('li');
  const update = updates[Math.floor(Math.random() * updates.length)];
  entry.innerHTML = `<strong>${['System','AI','Nova','Support'][Math.floor(Math.random()*4)]}</strong> ${update}`;
  feedList.prepend(entry);
  if (feedList.children.length > 5) feedList.removeChild(feedList.lastElementChild);
};

const updateSpeedMeter = () => {
  if (!speedValue) return;
  const speed = Math.floor(110 + Math.random() * 100);
  speedValue.textContent = `${speed} ms`;
};

const openModal = () => {
  if (!loginModal) return;
  loginModal.classList.remove('hidden');
};

const closeModal = () => {
  if (!loginModal) return;
  loginModal.classList.add('hidden');
};

const openErrorPage = () => {
  if (!errorPage) return;
  errorPage.classList.remove('hidden');
};

const closeErrorPage = () => {
  if (!errorPage) return;
  errorPage.classList.add('hidden');
};

const handleModalTabs = () => {
  const tabs = loginModal.querySelectorAll('.modal-tabs button');
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((item) => item.classList.remove('active'));
      tab.classList.add('active');
      const target = tab.dataset.tab;
      loginForm.classList.toggle('active', target === 'login');
      registerForm.classList.toggle('active', target === 'register');
    });
  });
};

const handleRegisterPassword = () => {
  if (!registerPassword || !passwordStrength) return;
  registerPassword.addEventListener('input', () => {
    const value = registerPassword.value;
    let strength = 'weak';
    if (value.length > 12 && /[A-Z]/.test(value) && /[0-9]/.test(value)) strength = 'strong';
    else if (value.length > 8) strength = 'medium';
    passwordStrength.textContent = `Strength: ${strength}`;
  });
};

const initFileDrop = () => {
  if (!fileDrop || !fileUpload) return;
  fileDrop.addEventListener('click', () => fileUpload.click());
  fileDrop.addEventListener('dragover', (event) => {
    event.preventDefault();
    fileDrop.classList.add('dragover');
  });
  fileDrop.addEventListener('dragleave', () => fileDrop.classList.remove('dragover'));
  fileDrop.addEventListener('drop', (event) => {
    event.preventDefault();
    fileDrop.classList.remove('dragover');
    if (event.dataTransfer.files.length) {
      showToast(`${event.dataTransfer.files.length} file(s) attached to your chat.`);
    }
  });
  fileUpload.addEventListener('change', () => {
    if (fileUpload.files.length) showToast(`${fileUpload.files.length} file(s) ready for support.`);
  });
};

const initBrainCanvas = () => {
  if (!brainCanvas) return;
  const ctx = brainCanvas.getContext('2d');
  const resizeCanvas = () => {
    const ratio = window.devicePixelRatio || 1;
    brainCanvas.width = brainCanvas.clientWidth * ratio;
    brainCanvas.height = brainCanvas.clientHeight * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  };
  const draw = () => {
    const width = brainCanvas.clientWidth;
    const height = brainCanvas.clientHeight;
    ctx.clearRect(0, 0, width, height);
    const gradient = ctx.createRadialGradient(width * 0.5, height * 0.5, 30, width * 0.5, height * 0.5, width * 0.8);
    gradient.addColorStop(0, 'rgba(77, 156, 255, 0.35)');
    gradient.addColorStop(1, 'transparent');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);
    for (let i = 0; i < 18; i += 1) {
      const x = width * Math.random();
      const y = height * Math.random();
      const size = 4 + Math.random() * 12;
      ctx.beginPath();
      ctx.fillStyle = `rgba(255, 255, 255, ${0.2 + Math.random() * 0.4})`;
      ctx.arc(x, y, size, 0, Math.PI * 2);
      ctx.fill();
    }
  };
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);
  setInterval(draw, 1300);
};

const initFaqAccordion = () => {
  faqButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const item = button.closest('.faq-item');
      item.classList.toggle('open');
    });
  });
};

const startSessionTimer = () => {
  let timeout = null;
  const reset = () => {
    clearTimeout(timeout);
    timeout = setTimeout(() => sessionPopup.classList.remove('hidden'), 180000);
  };
  ['mousemove', 'keydown', 'click'].forEach((event) => document.addEventListener(event, reset));
  reset();
};

const askQuestion = (text) => {
  if (!text.trim()) return;
  const question = text.trim();
  appendMessage(question, 'user');
  chatInput.value = '';
  saveChatHistory();
  const placeholder = appendMessage('Nova is analyzing your request...', 'bot');
  placeholder.classList.add('typing');
  setTimeout(() => {
    placeholder.remove();
    const key = question.toLowerCase();
    const answer = responses[key] || responses['default'];
    const confidence = Math.floor(78 + Math.random() * 18);
    const sentiment = detectSentiment(question);
    appendMessage(answer, 'bot', `Ticket ${generateTicketId()} · Confidence ${confidence}% · Sentiment ${sentiment}`);
    saveChatHistory();
    chatMessageCount += 1;
    if (chatMessageCount === 4 && ratingPanel) ratingPanel.classList.remove('hidden');
    if (smartSuggestToggle?.checked) showNotification('Nova suggests a helpful next step.');
  }, 1400);
};

const speakWithVoice = () => {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    showToast('Voice recognition is not supported in this browser.');
    return;
  }
  const recognition = new SpeechRecognition();
  recognition.lang = 'en-US';
  recognition.interimResults = false;
  recognition.onstart = () => {
    voiceStatus.textContent = 'Listening...';
  };
  recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript;
    voiceStatus.textContent = 'Processing voice input';
    askQuestion(transcript);
  };
  recognition.onend = () => {
    voiceStatus.textContent = 'Tap to speak';
  };
  recognition.onerror = () => {
    voiceStatus.textContent = 'Voice input failed';
  };
  recognition.start();
};

const updateCounters = () => {
  const numbers = [
    { el: document.getElementById('counterUsers'), value: 28400 },
    { el: document.getElementById('counterChats'), value: 1200 },
    { el: document.getElementById('counterTickets'), value: 3800 },
    { el: document.getElementById('counterRevenue'), value: 92000 }
  ];
  numbers.forEach((item) => {
    const target = item.value;
    let current = 0;
    const increment = Math.ceil(target / 120);
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      item.el.textContent = item.el.id === 'counterRevenue' ? `$${(current / 1000).toFixed(0)}K` : item.el.id === 'counterChats' ? `${current}` : item.el.id === 'counterUsers' ? `${(current / 1000).toFixed(1)}K` : `${current}`;
    }, 20);
  });
};

const setDashboardClock = () => {
  const clock = document.getElementById('dashboardClock');
  const now = new Date();
  const hours = now.getHours().toString().padStart(2, '0');
  const minutes = now.getMinutes().toString().padStart(2, '0');
  clock.textContent = `${hours}:${minutes}`;
};

const validateContactForm = (event) => {
  event.preventDefault();
  const email = document.getElementById('email');
  const message = document.getElementById('message');
  if (!email.value || !message.value) {
    showToast('Please complete the required fields.');
    return;
  }
  showToast('Message sent successfully. A TechNova expert will reach out soon.');
  event.target.reset();
};

const initCustomCursor = () => {
  const cursor = document.getElementById('customCursor');
  document.addEventListener('mousemove', (event) => {
    cursor.style.left = `${event.clientX}px`;
    cursor.style.top = `${event.clientY}px`;
  });
  document.addEventListener('mousedown', () => {
    cursor.style.transform = 'translate(-50%, -50%) scale(1.6)';
  });
  document.addEventListener('mouseup', () => {
    cursor.style.transform = 'translate(-50%, -50%) scale(1)';
  });
};

const initTestimonials = () => {
  const cards = document.querySelectorAll('.testimonial-card');
  let current = 0;
  setInterval(() => {
    cards[current].classList.remove('active');
    current = (current + 1) % cards.length;
    cards[current].classList.add('active');
  }, 5200);
};

const initChatSuggestions = () => {
  document.querySelectorAll('.quick-questions button').forEach((button) => {
    button.addEventListener('click', () => askQuestion(button.dataset.question));
  });
};

const init = () => {
  initTheme();
  updateModeLabel();
  animateTyping();
  window.addEventListener('scroll', updateScrollProgress);
  document.getElementById('modeToggle').addEventListener('click', toggleTheme);
  sendBtn.addEventListener('click', () => askQuestion(chatInput.value));
  chatInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') askQuestion(chatInput.value);
  });
  voiceBtn.addEventListener('click', speakWithVoice);
  chatSearch?.addEventListener('input', filterChatHistory);
  downloadBtn?.addEventListener('click', downloadChatReport);
  openLoginBtn?.addEventListener('click', openModal);
  closeButtons.forEach((button) => button.addEventListener('click', closeModal));
  closeErrorBtn?.addEventListener('click', closeErrorPage);
  extendSessionBtn?.addEventListener('click', () => {
    sessionPopup.classList.add('hidden');
    startSessionTimer();
  });
  loginForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    showToast('Welcome back! Redirecting to your dashboard.');
    closeModal();
  });
  registerForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    showToast('Account created successfully. Please check your email for confirmation.');
    closeModal();
  });
  document.getElementById('contactForm').addEventListener('submit', validateContactForm);
  document.getElementById('subscribeBtn').addEventListener('click', (event) => {
    event.preventDefault();
    const emailField = document.getElementById('newsletterEmail');
    if (!emailField.value) { showToast('Enter a valid email to subscribe.'); return; }
    showToast('Subscribed to updates. Welcome to TechNova newsletter.');
    emailField.value = '';
  });
  initCustomCursor();
  loadChatHistory();
  filterChatHistory();
  updateCounters();
  setDashboardClock();
  setInterval(setDashboardClock, 60000);
  initTestimonials();
  initChatSuggestions();
  initFaqAccordion();
  initFileDrop();
  initBrainCanvas();
  handleModalTabs();
  handleRegisterPassword();
  startSessionTimer();
  setInterval(updateLiveFeed, 9000);
  setInterval(updateSpeedMeter, 5200);
  setInterval(() => showNotification('AI system refreshed with new insights.'), 12000);
  document.addEventListener('keydown', (event) => {
    if (!event.altKey) return;
    switch (event.key.toLowerCase()) {
      case '1': document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' }); break;
      case '2': document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' }); break;
      case '3': document.getElementById('dashboard')?.scrollIntoView({ behavior: 'smooth' }); break;
      case '4': document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' }); break;
      case '5': document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); break;
      case 'm': toggleTheme(); break;
      case '0': openErrorPage(); break;
      default: break;
    }
  });
  setTimeout(() => document.getElementById('loadScreen').style.display = 'none', 1400);
};

document.addEventListener('DOMContentLoaded', init);
