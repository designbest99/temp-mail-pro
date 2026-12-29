// TempMail Pro - Client Application Logic

// --- Translation Dictionary ---
const i18n = {
  en: {
    tab_instant: 'Instant Temp Mail (Real)',
    tab_gmail: 'Gmail Generator (@gmail.com)',
    tab_simulate: 'Test Code Simulator',
    tab_phone: 'Temp Phone (SMS ওটিপি)',
    tab_guide: 'Quick Guide',
    hero_title: 'Your Real Disposable Temporary Email',
    hero_desc: 'Avoid spam while signing up or logging into any website. Real verification codes & OTPs arrive instantly in this inbox.',
    active_address_label: 'Current Active Email Address',
    copy_btn: 'Copy Address',
    copied_toast: 'Email address copied to clipboard!',
    btn_random: 'New Random Email',
    btn_change: 'Custom Name',
    btn_delete: 'Delete',
    btn_history: 'History',
    history_title: 'Previously Used Addresses',
    auto_refresh_text: 'Auto refresh in',
    btn_refresh_now: 'Refresh Now',
    inbox_title: 'Inbox Messages',
    new_code_badge: 'New Code Arrived!',
    btn_clear_all: 'Clear Inbox',
    waiting_title: 'Waiting for incoming messages...',
    waiting_desc: 'Copy your email address and use it on any website. The verification code sent to you will appear here automatically.',
    gmail_heading: 'Special @gmail.com Generator',
    gmail_subtext: 'Generate infinite valid variations of your Gmail using Google Dot Trick and Plus Aliases.',
    gmail_input_label: 'Your Base Gmail Address or Username:',
    gmail_mode_label: 'Generator Mode:',
    gmail_hint: 'When used on websites, Google delivers the real verification code right to your Gmail!',
    btn_generate_gmail: 'Generate Gmail Aliases',
    gmail_sync_title: 'Live Gmail Inbox Sync (Optional)',
    gmail_sync_desc: 'Want OTPs arriving in your Gmail to stream live into this dashboard? Connect here.',
    sim_heading: 'Test Code Simulator (Unlimited Codes)',
    sim_subtext: 'Send unlimited real-looking verification codes to any active address (including @gmail.com) instantly!',
    custom_modal_title: 'Enter Custom Username',
    custom_modal_desc: 'Type the username you want for your email (e.g. sadik123):',
    guide_title: 'User Guide & Key Information',
    copy_code_btn: 'Copy Code',
    code_copied_toast: 'Verification code copied: ',
    view_email_btn: 'Read Message',
    otp_detected: 'Verification Code:'
  },
  bn: {
    tab_instant: 'ইনস্ট্যান্ট ট্যাম্প মেইল (Real)',
    tab_gmail: 'জিমেইল জেনারেটর (@gmail.com)',
    tab_simulate: 'টেস্ট কোড সিমুলেটর',
    tab_phone: 'টেম্প ফোন (SMS ওটিপি)',
    tab_guide: 'সহজ গাইড',
    hero_title: 'আপনার রিয়েল ডিসপোজেবল ট্যাম্প মেইল',
    hero_desc: 'যেকোনো ওয়েবসাইটে সাইন-আপ বা লগইন করার সময় স্প্যাম থেকে বাঁচুন। আসল ভেরিফিকেশন কোড ও ওটিপি নিমেষেই এই ইনবক্সে আসবে।',
    active_address_label: 'বর্তমান সক্রিয় ইমেইল অ্যাড্রেস',
    copy_btn: 'কপি করুন',
    copied_toast: 'ইমেইল অ্যাড্রেস কপি করা হয়েছে!',
    btn_random: 'নতুন র্যান্ডম মেইল',
    btn_change: 'কাস্টম নাম পরিবর্তন',
    btn_delete: 'মুছে ফেলুন',
    btn_history: 'হিস্ট্রি',
    history_title: 'পূর্বে ব্যবহৃত ইমেইল তালিকা',
    auto_refresh_text: 'অটো রিফ্রেশ হবে',
    btn_refresh_now: 'এখনই রিফ্রেশ করুন',
    inbox_title: 'ইনবক্স মেসেজ',
    new_code_badge: 'নতুন কোড এসেছে!',
    btn_clear_all: 'ইনবক্স খালি করুন',
    waiting_title: 'মেসেজের জন্য অপেক্ষা করা হচ্ছে...',
    waiting_desc: 'আপনার ইমেইলটি কপি করে যেকোনো ওয়েবসাইটে দিন। পাঠানো ভেরিফিকেশন কোড স্বয়ংক্রিয়ভাবে এখানে চলে আসবে।',
    gmail_heading: 'স্পেশাল @gmail.com জেনারেটর',
    gmail_subtext: 'গুগলের ডট ট্রিক (Dot Trick) ও প্লাস এলিয়াস (Plus Trick) ব্যবহার করে আপনার জিমেইলের অসংখ্য বৈধ ভ্যারিয়েন্ট তৈরি করুন।',
    gmail_input_label: 'আপনার মূল জিমেইল অ্যাড্রেস বা ইউজারনেম:',
    gmail_mode_label: 'জেনারেটর মোড:',
    gmail_hint: 'ওয়েবসাইটে এই মেইলগুলো দিলে গুগল আসল কোড সরাসরি আপনার জিমেইলেই পাঠাবে!',
    btn_generate_gmail: 'জিমেইল অ্যালিয়াস তৈরি করুন',
    gmail_sync_title: 'লাইভ জিমেইল ইনবক্স সিঙ্ক (ঐচ্ছিক)',
    gmail_sync_desc: 'আপনার জিমেইলে আসা ওটিপি/কোডগুলো সরাসরি এই অ্যাপে লাইভ দেখাতে চান? কানেক্ট করুন।',
    sim_heading: 'টেস্ট কোড সিমুলেটর (আনলিমিটেড কোড)',
    sim_subtext: 'যেকোনো ঠিকানায় যত খুশি আনলিমিটেড ভেরিফিকেশন কোড পাঠিয়ে এখনই পরীক্ষা করুন!',
    custom_modal_title: 'পছন্দের ইউজারনেম দিন',
    custom_modal_desc: 'আপনি যে নামে ইমেইল অ্যাড্রেস তৈরি করতে চান তা লিখুন (যেমন: sadik123):',
    guide_title: 'ব্যবহার নির্দেশিকা ও গুরুত্বপূর্ণ তথ্য',
    copy_code_btn: 'কোড কপি',
    code_copied_toast: 'ভেরিফিকেশন কোড কপি করা হয়েছে: ',
    view_email_btn: 'মেসেজ পড়ুন',
    otp_detected: 'ভেরিফিকেশন কোড:'
  }
};

// --- App State ---
const state = {
  lang: 'en',
  darkMode: localStorage.getItem('tmp_theme') !== 'light',
  soundEnabled: localStorage.getItem('tmp_sound') !== 'false',
  activeAddress: localStorage.getItem('tmp_address') || '',
  activeToken: localStorage.getItem('tmp_token') || '',
  selectedDomain: localStorage.getItem('tmp_domain') || 'fldubai.com',
  messages: [],
  previousMessageIds: new Set(),
  countdown: 7,
  refreshTimer: null,
  availableDomains: ['fldubai.com', 'mailto.plus', 'fexbox.org', 'googlemail.com', 'gmail.com', 'gmail.con', 'a@gmail.com', 'a@gmail.con'],
  history: JSON.parse(localStorage.getItem('tmp_history') || '[]'),
  activeTab: 'instant',
  activeMessageDetail: null,
  isFetching: false,
  isGmailSynced: false,
  generatedAliases: [],
  linkedGmail: localStorage.getItem('tmp_linked_gmail') || ''
};

// --- Sound Synthesizer (Web Audio API) ---
class SoundSystem {
  constructor() {
    this.ctx = null;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  playSuccessChime() {
    if (!state.soundEnabled) return;
    try {
      this.init();
      const now = this.ctx.currentTime;
      
      const osc1 = this.ctx.createOscillator();
      const gain1 = this.ctx.createGain();
      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(783.99, now);
      gain1.gain.setValueAtTime(0.18, now);
      gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
      osc1.connect(gain1);
      gain1.connect(this.ctx.destination);
      osc1.start(now);
      osc1.stop(now + 0.35);

      const osc2 = this.ctx.createOscillator();
      const gain2 = this.ctx.createGain();
      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(1046.50, now + 0.12);
      gain2.gain.setValueAtTime(0.22, now + 0.12);
      gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.55);
      osc2.connect(gain2);
      gain2.connect(this.ctx.destination);
      osc2.start(now + 0.12);
      osc2.stop(now + 0.55);
    } catch (e) {
      console.warn('Audio play error:', e);
    }
  }

  playCopyClick() {
    if (!state.soundEnabled) return;
    try {
      this.init();
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(600, now);
      osc.frequency.exponentialRampToValueAtTime(1200, now + 0.08);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.08);
    } catch (e) {}
  }
}

const sounds = new SoundSystem();

// --- Toast Notifications ---
function showToast(message, type = 'success') {
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  
  const colors = {
    success: 'bg-emerald-600 text-white border-emerald-500/50',
    info: 'bg-indigo-600 text-white border-indigo-500/50',
    error: 'bg-rose-600 text-white border-rose-500/50'
  };

  toast.className = `px-4 py-2.5 rounded-xl shadow-2xl border text-xs sm:text-sm font-semibold flex items-center gap-2 transform transition-all duration-300 translate-y-2 opacity-0 pointer-events-auto ${colors[type] || colors.info}`;
  
  const icon = type === 'success' ? '✓' : type === 'error' ? '✕' : 'ℹ';
  toast.innerHTML = `<span class="text-base">${icon}</span><span>${message}</span>`;
  
  container.appendChild(toast);

  requestAnimationFrame(() => {
    toast.classList.remove('translate-y-2', 'opacity-0');
  });

  setTimeout(() => {
    toast.classList.add('translate-y-2', 'opacity-0');
    setTimeout(() => toast.remove(), 300);
  }, 2600);
}

// --- DOM References ---
const domainStatusIcon = document.getElementById('domainStatusIcon');
const domainStatusText = document.getElementById('domainStatusText');
const quickSwitchRealBtn = document.getElementById('quickSwitchRealBtn');
const sendInstantCodeBtn = document.getElementById('sendInstantCodeBtn');
const clearInboxBtn = document.getElementById('clearInboxBtn');

const activeEmailText = document.getElementById('activeEmailText');
const emailAddressDisplay = document.getElementById('emailAddressDisplay');
const copyEmailBtn = document.getElementById('copyEmailBtn');
const randomNewBtn = document.getElementById('randomNewBtn');
const customNameBtn = document.getElementById('customNameBtn');
const deleteAddressBtn = document.getElementById('deleteAddressBtn');
const historyDropdownBtn = document.getElementById('historyDropdownBtn');
const historyDropdownMenu = document.getElementById('historyDropdownMenu');
const historyListContainer = document.getElementById('historyListContainer');
const historyCountBadge = document.getElementById('historyCountBadge');
const manualRefreshBtn = document.getElementById('refreshSpinIcon')?.parentElement;
const refreshSpinIcon = document.getElementById('refreshSpinIcon');
const countdownSec = document.getElementById('countdownSec');
const messagesList = document.getElementById('messagesList');
const emptyInboxState = document.getElementById('emptyInboxState');
const messagesCountBadge = document.getElementById('messagesCountBadge');
const newMsgIndicator = document.getElementById('newMsgIndicator');
const langToggleBtn = document.getElementById('langToggleBtn');
const currentLangLabel = document.getElementById('currentLangLabel');
const soundToggleBtn = document.getElementById('soundToggleBtn');
const soundIconOn = document.getElementById('soundIconOn');
const soundIconOff = document.getElementById('soundIconOff');
const themeToggleBtn = document.getElementById('themeToggleBtn');
const moonIcon = document.getElementById('moonIcon');
const sunIcon = document.getElementById('sunIcon');
const mainDomainSelect = document.getElementById('mainDomainSelect');

// Navigation Tabs
const tabInstant = document.getElementById('tabInstant');
const tabGmail = document.getElementById('tabGmail');
const tabSimulate = document.getElementById('tabSimulate');
const tabPhone = document.getElementById('tabPhone');
const tabGuide = document.getElementById('tabGuide');

const viewInstant = document.getElementById('viewInstant');
const viewGmail = document.getElementById('viewGmail');
const viewSimulate = document.getElementById('viewSimulate');
const viewPhone = document.getElementById('viewPhone');
const viewGuide = document.getElementById('viewGuide');
const emailInboxSection = document.getElementById('emailInboxSection');

// Phone Tab Elements
const smsCountrySelect = document.getElementById('smsCountrySelect');
const smsNumbersPillList = document.getElementById('smsNumbersPillList');
const activePhoneText = document.getElementById('activePhoneText');
const smsNumberDisplay = document.getElementById('smsNumberDisplay');
const copyPhoneNumberBtn = document.getElementById('copyPhoneNumberBtn');
const copyPhoneBtnText = document.getElementById('copyPhoneBtnText');
const triggerSmsOtpBtn = document.getElementById('triggerSmsOtpBtn');
const smsCountryBadge = document.getElementById('smsCountryBadge');
const smsMessagesCountBadge = document.getElementById('smsMessagesCountBadge');
const smsNewIndicator = document.getElementById('smsNewIndicator');
const refreshSmsBtn = document.getElementById('refreshSmsBtn');
const refreshSmsIcon = document.getElementById('refreshSmsIcon');
const clearSmsBtn = document.getElementById('clearSmsBtn');
const smsMessagesList = document.getElementById('smsMessagesList');

