import type { AppLanguage } from '../types';

export interface Translations {
  appName: string;
  nav: {
    dashboard: string;
    packages: string;
    exchange: string;
    tasks: string;
    hashtags: string;
    account: string;
  };
  header: {
    points: string;
    switchLang: string;
    lightMode: string;
    darkMode: string;
    safetySettings: string;
  };
  dashboard: {
    title: string;
    subtitle: string;
    logFollowersBtn: string;
    overall100k: string;
    activeTarget: string;
    remainingToTarget: string;
    remainingTo100k: string;
    currentFollowers: string;
    newGained7d: string;
    dailyAvg: string;
    retentionRate: string;
    growthChartTitle: string;
    growthChartSub: string;
    gainedLabel: string;
    unfollowedLabel: string;
    netLabel: string;
    honestyTitle: string;
    honestyBody: string;
    nextActionsTitle: string;
    viewAllTasks: string;
    openExchange: string;
    logModalTitle: string;
    logGainedInput: string;
    logUnfollowedInput: string;
    logReelsInput: string;
    saveEntry: string;
    cancel: string;
    heroTag: string;
    targetReachNote: string;
  };
  packages: {
    title: string;
    subtitle: string;
    regionalTitle: string;
    regionalSub: string;
    selectState: string;
    selectLanguage: string;
    selectNiche: string;
    saveTargeting: string;
    savedToast: string;
    activeLabel: string;
    activateBtn: string;
    reachedLabel: string;
    estTimeline: string;
    dailyPace: string;
    reelsWeekly: string;
    bonusPoints: string;
    retentionDisclaimer: string;
  };
  exchange: {
    title: string;
    subtitle: string;
    tabCommunity: string;
    tabReels: string;
    tabPromote: string;
    dailyLimitLabel: string;
    allStates: string;
    allLanguages: string;
    allNiches: string;
    followEarn: string;
    following: string;
    limitReached: string;
    demoNote: string;
    watchEngage: string;
    engaged: string;
    promoteReelTitle: string;
    promoteReelSub: string;
    reelTitleLabel: string;
    reelHookLabel: string;
    reelViewsLabel: string;
    promoteReelBtn: string;
    promoteProfileTitle: string;
    promoteProfileSub: string;
    promoteProfileBtn: string;
    insufficientPoints: string;
    alreadyListed: string;
    costLabel: string;
  };
  tasks: {
    title: string;
    subtitle: string;
    rewardBalance: string;
    streakLabel: string;
    days: string;
    completedOf: string;
    claimBtn: string;
    completedLabel: string;
    resetDayBtn: string;
    ledgerTitle: string;
    ledgerEmpty: string;
    colActivity: string;
    colDate: string;
    colPoints: string;
  };
  hashtags: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    composerTitle: string;
    composerEmpty: string;
    copyBtn: string;
    copied: string;
    saveSetBtn: string;
    setNamePlaceholder: string;
    clearBtn: string;
    addAllPack: string;
    optimalNote: string;
    savedSetsTitle: string;
    deleteSet: string;
    loadSet: string;
    noResults: string;
  };
  account: {
    title: string;
    subtitle: string;
    handleLabel: string;
    nameLabel: string;
    bioLabel: string;
    saveProfile: string;
    saved: string;
    zeroPasswordTitle: string;
    zeroPasswordBody: string;
    apiModeTitle: string;
    apiModeHandle: string;
    apiModeHandleDesc: string;
    apiModeOauth: string;
    apiModeOauthDesc: string;
    policyChecklist: string[];
    resetAllData: string;
    close: string;
    appearance: string;
    appLanguage: string;
  };
}

