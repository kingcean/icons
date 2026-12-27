const internal = {
    res: {
        jca: "Jinchen Art",
        "jca#zh": "金辰艺术",
        realUn: "Real &amp; Unreal",
        "realUn#zh": "虚实之间",
        jxWatercolor: "Jiangxi Watercolor",
        "jxWatercolor#zh": "江西水彩",
        kingceanDesign: "Kingcean Design",
        "kingceanDesign#zh": "Kingcean 设计",
        download: "Download",
        "download#zh": "下载",
        close: "Close",
        "close#zh": "关闭",
        category: "Category",
        "category#zh": "分类",
        icons: "Icons",
        "icons#zh": "图标",
        freeIcons: "Free Icons",
        "freeIcons#zh": "免费图标",
        lineIcon: "Line",
        "lineIcon#zh": "线条款式",
        solidIcon: "Solid",
        "solidIcon#zh": "实心款式",
        lightMode: "Light Mode",
        "lightMode#zh": "浅色模式",
        darkMode: "Dark Mode",
        "darkMode#zh": "深色模式",
        searchIcons: "Search Icons",
        "searchIcons#zh": "搜索图标",
        empty: "Empty",
        "empty#zh": "空",
        intro1: "Includes over thousands of vector icons, all free to use on screens, on the web, in print, and across other media.",
        "intro1#zh": "包含超过数千个矢量图标，可在屏幕、网络、印刷及其他媒体上免费使用，适合众多应用场景。",
        intro2: "Each icon comes in monochrome outline and solid versions, as well as colored solid versions tailored for light and dark themes. Suitable for various design scenarios.",
        "intro2#zh": "每个图标都提供单色线条和实心版本，以及针对浅色和深色主题定制的彩色实心版本，方便用于不同设计场景。",
        downloadTips: "The image is in SVG format. Once downloaded, it may only be viewable and printable on a computer, but when embedded in a web page or a presentation file, it can be viewed on any device. For line icons, set the `stroke` (outline color) and `stroke-width` (outline thickness) attributes. For solid icons, set the `fill` (fill color) attribute.",
        "downloadTips#zh": "图片为 SVG 格式，下载后可能只能在电脑上查看和打印，但嵌入网页或幻灯片后可在任意地方查看。线条款式图标需要设置 `stroke`（边框颜色）和 `stroke-width`（边框粗细）属性，纯色实心款式图标需要设置 `fill`（填充颜色）属性。",
        refreshTips: "Refresh the web page to randomly display icons; or",
        "refreshTips#zh": "刷新网页以随机显示图标；或",
        exploreMore: "Explore More",
        "exploreMore#zh": "探索更多",
        loading: "Loading…",
        "loading#zh": "加载中…"
    },
    categories: [
        { key: "tool", value: "Tool", "value#zh": "工具" },
        { key: "media", value: "Media", "value#zh": "媒体" },
        { key: "arrow", value: "Arrow", "value#zh": "箭头" },
        { key: "shape", value: "Shape", "value#zh": "形状" },
        { key: "action", value: "Action", "value#zh": "操作" },
        { key: "chart", value: "Chart", "value#zh": "图表" },
        { key: "flowchart", value: "Flowchart", "value#zh": "流程图" },
        { key: "status", value: "Status", "value#zh": "状态" },
        { key: "file", value: "File", "value#zh": "文件" },
        { key: "folder", value: "Folder", "value#zh": "文件夹" },
        { key: "document", value: "Document", "value#zh": "文档" },
        { key: "vehicle", value: "Vehicle", "value#zh": "车" },
        { key: "traffic", value: "Traffic", "value#zh": "交通" },
        { key: "navigation", value: "Navigation", "value#zh": "导航" },
        { key: "shopping", value: "Shopping", "value#zh": "购物" },
        { key: "device", value: "Device", "value#zh": "设备" },
        { key: "storage", value: "Storage", "value#zh": "存储" },
        { key: "furniture", value: "Furniture", "value#zh": "家具" },
        { key: "astronomy", value: "Astronomy", "value#zh": "天文" },
        { key: "nature", value: "Nature", "value#zh": "自然" },
        { key: "sport", value: "Sport", "value#zh": "体育" },
        { key: "animal", value: "Animal", "value#zh": "动物" },
        { key: "fish", value: "Fish", "value#zh": "鱼" },
        { key: "insect", value: "Insect", "value#zh": "昆虫" },
        { key: "plant", value: "Plant", "value#zh": "植物" },
        { key: "flower", value: "Flower", "value#zh": "花" },
        { key: "grass", value: "Grass", "value#zh": "草" },
        { key: "tree", value: "Tree", "value#zh": "树" },
        { key: "fungus", value: "Fungus", "value#zh": "菌菇" },
        { key: "fruit", value: "Fruit", "value#zh": "水果" },
        { key: "vegetable", value: "Vegetable", "value#zh": "蔬菜" },
        { key: "food", value: "Food", "value#zh": "食物" },
        { key: "beverage", value: "Beverage", "value#zh": "饮料" },
        { key: "cocktail", value: "Cocktail", "value#zh": "鸡尾酒" },
        { key: "clothing", value: "Clothing", "value#zh": "服饰" },
        { key: "care", value: "Care", "value#zh": "护理" },
        { key: "weather", value: "Weather", "value#zh": "天气" },
        { key: "industry", value: "Industry", "value#zh": "工业", disabled: true },
        { key: "medical", value: "Medical", "value#zh": "医学" },
        { key: "mathematics", value: "Mathematics", "value#zh": "数学" },
        { key: "logic", value: "Logic", "value#zh": "逻辑", disabled: true },
        { key: "physics", value: "Physics", "value#zh": "物理" },
        { key: "chemistry", value: "Chemistry", "value#zh": "化学" },
        { key: "biology", value: "Biology", "value#zh": "生物" },
        { key: "geography", value: "Geography", "value#zh": "地理" },
        { key: "finance", value: "Finance", "value#zh": "金融" },
        { key: "business", value: "Business", "value#zh": "商务" },
        { key: "insurance", value: "Insurance", "value#zh": "保险" },
        { key: "appliance", value: "Appliance", "value#zh": "家电" },
        { key: "network", value: "Network", "value#zh": "网络" },
        { key: "time", value: "Time", "value#zh": "时间" },
        { key: "calendar", value: "Calendar", "value#zh": "日历" },
        { key: "user", value: "User", "value#zh": "用户" },
        { key: "communication", value: "Communication", "value#zh": "通信" },
        { key: "computing", value: "Computing", "value#zh": "计算机" },
        { key: "development", value: "Development", "value#zh": "开发" },
        { key: "service", value: "Service", "value#zh": "服务" },
        { key: "photography", value: "Photography", "value#zh": "摄影" },
        { key: "game", value: "Game", "value#zh": "游戏" },
        { key: "building", value: "Building", "value#zh": "建筑" },
        { key: "instrument", value: "Instrument", "value#zh": "乐器" },
        { key: "military", value: "Military", "value#zh": "军事" },
        { key: "accessory", value: "Accessory", "value#zh": "配件" },
        { key: "ship", value: "Ship", "value#zh": "船" },
        { key: "audio", value: "Audio", "value#zh": "音频" },
        { key: "video", value: "Video", "value#zh": "视频" },
        { key: "security", value: "Security", "value#zh": "安全" }
    ]
};