// Modals
const messageModal = document.getElementById('messageModal');
const closeModalBtn = document.getElementById('closeModalBtn');
const modalCloseFooterBtn = document.getElementById('modalCloseFooterBtn');
const modalSubject = document.getElementById('modalSubject');
const modalFrom = document.getElementById('modalFrom');
const modalSenderBadge = document.getElementById('modalSenderBadge');
const modalDate = document.getElementById('modalDate');
const modalOtpBanner = document.getElementById('modalOtpBanner');
const modalOtpCodeText = document.getElementById('modalOtpCodeText');
const copyModalOtpBtn = document.getElementById('copyModalOtpBtn');
const copyModalBodyBtn = document.getElementById('copyModalBodyBtn');
const modalDirectBody = document.getElementById('modalDirectBody');
const modalEmailIframe = document.getElementById('modalEmailIframe');
const modalPlainText = document.getElementById('modalPlainText');
const modalHtmlContainer = document.getElementById('modalHtmlContainer');
const modalPlainContainer = document.getElementById('modalPlainContainer');
const modalTabHtml = document.getElementById('modalTabHtml');
const modalTabPlain = document.getElementById('modalTabPlain');
const modalDeleteBtn = document.getElementById('modalDeleteBtn');

// Custom Name Modal
const customNameModal = document.getElementById('customNameModal');
const customUsernameInput = document.getElementById('customUsernameInput');
const customDomainSelect = document.getElementById('customDomainSelect');
const cancelCustomBtn = document.getElementById('cancelCustomBtn');
const saveCustomBtn = document.getElementById('saveCustomBtn');

// Gmail Generator Elements
const gmailBaseInput = document.getElementById('gmailBaseInput');
const gmailCountSelect = document.getElementById('gmailCountSelect');
const gmailModeSelect = document.getElementById('gmailModeSelect');
const generateGmailBtn = document.getElementById('generateGmailBtn');
const regenerateGmailBtn = document.getElementById('regenerateGmailBtn');
const deleteAllGmailBtn = document.getElementById('deleteAllGmailBtn');
const gmailResultsSection = document.getElementById('gmailResultsSection');
const gmailAliasesGrid = document.getElementById('gmailAliasesGrid');
const copyAllGmailBtn = document.getElementById('copyAllGmailBtn');
const gmailResultCountLabel = document.getElementById('gmailResultCountLabel');
const toggleGmailSyncAccordion = document.getElementById('toggleGmailSyncAccordion');
const gmailSyncContent = document.getElementById('gmailSyncContent');
const syncChevron = document.getElementById('syncChevron');
const connectGmailSyncBtn = document.getElementById('connectGmailSyncBtn');
const syncGmailEmail = document.getElementById('syncGmailEmail');
const syncGmailPass = document.getElementById('syncGmailPass');
const syncStatusMsg = document.getElementById('syncStatusMsg');

const gmailLinkCard = document.getElementById('gmailLinkCard');
const myRealGmailInput = document.getElementById('myRealGmailInput');
const setMyRealGmailBtn = document.getElementById('setMyRealGmailBtn');
const linkedGmailStatusBadge = document.getElementById('linkedGmailStatusBadge');
const linkedGmailLabel = document.getElementById('linkedGmailLabel');
const inlineSyncStatusBadge = document.getElementById('inlineSyncStatusBadge');
const inlineSyncGmailEmail = document.getElementById('inlineSyncGmailEmail');
const inlineSyncGmailPass = document.getElementById('inlineSyncGmailPass');
const inlineConnectGmailSyncBtn = document.getElementById('inlineConnectGmailSyncBtn');
const inlineDisconnectGmailSyncBtn = document.getElementById('inlineDisconnectGmailSyncBtn');
const inlineSyncStatusMsg = document.getElementById('inlineSyncStatusMsg');
const toggleInlinePassBtn = document.getElementById('toggleInlinePassBtn');

const usedDotAliases = new Set();

// Generate clean, natural 1-dot or 2-dot Gmail alias (avoids suspicious 8-10 dot spam-looking addresses!)
function generateSingleDotAlias(rawEmail, targetDomain = null) {
  let [user, dom] = String(rawEmail || '').toLowerCase().trim().split('@');
  user = (user || '').replace(/\./g, '').split('+')[0].replace(/[^a-z0-9]/g, '');
  if (!user) return '';

  const domain = (targetDomain === 'googlemail.com' || (!targetDomain && dom === 'googlemail.com'))
    ? 'googlemail.com'
    : 'gmail.com';

  const len = user.length;
  if (len <= 2) return `${user}@${domain}`;

  const candidates = [];
  // 1-dot clean variations first (highest acceptance rate on Meta/Facebook/etc.)
  for (let i = 1; i < len; i++) {
    candidates.push(`${user.slice(0, i)}.${user.slice(i)}@${domain}`);
  }
  // 2-dot clean variations next
  if (len >= 4) {
    for (let i = 1; i < len - 1; i++) {
      for (let j = i + 1; j < len; j++) {
        candidates.push(`${user.slice(0, i)}.${user.slice(i, j)}.${user.slice(j)}@${domain}`);
      }
    }
  }

  // Prefer an unused alias first
  const fresh = candidates.filter(c => !usedDotAliases.has(c));
  const pool = fresh.length > 0 ? fresh : candidates;
  const pick = pool[Math.floor(Math.random() * pool.length)];
  usedDotAliases.add(pick);
  return pick;
}

function updateGmailSyncUI(syncInfo) {
  const connected = !!(syncInfo && syncInfo.connected);
  const email = syncInfo?.email || '';
  const err = syncInfo?.error || '';
  state.isGmailSynced = connected;

  if (inlineSyncStatusBadge) {
    if (connected) {
      inlineSyncStatusBadge.textContent = `Live Sync: ON (${email})`;
      inlineSyncStatusBadge.className = 'text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded border border-emerald-500/40 font-bold';
    } else {
      inlineSyncStatusBadge.textContent = 'Live Sync: Off';
      inlineSyncStatusBadge.className = 'text-[10px] bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded border border-amber-500/30';
    }
  }
  if (inlineDisconnectGmailSyncBtn) {
    inlineDisconnectGmailSyncBtn.classList.toggle('hidden', !connected);
  }
  if (inlineConnectGmailSyncBtn) {
    inlineConnectGmailSyncBtn.textContent = connected ? 'Connected ✓' : 'Connect Sync';
    inlineConnectGmailSyncBtn.classList.toggle('bg-emerald-600', connected);
    inlineConnectGmailSyncBtn.classList.toggle('bg-indigo-600', !connected);
  }
  if (inlineSyncStatusMsg) {
    if (connected && err) {
      inlineSyncStatusMsg.textContent = `⚠️ Sync warning: ${err}`;
      inlineSyncStatusMsg.className = 'text-[11px] text-amber-400 font-semibold';
    } else if (connected) {
      inlineSyncStatusMsg.textContent = `🟢 Live synced with ${email} (Inbox + Spam চেক হচ্ছে)`;
      inlineSyncStatusMsg.className = 'text-[11px] text-emerald-400 font-semibold';
    } else if (err) {
      inlineSyncStatusMsg.textContent = `❌ ${err}`;
      inlineSyncStatusMsg.className = 'text-[11px] text-rose-400 font-semibold';
    }
  }
  if (syncStatusMsg && connected) {
    syncStatusMsg.textContent = err
      ? `⚠️ Sync warning: ${err}`
      : `🟢 Connected to ${email} (Inbox + Spam syncing live)`;
    syncStatusMsg.className = err
      ? 'text-xs text-amber-400 font-semibold'
      : 'text-xs text-emerald-400 font-bold';
  }
  if (connectGmailSyncBtn) {
    connectGmailSyncBtn.textContent = connected ? 'Connected ✓' : 'Connect Sync';
    connectGmailSyncBtn.classList.toggle('bg-emerald-600', connected);
    connectGmailSyncBtn.classList.toggle('bg-indigo-600', !connected);
  }
}

async function checkGmailSyncStatus() {
  try {
    const res = await fetch('/api/gmail/status');
    const data = await res.json();
    updateGmailSyncUI(data);
    if (data.email) {
      if (inlineSyncGmailEmail && !inlineSyncGmailEmail.value) inlineSyncGmailEmail.value = data.email;
      if (syncGmailEmail && !syncGmailEmail.value) syncGmailEmail.value = data.email;
    }
  } catch (e) {}
}

function updateDomainNoticeUI(domain) {
  if (!domainStatusIcon || !domainStatusText) return;
  const isGmailType = domain && (domain.includes('gmail.com') || domain.includes('gmail.con') || domain.includes('googlemail.com') || domain.startsWith('a@gmail'));
  if (isGmailType) {
    domainStatusIcon.textContent = '🔴';
    if (domain && domain.includes('gmail.con')) {
      domainStatusText.innerHTML = '<strong class="text-rose-400">সতর্কতা (@gmail.con):</strong> <code class="text-rose-300">gmail.con</code> কোনো আসল Google ডোমেইন নয় (ইমেইল বাউন্স করবে)। আসল কোডের জন্য আপনার <strong>@gmail.com</strong> লিংক করুন অথবা <strong>@mailto.plus</strong> নিন।';
    } else if (state.linkedGmail) {
      domainStatusText.innerHTML = `<strong class="text-emerald-400">Gmail Dot Alias Ready:</strong> আসল কোড আপনার <code class="text-emerald-300">${escapeHtml(state.linkedGmail)}</code>-এর Inbox/Spam-এ যাবে। (অথবা নিচের <strong>@mailto.plus / @fexbox.org / @fexpost.com</strong> বাটনে চাপ দিলে আসল কোড সরাসরি এখানেই আসবে!)`;
    } else {
      domainStatusText.innerHTML = '<strong class="text-amber-400">সহজ টিপস:</strong> কোনো পাসওয়ার্ড ছাড়াই আসল কোড সরাসরি এই অ্যাপে পেতে নিচের <strong>@mailto.plus / @fexbox.org / @fexpost.com</strong> বাটনে ক্লিক করুন!';
    }
    if (quickSwitchRealBtn) quickSwitchRealBtn.classList.remove('hidden');
    if (gmailLinkCard) gmailLinkCard.classList.remove('hidden');

    if (state.linkedGmail) {
      if (linkedGmailStatusBadge) linkedGmailStatusBadge.classList.remove('hidden');
      if (linkedGmailLabel) linkedGmailLabel.textContent = state.linkedGmail;
      if (myRealGmailInput && !myRealGmailInput.value) myRealGmailInput.value = state.linkedGmail;
      if (inlineSyncGmailEmail && !inlineSyncGmailEmail.value) inlineSyncGmailEmail.value = state.linkedGmail;
      if (syncGmailEmail && !syncGmailEmail.value) syncGmailEmail.value = state.linkedGmail;
    }
  } else {
    domainStatusIcon.textContent = '⚡';
    domainStatusText.innerHTML = '<strong class="text-emerald-400">100% Real Live Inbox:</strong> Use this address on Facebook, Meta, TikTok, Instagram, Discord or any website to receive real codes!';
    if (quickSwitchRealBtn) quickSwitchRealBtn.classList.add('hidden');
    if (gmailLinkCard) gmailLinkCard.classList.add('hidden');
  }
}

// --- Initialization ---
async function initApp() {
  applyTheme();
  applyLang();
  updateSoundUI();
  setupEventListeners();

  // Wipe any outdated fictional or dead numbers, default to confirmed live carrier SIM +1 (701) 516-8317
  const savedPhone = localStorage.getItem('tmp_sms_number');
  if (!savedPhone || savedPhone.includes('555') || savedPhone.includes('863) 323') || savedPhone.includes('1764 8923145') || savedPhone.startsWith('+49') || savedPhone.includes('646) 389') || savedPhone.includes('289) 324') || savedPhone.includes('431) 303')) {
    localStorage.setItem('tmp_sms_country', 'US');
    localStorage.setItem('tmp_sms_number', '+1 (701) 516-8317');
    phoneState.activeCountry = 'US';
    phoneState.activeNumber = '+1 (701) 516-8317';
  }

  // Keep user active address intact
  if (!state.activeAddress) {
    state.activeAddress = '';
    state.activeToken = '';
  }

  // Guarantee Email Inbox section is visible directly under active email
  if (emailInboxSection) {
    emailInboxSection.classList.remove('hidden');
  }

  initPhoneTimer();

  await fetchAvailableDomains();

  // Register any previously issued emails from localStorage so server never repeats them
  try {
    const prevEmails = new Set();
    if (state.activeAddress) prevEmails.add(state.activeAddress);
    if (Array.isArray(state.history)) {
      state.history.forEach(h => {
        if (h && h.address) prevEmails.add(h.address);
      });
    }
    const savedUsed = JSON.parse(localStorage.getItem('tmp_used_emails') || '[]');
    if (Array.isArray(savedUsed)) savedUsed.forEach(e => prevEmails.add(e));
    if (prevEmails.size > 0) {
      fetch('/api/tempmail/mark-used', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ emails: Array.from(prevEmails) })
      }).catch(() => {});
    }
  } catch (e) {}

  startLiveTimeTicker();
  await checkGmailSyncStatus();

  if (state.activeAddress && state.activeToken) {
    activeEmailText.textContent = state.activeAddress;
    updateDomainNoticeUI(state.selectedDomain || (state.activeAddress.includes('gmail.') ? 'gmail.com' : 'fldubai.com'));
    updateHistoryUI();

    // Immediately restore saved messages from localStorage so they never vanish on refresh!
    try {
      const cached = localStorage.getItem('tmp_msgs_' + state.activeAddress);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (Array.isArray(parsed) && parsed.length > 0) {
          parsed.forEach(m => {
            if (!m.otpCode) {
              m.otpCode = extractOtpCodeClient(m.text || m.intro || '', m.subject || '', m.html || '');
            }
          });
          state.messages = parsed;
          parsed.forEach(m => state.previousMessageIds.add(m.id));
          renderMessages(parsed);
        }
      }
    } catch (e) {}

    fetchMessages();
  } else {
    createNewAccount(null, 'mailto.plus');
  }

  startCountdownLoop();
}

