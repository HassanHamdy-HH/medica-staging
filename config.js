// ============================================================
//  STAGING — نسخة تجريبية منفصلة تمامًا عن الموقع الحقيقي
//  مشروع Firebase: medica-staging-82488 (مش medica-store-65d6c)
//  أي طلب هنا تجريبي ومفيش فلوس حقيقية بتتحرك.
// ============================================================
window.MEDICA_ENV = 'staging';
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyAZ8DNoUJgnja0uymLiCQRmrwlBTtDuUfk",
  authDomain: "medica-staging-82488.firebaseapp.com",
  projectId: "medica-staging-82488",
  storageBucket: "medica-staging-82488.firebasestorage.app",
  messagingSenderId: "906402570285",
  appId: "1:906402570285:web:d3a06dec89c007f77c98a4"
};
// شريط ثابت فوق الصفحة علشان محدش يخلط بينها وبين الموقع الحقيقي
document.addEventListener('DOMContentLoaded', () => {
  const b = document.createElement('div');
  b.id = 'staging-banner';
  b.textContent = 'STAGING · نسخة تجريبية، مش الموقع الحقيقي';
  b.setAttribute('style', 'position:fixed;left:0;right:0;bottom:0;z-index:99999;background:#b45309;color:#fff;font:600 12px/1.6 system-ui,sans-serif;text-align:center;padding:2px 8px;pointer-events:none;opacity:.92');
  document.body.appendChild(b);
  document.title = '[STAGING] ' + document.title;
});