export const TRANSLATIONS: Record<AppLanguage, Translations> = {
  en: {
    appName: 'IndiaBoost 100K',
    nav: {
      dashboard: 'Dashboard',
      packages: 'Packages',
      exchange: 'Exchange',
      tasks: 'Tasks',
      hashtags: 'Hashtags',
      account: 'Profile & Safety',
    },
    header: {
      points: 'pts',
      switchLang: 'हिंदी',
      lightMode: 'Light',
      darkMode: 'Dark',
      safetySettings: 'Profile & Safety',
    },
    dashboard: {
      title: 'Organic Growth Overview',
      subtitle: 'Real Indian audience tracking, retention health, and daily progress toward 100K followers.',
      logFollowersBtn: 'Log Daily Stats',
      overall100k: 'Progress to 100K',
      activeTarget: 'Active Target',
      remainingToTarget: 'to target',
      remainingTo100k: 'to 100K',
      currentFollowers: 'Current Followers',
      newGained7d: 'New Gained (7d)',
      dailyAvg: 'Daily Net Avg',
      retentionRate: 'Audience Retention',
      growthChartTitle: 'Daily Follower Movement',
      growthChartSub: 'Compare voluntary new follows against natural unfollows.',
      gainedLabel: 'New Follows',
      unfollowedLabel: 'Unfollowed',
      netLabel: 'Net Change',
      honestyTitle: 'Authentic Retention Note',
      honestyBody: 'We never promise 100% permanent followers. Real Instagram users choose who to keep following—track unfollow trends here and focus on engaging Reels to keep retention high.',
      nextActionsTitle: 'Today’s Priority Actions',
      viewAllTasks: 'All Daily Tasks',
      openExchange: 'Open Exchange',
      logModalTitle: 'Log Today’s Instagram Stats',
      logGainedInput: 'New followers gained today',
      logUnfollowedInput: 'Unfollows today',
      logReelsInput: 'Reels published today',
      saveEntry: 'Save Entry',
      cancel: 'Cancel',
      heroTag: 'Zero-Password Organic Growth',
      targetReachNote: 'Healthy pace for long-term Indian audience retention',
    },
    packages: {
      title: 'Follower Growth Packages',
      subtitle: 'Pick your active milestone from 1K up to 100K and set your target Indian state and language.',
      regionalTitle: 'Indian Audience Targeting',
      regionalSub: 'Choose which state, language, and niche communities to prioritize across Exchange and Hashtags.',
      selectState: 'Preferred State / UT',
      selectLanguage: 'Preferred Language',
      selectNiche: 'Content Niche',
      saveTargeting: 'Save Targeting',
      savedToast: 'Targeting updated',
      activeLabel: 'Active Target',
      activateBtn: 'Set as Target',
      reachedLabel: 'Milestone Reached',
      estTimeline: 'Est. Timeline',
      dailyPace: 'Healthy Pace',
      reelsWeekly: 'Reels / Week',
      bonusPoints: 'Completion Bonus',
      retentionDisclaimer: 'Organic targets reflect sustainable growth pacing—never bots, fake profiles, or guaranteed permanent counts.',
    },
    exchange: {
      title: 'Organic Community & Reels',
      subtitle: 'Connect voluntarily with real Indian creators, support regional Reels, and promote your profile with reward points.',
      tabCommunity: 'Creator Exchange',
      tabReels: 'Reels Promotion',
      tabPromote: 'Promote Profile',
      dailyLimitLabel: 'Daily Safe Actions',
      allStates: 'All States',
      allLanguages: 'All Languages',
      allNiches: 'All Niches',
      followEarn: 'Follow',
      following: 'Following',
      limitReached: 'Daily limit reached',
      demoNote: 'Community listings shown here are sample regional profiles stored locally on your device. Add your own @handle in Promote Profile to test the workflow.',
      watchEngage: 'Support Reel',
      engaged: 'Supported',
      promoteReelTitle: 'Submit a Reel for Community Discovery',
      promoteReelSub: 'Spend 120 reward points to feature your Reel inside your selected Indian state and language feed.',
      reelTitleLabel: 'Reel title or caption hook',
      reelHookLabel: 'Opening hook style',
      reelViewsLabel: 'Target view goal',
      promoteReelBtn: 'Promote Reel (120 pts)',
      promoteProfileTitle: 'Feature Your Public Profile',
      promoteProfileSub: 'No Instagram password required. Use 150 reward points to list your public @handle for voluntary discovery.',
      promoteProfileBtn: 'List My Profile (150 pts)',
      insufficientPoints: 'Complete daily tasks to earn more points.',
      alreadyListed: 'Your profile is already listed in the community feed.',
      costLabel: 'Cost',
    },
    tasks: {
      title: 'Daily Tasks & Rewards',
      subtitle: 'Build healthy daily Instagram habits, earn reward points, and spend them on organic profile or Reel promotion.',
      rewardBalance: 'Reward Balance',
      streakLabel: 'Active Streak',
      days: 'days',
      completedOf: 'completed today',
      claimBtn: 'Complete & Claim',
      completedLabel: 'Completed',
      resetDayBtn: 'Start Next Day',
      ledgerTitle: 'Points Activity History',
      ledgerEmpty: 'No point transactions yet.',
      colActivity: 'Activity',
      colDate: 'Timestamp',
      colPoints: 'Points',
    },
    hashtags: {
      title: 'Trending Indian Hashtags',
      subtitle: 'Curated packs across Indian states and languages. Mix broad discovery tags with focused local communities.',
      searchPlaceholder: 'Search hashtags, cities, or niches...',
      composerTitle: 'Active Caption Pack',
      composerEmpty: 'Click any hashtag or pack to build your caption list.',
      copyBtn: 'Copy Hashtags',
      copied: 'Copied',
      saveSetBtn: 'Save Pack',
      setNamePlaceholder: 'Pack name (e.g. Weekend Reel)',
      clearBtn: 'Clear',
      addAllPack: 'Add Pack',
      optimalNote: 'Sweet spot: 8–15 relevant tags (Instagram max 30)',
      savedSetsTitle: 'Saved Packs',
      deleteSet: 'Remove',
      loadSet: 'Load',
      noResults: 'No hashtag packs match your current filter.',
    },
    account: {
      title: 'Profile & Security Center',
      subtitle: 'Manage your public handle, app language, theme, and Instagram policy safeguards.',
      handleLabel: 'Public Instagram Handle',
      nameLabel: 'Creator Display Name',
      bioLabel: 'Short Bio (shown in local feed)',
      saveProfile: 'Save Profile',
      saved: 'Saved',
      zeroPasswordTitle: 'Never Enter Your Instagram Password',
      zeroPasswordBody: 'India Followers Booster – 100K will never ask for your Instagram password, login cookies, or OTP. Protect your account by using only public handles or official Meta OAuth.',
      apiModeTitle: 'Connection Method',
      apiModeHandle: 'Public Handle Tracking (Active)',
      apiModeHandleDesc: 'Manually log daily followers and unfollows on-device with zero external account risk.',
      apiModeOauth: 'Official Instagram Graph API (Requires Meta Business Setup)',
      apiModeOauthDesc: 'Production Android builds connect via official Meta OAuth for Business/Creator accounts to read follower insights safely.',
      policyChecklist: [
        'Zero password, OTP, or session-cookie collection anywhere in this app.',
        'No bots, automated mass-following, or fake/inactive follower injections.',
        'Daily safe action limits help keep engagement organic and policy-friendly.',
        'Honest retention tracking—no false guarantees of 100% permanent followers.',
      ],
      resetAllData: 'Reset Demo Data',
      close: 'Close',
      appearance: 'Appearance',
      appLanguage: 'App Language',
    },
  },
  hi: {
    appName: 'IndiaBoost 100K',
    nav: {
      dashboard: 'डैशबोर्ड',
      packages: 'पैकेज',
      exchange: 'एक्सचेंज',
      tasks: 'टास्क',
      hashtags: 'हैशटैग',
      account: 'प्रोफ़ाइल व सुरक्षा',
    },
    header: {
      points: 'अंक',
      switchLang: 'English',
      lightMode: 'लाइट',
      darkMode: 'डार्क',
      safetySettings: 'प्रोफ़ाइल व सुरक्षा',
    },
    dashboard: {
      title: 'ऑर्गेनिक ग्रोथ डैशबोर्ड',
      subtitle: 'असली भारतीय दर्शकों की वृद्धि, रिटेंशन दर और 100K लक्ष्य की दैनिक प्रगति देखें।',
      logFollowersBtn: 'आज का डेटा दर्ज करें',
      overall100k: '100K तक की प्रगति',
      activeTarget: 'सक्रिय लक्ष्य',
      remainingToTarget: 'लक्ष्य बाकी',
      remainingTo100k: '100K बाकी',
      currentFollowers: 'कुल फॉलोअर्स',
      newGained7d: 'नए फॉलोअर्स (7 दिन)',
      dailyAvg: 'दैनिक औसत वृद्धि',
      retentionRate: 'दर्शक रिटेंशन दर',
      growthChartTitle: 'दैनिक फॉलोअर गतिविधि',
      growthChartSub: 'नए स्वैच्छिक फॉलोअर्स और सामान्य अनफ़ॉलो की तुलना करें।',
      gainedLabel: 'नए फॉलोअर्स',
      unfollowedLabel: 'अनफ़ॉलो',
      netLabel: 'शुद्ध बदलाव',
      honestyTitle: 'पारदर्शी रिटेंशन नोट',
      honestyBody: 'हम 100% स्थायी फॉलोअर्स का झूठा वादा नहीं करते। असली इंस्टाग्राम यूज़र्स कभी भी अनफ़ॉलो कर सकते हैं—इसलिए यहां अनफ़ॉलो दर मॉनिटर करें और बेहतर रील्स बनाएं।',
      nextActionsTitle: 'आज की प्रमुख गतिविधियां',
      viewAllTasks: 'सभी टास्क देखें',
      openExchange: 'एक्सचेंज खोलें',
      logModalTitle: 'आज का इंस्टाग्राम डेटा दर्ज करें',
      logGainedInput: 'आज मिले नए फॉलोअर्स',
      logUnfollowedInput: 'आज हुए अनफ़ॉलो',
      logReelsInput: 'आज पोस्ट की गई रील्स',
      saveEntry: 'सेव करें',
      cancel: 'रद्द करें',
      heroTag: 'बिना पासवर्ड ऑर्गेनिक ग्रोथ',
      targetReachNote: 'लंबे समय तक भारतीय दर्शकों को जोड़े रखने की सुरक्षित गति',
    },
    packages: {
      title: 'फॉलोअर ग्रोथ पैकेज',
      subtitle: '1K से 100K तक अपना लक्ष्य चुनें और पसंदीदा भारतीय राज्य व भाषा सेट करें।',
      regionalTitle: 'भारतीय दर्शक टारगेटिंग',
      regionalSub: 'एक्सचेंज और हैशटैग में प्राथमिकता देने के लिए अपना राज्य, भाषा और विषय चुनें।',
      selectState: 'राज्य / केंद्र शासित प्रदेश',
      selectLanguage: 'पसंदीदा भाषा',
      selectNiche: 'कंटेंट विषय (निश)',
      saveTargeting: 'टारगेटिंग सेव करें',
      savedToast: 'टारगेटिंग अपडेट हुई',
      activeLabel: 'सक्रिय लक्ष्य',
      activateBtn: 'लक्ष्य चुनें',
      reachedLabel: 'लक्ष्य पूरा हुआ',
      estTimeline: 'अनुमानित समय',
      dailyPace: 'सुरक्षित गति',
      reelsWeekly: 'रील्स / सप्ताह',
      bonusPoints: 'बोनस अंक',
      retentionDisclaimer: 'सभी लक्ष्य वास्तविक और सुरक्षित गति पर आधारित हैं—कोई बॉट या नकली अकाउंट नहीं।',
    },
    exchange: {
      title: 'ऑर्गेनिक कम्युनिटी व रील्स',
      subtitle: 'असली भारतीय क्रिएटर्स से स्वेच्छा से जुड़ें, रील्स का समर्थन करें और पॉइंट्स से अपनी प्रोफ़ाइल प्रमोट करें।',
      tabCommunity: 'क्रिएटर एक्सचेंज',
      tabReels: 'रील्स प्रमोशन',
      tabPromote: 'प्रोफ़ाइल प्रमोट करें',
      dailyLimitLabel: 'आज की सुरक्षित सीमा',
      allStates: 'सभी राज्य',
      allLanguages: 'सभी भाषाएं',
      allNiches: 'सभी विषय',
      followEarn: 'फॉलो करें',
      following: 'फॉलो किया',
      limitReached: 'दैनिक सीमा पूर्ण',
      demoNote: 'यहां दिखाए गए क्रिएटर प्रोफ़ाइल लोकल सैंपल डेटा हैं। फ्लो टेस्ट करने के लिए "प्रोफ़ाइल प्रमोट करें" में अपना @handle जोड़ें।',
      watchEngage: 'रील सपोर्ट करें',
      engaged: 'सपोर्ट किया',
      promoteReelTitle: 'कम्युनिटी डिस्कवरी के लिए रील जोड़ें',
      promoteReelSub: 'अपने चुने राज्य और भाषा फीड में रील दिखाने के लिए 120 रिवॉर्ड पॉइंट्स का उपयोग करें।',
      reelTitleLabel: 'रील का शीर्षक या हुक',
      reelHookLabel: 'शुरुआती हुक स्टाइल',
      reelViewsLabel: 'लक्ष्य व्यूज़',
      promoteReelBtn: 'रील प्रमोट करें (120 अंक)',
      promoteProfileTitle: 'अपनी पब्लिक प्रोफ़ाइल लिस्ट करें',
      promoteProfileSub: 'कोई इंस्टाग्राम पासवर्ड नहीं चाहिए। स्वैच्छिक डिस्कवरी के लिए 150 पॉइंट्स से अपना @handle जोड़ें।',
      promoteProfileBtn: 'मेरी प्रोफ़ाइल जोड़ें (150 अंक)',
      insufficientPoints: 'अधिक पॉइंट्स कमाने के लिए दैनिक टास्क पूरे करें।',
      alreadyListed: 'आपकी प्रोफ़ाइल पहले से कम्युनिटी फीड में शामिल है।',
      costLabel: 'लागत',
    },
    tasks: {
      title: 'दैनिक टास्क और रिवॉर्ड्स',
      subtitle: 'बेहतर इंस्टाग्राम आदतें बनाएं, रिवॉर्ड पॉइंट्स कमाएं और उन्हें ऑर्गेनिक प्रमोशन में उपयोग करें।',
      rewardBalance: 'रिवॉर्ड बैलेंस',
      streakLabel: 'सक्रिय स्ट्रीक',
      days: 'दिन',
      completedOf: 'आज पूर्ण',
      claimBtn: 'पूरा करें व अंक पाएं',
      completedLabel: 'पूर्ण',
      resetDayBtn: 'अगला दिन शुरू करें',
      ledgerTitle: 'पॉइंट्स लेन-देन इतिहास',
      ledgerEmpty: 'अभी कोई लेन-देन नहीं है।',
      colActivity: 'गतिविधि',
      colDate: 'समय',
      colPoints: 'अंक',
    },
    hashtags: {
      title: 'ट्रेंडिंग भारतीय हैशटैग',
      subtitle: 'भारतीय राज्यों और भाषाओं के अनुसार चुने गए हैशटैग पैक। बड़े और स्थानीय दोनों टैग का संतुलित उपयोग करें।',
      searchPlaceholder: 'हैशटैग, शहर या विषय खोजें...',
      composerTitle: 'सक्रिय कैप्शन पैक',
      composerEmpty: 'लिस्ट बनाने के लिए किसी भी हैशटैग या पैक पर क्लिक करें।',
      copyBtn: 'कॉपी करें',
      copied: 'कॉपी हो गया',
      saveSetBtn: 'पैक सेव करें',
      setNamePlaceholder: 'पैक का नाम (जैसे वीकेंड रील)',
      clearBtn: 'साफ करें',
      addAllPack: 'पूरा पैक जोड़ें',
      optimalNote: 'सर्वोत्तम संख्या: 8–15 टैग (इंस्टाग्राम सीमा 30)',
      savedSetsTitle: 'सेव किए गए पैक',
      deleteSet: 'हटाएं',
      loadSet: 'लोड करें',
      noResults: 'इस फ़िल्टर के लिए कोई हैशटैग पैक नहीं मिला।',
    },
    account: {
      title: 'प्रोफ़ाइल व सुरक्षा केंद्र',
      subtitle: 'अपना पब्लिक हैंडल, भाषा, थीम और इंस्टाग्राम नीति सुरक्षा सेटिंग्स प्रबंधित करें।',
      handleLabel: 'पब्लिक इंस्टाग्राम हैंडल',
      nameLabel: 'क्रिएटर का नाम',
      bioLabel: 'छोटा बायो (लोकल फीड के लिए)',
      saveProfile: 'प्रोफ़ाइल सेव करें',
      saved: 'सेव हो गया',
      zeroPasswordTitle: 'अपना इंस्टाग्राम पासवर्ड कभी न दें',
      zeroPasswordBody: 'India Followers Booster – 100K कभी भी आपका इंस्टाग्राम पासवर्ड, कुकीज़ या OTP नहीं मांगता। हमेशा पब्लिक हैंडल या आधिकारिक Meta OAuth का उपयोग करें।',
      apiModeTitle: 'कनेक्शन तरीका',
      apiModeHandle: 'पब्लिक हैंडल ट्रैकिंग (सक्रिय)',
      apiModeHandleDesc: 'बिना किसी अकाउंट जोखिम के अपने डिवाइस पर रोज़ के फॉलोअर्स और अनफ़ॉलो दर्ज करें।',
      apiModeOauth: 'आधिकारिक Instagram Graph API (Meta Business सेटअप आवश्यक)',
      apiModeOauthDesc: 'प्रोडक्शन Android ऐप में Business/Creator अकाउंट के लिए आधिकारिक Meta OAuth सुरक्षित इनसाइट्स पढ़ता है।',
      policyChecklist: [
        'इस ऐप में कहीं भी पासवर्ड, OTP या सेशन-कुकी नहीं मांगी जाती।',
        'कोई बॉट, ऑटो-फॉलो स्पैम या नकली फॉलोअर्स नहीं जोड़े जाते।',
        'दैनिक सुरक्षित सीमा आपके अकाउंट को इंस्टाग्राम नीतियों के अनुकूल रखती है।',
        '100% स्थायी फॉलोअर्स का कोई झूठा वादा नहीं—ईमानदार रिटेंशन ट्रैकिंग।',
      ],
      resetAllData: 'डेमो डेटा रीसेट करें',
      close: 'बंद करें',
      appearance: 'थीम',
      appLanguage: 'ऐप भाषा',
    },
  },
};