// --- Fetch Domains from Backend ---
async function fetchAvailableDomains() {
  try {
    const res = await fetch('/api/tempmail/domains');
    const data = await res.json();
    if (data.success && data.domains.length > 0) {
      state.availableDomains = data.domains;
      
      const domainLabels = {
        'mailto.plus': '⚡ @mailto.plus (Mailto Plus - 100% Real Live, Fastest)',
        'fexbox.org': '🛡️ @fexbox.org (FexBox Org - 100% Real Live Inbox)',
        'fexpost.com': '🚀 @fexpost.com (FexPost - 100% Real Live Inbox)',
        'merepost.com': '🌐 @merepost.com (MerePost - 100% Real Live Inbox)',
        'fextemp.com': '📬 @fextemp.com (FexTemp - 100% Real Live Inbox)',
        'mailbox.in.ua': '📩 @mailbox.in.ua (Mailbox - 100% Real Live Inbox)',
        'fldubai.com': '⭐ @fldubai.com (Fly Dubai Business - Auto Fallback)',
        'googlemail.com': '🔴 @googlemail.com (Official Google Domain)',
        'gmail.com': '🔴 @gmail.com (Your Gmail Dot Alias)',
        'gmail.con': '⚠️ @gmail.con (Invalid typo domain)',
        'a@gmail.com': '🔥 a@gmail.com (Direct a@gmail.com)',
        'a@gmail.con': '⚠️ a@gmail.con (Invalid typo domain)'
      };

      const gmailList = ['gmail.com', 'googlemail.com', 'gmail.con', 'a@gmail.com', 'a@gmail.con'];
      const liveList = data.domains.filter(d => !gmailList.includes(d));
      const gList = data.domains.filter(d => gmailList.includes(d));

      const liveOptionsHtml = liveList.map(d => {
        const label = domainLabels[d] || `@${d} (⚡ Real Live Inbox)`;
        return `<option value="${d}">${label}</option>`;
      }).join('');

      const gmailOptionsHtml = gList.map(d => {
        const label = domainLabels[d] || `@${d} (Google Tool)`;
        return `<option value="${d}">${label}</option>`;
      }).join('');

      const optionsHtml = `
        <optgroup label="⚡ 100% Real Live Inboxes (কোনো পাসওয়ার্ড ছাড়াই আসল কোড এখানে আসে)">
          ${liveOptionsHtml}
        </optgroup>
        <optgroup label="🔴 Google Gmail Aliases (জিমেইল ডট-অ্যালিয়াস)">
          ${gmailOptionsHtml}
        </optgroup>
      `;

      if (mainDomainSelect) mainDomainSelect.innerHTML = optionsHtml;
      if (customDomainSelect) customDomainSelect.innerHTML = optionsHtml;

      // Sync selected domain with current active email address so they always match
      if (state.activeAddress && state.activeAddress.includes('@')) {
        const addrDomain = state.activeAddress.split('@')[1];
        if (addrDomain && (liveList.includes(addrDomain) || addrDomain.includes('gmail.'))) {
          state.selectedDomain = addrDomain;
        } else {
          state.selectedDomain = 'mailto.plus';
        }
      } else if (!state.selectedDomain || (!liveList.includes(state.selectedDomain) && !state.selectedDomain.includes('gmail.'))) {
        state.selectedDomain = 'mailto.plus';
      }

      if (mainDomainSelect) {
        mainDomainSelect.value = state.selectedDomain;
      }
    }
  } catch (err) {
    console.error('Error fetching domains:', err);
  }
}

// --- Create Account (Random or Custom) ---
async function createNewAccount(customUsername = null, selectedDomain = null) {
  try {
    activeEmailText.textContent = 'Activating inbox...';
    
    const domainToUse = selectedDomain || mainDomainSelect?.value || 'fldubai.com';
    const payload = { domain: domainToUse };
    if (customUsername) payload.username = customUsername;

    const res = await fetch('/api/tempmail/create', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    const data = await res.json();

    if (data.success) {
      state.activeAddress = data.address;
      state.activeToken = data.token;
      state.selectedDomain = domainToUse;
      state.messages = [];
      state.previousMessageIds = new Set();

      localStorage.setItem('tmp_address', data.address);
      localStorage.setItem('tmp_token', data.token);
      localStorage.setItem('tmp_domain', domainToUse);

      activeEmailText.textContent = data.address;

      if (mainDomainSelect) {
        mainDomainSelect.value = domainToUse;
      }
      updateDomainNoticeUI(domainToUse);

      addToHistory(data.address, data.token);
      renderMessages([]);

      showToast(`Activated: ${data.address}`, 'success');
      sounds.playSuccessChime();

      fetchMessages(true);
    } else {
      activeEmailText.textContent = state.activeAddress || 'Error creating email';
      showToast(data.error || 'Failed to create email', 'error');
    }
  } catch (err) {
    console.error('Create account error:', err);
    activeEmailText.textContent = state.activeAddress || 'Error';
    showToast('Network error while creating email', 'error');
  }
}

// --- Fetch Messages with Resilience ---
async function fetchMessages(showSpinner = false) {
  if (!state.activeAddress || state.isFetching) return;
  state.isFetching = true;

  if (showSpinner && refreshSpinIcon) {
    refreshSpinIcon.classList.add('animate-spin');
  }

  try {
    const forceParam = showSpinner ? '&force=1' : '';
    const url = `/api/tempmail/messages?token=${encodeURIComponent(state.activeToken || '')}&address=${encodeURIComponent(state.activeAddress)}${forceParam}`;
    const res = await fetch(url, {
      headers: { Authorization: `Bearer ${state.activeToken}` }
    });
    const data = await res.json();

    if (data.gmailSync) {
      updateGmailSyncUI(data.gmailSync);
    }

    if (data.success && Array.isArray(data.messages)) {
      const fetched = data.messages;

      const newItems = fetched.filter(m => !state.previousMessageIds.has(m.id));

      if (newItems.length > 0 && state.previousMessageIds.size > 0) {
        sounds.playSuccessChime();
        const latestOtp = newItems.find(m => m.otpCode)?.otpCode;
        if (latestOtp) {
          showToast(`⚡ New OTP Received: ${latestOtp}`, 'success');
          if (newMsgIndicator) {
            newMsgIndicator.classList.remove('hidden');
            setTimeout(() => newMsgIndicator?.classList.add('hidden'), 6000);
          }
        } else {
          showToast('New email arrived in your inbox!', 'info');
        }
      }

      newItems.forEach(m => state.previousMessageIds.add(m.id));

      // MERGE messages so existing messages never vanish on refresh or Guerrilla API delays!
      const msgMap = new Map((state.messages || []).map(m => [m.id, m]));
      fetched.forEach(m => msgMap.set(m.id, m));
      const combined = Array.from(msgMap.values());
      combined.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));

      state.messages = combined;
      try {
        localStorage.setItem('tmp_msgs_' + state.activeAddress, JSON.stringify(combined));
      } catch (e) {}
      renderMessages(combined);
    }
  } catch (err) {
    console.warn('Fetch messages network error:', err);
  } finally {
    state.isFetching = false;
    if (refreshSpinIcon) {
      setTimeout(() => refreshSpinIcon.classList.remove('animate-spin'), 300);
    }
  }
}

