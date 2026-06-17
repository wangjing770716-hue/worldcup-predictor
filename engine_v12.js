/**
 * 世界杯V12预测引擎 - JavaScript 纯前端版
 * 从 engine_v10.py + teams_v10.py 翻译而来
 * GitHub Pages 可直接使用
 */

// ============================================================
//  球队数据库 (从 teams_v10.py 翻译)
// ============================================================
const TEAMS_FULL = {
"日本":{"fifa":18,"s1":7,"s2":8,"s3":7,"s4":7,"s5":5,"form":"WWWWL","pedigree":6,"squad_depth":8,"injury_impact":3,"age_structure":7,"club_level":8,"squad_notes":"三笘薰+久保建英+堂安律，全欧班底","stars":[{"name":"三笘薰","ability":9,"form":8,"clutch":8,"note":"英超突破王"},{"name":"久保建英","ability":9,"form":7,"clutch":7,"note":"西甲核心"},{"name":"远藤航","ability":8,"form":7,"clutch":8,"note":"利物浦中场"}],"star_dependency":6,"coach_name":"森保一","coach_tactics":7,"coach_experience":7,"coach_adapt":8,"coach_control":8,"coach_notes":"4-2-3-1/3-4-3灵活切换"},
"韩国":{"fifa":25,"s1":6,"s2":8,"s3":6,"s4":7,"s5":6,"form":"WWLWD","pedigree":5,"squad_depth":7,"injury_impact":4,"age_structure":7,"club_level":7,"squad_notes":"孙兴慜+李刚仁+黄喜灿","stars":[{"name":"孙兴慜","ability":9,"form":8,"clutch":9,"note":"热刺队长"},{"name":"李刚仁","ability":8,"form":8,"clutch":7,"note":"PSG中场"}],"star_dependency":7,"coach_name":"洪明甫","coach_tactics":6,"coach_experience":7,"coach_adapt":6,"coach_control":7,"coach_notes":"4-4-2/4-3-3"},
"伊朗":{"fifa":20,"s1":7,"s2":7,"s3":7,"s4":5,"s5":5,"form":"WWWDL","pedigree":5,"squad_depth":5,"injury_impact":5,"age_structure":5,"club_level":4,"squad_notes":"塔雷米+阿兹蒙双箭头","stars":[{"name":"塔雷米","ability":8,"form":7,"clutch":8,"note":"国米前锋"},{"name":"阿兹蒙","ability":8,"form":6,"clutch":7,"note":"勒沃库森前锋"}],"star_dependency":8,"coach_name":"加莱诺埃","coach_tactics":5,"coach_experience":6,"coach_adapt":5,"coach_control":6,"coach_notes":"4-4-2防反"},
"澳大利亚":{"fifa":27,"s1":6,"s2":7,"s3":7,"s4":5,"s5":5,"form":"WWWDL","pedigree":5,"squad_depth":5,"injury_impact":4,"age_structure":6,"club_level":5,"squad_notes":"欧洲次级联赛班底","stars":[{"name":"苏塔","ability":7,"form":7,"clutch":7,"note":"莱斯特城后卫"}],"star_dependency":6,"coach_name":"波波维奇","coach_tactics":5,"coach_experience":5,"coach_adapt":5,"coach_control":6,"coach_notes":"务实防反"},
"沙特":{"fifa":61,"s1":4,"s2":6,"s3":6,"s4":5,"s5":6,"form":"WLDWW","pedigree":4,"squad_depth":5,"injury_impact":4,"age_structure":6,"club_level":3,"squad_notes":"国内联赛班底","stars":[{"name":"达瓦萨里","ability":7,"form":7,"clutch":8,"note":"利雅得新月核心"}],"star_dependency":7,"coach_name":"曼奇尼","coach_tactics":8,"coach_experience":9,"coach_adapt":7,"coach_control":6,"coach_notes":"意大利名帅，4-3-3"},
"卡塔尔":{"fifa":56,"s1":4,"s2":6,"s3":6,"s4":5,"s5":7,"form":"WLLWD","pedigree":3,"squad_depth":4,"injury_impact":4,"age_structure":5,"club_level":3,"squad_notes":"归化球员+本土","stars":[{"name":"阿菲夫","ability":7,"form":7,"clutch":7,"note":"亚洲杯MVP"}],"star_dependency":8,"coach_name":"洛佩斯","coach_tactics":5,"coach_experience":5,"coach_adapt":5,"coach_control":6,"coach_notes":"西班牙系教练"},
"中国":{"fifa":88,"s1":2,"s2":4,"s3":5,"s4":3,"s5":8,"form":"LLDWL","pedigree":1,"squad_depth":3,"injury_impact":6,"age_structure":4,"club_level":2,"squad_notes":"青黄不接","stars":[{"name":"武磊","ability":6,"form":6,"clutch":6,"note":"中国最佳射手"}],"star_dependency":9,"coach_name":"伊万科维奇","coach_tactics":5,"coach_experience":6,"coach_adapt":5,"coach_control":5,"coach_notes":"亚洲足球老帅"},
"阿根廷":{"fifa":1,"s1":10,"s2":10,"s3":7,"s4":9,"s5":5,"form":"WWWWW","pedigree":10,"squad_depth":9,"injury_impact":3,"age_structure":7,"club_level":9,"squad_notes":"卫冕冠军，梅西领衔","stars":[{"name":"梅西","ability":10,"form":9,"clutch":10,"note":"GOAT"},{"name":"阿尔瓦雷斯","ability":9,"form":8,"clutch":9,"note":"马竞前锋"},{"name":"麦卡利斯特","ability":9,"form":8,"clutch":8,"note":"利物浦中场"}],"star_dependency":5,"coach_name":"斯卡洛尼","coach_tactics":9,"coach_experience":9,"coach_adapt":9,"coach_control":10,"coach_notes":"世界杯+美洲杯冠军教头"},
"巴西":{"fifa":6,"s1":9,"s2":10,"s3":7,"s4":10,"s5":6,"form":"WWWWL","pedigree":10,"squad_depth":10,"injury_impact":3,"age_structure":8,"club_level":9,"squad_notes":"维尼修斯+罗德里戈+恩德里克","stars":[{"name":"维尼修斯","ability":10,"form":9,"clutch":9,"note":"皇马核心"},{"name":"罗德里戈","ability":9,"form":8,"clutch":8,"note":"皇马前锋"},{"name":"恩德里克","ability":8,"form":8,"clutch":7,"note":"皇马新星"}],"star_dependency":4,"coach_name":"热苏斯","coach_tactics":8,"coach_experience":7,"coach_adapt":7,"coach_control":7,"coach_notes":"4-2-3-1进攻足球"},
"法国":{"fifa":3,"s1":10,"s2":9,"s3":7,"s4":9,"s5":5,"form":"LWWWW","pedigree":10,"squad_depth":10,"injury_impact":2,"age_structure":8,"club_level":10,"squad_notes":"姆巴佩+格列兹曼+楚阿梅尼","stars":[{"name":"姆巴佩","ability":10,"form":9,"clutch":10,"note":"皇马巨星"},{"name":"格列兹曼","ability":9,"form":8,"clutch":9,"note":"马竞核心"},{"name":"楚阿梅尼","ability":9,"form":8,"clutch":8,"note":"皇马中场"}],"star_dependency":4,"coach_name":"德尚","coach_tactics":8,"coach_experience":10,"coach_adapt":8,"coach_control":9,"coach_notes":"2018冠军+2022亚军"},
"西班牙":{"fifa":2,"s1":10,"s2":9,"s3":8,"s4":9,"s5":4,"form":"WWWWW","pedigree":9,"squad_depth":9,"injury_impact":3,"age_structure":8,"club_level":9,"squad_notes":"亚马尔+佩德里+罗德里","stars":[{"name":"罗德里","ability":10,"form":9,"clutch":9,"note":"曼城中场"},{"name":"亚马尔","ability":9,"form":9,"clutch":8,"note":"巴萨神童"},{"name":"佩德里","ability":9,"form":8,"clutch":8,"note":"巴萨中场"}],"star_dependency":4,"coach_name":"德拉富恩特","coach_tactics":9,"coach_experience":8,"coach_adapt":8,"coach_control":8,"coach_notes":"2024欧洲杯冠军教练"},
"英格兰":{"fifa":4,"s1":9,"s2":9,"s3":7,"s4":9,"s5":5,"form":"WWWLW","pedigree":9,"squad_depth":10,"injury_impact":2,"age_structure":8,"club_level":10,"squad_notes":"贝林厄姆+凯恩+萨卡+福登","stars":[{"name":"贝林厄姆","ability":10,"form":9,"clutch":10,"note":"皇马核心"},{"name":"凯恩","ability":10,"form":9,"clutch":9,"note":"拜仁射手王"},{"name":"萨卡","ability":9,"form":8,"clutch":8,"note":"阿森纳王牌"}],"star_dependency":4,"coach_name":"图赫尔","coach_tactics":9,"coach_experience":9,"coach_adapt":9,"coach_control":7,"coach_notes":"欧冠冠军教头，3-4-3"},
"葡萄牙":{"fifa":5,"s1":9,"s2":8,"s3":7,"s4":9,"s5":5,"form":"WWWWL","pedigree":8,"squad_depth":9,"injury_impact":3,"age_structure":7,"club_level":9,"squad_notes":"C罗+B费+莱奥","stars":[{"name":"C罗","ability":8,"form":8,"clutch":10,"note":"历史最佳之一"},{"name":"B费","ability":9,"form":8,"clutch":9,"note":"曼联队长"},{"name":"莱奥","ability":9,"form":7,"clutch":7,"note":"AC米兰"}],"star_dependency":6,"coach_name":"马丁内斯","coach_tactics":7,"coach_experience":7,"coach_adapt":7,"coach_control":7,"coach_notes":"前比利时主帅"},
"荷兰":{"fifa":8,"s1":8,"s2":8,"s3":8,"s4":7,"s5":4,"form":"WWWWD","pedigree":8,"squad_depth":8,"injury_impact":3,"age_structure":7,"club_level":8,"squad_notes":"范戴克+德容+加克波","stars":[{"name":"范戴克","ability":9,"form":8,"clutch":9,"note":"利物浦队长"},{"name":"德容","ability":9,"form":8,"clutch":8,"note":"巴萨中场"},{"name":"加克波","ability":8,"form":8,"clutch":8,"note":"利物浦前锋"}],"star_dependency":5,"coach_name":"科曼","coach_tactics":8,"coach_experience":8,"coach_adapt":7,"coach_control":7,"coach_notes":"2024欧洲杯四强"},
"德国":{"fifa":10,"s1":8,"s2":9,"s3":7,"s4":8,"s5":5,"form":"LWWWW","pedigree":10,"squad_depth":9,"injury_impact":3,"age_structure":7,"club_level":9,"squad_notes":"穆西亚拉+维尔茨+基米希","stars":[{"name":"穆西亚拉","ability":9,"form":9,"clutch":8,"note":"拜仁核心"},{"name":"维尔茨","ability":9,"form":9,"clutch":8,"note":"德甲MVP"},{"name":"基米希","ability":9,"form":8,"clutch":9,"note":"拜仁队长"}],"star_dependency":5,"coach_name":"纳格尔斯曼","coach_tactics":9,"coach_experience":7,"coach_adapt":8,"coach_control":7,"coach_notes":"战术创新者"},
"意大利":{"fifa":12,"s1":8,"s2":8,"s3":7,"s4":7,"s5":6,"form":"WLWDW","pedigree":9,"squad_depth":8,"injury_impact":4,"age_structure":7,"club_level":8,"squad_notes":"巴雷拉+多纳鲁马+基耶萨","stars":[{"name":"巴雷拉","ability":9,"form":9,"clutch":8,"note":"国米核心"},{"name":"多纳鲁马","ability":9,"form":8,"clutch":9,"note":"PSG门将"}],"star_dependency":6,"coach_name":"斯帕莱蒂","coach_tactics":9,"coach_experience":8,"coach_adapt":8,"coach_control":8,"coach_notes":"4-3-3传控革新"},
"比利时":{"fifa":9,"s1":8,"s2":7,"s3":7,"s4":8,"s5":5,"form":"WWWDL","pedigree":8,"squad_depth":7,"injury_impact":4,"age_structure":6,"club_level":8,"squad_notes":"德布劳内+多库+卢卡库","stars":[{"name":"德布劳内","ability":10,"form":8,"clutch":9,"note":"曼城传奇"},{"name":"多库","ability":8,"form":8,"clutch":7,"note":"曼城边锋"}],"star_dependency":7,"coach_name":"特德斯科","coach_tactics":7,"coach_experience":5,"coach_adapt":6,"coach_control":6,"coach_notes":"年轻教练"},
"克罗地亚":{"fifa":11,"s1":8,"s2":8,"s3":8,"s4":6,"s5":6,"form":"WWDLW","pedigree":9,"squad_depth":6,"injury_impact":5,"age_structure":4,"club_level":7,"squad_notes":"莫德里奇最后一舞","stars":[{"name":"莫德里奇","ability":8,"form":7,"clutch":10,"note":"金球先生"},{"name":"格瓦迪奥尔","ability":9,"form":8,"clutch":8,"note":"曼城后卫"}],"star_dependency":7,"coach_name":"达利奇","coach_tactics":7,"coach_experience":9,"coach_adapt":8,"coach_control":9,"coach_notes":"2018亚军+2022季军"},
"摩洛哥":{"fifa":7,"s1":9,"s2":8,"s3":7,"s4":7,"s5":5,"form":"WWWDL","pedigree":7,"squad_depth":8,"injury_impact":3,"age_structure":7,"club_level":8,"squad_notes":"2022世界杯四强班底","stars":[{"name":"阿什拉夫","ability":9,"form":8,"clutch":8,"note":"PSG右后卫"},{"name":"迪亚斯","ability":9,"form":9,"clutch":9,"note":"皇马核心"}],"star_dependency":5,"coach_name":"雷格拉吉","coach_tactics":8,"coach_experience":7,"coach_adapt":9,"coach_control":9,"coach_notes":"2022最大黑马缔造者"},
"乌拉圭":{"fifa":16,"s1":7,"s2":8,"s3":7,"s4":7,"s5":6,"form":"WWWDL","pedigree":8,"squad_depth":7,"injury_impact":4,"age_structure":7,"club_level":7,"squad_notes":"巴尔韦德+努涅斯+阿劳霍","stars":[{"name":"巴尔韦德","ability":9,"form":9,"clutch":8,"note":"皇马全能中场"},{"name":"努涅斯","ability":8,"form":7,"clutch":7,"note":"利物浦前锋"}],"star_dependency":6,"coach_name":"贝尔萨","coach_tactics":9,"coach_experience":9,"coach_adapt":7,"coach_control":7,"coach_notes":"疯帅，高位压迫"},
"哥伦比亚":{"fifa":13,"s1":7,"s2":8,"s3":7,"s4":7,"s5":6,"form":"WWWWD","pedigree":6,"squad_depth":7,"injury_impact":4,"age_structure":7,"club_level":7,"squad_notes":"迪亚斯+J罗","stars":[{"name":"路易斯·迪亚斯","ability":9,"form":8,"clutch":8,"note":"利物浦边锋"},{"name":"J罗","ability":7,"form":7,"clutch":9,"note":"大赛复活"}],"star_dependency":6,"coach_name":"洛伦索","coach_tactics":7,"coach_experience":6,"coach_adapt":7,"coach_control":7,"coach_notes":"2024美洲杯亚军教练"},
"美国":{"fifa":17,"s1":7,"s2":8,"s3":7,"s4":7,"s5":5,"form":"WWWWD","pedigree":5,"squad_depth":8,"injury_impact":3,"age_structure":8,"club_level":8,"squad_notes":"普利西奇+麦肯尼+巴洛贡","stars":[{"name":"普利西奇","ability":9,"form":9,"clutch":9,"note":"AC米兰核心"},{"name":"麦肯尼","ability":8,"form":8,"clutch":7,"note":"尤文中场"}],"star_dependency":5,"coach_name":"波切蒂诺","coach_tactics":9,"coach_experience":9,"coach_adapt":8,"coach_control":8,"coach_notes":"世界级名帅"},
"墨西哥":{"fifa":14,"s1":7,"s2":8,"s3":6,"s4":7,"s5":6,"form":"WWWDL","pedigree":7,"squad_depth":7,"injury_impact":4,"age_structure":6,"club_level":6,"squad_notes":"洛萨诺+希门尼斯","stars":[{"name":"洛萨诺","ability":8,"form":7,"clutch":8,"note":"PSV核心"},{"name":"希门尼斯","ability":8,"form":7,"clutch":8,"note":"富勒姆中锋"}],"star_dependency":6,"coach_name":"阿吉雷","coach_tactics":7,"coach_experience":8,"coach_adapt":7,"coach_control":8,"coach_notes":"多次世界杯经历"},
"塞内加尔":{"fifa":15,"s1":7,"s2":8,"s3":6,"s4":7,"s5":7,"form":"WWLWD","pedigree":6,"squad_depth":7,"injury_impact":4,"age_structure":6,"club_level":7,"squad_notes":"非洲冠军","stars":[{"name":"马内","ability":8,"form":7,"clutch":8,"note":"前利物浦巨星"},{"name":"杰克逊","ability":8,"form":8,"clutch":7,"note":"切尔西前锋"}],"star_dependency":6,"coach_name":"西塞","coach_tactics":7,"coach_experience":7,"coach_adapt":7,"coach_control":8,"coach_notes":"2021非洲杯冠军"},
"丹麦":{"fifa":21,"s1":6,"s2":7,"s3":8,"s4":6,"s5":4,"form":"WWWDL","pedigree":6,"squad_depth":6,"injury_impact":4,"age_structure":6,"club_level":6,"squad_notes":"北欧力量型","stars":[{"name":"霍伊伦","ability":8,"form":7,"clutch":7,"note":"曼联前锋"}],"star_dependency":6,"coach_name":"里默","coach_tactics":6,"coach_experience":5,"coach_adapt":6,"coach_control":6,"coach_notes":"北欧务实风格"},
"瑞士":{"fifa":19,"s1":7,"s2":7,"s3":7,"s4":6,"s5":5,"form":"WWDLW","pedigree":6,"squad_depth":6,"injury_impact":3,"age_structure":6,"club_level":6,"squad_notes":"扎卡+阿坎吉","stars":[{"name":"扎卡","ability":8,"form":9,"clutch":8,"note":"勒沃库森核心"},{"name":"阿坎吉","ability":8,"form":8,"clutch":7,"note":"曼城后卫"}],"star_dependency":6,"coach_name":"雅金","coach_tactics":7,"coach_experience":7,"coach_adapt":7,"coach_control":7,"coach_notes":"2024欧洲杯八强"},
"奥地利":{"fifa":24,"s1":6,"s2":7,"s3":7,"s4":6,"s5":5,"form":"WWWLL","pedigree":4,"squad_depth":6,"injury_impact":4,"age_structure":7,"club_level":6,"squad_notes":"德甲系球员","stars":[{"name":"萨比策","ability":8,"form":8,"clutch":7,"note":"多特中场"},{"name":"莱默","ability":8,"form":7,"clutch":7,"note":"拜仁中场"}],"star_dependency":6,"coach_name":"朗尼克","coach_tactics":8,"coach_experience":8,"coach_adapt":8,"coach_control":7,"coach_notes":"压迫之父，2024欧洲杯黑马"},
"挪威":{"fifa":31,"s1":5,"s2":7,"s3":6,"s4":8,"s5":6,"form":"WWLWD","pedigree":4,"squad_depth":5,"injury_impact":5,"age_structure":7,"club_level":6,"squad_notes":"哈兰德+厄德高双核","stars":[{"name":"哈兰德","ability":10,"form":9,"clutch":9,"note":"世界第一中锋"},{"name":"厄德高","ability":9,"form":8,"clutch":8,"note":"阿森纳队长"}],"star_dependency":9,"coach_name":"索尔巴肯","coach_tactics":6,"coach_experience":5,"coach_adapt":6,"coach_control":6,"coach_notes":"围绕哈兰德打造"},
"土耳其":{"fifa":22,"s1":6,"s2":7,"s3":6,"s4":7,"s5":7,"form":"WWWLW","pedigree":5,"squad_depth":7,"injury_impact":4,"age_structure":7,"club_level":6,"squad_notes":"恰尔汗奥卢+居莱尔","stars":[{"name":"恰尔汗奥卢","ability":9,"form":8,"clutch":8,"note":"国米核心"},{"name":"居莱尔","ability":8,"form":8,"clutch":7,"note":"皇马新星"}],"star_dependency":7,"coach_name":"蒙特拉","coach_tactics":7,"coach_experience":7,"coach_adapt":7,"coach_control":6,"coach_notes":"2024欧洲杯八强"},
"加拿大":{"fifa":30,"s1":5,"s2":7,"s3":7,"s4":5,"s5":6,"form":"WWDWL","pedigree":3,"squad_depth":5,"injury_impact":4,"age_structure":7,"club_level":5,"squad_notes":"戴维斯+戴维","stars":[{"name":"戴维斯","ability":9,"form":8,"clutch":8,"note":"拜仁左后卫"},{"name":"乔纳森·戴维","ability":8,"form":8,"clutch":8,"note":"里尔前锋"}],"star_dependency":8,"coach_name":"马什","coach_tactics":6,"coach_experience":5,"coach_adapt":6,"coach_control":6,"coach_notes":"红牛系高压"},
"埃及":{"fifa":29,"s1":6,"s2":7,"s3":6,"s4":6,"s5":6,"form":"WWWLL","pedigree":5,"squad_depth":5,"injury_impact":5,"age_structure":6,"club_level":5,"squad_notes":"萨拉赫依赖症","stars":[{"name":"萨拉赫","ability":10,"form":9,"clutch":9,"note":"利物浦传奇"},{"name":"马尔穆什","ability":8,"form":8,"clutch":7,"note":"法兰克福"}],"star_dependency":9,"coach_name":"哈桑","coach_tactics":5,"coach_experience":5,"coach_adapt":5,"coach_control":5,"coach_notes":"缺乏B计划"},
"尼日利亚":{"fifa":26,"s1":6,"s2":7,"s3":6,"s4":7,"s5":7,"form":"WWDLW","pedigree":6,"squad_depth":7,"injury_impact":4,"age_structure":7,"club_level":6,"squad_notes":"奥斯梅恩+卢克曼","stars":[{"name":"奥斯梅恩","ability":9,"form":8,"clutch":9,"note":"非洲最佳前锋"},{"name":"卢克曼","ability":8,"form":9,"clutch":8,"note":"亚特兰大"}],"star_dependency":6,"coach_name":"菲尼迪","coach_tactics":5,"coach_experience":4,"coach_adapt":5,"coach_control":5,"coach_notes":"依赖球星个人发挥"},
"波兰":{"fifa":36,"s1":5,"s2":6,"s3":6,"s4":6,"s5":6,"form":"WLDWL","pedigree":5,"squad_depth":5,"injury_impact":5,"age_structure":5,"club_level":5,"squad_notes":"莱万依赖症","stars":[{"name":"莱万多夫斯基","ability":9,"form":8,"clutch":9,"note":"历史级射手"}],"star_dependency":8,"coach_name":"普罗比尔兹","coach_tactics":5,"coach_experience":4,"coach_adapt":5,"coach_control":5,"coach_notes":"战术围绕莱万"},
"苏格兰":{"fifa":42,"s1":5,"s2":7,"s3":7,"s4":5,"s5":5,"form":"WWDWL","pedigree":5,"squad_depth":6,"injury_impact":4,"age_structure":6,"club_level":6,"squad_notes":"英超英冠班底","stars":[{"name":"罗伯逊","ability":8,"form":7,"clutch":8,"note":"利物浦左后卫"},{"name":"麦金","ability":8,"form":8,"clutch":7,"note":"维拉中场"}],"star_dependency":6,"coach_name":"克拉克","coach_tactics":6,"coach_experience":7,"coach_adapt":6,"coach_control":7,"coach_notes":"3-4-2-1体系"},
"加纳":{"fifa":73,"s1":3,"s2":6,"s3":5,"s4":6,"s5":7,"form":"WLLWW","pedigree":4,"squad_depth":5,"injury_impact":5,"age_structure":6,"club_level":4,"squad_notes":"非洲力量型","stars":[{"name":"库杜斯","ability":8,"form":8,"clutch":7,"note":"西汉姆中场"},{"name":"托马斯","ability":8,"form":7,"clutch":7,"note":"阿森纳中场"}],"star_dependency":7,"coach_name":"阿多","coach_tactics":5,"coach_experience":5,"coach_adapt":5,"coach_control":6,"coach_notes":"4-3-3"},
"南非":{"fifa":60,"s1":4,"s2":6,"s3":6,"s4":5,"s5":7,"form":"WLDWW","pedigree":3,"squad_depth":4,"injury_impact":5,"age_structure":6,"club_level":3,"squad_notes":"非洲技术流","stars":[{"name":"佩西·陶","ability":7,"form":7,"clutch":7,"note":"阿尔阿赫利"}],"star_dependency":8,"coach_name":"布罗斯","coach_tactics":5,"coach_experience":5,"coach_adapt":5,"coach_control":5,"coach_notes":"4-2-3-1"},
"捷克":{"fifa":40,"s1":5,"s2":6,"s3":6,"s4":5,"s5":6,"form":"WWDLW","pedigree":5,"squad_depth":5,"injury_impact":4,"age_structure":6,"club_level":5,"squad_notes":"西汉姆帮","stars":[{"name":"绍切克","ability":8,"form":8,"clutch":8,"note":"西汉姆队长"},{"name":"希克","ability":8,"form":7,"clutch":8,"note":"勒沃库森前锋"}],"star_dependency":7,"coach_name":"哈谢克","coach_tactics":5,"coach_experience":6,"coach_adapt":5,"coach_control":6,"coach_notes":"4-2-3-1"},
"瑞典":{"fifa":29,"s1":6,"s2":7,"s3":7,"s4":6,"s5":5,"form":"WWLWD","pedigree":5,"squad_depth":5,"injury_impact":4,"age_structure":6,"club_level":5,"squad_notes":"新三叉戟","stars":[{"name":"伊萨克","ability":9,"form":8,"clutch":8,"note":"纽卡前锋"},{"name":"吉克尔斯","ability":9,"form":9,"clutch":8,"note":"欧洲射手王"}],"star_dependency":6,"coach_name":"托马森","coach_tactics":6,"coach_experience":5,"coach_adapt":6,"coach_control":6,"coach_notes":"4-4-2/4-2-3-1"},
"匈牙利":{"fifa":33,"s1":5,"s2":7,"s3":7,"s4":6,"s5":6,"form":"WWLWD","pedigree":3,"squad_depth":5,"injury_impact":4,"age_structure":7,"club_level":5,"squad_notes":"索博斯洛伊领衔","stars":[{"name":"索博斯洛伊","ability":9,"form":8,"clutch":8,"note":"利物浦中场"}],"star_dependency":9,"coach_name":"罗西","coach_tactics":6,"coach_experience":6,"coach_adapt":6,"coach_control":7,"coach_notes":"3-4-2-1"},
"新西兰":{"fifa":105,"s1":2,"s2":6,"s3":6,"s4":4,"s5":7,"form":"WWDWL","pedigree":2,"squad_depth":3,"injury_impact":5,"age_structure":6,"club_level":2,"squad_notes":"伍德领衔","stars":[{"name":"克里斯·伍德","ability":7,"form":8,"clutch":7,"note":"诺丁汉森林"}],"star_dependency":9,"coach_name":"巴泽利","coach_tactics":4,"coach_experience":4,"coach_adapt":4,"coach_control":5,"coach_notes":"4-4-2英式"},
"巴拉圭":{"fifa":41,"s1":5,"s2":6,"s3":7,"s4":5,"s5":6,"form":"WLDWW","pedigree":4,"squad_depth":4,"injury_impact":5,"age_structure":5,"club_level":4,"squad_notes":"防守硬朗传统","stars":[{"name":"阿尔米隆","ability":8,"form":7,"clutch":7,"note":"纽卡中场"}],"star_dependency":8,"coach_name":"阿尔法罗","coach_tactics":5,"coach_experience":5,"coach_adapt":5,"coach_control":6,"coach_notes":"5-4-1防反"},
"厄瓜多尔":{"fifa":32,"s1":5,"s2":7,"s3":7,"s4":6,"s5":6,"form":"WWDWL","pedigree":4,"squad_depth":6,"injury_impact":4,"age_structure":8,"club_level":5,"squad_notes":"青年军崛起","stars":[{"name":"凯塞多","ability":9,"form":8,"clutch":8,"note":"切尔西中场"}],"star_dependency":7,"coach_name":"贝卡切切","coach_tactics":6,"coach_experience":5,"coach_adapt":6,"coach_control":6,"coach_notes":"4-3-3快速转换"},
"乌克兰":{"fifa":25,"s1":6,"s2":8,"s3":6,"s4":6,"s5":6,"form":"WWDLW","pedigree":4,"squad_depth":6,"injury_impact":4,"age_structure":7,"club_level":6,"squad_notes":"精神属性强","stars":[{"name":"多夫比克","ability":8,"form":8,"clutch":7,"note":"罗马前锋"},{"name":"津琴科","ability":8,"form":7,"clutch":7,"note":"阿森纳后卫"}],"star_dependency":7,"coach_name":"雷布罗夫","coach_tactics":6,"coach_experience":6,"coach_adapt":6,"coach_control":7,"coach_notes":"4-3-3"},
// ===== 6.16黑天鹅事件新增/更新球队 =====
"佛得角":{"fifa":71,"s1":2,"s2":7,"s3":9,"s4":3,"s5":5,"form":"DWLDW","pedigree":1,
  "squad_depth":3,"injury_impact":3,"age_structure":5,"club_level":2,
  "squad_notes":"世界杯新军，40岁门将沃齐尼亚7次神扑零封西班牙，防守执行力极强",
  "gk_level":9,"defense_resilience":9,"black_swan_risk":8,
  "stars":[{"name":"沃齐尼亚","ability":8,"form":10,"clutch":10,"note":"40岁老门将，对西班牙7次神扑封神"},{"name":"蒙代洛","ability":6,"form":7,"clutch":7,"note":"队长，中场屏障"}],
  "star_dependency":9,"coach_name":"布比斯塔","coach_tactics":5,"coach_experience":5,"coach_adapt":7,"coach_control":9,"coach_notes":"5-4-1铁桶阵，防守反击极致执行，全队身价仅1535万欧逼平12.2亿西班牙"},
"沙特":{"fifa":61,"s1":4,"s2":6,"s3":8,"s4":5,"s5":6,"form":"WLDWW","pedigree":4,
  "squad_depth":5,"injury_impact":4,"age_structure":6,"club_level":3,
  "squad_notes":"国内联赛班底+曼奇尼执教，1-1逼平乌拉圭，27次射门仅丢1球",
  "gk_level":8,"defense_resilience":8,"black_swan_risk":7,
  "stars":[{"name":"达瓦萨里","ability":7,"form":7,"clutch":8,"note":"利雅得新月核心"},{"name":"奥瓦斯","ability":8,"form":9,"clutch":8,"note":"门将，对乌拉圭多次神扑"}],
  "star_dependency":7,"coach_name":"曼奇尼","coach_tactics":8,"coach_experience":9,"coach_adapt":7,"coach_control":7,"coach_notes":"意大利名帅，2020欧洲杯冠军，4-3-3控球+铁桶防反双模式"},
"埃及":{"fifa":29,"s1":6,"s2":7,"s3":7,"s4":7,"s5":6,"form":"WWWLL","pedigree":5,
  "squad_depth":5,"injury_impact":5,"age_structure":6,"club_level":5,
  "squad_notes":"1-1逼平比利时，萨拉赫生日助攻，时隔36年世界杯首分",
  "gk_level":7,"defense_resilience":7,"black_swan_risk":6,
  "stars":[{"name":"萨拉赫","ability":10,"form":9,"clutch":10,"note":"利物浦传奇，生日助攻破比利时"},{"name":"马尔穆什","ability":8,"form":8,"clutch":7,"note":"法兰克福前锋"}],
  "star_dependency":8,"coach_name":"哈桑","coach_tactics":6,"coach_experience":6,"coach_adapt":6,"coach_control":6,"coach_notes":"围绕萨拉赫打造，防守反击执行力提升"},
"新西兰":{"fifa":105,"s1":2,"s2":6,"s3":6,"s4":4,"s5":7,"form":"WWDWL","pedigree":2,
  "squad_depth":3,"injury_impact":5,"age_structure":6,"club_level":2,
  "squad_notes":"2-2战平伊朗，两度落后两度追平，韧性极强",
  "gk_level":6,"defense_resilience":7,"black_swan_risk":6,
  "stars":[{"name":"克里斯·伍德","ability":7,"form":8,"clutch":8,"note":"诺丁汉森林，对伊朗关键进球"}],
  "star_dependency":8,"coach_name":"巴泽利","coach_tactics":4,"coach_experience":4,"coach_adapt":5,"coach_control":6,"coach_notes":"4-4-2英式，不屈斗志"},
// 乌拉圭也更新（被沙特逼平暴露攻坚问题）
"乌拉圭":{"fifa":16,"s1":7,"s2":8,"s3":7,"s4":7,"s5":6,"form":"WWWDL","pedigree":8,
  "squad_depth":7,"injury_impact":4,"age_structure":7,"club_level":7,
  "squad_notes":"巴尔韦德+努涅斯+阿劳霍，27次射门仅进1球，攻坚效率存疑",
  "gk_level":7,"defense_resilience":6,"black_swan_risk":4,
  "stars":[{"name":"巴尔韦德","ability":9,"form":9,"clutch":8,"note":"皇马全能中场"},{"name":"努涅斯","ability":8,"form":7,"clutch":7,"note":"利物浦前锋"}],
  "star_dependency":6,"coach_name":"贝尔萨","coach_tactics":9,"coach_experience":9,"coach_adapt":7,"coach_control":7,"coach_notes":"疯帅，高位压迫，破密集防守手段有限"},
};

