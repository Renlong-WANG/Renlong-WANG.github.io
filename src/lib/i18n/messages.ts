export interface LocaleMessages {
  common: {
    all: string;
    copyToClipboard: string;
  };
  navigation: {
    openMainMenu: string;
  };
  theme: {
    system: string;
    light: string;
    dark: string;
    currentTheme: string;
    cycleTheme: string;
  };
  profile: {
    email: string;
    location: string;
    workAddress: string;
    click: string;
    googleMap: string;
    send: string;
    sendEmail: string;
    researchInterests: string;
    like: string;
    liked: string;
    thanks: string;
  };
  home: {
    about: string;
    news: string;
    selectedPublications: string;
    viewAll: string;
    researchStats: {
      label: string;
      soleAuthor: string;
      firstAuthor: string;
      correspondingAuthor: string;
      citations: string;
      excludesSoleAuthor: string;
    };
  };
  publications: {
    searchPlaceholder: string;
    filters: string;
    year: string;
    type: string;
    noResults: string;
    abstract: string;
    bibtex: string;
    code: string;
    citedBy: string;
    citationSource: string;
    citationDetails: string;
    hourlyUpdates: string;
    lastSynced: string;
    notInScholarProfile: string;
  };
  footer: {
    lastUpdated: string;
    builtWithPrism: string;
  };
}

const en: LocaleMessages = {
  common: {
    all: 'All',
    copyToClipboard: 'Copy to clipboard',
  },
  navigation: {
    openMainMenu: 'Open main menu',
  },
  theme: {
    system: 'System',
    light: 'Light',
    dark: 'Dark',
    currentTheme: 'Current theme',
    cycleTheme: 'Click to cycle theme',
  },
  profile: {
    email: 'Email',
    location: 'Location',
    workAddress: 'Work Address',
    click: 'Click',
    googleMap: 'Google Map',
    send: 'Send',
    sendEmail: 'Send Email',
    researchInterests: 'Research Interests',
    like: 'Like',
    liked: 'Liked',
    thanks: 'Thanks!',
  },
  home: {
    about: 'About',
    news: 'News',
    selectedPublications: 'Selected Publications',
    viewAll: 'View All',
    researchStats: {
      label: 'Research at a glance',
      soleAuthor: 'Sole-authored papers',
      firstAuthor: 'First-author papers',
      correspondingAuthor: 'Corresponding-author papers',
      citations: 'Google Scholar citations',
      excludesSoleAuthor: 'Excludes sole-authored papers',
    },
  },
  publications: {
    searchPlaceholder: 'Search publications...',
    filters: 'Filters',
    year: 'Year',
    type: 'Type',
    noResults: 'No publications found matching your criteria.',
    abstract: 'Abstract',
    bibtex: 'BibTeX',
    code: 'Code',
    citedBy: 'Cited by',
    citationSource: 'Google Scholar citations',
    citationDetails: 'View citing articles on Google Scholar',
    hourlyUpdates: 'Updated hourly',
    lastSynced: 'Last synced',
    notInScholarProfile: 'Not found in the linked Google Scholar profile',
  },
  footer: {
    lastUpdated: 'Last updated',
    builtWithPrism: 'Built with PRISM',
  },
};

const zh: LocaleMessages = {
  common: {
    all: '全部',
    copyToClipboard: '复制到剪贴板',
  },
  navigation: {
    openMainMenu: '打开主菜单',
  },
  theme: {
    system: '跟随系统',
    light: '浅色',
    dark: '深色',
    currentTheme: '当前主题',
    cycleTheme: '点击切换主题',
  },
  profile: {
    email: '邮箱',
    location: '地址',
    workAddress: '办公地址',
    click: '点击',
    googleMap: '谷歌地图',
    send: '发送',
    sendEmail: '发送邮件',
    researchInterests: '研究兴趣',
    like: '点赞',
    liked: '已点赞',
    thanks: '感谢支持！',
  },
  home: {
    about: '关于我',
    news: '动态',
    selectedPublications: '精选论文',
    viewAll: '查看全部',
    researchStats: {
      label: '学术成果统计',
      soleAuthor: '独作论文',
      firstAuthor: '一作论文',
      correspondingAuthor: '通讯作者论文',
      citations: 'Google Scholar 引用量',
      excludesSoleAuthor: '不包含独作论文',
    },
  },
  publications: {
    searchPlaceholder: '搜索论文...',
    filters: '筛选',
    year: '年份',
    type: '类型',
    noResults: '没有找到符合条件的论文。',
    abstract: '摘要',
    bibtex: 'BibTeX',
    code: '代码',
    citedBy: '引用量',
    citationSource: 'Google Scholar 引用量',
    citationDetails: '在 Google Scholar 查看引用论文',
    hourlyUpdates: '每小时自动同步',
    lastSynced: '最近成功同步',
    notInScholarProfile: '未在关联的 Google Scholar 主页中找到此论文',
  },
  footer: {
    lastUpdated: '最近更新',
    builtWithPrism: '由 PRISM 构建',
  },
};

export const messages: Record<string, LocaleMessages> = {
  en,
  zh,
};

export function getMessages(locale: string): LocaleMessages {
  return messages[locale] || en;
}