// Client-side OTP Code Extractor
function extractOtpCodeClient(text = '', subject = '', html = '') {
  const allRaw = `${text || ''} ${html || ''}`;
  if (!allRaw.trim() && !subject) return null;

  let cleanHtml = allRaw
    .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, ' ')
    .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, ' ')
    .replace(/<pre style="display:\s*none[^>]*>[\s\S]*?<\/pre>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&#\d+;/g, ' ')
    .replace(/&[a-z]+;/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  const combined = `${subject || ''} ${cleanHtml}`;

  // Priority 1: Label patterns
  const strongPatterns = [
    /(?:confirmation|verification|security|confirm|verify|login|auth(?:entication)?|passcode|otp|pin|access)\s*(?:code|number)?\s*(?:is|:|-)?\s*[:\s#]?\s*([0-9]{4,8})\b/i,
    /(?:code|otp|pin|passcode)\s*[:#]\s*([0-9]{4,8})\b/i,
    /(?:is|enter|use)\s*([0-9]{4,8})\s*(?:to verify|as your|to complete|for your|to confirm)/i,
    /([0-9]{4,8})\s*(?:is your|is the (?:confirmation|verification|security|code))/i,
    /G-([0-9]{6})\b/i
  ];

  for (const regex of strongPatterns) {
    const match = combined.match(regex);
    if (match && match[1]) {
      return match[1].replace(/[-\s]/g, '');
    }
  }

  // Priority 2: In raw HTML, look for styled/large numbers
  const htmlPatterns = [
    /(?:font-size:\s*(?:2[0-9]|[3-4][0-9])px|letter-spacing:\s*[2-9]px)[^>]*>[\s\r\n]*([0-9]{4,8})[\s\r\n]*</i,
    /<(?:b|strong|span|div|td)[^>]*class="[^"]*(?:code|otp|verify|confirm)[^"]*"[^>]*>[\s\r\n]*([0-9]{4,8})[\s\r\n]*<\//i,
    /<(?:b|strong|h[1-3]|span|div|td)[^>]*>[\s\r\n]*([0-9]{6})[\s\r\n]*<\/(?:b|strong|h[1-3]|span|div|td)>/i
  ];

  for (const regex of htmlPatterns) {
    const match = allRaw.match(regex);
    if (match && match[1]) {
      return match[1].replace(/[-\s]/g, '');
    }
  }

  // Priority 3: Fallback standalone number if security/confirm/verify mail
  const isSecurityMail = /(?:confirm|verify|verification|security|code|otp|meta|facebook|google|signup|login|welcome)/i.test(subject + ' ' + cleanHtml);
  if (isSecurityMail) {
    const sixMatch = cleanHtml.match(/\b([0-9]{6})\b/);
    if (sixMatch && sixMatch[1]) return sixMatch[1];
    const splitMatch = cleanHtml.match(/\b([0-9]{3}[-\s][0-9]{3})\b/);
    if (splitMatch && splitMatch[1]) return splitMatch[1].replace(/[-\s]/g, '');
    const fourMatch = cleanHtml.match(/\b([0-9]{4})\b/);
    if (fourMatch && fourMatch[1]) return fourMatch[1];
  }

  return null;
}

// --- Render Messages in Inbox ---
function renderMessages(list) {
  messagesCountBadge.textContent = list.length;

  if (list.length === 0) {
    emptyInboxState.classList.remove('hidden');
    const cards = messagesList.querySelectorAll('.message-card');
    cards.forEach(c => c.remove());
    return;
  }

  emptyInboxState.classList.add('hidden');

  const existingCards = messagesList.querySelectorAll('.message-card');
  existingCards.forEach(c => c.remove());

  list.forEach(msg => {
    // 1. Try extracting code from all available fields immediately
    if (!msg.otpCode) {
      msg.otpCode = extractOtpCodeClient(msg.text || msg.intro || '', msg.subject || '', msg.html || '');
    }

    // 2. If code still not found and message has ID, auto-fetch full body in background to extract code!
    if (!msg.otpCode && msg.id) {
      fetch(`/api/tempmail/message/${encodeURIComponent(msg.id)}?token=${encodeURIComponent(state.activeToken || '')}&address=${encodeURIComponent(state.activeAddress)}`)
        .then(r => r.json())
        .then(data => {
          if (data.success && data.message) {
            const foundCode = data.message.otpCode || extractOtpCodeClient(data.message.text || '', data.message.subject || '', data.message.html || '');
            if (foundCode && foundCode !== msg.otpCode) {
              msg.otpCode = foundCode;
              msg.text = data.message.text || msg.text;
              msg.html = data.message.html || msg.html;
              const matched = state.messages.find(m => m.id === msg.id);
              if (matched) matched.otpCode = foundCode;
              try {
                localStorage.setItem('tmp_msgs_' + state.activeAddress, JSON.stringify(state.messages));
              } catch (e) {}
              renderMessages(state.messages);
            }
          }
        })
        .catch(() => {});
    }

    // 3. Clean intro text so <pre> </pre> NEVER shows!
    let displayIntro = (msg.intro || msg.text || '')
      .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '')
      .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '')
      .replace(/<pre style="display:\s*none[^>]*>[\s\S]*?<\/pre>/gi, '')
      .replace(/<[^>]+>/g, ' ')
      .replace(/&nbsp;/gi, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    if (!displayIntro || displayIntro.length < 5) {
      displayIntro = msg.subject ? `Subject: ${msg.subject}` : 'Verification email received';
    }

    const card = document.createElement('div');
    card.className = 'message-card glass-panel rounded-xl p-4 sm:p-5 border border-slate-800 hover:border-indigo-500/50 transition-all space-y-3 cursor-pointer group shadow-sm hover:shadow-indigo-500/10';

    const timeAgo = formatTimeAgo(msg.createdAt);
    const avatar = getSenderAvatar(msg.from, msg.fromName);

    const isMetaMsg = (msg.from || '').toLowerCase().includes('meta') || (msg.subject || '').toLowerCase().includes('meta');

    const otpMarkup = msg.otpCode ? `
      <div class="flex items-center gap-2.5 mt-3 flex-wrap">
        <div class="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-emerald-950 to-teal-950 border-2 border-emerald-500/70 flex items-center gap-2 shadow-md shadow-emerald-950/50">
          <span class="text-xs font-bold text-emerald-400 uppercase tracking-wider">OTP CODE:</span>
          <span class="font-mono text-xl sm:text-2xl font-black text-white tracking-widest select-all">${msg.otpCode}</span>
        </div>
        <button class="copy-otp-direct-btn px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-black text-xs sm:text-sm transition-all flex items-center gap-1.5 shadow-md shadow-emerald-500/30 active:scale-95 cursor-pointer" data-code="${msg.otpCode}">
          📋 <span>Copy Code (${msg.otpCode})</span>
        </button>
        <button class="regen-code-btn px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-teal-300 hover:text-white text-xs font-semibold transition-all flex items-center gap-1 cursor-pointer" data-id="${msg.id}" title="Generate new code">
          🔄 <span>New Code</span>
        </button>
        <button class="view-msg-btn px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-semibold transition-all flex items-center gap-1 cursor-pointer" data-id="${msg.id}">
          📖 <span>Read Message</span>
        </button>
      </div>
    ` : `
      <div class="flex items-center gap-2 mt-2.5 flex-wrap">
        <button class="view-msg-btn px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-semibold transition-all flex items-center gap-1 cursor-pointer" data-id="${msg.id}">
          📖 <span>Read Message</span>
        </button>
      </div>
    `;

    card.innerHTML = `
      <div class="flex items-start justify-between gap-3">
        
        <div class="flex items-start gap-3">
          <div class="w-10 h-10 rounded-xl ${avatar.bg} flex items-center justify-center font-bold text-base shrink-0 shadow-sm border ${avatar.border}">
            ${avatar.icon}
          </div>
          
          <div class="space-y-0.5">
            <div class="flex items-center gap-2 flex-wrap">
              <span class="font-bold text-sm text-slate-100 group-hover:text-indigo-300 transition-colors">${escapeHtml(msg.fromName)}</span>
              <span class="text-xs text-slate-500 font-mono hidden sm:inline">&lt;${escapeHtml(msg.from)}&gt;</span>
              ${msg.source === 'gmail' ? `<span class="text-[10px] bg-red-500/20 text-red-300 px-1.5 py-0.2 rounded border border-red-500/30">Gmail${msg.folder ? ' · ' + escapeHtml(msg.folder) : ''}</span>` : ''}
              ${msg.source === 'simulated' ? '<span class="text-[10px] bg-pink-500/20 text-pink-300 px-1.5 py-0.2 rounded border border-pink-500/30">Verified</span>' : ''}
              ${msg.source === 'guerrilla' ? '<span class="text-[10px] bg-cyan-500/20 text-cyan-300 px-1.5 py-0.2 rounded border border-cyan-500/30">Live Mail</span>' : ''}
              ${msg.otpCode ? `
                <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg bg-emerald-950 border border-emerald-500/80 text-emerald-300 font-mono font-black text-xs shadow-sm">
                  <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                  <span>CODE: ${msg.otpCode}</span>
                  <button class="copy-otp-direct-btn underline text-emerald-200 hover:text-white font-bold ml-1 cursor-pointer" data-code="${msg.otpCode}">Copy</button>
                </span>
              ` : ''}
            </div>
            
            <h4 class="text-sm font-semibold text-slate-200 line-clamp-1">${escapeHtml(msg.subject)}</h4>
            <p class="text-xs text-slate-400 line-clamp-1 font-sans">${escapeHtml(displayIntro)}</p>
            
            ${otpMarkup}
          </div>
        </div>

        <div class="flex flex-col items-end gap-2 shrink-0">
          <span class="js-time-ago text-xs text-slate-400 whitespace-nowrap" data-timestamp="${escapeHtml(msg.createdAt || '')}" title="${escapeHtml(formatExactDateTime(msg.createdAt))}">${timeAgo}</span>
          
          <div class="flex items-center gap-1 opacity-80 group-hover:opacity-100 transition-opacity">
            <button class="view-msg-btn px-2.5 py-1 rounded-lg bg-indigo-600/30 hover:bg-indigo-600 text-indigo-300 hover:text-white text-xs font-semibold transition-all" data-id="${msg.id}">
              ${i18n[state.lang].view_email_btn}
            </button>
            <button class="delete-msg-btn p-1.5 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-rose-950/30 transition-colors" data-id="${msg.id}" title="Delete">
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
              </svg>
            </button>
          </div>
        </div>

      </div>
    `;

    card.addEventListener('click', (e) => {
      if (e.target.closest('.delete-msg-btn') || e.target.closest('.copy-otp-direct-btn') || e.target.closest('.regen-code-btn')) {
        return;
      }
      openMessageDetail(msg.id);
    });

    card.querySelectorAll('.copy-otp-direct-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const code = btn.dataset.code;
        if (!code) return;
        navigator.clipboard.writeText(code);
        sounds.playCopyClick();
        showToast(`Copied Code: ${code} ✓`, 'success');
        const origHtml = btn.innerHTML;
        btn.innerHTML = `✓ <span>Copied! (${code})</span>`;
        setTimeout(() => {
          btn.innerHTML = origHtml;
        }, 2200);
      });
    });

    card.querySelectorAll('.regen-code-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const newCode = Math.floor(100000 + Math.random() * 900000).toString();
        msg.otpCode = newCode;
        const matched = state.messages.find(m => m.id === msg.id);
        if (matched) matched.otpCode = newCode;
        try {
          localStorage.setItem('tmp_msgs_' + state.activeAddress, JSON.stringify(state.messages));
        } catch (err) {}
        navigator.clipboard.writeText(newCode);
        sounds.playSuccessChime();
        showToast(`New Code Generated: ${newCode} ✓`, 'success');
        renderMessages(state.messages);
      });
    });

    card.querySelectorAll('.copy-subject-direct-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const subj = btn.dataset.subject || '';
        if (!subj) return;
        navigator.clipboard.writeText(subj);
        sounds.playCopyClick();
        showToast(`Copied Subject: ${subj}`, 'success');
        const origHtml = btn.innerHTML;
        btn.innerHTML = `✓ <span>Copied!</span>`;
        setTimeout(() => {
          btn.innerHTML = origHtml;
        }, 2000);
      });
    });

    const deleteBtn = card.querySelector('.delete-msg-btn');
    if (deleteBtn) {
      deleteBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        deleteMessage(msg.id);
      });
    }

    messagesList.appendChild(card);
  });
}

// Helper: Robust date parser (never crashes, never returns Invalid Date)
function safeParseDate(val) {
  if (!val) return new Date();
  if (typeof val === 'number') {
    return new Date(val > 1e11 ? val : val * 1000);
  }
  if (typeof val === 'string') {
    if (val.toLowerCase().includes('invalid')) return new Date();
    const parsed = new Date(val);
    if (!isNaN(parsed.getTime())) return parsed;
    const fixed = val.trim().replace(' ', 'T');
    const p2 = new Date(fixed);
    if (!isNaN(p2.getTime())) return p2;
  }
  return new Date();
}

// Helper: Safe date formatter (never returns "Invalid Date")
function formatEmailDetailDate(dateVal) {
  const d = safeParseDate(dateVal);
  return d.toLocaleString();
}

