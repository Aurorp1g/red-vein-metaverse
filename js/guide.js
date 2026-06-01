var VirtualGuide = (function() {
    var guideData = {
        welcome: {
            title: "欢迎参观",
            messages: [
                "尊敬的访客您好！欢迎来到\"红色记忆·百年征程\"虚拟展厅。我是您的专属导览员小星，将带领您一起回顾中国共产党的百年光辉历程。",
                "本展厅运用元宇宙数字技术，通过沉浸式空间叙事、AI智能导览与多模态交互，为您重现那些改变中国命运的伟大时刻。",
                "展厅共分为四大历史篇章：开天辟地、改天换地、翻天覆地、惊天动地；并特设红色精神谱系、英雄人物、经典作品、红色地标四大专题展厅。",
                "在这里，您将看到从上海石库门到嘉兴南湖的红船启航，从井冈山的星星之火到新时代的伟大征程。每一个场景都承载着一段波澜壮阔的历史记忆。",
                "请您点击下方导航按钮自由探索，或跟随我的语音讲解逐步参观。如果您需要了解某个展品的详细信息，只需点击对应展项即可触发深度讲解。",
                "现在，让我们穿越时空隧道，回到1921年那个风雨如晦的年代，去见证一个伟大政党的诞生吧！"
            ]
        },
        era1: {
            title: "开天辟地·救国大业",
            messages: [
                "我们现在来到了第一篇章——\"开天辟地·救国大业\"。时间跨度为1921年至1949年，这是新民主主义革命时期，是中国共产党带领人民浴血奋战、救亡图存的二十八年。",
                "1921年7月23日，中国共产党第一次全国代表大会在上海法租界望志路106号召开。后因法租界巡捕搜查，会议转移至浙江嘉兴南湖的一艘游船上继续举行。",
                "中共一大的召开宣告了中国共产党的正式成立。这是中华民族发展史上开天辟地的大事变，中国革命的面貌从此焕然一新。出席大会的代表有毛泽东、董必武等13人，代表全国50多名党员。",
                "1924年至1927年，国共两党实现第一次合作，掀起了反帝反封建的大革命高潮。北伐战争势如破竹，从珠江流域打到长江流域，沉重打击了北洋军阀统治。",
                "然而，1927年蒋介石、汪精卫先后发动反革命政变，大肆屠杀共产党员和革命群众。面对血雨腥风，中国共产党人没有屈服，而是奋起反抗。",
                "1927年8月1日，周恩来、贺龙、叶挺、朱德、刘伯承等领导发动南昌起义，打响了武装反抗国民党反动派的第一枪。这一天后来被定为中国人民解放军的建军节。",
                "同年9月，毛泽东领导发动秋收起义，随后率领部队向井冈山进军。1928年4月，朱德、陈毅率南昌起义余部与毛泽东会师，成立中国工农红军第四军。",
                "井冈山革命根据地的创建，开辟了\"农村包围城市、武装夺取政权\"的正确道路。在这里，党制定了土地革命路线，开展了轰轰烈烈的土地革命，赢得了广大农民的衷心拥护。",
                "1934年10月，由于第五次反\"围剿\"失败，中央红军被迫实行战略转移，开始了举世闻名的长征。湘江战役中，红军将士浴血奋战，血染湘江，付出了惨重代价。",
                "1935年1月，遵义会议召开。会议纠正了军事指挥上的错误，确立了毛泽东在党中央和红军的领导地位。这次会议在极端危急的历史关头，挽救了党、挽救了红军、挽救了中国革命。",
                "遵义会议后，红军四渡赤水、巧渡金沙江、强渡大渡河、飞夺泸定桥、翻雪山、过草地，历经千难万险，纵横十余省，行程约两万五千里。",
                "1936年10月，红一、二、四方面军在甘肃会宁胜利会师，宣告长征圆满结束。长征铸就了伟大的长征精神，成为中国共产党人精神谱系中的璀璨明珠。",
                "1931年九一八事变后，中国共产党率先举起抗日旗帜。1936年西安事变的和平解决，促成了抗日民族统一战线的建立。全民族抗战爆发后，八路军、新四军深入敌后，开展游击战争。",
                "平型关大捷打破了日军不可战胜的神话，百团大战振奋了全国军民抗战信心。在艰苦卓绝的抗战中，中国共产党发挥了中流砥柱作用，杨靖宇、赵一曼、左权等无数英烈血洒疆场。",
                "1945年8月，中国人民取得抗日战争的伟大胜利。这是近代以来中国人民反抗外敌入侵的第一次完全胜利，为世界反法西斯战争作出了巨大贡献。",
                "抗战胜利后，国民党反动派悍然发动全面内战。中国共产党领导人民解放军进行战略防御、战略进攻和战略决战。辽沈、淮海、平津三大战役歼灭国民党军154万余人，奠定了全国胜利的基础。",
                "1949年4月，百万雄师过大江，解放南京，宣告国民党反动统治的覆灭。毛泽东写下\"宜将剩勇追穷寇，不可沽名学霸王\"的豪迈诗篇。",
                "1949年10月1日，毛泽东主席在天安门城楼上庄严宣告：\"中华人民共和国中央人民政府今天成立了！\"中国人民从此站起来了，中华民族任人宰割的时代一去不复返！"
            ]
        },
        era2: {
            title: "改天换地·兴国大业",
            messages: [
                "我们现在来到了第二篇章——\"改天换地·兴国大业\"。时间跨度为1949年至1978年，这是社会主义革命和建设时期，是中国共产党带领人民自力更生、艰苦奋斗的二十九年。",
                "新中国成立之初，面临着极其严峻的形势：国民经济濒于崩溃，物价飞涨，匪患严重，国际环境险恶。中国共产党领导人民迅速恢复国民经济，稳定物价，进行了土地改革，废除了封建土地所有制。",
                "1950年至1953年，中国人民志愿军跨过鸭绿江，进行了伟大的抗美援朝战争。在极端艰苦的条件下，志愿军将士打败了武装到牙齿的美帝国主义，保卫了新生的人民政权，打出了国威军威。",
                "上甘岭战役中，志愿军战士以坑道为阵地，与敌人反复争夺43昼夜，创造了世界战争史上的奇迹。黄继光用胸膛堵住枪眼，邱少云烈火焚身岿然不动，他们的英雄事迹永载史册。",
                "1953年，党提出了过渡时期总路线，开始对农业、手工业和资本主义工商业进行社会主义改造。到1956年底，三大改造基本完成，标志着社会主义制度在中国的确立。",
                "1954年，第一届全国人民代表大会召开，通过了《中华人民共和国宪法》，确立了人民代表大会制度这一根本政治制度。",
                "1956年，党的八大正确分析了国内主要矛盾，提出集中力量发展社会生产力的任务。然而此后，党在探索社会主义建设道路中经历了曲折，包括\"大跃进\"和人民公社化运动的失误。",
                "面对困难，党中央及时进行调整。1960年代初期，大庆油田的开发建设打破了帝国主义对我国的经济封锁。以王进喜为代表的石油工人，以\"宁肯少活二十年，拼命也要拿下大油田\"的豪情，甩掉了中国贫油国的帽子。",
                "同一时期，河南林县人民在悬崖峭壁上开凿红旗渠，引漳河水入林县，历时十年建成\"人工天河\"，铸就了自力更生、艰苦创业的红旗渠精神。",
                "在科技领域，1964年第一颗原子弹爆炸成功，1967年第一颗氢弹爆炸成功，1970年第一颗人造地球卫星\"东方红一号\"发射成功，\"两弹一星\"的伟大成就极大提升了中国的国际地位。",
                "钱学森、邓稼先、郭永怀等一大批科学家隐姓埋名、默默奉献，用青春和热血铸就了共和国的核盾牌。他们的名字值得我们永远铭记。",
                "这一时期还涌现了雷锋、焦裕禄、王进喜等一大批英雄模范人物。雷锋\"把有限的生命投入到无限的为人民服务之中\"，焦裕禄带领兰考人民治理风沙直至生命最后一刻。",
                "尽管经历了曲折，但这一时期我国初步建立了独立的、比较完整的工业体系和国民经济体系，为后来的改革开放奠定了重要的物质技术基础。",
                "1971年，中华人民共和国恢复在联合国的合法席位，中国外交取得重大突破。1972年尼克松访华，中美关系开始走向正常化，中国在国际舞台上的地位日益提升。"
            ]
        },
        era3: {
            title: "翻天覆地·富国大业",
            messages: [
                "我们现在来到了第三篇章——\"翻天覆地·富国大业\"。时间跨度为1978年至2012年，这是改革开放和社会主义现代化建设新时期，是中国大踏步赶上时代的三十四年。",
                "1978年12月18日至22日，党的十一届三中全会在北京召开。全会果断结束\"以阶级斗争为纲\"，重新确立解放思想、实事求是的思想路线，作出把党和国家工作中心转移到经济建设上来、实行改革开放的历史性决策。",
                "这次会议实现了新中国成立以来党的历史上具有深远意义的伟大转折，开启了改革开放和社会主义现代化建设新时期。中国的发展从此驶入快车道。",
                "改革从农村开始。安徽凤阳小岗村18位农民按下红手印，实行\"大包干\"，拉开了农村改革的序幕。家庭联产承包责任制迅速在全国推开，极大地调动了农民生产积极性。",
                "1980年，深圳、珠海、汕头、厦门四个经济特区建立，成为中国对外开放的重要窗口。深圳从一个小渔村迅速崛起为现代化大都市，创造了举世瞩目的\"深圳速度\"。",
                "1982年，党的十二大提出\"建设有中国特色的社会主义\"重大命题。1987年，党的十三大系统阐述了社会主义初级阶段理论，确立了\"一个中心、两个基本点\"的基本路线。",
                "1992年，邓小平同志发表南方谈话，深刻回答了长期困扰和束缚人们思想的许多重大认识问题，提出\"发展才是硬道理\"\"计划和市场都是经济手段\"等重要论断，推动改革开放进入新阶段。",
                "同年，党的十四大明确提出建立社会主义市场经济体制的改革目标。此后，国有企业改革、财税金融改革、社会保障制度改革全面推进，市场在资源配置中的基础性作用不断增强。",
                "1997年7月1日，中国政府对香港恢复行使主权；1999年12月20日，对澳门恢复行使主权。洗雪百年国耻，\"一国两制\"的伟大构想成功实践。",
                "2001年12月11日，中国正式加入世界贸易组织，标志着中国对外开放进入新阶段。中国经济深度融入全球经济体系，成为世界经济增长的重要引擎。",
                "2003年，党中央提出科学发展观，强调以人为本、全面协调可持续发展。同年，神舟五号载人飞船成功发射，杨利伟成为中国首位航天员，中华民族千年飞天梦圆。",
                "2008年5月12日，汶川特大地震突如其来。在党中央坚强领导下，全国上下万众一心、众志成城，开展了气壮山河的抗震救灾斗争，展现了伟大的抗震救灾精神。",
                "同年8月，北京成功举办第29届夏季奥林匹克运动会。中国以51枚金牌首次登上奥运金牌榜榜首，向世界展示了开放、自信、文明的大国形象。",
                "这一时期，三峡水利枢纽工程建成，青藏铁路通车，西气东输、西电东送等重大工程相继完成，基础设施建设取得历史性成就。",
                "2010年，中国超越日本成为世界第二大经济体。中国人民的生活水平实现了从温饱不足到总体小康的历史性跨越，书写了人类发展史上的伟大传奇。"
            ]
        },
        era4: {
            title: "惊天动地·强国大业",
            messages: [
                "我们现在来到了第四篇章——\"惊天动地·强国大业\"。时间跨度为2012年至今，这是中国特色社会主义新时代，是中华民族迎来从站起来、富起来到强起来伟大飞跃的新征程。",
                "2012年11月，党的十八大召开，提出\"两个一百年\"奋斗目标：在中国共产党成立一百年时全面建成小康社会，在新中国成立一百年时建成富强民主文明和谐的社会主义现代化国家。",
                "以习近平同志为核心的党中央，以伟大的历史主动精神、巨大的政治勇气、强烈的责任担当，统筹国内国际两个大局，推动党和国家事业取得历史性成就、发生历史性变革。",
                "2013年，习近平总书记提出共建\"一带一路\"倡议，旨在借用古代丝绸之路的历史符号，高举和平发展的旗帜，积极发展与沿线国家的经济合作伙伴关系。至今，中国已与150多个国家和30多个国际组织签署合作文件。",
                "2014年，党的十八届四中全会专题研究全面推进依法治国，开启了法治中国建设新征程。2017年，党的十九大宣告中国特色社会主义进入新时代，明确我国社会主要矛盾已经转化为人民日益增长的美好生活需要和不平衡不充分的发展之间的矛盾。",
                "2019年，新中国成立70周年盛典在天安门广场隆重举行，展示了新时代中国强大的综合国力和国防实力。同年，北京大兴国际机场正式投运，被誉为\"新世界七大奇迹\"之首。",
                "2020年，面对突如其来的新冠肺炎疫情，党中央坚持人民至上、生命至上，迅速打响疫情防控的人民战争、总体战、阻击战。全国上下守望相助、共克时艰，铸就了生命至上、举国同心、舍生忘死、尊重科学、命运与共的伟大抗疫精神。",
                "2021年7月1日，庆祝中国共产党成立100周年大会在天安门广场隆重举行。习近平总书记庄严宣告：经过全党全国各族人民持续奋斗，我们实现了第一个百年奋斗目标，在中华大地上全面建成了小康社会！",
                "脱贫攻坚战中，党中央把脱贫攻坚作为全面建成小康社会的底线任务，组织实施了人类历史上规模最大、力度最强的脱贫攻坚战。现行标准下9899万农村贫困人口全部脱贫，832个贫困县全部摘帽，12.8万个贫困村全部出列，创造了人类减贫史上的奇迹。",
                "在科技创新领域，中国取得了令世界瞩目的成就：北斗卫星导航系统全面建成并开通服务，嫦娥五号实现月球采样返回，天问一号成功着陆火星，中国空间站全面建成，C919大飞机正式交付，国产首艘大型邮轮\"爱达·魔都号\"命名交付。",
                "2022年，北京成功举办冬奥会、冬残奥会，北京成为全球首个\"双奥之城\"。同年，党的二十大擘画了全面建设社会主义现代化国家、以中国式现代化全面推进中华民族伟大复兴的宏伟蓝图。",
                "2023年，国产大飞机C919实现商业运营，首艘国产大型邮轮\"爱达·魔都号\"正式启航，国产大型邮轮实现零的突破。华为Mate60系列手机搭载国产芯片发布，标志着中国在高端芯片领域取得重要突破。",
                "2024年，嫦娥六号完成人类首次月球背面采样返回，深中通道建成通车，缩短了珠江口两岸的时空距离。中国新能源汽车产销量连续多年位居全球第一，光伏、风电装机容量世界第一。",
                "新时代十年，国内生产总值从54万亿元增长到超过120万亿元，人均GDP突破1.2万美元。中国对世界经济增长的平均贡献率超过30%，成为全球经济最大增长引擎。",
                "面对百年未有之大变局，中国共产党带领全国人民踔厉奋发、勇毅前行，以中国式现代化全面推进中华民族伟大复兴，为人类和平与发展事业作出新的更大贡献！"
            ]
        },
        spirit: {
            title: "红色精神谱系",
            messages: [
                "现在我们来到红色精神谱系展厅。中国共产党在百年奋斗中，形成了一系列伟大精神，构筑起了中国共产党人的精神谱系。这些精神跨越时空、历久弥新，是我们党宝贵的精神财富。",
                "2021年7月1日，习近平总书记在庆祝中国共产党成立100周年大会上，首次提出并深刻阐释了伟大建党精神：坚持真理、坚守理想，践行初心、担当使命，不怕牺牲、英勇斗争，对党忠诚、不负人民。这是中国共产党的精神之源。",
                "新民主主义革命时期，党培育形成了井冈山精神、苏区精神、长征精神、遵义会议精神、延安精神、抗战精神、红岩精神、西柏坡精神、照金精神、东北抗联精神、南泥湾精神、太行精神、大别山精神、沂蒙精神、老区精神等。",
                "井冈山精神的核心内涵是：坚定信念、艰苦奋斗，实事求是、敢闯新路，依靠群众、勇于胜利。在井冈山斗争时期，红军将士在极端困难的条件下，燃起了中国革命的星星之火。",
                "长征精神的核心内涵是：把全国人民和中华民族的根本利益看得高于一切，坚定革命的理想和信念，坚信正义事业必然胜利；为了救国救民，不怕任何艰难险阻，不惜付出一切牺牲。",
                "延安精神的主要内容是：坚定正确的政治方向，解放思想、实事求是的思想路线，全心全意为人民服务的根本宗旨，自力更生、艰苦奋斗的创业精神。延安时期，党开展了整风运动和大生产运动，培育了良好的党风、学风、文风。",
                "社会主义革命和建设时期，党培育形成了抗美援朝精神、\"两弹一星\"精神、雷锋精神、焦裕禄精神、大庆精神、铁人精神、红旗渠精神、北大荒精神、塞罕坝精神、老西藏精神、西迁精神等。",
                "抗美援朝精神的核心是：祖国和人民利益高于一切、为了祖国和民族的尊严而奋不顾身的爱国主义精神，英勇顽强、舍生忘死的革命英雄主义精神。",
                "改革开放和社会主义现代化建设新时期，党培育形成了改革开放精神、特区精神、抗洪精神、抗击\"非典\"精神、抗震救灾精神、载人航天精神、劳模精神、青藏铁路精神、女排精神等。",
                "中国特色社会主义新时代，党培育形成了脱贫攻坚精神、抗疫精神、探月精神、新时代北斗精神、丝路精神、北京冬奥精神等。脱贫攻坚精神是：上下同心、尽锐出战，精准务实、开拓创新，攻坚克难、不负人民。",
                "这些伟大精神，集中体现了党的坚定信念、根本宗旨和优良作风，凝聚着中国共产党人艰苦奋斗、牺牲奉献、开拓进取的伟大品格，已经深深融入中华民族的血脉和灵魂，是激励我们奋勇前进的强大精神动力。"
            ]
        },
        heroes: {
            title: "英雄人物",
            messages: [
                "现在我们来到英雄人物展厅。在这里，您将认识一批为民族独立、人民解放和国家富强英勇献身的革命先烈、英雄模范和时代楷模。他们用生命和热血铸就了共和国的精神丰碑。",
                "陈独秀、李大钊是中国共产党的主要创始人。李大钊是中国最早的马克思主义传播者，他预言\"试看将来的环球，必是赤旗的世界\"。1927年，他被奉系军阀张作霖逮捕杀害，年仅38岁。",
                "瞿秋白是党的早期主要领导人之一，也是杰出的马克思主义理论家。1935年在福建长汀被捕后，他高唱《国际歌》从容就义，年仅36岁。他留下的《多余的话》展现了一个共产党人的真实与坦诚。",
                "方志敏是赣东北革命根据地和红十军的主要创建者。他在狱中写下了《可爱的中国》《清贫》等不朽篇章，表达了对中国光明未来的坚定信念。1935年，他在南昌英勇就义。",
                "杨靖宇是东北抗日联军的主要创建者和领导人。1940年，在冰天雪地、弹尽粮绝的情况下，他孤身一人与大量日寇周旋战斗几昼夜后壮烈牺牲。敌人解剖他的遗体，发现胃里只有草根、树皮和棉絮。",
                "赵一曼是著名抗日女英雄。1935年在战斗中负伤被俘，在狱中遭受酷刑仍坚贞不屈。就义前，她给幼子留下遗书：\"母亲对于你没有能尽到教育的责任，实在是遗憾的事情……在你长大成人之后，希望不要忘记你的母亲是为国而牺牲的！\"",
                "刘胡兰是已知的中国共产党女烈士中年龄最小的一位。1947年，年仅15岁的她在国民党军进袭文水县时被捕，面对敌人的铡刀，她大义凛然，从容就义。毛泽东主席为她题词：\"生的伟大，死的光荣。\"",
                "董存瑞在1948年解放隆化的战斗中，以身体做支架，手托炸药包炸毁敌人碉堡，为部队开辟了前进道路，牺牲时年仅19岁。",
                "在抗美援朝战争中，黄继光在上甘岭战役中用胸膛堵住敌人枪眼，邱少云在潜伏任务中烈火焚身岿然不动直至壮烈牺牲。还有抱起炸药包与敌人同归于尽的杨根思，他们的英雄壮举惊天地、泣鬼神。",
                "社会主义建设时期，\"铁人\"王进喜是大庆油田的杰出代表。他带领1205钻井队艰苦创业，曾纵身跳进泥浆池用身体搅拌泥浆，制服了井喷，被誉为\"铁人\"。",
                "雷锋是全心全意为人民服务的楷模。他在平凡的岗位上做出了不平凡的事迹，\"把有限的生命投入到无限的为人民服务之中\"。他的\"钉子精神\"和助人为乐的品质影响了几代中国人。",
                "焦裕禄是县委书记的榜样。他带领兰考人民治理风沙、内涝、盐碱三害，身患肝癌仍坚持工作，直到生命最后一刻。他临终前说：\"我死后只有一个要求，要求组织上把我运回兰考，埋在沙堆上……\"",
                "孔繁森两次进藏工作，历时十载，为西藏的发展呕心沥血。他收养了三个藏族孤儿，三次卖血900毫升换取生活费。1994年，他在考察途中因车祸不幸殉职，年仅50岁。",
                "袁隆平是\"杂交水稻之父\"。他一生致力于杂交水稻技术的研究、应用与推广，发明\"三系法\"籼型杂交水稻，成功研究出\"两系法\"杂交水稻，创建了超级杂交稻技术体系，为解决中国粮食安全和世界饥饿问题作出了卓越贡献。",
                "这些英雄人物虽然生活在不同年代，但他们都有一颗赤诚的爱国之心，都为了中国人民的幸福和中华民族的复兴作出了卓越贡献。他们的名字和事迹将永远铭刻在人民心中！"
            ]
        },
        classics: {
            title: "经典作品",
            messages: [
                "现在我们来到经典经典作品展厅。这里展示了中国共产党领导下产生的优秀文艺作品，包括红色电影、文学著作、音乐作品、戏剧等。这些作品记录了历史，传承了红色基因，是进行革命传统教育的重要载体。",
                "在文学领域，《红岩》是一部描写重庆解放前夕地下斗争的革命小说，塑造了江姐、许云峰、成岗、刘思扬等英雄形象。江姐在狱中遭受竹签钉手指的酷刑仍坚贞不屈，她的形象成为共产党人的光辉典范。",
                "《红日》反映了解放战争时期华东野战军与国民党军队在涟水、莱芜、孟良崮三次战役的故事，展现了人民解放军指战员的英雄气概和革命乐观主义精神。",
                "《铁道游击队》讲述了抗日战争时期，鲁南铁路沿线的一支游击队与日军斗智斗勇的故事。\"爬上飞快的火车，像骑上奔驰的骏马……\"这首插曲至今广为传唱。",
                "《林海雪原》描写了解放战争初期，解放军小分队在东北深山老林剿匪的故事。侦察英雄杨子荣化装成土匪深入匪巢，与座山雕斗智斗勇，成为家喻户晓的英雄形象。",
                "《青春之歌》是著名女作家杨沫的代表作品，描写了知识分子林道静从个人反抗到走上革命道路的成长历程，是新中国文学史上第一部正面描写知识分子思想改造的长篇小说。",
                "《保卫延安》是杜鹏程创作的长篇小说，以延安保卫战为背景，展现了人民解放军在极端困难条件下与国民党军队的殊死搏斗，塑造了周大勇等英雄形象。",
                "《红旗谱》是梁斌创作的长篇小说，以冀中平原朱、严两家农民三代人的斗争历程为主线，展现了中国农民从自发反抗到自觉革命的历史转变。",
                "在音乐领域，《义勇军进行曲》由田汉作词、聂耳作曲，原是电影《风云儿女》的主题歌。1949年被确定为中华人民共和国代国歌，1982年正式定为国歌。\"起来！不愿做奴隶的人们！\"激励着一代又一代中华儿女。",
                "《黄河大合唱》是冼星海最重要的代表作，以黄河为象征，歌颂了中华民族不屈不挠的战斗精神。作品包括《黄河船夫曲》《黄河颂》《保卫黄河》等八个乐章，气势磅礴、震撼人心。",
                "《没有共产党就没有新中国》由曹火星于1943年创作。这首歌用朴实的语言道出了历史的真理，唱出了亿万人民的心声，至今仍是各类庆典活动中的必唱曲目。",
                "《东方红》是一首陕北民歌，后经改编成为歌颂毛泽东和中国共产党的经典歌曲。1964年，大型音乐舞蹈史诗《东方红》在人民大会堂首演，成为新中国文艺史上的经典之作。",
                "在戏剧和电影领域，《白毛女》讲述了贫苦农民的女儿喜儿被地主黄世仁迫害，逃入深山变成\"白毛女\"，最终被八路军解救的故事。\"旧社会把人变成鬼，新社会把鬼变成人\"的主题深刻感人。",
                "《沙家浜》是现代京剧样板戏之一，讲述了抗日战争时期江南新四军伤病员在沙家浜养伤，与当地群众共同抗击日伪军的故事。\"智斗\"一场中阿庆嫂的机智勇敢令人印象深刻。",
                "电影《闪闪的红星》讲述了少年潘冬子在革命战争中成长的故事。\"红星闪闪放光彩，红星灿灿暖胸怀\"的歌声和\"我是党的孩子\"的台词，影响了几代中国少年儿童。",
                "这些经典作品不仅是艺术的瑰宝，更是历史的见证。它们以生动的艺术形式再现了中国革命的艰苦历程，塑造了光辉的共产党人形象，传递了坚定的理想信念和崇高的革命精神。"
            ]
        },
        landmarks: {
            title: "红色地标",
            messages: [
                "现在我们来到红色地标展厅。这里展示了中国共产党历史上的重要革命圣地、纪念地和遗址。每一处地标都承载着一段峥嵘岁月，见证了中国共产党从诞生到壮大的光辉历程。",
                "上海中共一大会址是中国共产党的诞生地。1921年7月23日，中国共产党第一次全国代表大会在这里召开。这座石库门建筑见证了中国历史上开天辟地的大事变。",
                "浙江嘉兴南湖红船是中共一大的续会地点。会议在南湖的一艘游船上完成议程，通过了党的纲领和决议，选举了中央领导机构，宣告了中国共产党的正式成立。红船精神由此诞生：开天辟地、敢为人先的首创精神，坚定理想、百折不挠的奋斗精神。",
                "井冈山位于江西、湖南两省交界处。1927年10月，毛泽东率领秋收起义部队到达井冈山，创建了中国第一个农村革命根据地。这里是中国革命的摇篮，点燃了工农武装割据的星星之火。",
                "江西瑞金是中华苏维埃共和国临时中央政府的诞生地，被誉为\"红色故都\"\"共和国摇篮\"。在这里，党进行了建立红色政权的伟大探索，为后来新中国的政权建设积累了宝贵经验。",
                "福建古田会议会址是1929年古田会议的召开地。这次会议确立了思想建党、政治建军的原则，确立了党对军队绝对领导的根本原则，是人民军队建设史上的里程碑。",
                "贵州遵义会议会址是1935年遵义会议的召开地。这次会议在极端危急的历史关头，挽救了党、挽救了红军、挽救了中国革命，是中国共产党从幼稚走向成熟的标志。",
                "陕西延安是革命圣地。1935年至1948年，党中央在延安和陕北生活战斗了13个春秋。延安时期，党领导了抗日战争、解放战争和整风运动、大生产运动，培育了伟大的延安精神。",
                "河北西柏坡是解放战争的指挥中心。1948年5月至1949年3月，党中央在这里指挥了辽沈、淮海、平津三大战役，召开了七届二中全会，提出了\"两个务必\"的著名论断。",
                "北京天安门广场是中华人民共和国的心脏。1949年10月1日，毛泽东主席在这里庄严宣告中华人民共和国成立。广场中央的人民英雄纪念碑，镌刻着为民族独立和人民解放英勇献身的革命先烈的名字。",
                "北京卢沟桥是1937年七七事变的发生地，标志着全民族抗战的开始。中国人民抗日战争纪念馆坐落于此，是全国唯一一座全面反映中国人民抗日战争历史的大型综合性专题纪念馆。",
                "江苏南京侵华日军南京大屠杀遇难同胞纪念馆是为铭记侵华日军攻占南京后制造的惨无人道的南京大屠杀的暴行而筹建。纪念馆通过大量史料揭露了日本侵略者的罪行，提醒人们勿忘国耻、珍爱和平。",
                "北京香山革命纪念地是1949年党中央进驻北平后的首个驻地。毛泽东同志在这里指挥了渡江战役，筹备了新政协，起草了《论人民民主专政》等重要文献。",
                "这些红色地标是进行革命传统教育和爱国主义教育的重要基地。它们见证了中国共产党团结带领人民进行革命、建设、改革的伟大历程，是传承红色基因、赓续红色血脉的生动教材。"
            ]
        },
        ending: {
            title: "参观结束",
            messages: [
                "尊敬的访客，我们的\"红色记忆·百年征程\"虚拟展厅参观到此结束。感谢您跟随我小星一起回顾了中国共产党波澜壮阔的百年历程。",
                "回望百年，中国共产党团结带领中国人民，在新民主主义革命时期浴血奋战、百折不挠，在社会主义革命和建设时期自力更生、发愤图强，在改革开放和社会主义现代化建设新时期解放思想、锐意进取，在中国特色社会主义新时代自信自强、守正创新。",
                "从石库门到天安门，从兴业路到复兴路，中国共产党走过的百年征程，是一部开天辟地、改天换地、翻天覆地、惊天动地的伟大史诗。",
                "历史川流不息，精神代代相传。伟大建党精神和中国共产党人的精神谱系，跨越时空、历久弥新，已经深深融入中华民族的血脉和灵魂，是激励我们奋勇前进的强大精神动力。",
                "习近平总书记指出：\"一切向前走，都不能忘记走过的路；走得再远、走到再光辉的未来，也不能忘记走过的过去，不能忘记为什么出发。\"",
                "作为新时代的青年，我们要从党的百年奋斗历程中汲取智慧和力量，传承红色基因，赓续红色血脉，坚定理想信念，练就过硬本领。",
                "让我们不忘初心、牢记使命，在新征程上继续奋勇前进，为实现中华民族伟大复兴的中国梦贡献青春力量！",
                "如果您想重温某个展厅的内容，可以随时点击导航按钮重新参观。展厅将持续更新，不断充实新的史料和展项。",
                "再次感谢您的参观！愿红色记忆照亮前行之路，愿百年征程激励奋斗之心。祝您参观愉快，期待与您再次相见！"
            ]
        }
    };

    var currentGuide = null;
    var currentIndex = 0;
    var isSpeaking = false;
    var utterance = null;
    var panel = null;
    var contentArea = null;
    var progressFill = null;
    var progressText = null;
    var btnPrev = null;
    var btnNext = null;
    var btnSpeak = null;
    var btnAuto = null;
    var isDragging = false;
    var dragOffsetX = 0;
    var dragOffsetY = 0;

    function init() {
        createPanel();
        bindEvents();
        checkUrlParams();
    }

    function checkUrlParams() {
        var params = new URLSearchParams(window.location.search);
        var guide = params.get('guide');
        if (guide && guideData[guide]) {
            selectGuide(guide);
        }
    }

    function createPanel() {
        var btn = document.createElement('button');
        btn.className = 'guide-floating-btn';
        btn.id = 'guideFloatingBtn';
        btn.innerHTML = '<svg viewBox="0 0 24 24"><path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3zm5.91-3c-.49 0-.9.36-.98.85C16.52 14.2 14.47 16 12 16s-4.52-1.8-4.93-4.15c-.08-.49-.49-.85-.98-.85-.61 0-1.09.54-1 1.14.49 3 2.89 5.35 5.91 5.78V20c0 .55.45 1 1 1s1-.45 1-1v-2.08c3.02-.43 5.42-2.78 5.91-5.78.1-.6-.39-1.14-1-1.14z"/></svg>';
        document.body.appendChild(btn);

        panel = document.createElement('div');
        panel.className = 'guide-panel';
        panel.id = 'guidePanel';
        panel.innerHTML = createPanelHTML();
        document.body.appendChild(panel);

        bindPanelElements();
        bindDragEvents();
    }

    function bindDragEvents() {
        var header = panel.querySelector('.guide-header');

        header.addEventListener('mousedown', function(e) {
            if (e.target.classList.contains('guide-close')) return;

            isDragging = true;
            panel.style.transition = 'none';

            var rect = panel.getBoundingClientRect();
            dragOffsetX = e.clientX - rect.left;
            dragOffsetY = e.clientY - rect.top;

            panel.style.left = rect.left + 'px';
            panel.style.right = 'auto';
            panel.style.bottom = 'auto';
            panel.style.top = rect.top + 'px';

            panel.classList.add('dragging');
        });

        document.addEventListener('mousemove', function(e) {
            if (!isDragging) return;

            var newX = e.clientX - dragOffsetX;
            var newY = e.clientY - dragOffsetY;

            var maxX = window.innerWidth - panel.offsetWidth;
            var maxY = window.innerHeight - panel.offsetHeight;

            newX = Math.max(0, Math.min(newX, maxX));
            newY = Math.max(0, Math.min(newY, maxY));

            panel.style.left = newX + 'px';
            panel.style.top = newY + 'px';
        });

        document.addEventListener('mouseup', function() {
            if (isDragging) {
                isDragging = false;
                panel.style.transition = '';
                panel.classList.remove('dragging');
            }
        });

        header.addEventListener('touchstart', function(e) {
            if (e.target.classList.contains('guide-close')) return;

            isDragging = true;
            panel.style.transition = 'none';

            var touch = e.touches[0];
            var rect = panel.getBoundingClientRect();
            dragOffsetX = touch.clientX - rect.left;
            dragOffsetY = touch.clientY - rect.top;

            panel.style.left = rect.left + 'px';
            panel.style.right = 'auto';
            panel.style.bottom = 'auto';
            panel.style.top = rect.top + 'px';

            panel.classList.add('dragging');
        }, { passive: true });

        document.addEventListener('touchmove', function(e) {
            if (!isDragging) return;

            var touch = e.touches[0];
            var newX = touch.clientX - dragOffsetX;
            var newY = touch.clientY - dragOffsetY;

            var maxX = window.innerWidth - panel.offsetWidth;
            var maxY = window.innerHeight - panel.offsetHeight;

            newX = Math.max(0, Math.min(newX, maxX));
            newY = Math.max(0, Math.min(newY, maxY));

            panel.style.left = newX + 'px';
            panel.style.top = newY + 'px';
        }, { passive: true });

        document.addEventListener('touchend', function() {
            if (isDragging) {
                isDragging = false;
                panel.style.transition = '';
                panel.classList.remove('dragging');
            }
        });
    }

    function createPanelHTML() {
        var listItems = '';
        var sections = ['welcome', 'era1', 'era2', 'era3', 'era4', 'spirit', 'heroes', 'classics', 'landmarks', 'ending'];
        var sectionNames = {
            welcome: '欢迎词',
            era1: '开天辟地',
            era2: '改天换地',
            era3: '翻天覆地',
            era4: '惊天动地',
            spirit: '精神谱系',
            heroes: '英雄人物',
            classics: '经典作品',
            landmarks: '红色地标',
            ending: '参观结束'
        };
        var sectionLinks = {
            welcome: { type: 'anchor', target: 'hero' },
            era1: { type: 'anchor', target: 'era1' },
            era2: { type: 'anchor', target: 'era2' },
            era3: { type: 'anchor', target: 'era3' },
            era4: { type: 'anchor', target: 'era4' },
            spirit: { type: 'page', target: 'spirit.html' },
            heroes: { type: 'page', target: 'heroes.html' },
            classics: { type: 'page', target: 'classics.html' },
            landmarks: { type: 'page', target: 'landmarks.html' },
            ending: { type: 'anchor', target: 'footer' }
        };

        sections.forEach(function(key) {
            listItems += '<div class="guide-list-item" data-guide="' + key + '" data-link=\'' + JSON.stringify(sectionLinks[key]) + '\'>' +
                '<h4>' + sectionNames[key] + '</h4>' +
                '<p>' + guideData[key].title + '</p></div>';
        });

        return '<div class="guide-header">' +
            '<h3>AI导览员</h3>' +
            '<button class="guide-close" id="guideClose">&times;</button></div>' +
            '<div class="guide-avatar">' +
            '<div class="guide-avatar-figure">👩‍🏫</div>' +
            '<div class="guide-avatar-info"><h4>导览员小星</h4><p>随时为您讲解红色历史</p></div></div>' +
            '<div class="guide-content" id="guideContent"></div>' +
            '<div class="guide-controls">' +
            '<button class="guide-btn" id="guidePrev">⏮ 上一段</button>' +
            '<button class="guide-btn" id="guideSpeak">🔊 朗读</button>' +
            '<button class="guide-btn" id="guideNext">下一段 ⏭</button></div>' +
            '<div class="guide-progress">' +
            '<div class="guide-progress-bar"><div class="guide-progress-fill" id="guideProgressFill"></div></div>' +
            '<div class="guide-progress-text" id="guideProgressText">0 / 0</div></div>' +
            '<div class="guide-list" id="guideList">' + listItems + '</div>';
    }

    function bindPanelElements() {
        contentArea = document.getElementById('guideContent');
        progressFill = document.getElementById('guideProgressFill');
        progressText = document.getElementById('guideProgressText');
        btnPrev = document.getElementById('guidePrev');
        btnNext = document.getElementById('guideNext');
        btnSpeak = document.getElementById('guideSpeak');
        var btnClose = document.getElementById('guideClose');

        btnPrev.addEventListener('click', prevMessage);
        btnNext.addEventListener('click', nextMessage);
        btnSpeak.addEventListener('click', toggleSpeak);
        btnClose.addEventListener('click', togglePanel);

        var listItems = document.querySelectorAll('.guide-list-item');
        listItems.forEach(function(item) {
            item.addEventListener('click', function() {
                var guideKey = this.getAttribute('data-guide');
                var linkData = JSON.parse(this.getAttribute('data-link'));

                if (linkData.type === 'page') {
                    window.location.href = linkData.target + '?guide=' + guideKey;
                } else {
                    var targetEl = document.getElementById(linkData.target);
                    if (targetEl) {
                        var offsetTop = targetEl.getBoundingClientRect().top + window.pageYOffset - 70;
                        window.scrollTo({ top: offsetTop, behavior: 'smooth' });
                    }
                }

                selectGuide(guideKey);
            });
        });
    }

    function bindEvents() {
        var btn = document.getElementById('guideFloatingBtn');
        btn.addEventListener('click', togglePanel);

        var observer = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    var id = entry.target.id;
                    if (id === 'era1') selectGuide('era1');
                    else if (id === 'era2') selectGuide('era2');
                    else if (id === 'era3') selectGuide('era3');
                    else if (id === 'era4') selectGuide('era4');
                    else if (id === 'spirit-section') selectGuide('spirit');
                    else if (id === 'heroes-section') selectGuide('heroes');
                    else if (id === 'classics-section') selectGuide('classics');
                    else if (id === 'landmarks-section') selectGuide('landmarks');
                    else if (id === 'footer') selectGuide('ending');
                }
            });
        }, { threshold: 0.3 });

        var sections = ['era1', 'era2', 'era3', 'era4', 'footer'];
        sections.forEach(function(id) {
            var el = document.getElementById(id);
            if (el) observer.observe(el);
        });
    }

    function togglePanel() {
        panel.classList.toggle('active');
        if (panel.classList.contains('active') && !currentGuide) {
            selectGuide('welcome');
        }
    }

    function selectGuide(key) {
        currentGuide = key;
        currentIndex = 0;

        var listItems = document.querySelectorAll('.guide-list-item');
        listItems.forEach(function(item) {
            item.classList.toggle('active', item.getAttribute('data-guide') === key);
        });

        showCurrentMessage();
        panel.classList.add('active');
    }

    function showCurrentMessage() {
        if (!currentGuide || !guideData[currentGuide]) return;

        var messages = guideData[currentGuide].messages;
        var html = '';

        for (var i = 0; i <= currentIndex && i < messages.length; i++) {
            var msg = messages[i];
            if (i === currentIndex) {
                msg = '<span class="guide-highlight">▶ </span>' + msg;
            }
            html += '<div class="guide-message"><p>' + msg + '</p></div>';
        }

        contentArea.innerHTML = html;
        contentArea.scrollTop = contentArea.scrollHeight;

        updateProgress();
    }

    function updateProgress() {
        if (!currentGuide) return;
        var messages = guideData[currentGuide].messages;
        var progress = ((currentIndex + 1) / messages.length) * 100;
        progressFill.style.width = progress + '%';
        progressText.textContent = (currentIndex + 1) + ' / ' + messages.length;

        btnPrev.disabled = currentIndex === 0;
        btnNext.disabled = currentIndex >= messages.length - 1;
    }

    function prevMessage() {
        if (currentIndex > 0) {
            stopSpeech();
            currentIndex--;
            showCurrentMessage();
        }
    }

    function nextMessage() {
        if (!currentGuide) return;
        var messages = guideData[currentGuide].messages;
        if (currentIndex < messages.length - 1) {
            stopSpeech();
            currentIndex++;
            showCurrentMessage();
        }
    }

    function toggleSpeak() {
        if (isSpeaking) {
            stopSpeech();
        } else {
            startSpeech();
        }
    }

    function startSpeech() {
        if (!currentGuide || !guideData[currentGuide]) return;

        var messages = guideData[currentGuide].messages;
        var text = messages[currentIndex];

        if ('speechSynthesis' in window) {
            utterance = new SpeechSynthesisUtterance(text);
            utterance.lang = 'zh-CN';
            utterance.rate = 0.9;
            utterance.pitch = 1.1;

            utterance.onstart = function() {
                isSpeaking = true;
                btnSpeak.classList.add('speaking');
                btnSpeak.textContent = '🔊 播放中';
            };

            utterance.onend = function() {
                isSpeaking = false;
                btnSpeak.classList.remove('speaking');
                btnSpeak.textContent = '🔊 朗读';
            };

            utterance.onerror = function() {
                isSpeaking = false;
                btnSpeak.classList.remove('speaking');
                btnSpeak.textContent = '🔊 朗读';
            };

            speechSynthesis.speak(utterance);
        }
    }

    function stopSpeech() {
        if ('speechSynthesis' in window) {
            speechSynthesis.cancel();
        }
        isSpeaking = false;
        btnSpeak.classList.remove('speaking');
        btnSpeak.textContent = '🔊 朗读';
    }

    init();

    return {
        selectGuide: selectGuide,
        nextMessage: nextMessage,
        prevMessage: prevMessage,
        toggleSpeak: toggleSpeak
    };
})();