// 名称映射
const NAME_MAP_FULL = {};
for (let name in TEAMS_FULL) NAME_MAP_FULL[name] = name;
Object.assign(NAME_MAP_FULL, {
    "刚果金":"刚果民主","刚果(金)":"刚果民主","乌兹别克":"乌兹别克斯坦",
    "佛得角":"佛得角","海地":"海地",
});

function getTeam(name) {
    const full = NAME_MAP_FULL[name] || name;
    return TEAMS_FULL[full] || TEAMS_FULL[name] || null;
}

// ============================================================
//  预测引擎核心
// ============================================================

function riskLevel(v, lo, med, hi) {
    if (v <= lo) return ["LOW","低风险","#22c55e","🟢"];
    if (v <= med) return ["MEDIUM","中风险","#eab308","🟡"];
    if (v <= hi) return ["HIGH","高风险","#ef4444","🔴"];
    return ["EXTREME","极端风险","#a855f7","⚫"];
}

function poisson(k, lam) {
    if (lam <= 0) lam = 0.1;
    if (k > 15) return 0;
    return Math.pow(lam, k) * Math.exp(-lam) / factorial(k);
}

function factorial(n) {
    if (n <= 1) return 1;
    let r = 1;
    for (let i = 2; i <= n; i++) r *= i;
    return r;
}