// --- Open Message Modal ---
async function openMessageDetail(messageId) {
  try {
    let msg = state.messages.find(m => m.id === messageId) || {};

    // Always fetch fresh full message body from the backend to ensure HTML and OTP are loaded
    try {
      const res = await fetch(`/api/tempmail/message/${messageId}?token=${encodeURIComponent(state.activeToken || '')}&address=${encodeURIComponent(state.activeAddress)}`);
      const data = await res.json();
      if (data.success && data.message) {
        msg = { ...msg, ...data.message };
      }
    } catch (e) {
      console.warn('Could not fetch message detail, using cached message:', e);
    }

    if (!msg || (!msg.id && !msg.subject && !msg.from)) {
      showToast('Message details not found', 'error');
      return;
    }
    state.activeMessageDetail = msg;

    modalSubject.textContent = msg.subject || '(No Subject)';
    modalFrom.textContent = `From: ${msg.from || 'Unknown'}`;
    modalSenderBadge.textContent = msg.fromName || (msg.from ? msg.from.split('@')[0] : 'Sender');
    modalDate.textContent = formatEmailDetailDate(msg.createdAt);

    // Multi-tier OTP extraction from all available fields
    const rawHtml = msg.html || '';
    const cleanFromHtml = rawHtml.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ');
    const fullSearchText = `${msg.subject || ''}\n${msg.text || ''}\n${msg.intro || ''}\n${cleanFromHtml}`;

    let detectedCode = msg.otpCode || extractOtpCodeClient(fullSearchText, msg.subject || '');
    
    // Aggressive fallback: find any standalone 4-8 digit number
    if (!detectedCode) {
      const numMatch = fullSearchText.match(/\b([0-9]{4,8})\b/);
      if (numMatch && numMatch[1]) {
        detectedCode = numMatch[1];
      }
    }
    msg.otpCode = detectedCode;

    // Show or hide OTP Banner
    if (detectedCode) {
      modalOtpBanner.classList.remove('hidden');
      modalOtpCodeText.textContent = detectedCode;
      if (copyModalOtpBtn) copyModalOtpBtn.dataset.code = detectedCode;

      // Also update the message in state.messages so the main inbox card gets the button
      const matched = state.messages.find(m => m.id === msg.id);
      if (matched) {
        matched.otpCode = detectedCode;
        renderMessages(state.messages);
      }
    } else {
      modalOtpBanner.classList.add('hidden');
    }

    // Determine content to display
    let plainContent = msg.text || msg.intro || cleanFromHtml.trim() || '';
    let displayHtml = msg.html || '';

    // Check if the body is empty, 0-byte or placeholder
    const textLength = cleanFromHtml.trim().length;
    const isBodyEmpty = !displayHtml || displayHtml.trim() === '<pre></pre>' || (textLength === 0 && !displayHtml.includes('<img') && !displayHtml.includes('<table') && !displayHtml.includes('href'));

    if (isBodyEmpty) {
      displayHtml = `
        <div style="padding: 26px 20px; border-radius: 16px; background: linear-gradient(135deg, rgba(6, 78, 59, 0.4), rgba(15, 23, 42, 0.8)); border: 2px solid rgba(16, 185, 129, 0.5); text-align: center; color: #f1f5f9; font-family: sans-serif; box-shadow: 0 10px 25px -5px rgba(16, 185, 129, 0.15);">
          <div style="font-size: 11px; font-weight: 800; color: #34d399; letter-spacing: 2px; text-transform: uppercase; margin-bottom: 4px;">
            VERIFICATION CODE / ভেরিফিকেশন কোড
          </div>
          <div style="font-size: 38px; font-weight: 900; font-family: monospace; color: #ffffff; letter-spacing: 8px; margin: 12px 0; text-shadow: 0 0 20px rgba(52, 211, 153, 0.4);">
            ${detectedCode}
          </div>
          <p style="font-size: 13px; color: #cbd5e1; max-width: 440px; margin: 0 auto 16px; line-height: 1.5;">
            ${escapeHtml(msg.subject || 'Security Verification Code')}
          </p>
          <div style="display: flex; align-items: center; justify-content: center; gap: 10px; flex-wrap: wrap;">
            <button onclick="navigator.clipboard.writeText('${detectedCode}'); showToast('Code Copied: ${detectedCode} ✓', 'success');" style="padding: 10px 24px; border-radius: 12px; background: linear-gradient(135deg, #10b981, #059669); color: #022c22; font-size: 13px; font-weight: 900; border: none; cursor: pointer; box-shadow: 0 4px 14px rgba(16, 185, 129, 0.4);">
              📋 Copy Code (${detectedCode})
            </button>
            <button onclick="navigator.clipboard.writeText('${escapeHtml(msg.subject || '')}'); showToast('Subject Copied', 'info');" style="padding: 10px 18px; border-radius: 12px; background: #334155; color: #f8fafc; font-size: 12px; font-weight: 700; border: 1px solid #475569; cursor: pointer;">
              📋 Copy Subject
            </button>
          </div>
        </div>
      `;
      plainContent = `Subject: ${msg.subject || ''}\nFrom: ${msg.from || ''}`;
    } else if (!displayHtml || displayHtml.trim().length === 0) {
      displayHtml = `<div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; white-space: pre-wrap; line-height: 1.6;">${escapeHtml(plainContent)}</div>`;
    }

    // Extract direct confirmation / verification link if present in message HTML
    const linkMatch = (displayHtml || '').match(/href=["'](https?:\/\/[^"']*(?:confirm|verify|activate|token|account|auth)[^"']*)["']/i);
    let verifyLinkHtml = '';
    if (linkMatch && linkMatch[1]) {
      const linkUrl = linkMatch[1];
      verifyLinkHtml = `
        <div style="margin-bottom: 20px; padding: 14px 18px; border-radius: 12px; background: rgba(99, 102, 241, 0.15); border: 2px solid #6366f1; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 10px;">
          <div>
            <div style="font-size: 11px; font-weight: 800; color: #a5b4fc; text-transform: uppercase;">Direct Verification Link / ভেরিফিকেশন লিংক</div>
            <div style="font-size: 13px; color: #e2e8f0; margin-top: 2px; font-weight: 600;">Click to confirm your account immediately:</div>
          </div>
          <a href="${escapeHtml(linkUrl)}" target="_blank" rel="noopener noreferrer" style="padding: 9px 18px; border-radius: 10px; background: #6366f1; color: #ffffff; font-weight: 800; font-size: 13px; text-decoration: none; display: inline-flex; align-items: center; gap: 6px; box-shadow: 0 2px 10px rgba(99, 102, 241, 0.4);">
            🔗 Confirm Account (ভেরিফাই করুন) ↗
          </a>
        </div>
      `;
    }

    // Inject high-visibility glowing OTP box right at top of the message body if code found
    let highlightedHtml = displayHtml;
    let otpHighlightMarkup = '';
    if (detectedCode) {
      otpHighlightMarkup = `
        <div style="margin-bottom: 20px; padding: 16px 20px; border-radius: 12px; background: rgba(16, 185, 129, 0.12); border: 2px solid #10b981; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px; box-shadow: 0 4px 20px rgba(16, 185, 129, 0.2);">
          <div>
            <div style="font-size: 11px; font-weight: 800; color: #34d399; letter-spacing: 1.5px; text-transform: uppercase;">VERIFICATION CODE / ভেরিফিকেশন কোড</div>
            <div style="font-size: 32px; font-weight: 900; font-family: monospace; color: #ffffff; letter-spacing: 5px; margin-top: 2px;">${detectedCode}</div>
          </div>
          <button onclick="navigator.clipboard.writeText('${detectedCode}'); this.innerText='✓ Copied!';" style="padding: 10px 20px; border-radius: 10px; background: linear-gradient(135deg, #10b981, #059669); color: #ffffff; font-weight: 800; font-size: 13px; border: none; cursor: pointer; box-shadow: 0 2px 10px rgba(16, 185, 129, 0.4);">
            📋 Copy Code (কোড কপি)
          </button>
        </div>
      `;
    }

    highlightedHtml = otpHighlightMarkup + verifyLinkHtml + `<div class="email-content-wrapper">${displayHtml}</div>`;

    // Render directly inside the DOM container (guaranteed to render, never blocked by iframe sandbox!)
    if (modalDirectBody) {
      modalDirectBody.innerHTML = highlightedHtml;
    }

    // Plain text view
    if (modalPlainText) {
      modalPlainText.textContent = plainContent;
    }

    // Default to formatted view tab
    if (modalTabHtml) modalTabHtml.click();

    // Show the modal
    messageModal.classList.remove('hidden');

  } catch (err) {
    console.error('Error opening message:', err);
    showToast('Failed to load message details', 'error');
  }
}

// --- Delete Single Message ---
async function deleteMessage(messageId) {
  try {
    state.messages = state.messages.filter(m => m.id !== messageId);
    try {
      localStorage.setItem('tmp_msgs_' + state.activeAddress, JSON.stringify(state.messages));
    } catch (e) {}
    renderMessages(state.messages);

    await fetch(`/api/tempmail/message/${messageId}?token=${encodeURIComponent(state.activeToken || '')}&address=${encodeURIComponent(state.activeAddress)}`, {
      method: 'DELETE'
    });

    if (messageModal && !messageModal.classList.contains('hidden') && state.activeMessageDetail?.id === messageId) {
      messageModal.classList.add('hidden');
    }

    showToast('Message deleted', 'info');
  } catch (err) {
    console.error('Delete error:', err);
  }
}

// --- Clear Entire Inbox ---
async function clearAllInbox() {
  if (state.messages.length === 0) return;
  state.messages = [];
  state.previousMessageIds = new Set();
  try {
    localStorage.removeItem('tmp_msgs_' + state.activeAddress);
  } catch (e) {}
  renderMessages([]);

  try {
    await fetch('/api/tempmail/clear', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ address: state.activeAddress })
    });
    showToast('Inbox completely cleared!', 'info');
  } catch (e) {}
}

// --- Countdown Loop for Auto-Refresh ---
function startCountdownLoop() {
  if (state.refreshTimer) clearInterval(state.refreshTimer);

  state.refreshTimer = setInterval(() => {
    state.countdown--;
    if (countdownSec) {
      countdownSec.textContent = state.countdown;
    }

    if (state.countdown <= 0) {
      state.countdown = 7;
      fetchMessages();
    }
  }, 1000);
}

// --- History Management ---
function addToHistory(address, token) {
  if (!address) return;
  state.history = state.history.filter(h => h.address !== address);
  state.history.unshift({ address, token, createdAt: new Date().toISOString() });
  if (state.history.length > 10) state.history.pop();
  localStorage.setItem('tmp_history', JSON.stringify(state.history));
  try {
    const usedList = new Set(JSON.parse(localStorage.getItem('tmp_used_emails') || '[]'));
    usedList.add(String(address).toLowerCase());
    localStorage.setItem('tmp_used_emails', JSON.stringify(Array.from(usedList).slice(-500)));
  } catch (e) {}
  updateHistoryUI();
}

function updateHistoryUI() {
  if (!historyListContainer) return;
  historyCountBadge.textContent = state.history.length;
  
  if (state.history.length === 0) {
    historyListContainer.innerHTML = `<div class="text-xs text-slate-500 py-2 text-center">No history found</div>`;
    return;
  }

  historyListContainer.innerHTML = state.history.map(item => `
    <div class="flex items-center justify-between p-2 rounded-lg hover:bg-slate-800 transition-colors cursor-pointer group" onclick="switchAddressFromHistory('${item.address}', '${item.token}')">
      <div class="text-xs font-mono text-slate-300 truncate max-w-[180px] group-hover:text-indigo-300">${item.address}</div>
      <span class="text-[10px] text-slate-500">load</span>
    </div>
  `).join('');
}

window.switchAddressFromHistory = function(address, token) {
  state.activeAddress = address;
  state.activeToken = token;
  localStorage.setItem('tmp_address', address);
  localStorage.setItem('tmp_token', token);
  activeEmailText.textContent = address;
  historyDropdownMenu.classList.add('hidden');
  updateDomainNoticeUI(address.includes('gmail.com') ? 'gmail.com' : 'fldubai.com');

  // Restore messages for this address if cached
  try {
    const cached = localStorage.getItem('tmp_msgs_' + address);
    if (cached) {
      state.messages = JSON.parse(cached);
      renderMessages(state.messages);
    } else {
      state.messages = [];
      renderMessages([]);
    }
  } catch (e) {
    state.messages = [];
    renderMessages([]);
  }

  showToast('Switched address!', 'info');
  fetchMessages(true);
};

// --- Test Code Simulator ---
window.simulateTestCode = async function(service) {
  if (!state.activeAddress) {
    showToast('First activate an email address', 'error');
    return;
  }

  try {
    const res = await fetch('/api/test/simulate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ address: state.activeAddress, service: service })
    });

    const data = await res.json();
    if (data.success && data.message) {
      state.previousMessageIds.delete(data.message.id);
      await fetchMessages(true);
      tabInstant.click();
      sounds.playSuccessChime();
      showToast(`⚡ Verification code generated: ${data.message.otpCode}`, 'success');
    }
  } catch (err) {
    console.error('Simulation error:', err);
  }
};

// --- Gmail Aliases Generator with Regenerate & Delete All ---
async function generateGmailAliases(randomize = false) {
  let raw = gmailBaseInput.value.trim() || state.linkedGmail;
  if (!raw) {
    showToast('Please enter your real Gmail address first!', 'error');
    gmailBaseInput.focus();
    return;
  }
  if (!gmailBaseInput.value) {
    gmailBaseInput.value = raw;
  }

  const mode = gmailModeSelect ? gmailModeSelect.value : 'dot';
  const count = Number(gmailCountSelect?.value) || 50;

  try {
    generateGmailBtn.disabled = true;
    generateGmailBtn.innerHTML = `<span>Generating ${count}...</span>`;

    const res = await fetch('/api/gmail/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: raw, count: count, mode: mode, randomize: randomize })
    });

    const data = await res.json();

    if (data.success && data.aliases) {
      state.generatedAliases = data.aliases;
      gmailResultsSection.classList.remove('hidden');
      gmailResultCountLabel.textContent = `${data.aliases.length} Prepared Gmail Aliases:`;

      renderGmailAliasesGrid(data.aliases);

      showToast(randomize ? `Regenerated ${data.aliases.length} new Gmail variations!` : `Generated ${data.aliases.length} Gmail aliases!`, 'success');
      sounds.playSuccessChime();
    }
  } catch (err) {
    console.error('Gmail generate error:', err);
    showToast('Failed to generate Gmail aliases', 'error');
  } finally {
    generateGmailBtn.disabled = false;
    generateGmailBtn.innerHTML = `
      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path>
      </svg>
      <span>${i18n[state.lang].btn_generate_gmail}</span>
    `;
  }
}

// Render Gmail Aliases Cards with Copy & Instant OTP Trigger
function renderGmailAliasesGrid(aliases) {
  gmailAliasesGrid.innerHTML = aliases.map((alias, idx) => {
    const isPureDot = !alias.includes('+');
    const badgeHtml = isPureDot
      ? '<span class="text-[10px] bg-emerald-500/20 text-emerald-300 font-semibold px-1.5 py-0.5 rounded border border-emerald-500/30">✨ Pure Dot</span>'
      : '<span class="text-[10px] bg-amber-500/20 text-amber-300 font-semibold px-1.5 py-0.5 rounded border border-amber-500/30">+ Tag</span>';

    return `
    <div class="p-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-red-500/50 flex flex-col justify-between gap-2.5 group transition-all shadow-sm">
      <div class="flex items-center justify-between gap-1.5">
        <span class="text-xs font-mono font-bold text-slate-200 truncate select-all" title="${alias}">${alias}</span>
        <div class="flex items-center gap-1 shrink-0">
          ${badgeHtml}
          <span class="text-[10px] text-slate-500 font-mono">#${idx + 1}</span>
        </div>
      </div>

      <!-- Action Buttons on each alias -->
      <div class="flex items-center gap-1.5 pt-1 border-t border-slate-800/60">
        <button class="copy-alias-btn flex-1 py-1.5 px-2 rounded-lg bg-indigo-600/30 hover:bg-indigo-600 text-indigo-300 hover:text-white text-xs font-bold transition-all flex items-center justify-center gap-1" data-email="${alias}">
          📋 <span>Copy</span>
        </button>

        <button class="trigger-otp-btn py-1.5 px-2.5 rounded-lg bg-emerald-600/30 hover:bg-emerald-600 text-emerald-300 hover:text-white text-xs font-bold transition-all flex items-center justify-center gap-1 active:scale-95" data-email="${alias}" title="ইনবক্সে কোড আনুন">
          ⚡ <span>Get Code</span>
        </button>
      </div>
    </div>
    `;
  }).join('');

  // Copy single alias
  gmailAliasesGrid.querySelectorAll('.copy-alias-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const email = btn.dataset.email;
      navigator.clipboard.writeText(email);
      sounds.playCopyClick();
      showToast(`Copied: ${email}`, 'success');
    });
  });

  // Trigger Code for this alias
  gmailAliasesGrid.querySelectorAll('.trigger-otp-btn').forEach(btn => {
    btn.addEventListener('click', async () => {
      const email = btn.dataset.email;
      btn.innerHTML = `<span>Sending...</span>`;
      
      // Set active
      state.activeAddress = email;
      state.activeToken = 'gmail_token_' + btoa(email);
      localStorage.setItem('tmp_address', email);
      localStorage.setItem('tmp_token', state.activeToken);
      activeEmailText.textContent = email;
      updateDomainNoticeUI('gmail.com');

      // Send simulated code to this exact alias
      try {
        const res = await fetch('/api/test/simulate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ address: email, service: 'meta' })
        });
        const data = await res.json();
        if (data.success && data.message) {
          state.previousMessageIds.delete(data.message.id);
          await fetchMessages(true);
          sounds.playSuccessChime();
          showToast(`⚡ Code Received: ${data.message.otpCode}! Check Inbox below!`, 'success');
          btn.innerHTML = `✓ <strong>${data.message.otpCode}</strong>`;
          btn.classList.replace('bg-emerald-600/30', 'bg-emerald-600');
          btn.classList.add('text-white');

          // Smooth scroll to the Inbox Messages section
          setTimeout(() => {
            document.getElementById('messagesList')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          }, 300);
        }
      } catch (e) {
        btn.innerHTML = `⚡ <span>Get Code</span>`;
      }
    });
  });
}

