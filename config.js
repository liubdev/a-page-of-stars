// Personalize the page here. Copy this file and edit the date and stories.
window.LOVE_CONFIG = {
  // ISO date/time with timezone, e.g. '2024-05-20T13:14:00+08:00'
  togetherSince: '2026-02-12T00:00:00+08:00',
  // Optional background image URL. Use an image you have permission to publish.
  photoUrl: 'https://images.unsplash.com/photo-1581012772199-6422d561245a?q=80&w=1920',
  // Optional: a shared title overrides the locale-specific title.
  title: '',
  // Edit the text in each language. stories can be added or removed independently.
  translations: {
    'zh-CN': {
      pageTitle: '给你的一页星河', languageLabel: '语言', wake: '点击唤醒你的宇宙', counter: '我们在一起', yes: '愿意', no: '再想想', units: ['天', '时', '分', '秒'],
      lines: ['在万千星辰中，我找到了属于我的那束光。', '从遇见你的那天起，平凡的日子也闪闪发亮。', '愿我们一起，把往后的日子过成星河。'],
      quotes: ['你是我平凡生活里的浪漫。', '和你一起，哪里都是好时光。'],
      stories: [
        { date: '2026.02.12', text: '第一次遇见你，故事从这里开始。' },
        { date: '2026.02.17', text: '那天许下的愿望，后来有了你的名字。' },
        { date: '每一天', text: '想和你一起，认真生活，也浪漫虚度。' }
      ], dateError: '请检查 config.js 中的日期格式。'
    },
    en: {
      pageTitle: 'A Page of Stars', languageLabel: 'Language', wake: 'Tap to wake the stars', counter: 'Together for', yes: 'YES', no: 'NOT YET', units: ['d', 'h', 'm', 's'],
      lines: ['Among all the stars, I found my favorite light.', 'Since the day we met, ordinary moments have begun to glow.', 'Let’s turn all the days ahead into our own little universe.'],
      quotes: ['You make the ordinary feel like magic.', 'Anywhere is lovely when I’m with you.'],
      stories: [
        { date: '2026.02.12', text: 'The day we met. Our story began here.' },
        { date: '2026.02.17', text: 'A wish I made that day started to sound like your name.' },
        { date: 'EVERY DAY', text: 'Here’s to living, laughing, and happily wasting time together.' }
      ], dateError: 'Please check the date format in config.js.'
    },
    ja: {
      pageTitle: '星空をあなたへ', languageLabel: '言語', wake: '星空をひらく', counter: '一緒に過ごした時間', yes: 'はい', no: 'まだ', units: ['日', '時間', '分', '秒'],
      lines: ['数えきれない星の中から、あなたという光を見つけました。', '出会った日から、何気ない毎日も輝きはじめました。', 'これからの日々を、ふたりだけの星空にしよう。'],
      quotes: ['あなたがいるだけで、いつもの毎日が特別になる。', 'あなたと一緒なら、どこだって好きな場所。'],
      stories: [
        { date: '2026.02.12', text: '初めて出会った日。ここから物語が始まりました。' },
        { date: '2026.02.17', text: 'あの日の願いには、いつの間にかあなたがいました。' },
        { date: '毎日', text: '一緒に笑って、暮らして、のんびり過ごそう。' }
      ], dateError: 'config.js の日付形式を確認してください。'
    },
    ko: {
      pageTitle: '너에게 보내는 별빛', languageLabel: '언어', wake: '별빛을 깨워 보세요', counter: '함께한 시간', yes: '좋아요', no: '아직요', units: ['일', '시간', '분', '초'],
      lines: ['수많은 별 가운데서 너라는 빛을 찾았어.', '너를 만난 뒤로 평범한 하루도 반짝이기 시작했어.', '앞으로의 날들을 우리만의 작은 우주로 만들어 가자.'],
      quotes: ['너와 함께라면 평범한 순간도 마법 같아.', '네가 있는 곳이 내가 가장 좋아하는 곳이야.'],
      stories: [
        { date: '2026.02.12', text: '처음 만난 날, 우리의 이야기가 시작됐어.' },
        { date: '2026.02.17', text: '그날의 소원은 어느새 너를 닮아 있었어.' },
        { date: '매일', text: '함께 웃고 살아가며 느긋한 시간도 보내자.' }
      ], dateError: 'config.js의 날짜 형식을 확인해 주세요.'
    },
    fr: {
      pageTitle: 'Une page d’étoiles', languageLabel: 'Langue', wake: 'Réveille les étoiles', counter: 'Ensemble depuis', yes: 'OUI', no: 'PAS ENCORE', units: ['j', 'h', 'min', 's'],
      lines: ['Parmi toutes les étoiles, j’ai trouvé ma lumière préférée.', 'Depuis notre rencontre, les instants ordinaires brillent davantage.', 'Faisons des jours à venir notre petit univers.'],
      quotes: ['Avec toi, le quotidien devient magique.', 'À tes côtés, partout est le bon endroit.'],
      stories: [
        { date: '12.02.2026', text: 'Le jour de notre rencontre. Notre histoire a commencé ici.' },
        { date: '17.02.2026', text: 'Mon vœu de ce jour-là a fini par porter ton nom.' },
        { date: 'CHAQUE JOUR', text: 'À la joie de vivre, rire et perdre le temps ensemble.' }
      ], dateError: 'Vérifie le format de date dans config.js.'
    },
    de: {
      pageTitle: 'Eine Seite voller Sterne', languageLabel: 'Sprache', wake: 'Wecke die Sterne', counter: 'Zusammen seit', yes: 'JA', no: 'NOCH NICHT', units: ['T', 'Std', 'Min', 'Sek'],
      lines: ['Unter all den Sternen habe ich mein Lieblingslicht gefunden.', 'Seit unserem Kennenlernen leuchten selbst gewöhnliche Tage.', 'Machen wir aus den kommenden Tagen unser kleines Universum.'],
      quotes: ['Mit dir wird selbst der Alltag magisch.', 'Mit dir ist jeder Ort ein Lieblingsort.'],
      stories: [
        { date: '12.02.2026', text: 'Der Tag, an dem wir uns trafen. Hier begann unsere Geschichte.' },
        { date: '17.02.2026', text: 'Mein Wunsch von damals klang irgendwann nach deinem Namen.' },
        { date: 'JEDEN TAG', text: 'Aufs gemeinsame Leben, Lachen und gemütliche Zeitvertrödeln.' }
      ], dateError: 'Bitte prüfe das Datumsformat in config.js.'
    }
  }
};