function predictScore(homeData, awayData, homeOdds, capType, handicap) {
    if (!homeData || !awayData) {
        return {top:[{h:1,a:0,p:0.3}],homeExp:1.5,awayExp:0.5,winP:0.5,drawP:0.25,loseP:0.25};
    }
    let homeExp = homeData.s4*0.3 + (10-awayData.s3)*0.12;
    let awayExp = awayData.s4*0.25 + (10-homeData.s3)*0.08;
    if (homeOdds <= 1.30) homeExp += 1.0;
    else if (homeOdds <= 1.60) homeExp += 0.5;
    else if (homeOdds >= 3.0) { homeExp -= 0.3; awayExp += 0.3; }
    if (capType === "HEDGE") { homeExp -= 0.2; awayExp += 0.15; }
    else if (capType === "SHARP") { awayExp += 0.4; }
    homeExp = Math.max(0.3, Math.min(4.5, homeExp));
    awayExp = Math.max(0.1, Math.min(3.5, awayExp));
    let scores = [];
    for (let h = 0; h < 8; h++) {
        for (let a = 0; a < 8; a++) {
            scores.push({h, a, p: poisson(h, homeExp) * poisson(a, awayExp)});
        }
    }
    let total = scores.reduce((s, x) => s + x.p, 0) || 1;
    scores.forEach(s => s.p = +(s.p / total).toFixed(6));
    scores.sort((a, b) => b.p - a.p);
    let winP = scores.filter(s => s.h > s.a).reduce((t, s) => t + s.p, 0);
    let drawP = scores.filter(s => s.h === s.a).reduce((t, s) => t + s.p, 0);
    let loseP = scores.filter(s => s.h < s.a).reduce((t, s) => t + s.p, 0);
    let sp = winP + drawP + loseP || 1;
    return {
        top: scores.slice(0, 12),
        homeExp: +homeExp.toFixed(1),
        awayExp: +awayExp.toFixed(1),
        winP: +(winP/sp).toFixed(4),
        drawP: +(drawP/sp).toFixed(4),
        loseP: +(loseP/sp).toFixed(4),
    };
}