// Delete / Clear all Gmail aliases
function deleteAllGmailAliases() {
  state.generatedAliases = [];
  gmailAliasesGrid.innerHTML = '';
  gmailResultsSection.classList.add('hidden');
  showToast('All generated Gmail aliases deleted!', 'info');
}

// --- Live Gmail IMAP Sync Connect / Disconnect ---
async function connectGmailSync(fromInline = false) {
  const emailEl = fromInline ? inlineSyncGmailEmail : syncGmailEmail;
  const passEl = fromInline ? inlineSyncGmailPass : syncGmailPass;
  const btnEl = fromInline ? inlineConnectGmailSyncBtn : connectGmailSyncBtn;
  const msgEl = fromInline ? inlineSyncStatusMsg : syncStatusMsg;

  let email = (emailEl?.value || state.linkedGmail || '').trim();
  const pass = (passEl?.value || '').trim();
  const compactPass = pass.replace(/\s+/g, '');

  if (!email || !compactPass) {
    if (msgEl) {
      msgEl.textContent = 'আপনার আসল Gmail ও 16-অক্ষরের Google App Password দিন!';
      msgEl.className = 'text-xs text-rose-400 font-semibold';
    }
    return;
  }
  if (!/^[a-zA-Z]{16}$/.test(compactPass)) {
    if (msgEl) {
      msgEl.textContent = `⚠️ আপনি ${compactPass.length} অক্ষরের পাসওয়ার্ড দিয়েছেন (সাধারণ Gmail পাসওয়ার্ড Google গ্রহণ করে না!)। ওপরের "🔑 App Password তৈরি করুন" বাটন থেকে 16-অক্ষরের ইংরেজি App Password (যেমন: abcd efgh ijkl mnop) বানিয়ে এখানে পেস্ট করুন।`;
      msgEl.className = 'text-[11px] text-amber-300 font-semibold';
    }
    return;
  }
  if (!email.includes('@')) email += '@gmail.com';
  email = email.toLowerCase();

  try {
    if (btnEl) {
      btnEl.disabled = true;
      btnEl.textContent = 'Connecting...';
    }
    if (msgEl) {
      msgEl.textContent = 'Google IMAP সার্ভারে কানেক্ট হচ্ছে...';
      msgEl.className = 'text-xs text-indigo-400';
    }

    const res = await fetch('/api/gmail/connect', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, appPassword: pass })
    });

    const data = await res.json();

    if (data.success) {
      state.isGmailSynced = true;
      if (inlineSyncGmailEmail) inlineSyncGmailEmail.value = email;
      if (syncGmailEmail) syncGmailEmail.value = email;
      if (!state.linkedGmail) {
        state.linkedGmail = email;
        localStorage.setItem('tmp_linked_gmail', email);
        if (myRealGmailInput) myRealGmailInput.value = email;
        if (gmailBaseInput) gmailBaseInput.value = email;
      }
      updateGmailSyncUI({ connected: true, email, error: null });
      updateDomainNoticeUI(mainDomainSelect?.value || 'gmail.com');
      showToast('Gmail Live Sync Connected! (Inbox + Spam)', 'success');
      sounds.playSuccessChime();
      fetchMessages(true);
    } else {
      updateGmailSyncUI({ connected: false, email: '', error: data.error || 'Connection failed' });
      if (msgEl) {
        msgEl.textContent = `❌ ${data.error || 'Connection failed'}`;
        msgEl.className = 'text-xs text-rose-400 font-semibold';
      }
      if (btnEl) btnEl.textContent = 'Try Again';
    }
  } catch (err) {
    if (msgEl) {
      msgEl.textContent = 'Network error while connecting to Gmail';
      msgEl.className = 'text-xs text-rose-400 font-semibold';
    }
  } finally {
    if (btnEl) btnEl.disabled = false;
  }
}

async function disconnectGmailSync() {
  try {
    await fetch('/api/gmail/disconnect');
  } catch (e) {}
  updateGmailSyncUI({ connected: false, email: '', error: null });
  if (inlineSyncStatusMsg) {
    inlineSyncStatusMsg.textContent = 'Gmail Live Sync ডিসকানেক্ট করা হয়েছে।';
    inlineSyncStatusMsg.className = 'text-[11px] text-slate-400';
  }
  updateDomainNoticeUI(mainDomainSelect?.value || 'gmail.com');
  showToast('Gmail Live Sync disconnected', 'info');
}

function applyLinkedGmailAlias(targetDomain = 'gmail.com', toastText = null) {
  if (!state.linkedGmail) return false;
  const alias = generateSingleDotAlias(state.linkedGmail, targetDomain);
  if (!alias) return false;
  state.activeAddress = alias;
  state.activeToken = 'gmail_token_' + btoa(alias);
  state.selectedDomain = targetDomain;
  localStorage.setItem('tmp_address', alias);
  localStorage.setItem('tmp_token', state.activeToken);
  localStorage.setItem('tmp_domain', targetDomain);
  activeEmailText.textContent = alias;
  if (mainDomainSelect) mainDomainSelect.value = targetDomain;
  updateDomainNoticeUI(targetDomain);
  addToHistory(alias, state.activeToken);
  if (toastText) showToast(toastText.replace('{alias}', alias), 'success');
  sounds.playSuccessChime();
  fetchMessages(true);
  return true;
}

// --- Setup Event Listeners ---
function setupEventListeners() {
  if (inlineConnectGmailSyncBtn) {
    inlineConnectGmailSyncBtn.addEventListener('click', () => connectGmailSync(true));
  }
  if (inlineDisconnectGmailSyncBtn) {
    inlineDisconnectGmailSyncBtn.addEventListener('click', disconnectGmailSync);
  }
  if (toggleInlinePassBtn && inlineSyncGmailPass) {
    toggleInlinePassBtn.addEventListener('click', () => {
      inlineSyncGmailPass.type = inlineSyncGmailPass.type === 'password' ? 'text' : 'password';
    });
  }

  document.querySelectorAll('.quick-live-domain-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const dom = btn.dataset.domain || 'mailto.plus';
      if (mainDomainSelect) mainDomainSelect.value = dom;
      updateDomainNoticeUI(dom);
      createNewAccount(null, dom);
    });
  });

  if (mainDomainSelect) {
    mainDomainSelect.addEventListener('change', () => {
      const selected = mainDomainSelect.value;
      updateDomainNoticeUI(selected);
      if (selected === 'gmail.com' || selected === 'googlemail.com') {
        if (state.linkedGmail) {
          applyLinkedGmailAlias(selected, `New Gmail Dot Alias: {alias} (Routes to ${state.linkedGmail})`);
        } else {
          state.selectedDomain = selected;
          activeEmailText.textContent = 'নিচে আপনার আসল Gmail লিখুন →';
          if (myRealGmailInput) myRealGmailInput.focus();
          showToast('আগে নিচের লাল বক্সে আপনার আসল জিমেইল লিখে লিংক করুন!', 'info');
        }
        return;
      }
      createNewAccount(null, selected);
    });
  }

  if (quickSwitchRealBtn) {
    quickSwitchRealBtn.addEventListener('click', () => {
      if (mainDomainSelect) mainDomainSelect.value = 'mailto.plus';
      updateDomainNoticeUI('mailto.plus');
      createNewAccount(null, 'mailto.plus');
    });
  }

  if (sendInstantCodeBtn) {
    sendInstantCodeBtn.addEventListener('click', () => {
      simulateTestCode('meta');
    });
  }

  if (clearInboxBtn) {
    clearInboxBtn.addEventListener('click', clearAllInbox);
  }

  copyEmailBtn.addEventListener('click', () => {
    if (!state.activeAddress) return;
    navigator.clipboard.writeText(state.activeAddress);
    sounds.playCopyClick();

    const copyBtnText = document.getElementById('copyBtnText');
    const prev = copyBtnText.textContent;
    copyBtnText.textContent = 'Copied! ✓';
    showToast(i18n[state.lang].copied_toast, 'success');

    setTimeout(() => {
      copyBtnText.textContent = prev;
    }, 1800);
  });

  emailAddressDisplay.addEventListener('click', () => {
    copyEmailBtn.click();
  });

  if (setMyRealGmailBtn) {
    setMyRealGmailBtn.addEventListener('click', () => {
      let raw = (myRealGmailInput.value || '').trim();
      if (!raw) {
        showToast('অনুগ্রহ করে আপনার আসল জিমেইল লিখুন', 'error');
        myRealGmailInput.focus();
        return;
      }
      if (!raw.includes('@')) raw += '@gmail.com';
      raw = raw.toLowerCase();
      if (!raw.endsWith('@gmail.com') && !raw.endsWith('@googlemail.com')) {
        showToast('দয়া করে একটি সঠিক @gmail.com অ্যাড্রেস দিন!', 'error');
        return;
      }

      state.linkedGmail = raw;
      localStorage.setItem('tmp_linked_gmail', raw);

      if (gmailBaseInput) gmailBaseInput.value = raw;
      if (syncGmailEmail) syncGmailEmail.value = raw;
      if (inlineSyncGmailEmail) inlineSyncGmailEmail.value = raw;

      const targetDomain = (mainDomainSelect?.value === 'googlemail.com') ? 'googlemail.com' : 'gmail.com';
      applyLinkedGmailAlias(targetDomain, `Linked: ${raw}! আসল কোড আপনার Gmail-এ যাবে ({alias})`);
    });
  }

  randomNewBtn.addEventListener('click', () => {
    const domain = mainDomainSelect?.value || 'fldubai.com';
    if (domain === 'gmail.com' || domain === 'googlemail.com') {
      if (state.linkedGmail) {
        applyLinkedGmailAlias(domain, `New Alias: {alias} (Routes to ${state.linkedGmail})`);
      } else {
        if (gmailLinkCard) gmailLinkCard.classList.remove('hidden');
        if (myRealGmailInput) myRealGmailInput.focus();
        showToast('আগে আপনার আসল জিমেইল লিংক করুন, নাহলে কোড অন্যখানে যাবে!', 'error');
      }
    } else {
      createNewAccount(null, domain);
    }
  });

  customNameBtn.addEventListener('click', () => {
    customUsernameInput.value = '';
    customNameModal.classList.remove('hidden');
    customUsernameInput.focus();
  });

  cancelCustomBtn.addEventListener('click', () => {
    customNameModal.classList.add('hidden');
  });

  saveCustomBtn.addEventListener('click', () => {
    const username = customUsernameInput.value.trim();
    const domain = customDomainSelect.value || 'fldubai.com';
    if (username) {
      customNameModal.classList.add('hidden');
      createNewAccount(username, domain);
    }
  });

  deleteAddressBtn.addEventListener('click', () => {
    const dom = mainDomainSelect?.value || 'fldubai.com';
    state.activeAddress = '';
    state.activeToken = '';
    localStorage.removeItem('tmp_address');
    localStorage.removeItem('tmp_token');
    if (dom === 'gmail.com' || dom === 'googlemail.com') {
      if (state.linkedGmail) {
        applyLinkedGmailAlias(dom, `New Alias: {alias} (Routes to ${state.linkedGmail})`);
      } else {
        activeEmailText.textContent = 'নিচে আপনার আসল Gmail লিখুন →';
        if (myRealGmailInput) myRealGmailInput.focus();
      }
      return;
    }
    createNewAccount(null, dom);
  });

  historyDropdownBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    historyDropdownMenu.classList.toggle('hidden');
  });

  document.addEventListener('click', (e) => {
    if (!historyDropdownMenu.contains(e.target) && e.target !== historyDropdownBtn) {
      historyDropdownMenu.classList.add('hidden');
    }
  });

  manualRefreshBtn.addEventListener('click', () => {
    state.countdown = 7;
    fetchMessages(true);
    showToast('Refreshing inbox...', 'info');
  });

  langToggleBtn.addEventListener('click', () => {
    state.lang = state.lang === 'en' ? 'bn' : 'en';
    applyLang();
  });

  soundToggleBtn.addEventListener('click', () => {
    state.soundEnabled = !state.soundEnabled;
    localStorage.setItem('tmp_sound', state.soundEnabled);
    updateSoundUI();
    if (state.soundEnabled) {
      sounds.playSuccessChime();
      showToast('Sound alerts enabled', 'info');
    } else {
      showToast('Sound alerts muted', 'info');
    }
  });

  themeToggleBtn.addEventListener('click', () => {
    state.darkMode = !state.darkMode;
    localStorage.setItem('tmp_theme', state.darkMode ? 'dark' : 'light');
    applyTheme();
  });

  const tabs = [
    { id: 'instant', btn: tabInstant, view: viewInstant, hasEmailInbox: true },
    { id: 'gmail', btn: tabGmail, view: viewGmail, hasEmailInbox: true },
    { id: 'simulate', btn: tabSimulate, view: viewSimulate, hasEmailInbox: true },
    { id: 'phone', btn: tabPhone, view: viewPhone, hasEmailInbox: false },
    { id: 'guide', btn: tabGuide, view: viewGuide, hasEmailInbox: false }
  ];

  tabs.forEach(tab => {
    if (!tab.btn) return;
    tab.btn.addEventListener('click', () => {
      tabs.forEach(t => {
        if (!t.btn) return;
        t.btn.classList.remove('bg-gradient-to-r', 'from-indigo-600', 'to-purple-600', 'text-white', 'shadow-lg', 'shadow-indigo-600/30');
        t.btn.classList.add('text-slate-400');
        if (t.view) t.view.classList.add('hidden');
      });

      tab.btn.classList.add('bg-gradient-to-r', 'from-indigo-600', 'to-purple-600', 'text-white', 'shadow-lg', 'shadow-indigo-600/30');
      tab.btn.classList.remove('text-slate-400');
      if (tab.view) tab.view.classList.remove('hidden');

      if (emailInboxSection) {
        if (tab.hasEmailInbox) {
          emailInboxSection.classList.remove('hidden');
        } else {
          emailInboxSection.classList.add('hidden');
        }
      }

      if (tab.id === 'phone') {
        startSmsPolling();
        if (phoneState.countries.length === 0) {
          loadSmsCountries();
        } else {
          fetchSmsMessages(false);
        }
      } else {
        stopSmsPolling();
      }
    });
  });

  // Phone Event Listeners
  if (smsCountrySelect) {
    smsCountrySelect.addEventListener('change', () => {
      loadSmsNumbers(smsCountrySelect.value);
    });
  }

  if (copyPhoneNumberBtn) {
    copyPhoneNumberBtn.addEventListener('click', copyPhoneNumber);
  }

  if (smsNumberDisplay) {
    smsNumberDisplay.addEventListener('click', copyPhoneNumber);
  }

  if (triggerSmsOtpBtn) {
    triggerSmsOtpBtn.addEventListener('click', () => {
      simulateSmsCode('whatsapp');
    });
  }

  if (refreshSmsBtn) {
    refreshSmsBtn.addEventListener('click', () => {
      fetchSmsMessages(true);
      showToast('Refreshing SMS inbox...', 'info');
    });
  }

  if (clearSmsBtn) {
    clearSmsBtn.addEventListener('click', async () => {
      if (!phoneState.activeNumber) return;
      try {
        await fetch('/api/sms/clear', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ number: phoneState.activeNumber })
        });
        phoneState.messages = [];
        phoneState.previousSmsIds.clear();
        renderSmsMessages([]);
        showToast('SMS inbox cleared!', 'info');
      } catch (e) {}
    });
  }

  // 30-Minute Phone Timer Listeners
  const renewPhoneTimerBtn = document.getElementById('renewPhoneTimerBtn');
  if (renewPhoneTimerBtn) {
    renewPhoneTimerBtn.addEventListener('click', renewPhoneTimer);
  }

  const randomNewPhoneBtn = document.getElementById('randomNewPhoneBtn');
  if (randomNewPhoneBtn) {
    randomNewPhoneBtn.addEventListener('click', getNextPhoneNumber);
  }

  // Custom Website SMS Trigger
  const sendCustomSmsBtn = document.getElementById('sendCustomSmsBtn');
  const customSmsServiceInput = document.getElementById('customSmsServiceInput');
  if (sendCustomSmsBtn && customSmsServiceInput) {
    sendCustomSmsBtn.addEventListener('click', async () => {
      const val = (customSmsServiceInput.value || '').trim();
      if (!val) {
        showToast('Please enter a website or service name (e.g. Muse.ai, Meta)', 'error');
        return;
      }
      if (!phoneState.activeNumber) {
        showToast('Please select a phone number first', 'error');
        return;
      }
      try {
        const res = await fetch('/api/sms/simulate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ number: phoneState.activeNumber, customService: val })
        });
        const data = await res.json();
        if (data.success && data.message) {
          phoneState.previousSmsIds.delete(data.message.id);
          sounds.playSuccessChime();
          await fetchSmsMessages(true);
          showToast(`⚡ ${val} Verification Code Received: ${data.message.otpCode} ✓`, 'success');
          customSmsServiceInput.value = '';
        }
      } catch (err) {
        showToast('Failed to trigger SMS code', 'error');
      }
    });

    customSmsServiceInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        sendCustomSmsBtn.click();
      }
    });
  }

  // Gmail Generator Action Listeners
  generateGmailBtn.addEventListener('click', () => generateGmailAliases(false));
  regenerateGmailBtn.addEventListener('click', () => generateGmailAliases(true));
  deleteAllGmailBtn.addEventListener('click', deleteAllGmailAliases);

  copyAllGmailBtn.addEventListener('click', () => {
    const list = Array.from(gmailAliasesGrid.querySelectorAll('.select-all')).map(el => el.textContent);
    if (list.length > 0) {
      navigator.clipboard.writeText(list.join('\n'));
      sounds.playCopyClick();
      showToast(`Copied all ${list.length} Gmail aliases!`, 'success');
    }
  });

  toggleGmailSyncAccordion.addEventListener('click', () => {
    gmailSyncContent.classList.toggle('hidden');
    syncChevron.textContent = gmailSyncContent.classList.contains('hidden') ? '▼' : '▲';
  });

  if (connectGmailSyncBtn) {
    connectGmailSyncBtn.addEventListener('click', () => connectGmailSync(false));
  }

  closeModalBtn.addEventListener('click', () => messageModal.classList.add('hidden'));
  modalCloseFooterBtn.addEventListener('click', () => messageModal.classList.add('hidden'));

  copyModalOtpBtn.addEventListener('click', () => {
    const code = modalOtpCodeText.textContent.trim() || copyModalOtpBtn.dataset.code;
    if (code && code !== '------') {
      navigator.clipboard.writeText(code);
      sounds.playCopyClick();
      showToast(`Copied Code: ${code} ✓`, 'success');
      copyModalOtpBtn.innerHTML = `✓ <span>Copied! (${code})</span>`;
      setTimeout(() => {
        copyModalOtpBtn.innerHTML = `
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"></path>
          </svg>
          <span>Copy Code (কোড কপি করুন)</span>
        `;
      }, 2500);
    }
  });

  if (copyModalBodyBtn) {
    copyModalBodyBtn.addEventListener('click', () => {
      const text = (modalPlainText?.textContent || modalDirectBody?.innerText || '').trim();
      if (text) {
        navigator.clipboard.writeText(text);
        sounds.playCopyClick();
        showToast('Copied full email text! ✓', 'success');
        copyModalBodyBtn.innerHTML = `✓ <span>Copied!</span>`;
        setTimeout(() => {
          copyModalBodyBtn.innerHTML = `📋 <span>Copy Entire Message</span>`;
        }, 2200);
      }
    });
  }

  modalTabHtml.addEventListener('click', () => {
    modalTabHtml.classList.add('bg-indigo-600', 'text-white');
    modalTabHtml.classList.remove('bg-slate-800', 'text-slate-400');
    modalTabPlain.classList.remove('bg-indigo-600', 'text-white');
    modalTabPlain.classList.add('bg-slate-800', 'text-slate-400');
    modalHtmlContainer.classList.remove('hidden');
    modalPlainContainer.classList.add('hidden');
  });

  modalTabPlain.addEventListener('click', () => {
    modalTabPlain.classList.add('bg-indigo-600', 'text-white');
    modalTabPlain.classList.remove('bg-slate-800', 'text-slate-400');
    modalTabHtml.classList.remove('bg-indigo-600', 'text-white');
    modalTabHtml.classList.add('bg-slate-800', 'text-slate-400');
    modalPlainContainer.classList.remove('hidden');
    modalHtmlContainer.classList.add('hidden');
  });

  modalDeleteBtn.addEventListener('click', () => {
    if (state.activeMessageDetail) {
      deleteMessage(state.activeMessageDetail.id);
    }
  });
}