function onInit() {
    const handlers = {};
    window.title = DeepX.MdBlogs.getLocaleProp(internal.res, "freeIcons") + " - " + DeepX.MdBlogs.getLocaleProp(internal.res, "jca");
    const component = Hje.render("zone-main", {
        children: [{
            key: "details",
            tagName: "section",
            className: "x-details",
            style: {
                display: "none"
            }
        }, {
            tagName: "h1",
            key: "title",
            children: DeepX.MdBlogs.getLocaleProp(internal.res, "freeIcons")
        }, {
            tagName: "section",
            className: "x-intro",
            children: [{
                tagName: "div",
                children: [{
                    tagName: "p",
                    children: DeepX.MdBlogs.getLocaleProp(internal.res, "intro1")
                }, {
                    tagName: "p",
                    children: DeepX.MdBlogs.getLocaleProp(internal.res, "intro2")
                }]
            }]
        }, {
            tagName: "section",
            children: [{
                key: "q",
                tagName: "input",
                props: {
                    name: "q",
                    type: "text",
                    maxLength: 60,
                    placeholder: DeepX.MdBlogs.getLocaleProp(internal.res, "searchIcons")
                },
                on: {
                    input(ev) {
                        handlers.search(ev.target.value);
                    }
                }
            }]
        }, {
            key: "gallery",
            tagName: "section",
            className: "x-gallery",
            children: [{
                tagName: "em",
                children: DeepX.MdBlogs.getLocaleProp(internal.res, "loading")
            }]
        }, {
            tagName: "section",
            className: "x-intro",
            children: [{
                tagName: "p",
                children: [
                    {
                        tagName: "span",
                        children: DeepX.MdBlogs.getLocaleProp(internal.res, "exploreMore")
                    }
                ]
            }, {
                tagName: "div",
                children: internal.categories.map(category => {
                    if (category.disable) return null;
                    const categoryStr = DeepX.MdBlogs.getLocaleProp(category, "value");
                    return {
                        tagName: "a",
                        props: {
                            href: "javascript:void(0)"
                        },
                        on: {
                            click() {
                                handlers.setQuery(categoryStr);
                            }
                        },
                        children: categoryStr
                    };
                }).filter(element => element)
            }]
        }, {
            tagName: "section",
            className: "x-tips",
            children: [{
                tagName: "p",
                children: DeepX.MdBlogs.getLocaleProp(internal.res, "refreshTips")
            }]
        }, {
            tagName: "section",
            className: "x-actions",
            children: [{
                tagName: "a",
                className: "link-long-button",
                props: {
                    href: "https://github.com/kingcean/icons"
                },
                children: [{
                    tagName: "span",
                    children: [{
                        tagName: "span",
                        children: "View on"
                    }]
                }, {
                    tagName: "span",
                    children: "GitHub"
                }, {
                    tagName: "span",
                    children: [{
                        tagName: "span",
                        children: "kingcean\\icons"
                    }]
                }]
            }]
        }]
    });
    const size = 120;
    fetch("./content.json").then(function (r) {
        return r.json();
    }).then(function(r) {
        return r.icons;
    }).then(function(r) {
        for (var i = r.length - 1; i > 0; i--) {
            var j = Math.floor(Math.random() * (i + 1));
            var icon = r[i];
            r[i] = r[j];
            r[j] = icon;
        }

        handlers.setQuery = function(q, select) {
            const queryInput = component.getChild("q");
            if (!queryInput || !queryInput.element) return;
            queryInput.element.value = q;
            handlers.search(q);
            queryInput.element.scrollIntoView({ behavior: "smooth" });
            if (!select) return;
            queryInput.element.focus();
            queryInput.element.select();
        };
        handlers.search = function (q) {
            const details = component.getChild("gallery");
            let list = r;
            if (q) {
                let category = q;
                for (let i = 0; i < internal.categories.length; i++) {
                    const categoryStr = DeepX.MdBlogs.getLocaleProp(internal.categories[i], "value");
                    if (categoryStr !== category) continue;
                    category = internal.categories[i].key;
                    break;
                }
                
                q = q.toLowerCase();
                list = r.filter(function(icon) {
                    if (icon.name && icon.name.toLowerCase().includes(q) && icon.key === q) return true;
                    if (icon["name#zh"] && icon["name#zh"].toLowerCase().includes(q)) return true;
                    if (icon.description && icon.description.toLowerCase().includes(q)) return true;
                    if (icon.categories && icon.categories.includes(category)) return true;
                    return false;
                });
            }

            if (list.length < 1) details.setChildItems({
                tagName: "span",
                children: DeepX.MdBlogs.getLocaleProp(internal.res, "empty")
            });
            else details.setChildren(list.slice(0, size).map(function(icon) {
                return {
                    tagName: "button",
                    props: {
                        title: DeepX.MdBlogs.getLocaleProp(icon, "name")
                    },
                    children: [{
                        tagName: "img",
                        props: {
                            alt: DeepX.MdBlogs.getLocaleProp(icon, "name"),
                            src: "./dark/" + icon.key + ".svg",
                            loading: "lazy"
                        }
                    }],
                    on: {
                        click(ev) {
                            handlers.showDetails(icon);
                            DeepX.MdBlogs.scrollToTop();
                            window.history.replaceState(icon, "", "?id=" + icon.key);
                        }
                    }
                };
            }));
        };
        handlers.hideDetails = function () {
            const details = component.getChild("details");
            details.style({ display: "none" });
        };
        handlers.showDetails = function (model) {
            const details = component.getChild("details");
            details.style({ display: "" });
            const categories = [];
            if (model.categories && model.categories.length) {
                categories.push({
                    tagName: "span",
                    children: DeepX.MdBlogs.getLocaleProp(internal.res, "category")
                });
                for (const category of model.categories) {
                    if (!category) continue;
                    categories.push({
                        tagName: "button",
                        children: category,
                        on: {
                            click() {
                                handlers.setQuery(category, true);
                            }
                        }
                    });
                }
            }
            details.setChildItems({
                tagName: "div",
                children: [{
                    tagName: "img",
                    props: {
                        alt: DeepX.MdBlogs.getLocaleProp(model, "name"),
                        src: "./dark/" + model.key + ".svg"
                    }
                }, {
                    tagName: "h2",
                    children: DeepX.MdBlogs.getLocaleProp(model, "name")
                }, {
                    tagName: "div",
                    children: [{
                        tagName: "a",
                        props: {
                            href: "./dark/" + model.key + ".svg",
                            download: model.key + "-dark.svg",
                        },
                        children: DeepX.MdBlogs.getLocaleProp(internal.res, "download") + " (" + DeepX.MdBlogs.getLocaleProp(internal.res, "darkMode") + ")"
                    }]
                }, {
                    tagName: "div",
                    children: categories
                }, {
                    tagName: "button",
                    children: "×",
                    props: {
                        title: DeepX.MdBlogs.getLocaleProp(internal.res, "close")
                    },
                    on: {
                        click() {
                            handlers.hideDetails();
                            window.history.replaceState({}, "", "./");
                        }
                    }
                }]
            }, {
                tagName: "div",
                children: [{
                    tagName: "span",
                    children: [{
                        tagName: "img",
                        props: {
                            alt: "Line icon",
                            src: "./line/" + model.key + ".svg"
                        },
                        lifecycle: {
                            load(ev) {
                                fetch("./line/" + model.key + ".svg").then(function (r2) {
                                    if (!r2.ok) throw new Error("Failed to fetch line icon");
                                    return r2.text();
                                }).then(function (r2) {
                                    ev.element.outerHTML = r2;
                                });
                            }
                        }
                    }, {
                        tagName: "span",
                        children: DeepX.MdBlogs.getLocaleProp(internal.res, "lineIcon")
                    }, {
                        tagName: "a",
                        props: {
                            href: "./line/" + model.key + ".svg",
                            download: model.key + "-line.svg",
                        },
                        children: DeepX.MdBlogs.getLocaleProp(internal.res, "download")
                    }]
                }, {
                    tagName: "span",
                    children: [{
                        tagName: "img",
                        props: {
                            alt: "Solid icon",
                            src: "./solid/" + model.key + ".svg"
                        },
                        lifecycle: {
                            load(ev) {
                                fetch("./solid/" + model.key + ".svg").then(function (r2) {
                                    if (!r2.ok) throw new Error("Failed to fetch solid icon");
                                    return r2.text();
                                }).then(function (r2) {
                                    ev.element.outerHTML = r2;
                                });
                            }
                        }
                    }, {
                        tagName: "span",
                        children: DeepX.MdBlogs.getLocaleProp(internal.res, "solidIcon")
                    }, {
                        tagName: "a",
                        props: {
                            href: "./solid/" + model.key + ".svg",
                            download: model.key + "-solid.svg",
                        },
                        children: DeepX.MdBlogs.getLocaleProp(internal.res, "download")
                    }]
                }, {
                    tagName: "span",
                    children: [{
                        tagName: "img",
                        props: {
                            alt: "Light mode",
                            src: "./light/" + model.key + ".svg"
                        }
                    }, {
                        tagName: "span",
                        children: DeepX.MdBlogs.getLocaleProp(internal.res, "lightMode")
                    }, {
                        tagName: "a",
                        props: {
                            href: "./light/" + model.key + ".svg",
                            download: model.key + "-light.svg",
                        },
                        children: DeepX.MdBlogs.getLocaleProp(internal.res, "download")
                    }]
                }]
            }, {
                tagName: "div",
                children: [{
                    tagName: "span",
                    children: DeepX.MdBlogs.getLocaleProp(internal.res, "downloadTips")
                }]
            });
        };
        handlers.search();
        const selId = Hje.getQuery("id");
        if (selId) {
            for (const item of r) {
                if (item.key !== selId) continue;
                handlers.showDetails(item);
                break;
            }
        }
    });
    DeepX.MdBlogs.setElementProp("title-realun", null, DeepX.MdBlogs.getLocaleProp(internal.res, "realUn"));
    DeepX.MdBlogs.setElementProp("title-jxwatercolor", null, DeepX.MdBlogs.getLocaleProp(internal.res, "jxWatercolor"));
    DeepX.MdBlogs.setElementProp("title-icons", null, DeepX.MdBlogs.getLocaleProp(internal.res, "icons"));
}