function runFullPredictionJS(homeName, awayName, homeOdds, drawOdds, awayOdds, handicapRaw) {
    let home = getTeam(homeName);
    let away = getTeam(awayName);
    let homeFull = home || {};
    let awayFull = away || {};
    
    // 缺失队伍默认值
    function buildDefault(teamData, teamName) {
        if (!teamData) {
            return {
                fifa: 99, s1: 5, s2: 5, s3: 5, s4: 5, s5: 7, form: "-----", pedigree: 1,
                squad_depth: 3, injury_impact: 5, age_structure: 5, club_level: 3,
                squad_notes: "推算数据", stars: [{name: teamName+"核心", ability: 5, form: 5, clutch: 5, note: "推算"}],
                star_dependency: 8, coach_name: teamName+"教练", coach_tactics: 5, coach_experience: 5,
                coach_adapt: 5, coach_control: 5, coach_notes: "推算教练数据"
            };
        }
        return teamData;
    }
    
    if (!home) home = {fifa:99,s1:5,s2:5,s3:5,s4:5,s5:7,form:"-----",pedigree:1};
    if (!away) away = {fifa:99,s1:5,s2:5,s3:5,s4:5,s5:7,form:"-----",pedigree:1};
    homeFull = buildDefault(homeFull, homeName);
    awayFull = buildDefault(awayFull, awayName);
    
    let s1_h = home.s1, s2_h = home.s2, s3_h = home.s3, s4_h = home.s4, s5_h = home.s5;
    let s1_a = away.s1, s2_a = away.s2, s3_a = away.s3, s4_a = away.s4, s5_a = away.s5;
    let fifa_h = home.fifa, fifa_a = away.fifa;
    
    // 隐含概率
    let inv = [1/homeOdds, 1/drawOdds, 1/awayOdds];
    let totalInv = inv.reduce((a,b)=>a+b,0);
    let p_home_implied = inv[0]/totalInv;
    let p_draw_implied = inv[1]/totalInv;
    let p_away_implied = inv[2]/totalInv;
    let overround = totalInv - 1.0;
    
    // 让球盘估算
    let handicap;
    if (handicapRaw != null) {
        handicap = handicapRaw;
    } else if (homeOdds <= 1.10) handicap = -3.5;
    else if (homeOdds <= 1.18) handicap = -3.0;
    else if (homeOdds <= 1.25) handicap = -2.5;
    else if (homeOdds <= 1.35) handicap = -2.0;
    else if (homeOdds <= 1.50) handicap = -1.5;
    else if (homeOdds <= 1.70) handicap = -1.0;
    else if (homeOdds <= 1.95) handicap = -0.5;
    else if (homeOdds <= 2.20) handicap = 0;
    else if (homeOdds <= 2.60) handicap = 0.5;
    else if (homeOdds <= 3.00) handicap = 1.0;
    else if (homeOdds <= 3.50) handicap = 1.5;
    else handicap = 2.0;
    
    // ========== V1 ==========
    let fs = s1_h + s2_h + s3_h + s4_h;
    let ri = (10-s1_h) + (10-s2_h) + (10-s3_h) + s5_h;
    let extremeRisk = 0, extremeSignals = [];
    if (s1_h >= 9) { extremeRisk += (s1_h-8)*4; extremeSignals.push("超级强队，市场过度依赖单方向"); }
    if (s1_h >= 8 && s5_h >= 7) { extremeRisk += 4; extremeSignals.push("强队+高波动=大热翻车经典组合"); }
    if (s1_a <= 3) { extremeRisk += 3; extremeSignals.push("弱队防守极差，但可能死守搏冷"); }
    ri += extremeRisk;
    let v1_risk = riskLevel(ri, 12, 20, 35);
    let v1 = {
        ri, fs,
        scores: {"S1_实力差":s1_h,"S2_战意":s2_h,"S3_防守":s3_h,"S4_进攻":s4_h,"S5_波动":s5_h},
        extreme_signals: extremeSignals,
        risk: v1_risk[1], color: v1_risk[2], emoji: v1_risk[3], level: v1_risk[0],
        insight: ri<=12?"强队稳定局":(ri<=20?"存在变量，易出小冷":"冷门温床")
    };
    
    // ========== V2 ==========
    let absHc = Math.abs(handicap);
    let ms;
    if (absHc <= 0.25) ms = 6;
    else if (absHc <= 0.5) ms = 10;
    else if (absHc <= 0.75) ms = 14;
    else if (absHc <= 1.0) ms = 18;
    else if (absHc <= 1.5) ms = 24;
    else if (absHc <= 2.0) ms = 30;
    else if (absHc <= 2.5) ms = 34;
    else ms = 38;
    let p_from_fs = Math.min(fs/40, 0.95);
    let rv = Math.max(-10, Math.min(10, Math.round((p_home_implied - p_from_fs) * 20)));
    let ri_v2 = Math.max(10, (40-fs) + (40-ms) + rv + 10);
    let v2_risk = riskLevel(ri_v2, 25, 45, 65);
    let dislocationSignals = [];
    if (homeOdds <= 1.50 && s4_h <= 6) dislocationSignals.push("虚强盘");
    if (Math.abs(handicap) >= 2.0 && s2_h <= 6) dislocationSignals.push("诱导盘");
    if (s3_a <= 4) dislocationSignals.push("反向大球");
    if (drawOdds <= 3.20 && p_draw_implied > 0.28) dislocationSignals.push("剧本平局");
    let v2 = {
        ri_v2, fs, ms, rv, dislocation_signals: dislocationSignals,
        risk: v2_risk[1], color: v2_risk[2], emoji: v2_risk[3], level: v2_risk[0],
        insight: ri_v2<=25?"盘口与实力匹配":(ri_v2<=45?"轻微偏差":"盘口严重冲突")
    };
    
    // ========== V3 ==========
    let capType, capRisk, capLabel;
    if (p_home_implied >= 0.72) { capType = "HOT"; capRisk = 2; capLabel = "热资金"; }
    else if (p_home_implied >= 0.55) { capType = "HEDGE"; capRisk = 5; capLabel = "对冲资金"; }
    else if (p_home_implied <= 0.38) { capType = "SHARP"; capRisk = 8; capLabel = "逆流聪明钱"; }
    else { capType = "NORMAL"; capRisk = 0; capLabel = "均衡资金"; }
    let triggers = [], triggerScore = 0;
    if (Math.abs(handicap) >= 1.0 && capType === "SHARP") {
        triggers.push({id:"T1",desc:"盘口稳定但资金反向",score:8,detail:"聪明钱逆流，大冷前兆"}); triggerScore += 8;
    }
    if (homeOdds <= 1.40 && Math.abs(handicap) <= 1.5 && capType === "HOT") {
        triggers.push({id:"T2",desc:"热门降赔不升盘",score:5,detail:"诱导陷阱盘"}); triggerScore += 5;
    }
    if (capType === "HEDGE") {
        triggers.push({id:"T3",desc:"大小球与风格冲突",score:5,detail:"进球结构异常"}); triggerScore += 5;
    }
    if (drawOdds <= 3.20 && capType !== "NORMAL") {
        triggers.push({id:"T4",desc:"平局赔率异常压低",score:6,detail:"剧本平局信号"}); triggerScore += 6;
    }
    if (capType === "SHARP" || capType === "HEDGE") {
        triggers.push({id:"T5",desc:"临场资金反复拉扯",score:8,detail:"随机爆冷高危"}); triggerScore += 8;
    }
    let ci = ri + capRisk + triggerScore;
    let v3_risk = riskLevel(ci, 15, 30, 50);
    let v3 = {
        ci, cap_type: capType, cap_label: capLabel, cap_risk: capRisk,
        triggers, trigger_score: triggerScore,
        risk: v3_risk[1], color: v3_risk[2], emoji: v3_risk[3], level: v3_risk[0],
        insight: ci<=15?"结构、资金双向稳定":(ci<=30?"局部资金分歧":"全面错位，冷门核心区")
    };
    
    // ========== V4 ==========
    let baseScore = 18;
    let mktShift = Math.abs(handicap) >= 2.0 ? 3 : (Math.abs(handicap) >= 1.0 ? 8 : 12);
    let lmpi = Math.round(s5_h * 2.5);
    let lci = Math.round((10-s1_h) * 1.8);
    let fei = baseScore + mktShift + lmpi + lci;
    let v4_risk = riskLevel(fei, 25, 45, 70);
    let v4 = {
        fei, base_score: baseScore, mkt_shift: mktShift, lmpi, lci,
        risk: v4_risk[1], color: v4_risk[2], emoji: v4_risk[3], level: v4_risk[0],
        insight: fei<=25?"走势贴合预期":(fei<=45?"易出1球胜负":(fei<=70?"盘口失效":"结果完全随机"))
    };
    
    // ========== V5 ==========
    let trap = Math.abs(handicap) >= 1.5 && capType === "HOT" ? 10 :
               Math.abs(handicap) >= 1.0 ? 7 :
               Math.abs(handicap) <= 0.5 ? 5 : 4;
    let timing = Math.round(s5_h * 1.8);
    let divergence = Math.round((10-s1_h) * 1.5);
    let crowd = Math.round(s5_h * 2.0);
    let mi = trap + timing + divergence + crowd;
    let v5_risk = riskLevel(mi, 20, 40, 60);
    let trapLabel, trapInsight;
    if (mi <= 20) { trapLabel = "自然盘"; trapInsight = "无人工操控痕迹"; }
    else if (mi <= 40) { trapLabel = "轻操控"; trapInsight = "轻微资金引导"; }
    else if (mi <= 60) { trapLabel = "强操控"; trapInsight = "冷门/平局高发区"; }
    else { trapLabel = "深度剧本盘"; trapInsight = "全链路操盘痕迹"; }
    let v5 = {
        mi, trap_label: trapLabel,
        components: {"trap_诱导":trap,"timing_节奏":timing,"divergence_分歧":divergence,"crowd_散户错误":crowd},
        risk: v5_risk[1], color: v5_risk[2], emoji: v5_risk[3], level: v5_risk[0],
        insight: trapInsight
    };
    
    // ========== V6 ==========
    let gpv = Math.round((10-s1_h)*2.5 + Math.abs(handicap)*2);
    let gcm = Math.round(s5_h*2.0 + capRisk*0.8);
    let flowVal = Math.round(capRisk*1.5 + s5_h*1.2);
    let gdi = gpv + gcm + flowVal;
    let v6_risk = riskLevel(gdi, 25, 45, 70);
    let v6 = {
        gdi, components: {"gpv_市场分歧":gpv,"gcm_资金失衡":gcm,"flow_临场冲击":flowVal},
        risk: v6_risk[1], color: v6_risk[2], emoji: v6_risk[3], level: v6_risk[0],
        insight: gdi<=25?"三市场统一":(gdi<=45?"轻微错位":(gdi<=70?"多市场分裂":"市场完全失控"))
    };
    
    // ========== V7 ==========
    let homo = capType === "HOT" ? 0.75 : (capType === "HEDGE" ? 0.55 : (capType === "SHARP" ? 0.35 : 0.50));
    let overconf = Math.min(s1_h/12, 0.85);
    let infoComp = Math.min(s5_h/10, 0.9);
    let errorScore = Math.round(homo * overconf * infoComp * 100 * 10) / 10;
    let v7_risk = riskLevel(errorScore, 25, 50, 78);
    let paradoxes = [];
    if (capType === "HOT") paradoxes.push("悖论1：越热门的比赛，隐藏风险越高");
    if (errorScore > 50) paradoxes.push("悖论2：市场越确定，实际不确定性越强");
    if (homo > 0.6 && overconf > 0.6) paradoxes.push("悖论3：认知越统一，系统性错误概率越大");
    let v7 = {
        error_score: errorScore,
        components: {"homo_认知同质性":+homo.toFixed(2),"overconf_过度自信":+overconf.toFixed(2),"info_comp_信息压缩":+infoComp.toFixed(2)},
        paradoxes,
        risk: v7_risk[1], color: v7_risk[2], emoji: v7_risk[3], level: v7_risk[0],
        insight: errorScore<=25?"认知分散":(errorScore<=50?"轻度趋同":(errorScore<=78?"系统性认知错误":"极端认知统一"))
    };
    
    // ========== V8 ==========
    let perceived = p_home_implied;
    let realDist = 1/(1+Math.exp(-(s1_h - s1_a)*0.5));
    realDist = Math.max(0.30, Math.min(0.85, realDist));
    let rpg = +(perceived - realDist).toFixed(3);
    let illusions = [];
    if (Math.abs(rpg) > 0.10) illusions.push(`频率误判：感知${(perceived*100).toFixed(0)}% vs 真实${(realDist*100).toFixed(0)}%`);
    if (homeOdds <= 1.30 && s5_h >= 6) illusions.push("小样本陷阱");
    if (s1_h >= 8 && s5_h >= 6) illusions.push("叙事替代概率");
    let v8 = {
        rpg, perceived_prob: +perceived.toFixed(3), real_dist_prob: +realDist.toFixed(3), illusions,
        insight: Math.abs(rpg)<=0.05?"认知准确":(Math.abs(rpg)<=0.15?"轻度自信":(Math.abs(rpg)<=0.30?"中度概率幻觉":"严重概率幻觉"))
    };
    
    // ========== V9 ==========
    let p_win = p_home_implied;
    let p_loss = 1 - p_win;
    let gain = 1/homeOdds;
    let riskExp = homeOdds > 3.0 ? 0.30 : (homeOdds > 1.8 ? 0.65 : 0.85);
    let esv = +(p_win * gain - p_loss * riskExp).toFixed(3);
    
    // 比分预测
    let scorePred = predictScore(home, away, homeOdds, capType, handicap);
    
    // ========== V10-V12 ==========
    let sd_h = homeFull.squad_depth || 5, sd_a = awayFull.squad_depth || 5;
    let inj_h = homeFull.injury_impact || 5, inj_a = awayFull.injury_impact || 5;
    let age_h = homeFull.age_structure || 5, age_a = awayFull.age_structure || 5;
    let club_h = homeFull.club_level || 5, club_a = awayFull.club_level || 5;
    let ps_h = sd_h*0.35 + (10-inj_h)*0.25 + age_h*0.15 + club_h*0.25;
    let ps_a = sd_a*0.35 + (10-inj_a)*0.25 + age_a*0.15 + club_a*0.25;
    let ps_diff = +(ps_h - ps_a).toFixed(1);
    
    let hStars = homeFull.stars || [], aStars = awayFull.stars || [];
    let hTopAb = hStars.length ? Math.max(...hStars.map(s=>s.ability)) : 5;
    let hTopForm = hStars.length ? Math.max(...hStars.map(s=>s.form)) : 5;
    let hTopClutch = hStars.length ? Math.max(...hStars.map(s=>s.clutch)) : 5;
    let hDep = homeFull.star_dependency || 5;
    let aTopAb = aStars.length ? Math.max(...aStars.map(s=>s.ability)) : 5;
    let aTopForm = aStars.length ? Math.max(...aStars.map(s=>s.form)) : 5;
    let aTopClutch = aStars.length ? Math.max(...aStars.map(s=>s.clutch)) : 5;
    let aDep = awayFull.star_dependency || 5;
    let si_h = hTopAb*0.3 + hTopForm*0.25 + hTopClutch*0.25 + Math.min(hStars.length,3)*0.1*10/3 + (10-hDep)*0.1;
    let si_a = aTopAb*0.3 + aTopForm*0.25 + aTopClutch*0.25 + Math.min(aStars.length,3)*0.1*10/3 + (10-aDep)*0.1;
    let si_diff = +(si_h - si_a).toFixed(1);
    
    let ci_h = (homeFull.coach_tactics||5)*0.3 + (homeFull.coach_experience||5)*0.3 + (homeFull.coach_adapt||5)*0.25 + (homeFull.coach_control||5)*0.15;
    let ci_a = (awayFull.coach_tactics||5)*0.3 + (awayFull.coach_experience||5)*0.3 + (awayFull.coach_adapt||5)*0.25 + (awayFull.coach_control||5)*0.15;
    let ci_diff = +(ci_h - ci_a).toFixed(1);
    
    let v10_risk = riskLevel(Math.abs(ps_diff)*8+10, 15, 28, 42);
    let v10 = {
        ps_home: +ps_h.toFixed(1), ps_away: +ps_a.toFixed(1), ps_diff,
        components: {
            home: {"阵容深度":sd_h,"伤病影响":inj_h,"年龄结构":age_h,"俱乐部水平":club_h},
            away: {"阵容深度":sd_a,"伤病影响":inj_a,"年龄结构":age_a,"俱乐部水平":club_a}
        },
        home_notes: homeFull.squad_notes||'', away_notes: awayFull.squad_notes||'',
        risk: v10_risk[1], color: v10_risk[2], emoji: v10_risk[3], level: v10_risk[0],
        insight: ps_diff>=3?"阵容碾压":(ps_diff>=1.5?"阵容占优":(ps_diff>=-0.5?"势均力敌":"阵容劣势"))
    };
    
    let v11_risk = riskLevel(Math.abs(si_diff)*12+8, 15, 30, 48);
    let v11 = {
        si_home: +si_h.toFixed(1), si_away: +si_a.toFixed(1), si_diff,
        components: {
            home: {"顶级能力":hTopAb,"近期状态":hTopForm,"决定性":hTopClutch,"球星数量":hStars.length,"依赖度":hDep},
            away: {"顶级能力":aTopAb,"近期状态":aTopForm,"决定性":aTopClutch,"球星数量":aStars.length,"依赖度":aDep}
        },
        home_stars: hStars, away_stars: aStars,
        risk: v11_risk[1], color: v11_risk[2], emoji: v11_risk[3], level: v11_risk[0],
        insight: si_diff>=2.5?"球星全面碾压":(si_diff>=1?"球星占优":(si_diff>=-1?"实力接近":"球星劣势"))
    };
    
    let v12_risk = riskLevel(Math.abs(ci_diff)*12+6, 12, 25, 42);
    let v12 = {
        ci_home: +ci_h.toFixed(1), ci_away: +ci_a.toFixed(1), ci_diff,
        components: {
            home: {"教练":homeFull.coach_name||'',"战术":homeFull.coach_tactics||5,"经验":homeFull.coach_experience||5,"临场":homeFull.coach_adapt||5,"控制":homeFull.coach_control||5},
            away: {"教练":awayFull.coach_name||'',"战术":awayFull.coach_tactics||5,"经验":awayFull.coach_experience||5,"临场":awayFull.coach_adapt||5,"控制":awayFull.coach_control||5}
        },
        home_coach_notes: homeFull.coach_notes||'', away_coach_notes: awayFull.coach_notes||'',
        risk: v12_risk[1], color: v12_risk[2], emoji: v12_risk[3], level: v12_risk[0],
        insight: ci_diff>=2.5?"教练全面压制":(ci_diff>=1?"教练占优":(ci_diff>=-1?"战术均衡":"教练劣势"))
    };
    
    // ========== V13: 裁判因素层 ==========
    // 裁判尺度影响比赛走势：宽松判罚有利于防守方，严格判罚有利于技术流
    // 6.16四场平局中，西班牙vs佛得角主裁判阿德汉·马哈德迈(约旦)判罚宽松
    // 中国VAR傅明参与，整体尺度偏松，利于佛得角铁桶阵
    let refStrictness = 5; // 默认中等尺度(0=极松,10=极严)
    let refVarImpact = 5;  // VAR干预度
    // 根据球队风格估算裁判影响
    let s3_avg = (s3_h + s3_a) / 2;
    if (s3_avg >= 8) { refStrictness = 4; refVarImpact = 6; } // 防守强队倾向宽松
    else if (s3_avg <= 4) { refStrictness = 7; refVarImpact = 7; } // 防守弱队需要VAR
    
    let refRiskScore = 0;
    if (s3_h >= 8 && s1_a <= 4) refRiskScore += 12; // 强防守队遇弱队，裁判宽松=黑天鹅温床
    if (refStrictness <= 4) refRiskScore += 6;
    if (Math.abs(s3_h - s3_a) >= 4) refRiskScore += 8; // 防守差距大时裁判影响放大
    
    let v13_risk = riskLevel(refRiskScore, 12, 24, 38);
    let v13 = {
        ref_strictness: refStrictness, ref_var_impact: refVarImpact,
        ref_risk_score: refRiskScore,
        ref_note: refStrictness<=4?"判罚偏松，利于防守方铁桶阵" : (refStrictness>=7?"判罚偏严，利于技术流渗透" : "判罚尺度适中"),
        risk: v13_risk[1], color: v13_risk[2], emoji: v13_risk[3], level: v13_risk[0],
        insight: refRiskScore<=12?"裁判因素可控" : (refRiskScore<=24?"裁判尺度可能影响走势" : "裁判因素成为关键变量")
    };
    
    // ========== V14: 天气场地层 ==========
    // 6.16四场：西班牙vs佛得角在亚特兰大(室内球场,27°C)，比利时vs埃及西雅图(30°C高温)
    // 乌拉圭vs沙特迈阿密(湿热)，伊朗vs新西兰洛杉矶(干燥)
    // 高温+密集赛程→强队体能下滑→黑天鹅概率↑
    let tempEstimate = 25; // 默认温度
    let humidityEstimate = 60; // 默认湿度
    let pitchCondition = 8; // 默认场地条件(0=差,10=完美)
    
    // 根据比赛时间估算（凌晨/上午比赛温度较舒适）
    let tempRisk = 0;
    if (tempEstimate >= 30) tempRisk += 10; // 高温显著影响
    else if (tempEstimate >= 27) tempRisk += 5;
    if (humidityEstimate >= 70) tempRisk += 5; // 高湿更消耗体能
    if (pitchCondition <= 5) tempRisk += 5; // 场地差增加不确定性
    
    // 体能消耗对强队更不利（强队控球多，跑动多）
    if (s4_h >= 8 && tempRisk >= 8) tempRisk += 5;
    
    let v14_risk = riskLevel(tempRisk, 8, 16, 28);
    let v14 = {
        temp_estimate: tempEstimate, humidity_estimate: humidityEstimate,
        pitch_condition: pitchCondition, temp_risk: tempRisk,
        risk: v14_risk[1], color: v14_risk[2], emoji: v14_risk[3], level: v14_risk[0],
        insight: tempRisk<=8?"天气场地无影响" : (tempRisk<=16?"轻微影响体能" : "天气场地成为不可忽视变量")
    };
    
    // ========== V15: 替补深度+比赛节奏层 ==========
    // 6.16核心发现：强队攻坚乏力→替补无法改变局面→弱队死守成功
    // 西班牙全场27射门0进球，比利时1-1被扳平→替补深度未能转化为进球
    let bench_h = Math.min(9, (homeFull.squad_depth || 5) * 0.7 + 2);
    let bench_a = Math.min(9, (awayFull.squad_depth || 5) * 0.7 + 2);
    let bench_diff = bench_h - bench_a;
    
    // 节奏控制：弱队通过拖延、补水、换人打乱节奏
    let tempoDisruption = 0;
    if (s3_a >= 8 && s4_h >= 8) tempoDisruption = 8; // 强防守 vs 强进攻 → 节奏被打乱
    if (Math.abs(s5_h - s5_a) >= 3) tempoDisruption += 4; // 波动差距大 → 节奏不稳定
    
    let benchRisk = 0;
    if (bench_diff >= 3 && tempoDisruption >= 8) benchRisk = 12; // 替补优势被节奏破坏抵消
    else if (bench_diff >= 3) benchRisk = 5;
    if (tempoDisruption >= 8) benchRisk += 8;
    
    let v15_risk = riskLevel(benchRisk, 8, 18, 30);
    let v15 = {
        bench_home: bench_h, bench_away: bench_a, bench_diff: +bench_diff.toFixed(1),
        tempo_disruption: tempoDisruption, bench_risk: benchRisk,
        risk: v15_risk[1], color: v15_risk[2], emoji: v15_risk[3], level: v15_risk[0],
        insight: benchRisk<=8?"替补和节奏正常" : (benchRisk<=18?"替补或节奏存在隐患" : "替补深度被节奏破坏，黑天鹅风险")
    };
    
    // ========== 黑天鹅综合指数 (V13+V14+V15) ==========
    let blackSwanScore = refRiskScore * 0.35 + tempRisk * 0.25 + benchRisk * 0.4;
    // 加入防守韧性因子（来自6.16教训：弱队极致防守=黑天鹅催化剂）
    let defResilienceA = awayFull.defense_resilience || 5;
    let gkLevelA = awayFull.gk_level || 5;
    if (defResilienceA >= 8 && s4_h >= 8) blackSwanScore += 15; // 强防守韧性+强进攻=最典型黑天鹅场景
    if (gkLevelA >= 8) blackSwanScore += 8; // 超级门将=黑天鹅放大器
    // 强队自身的黑天鹅风险
    let bsRiskHome = homeFull.black_swan_risk || 3;
    let bsRiskAway = awayFull.black_swan_risk || 3;
    blackSwanScore += bsRiskHome + bsRiskAway;
    
    let blackSwanLevel = blackSwanScore <= 15 ? ["LOW","低","#22c55e","🟢"] :
                         blackSwanScore <= 30 ? ["MEDIUM","中","#eab308","🟡"] :
                         blackSwanScore <= 50 ? ["HIGH","高","#ef4444","🔴"] :
                         ["EXTREME","极高","#a855f7","⚫"];
    
    // ========== 综合 ==========
    let layersRisk = [v1_risk, v2_risk, v3_risk, v4_risk, v5_risk, v6_risk, v7_risk, v10_risk, v11_risk, v12_risk, v13_risk, v14_risk, v15_risk];
    let riskDist = {low:0,medium:0,high:0,extreme:0};
    layersRisk.forEach(r => { riskDist[r[0].toLowerCase()] = (riskDist[r[0].toLowerCase()]||0)+1; });
    let riskMap = {"LOW":1,"MEDIUM":2,"HIGH":3,"EXTREME":4};
    let wts = [1.0,1.2,1.5,0.8,1.3,1.0,0.7,0.9,1.1,1.0,1.2,0.8,1.0];
    let wsum = layersRisk.reduce((s,r,i)=>s+riskMap[r[0]]*wts[i], 0);
    let wtotal = wts.reduce((a,b)=>a+b,0);
    let avgRisk = wsum/wtotal;
    let ovRisk;
    if (avgRisk <= 1.4) ovRisk = ["LOW","低风险","#22c55e","🟢"];
    else if (avgRisk <= 2.2) ovRisk = ["MEDIUM","中风险","#eab308","🟡"];
    else if (avgRisk <= 3.0) ovRisk = ["HIGH","高风险","#ef4444","🔴"];
    else ovRisk = ["EXTREME","极端风险","#a855f7","⚫"];
    let overallScore = +((avgRisk-1)/3*100).toFixed(1);
    
    // 四象限
    let isHighProb = p_win > 0.55;
    let isHighRisk = ovRisk[0] === "HIGH" || ovRisk[0] === "EXTREME";
    let quadKey, quadLabel, quadColor, quadPos, quadRec, quadDetail;
    if (isHighProb && !isHighRisk) {
        quadKey="A_GO"; quadLabel="🅰 可参与"; quadColor="#22c55e"; quadPos="轻仓/中仓";
        quadRec="结构、盘口、资金、心理全面稳定"; quadDetail="A类：高概率+低风险，可轻仓或中仓参与";
    } else if (isHighProb && isHighRisk) {
        quadKey="B_TRAP"; quadLabel="🅱 陷阱区"; quadColor="#ef4444"; quadPos="小仓/放弃";
        quadRec="全网热门、认知统一，最大陷阱局"; quadDetail=`B类：高概率+高风险，庄家收割核心区`;
    } else if (!isHighProb && !isHighRisk) {
        quadKey="C_SPECULATE"; quadLabel="🅲 博弈区"; quadColor="#eab308"; quadPos="极小仓";
        quadRec="分歧大、结构混乱"; quadDetail="C类：低概率+高赔率，极小仓位试探";
    } else {
        quadKey="D_AVOID"; quadLabel="🅳 放弃区"; quadColor="#a855f7"; quadPos="不建议参与";
        quadRec="全维度风险拉满"; quadDetail="D类：低概率+高风险，直接放弃";
    }
    
    return {
        match: {
            home: homeName, away: awayName,
            home_fifa: fifa_h, away_fifa: fifa_a,
            odds: {home: homeOdds, draw: drawOdds, away: awayOdds},
            handicap, overround: +overround.toFixed(3)
        },
        v1, v2, v3, v4, v5, v6, v7, v8,
        v9: { esv, quadrant: quadKey, quad_label: quadLabel, quad_color: quadColor, quad_pos: quadPos, quad_rec: quadRec, quad_detail: quadDetail, p_win_implied: +p_win.toFixed(3) },
        v10, v11, v12, v13, v14, v15,
        black_swan: { score: +blackSwanScore.toFixed(1), level: blackSwanLevel[1], color: blackSwanLevel[2], emoji: blackSwanLevel[3] },
        overall: { risk: ovRisk[1], color: ovRisk[2], emoji: ovRisk[3], level: ovRisk[0], score: overallScore, risk_distribution: riskDist },
        score_pred: scorePred
    };
}
