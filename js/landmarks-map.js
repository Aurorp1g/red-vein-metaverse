/* 红色地标地图 start */

function initLandmarksMap() {
    const landmarksEl = document.getElementById('landmarks-map');
    if (!landmarksEl) return;

    if (window.landmarksMap && !window.landmarksMap.isDisposed()) {
        window.landmarksMap.dispose();
    }

    window.landmarksMap = echarts.init(landmarksEl);

    const pointData = [
        { name: "井冈山茨坪旧居群", province: "江西", value: [114.1581, 26.5759], description: "中国革命的摇篮", image: "images/landmarks/井冈山茨坪旧居群.jpg" },
        { name: "黄洋界保卫战遗址", province: "江西", value: [114.1234, 26.6100], description: "一夫当关，万夫莫开", image: "images/landmarks/黄洋界保卫战遗址.jpg" },
        { name: "茅坪八角楼", province: "江西", value: [114.1267, 26.5833], description: "《中国的红色政权为什么能够存在？》诞生地", image: "images/landmarks/茅坪八角楼.jpg" },
        { name: "南昌八一起义纪念馆", province: "江西", value: [115.8581, 28.6820], description: "军旗升起的地方", image: "images/landmarks/南昌八一起义纪念馆.jpg" },
        { name: "瑞金共和国摇篮", province: "江西", value: [116.0208, 25.8506], description: "共和国的摇篮", image: "images/landmarks/瑞金共和国摇篮.jpg" },
        { name: "遵义会议会址", province: "贵州", value: [106.9207, 27.6885], description: "生死攸关的转折点", image: "images/landmarks/遵义会议会址.jpg" },
        { name: "娄山关战斗遗址", province: "贵州", value: [106.8333, 27.9333], description: "雄关漫道真如铁", image: "images/landmarks/娄山关战斗遗址.jpg" },
        { name: "泸定桥", province: "四川", value: [102.2319, 29.9118], description: "大渡桥横铁索寒", image: "images/landmarks/泸定桥.jpg" },
        { name: "毛泽东同志故居", province: "湖南", value: [112.5214, 27.8927], description: "伟人故里", image: "images/landmarks/毛泽东同志故居.jpg" },
        { name: "刘少奇同志故居", province: "湖南", value: [112.5506, 28.2229], description: "花明楼", image: "images/landmarks/刘少奇同志故居.jpg" },
        { name: "彭德怀同志故居", province: "湖南", value: [112.5100, 27.7800], description: "彭德怀元帅故居", image: "images/landmarks/彭德怀同志故居.jpg" },
        { name: "枣园革命旧址", province: "陕西", value: [109.4590, 36.6275], description: "中共中央书记处旧址", image: "images/landmarks/枣园革命旧址.jpg" },
        { name: "杨家岭革命旧址", province: "陕西", value: [109.4583, 36.6275], description: "中共七大召开地", image: "images/landmarks/杨家岭革命旧址.jpg" },
        { name: "宝塔山", province: "陕西", value: [109.4976, 36.6004], description: "延安的象征", image: "images/landmarks/宝塔山.jpg" },
        { name: "西安事变纪念馆", province: "陕西", value: [108.9542, 34.2642], description: "张学良将军公馆", image: "images/landmarks/西安事变纪念馆.jpg" },
        { name: "八路军西安办事处纪念馆", province: "陕西", value: [108.9419, 34.2642], description: "八路军西安办事处", image: "images/landmarks/八路军西安办事处纪念馆.jpg" },
        { name: "西柏坡纪念馆", province: "河北", value: [113.9436, 38.3392], description: "新中国从这里走来", image: "images/landmarks/西柏坡纪念馆.jpg" },
        { name: "辽沈战役纪念馆", province: "辽宁", value: [121.1433, 41.1078], description: "解放战争的三大战役之一", image: "images/landmarks/辽沈战役纪念馆.jpg" },
        { name: "淮海战役纪念馆", province: "江苏", value: [117.1881, 34.2662], description: "60万战胜80万的奇迹", image: "images/landmarks/淮海战役纪念馆.jpg" },
        { name: "平津战役纪念馆", province: "天津", value: [117.2197, 39.1350], description: "北平和平解放", image: "images/landmarks/平津战役纪念馆.jpg" },
        { name: "渡江胜利纪念馆", province: "江苏", value: [118.7619, 32.0667], description: "钟山风雨起苍黄", image: "images/landmarks/渡江胜利纪念馆.jpg" },
        { name: "孟良崮战役纪念馆", province: "山东", value: [117.9517, 35.5792], description: "百万军中取上将首级", image: "images/landmarks/孟良崮战役纪念馆.jpg" },
        { name: "天安门广场", province: "北京", value: [116.3975, 39.9042], description: "新中国成立的地方", image: "images/landmarks/天安门广场.jpg" },
        { name: "中国人民革命军事博物馆", province: "北京", value: [116.3972, 39.9083], description: "国家级军事博物馆", image: "images/landmarks/中国人民革命军事博物馆.jpg" },
        { name: "香山革命旧址", province: "北京", value: [116.1833, 39.9972], description: "新中国从这里走来", image: "images/landmarks/香山革命旧址.jpg" },
        { name: "李大钊烈士陵园", province: "北京", value: [116.3158, 39.9543], description: "中国共产主义运动先驱", image: "images/landmarks/李大钊烈士陵园.jpg" },
        { name: "新文化运动纪念馆", province: "北京", value: [116.4158, 39.9036], description: "五四运动发源地", image: "images/landmarks/新文化运动纪念馆.jpg" },
        { name: "长辛店二七纪念馆", province: "北京", value: [116.2078, 39.8303], description: "工运圣地", image: "images/landmarks/长辛店二七纪念馆.jpg" },
        { name: "中国共产党第一次全国代表大会会址", province: "上海", value: [121.4755, 31.2333], description: "中国共产党的诞生地", image: "images/landmarks/中共一大会址.jpg" },
        { name: "中国共产党第二次全国代表大会会址", province: "上海", value: [121.4481, 31.2358], description: "首部党章诞生地", image: "images/landmarks/中共二大会址.jpg" },
        { name: "周公馆", province: "上海", value: [121.4522, 31.2167], description: "中共代表团驻沪办事处", image: "images/landmarks/周公馆.jpg" },
        { name: "嘉兴南湖红船", province: "浙江", value: [120.7556, 30.7467], description: "中国共产党诞生的重要见证", image: "images/landmarks/嘉兴南湖红船.jpg" },
        { name: "八路军驻洛办事处纪念馆", province: "河南", value: [112.4497, 34.6631], description: "八路军驻洛办事处", image: "images/landmarks/八路军驻洛办事处纪念馆.jpg" },
        { name: "八路军驻新疆办事处纪念馆", province: "新疆", value: [87.6236, 43.7925], description: "八路军驻新疆办事处", image: "images/landmarks/八路军驻新疆办事处纪念馆.jpg" },
        { name: "东北抗联博物馆", province: "黑龙江", value: [126.6342, 45.7631], description: "白山黑水间的抗联精神", image: "images/landmarks/东北抗联博物馆.jpg" },
        { name: "台儿庄大战纪念馆", province: "山东", value: [117.7303, 34.5639], description: "抗战首次重大胜利", image: "images/landmarks/台儿庄大战纪念馆.jpg" },
        { name: "广州起义纪念馆", province: "广东", value: [113.2564, 23.1290], description: "广州起义的革命精神", image: "images/landmarks/广州起义纪念馆.jpg" },
        { name: "百色起义纪念馆", province: "广西", value: [106.6186, 23.9016], description: "百色起义革命精神", image: "images/landmarks/百色起义纪念馆.jpg" },
        { name: "红岩革命纪念馆", province: "重庆", value: [106.5179, 29.5545], description: "红岩精神", image: "images/landmarks/重庆红岩革命纪念馆.jpg" },
        { name: "雨花台烈士陵园", province: "江苏", value: [118.8694, 31.9711], description: "千古英雄志，雨花铸忠魂", image: "images/landmarks/雨花台烈士陵园.jpg" },
        { name: "梅园新村纪念馆", province: "江苏", value: [118.8028, 32.0481], description: "中共代表团旧址", image: "images/landmarks/梅园新村纪念馆.jpg" },
        { name: "南京大屠杀纪念馆", province: "江苏", value: [118.7533, 32.0431], description: "勿忘国耻、珍爱和平", image: "images/landmarks/南京大屠杀纪念馆.jpg" },
        { name: "新疆生产建设兵团军垦博物馆", province: "新疆", value: [86.0805, 44.3056], description: "军垦精神", image: "images/landmarks/新疆生产建设兵团军垦博物馆.jpg" }
    ];

    function getProvinceCounts(data) {
        const counts = {};
        data.forEach(item => {
            counts[item.province] = (counts[item.province] || 0) + 1;
        });
        return counts;
    }

    function getProvinceData(counts) {
        const provinceList = [
            '北京', '天津', '河北', '山西', '内蒙古', '辽宁', '吉林', '黑龙江',
            '上海', '江苏', '浙江', '安徽', '福建', '江西', '山东', '河南',
            '湖北', '湖南', '广东', '广西', '海南', '重庆', '四川', '贵州',
            '云南', '西藏', '陕西', '甘肃', '青海', '宁夏', '新疆',
            '香港', '澳门', '台湾', '南海诸岛'
        ];
        return provinceList.map(name => ({ name, value: counts[name] || 0 }));
    }

    const provinceCounts = getProvinceCounts(pointData);
    const provinceData = getProvinceData(provinceCounts);
    const maxCount = Math.max(...Object.values(provinceCounts), 1);

    const option = {
        title: {
            text: '红色地标分布图',
            left: 'center',
            top: 20,
            textStyle: {
                color: '#FFD700',
                fontFamily: '霞鹜文楷',
                fontSize: 24,
                fontWeight: 'bold'
            }
        },
        graphic: [{
            type: 'text',
            left: 'right',
            bottom: 20,
            style: {
                text: '※ 本图仅展示本站已收录的，不代表全部',
                fill: 'rgba(255, 215, 0, 0.7)',
                fontSize: 12,
                fontFamily: '霞鹜文楷'
            }
        }],
        tooltip: {
            trigger: 'item',
            borderColor: '#171a24',
            borderWidth: 1,
            backgroundColor: 'rgba(26, 26, 36, 0.95)',
            textStyle: {
                fontFamily: '霞鹜文楷',
                color: '#fff'
            },
            formatter: function (params) {
                if (params.seriesType === 'effectScatter') {
                    var html = '<div style="font-size: 16px; font-weight: bold; color: #FFD700;">' + params.name + '</div>';
                    if (params.data?.image) {
                        html += '<img src="' + params.data.image + '" style="width: 320px; height: 200px; margin: 8px 0; border-radius: 6px; object-fit: cover; border: 1px solid rgba(255,215,0,0.3);" onerror="this.style.display=\'none\'">';
                    }
                    if (params.data?.description) {
                        html += '<div style="margin-top: 5px; color: #ccc; font-size: 12px;">' + params.data.description + '</div>';
                    }
                    return html;
                } else if (params.seriesType === 'map') {
                    const count = provinceCounts[params.name] || 0;
                    return `<div style="font-size: 16px; font-weight: bold;">${params.name}</div>` +
                        (count > 0 ? `<div style="color: #FFD700;">${count}处红色地标</div>` : '<div style="color: #888;">暂无数据</div>');
                }
                return '';
            }
        },
        visualMap: {
            show: true,
            seriesIndex: 1,
            min: 0,
            max: maxCount,
            inRange: {
                color: ["#e6e6e6", "#c41e3a", "#a01830", "#8a0e25", "#6d0a1c", "#500515"]
            },
            outOfRange: { color: '#e6e6e6' },
            left: '5%',
            bottom: '5%',
            itemWidth: 20,
            itemHeight: 100,
            calculable: true,
            textStyle: {
                color: '#FFD700'
            }
        },
        geo: {
            map: 'china',
            zoom: 1.2,
            scaleLimit: { min: 1, max: 8 },
            roam: true,
            emphasis: {
                label: { show: false },
            },
            itemStyle: {
                normal: {
                    areaColor: '#e6e6e6',
                    borderColor: '#171a24',
                    borderWidth: 0.5
                },
                emphasis: {
                    areaColor: '#c41e3a'
                }
            }
        },
        series: [
            {
                name: '红色地标',
                type: 'effectScatter',
                coordinateSystem: 'geo',
                data: pointData,
                geoIndex: 0,
                showEffectOn: 'render',
                hoverAnimation: true,
                symbolSize: 12,
                itemStyle: {
                    normal: {
                        color: '#FFD700',
                        shadowBlur: 15,
                        shadowColor: '#FFD700'
                    }
                },
                emphasis: {
                    itemStyle: {
                        color: '#FF6347',
                        shadowBlur: 20,
                        shadowColor: '#FF6347'
                    }
                }
            },
            {
                name: '省份地标数量',
                type: 'map',
                mapType: 'china',
                data: provinceData,
                geoIndex: 0,
                showLegendSymbol: false
            }
        ]
    };

    window.landmarksMap.setOption(option);
}

document.addEventListener('DOMContentLoaded', initLandmarksMap);

/* 红色地标地图 end */