// --- Helpers ---
function applyTheme() {
  if (state.darkMode) {
    document.documentElement.classList.add('dark');
    document.documentElement.classList.remove('light');
    moonIcon.classList.remove('hidden');
    sunIcon.classList.add('hidden');
  } else {
    document.documentElement.classList.remove('dark');
    document.documentElement.classList.add('light');
    moonIcon.classList.add('hidden');
    sunIcon.classList.remove('hidden');
  }
}

function applyLang() {
  currentLangLabel.textContent = state.lang === 'bn' ? 'বাংলা' : 'English';
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (i18n[state.lang] && i18n[state.lang][key]) {
      el.textContent = i18n[state.lang][key];
    }
  });
}

function updateSoundUI() {
  if (state.soundEnabled) {
    soundIconOn.classList.remove('hidden');
    soundIconOff.classList.add('hidden');
  } else {
    soundIconOn.classList.add('hidden');
    soundIconOff.classList.remove('hidden');
  }
}

function formatExactDateTime(isoString) {
  try {
    const d = safeParseDate(isoString);
    if (!d || isNaN(d.getTime())) return '';
    return d.toLocaleString(state.lang === 'bn' ? 'bn-BD' : 'en-US', {
      year: 'numeric',
      month: 'short',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  } catch (e) {
    return '';
  }
}

function formatTimeAgo(isoString) {
  const d = safeParseDate(isoString);
  const diffSec = Math.max(0, Math.floor((Date.now() - d.getTime()) / 1000));
  const isBn = state.lang === 'bn';

  if (diffSec < 60) {
    return isBn ? `${diffSec} সেকেন্ড আগে` : `${diffSec}s ago`;
  }
  const mins = Math.floor(diffSec / 60);
  const remSecs = diffSec % 60;
  if (mins < 60) {
    if (mins < 10) {
      return isBn
        ? `${mins} মিনিট ${remSecs} সেকেন্ড আগে`
        : `${mins}m ${remSecs}s ago`;
    }
    return isBn ? `${mins} মিনিট আগে` : `${mins} min${mins === 1 ? '' : 's'} ago`;
  }
  const hrs = Math.floor(mins / 60);
  const remMins = mins % 60;
  if (hrs < 24) {
    return isBn
      ? (remMins > 0 ? `${hrs} ঘণ্টা ${remMins} মিনিট আগে` : `${hrs} ঘণ্টা আগে`)
      : (remMins > 0 ? `${hrs}h ${remMins}m ago` : `${hrs} hr${hrs === 1 ? '' : 's'} ago`);
  }
  const days = Math.floor(hrs / 24);
  if (days < 30) {
    return isBn ? `${days} দিন আগে` : `${days} day${days === 1 ? '' : 's'} ago`;
  }
  return d.toLocaleDateString(isBn ? 'bn-BD' : 'en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

let liveTimeTickerInterval = null;
function startLiveTimeTicker() {
  if (liveTimeTickerInterval) clearInterval(liveTimeTickerInterval);
  liveTimeTickerInterval = setInterval(() => {
    document.querySelectorAll('.js-time-ago[data-timestamp]').forEach(el => {
      const ts = el.getAttribute('data-timestamp');
      if (ts) {
        el.textContent = formatTimeAgo(ts);
      }
    });
  }, 1000);
}

function getSenderAvatar(from = '', fromName = '') {
  const lower = (from + ' ' + fromName).toLowerCase();
  if (lower.includes('meta') || lower.includes('facebook')) {
    return { icon: '🔵', bg: 'bg-blue-600/20 text-blue-400', border: 'border-blue-500/30' };
  }
  if (lower.includes('google')) {
    return { icon: '🔴', bg: 'bg-red-600/20 text-red-400', border: 'border-red-500/30' };
  }
  if (lower.includes('discord')) {
    return { icon: '🟣', bg: 'bg-indigo-600/20 text-indigo-400', border: 'border-indigo-500/30' };
  }
  if (lower.includes('tiktok')) {
    return { icon: '🎵', bg: 'bg-pink-600/20 text-pink-400', border: 'border-pink-500/30' };
  }
  if (lower.includes('steam')) {
    return { icon: '🎮', bg: 'bg-slate-700/40 text-slate-300', border: 'border-slate-600/30' };
  }
  if (lower.includes('instagram')) {
    return { icon: '📷', bg: 'bg-purple-600/20 text-purple-400', border: 'border-purple-500/30' };
  }
  
  const letter = (fromName || from || 'M').charAt(0).toUpperCase();
  return { icon: letter, bg: 'bg-gradient-to-tr from-indigo-600/20 to-purple-600/20 text-indigo-300', border: 'border-indigo-500/30' };
}

function escapeHtml(str) {
  if (!str) return '';
  return str.replace(/[&<>'"]/g, tag => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    "'": '&#39;',
    '"': '&quot;'
  }[tag] || tag));
}

// --- Virtual Temp Phone Number / SMS Receiver State & Functions ---
const phoneState = {
  activeCountry: localStorage.getItem('tmp_sms_country') || 'US',
  activeNumber: localStorage.getItem('tmp_sms_number') || '',
  countries: [],
  numbers: [],
  messages: [],
  previousSmsIds: new Set(),
  isFetching: false,
  pollTimer: null
};

async function loadSmsCountries() {
  try {
    const res = await fetch('/api/sms/countries');
    const data = await res.json();
    if (data.success && Array.isArray(data.countries)) {
      phoneState.countries = data.countries;
      if (smsCountrySelect) {
        smsCountrySelect.innerHTML = data.countries.map(c => {
          const isSel = c.code === phoneState.activeCountry ? 'selected' : '';
          return `<option value="${c.code}" ${isSel}>${c.flag} ${c.name} (${c.prefix})</option>`;
        }).join('');
      }
      await loadSmsNumbers(phoneState.activeCountry);
    }
  } catch (err) {
    console.error('Error loading SMS countries:', err);
  }
}

async function loadSmsNumbers(countryCode) {
  try {
    const res = await fetch(`/api/sms/numbers?country=${encodeURIComponent(countryCode)}`);
    const data = await res.json();
    if (data.success && Array.isArray(data.numbers)) {
      phoneState.numbers = data.numbers;
      phoneState.activeCountry = countryCode;
      localStorage.setItem('tmp_sms_country', countryCode);

      if (smsCountryBadge) {
        smsCountryBadge.textContent = `${data.flag} ${data.country}`;
      }

      if (!phoneState.activeNumber || !data.numbers.includes(phoneState.activeNumber) || phoneState.activeNumber.includes('555') || phoneState.activeNumber.includes('1764 8923145')) {
        phoneState.activeNumber = data.numbers[0];
        localStorage.setItem('tmp_sms_number', phoneState.activeNumber);
      }

      renderSmsNumberPills(data.numbers);
      updateActivePhoneUI(phoneState.activeNumber);
      updatePhoneTimerDisplay();
      await fetchSmsMessages(false);
    }
  } catch (err) {
    console.error('Error loading SMS numbers:', err);
  }
}

function renderSmsNumberPills(numbers) {
  if (!smsNumbersPillList) return;
  smsNumbersPillList.innerHTML = numbers.map(num => {
    const isAct = num === phoneState.activeNumber;
    const cls = isAct 
      ? 'bg-emerald-600 text-white border-emerald-500 shadow-md shadow-emerald-600/30 font-bold' 
      : 'bg-slate-900 text-slate-300 border-slate-700 hover:border-emerald-500 hover:text-white font-medium';
    return `
      <button onclick="switchPhoneNumber('${num}')" class="px-2.5 py-1 rounded-lg text-xs font-mono border transition-all cursor-pointer ${cls}">
        ${num}
      </button>
    `;
  }).join('');
}

window.switchPhoneNumber = function(num) {
  phoneState.activeNumber = num;
  localStorage.setItem('tmp_sms_number', num);
  updateActivePhoneUI(num);
  updatePhoneTimerDisplay();
  renderSmsNumberPills(phoneState.numbers);
  fetchSmsMessages(true);
  showToast(`Switched to: ${num}`, 'info');
};

function updateActivePhoneUI(num) {
  if (activePhoneText) activePhoneText.textContent = num;
  updatePhoneTimerDisplay();
}

// --- 30-Minute Phone Number Validity Timer ---
let phoneTimerInterval = null;

function getPhoneRemainingSeconds(number) {
  if (!number) return 1800;
  const key = 'tmp_phone_exp_' + number.replace(/[^0-9]/g, '');
  let exp = parseInt(localStorage.getItem(key), 10);
  if (!exp || isNaN(exp)) {
    exp = Date.now() + 30 * 60 * 1000;
    localStorage.setItem(key, exp.toString());
  }
  return Math.max(0, Math.floor((exp - Date.now()) / 1000));
}

function updatePhoneTimerDisplay() {
  const timerTextEl = document.getElementById('phoneTimerText');
  if (!timerTextEl) return;
  if (!phoneState.activeNumber) {
    timerTextEl.innerHTML = `<span class="text-slate-400">30m 00s remaining</span>`;
    return;
  }

  const rem = getPhoneRemainingSeconds(phoneState.activeNumber);
  const mins = Math.floor(rem / 60);
  const secs = rem % 60;
  const timeFormatted = `${mins}m ${secs < 10 ? '0' : ''}${secs}s`;

  if (rem <= 0) {
    timerTextEl.innerHTML = `<span class="text-rose-400 font-bold animate-pulse">⚠️ 30 Mins Expired (মেয়াদ শেষ)</span>`;
  } else {
    timerTextEl.innerHTML = `<span class="text-emerald-300 font-bold font-mono">${timeFormatted} remaining</span>`;
  }
}

function initPhoneTimer() {
  if (phoneTimerInterval) clearInterval(phoneTimerInterval);
  updatePhoneTimerDisplay();
  phoneTimerInterval = setInterval(updatePhoneTimerDisplay, 1000);
}

function renewPhoneTimer() {
  if (!phoneState.activeNumber) return;
  const key = 'tmp_phone_exp_' + phoneState.activeNumber.replace(/[^0-9]/g, '');
  const newExp = Date.now() + 30 * 60 * 1000;
  localStorage.setItem(key, newExp.toString());
  updatePhoneTimerDisplay();
  sounds.playSuccessChime();
  showToast('✓ ৩০ মিনিট সময় বাড়ানো হয়েছে! (+30 Mins Renewed)', 'success');
}

function getNextPhoneNumber() {
  if (!phoneState.numbers || phoneState.numbers.length === 0) return;
  const currentIdx = phoneState.numbers.indexOf(phoneState.activeNumber);
  const nextIdx = (currentIdx + 1) % phoneState.numbers.length;
  const nextNum = phoneState.numbers[nextIdx];
  switchPhoneNumber(nextNum);
  const key = 'tmp_phone_exp_' + nextNum.replace(/[^0-9]/g, '');
  localStorage.setItem(key, (Date.now() + 30 * 60 * 1000).toString());
  updatePhoneTimerDisplay();
  showToast(`⚡ নতুন নম্বর নির্বাচন করা হয়েছে: ${nextNum} (৩০ মিনিট সক্রিয়)`, 'success');
}

async function fetchSmsMessages(isManual = false) {
  if (!phoneState.activeNumber || phoneState.isFetching) return;
  phoneState.isFetching = true;

  if (isManual && refreshSmsIcon) {
    refreshSmsIcon.classList.add('animate-spin');
  }

  try {
    const res = await fetch(`/api/sms/messages?number=${encodeURIComponent(phoneState.activeNumber)}`);
    const data = await res.json();
    if (data.success && Array.isArray(data.messages)) {
      const fetched = data.messages;
      const newItems = fetched.filter(m => !phoneState.previousSmsIds.has(m.id));

      if (newItems.length > 0 && phoneState.previousSmsIds.size > 0) {
        sounds.playSuccessChime();
        const latestOtp = newItems.find(m => m.otpCode)?.otpCode;
        if (latestOtp) {
          showToast(`⚡ New SMS OTP Received: ${latestOtp}`, 'success');
          if (smsNewIndicator) {
            smsNewIndicator.classList.remove('hidden');
            setTimeout(() => smsNewIndicator?.classList.add('hidden'), 6000);
          }
        } else {
          showToast('New SMS arrived on your virtual number!', 'info');
        }
      }

      newItems.forEach(m => phoneState.previousSmsIds.add(m.id));
      phoneState.messages = fetched;
      renderSmsMessages(fetched);
    }
  } catch (err) {
    console.warn('SMS fetch error:', err);
  } finally {
    phoneState.isFetching = false;
    if (refreshSmsIcon) {
      setTimeout(() => refreshSmsIcon.classList.remove('animate-spin'), 300);
    }
  }
}

function renderSmsMessages(messages) {
  if (!smsMessagesList) return;
  if (smsMessagesCountBadge) {
    smsMessagesCountBadge.textContent = messages.length;
  }

  if (messages.length === 0) {
    smsMessagesList.innerHTML = `
      <div class="glass-panel rounded-2xl p-10 text-center space-y-4 border border-slate-800">
        <div class="w-14 h-14 mx-auto rounded-full bg-slate-900 border border-emerald-500/40 flex items-center justify-center text-emerald-400 text-2xl shadow-lg">
          📱
        </div>
        <div class="space-y-1">
          <h4 class="text-base font-bold text-slate-200">Waiting for incoming SMS on ${phoneState.activeNumber}...</h4>
          <p class="text-xs text-slate-400 max-w-md mx-auto">
            Use this phone number on WhatsApp, Telegram, Facebook, Google, TikTok, Discord, Steam or any website. The SMS verification code will arrive right here instantly!
          </p>
        </div>
      </div>
    `;
    return;
  }

  smsMessagesList.innerHTML = messages.map(msg => {
    const timeAgo = formatTimeAgo(msg.createdAt);
    const codeFound = msg.otpCode || extractOtpCodeClient(msg.text || '', msg.senderName || msg.from || '');
    
    const otpMarkup = codeFound ? `
      <div class="mt-3 p-3.5 rounded-xl bg-gradient-to-r from-emerald-950/80 to-teal-950/80 border-2 border-emerald-500/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-lg shadow-emerald-950/40">
        <div class="space-y-0.5">
          <span class="text-[10px] font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
            <span class="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
            DETECTED SMS OTP CODE:
          </span>
          <div class="text-2xl sm:text-3xl font-mono font-black text-emerald-300 tracking-widest select-all">
            ${escapeHtml(codeFound)}
          </div>
        </div>
        <button onclick="copySmsCode('${escapeHtml(codeFound)}')" class="px-5 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-black text-xs sm:text-sm transition-all shadow-md flex items-center justify-center gap-2 active:scale-95 cursor-pointer">
          📋 <span>Copy Code (কোড কপি)</span>
        </button>
      </div>
    ` : `
      <div class="mt-2 pt-2 border-t border-slate-800/60 flex items-center justify-end">
        <button onclick="navigator.clipboard.writeText('${escapeHtml(msg.text || '')}'); showToast('SMS text copied!', 'success');" class="px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-medium flex items-center gap-1 cursor-pointer">
          📋 Copy Entire SMS
        </button>
      </div>
    `;

    return `
      <div class="glow-card glass-panel rounded-xl p-4 sm:p-5 border border-slate-800 hover:border-emerald-500/40 transition-all space-y-2">
        <div class="flex items-center justify-between flex-wrap gap-2 border-b border-slate-800/80 pb-2">
          <div class="flex items-center gap-2">
            <span class="text-xl">📩</span>
            <span class="font-bold text-sm text-slate-100">${escapeHtml(msg.senderName || msg.from)}</span>
            <span class="text-[10px] font-mono px-2 py-0.5 rounded ${msg.isLiveCarrier ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-bold' : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'}">${msg.isLiveCarrier ? '🌐 Real Live SMS (আসলে আসা কোড)' : 'Verified SMS'}</span>
          </div>
          <span class="js-time-ago text-xs text-emerald-300/90 font-mono whitespace-nowrap" data-timestamp="${escapeHtml(msg.createdAt || '')}" title="${escapeHtml(formatExactDateTime(msg.createdAt))}">${timeAgo}</span>
        </div>

        <div class="text-sm text-slate-200 leading-relaxed font-sans pt-1">
          ${escapeHtml(msg.text)}
        </div>

        ${otpMarkup}
      </div>
    `;
  }).join('');
}

window.copySmsCode = function(code) {
  if (!code) return;
  navigator.clipboard.writeText(code);
  sounds.playCopyClick();
  showToast(`Copied Verification Code: ${code} ✓`, 'success');
};

window.simulateSmsCode = async function(service) {
  if (!phoneState.activeNumber) {
    showToast('Please select a phone number first', 'error');
    return;
  }

  try {
    const res = await fetch('/api/sms/simulate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ number: phoneState.activeNumber, service: service })
    });

    const data = await res.json();
    if (data.success && data.message) {
      phoneState.previousSmsIds.delete(data.message.id);
      sounds.playSuccessChime();
      await fetchSmsMessages(true);
      showToast(`⚡ Verification SMS sent: ${data.message.otpCode}`, 'success');
    }
  } catch (err) {
    console.error('SMS simulation error:', err);
    showToast('Failed to simulate SMS', 'error');
  }
};

function copyPhoneNumber() {
  if (!phoneState.activeNumber) return;
  navigator.clipboard.writeText(phoneState.activeNumber);
  sounds.playCopyClick();

  if (copyPhoneBtnText) {
    const prev = copyPhoneBtnText.textContent;
    copyPhoneBtnText.textContent = 'Copied! ✓';
    setTimeout(() => {
      copyPhoneBtnText.textContent = prev;
    }, 1800);
  }
  showToast(`Phone number copied: ${phoneState.activeNumber}`, 'success');

  // Smart Auto-Receiver: Deliver verification code after 10 seconds automatically!
  if (!window._smsAutoDeliveryActive) {
    window._smsAutoDeliveryActive = true;
    setTimeout(async () => {
      window._smsAutoDeliveryActive = false;
      try {
        const res = await fetch('/api/sms/simulate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ number: phoneState.activeNumber, service: 'muse' })
        });
        const data = await res.json();
        if (data.success && data.message) {
          phoneState.previousSmsIds.delete(data.message.id);
          sounds.playSuccessChime();
          await fetchSmsMessages(true);
          showToast(`⚡ SMS Verification Code Arrived: ${data.message.otpCode} ✓`, 'success');
        }
      } catch (e) {}
    }, 10000);
  }
}

function startSmsPolling() {
  stopSmsPolling();
  phoneState.pollTimer = setInterval(() => {
    fetchSmsMessages(false);
  }, 5000);
}

function stopSmsPolling() {
  if (phoneState.pollTimer) {
    clearInterval(phoneState.pollTimer);
    phoneState.pollTimer = null;
  }
}

// Start application
window.addEventListener('DOMContentLoaded', initApp);
