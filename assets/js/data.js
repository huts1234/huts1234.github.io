window.NAV_DATA = {
  categories: [
    {
      id: "ebooks",
      title: "电子书网站",
      description: "电子书、古籍与个人书架资源",
      icon: "book-open",
      sites: [
        { name: "爱悦读网", url: "https://www.iyd.wang/", description: "电子书在线阅读与下载" },
        { name: "搬书将", url: "http://www.banshujiang.cn/", description: "Kindle 电子书推送与下载" },
        { name: "识点古籍", url: "https://www.shidianguji.com/", description: "古籍数字化阅读与检索" },
        { name: "saltyleo 的书架", url: "https://book.tstrs.me/", description: "个人电子书推荐与阅读书架" },
        { name: "熊猫搜书", url: "https://xmsoushu.com/#/", description: "聚合电子书搜索与下载入口" }
      ],
      children: []
    },
    {
      id: "encyclopedia",
      title: "百科网站",
      description: "生活知识与实用指南百科",
      icon: "library-big",
      sites: [
        { name: "wikiHow", url: "https://zh.wikihow.com/%E9%A6%96%E9%A1%B5", description: "图文生活指南与操作教程" }
      ],
      children: []
    },
    {
      id: "research-resources",
      title: "资料查询",
      description: "技术资料、问答与科技资讯",
      icon: "search",
      sites: [
        { name: "CSDN", url: "https://www.csdn.net/", description: "开发者技术文章与问答社区" },
        { name: "力扣", url: "https://leetcode.cn/about/?ivk_sa=1024609v", description: "算法刷题与编程面试练习" },
        { name: "开源中国", url: "https://www.oschina.net/", description: "开源项目、资讯与技术社区" },
        { name: "知乎", url: "https://www.zhihu.com/signin?next=%2F", description: "中文知识问答与经验分享" },
        { name: "IT之家", url: "https://www.ithome.com/", description: "科技产品与互联网资讯" },
        { name: "太平洋科技", url: "https://www.pconline.com.cn/?mid=8270507&pageNo=1&pageSize=10", description: "数码产品资讯与评测" },
        { name: "稀土掘金", url: "https://juejin.cn/?sort=newest", description: "开发者技术文章与资讯" }
      ],
      children: []
    },
    {
      id: "operating-systems",
      title: "操作系统",
      description: "主流操作系统与发行版官网",
      icon: "monitor",
      sites: [],
      children: [
        {
          id: "linux",
          title: "Linux",
          description: "Linux 发行版与开源系统项目",
          icon: "terminal",
          sites: [
            { name: "Deepin", url: "https://www.deepin.org/index/zh", description: "深度桌面 Linux 发行版" },
            { name: "统信 UOS", url: "https://www.uniontech.com/", description: "统信桌面操作系统" },
            { name: "银河麒麟", url: "https://www.kylinos.cn/", description: "麒麟桌面与服务器操作系统" },
            { name: "优麒麟", url: "https://www.ubuntukylin.com/", description: "面向中文用户的 Ubuntu 衍生版" },
            { name: "OpenKylin", url: "https://www.openkylin.top/", description: "开源麒麟操作系统社区" },
            { name: "openEuler", url: "https://www.openeuler.org/zh/", description: "开源服务器操作系统" },
            { name: "OpenHarmony", url: "https://www.openharmony.cn/mainPlay", description: "开源鸿蒙系统项目" },
            { name: "Ubuntu", url: "https://cn.ubuntu.com/", description: "主流 Linux 发行版" },
            { name: "Debian", url: "https://www.debian.org/", description: "稳定开源的操作系统" },
            { name: "Kali Linux", url: "https://www.kali.org/", description: "安全测试与渗透测试发行版" },
            { name: "Zorin", url: "https://zorin.com/", description: "易用的桌面 Linux 发行版" },
            { name: "MX Linux", url: "https://mxlinux.org/", description: "轻量稳定的桌面 Linux 发行版" },
            { name: "Fedora", url: "https://fedoraproject.org/zh-Hans/", description: "社区驱动的 Linux 发行版" },
            { name: "Arch Linux", url: "https://archlinux.org/", description: "滚动更新的 Linux 发行版" },
            { name: "Linux Mint", url: "https://www.linuxmint.com/", description: "开箱即用的桌面 Linux 系统" },
            { name: "elementary OS", url: "https://elementary.io/", description: "简洁美观的 Linux 发行版" },
            { name: "Manjaro", url: "https://manjaro.org/", description: "基于 Arch 的易用 Linux 发行版" },
            { name: "Pop!_OS", url: "https://pop.system76.com/", description: "面向开发与创作的操作系统" }
          ],
          children: []
        },
        {
          id: "chrome-os",
          title: "Chrome OS",
          description: "基于 Chrome 的桌面操作系统",
          icon: "chrome",
          sites: [
            { name: "FydeOS", url: "https://fydeos.com/", description: "兼容安卓应用的桌面系统" },
            { name: "OpenFydeOS", url: "https://openfyde.cn/", description: "开源版 FydeOS 系统" }
          ],
          children: []
        }
      ]
    },
    {
      id: "productivity",
      title: "生产力工具",
      description: "设计、影音、字体与文档效率工具",
      icon: "wand-sparkles",
      sites: [
        { name: "奇迹秀", url: "https://www.qijishow.com/", description: "设计工具与资源推荐" },
        { name: "软仓", url: "https://ruancang.net/", description: "实用软件与工具推荐" },
        { name: "Pixabay", url: "https://pixabay.com/zh/", description: "免费图片与视频素材" },
        { name: "Pexels", url: "https://www.pexels.com/zh-cn/", description: "免费摄影图片与视频素材" },
        { name: "Coverr", url: "https://coverr.co/", description: "免费商用背景视频素材" },
        { name: "Videvo", url: "https://www.videvo.net/", description: "视频素材与动态图形资源" },
        { name: "Mazwai", url: "https://mazwai.com/", description: "免费电影感视频素材" },
        { name: "Unsplash", url: "https://unsplash.com/", description: "高质量免费摄影图片" },
        { name: "NewCger", url: "https://www.newcger.com/", description: "影视后期素材与教程" },
        { name: "LookAE", url: "https://www.lookae.com/", description: "视频特效与设计资源" },
        { name: "Boss设计", url: "https://www.bossdesign.cn/", description: "设计师作品与素材灵感" },
        { name: "剪映在线版", url: "https://www.capcut.cn/web", description: "在线视频剪辑与模板制作" },
        { name: "自动剪辑神器", url: "https://autocut.video/", description: "自动剪掉视频中的冗余片段" },
        { name: "巨量创意", url: "https://cc.oceanengine.com/", description: "广告创意与视频制作工具" },
        { name: "51PPT模板", url: "http://www.51pptmoban.com/ppt/", description: "PPT 模板与演示文稿素材" },
        { name: "文档翻译", url: "https://quicktranslate.cn/zh-CN/home", description: "在线文档翻译工具" },
        { name: "商用免费字体", url: "https://wangchujiang.com/free-font/", description: "可商用免费字体合集" },
        { name: "免抠图 PNG", url: "https://www.cleanpng.com/", description: "透明背景 PNG 图片素材" },
        { name: "Logo 制作", url: "https://www.logocook.shop/", description: "在线标志设计与生成" }
      ],
      children: []
    },
    {
      id: "community",
      title: "社区",
      description: "开发者、操作系统与开源社区",
      icon: "users",
      sites: [
        { name: "鸿蒙", url: "https://www.harmonyos.com/", description: "鸿蒙系统官方开发者社区" },
        { name: "安卓", url: "https://developer.android.google.cn/?hl=zh-cn", description: "安卓应用开发资源" },
        { name: "Deepin", url: "https://bbs.deepin.org/", description: "深度系统用户交流论坛" },
        { name: "HDC", url: "https://developer.huawei.com/", description: "华为开发者技术与活动" },
        { name: "开放原子基金会", url: "https://www.openatom.cn/", description: "开源项目孵化与社区协作" },
        { name: "龙芯社区", url: "http://www.loongnix.cn/zh/", description: "龙芯架构系统与软件社区" },
        { name: "FydeOS 社区", url: "https://community.fydeos.com/", description: "FydeOS 用户交流与支持" },
        { name: "百度开发者社区", url: "https://developer.baidu.com/", description: "百度技术文档与开发者服务" },
        { name: "Gitee", url: "https://gitee.com/", description: "国内代码托管与协作平台" },
        { name: "Stack Overflow", url: "https://stackoverflow.com/", description: "程序员技术问答社区" }
      ],
      children: []
    },
    {
      id: "wallpapers",
      title: "壁纸网站",
      description: "高清桌面与手机壁纸",
      icon: "image",
      sites: [
        { name: "Wallhaven", url: "https://wallhaven.wpcoder.cn/", description: "高清动漫与摄影壁纸" },
        { name: "暖糖壁纸", url: "https://www.nuantang.net/special.html", description: "唯美风景与主题壁纸" },
        { name: "HDQWalls", url: "https://hdqwalls.com/", description: "高清桌面壁纸下载" },
        { name: "哲风壁纸", url: "https://haowallpaper.com/", description: "电脑与手机壁纸资源" }
      ],
      children: []
    },
    {
      id: "web-tools",
      title: "Web 工具",
      description: "网站在线工具、设计与开发资源",
      icon: "globe",
      sites: [
        { name: "SimilarSites", url: "https://www.similarsites.com/", description: "查找相似网站与替代产品" },
        { name: "AI 换脸", url: "https://aifaceswapper.io/cn", description: "在线人脸交换与图片处理" },
        { name: "软件搜搜", url: "https://rjss.pages.dev/", description: "软件资源搜索与导航" },
        { name: "盘友圈", url: "https://panyq.com/", description: "网盘资源搜索与分享" },
        { name: "PDF24", url: "https://tools.pdf24.org/zh/", description: "在线 PDF 编辑与转换工具" },
        { name: "第一PPT", url: "https://www.1ppt.com/", description: "PPT 模板与课件素材" },
        { name: "全球地铁线路图与查询指南", url: "https://www.metrolinehub.com/zh", description: "世界城市地铁线路查询" },
        { name: "FreeFont 免费可商用字体", url: "https://font.ittools.cc/", description: "免费商用字体查询与下载" },
        { name: "全平台视频下载", url: "https://cobalt.tools/?ref=awesome347", description: "在线下载多平台视频" },
        { name: "ClassCentral", url: "https://www.classcentral.com/", description: "在线课程与慕课聚合检索" },
        { name: "图片无损放大", url: "https://www.meijian.com/mj-box/ai-enhancement-intro?subSiteFrom=E-commerce&utm_source=dskolqxcpa", description: "AI 图片清晰化与无损放大" },
        { name: "电子书格式转换", url: "https://toepub.com/zh/", description: "电子书格式在线转换" },
        { name: "在线图片批量压缩", url: "https://compressjpg.io/zh-CN", description: "批量压缩 JPG 与图片文件" },
        { name: "抠抠图", url: "https://www.koukoutu.com/", description: "在线图片抠图与背景编辑" },
        { name: "在线压缩工具", url: "https://freecompress.com/zh-cn", description: "多种文件在线压缩" },
        { name: "Vue", url: "https://cn.vuejs.org/", description: "Vue 前端框架中文文档" },
        { name: "Arco Design", url: "https://arco.design/", description: "企业级前端 UI 组件库" },
        { name: "开发者搜索", url: "https://kaifa.baidu.com/", description: "开发者技术与文档搜索" },
        { name: "oeasy", url: "http://oeasy.org/", description: "免费综合技能视频教程" },
        { name: "虫部落", url: "https://www.chongbuluo.com/", description: "搜索技巧与资源导航社区" },
        { name: "doyoudo", url: "https://www.doyoudo.com/", description: "设计与影视后期教程" },
        { name: "帮小忙", url: "https://tool.browser.qq.com/", description: "腾讯在线实用工具集" },
        { name: "第一在线工具", url: "https://d1tools.com/", description: "常用在线工具合集" },
        { name: "BgSub 抠图换背景", url: "https://zh.bgsub.com/", description: "AI 抠图与背景替换" }
      ],
      children: []
    },
    {
      id: "artificial-intelligence",
      title: "人工智能",
      description: "AI 对话、写作、绘画与创作工具",
      icon: "sparkles",
      sites: [
        { name: "秘塔写作猫", url: "https://xiezuocat.com/?s=itab", description: "AI 写作与文本润色" },
        { name: "秘塔 AI 搜索", url: "https://metaso.cn/?s=sbypcpz&referrer_s=sbypcpz", description: "AI 驱动的联网搜索" },
        { name: "360 AI 搜索", url: "https://www.sou.com/", description: "智能搜索与问答" },
        { name: "紫东太初", url: "https://taichu-web.ia.ac.cn/", description: "多模态大模型对话平台" },
        { name: "Kimi Chat", url: "https://kimi.moonshot.cn/", description: "长文本理解与智能对话" },
        { name: "讯飞星火", url: "https://passport.xfyun.cn/login", description: "讯飞大模型与 AI 应用" },
        { name: "智谱清言", url: "https://open.bigmodel.cn/", description: "智谱大模型对话服务" },
        { name: "海螺 AI", url: "https://hailuoai.com/", description: "AI 对话与视频生成" },
        { name: "360 智脑", url: "https://ai.360.com/", description: "360 大模型智能服务" },
        { name: "腾讯混元", url: "https://hunyuan.tencent.com/?ref=openi.cn", description: "腾讯混元大模型平台" },
        { name: "摩笔马良", url: "https://maliang.mthreads.com/", description: "AI 文字与图像创作工具" },
        { name: "阿里通义", url: "https://tongyi.aliyun.com/", description: "通义大模型与 AI 助手" },
        { name: "万维天工", url: "https://www.tiangong.cn/", description: "AI 搜索与内容生成" },
        { name: "百川智能", url: "https://www.baichuan-ai.com/home", description: "百川大模型与智能服务" },
        { name: "笔灵 AI", url: "https://ibiling.cn/?from=qfwxb5", description: "AI 写作与文案生成" },
        { name: "包阅 AI", url: "https://baoyueai.com/?utm_id=216406", description: "文档阅读与智能分析" },
        { name: "百度智能云一念", url: "https://yinian.cloud.baidu.com/creativity/main/workbench", description: "百度 AI 内容创作平台" },
        { name: "boardmix", url: "https://boardmix.cn/mindmapping/", description: "AI 思维导图与协作白板" },
        { name: "飞书妙记", url: "https://www.feishu.cn/product/minutes", description: "会议转写与音视频笔记" },
        { name: "万兴爱画", url: "https://aigc.wondershare.cn/", description: "AI 绘画与创意图像生成" },
        { name: "AIhub", url: "https://www.aihub.cn/", description: "AI 工具与产品导航" },
        { name: "AIPowerLab", url: "https://tools.aipowerlab.io/tools/comicai", description: "AI 漫画生成工具" },
        { name: "AI 助手", url: "https://bot.360.com/", description: "360 智能对话助手" },
        { name: "吐司", url: "https://tusiart.com/", description: "AI 模型运行与创作社区" },
        { name: "AItime", url: "https://dhs.aitime.art/", description: "AI 旅行规划与内容生成" },
        { name: "LiblibAI", url: "https://www.liblib.art/?sourceId=000100", description: "AI 绘画模型与创作平台" },
        { name: "问小白", url: "https://www.wenxiaobai.com/chat/tourist", description: "免费 AI 智能对话" },
        { name: "豆包", url: "https://www.doubao.com/chat/?channel=itab2&source=hw_db_itab_01", description: "字节跳动 AI 对话助手" },
        { name: "火山写作", url: "https://www.writingo.net/document?source=itab&docId=1", description: "AI 在线写作与润色" },
        { name: "白日梦 AI", url: "https://aibrm.com/signup?code=bz_Aitool", description: "AI 小说与故事创作" },
        { name: "AI 漫画脸", url: "https://www.meijian.com/mj-box/ai-face-intro?subSiteFrom=E-commerce&utm_source=dskolqxcpa", description: "在线生成漫画风格头像" },
        { name: "AI 生成 PPT", url: "https://aipptmaker.ai/cn", description: "AI 自动生成演示文稿" },
        { name: "AIGC", url: "https://www.aigc.cn/", description: "AIGC 资讯与工具导航" },
        { name: "AI 绘画", url: "https://aiimagegenerator.io/", description: "在线文本生成图片" },
        { name: "Logo 生成", url: "https://www.uugai.com/", description: "AI 品牌标志设计生成" },
        { name: "纳米 AI 搜索", url: "https://www.n.cn/", description: "多模型 AI 搜索问答" },
        { name: "DeepSeek", url: "https://www.deepseek.com/", description: "DeepSeek 大模型智能对话" }
      ],
      children: []
    },
    {
      id: "movies",
      title: "观影",
      description: "影视作品在线观看与检索",
      icon: "film",
      sites: [
        { name: "奈飞工厂", url: "https://www.netflixgc.com/", description: "Netflix 影视内容检索" },
        { name: "茶杯狐", url: "https://m.hebqggs.com/", description: "影视剧在线观看与搜索" }
      ],
      children: []
    },
    {
      id: "learning",
      title: "学习",
      description: "在线课程、教育平台与学习资料",
      icon: "graduation-cap",
      sites: [
        { name: "大学资源网", url: "https://www.dxzy163.com/", description: "大学课程与学习资源" },
        { name: "公考知识库", url: "https://saduck.top/", description: "公务员考试知识与题库" },
        { name: "国家职业教育智慧教育平台", url: "https://vocational.smartedu.cn/NationalHome", description: "职业教育课程与教学资源" },
        { name: "国家高等教育智慧教育平台", url: "https://higher.smartedu.cn/h5/", description: "高校在线课程与教学资源" },
        { name: "ClassCentral", url: "https://www.classcentral.com/", description: "慕课与在线课程聚合检索" },
        { name: "IT柏码", url: "https://www.itbaima.cn/zh-CN", description: "IT 编程在线课程" },
        { name: "默沙东治疗手册", url: "https://www.msdmanuals.cn/", description: "医学科普与诊疗参考" }
      ],
      children: []
    },
    {
      id: "relaxation",
      title: "摸鱼",
      description: "休闲娱乐与在线游戏",
      icon: "gamepad-2",
      sites: [
        { name: "安卓游戏", url: "https://apkvision.org/", description: "安卓游戏与游戏模组资源" }
      ],
      children: []
    },
    {
      id: "ai-voice",
      title: "AI 配音",
      description: "文字转语音与配音工具",
      icon: "audio-lines",
      sites: [
        { name: "TextToSpeech", url: "https://texttospeech.im/zh-CN?utm_source=ai-bot.cn", description: "多语言在线文字转语音" },
        { name: "TikTok Voice", url: "https://tiktokvoice.net/zh#google_vignette", description: "TikTok 风格 AI 配音" },
        { name: "AI Hobbyist TTS", url: "https://gsv.acgnai.top/", description: "AI 语音合成与配音工具" },
        { name: "文字转语音", url: "https://d1tools.com/tools/ai-tts/", description: "在线 AI 语音生成" }
      ],
      children: []
    },
    {
      id: "music",
      title: "音乐",
      description: "在线音乐、无损音乐与 DJ 资源",
      icon: "music",
      sites: [
        { name: "Wusunk", url: "https://wusunk.com/", description: "在线音乐播放与发现" },
        { name: "MyFum", url: "https://www.myfum.com/", description: "音乐在线播放平台" },
        { name: "无损生活", url: "https://flac.life/", description: "无损音乐在线聆听" },
        { name: "街声", url: "https://www.streetvoice.cn/", description: "独立音乐与原创作品平台" },
        { name: "音乐魔石", url: "https://yym4.com/", description: "在线音乐搜索与播放" },
        { name: "5SING", url: "https://5sing.kugou.com/index.html", description: "原创音乐与翻唱作品平台" },
        { name: "熊猫 DJ 音乐网", url: "https://www.djcscs.com/", description: "DJ 音乐与舞曲资源" }
      ],
      children: []
    },
    {
      id: "computing",
      title: "计算机",
      description: "编程教程、开发工具与在线学习",
      icon: "code-2",
      sites: [
        { name: "炼码", url: "https://www.lintcode.com/?utm_source=sc-zhihuanswer-my1031", description: "算法题库与编程练习" },
        { name: "中国大学 MOOC", url: "https://www.icourse163.org/", description: "高校慕课与在线课程" },
        { name: "菜鸟教程", url: "https://www.runoob.com/", description: "编程语言入门教程" },
        { name: "鸿蒙开发者", url: "https://developer.huawei.com/consumer/cn/training/", description: "鸿蒙开发文档与培训" },
        { name: "JetBrains", url: "https://www.jetbrains.com.cn/", description: "开发工具与 IDE 产品" },
        { name: "Zion", url: "https://www.functorz.com/?channel=iTab", description: "可视化应用开发工具" },
        { name: "React", url: "https://zh-hans.react.dev/", description: "React 官方中文文档" },
        { name: "Apifox", url: "https://apifox.com/?utm_source=a1&utm_medium=a1itabweb", description: "API 设计、调试与协作" },
        { name: "慕课网", url: "https://www.imooc.com/", description: "实战编程与 IT 课程" },
        { name: "W3Cschool", url: "https://www.w3cschool.cn/", description: "Web 开发技术教程" }
      ],
      children: []
    },
    {
      id: "third-party-resources",
      title: "第三方资源网",
      description: "综合资源导航及各类数据、学习与设计网站",
      icon: "folder-search",
      sites: [
        { name: "素材资源网", url: "https://www.sucaizy.com/", description: "综合设计素材与资源下载" },
        { name: "搜图导航", url: "https://www.91sotu.com/", description: "图片搜索与素材网站导航" },
        { name: "程序员盒子", url: "https://www.coderutil.com/?ref=openi.cn", description: "程序员工具与效率资源" },
        { name: "小众技术资源库", url: "https://www.xiaozhongjishu.com/", description: "实用技术与网络资源导航" },
        { name: "果核剥壳", url: "https://www.ghxi.com/", description: "软件、系统与数码资源资讯" },
        { name: "硬核指南", url: "https://yinghezhinan.com/", description: "实用软件与网络工具推荐" },
        { name: "下次一定资源网", url: "https://www.iiice.cn/", description: "综合网络资源分享" },
        { name: "AI 工具箱", url: "https://ai-kit.cn/", description: "AI 工具与产品导航" },
        { name: "9G 导航", url: "https://www.9ghao.com/", description: "综合性网站与资源导航" },
        { name: "资源网", url: "https://heeee.com/", description: "实用网站与在线工具合集" }
      ],
      children: [
        {
          id: "national-data",
          title: "国家数据网站",
          description: "中国政府统计、政策与公开数据",
          icon: "landmark",
          sites: [
            { name: "大数据导航", url: "https://hao.199it.com/", description: "互联网数据与统计资源导航" },
            { name: "国家统计局", url: "https://www.stats.gov.cn/", description: "国家统计数据与统计公报" },
            { name: "阿里研究院", url: "http://www.aliresearch.com/cn/index", description: "数字经济与商业研究" },
            { name: "中国统计信息网", url: "http://www.tjcn.org/", description: "统计资料与行业数据查询" },
            { name: "中华人民共和国商务部", url: "https://www.mofcom.gov.cn/", description: "商务政策与贸易数据发布" },
            { name: "中国政府网", url: "https://www.gov.cn/", description: "政府政务信息与政策文件" },
            { name: "政府信息公开", url: "https://zwgk.mct.gov.cn/zfxxgkml/447/465/index_3081.html", description: "文化和旅游部政府信息公开" }
          ],
          children: []
        },
        {
          id: "business-data",
          title: "商业数据网站",
          description: "商业研究、市场报告与行业数据",
          icon: "briefcase-business",
          sites: [
            { name: "跨境电商网", url: "https://www.100ec.cn/zt/wmds/", description: "跨境电商数据与专题报告" },
            { name: "短视频 KOL 榜单", url: "https://toobigdata.com/", description: "短视频账号与 KOL 数据" },
            { name: "中华全国商业信息中心", url: "https://www.cncic.org/", description: "全国商业市场与信息研究" },
            { name: "沃顿商学院 WRDS", url: "https://wrdswww.wharton.upenn.edu/", description: "沃顿商学院商业研究数据服务" },
            { name: "IBM 商业价值研究院", url: "https://www.ibm.com/cn-zh", description: "IBM 行业研究与商业洞察" },
            { name: "eMarketer", url: "https://www.emarketer.com/", description: "数字营销与商业数据报告" },
            { name: "罗兰贝格", url: "https://www.rolandberger.com/en/?country=CN", description: "全球管理与战略咨询研究" },
            { name: "艾瑞咨询", url: "https://www.iresearch.com.cn/", description: "互联网经济与行业研究" },
            { name: "艾瑞网研究报告", url: "https://report.iresearch.cn/", description: "互联网行业研究报告库" },
            { name: "艾媒网", url: "https://www.iimedia.cn/", description: "新经济与行业数据分析" }
          ],
          children: []
        },
        {
          id: "international-data",
          title: "国外数据网站",
          description: "国际组织与海外经济数据",
          icon: "earth",
          sites: [
            { name: "世界贸易组织", url: "https://www.wto.org/", description: "全球贸易统计与政策信息" },
            { name: "世界银行", url: "https://data.worldbank.org.cn/", description: "全球发展与经济指标数据" },
            { name: "经济合作与发展组织（OECD）", url: "https://www.oecd.org/", description: "国际经济政策与统计数据" },
            { name: "联合国统计署", url: "https://unstats.un.org/UNSDWebsite/", description: "联合国官方统计数据库" },
            { name: "美国经济分析局", url: "https://www.bea.gov/", description: "美国宏观经济统计数据" }
          ],
          children: []
        },
        {
          id: "industry-reports",
          title: "行业报告网站",
          description: "投资、通信、咨询与市场研究报告",
          icon: "file-chart-column",
          sites: [
            { name: "摩根大通报告", url: "https://www.jpmorgan.com/global", description: "摩根大通全球研究与洞察" },
            { name: "App Annie 行业报告", url: "https://www.data.ai/cn/insights/", description: "移动应用与数字市场洞察" },
            { name: "Adfonic 广告行业报告", url: "https://www.adfonic.com/", description: "移动广告与行业资讯" },
            { name: "Juniper Research 通信报告", url: "https://www.juniperresearch.com/", description: "科技与通信行业研究" },
            { name: "GfK 终端报告", url: "https://www.gfk.com/home", description: "消费品与终端市场研究" },
            { name: "爱立信移动市场报告", url: "https://www.ericsson.com/en", description: "通信技术与移动市场洞察" },
            { name: "普华永道研究与洞察", url: "https://www.pwc.com/us/en/library.html", description: "普华永道全球行业研究报告" },
            { name: "普华永道中国研究与洞察", url: "https://www.pwccn.com/zh/research", description: "普华永道中国行业研究报告" },
            { name: "GSMA 移动经济", url: "https://www.gsma.com/solutions-and-impact/connectivity-for-good/mobile-economy/", description: "全球移动通信经济报告" },
            { name: "CB Insights 独角兽公司", url: "https://www.cbinsights.com/research", description: "独角兽企业与科技投资研究" }
          ],
          children: []
        },
        {
          id: "global-economy-data",
          title: "全球经济数据网站",
          description: "全球经济、科技市场与票房数据",
          icon: "chart-no-axes-combined",
          sites: [
            { name: "世界经济论坛", url: "https://www.weforum.org/publications/", description: "全球经济与行业研究报告" },
            { name: "Canalys", url: "https://www.canalys.com/", description: "科技市场与行业分析" },
            { name: "Kantar 安卓苹果份额", url: "https://www.kantarworldpanel.com/global", description: "智能手机操作系统市场份额" },
            { name: "Similarweb", url: "https://www.similarweb.com/", description: "全球网站流量与数字市场数据" },
            { name: "Box Office Mojo", url: "https://www.boxofficemojo.com/?ref", description: "全球电影票房数据" },
            { name: "艺恩娱数", url: "https://ys.endata.cn/DataMarket/Index", description: "中国影视与娱乐产业数据" },
            { name: "CEIC 全球经济数据", url: "https://www.ceicdata.com.cn/zh-hans", description: "全球宏观经济数据库" },
            { name: "Knoema 世界数据图册", url: "https://cn.knoema.com/", description: "世界各国统计图表与数据" }
          ],
          children: []
        },
        {
          id: "technology-data",
          title: "科技数据网站",
          description: "科技创新、通信与经济研究数据",
          icon: "microscope",
          sites: [
            { name: "科创中国", url: "https://www.kczg.org.cn/", description: "科技创新资源与成果信息" },
            { name: "中国信息通信研究院", url: "http://www.caict.ac.cn/", description: "信息通信技术与政策研究" },
            { name: "MacroView", url: "https://www.macroview.club/", description: "经济数据与经济理论学习" }
          ],
          children: []
        },
        {
          id: "internet-data",
          title: "互联网数据网站",
          description: "互联网发展、用户规模与行业报告",
          icon: "network",
          sites: [
            { name: "199IT 互联网数据资讯网", url: "https://www.199it.com/", description: "互联网行业数据与报告资讯" },
            { name: "中国互联网络信息中心", url: "https://www.cnnic.net.cn/", description: "中国互联网发展统计报告" },
            { name: "Comscore", url: "https://www.comscore.com/", description: "互联网流量与数字受众分析" }
          ],
          children: []
        },
        {
          id: "news-and-insights",
          title: "国内外讯息网站",
          description: "创投、财经、社交媒体与新闻资讯",
          icon: "newspaper",
          sites: [
            { name: "Crunchbase", url: "https://www.crunchbase.com/#/home/index", description: "初创公司与融资信息查询" },
            { name: "CB Insights", url: "https://www.cbinsights.com/research/", description: "科技企业与投资市场研究" },
            { name: "烽火研报", url: "https://www.fhyanbao.com/?invite", description: "上市公司与行业研报" },
            { name: "新华财经", url: "https://www.cnfin.com/data/macro-data/index.html", description: "财经新闻与宏观数据" },
            { name: "印度互联网年报", url: "https://www.draphant.com/report", description: "印度互联网行业年度报告" },
            { name: "PitchBook 新闻与分析", url: "https://pitchbook.com/news/reports", description: "创投市场与私募股权报告" },
            { name: "StatCounter 全球社交媒体", url: "https://gs.statcounter.com/socialmedia-stats", description: "全球社交媒体平台份额统计" }
          ],
          children: []
        },
        {
          id: "industry-data",
          title: "行业数据网站",
          description: "移动互联网、应用市场与创投数据",
          icon: "chart-column",
          sites: [
            { name: "移动观象台", url: "https://mi.talkingdata.com/index.html", description: "移动互联网数据与行业报告" },
            { name: "极光大数据", url: "https://www.moonfox.cn/insight/report", description: "移动应用与用户洞察报告" },
            { name: "前瞻经济学人", url: "https://www.qianzhan.com/analyst/", description: "产业研究与行业分析" },
            { name: "七麦数据", url: "https://www.qimai.cn/", description: "移动应用与关键词榜数据" },
            { name: "IT 桔子", url: "https://www.itjuzi.com/", description: "创投公司与融资数据库" },
            { name: "镝数聚", url: "https://www.dydata.io/", description: "行业统计数据与图表查询" },
            { name: "易观智库", url: "https://www.analysys.cn/article/analysis/", description: "数字经济与行业分析报告" },
            { name: "企鹅智库", url: "https://news.qq.com/ch/tech", description: "科技与互联网行业资讯" },
            { name: "数位观察", url: "https://www.swguancha.com/", description: "消费电子与智能硬件数据" }
          ],
          children: []
        },
        {
          id: "academic",
          title: "学术网站",
          description: "百科、学术文献与论文检索",
          icon: "book-open-check",
          sites: [
            { name: "MBA 智库", url: "https://www.mbalib.com/", description: "管理学知识与经济术语百科" },
            { name: "百度百科", url: "https://baike.baidu.com/", description: "中文百科知识查询" },
            { name: "百度学术", url: "https://xueshu.baidu.com/", description: "中英文论文与文献检索" },
            { name: "飞书页面（原“维基百科”）", url: "https://hxxdwj88ovm.feishu.cn/wiki/ICaBwzspsiN4o3kwRYpcm7VunBU", description: "原文档误标的飞书知识库页面" },
            { name: "知网", url: "https://www.cnki.net/", description: "中文学术论文与期刊数据库" },
            { name: "万方数据", url: "https://www.wanfangdata.com.cn/", description: "学位论文与学术文献检索" },
            { name: "谷歌学术镜像", url: "https://o.hiqq.com.cn/", description: "谷歌学术文献检索镜像入口" }
          ],
          children: []
        },
        {
          id: "english-learning",
          title: "英语学习软件 + 网站",
          description: "英语词典与语言学习工具",
          icon: "languages",
          sites: [
            { name: "剑桥在线词典", url: "https://dictionary.cambridge.org/", description: "英语释义、例句与发音查询" },
            { name: "人人词典", url: "https://www.91dict.com/", description: "英语单词查询与学习" }
          ],
          children: []
        },
        {
          id: "reading-self-study-movies",
          title: "读书 / 自学 / 电影网站",
          description: "搜书、自学课程、影视与学术导航",
          icon: "book-heart",
          sites: [
            { name: "鸠摩搜书", url: "https://www.jiumodiary.com/", description: "电子书与图书资源搜索" },
            { name: "我要自学网", url: "https://www.51zxw.net/", description: "实用技能视频教程" },
            { name: "走读派读书", url: "http://www.zoudupai.com/", description: "书籍推荐与阅读分享" },
            { name: "mob 影院", url: "https://www.ziliaoh.com/", description: "影视资源在线观看与检索" },
            { name: "好大学在线", url: "http://180.76.151.202:7010/home/index.mooc", description: "高校慕课与在线学习" },
            { name: "中国大学", url: "https://www.icourse163.org/", description: "中国高校慕课课程平台" },
            { name: "学堂在线", url: "https://www.xuetangx.com/", description: "清华大学发起的慕课平台" },
            { name: "极客学院", url: "https://www.jiker.com/", description: "IT 与编程在线课程" },
            { name: "oeasy", url: "http://www.oeasy.org/", description: "免费综合技能视频教程" },
            { name: "田间小站", url: "https://www.tjxz.cc/", description: "英语与人文学习资料" },
            { name: "wikiHow", url: "https://www.wikihow.com/Main-Page", description: "英文版生活指南与操作教程" },
            { name: "科塔学术导航", url: "https://kf369.cn/", description: "学术资源与科研工具导航" },
            { name: "大学资源网", url: "https://www.dxzy163.com/", description: "大学课程与学习资源" },
            { name: "Bohrium", url: "https://bohrium.dp.tech/", description: "AI 科研与化学计算平台" },
            { name: "超星尔雅", url: "https://erya.mooc.chaoxing.com/", description: "通识教育与综合素质课程" }
          ],
          children: []
        },
        {
          id: "blogs",
          title: "优质博客网站",
          description: "个人成长博客与影评内容",
          icon: "rss",
          sites: [
            { name: "史蒂夫・帕夫利纳", url: "https://stevepavlina.com/", description: "个人成长与自我提升博客" },
            { name: "斯科特・H・扬", url: "https://www.scotthyoung.com/", description: "学习方法与效率研究博客" },
            { name: "选择大脑", url: "https://www.pickthebrain.com/blog/", description: "心理学、习惯与自我提升文章" },
            { name: "禅宗习惯", url: "https://zenhabits.net/", description: "简单生活与习惯养成博客" },
            { name: "生命大学", url: "https://www.lifehack.org/", description: "生活技巧与个人效率指南" },
            { name: "何止电影", url: "https://v.douyin.com/ikdxKhHa/", description: "影视解说与影评内容" },
            { name: "越哥说电影", url: "https://v.douyin.com/ikdxps4K/", description: "电影解说与推荐内容" }
          ],
          children: []
        },
        {
          id: "copywriting",
          title: "文案网站",
          description: "文案灵感、创意案例与内容检索",
          icon: "pen-line",
          sites: [
            { name: "5118 文案素材", url: "https://www.5118.com/", description: "SEO 文案与内容素材工具" },
            { name: "顶尖文案", url: "https://www.topys.cn/", description: "广告创意与文案案例" },
            { name: "微信搜狗", url: "https://weixin.sogou.com/", description: "微信公众号文章检索" }
          ],
          children: []
        },
        {
          id: "small-utilities",
          title: "小型实用网站",
          description: "图片处理、演示与办公在线工具",
          icon: "wrench",
          sites: [
            { name: "电影台词截图拼接", url: "https://join-screenshots.zhanghai.me/", description: "将多张电影台词截图拼接成长图" },
            { name: "BigIPG 图片放大", url: "https://bigipg.com/", description: "在线图片放大与清晰化" },
            { name: "iLoveIMG 图片压缩", url: "https://www.iloveimg.com/zh-cn", description: "在线图片压缩与编辑" },
            { name: "吾道幻灯片", url: "https://www.woodo.cn/", description: "在线演示文稿设计与协作" },
            { name: "doyoudo", url: "https://doyoudo.com/", description: "设计与影视后期教程" },
            { name: "WPS 学院", url: "https://www.wps.cn/learning/", description: "WPS 办公软件使用教程" },
            { name: "100font", url: "https://www.100font.com/", description: "免费字体下载与推荐" },
            { name: "白描", url: "https://web.baimiaoapp.com/", description: "在线图片文字识别与提取" },
            { name: "GetItFree", url: "https://www.getitfree.cn/", description: "正版软件限免与优惠信息" },
            { name: "remove.bg", url: "https://www.remove.bg/zh", description: "在线自动抠图与去除背景" }
          ],
          children: []
        },
        {
          id: "icons-fonts-colors",
          title: "图标网站 VS 字体网站 VS 颜色网站",
          description: "图标、字体与配色设计资源",
          icon: "palette",
          sites: [
            { name: "unDraw", url: "https://undraw.co/illustrations", description: "免费开源矢量插图素材" },
            { name: "阿里巴巴矢量图标库", url: "https://www.iconfont.cn/", description: "图标搜索、下载与在线设计" },
            { name: "ThinkCMF 图标字体", url: "https://www.thinkcmf.com/font/", description: "字体图标与网页图标资源" },
            { name: "Web 安全色", url: "https://www.bootcss.com/p/websafecolors/", description: "网页安全色与色值查询" },
            { name: "ColorHunt", url: "https://colorhunt.co/", description: "精选配色方案与色板" },
            { name: "WebGradients", url: "https://webgradients.com/", description: "CSS 渐变配色方案" },
            { name: "中国传统颜色", url: "https://www.zhongguose.com/", description: "中国传统色名与色值查询" },
            { name: "BrandColors", url: "https://brandcolors.net/", description: "品牌标准色与 Logo 色值" }
          ],
          children: []
        },
        {
          id: "images",
          title: "图片网站",
          description: "免费图库、摄影图片与设计素材",
          icon: "images",
          sites: [
            { name: "Pixabay", url: "https://pixabay.com/photos/", description: "免费正版图片与摄影素材" },
            { name: "VisualHunt", url: "https://visualhunt.com/", description: "免费图片搜索与下载" },
            { name: "Unsplash", url: "https://unsplash.com/@%2C", description: "原文档提供的 Unsplash 页面入口" },
            { name: "Gratisography", url: "https://gratisography.com/", description: "创意免费摄影图片" },
            { name: "Kaboompics", url: "https://kaboompics.com/", description: "生活方式与场景图库" },
            { name: "花瓣网", url: "https://huaban.com/follow", description: "图片收藏与设计灵感发现" },
            { name: "Pexels", url: "https://www.pexels.com/zh-cn/", description: "免费摄影图片与视频素材" },
            { name: "享设计", url: "https://www.design006.com/", description: "设计素材与图片资源" }
          ],
          children: []
        }
      ]
    }
  ]
};
