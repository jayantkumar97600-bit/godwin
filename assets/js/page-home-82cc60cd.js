import {R as F, M as Q, o as n, m as a, J as d, X as L, p as t, W as e, aa as C, U as R, V as B, a9 as ce, ae as G, ao as ui, C as Tt, ab as Ot, af as dt, N as bt, Y as st, T as H, ad as q, r as v, aj as J, ac as P, ak as wt, al as Lt, aw as Po, ax as sa, F as Gi, ah as he, I as Mt, D as ie, a7 as Do, P as Ee, ap as Yt, E as ye, ay as Oo, az as qo, aA as jo, ar as pn, K as qt, aB as Ho, n as fi, a0 as gn, a2 as la, Z as Xe, aC as Wo, aD as nn, aE as Jt, v as _e, aF as Eo, aG as Fo, ag as ca, H as de, t as Pt, Q as _n, av as fe, aH as We, aI as Qe, au as Vo, aJ as Uo, aK as Ko, aL as ra, aM as Xo, aN as Qo, aO as Zo, aP as Yo, aQ as Jo, a6 as ts} from "./common.modules-0de98d5d.js";
import {h as ae, S as Be, i as Ft, j as di, _ as V, g as Zt, A as nt, k as ua, l as yi, m as es, n as xi, o as zt, p as is, q as $i, r as mn, s as Si, t as da, v as pa, w as ga, x as ma, y as ba, z as _a, B as va, a as Bi, G as ve, C as Ri, L as ka, E as ns, F as as, H as os, I as bn, J as ss, K as ls, M as an, O as cs, P as rs, Q as Ne, R as ze, T as Mi, U as ha, V as fa, W as ya, X as vn, Y as us, Z as ds, $ as ps, a0 as gs, a1 as ms, a2 as bs, a3 as _s, a4 as vs, a5 as ks, D as Ge, a6 as Ve, a7 as ge, a8 as $e, a9 as ne, aa as hs, ab as $a, ac as Ta, ad as fs, ae as Ca, af as ys, ag as $s, ah as Ts, ai as wa, aj as La, ak as kn, al as hn, am as Cs, an as Na, ao as ws, ap as za, aq as Ia, ar as Ls, as as fn, at as Ns, au as zs, av as Is, aw as xa, ax as xs, ay as Sa, az as Ss, aA as Rs, aB as Ra, aC as Ga, aD as Ba, aE as Ma, aF as Gs, aG as Bs, aH as Ms, aI as As, aJ as Ps, aK as Ni, aL as we, aM as Le, aN as Qn, aO as Zn, aP as Ds, aQ as Os, aR as qs, aS as js, aT as Aa, aU as Hs, aV as Ws, aW as Es, aX as Pa, aY as Fs, aZ as Vs, a_ as Us, a$ as Ks, u as Xs, b0 as Qs, b1 as Zs, b2 as Ys} from "./page-activity-546f464f.js";
window.getBuildInfo = function() {
    return {
        buildTime: "2/27/2025, 8:10:44 PM",
        branch: " commitId:833835e132241b764ac1a21b6d8d710c9861a259"
    }
}
;
const Js = {
    moneyup: /^(?!0+$)(?!0*\.0*$)\d{1,11}(\.\d{1,2})?$/,
    redNum: /^([1-9]\d{0,2}|1000)$/,
    requiredNum: /^.{0,20}$/,
    passReg2: /^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?![0-9\W_]+$)[a-zA-Z0-9\W_]{8,30}$/,
    passReg3: /^(?=.*[a-zA-Z])(?=.*\d)[a-zA-Z\d]{8,30}$/,
    outmoneypwd: /^\d{6}$/,
    name: /^[^~`!@#$%^&*+-/=/_()|<\{\}\[\],.:'"//\?\\/>》《]{1,30}$/,
    tuiName: /^[a-zA-Z\s\u4e00-\u9fa50-9][a-zA-Z0-9\s\u4e00-\u9fa5]{1,23}$/,
    yaoma: /^[A-Za-z0-9|A-Za-z|0-9]{6}$/,
    httpCheck: /^((ht|f)tps?):\/\/([\w-]+(\.[\w-]+)*\/?)+(\?([\w\-\.,@?^=%&:\/~\+#]*)+)?$/,
    password: /^[A-Za-z0-9~`!@#$%^&*()_+-='",;.?/|]{6,12}$/,
    account: /^(?![a-zA-Z]+$)[a-zA-Z0-9|0-9]{7,11}$/,
    email: /^[0-9A-Za-zd]+([-_.][0-9A-Za-zd]+)*@([0-9A-Za-zd]+[-.]{0,1})[A-Za-zd]{1,5}$/,
    email1: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    length1: /^.{6,30}$/,
    phone: /\+(9[976]\d|8[987530]\d|6[987]\d|5[90]\d|42\d|3[875]\d|2[98654321]\d|9[8543210]|8[6421]|6[6543210]|5[87654321]|4[987654310]|3[9643210]|2[70]|7|1)\d{1,14}$/,
    phone1: /^(9[976]\d|8[987530]\d|6[987]\d|5[90]\d|42\d|3[875]\d|2[98654321]\d|9[8543210]|8[6421]|6[6543210]|5[87654321]|4[987654310]|3[9643210]|2[70]|7|1)\d{1,14}$/,
    moneys2: /^(-?)\d{1,9}(\.\d{1,2})?$/,
    moneys21: /^\d{1,4}(\.\d{1,2})?$/,
    ip: /^(?:(?:1[0-9][0-9]\.)|(?:2[0-4][0-9]\.)|(?:25[0-5]\.)|(?:[1-9][0-9]\.)|(?:[0-9]\.)){3}(?:(?:1[0-9][0-9])|(?:2[0-4][0-9])|(?:25[0-5])|(?:[1-9][0-9])|(?:[0-9]))$/,
    int: /^[1-9]\d*$/,
    verifyname: /[^a-zA-Z\s+$]/g,
    inputrule: /^[0-9,|]+$/
}
  , tl = {
    moneyup: "validateDesc1",
    redNum: "validateDesc2",
    requiredNum: "validateDesc3",
    passReg2: "pswRequirements",
    outmoneypwd: "validateDesc5",
    name: "validateDesc6",
    tuiName: "validateDesc7",
    endSpace: "validateDesc8",
    yaoma: "validateDesc9",
    httpCheck: "validateDesc10",
    password: "validateDesc11",
    account: "validateDesc13",
    email: "validateDesc14",
    length1: "validateDesc15",
    phone: "validateDesc16",
    moneys2: "validateDesc17",
    moneys21: "validateDesc18",
    ip: "validateDesc19",
    int: "validateDesc20",
    verifyname: "validateDesc21",
    inputtip: "validateDesc22"
}
  , el = {
    class: "hot_container"
}
  , il = {
    key: 0,
    class: "platform"
}
  , nl = {
    key: 0,
    class: "title"
}
  , al = {
    class: "list"
}
  , ol = ["onClick"]
  , sl = {
    class: "item"
}
  , ll = ["src", "data-img"]
  , cl = {
    key: 0,
    class: "win-odds"
}
  , rl = {
    key: 0,
    class: "title"
}
  , ul = {
    class: "list"
}
  , dl = ["onClick"]
  , pl = {
    class: "item"
}
  , gl = ["src", "data-img"]
  , ml = {
    key: 0,
    class: "win-odds"
}
  , bl = F({
    __name: "HotGameItem",
    props: {
        platformList: {
            type: Array,
            required: !0
        },
        clicksTopList: {
            type: Array,
            required: !0
        },
        isAll: {
            type: Boolean,
            required: !0
        }
    },
    emits: ["onItemClick"],
    setup(s, {emit: i}) {
        const {platformList: o, clicksTopList: c} = s
          , {homeState: p} = ae()
          , b = Q( () => JSON.parse(JSON.stringify(p.allGameList)))
          , l = ui( () => di( () => import("./gameHot-3ea77deb.js"), ["assets/js/gameHot-3ea77deb.js", "assets/js/common.modules-0de98d5d.js", "assets/js/chunk.lottie-f373a777.js", "assets/css/common-8abe0886.css", "assets/js/page-activity-546f464f.js", "assets/js/native/index-f5346cc8.js", "assets/js/en-10ed1b2c.js", "assets/css/page-activity-5e32215d.css"]))
          , r = ui( () => di( () => import("./gameRec-21c87716.js"), ["assets/js/gameRec-21c87716.js", "assets/js/common.modules-0de98d5d.js", "assets/js/chunk.lottie-f373a777.js", "assets/css/common-8abe0886.css", "assets/js/page-activity-546f464f.js", "assets/js/native/index-f5346cc8.js", "assets/js/en-10ed1b2c.js", "assets/css/page-activity-5e32215d.css"]))
          , g = ui( () => di( () => import("./noticeBarHot-d1c61757.js"), ["assets/js/noticeBarHot-d1c61757.js", "assets/js/common.modules-0de98d5d.js", "assets/js/chunk.lottie-f373a777.js", "assets/css/common-8abe0886.css", "assets/js/page-activity-546f464f.js", "assets/js/native/index-f5346cc8.js", "assets/js/en-10ed1b2c.js", "assets/css/page-activity-5e32215d.css"]));
        let u = o
          , m = c;
        o || (u = b.value.popular.platformList,
        m = b.value.popular.clicksTopList);
        const _ = Be()
          , T = f => {
            i("onItemClick", f)
        }
        ;
        return (f, N) => {
            var k, y;
            return n(),
            a("div", el, [((k = d(u)) == null ? void 0 : k.length) > 0 && !f.isAll ? (n(),
            a("div", il, [f.isAll ? C("v-if", !0) : (n(),
            a("div", nl, [L(d(r), {
                class: "gameRec"
            }), t("span", null, e(f.$t("platRecom")), 1)])), t("div", al, [(n(!0),
            a(R, null, B(d(u), $ => (n(),
            a("div", {
                key: $.vendorId,
                onClick: h => T($)
            }, [t("div", sl, [L(d(l), {
                class: "hot_bage"
            }), t("img", {
                src: $.imgUrl,
                alt: "",
                "data-img": d(Ft)("images", "avatar")
            }, null, 8, ll)]), d(_).isShowHotGameWinOdds ? (n(),
            a("div", cl, [t("span", null, e(f.$t("winOdds")), 1), t("span", null, e($.winOdds) + "%", 1), t("div", {
                class: "win-p",
                style: ce({
                    width: `${Math.min($.winOdds, 100)}%`
                })
            }, null, 4)])) : C("v-if", !0)], 8, ol))), 128))])])) : C("v-if", !0), ((y = d(u)) == null ? void 0 : y.length) > 0 ? (n(),
            a("div", {
                key: 1,
                class: G(["popular", {
                    pupularAll: f.isAll
                }])
            }, [f.isAll ? C("v-if", !0) : (n(),
            a("div", rl, [L(d(g), {
                class: "hotGames"
            }), t("span", null, e(f.$t("hot")), 1)])), t("div", ul, [(n(!0),
            a(R, null, B(d(m), $ => (n(),
            a("div", {
                key: $.vendorId,
                onClick: h => T($)
            }, [t("div", pl, [t("img", {
                src: $.imgUrl,
                alt: "",
                "data-img": d(Ft)("images", "avatar")
            }, null, 8, gl)]), d(_).isShowHotGameWinOdds ? (n(),
            a("div", ml, [t("span", null, e(f.$t("winOdds")), 1), t("span", null, e($.winOdds) + "%", 1), t("div", {
                class: "win-p",
                style: ce({
                    width: `${Math.min($.winOdds, 100)}%`
                })
            }, null, 4)])) : C("v-if", !0)], 8, dl))), 128))])], 2)) : C("v-if", !0)])
        }
    }
});
const _l = V(bl, [["__scopeId", "data-v-d06787cb"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/Home/RedHome/GameList/HotGameItem.vue"]])
  , vl = ["onClick"]
  , kl = F({
    __name: "OnlineGamesItem",
    props: {
        gameData: {
            type: Array,
            required: !0
        },
        isAll: {
            type: Boolean,
            required: !0
        },
        gameType: {
            type: String,
            required: !0
        }
    },
    emits: ["onItemClick"],
    setup(s, {emit: i}) {
        const o = s
          , c = Q( () => o.isAll ? o.gameData : o.gameData.length > 8 ? o.gameData.slice(0, 8) : o.gameData)
          , p = b => {
            i("onItemClick", b)
        }
        ;
        return Tt( () => {}
        ),
        (b, l) => {
            const r = Ot("lazy");
            return n(),
            a("div", {
                class: G(["mselimdem_goagame_container", {
                    all_game: b.isAll
                }])
            }, [(n(!0),
            a(R, null, B(c.value, g => (n(),
            a("div", {
                class: G(["onlineGamesItem", b.gameType]),
                key: g.gameID,
                onClick: u => p(g)
            }, [dt((n(),
            a("img", {
                class: G(b.gameType === "fish" ? "fish_img" : "min_game_img"),
                key: g.gameID
            }, null, 2)), [[r, g.img]])], 10, vl))), 128))], 2)
        }
    }
});
const hl = V(kl, [["__scopeId", "data-v-860d7030"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/Home/RedHome/GameList/OnlineGamesItem.vue"]])
  , fl = {
    class: "lottery_container"
}
  , yl = ["onClick"]
  , $l = F({
    __name: "LotterySlotItem",
    props: {
        gameData: {
            type: Array,
            required: !0
        },
        isAll: {
            type: Boolean,
            required: !0
        }
    },
    setup(s) {
        const {isAlowGame: i, openThirdGame: o, isSassLotteryGame: c} = ae()
          , {t: p} = bt()
          , b = st()
          , l = m => {
            if (m) {
                let _ = m;
                switch (_) {
                case "Trx Win Go":
                    _ = "Trx Win";
                    break;
                case "FXOSO":
                    _ = p("FXOSO");
                default:
                    _ = _
                }
                return _
            }
            return ""
        }
          , r = m => {
            if (m) {
                let _ = [];
                switch (m) {
                case "Win Go":
                case "Trx Win Go":
                    _ = [p("lotteryHintStr1"), p("lotteryHintStr2")];
                    break;
                case "5D":
                case "K3":
                    _ = [p("lotteryHintStr3"), p("lotteryHintStr4")];
                    break;
                case "XOSO":
                case "FXOSO":
                    _ = [p("lotteryHintStr5"), p("lotteryHintStr6")];
                    break;
                case "Bingo18":
                    _ = [p("lotteryHintStr5"), p("lotteryHintStr6")];
                    break;
                case "4D":
                    _ = [p("lotteryHintStr7"), p("lotteryHintStr6")];
                    break;
                default:
                    _ = []
                }
                return _
            }
            return ""
        }
          , g = [{
            value: 1,
            path: "WinGo"
        }, {
            value: 3,
            path: "5D"
        }, {
            value: 2,
            path: "K3"
        }, {
            value: 4,
            path: "WinTrx"
        }, {
            value: 5,
            path: "XoSo"
        }, {
            value: 6,
            path: "XoSo"
        }, {
            value: 7,
            path: "Binguo"
        }, {
            value: 8,
            path: "4D"
        }]
          , u = m => {
            if (c(m))
                return o({
                    ...m,
                    vendorCode: "ARLottery"
                });
            b.push({
                name: "AllLotteryGames-" + g[g.findIndex(_ => _.value === m.id)].path,
                query: {
                    id: m.id
                }
            })
        }
        ;
        return (m, _) => {
            const T = Ot("lazy");
            return n(),
            a("div", fl, [(n(!0),
            a(R, null, B(m.gameData, f => (n(),
            a("div", {
                class: "lotterySlotItem",
                key: f.id,
                onClick: N => d(i)(f, u)
            }, [dt(t("img", null, null, 512), [[T, f.categoryImg]]), t("span", null, e(l(f.categoryCode)), 1), t("h4", null, [t("div", null, e(r(f.categoryCode)[0]), 1), t("div", null, e(r(f.categoryCode)[1]), 1)])], 8, yl))), 128))])
        }
    }
});
const Tl = V($l, [["__scopeId", "data-v-acaadf81"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/Home/RedHome/GameList/LotterySlotItem.vue"]])
  , Cl = {
    class: "lotterySlotItem__container"
}
  , wl = {
    class: "title"
}
  , Ll = {
    class: "tit"
}
  , Nl = {
    class: "game_img"
}
  , zl = F({
    __name: "OtherGameItem",
    props: {
        info: {
            type: null,
            required: !0
        },
        isAll: {
            type: Boolean,
            required: !0
        },
        gameType: {
            type: String,
            required: !0
        }
    },
    setup(s) {
        const {t: i} = bt()
          , o = {
            sport: i("sport"),
            video: i("live"),
            chess: i("chess")
        };
        return (c, p) => {
            const b = Ot("lazy");
            return n(),
            a("div", Cl, [t("div", wl, [t("div", Ll, e(o[c.gameType]), 1), C(' <div class="desc">{{ getArrayKey(rootConfig.gameAllName, info.slotsTypeID) }}</div> ')]), dt(t("img", Nl, null, 512), [[b, c.info.vendorImg]])])
        }
    }
});
const Il = V(zl, [["__scopeId", "data-v-1153e4fd"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/Home/RedHome/GameList/OtherGameItem.vue"]])
  , xl = ["onClick"]
  , Sl = {
    class: "gameImg"
}
  , Rl = F({
    __name: "ElectronicItem",
    props: {
        gameData: {
            type: Array,
            default: []
        },
        isAll: {
            type: Boolean,
            default: !1
        }
    },
    emits: ["handleOpenGame"],
    setup(s, {emit: i}) {
        const o = s
          , c = Q( () => o.isAll ? o.gameData : o.gameData.slice(0, 6))
          , p = b => {
            i("handleOpenGame", b, "slot")
        }
        ;
        return Tt( () => {}
        ),
        (b, l) => {
            const r = Ot("lazy");
            return n(),
            a("div", {
                class: G(["onlineGamesItem__container", {
                    allGame: s.isAll
                }])
            }, [(n(!0),
            a(R, null, B(c.value, g => (n(),
            a("div", {
                key: g.slotsTypeID,
                class: "item",
                onClick: u => p(g)
            }, [dt(t("img", Sl, null, 512), [[r, g.vendorImg]]), C(' <van-image :src="getIcons(`home/dianzi/onlineSlot`, item.slotsName)" class="slot_img">\n				<template v-slot:error>加载失败</template>\n			</van-image> ')], 8, xl))), 128))], 2)
        }
    }
});
const Gl = V(Rl, [["__scopeId", "data-v-54337c48"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/Home/RedHome/GameList/ElectronicItem.vue"]])
  , Bl = {
    alt: ""
}
  , Ml = F({
    __name: "ElectronicWinRate",
    setup(s) {
        const i = Be()
          , o = Q( () => i.winRate.electronicWinRateImgUrl || "")
          , c = Q( () => !!(i.winRate.isShowElectronicWinRateExternalLink && o.value))
          , p = () => {
            i.winRate.electronicWinRateExternalLink && window.open(i.winRate.electronicWinRateExternalLink)
        }
        ;
        return (b, l) => {
            const r = Ot("lazy");
            return c.value ? (n(),
            a("div", {
                key: 0,
                class: "WinRate",
                onClick: p
            }, [dt(t("img", Bl, null, 512), [[r, o.value]])])) : C("v-if", !0)
        }
    }
});
const Da = V(Ml, [["__scopeId", "data-v-0d36c546"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/Home/RedHome/GameList/ElectronicWinRate.vue"]])
  , Al = {
    class: "slot_list"
}
  , Pl = {
    class: "slot_title"
}
  , Dl = {
    class: "slot_img_box"
}
  , Ol = ["onClick"]
  , ql = ["onClick"]
  , jl = F({
    __name: "index",
    setup(s) {
        const i = st()
          , {getSlotList: o, homeState: c, onItemClick: p} = ae()
          , b = r => r.indexOf("_") === -1 ? r : r.split("_")[0]
          , l = r => {
            const g = c.allGameList.slot.find(u => u.slotsName === r.vendorCode);
            sessionStorage.setItem("slotGamesList", JSON.stringify(c.allGameList.slot)),
            sessionStorage.setItem("gameType", JSON.stringify("slot")),
            sessionStorage.setItem("clickedItem", JSON.stringify(g)),
            i.push({
                name: "AllOnlineGames"
            })
        }
        ;
        return o(),
        (r, g) => {
            const u = H("svg-icon")
              , m = Ot("lazy");
            return n(),
            a("div", Al, [L(Da), (n(!0),
            a(R, null, B(d(c).slotsGame, _ => (n(),
            a("div", {
                class: "slot_item",
                key: _.vendorCode
            }, [t("div", Pl, [C(`				<img :src="getIcons('home/slots', item.vendorCode)" alt="" />`), L(u, {
                name: _.vendorCode
            }, null, 8, ["name"]), q(" " + e(b(_.vendorCode).replace("G9", "9G")) + e(r.$t("electric")), 1)]), t("div", Dl, [(n(!0),
            a(R, null, B(_.childList.slice(0, 6), T => dt((n(),
            a("img", {
                key: T.gameID + _.vendorCode,
                onClick: f => d(p)(T)
            }, null, 8, Ol)), [[m, T.img]])), 128))]), t("div", {
                class: "all_slot",
                onClick: () => l(_)
            }, e(r.$t("allGame")), 9, ql)]))), 128))])
        }
    }
});
const Hl = V(jl, [["__scopeId", "data-v-1b7d97f8"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/Home/Electronic/Slot/index.vue"]])
  , Ti = s => (wt("data-v-df3cc798"),
s = s(),
Lt(),
s)
  , Wl = Ti( () => t("div", {
    class: "skeleton_hot"
}, [t("div", {
    class: "hot_tit"
}), t("div", {
    class: "hot_list"
}, [t("div"), t("div"), t("div"), t("div"), t("div"), t("div")]), t("div", {
    class: "hot_tit"
}), t("div", {
    class: "hot_list"
}, [t("div"), t("div"), t("div"), t("div"), t("div"), t("div"), t("div"), t("div"), t("div")])], -1))
  , El = Ti( () => t("div", {
    class: "skeleton_other"
}, [t("div"), t("div"), t("div"), t("div")], -1))
  , Fl = {
    class: "otherGame"
}
  , Vl = Ti( () => t("div", {
    class: "skeleton_slot"
}, [t("div"), t("div"), t("div"), t("div"), t("div"), t("div")], -1))
  , Ul = Ti( () => t("div", {
    class: "skeleton_other"
}, [t("div"), t("div"), t("div"), t("div")], -1))
  , Kl = Ti( () => t("div", {
    class: "skeleton_flash"
}, [t("div"), t("div"), t("div"), t("div"), t("div"), t("div"), t("div"), t("div")], -1))
  , Xl = ["src"]
  , Ql = F({
    __name: "GameListGrid",
    props: {
        currentGame: {
            type: String,
            default: ""
        },
        isAll: {
            type: Boolean,
            default: !1
        }
    },
    setup(s) {
        const i = s
          , o = st()
          , c = v(!0)
          , p = Q( () => o.currentRoute.value.name !== "AllGames")
          , {onItemClick: b, getAllGame: l, homeState: r} = ae()
          , g = Q( () => JSON.parse(JSON.stringify(r.allGameList)))
          , u = Q( () => i.currentGame === "popular" ? 1 : ["sport", "chess", "video"].includes(i.currentGame) ? 2 : i.currentGame === "lottery" ? 3 : i.currentGame === "slot" ? 4 : i.currentGame === "flash" || i.currentGame === "fish" ? 5 : -1)
          , m = async () => {
            var k, y;
            await l(),
            g.value.popular = [(k = r.allGameList) == null ? void 0 : k.popular.platformList, (y = r.allGameList) == null ? void 0 : y.popular.clicksTopList],
            c.value = !1
        }
          , _ = () => {
            o.push({
                name: "AllGames",
                query: {
                    type: i.currentGame
                }
            })
        }
          , T = Q( () => g.value[i.currentGame].length < 1 ? [] : g.value[i.currentGame][0] || [])
          , f = Q( () => g.value[i.currentGame].length < 1 ? [] : i.isAll ? g.value[i.currentGame][1] || [] : g.value[i.currentGame][1].slice(0, 9) || [])
          , N = async (k, y) => {
            ["chess", "slot"].includes(y) ? (sessionStorage.setItem("slotGamesList", JSON.stringify(g.value[i.currentGame])),
            sessionStorage.setItem("gameType", JSON.stringify(i.currentGame)),
            sessionStorage.setItem("clickedItem", JSON.stringify(k)),
            o.push({
                name: "AllOnlineGames"
            })) : b(k)
        }
        ;
        return m(),
        (k, y) => {
            const $ = H("van-skeleton");
            return n(),
            a("div", {
                class: G(["gameListGrid__container", {
                    all_container: s.isAll
                }])
            }, [s.currentGame === "popular" ? (n(),
            J($, {
                key: 0,
                loading: c.value
            }, {
                template: P( () => [Wl]),
                default: P( () => [L(_l, {
                    platformList: T.value,
                    clicksTopList: f.value,
                    onOnItemClick: d(b),
                    isAll: s.isAll
                }, null, 8, ["platformList", "clicksTopList", "onOnItemClick", "isAll"])]),
                _: 1
            }, 8, ["loading"])) : C("v-if", !0), u.value === 2 ? (n(),
            J($, {
                key: 1,
                loading: c.value
            }, {
                template: P( () => [El]),
                default: P( () => [t("div", Fl, [(n(!0),
                a(R, null, B(g.value[s.currentGame], (h, I) => (n(),
                J(Il, {
                    key: I,
                    info: h,
                    gameType: s.currentGame,
                    isAll: s.isAll,
                    onClick: w => N(h, s.currentGame)
                }, null, 8, ["info", "gameType", "isAll", "onClick"]))), 128))])]),
                _: 1
            }, 8, ["loading"])) : C("v-if", !0), u.value === 4 ? (n(),
            J($, {
                key: 2,
                loading: c.value
            }, {
                template: P( () => [Vl]),
                default: P( () => [s.isAll ? C("v-if", !0) : (n(),
                J(Da, {
                    key: 0
                })), p.value ? (n(),
                J(Gl, {
                    key: 1,
                    gameData: g.value[s.currentGame],
                    isAll: s.isAll,
                    onHandleOpenGame: N
                }, null, 8, ["gameData", "isAll"])) : (n(),
                J(Hl, {
                    key: 2
                }))]),
                _: 1
            }, 8, ["loading"])) : C("v-if", !0), u.value === 3 ? (n(),
            J($, {
                key: 3,
                loading: c.value
            }, {
                template: P( () => [Ul]),
                default: P( () => [L(Tl, {
                    gameData: g.value[s.currentGame],
                    isAll: s.isAll
                }, null, 8, ["gameData", "isAll"])]),
                _: 1
            }, 8, ["loading"])) : C("v-if", !0), C(" 小游戏、捕鱼 "), u.value === 5 ? (n(),
            J($, {
                key: 4,
                loading: c.value
            }, {
                template: P( () => [Kl]),
                default: P( () => [L(hl, {
                    gameData: g.value[s.currentGame],
                    gameType: s.currentGame,
                    isAll: s.isAll,
                    onOnItemClick: d(b)
                }, null, 8, ["gameData", "gameType", "isAll", "onOnItemClick"])]),
                _: 1
            }, 8, ["loading"])) : C("v-if", !0), s.isAll ? C("v-if", !0) : (n(),
            a("button", {
                key: 5,
                onClick: _,
                class: "look_all"
            }, [t("img", {
                src: d(Zt)("home", "all"),
                alt: ""
            }, null, 8, Xl), q(" " + e(k.$t("viewAll")), 1)]))], 2)
        }
    }
});
const Zl = V(Ql, [["__scopeId", "data-v-df3cc798"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/Home/RedHome/GameList/GameListGrid.vue"]])
  , Yl = {
    class: "gamesList__container"
}
  , Jl = {
    class: "gamesList__container-title"
}
  , tc = F({
    __name: "GameList",
    props: {
        gameData: {
            type: Object,
            required: !0
        },
        title: {
            type: String,
            required: !0
        },
        gameType: {
            type: String,
            required: !0
        }
    },
    setup(s) {
        return (i, o) => (n(),
        a("div", Yl, [t("div", Jl, e(i.title), 1), L(Zl, {
            currentGame: i.gameType,
            isAll: !0
        }, null, 8, ["currentGame"])]))
    }
});
const ec = V(tc, [["__scopeId", "data-v-e4c17073"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/Home/RedHome/AllGames/GameList.vue"]])
  , Oa = Symbol();
var qa = (s, i) => {
    const o = s.__vccOpts || s;
    for (const [c,p] of i)
        o[c] = p;
    return o
}
;
const ic = F({
    name: "FunTabItem",
    props: {
        title: String,
        name: [String, Number],
        badge: [String, Number]
    },
    setup(s) {
        const i = Po(Oa)
          , o = v()
          , c = Q( () => (i == null ? void 0 : i.activeValue.value) === s.name ? {
            color: i == null ? void 0 : i.activeColor.value
        } : {})
          , p = () => {
            i == null || i.setActiveValue(s.name)
        }
          , b = {
            name: sa(s, "name"),
            el: o
        };
        return Tt( () => {
            var l;
            (l = i.addItem) == null || l.call(i, b)
        }
        ),
        Gi( () => {
            var l;
            (l = i.removeItem) == null || l.call(i, b)
        }
        ),
        {
            el: o,
            style: c,
            handleClick: p
        }
    }
})
  , nc = {
    class: "fun-tab-item__wrap"
}
  , ac = {
    class: "fun-tab-item__label"
}
  , oc = {
    key: 0,
    class: "fun-tab-item__badge"
};
function sc(s, i, o, c, p, b) {
    return n(),
    a("div", {
        ref: "el",
        style: ce(s.style),
        class: "fun-tab-item",
        onClick: i[0] || (i[0] = (...l) => s.handleClick && s.handleClick(...l))
    }, [t("div", nc, [he(s.$slots, "icon"), t("div", ac, [he(s.$slots, "default", {}, () => [q(e(s.title), 1)])]), s.badge ? (n(),
    a("div", oc, e(s.badge), 1)) : C("v-if", !0)])], 4)
}
var ja = qa(ic, [["render", sc], ["__file", "/Users/scoutyin/Documents/ScoutYin/fun-tab/src/tab-item.vue"]]);
const on = window;
function lc() {
    let s = 0;
    const i = ["webkit", "moz"];
    for (let o = 0; o < i.length && !window.requestAnimationFrame; ++o)
        window.requestAnimationFrame = on[i[o] + "RequestAnimationFrame"],
        window.cancelAnimationFrame = on[i[o] + "CancelAnimationFrame"] || on[i[o] + "CancelRequestAnimationFrame"];
    window.requestAnimationFrame || (window.requestAnimationFrame = function(o) {
        const c = Date.now()
          , p = c - s
          , b = Math.max(0, 16.7 - p)
          , l = window.setTimeout(function() {
            o(p)
        }, b);
        return s = c + b,
        l
    }
    ),
    window.cancelAnimationFrame || (window.cancelAnimationFrame = function(o) {
        clearTimeout(o)
    }
    )
}
const cc = F({
    name: "FunTabs",
    props: {
        modelValue: {
            type: [String, Number],
            default: ""
        },
        lineWidth: {
            type: [Number, String],
            default: 30
        },
        lineHeight: {
            type: Number,
            default: 3
        },
        activeColor: {
            type: String,
            default: "#1677ff"
        },
        additionalX: {
            type: Number,
            default: 50
        },
        reBoundExponent: {
            type: Number,
            default: 10,
            validator(s) {
                return s > 0
            }
        },
        inertialDuration: {
            type: Number,
            default: 1e3,
            validator(s) {
                return s > 0
            }
        },
        reBoundingDuration: {
            type: Number,
            default: 360
        }
    },
    emits: ["update:modelValue", "change"],
    setup(s, {emit: i, expose: o}) {
        let c = null;
        const p = []
          , b = v()
          , l = v()
          , r = v(s.modelValue)
          , g = v(0)
          , u = v(0)
          , m = v(0)
          , _ = v(0)
          , T = v(0)
          , f = v(!1)
          , N = v(!1)
          , k = v(0)
          , y = v(0)
          , $ = v(0)
          , h = v(0)
          , I = v(0)
          , w = v(0)
          , x = v(16.7)
          , z = v(0)
          , S = v(0)
          , M = v(0)
          , A = v(.001)
          , D = v(.001)
          , W = Q( () => {
            const O = N.value && !f.value ? s.reBoundingDuration : 0;
            return {
                transitionTimingFunction: N.value ? "cubic-bezier(0.25, 0.46, 0.45, 0.94)" : "cubic-bezier(0.1, 0.57, 0.1, 1)",
                transitionDuration: `${O}ms`,
                transform: `translate3d(${k.value}px, 0px, 0px)`
            }
        }
        )
          , X = Q( () => ({
            transition: "all 300ms",
            width: `${u.value}px`,
            height: `${s.lineHeight}px`,
            transform: `translate3d(${g.value}px, 0, 0)`,
            backgroundColor: s.activeColor
        }))
          , rt = Q( () => h.value <= y.value);
        Mt( () => s.modelValue, O => {
            r.value = O,
            ht()
        }
        );
        const ht = () => {
            c || (c = new Promise(O => {
                ie( () => {
                    Gt(),
                    O(),
                    c = null
                }
                )
            }
            ))
        }
          , lt = O => {
            r.value = O,
            i("update:modelValue", O),
            i("change", O)
        }
          , at = O => {
            p.push(O),
            ht()
        }
          , Y = O => {
            const it = p.findIndex(ft => ft.name === O.name);
            it !== -1 && (p.splice(it, 1),
            ht())
        }
          , _t = {
            activeValue: r,
            activeColor: sa(s, "activeColor"),
            addItem: at,
            removeItem: Y,
            setActiveValue: lt
        };
        Do(Oa, _t);
        const Gt = () => {
            var O, it;
            m.value = ((O = b.value) == null ? void 0 : O.offsetWidth) || 0,
            _.value = ((it = l.value) == null ? void 0 : it.offsetWidth) - m.value,
            Ct(),
            yt()
        }
          , jt = () => (N.value = !1,
        k.value > 0 ? (N.value = !0,
        k.value = 0) : k.value < -_.value && (N.value = !0,
        k.value = -_.value),
        N.value)
          , gt = () => {
            rt.value ? k.value <= 0 && k.value + _.value > 0 || k.value > 0 ? k.value += h.value - $.value : k.value + _.value <= 0 && (k.value += s.additionalX * (h.value - $.value) / (m.value + Math.abs(k.value + _.value))) : k.value >= 0 ? k.value += s.additionalX * (h.value - $.value) / (m.value + k.value) : (k.value <= 0 && k.value + _.value >= 0 || k.value + _.value <= 0) && (k.value += h.value - $.value),
            $.value = h.value
        }
          , Dt = () => {
            if (S.value = Date.now(),
            x.value = S.value - z.value,
            rt.value ? k.value <= -_.value ? (D.value *= (s.reBoundExponent + Math.abs(k.value + _.value)) / s.reBoundExponent,
            T.value = Math.min(T.value - D.value, 0)) : T.value = Math.min(T.value - D.value * x.value, 0) : k.value >= 0 ? (D.value *= (s.reBoundExponent + k.value) / s.reBoundExponent,
            T.value = Math.max(T.value - D.value, 0)) : T.value = Math.max(T.value - D.value * x.value, 0),
            k.value += T.value * x.value / 2,
            Math.abs(T.value) <= A.value) {
                jt();
                return
            }
            z.value = S.value,
            M.value = requestAnimationFrame(Dt)
        }
          , Vt = () => {
            if (!p.length)
                return;
            const O = p.find(it => it.name.value === r.value);
            return O && O.el.value
        }
          , yt = () => {
            const O = Vt();
            if (!O)
                return;
            const it = O.offsetWidth
              , ft = O.offsetLeft
              , {lineWidth: Bt} = s;
            Bt === "auto" ? u.value = it : Bt < 1 ? u.value = it * Bt : u.value = Bt,
            g.value = ft + (it - u.value) / 2
        }
          , Ct = () => {
            const O = Vt();
            if (!O)
                return;
            const it = O.offsetLeft
              , ft = (m.value - O.offsetWidth) / 2;
            let Bt = 0;
            const ke = Math.abs(k.value);
            it <= ke + ft ? Bt = ft - (it + k.value) : Bt = -(it - ke - ft);
            let oe = Bt + k.value;
            oe > 0 && (oe = 0),
            oe < -_.value && (oe = -_.value),
            N.value = !0,
            k.value = oe
        }
          , Nt = O => {
            O.stopPropagation(),
            cancelAnimationFrame(M.value),
            $.value = O.touches[0].clientX
        }
          , $t = O => {
            _.value <= 0 || (O.preventDefault(),
            O.stopPropagation(),
            f.value = !0,
            I.value = w.value,
            y.value = $.value,
            h.value = O.touches[0].clientX,
            gt(),
            w.value = O.timeStamp)
        }
          , ot = O => {
            if (f.value = !1,
            jt())
                cancelAnimationFrame(M.value);
            else {
                let it = O.timeStamp - w.value
                  , ft = w.value - I.value;
                if (ft = ft > 0 ? ft : 8,
                it > 100)
                    return;
                T.value = ($.value - y.value) / ft,
                D.value = T.value / s.inertialDuration,
                z.value = Date.now(),
                M.value = requestAnimationFrame(Dt)
            }
        }
          , Z = () => {
            const O = b.value;
            O.addEventListener("touchstart", Nt, !1),
            O.addEventListener("touchmove", $t, !1),
            O.addEventListener("touchend", ot, !1)
        }
          , tt = () => {
            const O = b.value;
            O.removeEventListener("touchstart", Nt),
            O.removeEventListener("touchmove", $t),
            O.removeEventListener("touchend", ot)
        }
        ;
        return Tt( () => {
            lc(),
            Z(),
            ht()
        }
        ),
        Ee( () => {
            tt()
        }
        ),
        o({
            resize: Gt
        }),
        {
            viewAreaRef: b,
            listRef: l,
            activeValue: r,
            lineOffset: g,
            activeLineWidth: u,
            viewAreaWidth: m,
            offsetX: _,
            speed: T,
            touching: f,
            reBounding: N,
            translateX: k,
            startX: y,
            lastX: $,
            currentX: h,
            startMoveTime: I,
            endMoveTime: w,
            frameTime: x,
            frameStartTime: z,
            frameEndTime: S,
            inertiaFrame: M,
            zeroSpeed: A,
            acceleration: D,
            listStyle: W,
            activeBarStyle: X,
            isMoveLeft: rt
        }
    }
})
  , rc = {
    ref: "viewAreaRef",
    class: "fun-tabs"
};
function uc(s, i, o, c, p, b) {
    return n(),
    a("div", rc, [t("div", {
        ref: "listRef",
        style: ce(s.listStyle),
        class: "fun-tabs__tab-list"
    }, [he(s.$slots, "default"), t("div", {
        style: ce(s.activeBarStyle),
        class: "fun-tabs__active-line"
    }, null, 4)], 4)], 512)
}
var Ha = qa(cc, [["render", uc], ["__file", "/Users/scoutyin/Documents/ScoutYin/fun-tab/src/tabs.vue"]]);
const dc = F({
    __name: "NavBar",
    props: {
        list: {
            type: Array,
            required: !0
        },
        tabClassName: {
            type: String,
            required: !0
        },
        active: {
            type: Number,
            required: !0,
            default: 0
        },
        tabItemClassName: {
            type: String,
            required: !1
        }
    },
    emits: ["update:active", "onClickTab"],
    setup(s, {expose: i, emit: o}) {
        const c = s
          , p = v()
          , b = v(0)
          , l = (r, g) => {
            o("update:active", b.value),
            o("onClickTab", {
                item: r,
                index: g
            })
        }
        ;
        return Mt( () => c.active, r => {
            b.value = r
        }
        ),
        i({
            funtabRef: p
        }),
        (r, g) => (n(),
        J(d(Ha), {
            modelValue: b.value,
            "onUpdate:modelValue": g[0] || (g[0] = u => b.value = u),
            class: G(r.tabClassName),
            lineWidth: "0",
            ref_key: "funtabRef",
            ref: p
        }, {
            default: P( () => [(n(!0),
            a(R, null, B(r.list, (u, m) => dt((n(),
            J(d(ja), {
                name: m,
                key: m,
                class: G([r.tabItemClassName, {
                    activeClassName: r.active === m
                }]),
                onClick: _ => l(u, m)
            }, {
                default: P( () => [he(r.$slots, "default", {
                    item: u,
                    index: m
                })]),
                _: 2
            }, 1032, ["name", "class", "onClick"])), [[Yt, u.isShow !== void 0 ? u.isShow : !0]])), 128))]),
            _: 3
        }, 8, ["modelValue", "class"]))
    }
})
  , pi = V(dc, [["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/FunTab/NavBar.vue"]])
  , pc = {
    class: "allGames__container"
}
  , gc = F({
    __name: "index",
    setup(s) {
        const {homeState: i, getGameType: o, getAllGame: c} = ae()
          , p = v(0)
          , b = v(null)
          , l = v()
          , r = st()
          , {t: g} = bt()
          , u = v([])
          , m = v({});
        function _() {
            r.go(-1)
        }
        const T = Q( () => u.value[p.value]);
        Tt( () => {
            f()
        }
        ),
        ye( () => {
            f()
        }
        );
        const f = async () => {
            var k, y;
            !i.gameTypeList.length && await o(),
            !i.allGameList && await c(),
            u.value = [],
            i.gameTypeList.forEach($ => {
                $.categoryCode === "BigAward" || $.state !== 1 || u.value.push({
                    isShow: $.state === 1,
                    title: g("code" + $.typeNameCode),
                    img: $.categoryImg,
                    key: $.categoryCode.toLocaleLowerCase()
                })
            }
            ),
            m.value = i.allGameList || {},
            m.value.popular = [(k = m.value) == null ? void 0 : k.popular.platformList, (y = m.value) == null ? void 0 : y.popular.clicksTopList];
            const N = r.currentRoute.value.query.type || "";
            p.value = u.value.findIndex($ => $.key + "" === N) || 0
        }
        ;
        return (N, k) => {
            const y = H("NavBar")
              , $ = H("van-sticky")
              , h = Ot("lazy");
            return n(),
            a("div", pc, [L(y, {
                title: N.$t("all"),
                "left-arrow": "",
                onClickLeft: _
            }, null, 8, ["title"]), L($, {
                class: "alGames__container-sticky"
            }, {
                default: P( () => [L(pi, {
                    list: u.value,
                    active: p.value,
                    "onUpdate:active": k[0] || (k[0] = I => p.value = I),
                    tabClassName: "tabs",
                    activeClassName: "tab_active",
                    ref_key: "tabRefs",
                    ref: l
                }, {
                    default: P( ({item: I, index: w}) => [I.isShow ? (n(),
                    a("div", {
                        key: 0,
                        class: G(["tab_item", {
                            tab_active: w === p.value
                        }])
                    }, [dt(t("img", null, null, 512), [[h, I.img]]), t("span", null, e(I.title), 1)], 2)) : C("v-if", !0)]),
                    _: 1
                }, 8, ["list", "active"])]),
                _: 1
            }), t("div", {
                class: "allGames__container-list",
                ref_key: "allGamesContainer",
                ref: b
            }, [u.value.length > 0 ? (n(),
            J(ec, {
                key: 0,
                gameType: T.value.key,
                title: T.value.title,
                gameData: m.value[T.value.key]
            }, null, 8, ["gameType", "title", "gameData"])) : C("v-if", !0)], 512)])
        }
    }
});
const mc = V(gc, [["__scopeId", "data-v-0a9bf0c5"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/views/home/AllGames/index.vue"]])
  , pB = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: mc
}, Symbol.toStringTag, {
    value: "Module"
}))
  , bc = {
    class: "lotteryGamesList__container"
}
  , _c = {
    alt: ""
}
  , vc = {
    class: "lotteryGamesList__container-item__time"
}
  , kc = F({
    __name: "index",
    props: {
        gamesList: {
            type: Object,
            default: () => {}
        }
    },
    setup(s) {
        const i = st();
        function o() {
            i.push({
                name: "AllLotteryGames-VietnamLottery"
            })
        }
        return (c, p) => {
            const b = Ot("lazy");
            return n(),
            a("div", bc, [t("div", {
                class: "lotteryGamesList__container-item",
                onClick: o
            }, [dt(t("img", _c, null, 512), [[b, d(Zt)("home/AllLotteryGames", "cover")]]), t("span", vc, e(s.gamesList.title), 1)])])
        }
    }
});
const hc = V(kc, [["__scopeId", "data-v-22e2ba37"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/Home/AllLotteryGames/index.vue"]])
  , fc = {
    class: "lotteryGames__container"
}
  , sn = 46 + 90 + 35 + 16
  , Yn = 16 + 28
  , yc = F({
    __name: "index",
    setup(s) {
        const {t: i} = bt()
          , o = st()
          , c = v(0)
          , p = v(0)
          , b = v(null)
          , l = [{
            title: i("all"),
            value: "all"
        }, {
            title: "Win Go",
            value: "winGo"
        }, {
            title: i("Lotre4d"),
            value: "4DLottery"
        }, {
            title: "Lottery",
            value: "lottery"
        }, {
            title: "Xổ số",
            value: "lotteryVi"
        }, {
            title: "Xổ số",
            value: "lotteryVi"
        }]
          , r = [{
            title: i("all"),
            value: "all"
        }, {
            title: i("minites1"),
            value: "60"
        }, {
            title: i("minites3"),
            value: "180"
        }, {
            title: i("minites5"),
            value: "300"
        }, {
            title: i("minites10"),
            value: "600"
        }, {
            title: i("minitesLong"),
            value: "long"
        }];
        function g() {
            o.go(-1)
        }
        function u(N) {
            return N === c.value ? c.value : -1
        }
        const {direction: m} = Oo(b, {
            onSwipeStart: () => {
                _()
            }
            ,
            onSwipe: _,
            onSwipeEnd: () => {
                _()
            }
        });
        function _() {
            const N = document.getElementById(`gamesList-${c.value}`);
            if (N) {
                const {top: k, bottom: y} = N.getBoundingClientRect();
                y - sn - Yn < 0 ? m.value === "UP" && (c.value = c.value + 1) : k - sn - Yn > 0 && m.value === "DOWN" && (c.value = c.value - 1)
            }
        }
        function T() {
            f()
        }
        function f() {
            const N = document.getElementById(`gamesList-${c.value}`);
            N && b.value.scrollTo({
                top: N.offsetTop - sn,
                behavior: "smooth"
            })
        }
        return (N, k) => {
            const y = H("NavBar")
              , $ = H("van-tab")
              , h = H("van-tabs");
            return n(),
            a("div", fc, [L(y, {
                "left-arrow": "",
                title: N.$t("lottery"),
                onClickLeft: g
            }, null, 8, ["title"]), L(h, {
                class: "lotteryGames__container-tabBar mgt10",
                active: c.value,
                "onUpdate:active": k[0] || (k[0] = I => c.value = I),
                onClickTab: T,
                type: "card",
                color: "transparent",
                background: "transparent"
            }, {
                default: P( () => [(n(),
                a(R, null, B(l, (I, w) => L($, {
                    name: w,
                    key: w,
                    title: I.title
                }, null, 8, ["name", "title"])), 64))]),
                _: 1
            }, 8, ["active"]), L(h, {
                class: "lotteryGames__container-timeTab",
                active: p.value,
                "onUpdate:active": k[1] || (k[1] = I => p.value = I),
                color: "#ff7172",
                background: "#fff"
            }, {
                default: P( () => [(n(),
                a(R, null, B(r, (I, w) => L($, {
                    name: w,
                    key: w,
                    title: I.title
                }, null, 8, ["name", "title"])), 64))]),
                _: 1
            }, 8, ["active"]), t("div", {
                class: "lotteryGames__container-list",
                ref_key: "allGamesContainer",
                ref: b
            }, [(n(),
            a(R, null, B(r, (I, w) => L(hc, {
                "games-list": I,
                active: u(w),
                key: w,
                id: `gamesList-${w}`
            }, null, 8, ["games-list", "active", "id"])), 64))], 512)])
        }
    }
});
const $c = V(yc, [["__scopeId", "data-v-147ae92c"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/views/home/AllLotteryGames/index.vue"]])
  , gB = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: $c
}, Symbol.toStringTag, {
    value: "Module"
}))
  , Tc = {
    class: "onlineGames__container"
}
  , Cc = ["placeholder"]
  , wc = {
    class: "onlineGames__container-list"
}
  , Lc = ["onClick"]
  , Nc = {
    key: 1
}
  , zc = {
    class: "onlineGames__container-list miniGames"
}
  , Ic = ["onClick"]
  , xc = F({
    __name: "index",
    setup(s) {
        const {onItemClick: i} = ae()
          , o = v()
          , c = v(0)
          , p = v([])
          , b = v(0);
        Mt(c, h => {
            const I = m.value[h];
            _.value = [],
            b.value = 0,
            $(I.slotsTypeID)
        }
        );
        const l = v(!1);
        Mt(l, h => {
            h ? setTimeout( () => {
                g.value.focus()
            }
            , 0) : r.value = ""
        }
        );
        const r = v("");
        qo(r, h => {
            if (u.value)
                if (u.value.key === "fish" || u.value.key === "flash")
                    m.value = m.value.filter(I => I.gameNameEn.toLowerCase().includes(h)),
                    h.length === 0 && (m.value = sessionStorage.getItem("slotGamesList") ? JSON.parse(sessionStorage.getItem("slotGamesList")) : null);
                else {
                    const I = m.value[c.value];
                    $(I.slotsTypeID, h)
                }
        }
        , {
            debounce: 300
        });
        const g = v(null)
          , u = v()
          , m = v([])
          , _ = v([])
          , T = st()
          , f = jo(_, h => l.value ? h.gameNameEn.toLowerCase().includes(r.value.toLowerCase()) : h.customGameType === b.value);
        function N(h) {
            return h ? h.split(/(?=[A-Z])/).join(" ") : ""
        }
        function k() {
            T.go(-1)
        }
        function y(h) {
            l.value = h
        }
        async function $(h, I="") {
            const w = await nt(ua({
                type: h,
                gameNameEn: I
            }));
            if (w) {
                if (_.value = w.data.gameLists || [],
                p.value = w.data.gameCustomTypeLists || [],
                !p.value.length)
                    return;
                b.value = p.value[0].customGameType
            }
        }
        return Tt( () => {
            u.value = sessionStorage.getItem("gameType") ? JSON.parse(sessionStorage.getItem("gameType")) : null,
            m.value = sessionStorage.getItem("slotGamesList") ? JSON.parse(sessionStorage.getItem("slotGamesList")) : null;
            const h = JSON.parse(sessionStorage.getItem("clickedItem"));
            h && (c.value = m.value.findIndex(w => w.slotsTypeID === h.slotsTypeID)),
            o.value && o.value.scrollTo(c.value);
            const I = m.value[c.value];
            $(I.slotsTypeID)
        }
        ),
        (h, I) => {
            var A, D;
            const w = H("svg-icon")
              , x = H("NavBar")
              , z = H("van-tab")
              , S = H("van-tabs")
              , M = Ot("lazy");
            return n(),
            a("div", Tc, [L(x, {
                class: "white",
                "left-arrow": "",
                onClickLeft: k
            }, {
                center: P( () => {
                    var W;
                    return [t("span", {
                        class: G({
                            active: l.value
                        })
                    }, e((W = u.value) == null ? void 0 : W.title) + e(h.$t("game")), 3), dt(t("input", {
                        type: "text",
                        placeholder: h.$t("searchGame"),
                        class: G({
                            active: l.value
                        }),
                        "onUpdate:modelValue": I[0] || (I[0] = X => r.value = X),
                        ref_key: "searchBarRef",
                        ref: g
                    }, null, 10, Cc), [[pn, r.value]])]
                }
                ),
                right: P( () => [L(w, {
                    name: "SearchTrx",
                    onClick: I[1] || (I[1] = W => y(!0)),
                    class: G({
                        active: l.value
                    })
                }, null, 8, ["class"]), t("span", {
                    class: G({
                        active: l.value
                    }),
                    onClick: I[2] || (I[2] = W => y(!1))
                }, e(h.$t("cancel")), 3)]),
                _: 1
            }), ((A = u.value) == null ? void 0 : A.key) !== "fish" && ((D = u.value) == null ? void 0 : D.key) !== "flash" ? (n(),
            J(S, {
                key: 0,
                class: "onlineGames__container-tabBar",
                active: c.value,
                "onUpdate:active": I[4] || (I[4] = W => c.value = W),
                type: "card",
                sticky: !0,
                "offset-top": 46,
                ref_key: "tabsRef",
                ref: o
            }, {
                default: P( () => [(n(!0),
                a(R, null, B(m.value, (W, X) => (n(),
                J(z, {
                    key: X
                }, {
                    title: P( () => [L(w, {
                        name: W.slotsName,
                        class: "gameIcon"
                    }, null, 8, ["name"]), t("span", null, e(W.slotsName.replace("G9", "9G")), 1)]),
                    _: 2
                }, 1024))), 128)), !l.value || p.value.length === 0 ? (n(),
                J(d(Ha), {
                    key: 0,
                    modelValue: b.value,
                    "onUpdate:modelValue": I[3] || (I[3] = W => b.value = W),
                    lineWidth: 0
                }, {
                    default: P( () => [(n(!0),
                    a(R, null, B(p.value, (W, X) => (n(),
                    J(d(ja), {
                        name: X,
                        key: X,
                        class: G([{
                            activeClassName: b.value === W.customGameType
                        }]),
                        onClick: rt => b.value = W.customGameType
                    }, {
                        default: P( () => [t("span", null, e(W.customGameTypeName), 1)]),
                        _: 2
                    }, 1032, ["name", "class", "onClick"]))), 128))]),
                    _: 1
                }, 8, ["modelValue"])) : C("v-if", !0), t("div", wc, [(n(!0),
                a(R, null, B(d(f), (W, X) => (n(),
                a("div", {
                    class: "onlineGames__container-list__item",
                    key: X,
                    onClick: rt => d(i)(W)
                }, [dt(t("img", null, null, 512), [[M, W.img]]), t("div", null, [t("span", null, e(N(W.gameNameEn)), 1)])], 8, Lc))), 128))])]),
                _: 1
            }, 8, ["active"])) : (n(),
            a("div", Nc, [t("div", zc, [(n(!0),
            a(R, null, B(m.value, (W, X) => (n(),
            a("div", {
                class: "onlineGames__container-list__item",
                key: X,
                onClick: rt => d(i)(W)
            }, [dt(t("img", null, null, 512), [[M, W.img]]), t("div", null, [t("span", null, e(W.gameNameEn), 1)])], 8, Ic))), 128))])]))])
        }
    }
});
const Sc = V(xc, [["__scopeId", "data-v-0ffc3892"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/views/home/AllOnlineGames/index.vue"]])
  , mB = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: Sc
}, Symbol.toStringTag, {
    value: "Module"
}));
function gi() {
    const s = qt({
        Original: [],
        HotGames: [],
        Lottery: [],
        Slot: [],
        Casino: [],
        Chess: [],
        Fish: [],
        Sport: []
    })
      , i = v([])
      , o = async () => {
        try {
            const {data: p} = await nt(yi());
            p && (s.Original = p.flash,
            s.HotGames = p.popular.platformList,
            s.Lottery = p.lottery,
            s.Casino = p.video,
            s.Slot = p.slot,
            s.Chess = p.chess,
            s.Fish = p.fish,
            s.Sport = p.sport)
        } catch {}
    }
      , c = async () => {
        const p = await nt(es());
        p && (i.value = p.data)
    }
    ;
    return Tt( () => {
        o(),
        c()
    }
    ),
    {
        gameData: s,
        gameTypeList: i
    }
}
const Rc = {
    class: "luckyWinners__container"
}
  , Gc = {
    class: "luckyWinners__container-wrapper"
}
  , Bc = {
    class: "luckyWinners__container-wrapper__item-img"
}
  , Mc = {
    class: "luckyWinners__container-wrapper__item-info"
}
  , Ac = {
    class: "luckyWinners__container-wrapper__item-winType"
}
  , Pc = {
    class: "luckyWinners__container-wrapper__item-winAmount"
}
  , Dc = F({
    __name: "index",
    setup(s) {
        const {homeState: i, getWinInfoDetail: o, getWinInfo: c} = ae()
          , p = v(null)
          , b = v(null);
        return Tt(async () => {
            await o(),
            Ho(b.value),
            i.winInfoList.length > 0 && (p.value = setInterval(async () => {
                i.winInfoList.unshift(i.winInfoList.pop())
            }
            , 3e3))
        }
        ),
        Gi( () => {
            clearInterval(p.value)
        }
        ),
        (l, r) => {
            const g = Ot("lazy");
            return n(),
            a("div", Rc, [t("h1", null, e(l.$t("winningDetal")), 1), t("div", Gc, [t("div", {
                ref_key: "wrapperRef",
                ref: b
            }, [(n(!0),
            a(R, null, B(d(c).slice(0, 6), u => (n(),
            a("div", {
                class: "luckyWinners__container-wrapper__item",
                key: u
            }, [t("div", Bc, [dt(t("img", null, null, 512), [[g, d(Ft)("main/Avatar", u.userPhoto) || d(Ft)("home", "avatar")]])]), t("div", Mc, [t("h1", null, e(d(xi)(u.nickName)), 1)]), t("div", Ac, [dt(t("img", null, null, 512), [[g, u.imgUrl]])]), t("div", Pc, [t("h1", null, e(l.$t("titleGot")) + " " + e(d(zt)(u.amount || 0)), 1), t("span", null, e(l.$t("winningAmount")), 1)])]))), 128))], 512)])])
        }
    }
});
const Ze = V(Dc, [["__scopeId", "data-v-ffb14677"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/Home/LuckyWinners/index.vue"]])
  , Oc = "/assets/png/First-1a9152b9.png"
  , qc = "/assets/png/Second-b37e1d4b.png"
  , jc = "/assets/png/Third-82965e16.png"
  , yn = s => (wt("data-v-74b37c48"),
s = s(),
Lt(),
s)
  , Hc = {
    class: "mainContainer"
}
  , Wc = {
    key: 0,
    class: "mainContainer_profitContainer_medal"
}
  , Ec = yn( () => t("span", null, [t("img", {
    src: Oc
})], -1))
  , Fc = [Ec]
  , Vc = yn( () => t("div", {
    class: "mainContainer_profitContainer_medal"
}, [t("span", null, [t("img", {
    src: qc
})])], -1))
  , Uc = yn( () => t("div", {
    class: "mainContainer_profitContainer_medal"
}, [t("span", null, [t("img", {
    src: jc
})])], -1))
  , Kc = {
    class: "mainContainer_profitContainer_medal"
}
  , Xc = {
    class: "numberMedal"
}
  , Qc = {
    class: "mainContainer_profitContainer_img"
}
  , Zc = {
    class: "mainContainer_profitContainer_title"
}
  , Yc = {
    class: "mainContainer_profitContainer_amount"
}
  , Jc = fi('<div class="mainContainer_profitContainer_bg" data-v-74b37c48><svg xmlns="http://www.w3.org/2000/svg" width="219" height="121" viewBox="0 0 219 121" fill="none" data-v-74b37c48><g filter="url(#filter0_b_2662_26708)" data-v-74b37c48><path d="M45.5192 0.460938H203.298C211.73 0.460938 218.565 7.29628 218.565 15.7281V105.423C218.565 113.855 211.73 120.69 203.298 120.69H0.0534668L23.1907 60.5754L45.5192 0.460938Z" data-v-74b37c48></path></g><defs data-v-74b37c48><filter id="filter0_b_2662_26708" x="-7.58012" y="-7.17265" width="233.779" height="135.494" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB" data-v-74b37c48><feFlood flood-opacity="0" result="BackgroundImageFix" data-v-74b37c48></feFlood><feGaussianBlur in="BackgroundImageFix" stdDeviation="3.81679" data-v-74b37c48></feGaussianBlur><feComposite in2="SourceAlpha" operator="in" result="effect1_backgroundBlur_2662_26708" data-v-74b37c48></feComposite><feBlend mode="normal" in="SourceGraphic" in2="effect1_backgroundBlur_2662_26708" result="shape" data-v-74b37c48></feBlend></filter></defs></svg></div>', 1)
  , tr = F({
    __name: "ProfitRanking",
    setup(s) {
        const {homeState: i} = ae()
          , {desensitizeString: o} = is();
        return (c, p) => {
            const b = Ot("lazy");
            return n(),
            a("div", Hc, [(n(!0),
            a(R, null, B(d(i).rankList.slice(0, 9), (l, r) => (n(),
            a("div", {
                class: "mainContainer_profitContainer",
                key: l
            }, [C(" Rank 1 "), r == 0 ? (n(),
            a("div", Wc, Fc)) : r == 1 ? (n(),
            a(R, {
                key: 1
            }, [C(" Rank 2 "), Vc], 2112)) : r == 2 ? (n(),
            a(R, {
                key: 2
            }, [C(" Rank 3 "), Uc], 2112)) : (n(),
            a(R, {
                key: 3
            }, [C(" Rank All "), t("div", Kc, [t("span", Xc, e(r + 1), 1)])], 2112)), t("div", Qc, [dt(t("img", null, null, 512), [[b, d(Ft)("main/Avatar", l.userPhoto)]])]), t("div", Zc, e(d(o)(l.nickName)), 1), t("div", Yc, e(d(zt)(l.amount || 0)), 1), Jc]))), 128))])
        }
    }
});
const Ye = V(tr, [["__scopeId", "data-v-74b37c48"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/Home/goGame/ProfitRanking.vue"]])
  , er = {
    class: "originalmainContainer"
}
  , ir = {
    class: "originalmainContainer_title"
}
  , nr = {
    class: "GameContainer"
}
  , ar = {
    class: "GameContainer_games"
}
  , or = ["src", "onClick"]
  , sr = {
    class: "WinningContainer"
}
  , lr = {
    class: "Winningdata"
}
  , cr = {
    class: "profitRanking"
}
  , rr = F({
    __name: "index",
    setup(s) {
        const {goGame: i} = $i()
          , {gameData: o} = gi()
          , c = Q( () => o.Casino)
          , p = st()
          , b = () => {
            p.push("/")
        }
        ;
        return (l, r) => (n(),
        a(R, null, [t("div", er, [t("div", {
            class: "backSvg",
            onClick: b
        }), t("div", ir, e(l.$t("live")), 1)]), C(" Games images containers starts from here "), t("div", nr, [t("div", ar, [(n(!0),
        a(R, null, B(c.value, (g, u) => (n(),
        a("img", {
            key: u,
            src: g.vendorImg,
            onClick: m => d(i)(g)
        }, null, 8, or))), 128))]), L(Ze)]), C(" Today's Profit Ranking "), t("div", sr, e(l.$t("homename1")), 1), t("div", lr, [t("div", cr, [L(Ye)])])], 64))
    }
});
const ur = V(rr, [["__scopeId", "data-v-e152b4a0"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/views/home/Casino/index.vue"]])
  , bB = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: ur
}, Symbol.toStringTag, {
    value: "Module"
}))
  , dr = {
    class: "originalmainContainer"
}
  , pr = {
    class: "originalmainContainer_title"
}
  , gr = {
    class: "GameContainer"
}
  , mr = {
    class: "GameContainer_games"
}
  , br = ["src", "onClick"]
  , _r = {
    class: "WinningContainer"
}
  , vr = {
    class: "Winningdata"
}
  , kr = {
    class: "profitRanking"
}
  , hr = F({
    __name: "index",
    setup(s) {
        const {gameData: i} = gi()
          , o = Q( () => i.Chess)
          , c = st()
          , p = () => {
            c.push("/")
        }
          , b = l => {
            sessionStorage.setItem("slotGamesList", JSON.stringify(o.value)),
            sessionStorage.setItem("gameType", JSON.stringify("chess")),
            sessionStorage.setItem("clickedItem", JSON.stringify(l)),
            c.push({
                name: "AllOnlineGames",
                query: {
                    game: "chess",
                    currentId: l.slotsName
                }
            })
        }
        ;
        return (l, r) => (n(),
        a(R, null, [t("div", dr, [t("div", {
            class: "backSvg",
            onClick: p
        }), t("div", pr, e(l.$t("ChessandCards")), 1)]), C(" Games images containers starts from here "), t("div", gr, [t("div", mr, [(n(!0),
        a(R, null, B(o.value, (g, u) => (n(),
        a("img", {
            key: u,
            src: g.vendorImg,
            onClick: m => b(g)
        }, null, 8, br))), 128))]), L(Ze)]), C(" Today's Profit Ranking "), t("div", _r, e(l.$t("homename1")), 1), t("div", vr, [t("div", kr, [L(Ye)])])], 64))
    }
});
const fr = V(hr, [["__scopeId", "data-v-9d069a04"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/views/home/Chess/index.vue"]])
  , _B = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: fr
}, Symbol.toStringTag, {
    value: "Module"
}))
  , yr = {
    class: "fish_game"
}
  , $r = {
    class: "fish_list"
}
  , Tr = ["onClick"]
  , Cr = F({
    __name: "index",
    setup(s) {
        const i = qt([])
          , {t: o} = bt()
          , c = () => {
            mn.back()
        }
          , p = async () => {
            const l = await nt(ua({
                type: 11
            }));
            l && i.push(...l.data.gameLists)
        }
          , b = l => {
            gn({
                title: o("tips"),
                message: o("tipsPlayGame"),
                cancelButtonText: o("cancel"),
                showCancelButton: !0
            }).then(async () => {
                var u;
                let r = {
                    gameCode: l.gameCode || l.gameID,
                    vendorCode: l.hasOwnProperty("vendorCode") && l.vendorCode ? l.vendorCode : Number(l.vendorId) || Number(l.slotsTypeID)
                };
                l.hasOwnProperty("vendorCode") ? r.deviceType = Si(!1) : r.phonetype = Si();
                const g = await nt(da({
                    ...r
                }));
                if (g)
                    if (pa())
                        ga("game", {
                            ...(g == null ? void 0 : g.data) || {},
                            gameName: l.slotsName || l.gameNameEn || ""
                        });
                    else
                        return ma || ["Wickets9", "CMD", "IM", "SaBa", "ARLottery"].includes(r.vendorCode) ? ba(g == null ? void 0 : g.data, 1) : mn.push({
                            name: "game",
                            query: {
                                url: _a((u = g == null ? void 0 : g.data) == null ? void 0 : u.url),
                                vendorCode: r.vendorCode
                            }
                        })
            }
            )
        }
        ;
        return p(),
        (l, r) => {
            const g = H("NavBar")
              , u = Ot("lazy");
            return n(),
            a("div", yr, [L(g, {
                title: l.$t("fishing"),
                backgroundColor: "linear-gradient(90deg, #CF0305 0%, #F23F3A 100%)",
                placeholder: !1,
                "left-arrow": "",
                onClickLeft: c
            }, null, 8, ["title"]), t("div", $r, [(n(!0),
            a(R, null, B(i, m => dt((n(),
            a("img", {
                class: "gameImg",
                key: m.vendorId,
                onClick: _ => b(m)
            }, null, 8, Tr)), [[u, m.img]])), 128))])])
        }
    }
});
const wr = V(Cr, [["__scopeId", "data-v-50e7ebdb"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/views/home/FishGames/index.vue"]])
  , vB = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: wr
}, Symbol.toStringTag, {
    value: "Module"
}))
  , Lr = {
    class: "originalmainContainer"
}
  , Nr = {
    class: "originalmainContainer_title"
}
  , zr = {
    class: "GameContainer"
}
  , Ir = {
    class: "GameContainer_games"
}
  , xr = ["src", "onClick"]
  , Sr = {
    class: "WinningContainer"
}
  , Rr = {
    class: "Winningdata"
}
  , Gr = {
    class: "profitRanking"
}
  , Br = F({
    __name: "index",
    setup(s) {
        const {goGame: i} = $i()
          , {gameData: o} = gi()
          , c = Q( () => o.Fish)
          , p = st()
          , b = () => {
            p.push("/")
        }
        ;
        return (l, r) => (n(),
        a(R, null, [t("div", Lr, [t("div", {
            class: "backSvg",
            onClick: b
        }), t("div", Nr, e(l.$t("code9303Fish")), 1)]), C(" Games images containers starts from here "), t("div", zr, [t("div", Ir, [(n(!0),
        a(R, null, B(c.value, (g, u) => (n(),
        a("img", {
            key: u,
            src: g.img,
            onClick: m => d(i)(g)
        }, null, 8, xr))), 128))]), L(Ze)]), C(" Today's Profit Ranking "), t("div", Sr, e(l.$t("homename1")), 1), t("div", Rr, [t("div", Gr, [L(Ye)])])], 64))
    }
});
const Mr = V(Br, [["__scopeId", "data-v-3490866d"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/views/home/Fishing/index.vue"]])
  , kB = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: Mr
}, Symbol.toStringTag, {
    value: "Module"
}))
  , Ar = s => (wt("data-v-127acf74"),
s = s(),
Lt(),
s)
  , Pr = Ar( () => t("div", {
    class: "originalmainContainer_title"
}, "HotGames", -1))
  , Dr = {
    class: "GameContainer"
}
  , Or = {
    class: "GameContainer_games"
}
  , qr = ["src", "onClick"]
  , jr = F({
    __name: "index",
    setup(s) {
        const {goGame: i} = $i();
        bt();
        const o = st();
        va();
        const c = v([])
          , p = async () => {
            const l = await nt(yi());
            if (l) {
                const {clicksVideoTopList: r, clicksTopList: g, platformList: u} = l.data.popular;
                c.value = [...u, ...g, ...r]
            }
        }
          , b = () => {
            o.push("/")
        }
        ;
        return Tt( () => {
            p()
        }
        ),
        (l, r) => (n(),
        a(R, null, [t("div", {
            class: "originalmainContainer"
        }, [t("div", {
            class: "backSvg",
            onClick: b
        }), Pr]), C(" Games images containers starts from here "), t("div", Dr, [t("div", Or, [(n(!0),
        a(R, null, B(c.value, (g, u) => (n(),
        a("img", {
            key: u,
            src: g.imgUrl,
            onClick: m => d(i)(g)
        }, null, 8, qr))), 128))])])], 64))
    }
});
const Hr = V(jr, [["__scopeId", "data-v-127acf74"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/views/home/HotGames/index.vue"]])
  , hB = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: Hr
}, Symbol.toStringTag, {
    value: "Module"
}))
  , Ai = s => (wt("data-v-b8ad632c"),
s = s(),
Lt(),
s)
  , Wr = {
    class: "topContainer"
}
  , Er = {
    class: "title"
}
  , Fr = {
    class: "lotteryBanner"
}
  , Vr = {
    class: "banner"
}
  , Ur = {
    class: "insideBanner"
}
  , Kr = {
    class: "Firstbanner"
}
  , Xr = Ai( () => t("span", {
    class: "line"
}, null, -1))
  , Qr = {
    class: "insideFirstbanner"
}
  , Zr = Ai( () => t("br", null, null, -1))
  , Yr = {
    class: "Lastbanner"
}
  , Jr = ["onClick"]
  , tu = {
    class: "insideMainContainer"
}
  , eu = ["src"]
  , iu = {
    class: "Typo"
}
  , nu = Ai( () => t("br", null, null, -1))
  , au = Ai( () => t("br", null, null, -1))
  , ou = fi('<div class="GoBtn" data-v-b8ad632c><svg width="43" height="28" viewBox="0 0 43 28" fill="none" xmlns="http://www.w3.org/2000/svg" data-v-b8ad632c><circle cx="33.751" cy="33.1044" r="33" transform="rotate(-90 33.751 33.1044)" fill-opacity="0.2" fill="#304452" data-v-b8ad632c></circle><path d="M19.0063 13.0597C18.9751 12.8295 18.9182 12.6236 18.8358 12.4418C18.7535 12.2571 18.6427 12.1009 18.5035 11.973C18.3643 11.8423 18.1952 11.7429 17.9964 11.6747C17.7975 11.6065 17.566 11.5724 17.3018 11.5724C16.833 11.5724 16.3884 11.6903 15.968 11.9261C15.5475 12.1619 15.1881 12.5085 14.8898 12.9659C14.5915 13.4205 14.3884 13.9744 14.2805 14.6278C14.1725 15.2869 14.1782 15.8452 14.2975 16.3026C14.4168 16.7599 14.6356 17.108 14.9537 17.3466C15.2748 17.5824 15.6782 17.7003 16.164 17.7003C16.61 17.7003 17.0148 17.6151 17.3785 17.4446C17.7421 17.2741 18.0432 17.0327 18.2819 16.7202C18.5233 16.4048 18.6768 16.0355 18.7421 15.6122L19.0915 15.6676H16.718L16.931 14.4318H20.4722L20.2932 15.4801C20.1711 16.2301 19.9055 16.8778 19.4964 17.4233C19.0901 17.9659 18.583 18.3849 17.9751 18.6804C17.3699 18.973 16.7066 19.1193 15.985 19.1193C15.1839 19.1193 14.5091 18.9389 13.9608 18.5781C13.4154 18.2145 13.029 17.6989 12.8018 17.0312C12.5745 16.3608 12.5376 15.5653 12.691 14.6449C12.8046 13.9403 13.0063 13.3111 13.2961 12.7571C13.5887 12.2031 13.9466 11.733 14.3699 11.3466C14.7961 10.9574 15.2691 10.6619 15.789 10.4602C16.3089 10.2557 16.8543 10.1534 17.4253 10.1534C17.9055 10.1534 18.343 10.2244 18.7378 10.3665C19.1327 10.5057 19.4708 10.7045 19.752 10.9631C20.0361 11.2216 20.2535 11.5284 20.404 11.8835C20.5546 12.2386 20.6256 12.6307 20.6171 13.0597H19.0063ZM24.0422 19.1278C23.3973 19.1278 22.8604 18.9858 22.4314 18.7017C22.0052 18.4176 21.7055 18.0185 21.5322 17.5043C21.3589 16.9901 21.3277 16.3935 21.4385 15.7145C21.5493 15.044 21.7709 14.4574 22.1032 13.9545C22.4385 13.4517 22.8604 13.0625 23.3689 12.7869C23.8802 12.5085 24.4527 12.3693 25.0862 12.3693C25.7311 12.3693 26.2666 12.5128 26.6927 12.7997C27.1189 13.0838 27.4186 13.483 27.5919 13.9972C27.768 14.5114 27.8007 15.1108 27.6899 15.7955C27.5819 16.4631 27.3589 17.0469 27.0209 17.5469C26.6856 18.0469 26.2638 18.4361 25.7552 18.7145C25.2467 18.9901 24.6757 19.1278 24.0422 19.1278ZM24.17 17.892C24.528 17.892 24.8419 17.7955 25.1118 17.6023C25.3845 17.4062 25.6075 17.1435 25.7808 16.8139C25.9569 16.4815 26.0791 16.1122 26.1473 15.706C26.2098 15.3139 26.2112 14.9588 26.1515 14.6406C26.0919 14.3196 25.964 14.0653 25.768 13.8778C25.5748 13.6875 25.3064 13.5923 24.9626 13.5923C24.6047 13.5923 24.2879 13.6918 24.0123 13.8906C23.7396 14.0866 23.5166 14.3509 23.3433 14.6832C23.17 15.0128 23.0507 15.3807 22.9854 15.7869C22.92 16.179 22.9172 16.5341 22.9768 16.8523C23.0365 17.1705 23.1643 17.4233 23.3604 17.6108C23.5564 17.7983 23.8263 17.892 24.17 17.892Z" data-v-b8ad632c></path><path d="M31.2926 12.4784L30.5439 13.2271L32.8169 15.5001L30.5439 17.7731L31.2926 18.5217L34.3142 15.5001L31.2926 12.4784Z" data-v-b8ad632c></path><path d="M35.0629 12.4784L34.3143 13.2271L36.5873 15.5001L34.3143 17.7731L35.0629 18.5217L38.0846 15.5001L35.0629 12.4784Z" data-v-b8ad632c></path></svg></div>', 1)
  , su = {
    class: "Winningdata"
}
  , lu = {
    class: "WinningContainer"
}
  , cu = {
    class: "Winningdata"
}
  , ru = {
    class: "profitRanking"
}
  , uu = F({
    __name: "index",
    setup(s) {
        const {t: i} = bt()
          , o = st()
          , {gameData: c} = gi()
          , {isSassLotteryGame: p, openThirdGame: b} = ae()
          , l = Q( () => c.Lottery)
          , r = {
            1: {
                title: i("lotteryHintStr1"),
                describe: i("lotteryHintStr2"),
                RouterName: "AllLotteryGames-WinGo"
            },
            2: {
                title: i("lotteryHintStr1"),
                describe: i("lotteryHintStr2"),
                RouterName: "AllLotteryGames-K3"
            },
            3: {
                title: i("lotteryHintStr1"),
                describe: i("lotteryHintStr4"),
                RouterName: "AllLotteryGames-5D"
            },
            4: {
                title: i("lotteryHintStr1"),
                describe: i("lotteryHintStr2"),
                RouterName: "AllLotteryGames-WinTrx"
            },
            5: {
                title: i("vietnamOfficialLottery"),
                describe: i("lotteryHintStr6"),
                RouterName: "AllLotteryGames-XoSo"
            },
            6: {
                title: i("vietnamOfficialLottery"),
                describe: i("lotteryHintStr6"),
                RouterName: "AllLotteryGames-XoSo"
            },
            7: {
                title: i("vietnamOfficialLottery"),
                describe: i("lotteryHintStr6"),
                RouterName: "AllLotteryGames-Binguo"
            },
            8: {
                title: i("lotteryHintStr1"),
                describe: i("lotteryHintStr2"),
                RouterName: "AllLotteryGames-4D"
            }
        }
          , g = _ => {
            const T = l.value.find(N => _ == N.id);
            if (p(T))
                return b({
                    ...T,
                    vendorCode: "ARLottery"
                });
            let f;
            (_ == 6 || _ == 5) && (f = {
                id: _
            }),
            o.push({
                name: r[_].RouterName,
                query: f
            })
        }
          , u = _ => {
            o.push({
                name: _
            })
        }
          , m = () => {
            o.push("/")
        }
        ;
        return (_, T) => (n(),
        a(R, null, [t("div", Wr, [t("div", {
            class: "backSvg",
            onClick: m
        }), t("div", Er, e(_.$t("code9301")), 1)]), C(" Top Container finish here  "), t("div", Fr, [t("div", Vr, [t("div", Ur, [t("div", Kr, [Xr, t("div", Qr, [q(e(_.$t("wingoLng")), 1), Zr, t("span", null, e(_.$t("lotteryResultFive")), 1)])]), t("div", Yr, [t("div", {
            class: "btnLottery",
            onClick: T[0] || (T[0] = f => u("AllLotteryGames-ChangLong"))
        }, e(_.$t("dragonEntry")) + " >>", 1)])])])]), C(" Third container starts from here  "), (n(!0),
        a(R, null, B(l.value.slice(0, 4), (f, N) => {
            var k, y;
            return n(),
            a("div", {
                class: "MainContainer",
                key: N,
                onClick: $ => g(f.id)
            }, [t("div", tu, [t("img", {
                src: f.categoryImg,
                alt: ""
            }, null, 8, eu), t("div", iu, [t("span", null, e(f.categoryCode), 1), nu, t("pre", null, e((k = r[f.id]) == null ? void 0 : k.title), 1), t("span", null, [au, q(e((y = r[f.id]) == null ? void 0 : y.describe), 1)])]), ou])], 8, Jr)
        }
        ), 128)), t("div", su, [L(Ze)]), C(" Today's Profit Ranking "), t("div", lu, e(_.$t("homename1")), 1), t("div", cu, [t("div", ru, [L(Ye)])])], 64))
    }
});
const du = V(uu, [["__scopeId", "data-v-b8ad632c"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/views/home/Lottery/index.vue"]])
  , fB = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: du
}, Symbol.toStringTag, {
    value: "Module"
}))
  , pu = {
    class: "sysMessage__container"
}
  , gu = {
    class: "sysMessage__container-msgWrapper__item-title"
}
  , mu = {
    class: "sysMessage__container-msgWrapper__item-time"
}
  , bu = {
    class: "sysMessage__container-msgWrapper__item-content"
}
  , _u = F({
    __name: "index",
    setup(s) {
        const {t: i} = bt()
          , {setLoading: o} = Bi()
          , c = v()
          , p = ve()
          , b = st()
          , l = v(!1)
          , r = v([])
          , g = Ri()
          , u = v({
            pageSize: 25
        });
        function m() {
            b.back()
        }
        async function _() {
            const N = Ri();
            await ns({
                state: 1
            }).then(k => {
                k && N.setReadState(!0)
            }
            ).catch(k => {}
            )
        }
        function T(N) {
            la({
                title: i("warning"),
                message: i("warningTxt1")
            }).then(async () => {
                if (await nt(bn({
                    messageID: N.messageID,
                    state: 2
                }))) {
                    let y = r.value;
                    r.value = y.filter($ => $.messageID !== N.messageID)
                }
            }
            )
        }
        const f = p.getUserInfo;
        return Tt(async () => {
            o(!0),
            await _(),
            o(!1),
            c.value.resetRefresh(),
            f.unRead = 0,
            p.setUserInfo({
                ...f
            }),
            g.setReadState(!0)
        }
        ),
        (N, k) => {
            const y = H("NavBar")
              , $ = H("svg-icon");
            return n(),
            a("div", pu, [L(y, {
                title: d(i)("notifications"),
                backgroundColor: "#f7f8ff",
                "left-arrow": "",
                onClickLeft: m
            }, null, 8, ["title"]), L(ka, {
                ref_key: "msgWrapperRef",
                ref: c,
                list: r.value,
                "onUpdate:list": k[0] || (k[0] = h => r.value = h),
                "page-query": u.value,
                "onUpdate:pageQuery": k[1] || (k[1] = h => u.value = h),
                api: d(os),
                distance: 100,
                isAutoLoad: l.value
            }, {
                content: P( () => [(n(!0),
                a(R, null, B(r.value, h => (n(),
                a("div", {
                    class: "sysMessage__container-msgWrapper__item",
                    key: h.messageID
                }, [t("div", gu, [C(' <component :is="item.state === 0 ? icons.messageIconRed : icons.messageIconIsRead" /> '), t("div", null, [L($, {
                    class: "svg",
                    name: h.state === 0 ? "messageIconRed" : "notification"
                }, null, 8, ["name"]), t("span", null, e(d(as)(h.title, 20)), 1)]), L($, {
                    class: "svg",
                    name: "messageGarbage",
                    onClick: I => T(h)
                }, null, 8, ["onClick"]), C(` <component
							:is="icons.messageGarbage"
							@click="($event: Event) => { $event.stopPropagation(); onDeleteClick(item) }"
						/> `)]), t("div", mu, e(h.addTime), 1), t("div", bu, e(h.messages), 1)]))), 128))]),
                _: 1
            }, 8, ["list", "page-query", "api", "isAutoLoad"])])
        }
    }
});
const vu = V(_u, [["__scopeId", "data-v-8084bf25"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/views/home/Messages/index.vue"]])
  , yB = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: vu
}, Symbol.toStringTag, {
    value: "Module"
}))
  , ku = {
    class: "originalmainContainer"
}
  , hu = {
    class: "originalmainContainer_title"
}
  , fu = {
    class: "GameContainer"
}
  , yu = {
    class: "GameContainer_games"
}
  , $u = ["src", "onClick"]
  , Tu = {
    class: "WinningContainer"
}
  , Cu = {
    class: "Winningdata"
}
  , wu = {
    class: "profitRanking"
}
  , Lu = F({
    __name: "index",
    setup(s) {
        const {goGame: i} = $i()
          , o = st()
          , c = v([])
          , p = async () => {
            const l = await nt(yi());
            l && (c.value = l.data.flash)
        }
          , b = () => {
            o.push("/")
        }
        ;
        return Tt( () => {
            p()
        }
        ),
        (l, r) => (n(),
        a(R, null, [t("div", ku, [t("div", {
            class: "backSvg",
            onClick: b
        }), t("div", hu, e(l.$t("code9308Flash")), 1)]), C(" Games images containers starts from here "), t("div", fu, [t("div", yu, [(n(!0),
        a(R, null, B(c.value, (g, u) => (n(),
        a("img", {
            key: u,
            src: g.img,
            onClick: m => d(i)(g)
        }, null, 8, $u))), 128))]), L(Ze)]), C(" Today's Profit Ranking "), t("div", Tu, e(l.$t("homename1")), 1), t("div", Cu, [t("div", wu, [L(Ye)])])], 64))
    }
});
const Nu = V(Lu, [["__scopeId", "data-v-c9357f63"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/views/home/Original/index.vue"]])
  , $B = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: Nu
}, Symbol.toStringTag, {
    value: "Module"
}))
  , Wa = s => (wt("data-v-dbfeadbc"),
s = s(),
Lt(),
s)
  , zu = {
    class: "topContainer"
}
  , Iu = {
    class: "title"
}
  , xu = {
    class: "slot_list"
}
  , Su = {
    class: "awardbox"
}
  , Ru = {
    class: "title"
}
  , Gu = ["src"]
  , Bu = {
    class: "award_tip"
}
  , Mu = Wa( () => t("br", null, null, -1))
  , Au = {
    class: "amount"
}
  , Pu = {
    class: "list"
}
  , Du = {
    class: "big_prize"
}
  , Ou = {
    class: "info"
}
  , qu = {
    class: "text"
}
  , ju = {
    class: "tit"
}
  , Hu = {
    class: "multiple"
}
  , Wu = {
    class: "award"
}
  , Eu = Wa( () => t("div", {
    class: "Slot_game"
}, "Slot Game", -1))
  , Fu = {
    class: "GameContainer"
}
  , Vu = {
    class: "GameContainer_games"
}
  , Uu = ["src", "onClick"]
  , Ku = {
    class: "WinningContainer"
}
  , Xu = {
    class: "Winningdata"
}
  , Qu = {
    class: "profitRanking"
}
  , Zu = F({
    __name: "index",
    setup(s) {
        const {gameData: i} = gi()
          , o = Q( () => i.Slot)
          , c = Be()
          , p = Q( () => c.getJackportMaxReswadAmount)
          , b = v([])
          , l = v([])
          , r = st()
          , g = async () => {
            const T = await nt(ss());
            T && (l.value = T.data)
        }
          , u = T => {
            sessionStorage.setItem("slotGamesList", JSON.stringify(o.value)),
            sessionStorage.setItem("gameType", JSON.stringify("slot")),
            sessionStorage.setItem("clickedItem", JSON.stringify(T)),
            r.push({
                name: "AllOnlineGames",
                query: {
                    game: "slot",
                    currentId: T.slotsName
                }
            })
        }
          , m = async () => {
            const T = await nt(yi());
            b.value = T.data.awardRecordList || {}
        }
          , _ = () => {
            r.push({
                path: "/main/SuperJackpot"
            })
        }
        ;
        return g(),
        m(),
        (T, f) => (n(),
        a(R, null, [t("div", zu, [t("div", {
            class: "backSvg",
            onClick: f[0] || (f[0] = N => d(r).back())
        }), t("div", Iu, e(T.$t("code9304Slot")), 1)]), t("div", xu, [C(" big jiang "), t("div", Su, [t("div", Ru, [t("img", {
            src: d(Ft)("home", "award"),
            alt: ""
        }, null, 8, Gu), q(" " + e(T.$t("code9309")), 1)]), t("div", Bu, [q(e(T.$t("awarDesc1")), 1), Mu, q(" " + e(T.$t("awarDesc2")) + " ", 1), t("span", Au, e(d(zt)(p.value)), 1)]), t("div", Pu, [(n(!0),
        a(R, null, B(b.value.slice(0, 3), N => (n(),
        a("div", Du, [t("div", {
            class: "bg",
            style: ce({
                backgroundImage: `url(${N.imgUrl})`
            })
        }, null, 4), t("div", Ou, [t("div", qu, [t("div", ju, e(N == null ? void 0 : N.gameName), 1), t("div", Hu, e(N == null ? void 0 : N.multiple) + "X", 1)]), t("div", Wu, e(d(zt)(N == null ? void 0 : N.bonusAmount)), 1)])]))), 256))]), t("div", {
            class: "look_more",
            onClick: _
        }, e(T.$t("lookBigAward")) + " >>", 1)]), Eu, C(" Games images containers starts from here "), t("div", Fu, [t("div", Vu, [(n(!0),
        a(R, null, B(o.value, (N, k) => (n(),
        a("img", {
            key: k,
            src: N.vendorImg,
            onClick: y => u(N)
        }, null, 8, Uu))), 128))]), L(Ze)]), C(" Today's Profit Ranking "), t("div", Ku, e(T.$t("homename1")), 1), t("div", Xu, [t("div", Qu, [L(Ye)])])])], 64))
    }
});
const Yu = V(Zu, [["__scopeId", "data-v-dbfeadbc"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/views/home/Slots/index.vue"]])
  , TB = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: Yu
}, Symbol.toStringTag, {
    value: "Module"
}))
  , Ju = {
    class: "originalmainContainer"
}
  , td = {
    class: "originalmainContainer_title"
}
  , ed = {
    class: "GameContainer"
}
  , id = {
    class: "GameContainer_games"
}
  , nd = ["src", "onClick"]
  , ad = {
    class: "WinningContainer"
}
  , od = {
    class: "Winningdata"
}
  , sd = {
    class: "profitRanking"
}
  , ld = F({
    __name: "index",
    setup(s) {
        const {goGame: i} = $i()
          , {gameData: o} = gi()
          , c = Q( () => o.Sport)
          , p = st()
          , b = () => {
            p.push("/")
        }
        ;
        return (l, r) => (n(),
        a(R, null, [t("div", Ju, [t("div", {
            class: "backSvg",
            onClick: b
        }), t("div", td, e(l.$t("PhysicalEducation")), 1)]), C(" Games images containers starts from here "), t("div", ed, [t("div", id, [(n(!0),
        a(R, null, B(c.value, (g, u) => (n(),
        a("img", {
            key: u,
            src: g.vendorImg,
            onClick: m => d(i)(g)
        }, null, 8, nd))), 128))]), L(Ze)]), C(" Today's Profit Ranking "), t("div", ad, e(l.$t("homename1")), 1), t("div", od, [t("div", sd, [L(Ye)])])], 64))
    }
});
const cd = V(ld, [["__scopeId", "data-v-f8ca9d4e"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/views/home/eSports/index.vue"]])
  , CB = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: cd
}, Symbol.toStringTag, {
    value: "Module"
}));
function rd(s, i, o={
    immediate: !1
}) {
    const c = v(!1);
    let p = null;
    const b = () => {
        const u = `
      let intervalId = null;
      self.onmessage = (e) => {
        const { command, interval } = e.data;

        switch (command) {
          case 'start':
            if (!intervalId) {
              intervalId = setInterval(() => postMessage('tick'), interval);
            }
            break;
          case 'pause':
            clearInterval(intervalId);
            intervalId = null;
            break;
        }
      };
    `
          , m = new Blob([u],{
            type: "application/javascript"
        });
        return new Worker(URL.createObjectURL(m))
    }
      , l = () => {
        p && (c.value = !0,
        p.postMessage({
            command: "start",
            interval: i
        }))
    }
      , r = () => {
        p && (c.value = !1,
        p.postMessage({
            command: "pause"
        }))
    }
      , g = () => {
        c.value || l()
    }
    ;
    return Tt( () => {
        p = b(),
        p.onmessage = u => {
            u.data === "tick" && s()
        }
        ,
        o.immediate && l()
    }
    ),
    Gi( () => {
        r(),
        p == null || p.terminate(),
        p = null
    }
    ),
    {
        start: l,
        pause: r,
        resume: g,
        isActive: c
    }
}
const ud = {
    class: "game-right"
}
  , dd = {
    class: "game-text"
}
  , pd = ["src"]
  , gd = F({
    __name: "index",
    setup(s) {
        const i = Xe()
          , o = v(null)
          , c = v(!1)
          , p = st()
          , {css: b, load: l, unload: r} = Wo("")
          , {getSelfCustomerServiceLink: g} = ls({
            ServerType: 2
        })
          , u = v(0)
          , m = Q( () => {
            if (!an)
                return {};
            if (!c)
                return {
                    height: `${window.innerHeight}px`
                }
        }
        )
          , _ = Q( () => {
            const x = i.query.url;
            if (!x)
                return "";
            const z = cs(x || "");
            return z.startsWith("https:") ? z : `data:text/html;charset=utf-8,${encodeURIComponent(z)}`
        }
        )
          , T = Q( () => {
            const x = i.query.vendorCode;
            return x || ""
        }
        )
          , f = Q( () => !an && !["PG"].includes(T.value));
        Q( () => c.value ? !1 : !["ARLottery"].includes(T.value));
        function N() {
            an && setTimeout( () => {
                window.matchMedia("(orientation: landscape)").matches ? (b.value = `
            	    body #app { width: 100%; }
            	`,
                c.value = !0,
                document.documentElement.classList.add("landscape")) : (b.value = "",
                c.value = !1,
                document.documentElement.classList.remove("landscape"))
            }
            , 10)
        }
        nn(window, "resize", N),
        nn(window, "orientationchange", N),
        nn(window, "message", x => {
            x.data === "game" && p.go(-1)
        }
        );
        const k = v(null)
          , y = () => {
            $()
        }
          , $ = () => {
            document.documentElement.style.setProperty("--vh", `${window.innerHeight * .01}px`)
        }
          , h = () => {
            const x = p.resolve({
                name: "wallet"
            });
            window.open(x.href, "_blank")
        }
        ;
        async function I() {
            try {
                const x = await rs();
                x.code === 0 && (u.value = x.data.balance)
            } catch {}
        }
        const {pause: w} = rd( () => {
            I()
        }
        , 1e3 * 12, {
            immediate: !0
        });
        return Tt(async () => {
            N(),
            l(),
            $(),
            window.addEventListener("resize", $),
            setTimeout( () => {
                I()
            }
            , 2e3)
        }
        ),
        Ee( () => {
            r(),
            w(),
            window.removeEventListener("resize", $),
            document.documentElement.classList.remove("landscape"),
            k.value && (k.value.src = "about:blank",
            k.value.remove(),
            k.value = null)
        }
        ),
        (x, z) => {
            const S = H("svg-icon")
              , M = H("NavBar");
            return f.value ? C("v-if", !0) : (n(),
            a("div", {
                key: 0,
                class: "game-iframe",
                ref_key: "fullscreenElement",
                ref: o,
                style: ce({
                    height: m.value
                })
            }, [["ARLottery"].includes(T.value) ? C("v-if", !0) : (n(),
            J(M, {
                key: 0,
                class: G({
                    "landscape-nav": c.value
                }),
                "left-arrow": "",
                onClickLeft: z[2] || (z[2] = A => d(p).push({
                    name: "home"
                }))
            }, {
                right: P( () => [t("div", ud, [t("span", dd, [L(S, {
                    name: "game_moneyb"
                }), q(" " + e(d(zt)(u.value)), 1)]), t("span", {
                    class: "game-icon",
                    onClick: z[0] || (z[0] = Jt(A => h(), ["stop"]))
                }, [L(S, {
                    name: "icon_addwallet"
                })]), t("span", {
                    class: "game-icon",
                    onClick: z[1] || (z[1] = Jt(A => d(g)(), ["stop"]))
                }, [L(S, {
                    name: "icon_customer3"
                })])])]),
                _: 1
            }, 8, ["class"])), _.value ? (n(),
            a("iframe", {
                key: 1,
                class: G({
                    lotteryfull: ["ARLottery"].includes(T.value),
                    landscape: c.value
                }),
                sandbox: "allow-forms allow-orientation-lock allow-scripts allow-same-origin allow-top-navigation allow-popups",
                allowfullscreen: "true",
                ref_key: "iframeRef",
                ref: k,
                src: _.value,
                onLoad: y
            }, null, 42, pd)) : C("v-if", !0)], 4))
        }
    }
});
const md = V(gd, [["__scopeId", "data-v-bc67dde2"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/views/home/game/index.vue"]])
  , wB = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: md
}, Symbol.toStringTag, {
    value: "Module"
}))
  , bd = [{
    typeID: 13,
    typeName: "Trx Win Go<br />1Min",
    tabName: "Trx 1Min",
    intervalM: 1,
    scope: "1000|10000|100000|1000000",
    sort: 1,
    gamePresentation: '<p class="MsoNormal" style="margin: 0pt 0pt 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; text-indent: 0pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">Giá trị băm là gì?</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="MsoNormal" style="margin: 0pt 0pt 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; text-indent: 0pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;</span></p><p class="MsoNormal" style="margin: 0pt 0pt 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; text-indent: 0pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">Bất kỳ ai biết những điều cơ bản về Bitcoin sẽ được tiếp xúc với một khái niệm, một giá trị băm. Tiêu đề khối của Bitcoin có một hàm băm của khối trước đó dùng để chỉ đến khối trước đó.</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="MsoNormal" style="margin: 0pt 0pt 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; text-indent: 0pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;</span></p><p class="MsoNormal" style="margin: 0pt 0pt 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; text-indent: 0pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">Hash là phiên âm của Hash trong tiếng Anh, chúng ta cũng có thể dịch nó thành băm, vì vậy còn được gọi là giá trị băm. Giá trị băm là một giá trị được tính bằng hàm băm (hoặc hàm băm / thuật toán băm). Để hiểu các giá trị băm, Cần phải hiểu các thuộc tính của hàm băm. Một hàm băm có thể biến đổi một cách tính toán đầu vào có độ dài tùy ý thành đầu ra có độ dài cố định.</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="MsoNormal" style="margin: 0pt 0pt 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; text-indent: 0pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;</span></p><p class="MsoNormal" style="margin: 0pt 0pt 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; text-indent: 0pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">Mỗi hàm băm có các thuộc tính sau: Nếu giá trị nhập vào giống nhau, Giá trị băm chuyển ra giống nhau,Nếu giá trị nhập vào khác,thì giá trị băm chuyển ra thường khác. Nhưng khả năng xảy ra xung đột băm là cực kỳ nhỏ. Nếu trong lúc nhập vào có sự thay đổi xung đột băm sẽ được giải trừ , sau đó xuất ra một giá trị băm hoàn toàn không liên quan. Vì hàm băm là không thể thay đổi và dễ dàng xác minh, Hầu như không thể đảo ngược giá trị nhập vào từ giá trị từ giá trị băm chuyển ra , Nếu có giá trị nhập vào, giá trị băm tương ứng có thể được xác minh ngay lập tức.</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="MsoNormal" style="margin: 0pt 0pt 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; text-indent: 0pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;</span></p><p class="MsoNormal" style="margin: 0pt 0pt 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; text-indent: 0pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">Do đó, giá trị băm của mỗi khối là duy nhất, ngẫu nhiên, không thể phá vỡ, không thể làm giả, giá trị băm của khối được tự động xác định và bản ghi không thể bị giả mạo.</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="MsoNormal" style="margin: 0pt 0pt 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; text-indent: 0pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="MsoNormal" style="margin: 0pt 0pt 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; text-indent: 0pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">Có bao nhiêu loại USDT?</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="MsoNormal" style="margin-top: 0pt; margin-right: 0pt; margin-bottom: 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;</span></p><p class="MsoNormal" style="margin: 0pt 0pt 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; text-indent: 0pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">1.&nbsp;</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">Omni-USDT dựa trên mạng Bitcoin, địa chỉ nạp tiền là địa chỉ BTC, gửi và rút tiền thông qua mạng BTC;</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="MsoNormal" style="margin-top: 0pt; margin-right: 0pt; margin-bottom: 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;</span></p><p class="MsoNormal" style="margin: 0pt 0pt 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; text-indent: 0pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">2.&nbsp;</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">ERC20-USDT dựa trên giao thức Ethereum ERC20, địa chỉ nạp tiền là địa chỉ ETH, gửi và rút tiền thông qua mạng ETH;</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="MsoNormal" style="margin-top: 0pt; margin-right: 0pt; margin-bottom: 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;</span></p><p class="MsoNormal" style="margin: 0pt 0pt 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; text-indent: 0pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">3.&nbsp;</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">TRC20-USDT dựa trên giao thức TRON TRC20 và mạng TRX (TRON), địa chỉ gửi tiền là địa chỉ TRON, và việc gửi và rút tiền đi qua mạng TRON.</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="MsoNormal" style="margin: 0pt 0pt 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; text-indent: 0pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; color: rgb(255, 0, 0); letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;</span><span style="font-family: 等线; color: rgb(255, 0, 0); letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="MsoNormal" style="margin: 0pt 0pt 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; text-indent: 0pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; color: rgb(255, 0, 0); letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">TrxHash là một mã băm khối của TRC20-USDT dựa trên giao thức TRON TRC20 và mạng TRX (TRON). Số cuối cùng được sử dụng làm kết quả để xác định xem bạn có trúng thưởng hay không (nhấp vào Chiều cao khối để chuyển đến chuỗi công khai để truy vấn hàm băm Khối duy nhất-Block hash)</span><span style="font-family: 等线; color: rgb(255, 0, 0); letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="MsoNormal" style="margin: 0pt 0pt 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; text-indent: 0pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;</span><span style="font-family: 微软雅黑; letter-spacing: 0pt; font-size: 8pt;"><o:p></o:p></span></p><p class="MsoNormal" style="margin: 0pt 0pt 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; text-indent: 0pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">Luật chơi như sau :</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="p" style="margin-top: 0pt; margin-right: 0pt; margin-bottom: 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;</span></p><p class="p" style="margin-top: 0pt; margin-right: 0pt; margin-bottom: 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">1.&nbsp;</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;<font face="等线">1 phút mở thưởng 1 lần, 55 giây đặt cươc, Không thể cược trong vòng 5 giây cuối cùng .</font></span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="p" style="margin-top: 0pt; margin-right: 0pt; margin-bottom: 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">2 .&nbsp;</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">Sau khi đóng , băm khối của khối được tạo mới được sử dụng làm kết quả&nbsp;</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">mở thưởng.</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="p" style="margin-top: 0pt; margin-right: 0pt; padding: 0pt; -webkit-tap-highlight-color: transparent; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">3 .&nbsp;</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">Tổng số lượt mở thưởng trong một ngày là 1440 lượt.</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><br></span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">4. Nếu bạn thực hiện một giao dịch cược là 100, sẽ có khoản khấu trừ phí là 2%, do đó khoản đặt cược thực tế của bạn sẽ là 98.</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="p" style="margin-top: 0pt; margin-right: 0pt; margin-bottom: 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">5 . 3 phút , 5 phút , 10 phút luật chơi giống 1 phút, chỉ có thời gian mở thưởng không giống nhau.</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="p" style="margin: 0pt 0pt 6pt 21pt; padding: 0pt; -webkit-tap-highlight-color: transparent; text-indent: 0pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">6.&nbsp;</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">Chữ số cuối cùng của</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;<font face="等线">giá trị băm (</font></span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">Block hash</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">)</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;được sử dụng làm kết quả&nbsp;</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">:</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="p" style="margin: 0pt 0pt 6pt 21pt; padding: 0pt; -webkit-tap-highlight-color: transparent; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">Ví dụ:</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="p" style="margin: 0pt 0pt 6pt 21pt; padding: 0pt; -webkit-tap-highlight-color: transparent; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">Giá trị băm (</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">Block hash</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">)</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">**b569</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;&nbsp;<font face="等线">Kết quả mở thưởng là 9.</font></span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="p" style="margin: 0pt 0pt 6pt 21pt; padding: 0pt; -webkit-tap-highlight-color: transparent; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">Giá trị băm (</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">Block hash</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">)&nbsp;</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">**d14c</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;&nbsp;<font face="等线">Kết quả mở thưởng là 4.</font></span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="p" style="margin: 0pt 0pt 6pt 21pt; padding: 0pt; -webkit-tap-highlight-color: transparent; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;</span></p><p class="p" style="margin-top: 0pt; margin-right: 0pt; margin-bottom: 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;</span></p><p class="p" style="margin: 0pt 0pt 6pt 10.5pt; padding: 0pt; -webkit-tap-highlight-color: transparent; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial; text-indent: -21pt;"><span style="font-family: 微软雅黑; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><font face="等线">. Ch</font><font face="微软雅黑">ọ</font><font face="等线">n màu xanh: N</font><font face="微软雅黑">ế</font><font face="等线">u k</font><font face="微软雅黑">ế</font><font face="等线">t qu</font><font face="微软雅黑">ả&nbsp;</font><font face="等线">hi</font><font face="微软雅黑">ệ</font><font face="等线">n th</font><font face="微软雅黑">ị&nbsp;</font><font face="等线">1,3,7,9 b</font><font face="微软雅黑">ạ</font><font face="等线">n s</font><font face="微软雅黑">ẽ&nbsp;</font><font face="等线">nh</font><font face="微软雅黑">ậ</font><font face="等线">n đư</font><font face="微软雅黑">ợ</font><font face="等线">c(98*2)=196; N</font><font face="微软雅黑">ế</font><font face="等线">u k</font><font face="微软雅黑">ế</font><font face="等线">t qu</font><font face="微软雅黑">ả&nbsp;</font><font face="等线">hi</font><font face="微软雅黑">ệ</font><font face="等线">n th</font><font face="微软雅黑">ị&nbsp;</font><font face="等线">5, b</font><font face="微软雅黑">ạ</font><font face="等线">n</font></span><span style="font-family: 微软雅黑; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="p" style="margin: 0pt 0pt 6pt 10.5pt; padding: 0pt; -webkit-tap-highlight-color: transparent; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial; text-indent: -21pt;"><span style="font-family: 微软雅黑; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><font face="等线">s</font><font face="微软雅黑">ẽ&nbsp;</font><font face="等线">nh</font><font face="微软雅黑">ậ</font><font face="等线">n đư</font><font face="微软雅黑">ợ</font><font face="等线">c (98*1.5)=147.</font></span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="p" style="margin: 0pt 0pt 6pt 10.5pt; padding: 0pt; -webkit-tap-highlight-color: transparent; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial; text-indent: -21pt;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">. Chọn màu đỏ: Nếu kết quả hiện thị 2,4,6,8, bạn sẽ nhận được (98*2)=196; Nếu kết quả hiện thị 0, bạn sẽ nhận được (98*1.5)=147.</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="p" style="margin: 0pt 0pt 6pt 10.5pt; padding: 0pt; -webkit-tap-highlight-color: transparent; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial; text-indent: -21pt;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">. Chọn màu tím: Nếu kết quả hiện thị 0 hoặc 5, thì bạn sẽ nhận được (98*4.5)=441.</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="p" style="margin: 0pt 0pt 6pt 10.5pt; padding: 0pt; -webkit-tap-highlight-color: transparent; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial; text-indent: -21pt;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">. Chọn số : Nếu kết quả mở giống như kết quả bạn đã chọn, bạn sẽ nhận được (98*9)=882</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="p" style="margin: 0pt 0pt 6pt 10.5pt; padding: 0pt; -webkit-tap-highlight-color: transparent; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial; text-indent: -21pt;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">. Chọn lớn&nbsp;</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">Big</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;<font face="等线">: Nếu kết quả hiện thị 5,6,7,8,9 bạn sẽ nhận được (98*2)=196.</font></span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="p" style="margin: 0pt 0pt 0pt 10.5pt; padding: 0pt; -webkit-tap-highlight-color: transparent; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial; text-indent: -21pt;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">. Chọn nhỏ&nbsp;</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">Small</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;<font face="等线">: Nếu kết quả hiện thị 0,1,2,3,4 bạn sẽ nhận được (98*2)=196.</font></span></p>'
}, {
    typeID: 14,
    typeName: "Trx Win Go<br />3Min",
    tabName: "Trx 3Min",
    intervalM: 3,
    scope: "1000|10000|100000|1000000",
    sort: 2,
    gamePresentation: '<p class="MsoNormal" style="margin: 0pt 0pt 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; text-indent: 0pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">Giá trị băm là gì?</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="MsoNormal" style="margin: 0pt 0pt 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; text-indent: 0pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;</span></p><p class="MsoNormal" style="margin: 0pt 0pt 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; text-indent: 0pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">Bất kỳ ai biết những điều cơ bản về Bitcoin sẽ được tiếp xúc với một khái niệm, một giá trị băm. Tiêu đề khối của Bitcoin có một hàm băm của khối trước đó dùng để chỉ đến khối trước đó.</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="MsoNormal" style="margin: 0pt 0pt 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; text-indent: 0pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;</span></p><p class="MsoNormal" style="margin: 0pt 0pt 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; text-indent: 0pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">Hash là phiên âm của Hash trong tiếng Anh, chúng ta cũng có thể dịch nó thành băm, vì vậy còn được gọi là giá trị băm. Giá trị băm là một giá trị được tính bằng hàm băm (hoặc hàm băm / thuật toán băm). Để hiểu các giá trị băm, Cần phải hiểu các thuộc tính của hàm băm. Một hàm băm có thể biến đổi một cách tính toán đầu vào có độ dài tùy ý thành đầu ra có độ dài cố định.</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="MsoNormal" style="margin: 0pt 0pt 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; text-indent: 0pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;</span></p><p class="MsoNormal" style="margin: 0pt 0pt 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; text-indent: 0pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">Mỗi hàm băm có các thuộc tính sau: Nếu giá trị nhập vào giống nhau, Giá trị băm chuyển ra giống nhau,Nếu giá trị nhập vào khác,thì giá trị băm chuyển ra thường khác. Nhưng khả năng xảy ra xung đột băm là cực kỳ nhỏ. Nếu trong lúc nhập vào có sự thay đổi xung đột băm sẽ được giải trừ , sau đó xuất ra một giá trị băm hoàn toàn không liên quan. Vì hàm băm là không thể thay đổi và dễ dàng xác minh, Hầu như không thể đảo ngược giá trị nhập vào từ giá trị từ giá trị băm chuyển ra , Nếu có giá trị nhập vào, giá trị băm tương ứng có thể được xác minh ngay lập tức.</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="MsoNormal" style="margin: 0pt 0pt 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; text-indent: 0pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;</span></p><p class="MsoNormal" style="margin: 0pt 0pt 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; text-indent: 0pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">Do đó, giá trị băm của mỗi khối là duy nhất, ngẫu nhiên, không thể phá vỡ, không thể làm giả, giá trị băm của khối được tự động xác định và bản ghi không thể bị giả mạo.</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="MsoNormal" style="margin: 0pt 0pt 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; text-indent: 0pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="MsoNormal" style="margin: 0pt 0pt 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; text-indent: 0pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">Có bao nhiêu loại USDT?</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="MsoNormal" style="margin-top: 0pt; margin-right: 0pt; margin-bottom: 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;</span></p><p class="MsoNormal" style="margin: 0pt 0pt 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; text-indent: 0pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">1.&nbsp;</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">Omni-USDT dựa trên mạng Bitcoin, địa chỉ nạp tiền là địa chỉ BTC, gửi và rút tiền thông qua mạng BTC;</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="MsoNormal" style="margin-top: 0pt; margin-right: 0pt; margin-bottom: 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;</span></p><p class="MsoNormal" style="margin: 0pt 0pt 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; text-indent: 0pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">2.&nbsp;</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">ERC20-USDT dựa trên giao thức Ethereum ERC20, địa chỉ nạp tiền là địa chỉ ETH, gửi và rút tiền thông qua mạng ETH;</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="MsoNormal" style="margin-top: 0pt; margin-right: 0pt; margin-bottom: 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;</span></p><p class="MsoNormal" style="margin: 0pt 0pt 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; text-indent: 0pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">3.&nbsp;</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">TRC20-USDT dựa trên giao thức TRON TRC20 và mạng TRX (TRON), địa chỉ gửi tiền là địa chỉ TRON, và việc gửi và rút tiền đi qua mạng TRON.</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="MsoNormal" style="margin: 0pt 0pt 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; text-indent: 0pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; color: rgb(255, 0, 0); letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;</span><span style="font-family: 等线; color: rgb(255, 0, 0); letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="MsoNormal" style="margin: 0pt 0pt 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; text-indent: 0pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; color: rgb(255, 0, 0); letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">TrxHash là một mã băm khối của TRC20-USDT dựa trên giao thức TRON TRC20 và mạng TRX (TRON). Số cuối cùng được sử dụng làm kết quả để xác định xem bạn có trúng thưởng hay không (nhấp vào Chiều cao khối để chuyển đến chuỗi công khai để truy vấn hàm băm Khối duy nhất-Block hash)</span><span style="font-family: 等线; color: rgb(255, 0, 0); letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="MsoNormal" style="margin: 0pt 0pt 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; text-indent: 0pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;</span><span style="font-family: 微软雅黑; letter-spacing: 0pt; font-size: 8pt;"><o:p></o:p></span></p><p class="MsoNormal" style="margin: 0pt 0pt 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; text-indent: 0pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">Luật chơi như sau :</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="p" style="margin-top: 0pt; margin-right: 0pt; margin-bottom: 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;</span></p><p class="p" style="margin-top: 0pt; margin-right: 0pt; margin-bottom: 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">1.&nbsp;</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;<font face="等线">1 phút mở thưởng 1 lần, 55 giây đặt cươc, Không thể cược trong vòng 5 giây cuối cùng .</font></span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="p" style="margin-top: 0pt; margin-right: 0pt; margin-bottom: 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">2 .&nbsp;</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">Sau khi đóng , băm khối của khối được tạo mới được sử dụng làm kết quả&nbsp;</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">mở thưởng.</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="p" style="margin-top: 0pt; margin-right: 0pt; padding: 0pt; -webkit-tap-highlight-color: transparent; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">3 .&nbsp;</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">Tổng số lượt mở thưởng trong một ngày là 1440 lượt.</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><br></span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">4. Nếu bạn thực hiện một giao dịch cược là 100, sẽ có khoản khấu trừ phí là 2%, do đó khoản đặt cược thực tế của bạn sẽ là 98.</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="p" style="margin-top: 0pt; margin-right: 0pt; margin-bottom: 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">5 . 3 phút , 5 phút , 10 phút luật chơi giống 1 phút, chỉ có thời gian mở thưởng không giống nhau.</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="p" style="margin: 0pt 0pt 6pt 21pt; padding: 0pt; -webkit-tap-highlight-color: transparent; text-indent: 0pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">6.&nbsp;</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">Chữ số cuối cùng của</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;<font face="等线">giá trị băm (</font></span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">Block hash</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">)</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;được sử dụng làm kết quả&nbsp;</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">:</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="p" style="margin: 0pt 0pt 6pt 21pt; padding: 0pt; -webkit-tap-highlight-color: transparent; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">Ví dụ:</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="p" style="margin: 0pt 0pt 6pt 21pt; padding: 0pt; -webkit-tap-highlight-color: transparent; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">Giá trị băm (</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">Block hash</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">)</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">**b569</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;&nbsp;<font face="等线">Kết quả mở thưởng là 9.</font></span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="p" style="margin: 0pt 0pt 6pt 21pt; padding: 0pt; -webkit-tap-highlight-color: transparent; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">Giá trị băm (</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">Block hash</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">)&nbsp;</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">**d14c</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;&nbsp;<font face="等线">Kết quả mở thưởng là 4.</font></span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="p" style="margin: 0pt 0pt 6pt 21pt; padding: 0pt; -webkit-tap-highlight-color: transparent; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;</span></p><p class="p" style="margin-top: 0pt; margin-right: 0pt; margin-bottom: 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;</span></p><p class="p" style="margin: 0pt 0pt 6pt 10.5pt; padding: 0pt; -webkit-tap-highlight-color: transparent; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial; text-indent: -21pt;"><span style="font-family: 微软雅黑; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><font face="等线">. Ch</font><font face="微软雅黑">ọ</font><font face="等线">n màu xanh: N</font><font face="微软雅黑">ế</font><font face="等线">u k</font><font face="微软雅黑">ế</font><font face="等线">t qu</font><font face="微软雅黑">ả&nbsp;</font><font face="等线">hi</font><font face="微软雅黑">ệ</font><font face="等线">n th</font><font face="微软雅黑">ị&nbsp;</font><font face="等线">1,3,7,9 b</font><font face="微软雅黑">ạ</font><font face="等线">n s</font><font face="微软雅黑">ẽ&nbsp;</font><font face="等线">nh</font><font face="微软雅黑">ậ</font><font face="等线">n đư</font><font face="微软雅黑">ợ</font><font face="等线">c(98*2)=196; N</font><font face="微软雅黑">ế</font><font face="等线">u k</font><font face="微软雅黑">ế</font><font face="等线">t qu</font><font face="微软雅黑">ả&nbsp;</font><font face="等线">hi</font><font face="微软雅黑">ệ</font><font face="等线">n th</font><font face="微软雅黑">ị&nbsp;</font><font face="等线">5, b</font><font face="微软雅黑">ạ</font><font face="等线">n</font></span><span style="font-family: 微软雅黑; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="p" style="margin: 0pt 0pt 6pt 10.5pt; padding: 0pt; -webkit-tap-highlight-color: transparent; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial; text-indent: -21pt;"><span style="font-family: 微软雅黑; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><font face="等线">s</font><font face="微软雅黑">ẽ&nbsp;</font><font face="等线">nh</font><font face="微软雅黑">ậ</font><font face="等线">n đư</font><font face="微软雅黑">ợ</font><font face="等线">c (98*1.5)=147.</font></span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="p" style="margin: 0pt 0pt 6pt 10.5pt; padding: 0pt; -webkit-tap-highlight-color: transparent; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial; text-indent: -21pt;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">. Chọn màu đỏ: Nếu kết quả hiện thị 2,4,6,8, bạn sẽ nhận được (98*2)=196; Nếu kết quả hiện thị 0, bạn sẽ nhận được (98*1.5)=147.</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="p" style="margin: 0pt 0pt 6pt 10.5pt; padding: 0pt; -webkit-tap-highlight-color: transparent; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial; text-indent: -21pt;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">. Chọn màu tím: Nếu kết quả hiện thị 0 hoặc 5, thì bạn sẽ nhận được (98*4.5)=441.</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="p" style="margin: 0pt 0pt 6pt 10.5pt; padding: 0pt; -webkit-tap-highlight-color: transparent; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial; text-indent: -21pt;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">. Chọn số : Nếu kết quả mở giống như kết quả bạn đã chọn, bạn sẽ nhận được (98*9)=882</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="p" style="margin: 0pt 0pt 6pt 10.5pt; padding: 0pt; -webkit-tap-highlight-color: transparent; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial; text-indent: -21pt;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">. Chọn lớn&nbsp;</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">Big</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;<font face="等线">: Nếu kết quả hiện thị 5,6,7,8,9 bạn sẽ nhận được (98*2)=196.</font></span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="p" style="margin: 0pt 0pt 0pt 10.5pt; padding: 0pt; -webkit-tap-highlight-color: transparent; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial; text-indent: -21pt;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">. Chọn nhỏ&nbsp;</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">Small</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;<font face="等线">: Nếu kết quả hiện thị 0,1,2,3,4 bạn sẽ nhận được (98*2)=196.</font></span></p>'
}, {
    typeID: 15,
    typeName: "Trx Win Go<br />5Min",
    tabName: "Trx 5Min",
    intervalM: 5,
    scope: "1000|10000|100000|1000000",
    sort: 3,
    gamePresentation: '<p class="MsoNormal" style="margin: 0pt 0pt 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; text-indent: 0pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">Giá trị băm là gì?</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="MsoNormal" style="margin: 0pt 0pt 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; text-indent: 0pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;</span></p><p class="MsoNormal" style="margin: 0pt 0pt 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; text-indent: 0pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">Bất kỳ ai biết những điều cơ bản về Bitcoin sẽ được tiếp xúc với một khái niệm, một giá trị băm. Tiêu đề khối của Bitcoin có một hàm băm của khối trước đó dùng để chỉ đến khối trước đó.</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="MsoNormal" style="margin: 0pt 0pt 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; text-indent: 0pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;</span></p><p class="MsoNormal" style="margin: 0pt 0pt 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; text-indent: 0pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">Hash là phiên âm của Hash trong tiếng Anh, chúng ta cũng có thể dịch nó thành băm, vì vậy còn được gọi là giá trị băm. Giá trị băm là một giá trị được tính bằng hàm băm (hoặc hàm băm / thuật toán băm). Để hiểu các giá trị băm, Cần phải hiểu các thuộc tính của hàm băm. Một hàm băm có thể biến đổi một cách tính toán đầu vào có độ dài tùy ý thành đầu ra có độ dài cố định.</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="MsoNormal" style="margin: 0pt 0pt 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; text-indent: 0pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;</span></p><p class="MsoNormal" style="margin: 0pt 0pt 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; text-indent: 0pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">Mỗi hàm băm có các thuộc tính sau: Nếu giá trị nhập vào giống nhau, Giá trị băm chuyển ra giống nhau,Nếu giá trị nhập vào khác,thì giá trị băm chuyển ra thường khác. Nhưng khả năng xảy ra xung đột băm là cực kỳ nhỏ. Nếu trong lúc nhập vào có sự thay đổi xung đột băm sẽ được giải trừ , sau đó xuất ra một giá trị băm hoàn toàn không liên quan. Vì hàm băm là không thể thay đổi và dễ dàng xác minh, Hầu như không thể đảo ngược giá trị nhập vào từ giá trị từ giá trị băm chuyển ra , Nếu có giá trị nhập vào, giá trị băm tương ứng có thể được xác minh ngay lập tức.</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="MsoNormal" style="margin: 0pt 0pt 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; text-indent: 0pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;</span></p><p class="MsoNormal" style="margin: 0pt 0pt 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; text-indent: 0pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">Do đó, giá trị băm của mỗi khối là duy nhất, ngẫu nhiên, không thể phá vỡ, không thể làm giả, giá trị băm của khối được tự động xác định và bản ghi không thể bị giả mạo.</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="MsoNormal" style="margin: 0pt 0pt 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; text-indent: 0pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="MsoNormal" style="margin: 0pt 0pt 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; text-indent: 0pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">Có bao nhiêu loại USDT?</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="MsoNormal" style="margin-top: 0pt; margin-right: 0pt; margin-bottom: 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;</span></p><p class="MsoNormal" style="margin: 0pt 0pt 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; text-indent: 0pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">1.&nbsp;</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">Omni-USDT dựa trên mạng Bitcoin, địa chỉ nạp tiền là địa chỉ BTC, gửi và rút tiền thông qua mạng BTC;</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="MsoNormal" style="margin-top: 0pt; margin-right: 0pt; margin-bottom: 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;</span></p><p class="MsoNormal" style="margin: 0pt 0pt 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; text-indent: 0pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">2.&nbsp;</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">ERC20-USDT dựa trên giao thức Ethereum ERC20, địa chỉ nạp tiền là địa chỉ ETH, gửi và rút tiền thông qua mạng ETH;</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="MsoNormal" style="margin-top: 0pt; margin-right: 0pt; margin-bottom: 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;</span></p><p class="MsoNormal" style="margin: 0pt 0pt 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; text-indent: 0pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">3.&nbsp;</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">TRC20-USDT dựa trên giao thức TRON TRC20 và mạng TRX (TRON), địa chỉ gửi tiền là địa chỉ TRON, và việc gửi và rút tiền đi qua mạng TRON.</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="MsoNormal" style="margin: 0pt 0pt 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; text-indent: 0pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; color: rgb(255, 0, 0); letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;</span><span style="font-family: 等线; color: rgb(255, 0, 0); letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="MsoNormal" style="margin: 0pt 0pt 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; text-indent: 0pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; color: rgb(255, 0, 0); letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">TrxHash là một mã băm khối của TRC20-USDT dựa trên giao thức TRON TRC20 và mạng TRX (TRON). Số cuối cùng được sử dụng làm kết quả để xác định xem bạn có trúng thưởng hay không (nhấp vào Chiều cao khối để chuyển đến chuỗi công khai để truy vấn hàm băm Khối duy nhất-Block hash)</span><span style="font-family: 等线; color: rgb(255, 0, 0); letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="MsoNormal" style="margin: 0pt 0pt 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; text-indent: 0pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;</span><span style="font-family: 微软雅黑; letter-spacing: 0pt; font-size: 8pt;"><o:p></o:p></span></p><p class="MsoNormal" style="margin: 0pt 0pt 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; text-indent: 0pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">Luật chơi như sau :</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="p" style="margin-top: 0pt; margin-right: 0pt; margin-bottom: 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;</span></p><p class="p" style="margin-top: 0pt; margin-right: 0pt; margin-bottom: 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">1.&nbsp;</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;<font face="等线">1 phút mở thưởng 1 lần, 55 giây đặt cươc, Không thể cược trong vòng 5 giây cuối cùng .</font></span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="p" style="margin-top: 0pt; margin-right: 0pt; margin-bottom: 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">2 .&nbsp;</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">Sau khi đóng , băm khối của khối được tạo mới được sử dụng làm kết quả&nbsp;</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">mở thưởng.</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="p" style="margin-top: 0pt; margin-right: 0pt; padding: 0pt; -webkit-tap-highlight-color: transparent; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">3 .&nbsp;</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">Tổng số lượt mở thưởng trong một ngày là 1440 lượt.</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><br></span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">4. Nếu bạn thực hiện một giao dịch cược là 100, sẽ có khoản khấu trừ phí là 2%, do đó khoản đặt cược thực tế của bạn sẽ là 98.</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="p" style="margin-top: 0pt; margin-right: 0pt; margin-bottom: 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">5 . 3 phút , 5 phút , 10 phút luật chơi giống 1 phút, chỉ có thời gian mở thưởng không giống nhau.</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="p" style="margin: 0pt 0pt 6pt 21pt; padding: 0pt; -webkit-tap-highlight-color: transparent; text-indent: 0pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">6.&nbsp;</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">Chữ số cuối cùng của</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;<font face="等线">giá trị băm (</font></span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">Block hash</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">)</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;được sử dụng làm kết quả&nbsp;</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">:</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="p" style="margin: 0pt 0pt 6pt 21pt; padding: 0pt; -webkit-tap-highlight-color: transparent; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">Ví dụ:</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="p" style="margin: 0pt 0pt 6pt 21pt; padding: 0pt; -webkit-tap-highlight-color: transparent; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">Giá trị băm (</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">Block hash</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">)</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">**b569</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;&nbsp;<font face="等线">Kết quả mở thưởng là 9.</font></span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="p" style="margin: 0pt 0pt 6pt 21pt; padding: 0pt; -webkit-tap-highlight-color: transparent; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">Giá trị băm (</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">Block hash</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">)&nbsp;</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">**d14c</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;&nbsp;<font face="等线">Kết quả mở thưởng là 4.</font></span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="p" style="margin: 0pt 0pt 6pt 21pt; padding: 0pt; -webkit-tap-highlight-color: transparent; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;</span></p><p class="p" style="margin-top: 0pt; margin-right: 0pt; margin-bottom: 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;</span></p><p class="p" style="margin: 0pt 0pt 6pt 10.5pt; padding: 0pt; -webkit-tap-highlight-color: transparent; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial; text-indent: -21pt;"><span style="font-family: 微软雅黑; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><font face="等线">. Ch</font><font face="微软雅黑">ọ</font><font face="等线">n màu xanh: N</font><font face="微软雅黑">ế</font><font face="等线">u k</font><font face="微软雅黑">ế</font><font face="等线">t qu</font><font face="微软雅黑">ả&nbsp;</font><font face="等线">hi</font><font face="微软雅黑">ệ</font><font face="等线">n th</font><font face="微软雅黑">ị&nbsp;</font><font face="等线">1,3,7,9 b</font><font face="微软雅黑">ạ</font><font face="等线">n s</font><font face="微软雅黑">ẽ&nbsp;</font><font face="等线">nh</font><font face="微软雅黑">ậ</font><font face="等线">n đư</font><font face="微软雅黑">ợ</font><font face="等线">c(98*2)=196; N</font><font face="微软雅黑">ế</font><font face="等线">u k</font><font face="微软雅黑">ế</font><font face="等线">t qu</font><font face="微软雅黑">ả&nbsp;</font><font face="等线">hi</font><font face="微软雅黑">ệ</font><font face="等线">n th</font><font face="微软雅黑">ị&nbsp;</font><font face="等线">5, b</font><font face="微软雅黑">ạ</font><font face="等线">n</font></span><span style="font-family: 微软雅黑; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="p" style="margin: 0pt 0pt 6pt 10.5pt; padding: 0pt; -webkit-tap-highlight-color: transparent; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial; text-indent: -21pt;"><span style="font-family: 微软雅黑; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><font face="等线">s</font><font face="微软雅黑">ẽ&nbsp;</font><font face="等线">nh</font><font face="微软雅黑">ậ</font><font face="等线">n đư</font><font face="微软雅黑">ợ</font><font face="等线">c (98*1.5)=147.</font></span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="p" style="margin: 0pt 0pt 6pt 10.5pt; padding: 0pt; -webkit-tap-highlight-color: transparent; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial; text-indent: -21pt;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">. Chọn màu đỏ: Nếu kết quả hiện thị 2,4,6,8, bạn sẽ nhận được (98*2)=196; Nếu kết quả hiện thị 0, bạn sẽ nhận được (98*1.5)=147.</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="p" style="margin: 0pt 0pt 6pt 10.5pt; padding: 0pt; -webkit-tap-highlight-color: transparent; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial; text-indent: -21pt;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">. Chọn màu tím: Nếu kết quả hiện thị 0 hoặc 5, thì bạn sẽ nhận được (98*4.5)=441.</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="p" style="margin: 0pt 0pt 6pt 10.5pt; padding: 0pt; -webkit-tap-highlight-color: transparent; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial; text-indent: -21pt;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">. Chọn số : Nếu kết quả mở giống như kết quả bạn đã chọn, bạn sẽ nhận được (98*9)=882</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="p" style="margin: 0pt 0pt 6pt 10.5pt; padding: 0pt; -webkit-tap-highlight-color: transparent; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial; text-indent: -21pt;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">. Chọn lớn&nbsp;</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">Big</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;<font face="等线">: Nếu kết quả hiện thị 5,6,7,8,9 bạn sẽ nhận được (98*2)=196.</font></span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="p" style="margin: 0pt 0pt 0pt 10.5pt; padding: 0pt; -webkit-tap-highlight-color: transparent; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial; text-indent: -21pt;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">. Chọn nhỏ&nbsp;</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">Small</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;<font face="等线">: Nếu kết quả hiện thị 0,1,2,3,4 bạn sẽ nhận được (98*2)=196.</font></span></p>'
}, {
    typeID: 16,
    typeName: "Trx Win Go<br />10Min",
    tabName: "Trx 10Min",
    intervalM: 10,
    scope: "1000|10000|100000|1000000",
    sort: 4,
    gamePresentation: '<p class="MsoNormal" style="margin: 0pt 0pt 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; text-indent: 0pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">Giá trị băm là gì?</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="MsoNormal" style="margin: 0pt 0pt 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; text-indent: 0pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;</span></p><p class="MsoNormal" style="margin: 0pt 0pt 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; text-indent: 0pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">Bất kỳ ai biết những điều cơ bản về Bitcoin sẽ được tiếp xúc với một khái niệm, một giá trị băm. Tiêu đề khối của Bitcoin có một hàm băm của khối trước đó dùng để chỉ đến khối trước đó.</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="MsoNormal" style="margin: 0pt 0pt 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; text-indent: 0pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;</span></p><p class="MsoNormal" style="margin: 0pt 0pt 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; text-indent: 0pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">Hash là phiên âm của Hash trong tiếng Anh, chúng ta cũng có thể dịch nó thành băm, vì vậy còn được gọi là giá trị băm. Giá trị băm là một giá trị được tính bằng hàm băm (hoặc hàm băm / thuật toán băm). Để hiểu các giá trị băm, Cần phải hiểu các thuộc tính của hàm băm. Một hàm băm có thể biến đổi một cách tính toán đầu vào có độ dài tùy ý thành đầu ra có độ dài cố định.</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="MsoNormal" style="margin: 0pt 0pt 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; text-indent: 0pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;</span></p><p class="MsoNormal" style="margin: 0pt 0pt 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; text-indent: 0pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">Mỗi hàm băm có các thuộc tính sau: Nếu giá trị nhập vào giống nhau, Giá trị băm chuyển ra giống nhau,Nếu giá trị nhập vào khác,thì giá trị băm chuyển ra thường khác. Nhưng khả năng xảy ra xung đột băm là cực kỳ nhỏ. Nếu trong lúc nhập vào có sự thay đổi xung đột băm sẽ được giải trừ , sau đó xuất ra một giá trị băm hoàn toàn không liên quan. Vì hàm băm là không thể thay đổi và dễ dàng xác minh, Hầu như không thể đảo ngược giá trị nhập vào từ giá trị từ giá trị băm chuyển ra , Nếu có giá trị nhập vào, giá trị băm tương ứng có thể được xác minh ngay lập tức.</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="MsoNormal" style="margin: 0pt 0pt 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; text-indent: 0pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;</span></p><p class="MsoNormal" style="margin: 0pt 0pt 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; text-indent: 0pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">Do đó, giá trị băm của mỗi khối là duy nhất, ngẫu nhiên, không thể phá vỡ, không thể làm giả, giá trị băm của khối được tự động xác định và bản ghi không thể bị giả mạo.</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="MsoNormal" style="margin: 0pt 0pt 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; text-indent: 0pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="MsoNormal" style="margin: 0pt 0pt 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; text-indent: 0pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">Có bao nhiêu loại USDT?</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="MsoNormal" style="margin-top: 0pt; margin-right: 0pt; margin-bottom: 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;</span></p><p class="MsoNormal" style="margin: 0pt 0pt 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; text-indent: 0pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">1.&nbsp;</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">Omni-USDT dựa trên mạng Bitcoin, địa chỉ nạp tiền là địa chỉ BTC, gửi và rút tiền thông qua mạng BTC;</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="MsoNormal" style="margin-top: 0pt; margin-right: 0pt; margin-bottom: 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;</span></p><p class="MsoNormal" style="margin: 0pt 0pt 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; text-indent: 0pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">2.&nbsp;</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">ERC20-USDT dựa trên giao thức Ethereum ERC20, địa chỉ nạp tiền là địa chỉ ETH, gửi và rút tiền thông qua mạng ETH;</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="MsoNormal" style="margin-top: 0pt; margin-right: 0pt; margin-bottom: 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;</span></p><p class="MsoNormal" style="margin: 0pt 0pt 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; text-indent: 0pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">3.&nbsp;</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">TRC20-USDT dựa trên giao thức TRON TRC20 và mạng TRX (TRON), địa chỉ gửi tiền là địa chỉ TRON, và việc gửi và rút tiền đi qua mạng TRON.</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="MsoNormal" style="margin: 0pt 0pt 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; text-indent: 0pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; color: rgb(255, 0, 0); letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;</span><span style="font-family: 等线; color: rgb(255, 0, 0); letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="MsoNormal" style="margin: 0pt 0pt 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; text-indent: 0pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; color: rgb(255, 0, 0); letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">TrxHash là một mã băm khối của TRC20-USDT dựa trên giao thức TRON TRC20 và mạng TRX (TRON). Số cuối cùng được sử dụng làm kết quả để xác định xem bạn có trúng thưởng hay không (nhấp vào Chiều cao khối để chuyển đến chuỗi công khai để truy vấn hàm băm Khối duy nhất-Block hash)</span><span style="font-family: 等线; color: rgb(255, 0, 0); letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="MsoNormal" style="margin: 0pt 0pt 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; text-indent: 0pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;</span><span style="font-family: 微软雅黑; letter-spacing: 0pt; font-size: 8pt;"><o:p></o:p></span></p><p class="MsoNormal" style="margin: 0pt 0pt 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; text-indent: 0pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">Luật chơi như sau :</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="p" style="margin-top: 0pt; margin-right: 0pt; margin-bottom: 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;</span></p><p class="p" style="margin-top: 0pt; margin-right: 0pt; margin-bottom: 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">1.&nbsp;</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;<font face="等线">1 phút mở thưởng 1 lần, 55 giây đặt cươc, Không thể cược trong vòng 5 giây cuối cùng .</font></span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="p" style="margin-top: 0pt; margin-right: 0pt; margin-bottom: 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">2 .&nbsp;</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">Sau khi đóng , băm khối của khối được tạo mới được sử dụng làm kết quả&nbsp;</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">mở thưởng.</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="p" style="margin-top: 0pt; margin-right: 0pt; padding: 0pt; -webkit-tap-highlight-color: transparent; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">3 .&nbsp;</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">Tổng số lượt mở thưởng trong một ngày là 1440 lượt.</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><br></span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">4. Nếu bạn thực hiện một giao dịch cược là 100, sẽ có khoản khấu trừ phí là 2%, do đó khoản đặt cược thực tế của bạn sẽ là 98.</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="p" style="margin-top: 0pt; margin-right: 0pt; margin-bottom: 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">5 . 3 phút , 5 phút , 10 phút luật chơi giống 1 phút, chỉ có thời gian mở thưởng không giống nhau.</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="p" style="margin: 0pt 0pt 6pt 21pt; padding: 0pt; -webkit-tap-highlight-color: transparent; text-indent: 0pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">6.&nbsp;</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">Chữ số cuối cùng của</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;<font face="等线">giá trị băm (</font></span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">Block hash</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">)</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;được sử dụng làm kết quả&nbsp;</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">:</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="p" style="margin: 0pt 0pt 6pt 21pt; padding: 0pt; -webkit-tap-highlight-color: transparent; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">Ví dụ:</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="p" style="margin: 0pt 0pt 6pt 21pt; padding: 0pt; -webkit-tap-highlight-color: transparent; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">Giá trị băm (</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">Block hash</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">)</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">**b569</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;&nbsp;<font face="等线">Kết quả mở thưởng là 9.</font></span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="p" style="margin: 0pt 0pt 6pt 21pt; padding: 0pt; -webkit-tap-highlight-color: transparent; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">Giá trị băm (</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">Block hash</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">)&nbsp;</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">**d14c</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;&nbsp;<font face="等线">Kết quả mở thưởng là 4.</font></span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="p" style="margin: 0pt 0pt 6pt 21pt; padding: 0pt; -webkit-tap-highlight-color: transparent; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;</span></p><p class="p" style="margin-top: 0pt; margin-right: 0pt; margin-bottom: 6pt; padding: 0pt; -webkit-tap-highlight-color: transparent; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;</span></p><p class="p" style="margin: 0pt 0pt 6pt 10.5pt; padding: 0pt; -webkit-tap-highlight-color: transparent; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial; text-indent: -21pt;"><span style="font-family: 微软雅黑; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><font face="等线">. Ch</font><font face="微软雅黑">ọ</font><font face="等线">n màu xanh: N</font><font face="微软雅黑">ế</font><font face="等线">u k</font><font face="微软雅黑">ế</font><font face="等线">t qu</font><font face="微软雅黑">ả&nbsp;</font><font face="等线">hi</font><font face="微软雅黑">ệ</font><font face="等线">n th</font><font face="微软雅黑">ị&nbsp;</font><font face="等线">1,3,7,9 b</font><font face="微软雅黑">ạ</font><font face="等线">n s</font><font face="微软雅黑">ẽ&nbsp;</font><font face="等线">nh</font><font face="微软雅黑">ậ</font><font face="等线">n đư</font><font face="微软雅黑">ợ</font><font face="等线">c(98*2)=196; N</font><font face="微软雅黑">ế</font><font face="等线">u k</font><font face="微软雅黑">ế</font><font face="等线">t qu</font><font face="微软雅黑">ả&nbsp;</font><font face="等线">hi</font><font face="微软雅黑">ệ</font><font face="等线">n th</font><font face="微软雅黑">ị&nbsp;</font><font face="等线">5, b</font><font face="微软雅黑">ạ</font><font face="等线">n</font></span><span style="font-family: 微软雅黑; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="p" style="margin: 0pt 0pt 6pt 10.5pt; padding: 0pt; -webkit-tap-highlight-color: transparent; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial; text-indent: -21pt;"><span style="font-family: 微软雅黑; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><font face="等线">s</font><font face="微软雅黑">ẽ&nbsp;</font><font face="等线">nh</font><font face="微软雅黑">ậ</font><font face="等线">n đư</font><font face="微软雅黑">ợ</font><font face="等线">c (98*1.5)=147.</font></span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="p" style="margin: 0pt 0pt 6pt 10.5pt; padding: 0pt; -webkit-tap-highlight-color: transparent; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial; text-indent: -21pt;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">. Chọn màu đỏ: Nếu kết quả hiện thị 2,4,6,8, bạn sẽ nhận được (98*2)=196; Nếu kết quả hiện thị 0, bạn sẽ nhận được (98*1.5)=147.</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="p" style="margin: 0pt 0pt 6pt 10.5pt; padding: 0pt; -webkit-tap-highlight-color: transparent; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial; text-indent: -21pt;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">. Chọn màu tím: Nếu kết quả hiện thị 0 hoặc 5, thì bạn sẽ nhận được (98*4.5)=441.</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="p" style="margin: 0pt 0pt 6pt 10.5pt; padding: 0pt; -webkit-tap-highlight-color: transparent; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial; text-indent: -21pt;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">. Chọn số : Nếu kết quả mở giống như kết quả bạn đã chọn, bạn sẽ nhận được (98*9)=882</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="p" style="margin: 0pt 0pt 6pt 10.5pt; padding: 0pt; -webkit-tap-highlight-color: transparent; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial; text-indent: -21pt;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">. Chọn lớn&nbsp;</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">Big</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;<font face="等线">: Nếu kết quả hiện thị 5,6,7,8,9 bạn sẽ nhận được (98*2)=196.</font></span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><o:p></o:p></span></p><p class="p" style="margin: 0pt 0pt 0pt 10.5pt; padding: 0pt; -webkit-tap-highlight-color: transparent; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial; text-indent: -21pt;"><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">. Chọn nhỏ&nbsp;</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">Small</span><span style="font-family: 等线; letter-spacing: 0pt; font-size: 10.5pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;<font face="等线">: Nếu kết quả hiện thị 0,1,2,3,4 bạn sẽ nhận được (98*2)=196.</font></span></p>'
}]
  , _d = [{
    typeID: 5,
    typeName: "5D Lotre<br />1Min",
    tabName: "5D 1Min",
    intervalM: 1,
    scope: "1000|10000|100000|1000000",
    sort: 4,
    gamePresentation: '<p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">LUẬT CHƠI XỔ SỐ 5D</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">*Quy định cá cược xổ số</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">( 1 ) Không được phép cược 2 bên (cược đối lập) ví dụ: trong một kỳ xổ không được đặt cược Lớn/Nhỏ,Chẵn/Lẻ...</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">( 2 )&nbsp;</font><span style="font-family: &quot;Times New Roman&quot;;">Nếu bị phát hiện có hành vi đặt cược phi pháp hoặc đặt cược đối đầu, sẽ bị hủy bỏ lệnh rút tiền.</span></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">HƯỚNG DẪN GIẢI THƯỞNG</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">Mỗi kỳ sẽ mở ngẫu nhiên 5 con số （00000-99999）</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">Ví dụ :</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">Kỳ xổ hiện tại là 12345</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">A=1</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">B=2</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">C=3</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">D=4</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">E=5</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">Tổng =A+B+C+D+E=15</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">Cách chơi</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">Người chơi có thể chỉ định đặt cược A,B,C,D,E và tổng hợp của năm kết quả</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">A,B,C,D,E có thể mua</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">Con số（0 1 2 3 4 5 6 7 8 9）</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">Nhỏ&nbsp; （0 1 2 3 4）</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">Lớn&nbsp; （5 6 7 8 9）</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">Lẻ&nbsp; &nbsp;（1 3 5 7 9）</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">Chẵn （0 2 4 6 8）</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">Tổng hợp =A+B+C+D+E có thể mua</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">Nhỏ&nbsp; （0-22）</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">Lớn&nbsp; （23-45）</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">Lẻ&nbsp; &nbsp;（1 3 ···43 45）</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">Chẵn （0 2 ···42 44）</font></p>'
}, {
    typeID: 6,
    typeName: "5D Lotre<br />3Min",
    tabName: "5D 3Min",
    intervalM: 3,
    scope: "1000|10000|100000|1000000",
    sort: 3,
    gamePresentation: '<p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">LUẬT CHƠI XỔ SỐ 5D</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">*Quy định cá cược xổ số</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">( 1 ) Không được phép cược 2 bên (cược đối lập) ví dụ: trong một kỳ xổ không được đặt cược Lớn/Nhỏ,Chẵn/Lẻ...</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">( 2 )&nbsp;</font><span style="font-family: &quot;Times New Roman&quot;;">Nếu bị phát hiện có hành vi đặt cược phi pháp hoặc đặt cược đối đầu, sẽ bị hủy bỏ lệnh rút tiền.</span></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">HƯỚNG DẪN GIẢI THƯỞNG</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">Mỗi kỳ sẽ mở ngẫu nhiên 5 con số （00000-99999）</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">Ví dụ :</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">Kỳ xổ hiện tại là 12345</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">A=1</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">B=2</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">C=3</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">D=4</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">E=5</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">Tổng =A+B+C+D+E=15</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">Cách chơi</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">Người chơi có thể chỉ định đặt cược A,B,C,D,E và tổng hợp của năm kết quả</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">A,B,C,D,E có thể mua</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">Con số（0 1 2 3 4 5 6 7 8 9）</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">Nhỏ&nbsp; （0 1 2 3 4）</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">Lớn&nbsp; （5 6 7 8 9）</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">Lẻ&nbsp; &nbsp;（1 3 5 7 9）</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">Chẵn （0 2 4 6 8）</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">Tổng hợp =A+B+C+D+E có thể mua</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">Nhỏ&nbsp; （0-22）</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">Lớn&nbsp; （23-45）</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">Lẻ&nbsp; &nbsp;（1 3 ···43 45）</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">Chẵn （0 2 ···42 44）</font></p>'
}, {
    typeID: 7,
    typeName: "5D Lotre<br />5Min",
    tabName: "5D 5Min",
    intervalM: 5,
    scope: "1000|10000|100000|1000000",
    sort: 2,
    gamePresentation: '<p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">LUẬT CHƠI XỔ SỐ 5D</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">*Quy định cá cược xổ số</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">( 1 ) Không được phép cược 2 bên (cược đối lập) ví dụ: trong một kỳ xổ không được đặt cược Lớn/Nhỏ,Chẵn/Lẻ...</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">( 2 )&nbsp;</font><span style="font-family: &quot;Times New Roman&quot;;">Nếu bị phát hiện có hành vi đặt cược phi pháp hoặc đặt cược đối đầu, sẽ bị hủy bỏ lệnh rút tiền.</span></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">HƯỚNG DẪN GIẢI THƯỞNG</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">Mỗi kỳ sẽ mở ngẫu nhiên 5 con số （00000-99999）</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">Ví dụ :</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">Kỳ xổ hiện tại là 12345</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">A=1</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">B=2</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">C=3</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">D=4</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">E=5</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">Tổng =A+B+C+D+E=15</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">Cách chơi</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">Người chơi có thể chỉ định đặt cược A,B,C,D,E và tổng hợp của năm kết quả</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">A,B,C,D,E có thể mua</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">Con số（0 1 2 3 4 5 6 7 8 9）</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">Nhỏ&nbsp; （0 1 2 3 4）</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">Lớn&nbsp; （5 6 7 8 9）</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">Lẻ&nbsp; &nbsp;（1 3 5 7 9）</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">Chẵn （0 2 4 6 8）</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">Tổng hợp =A+B+C+D+E có thể mua</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">Nhỏ&nbsp; （0-22）</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">Lớn&nbsp; （23-45）</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">Lẻ&nbsp; &nbsp;（1 3 ···43 45）</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">Chẵn （0 2 ···42 44）</font></p>'
}, {
    typeID: 8,
    typeName: "5D Lotre<br />10Min",
    tabName: "5D 10Min",
    intervalM: 10,
    scope: "1000|10000|100000|1000000",
    sort: 1,
    gamePresentation: '<p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">LUẬT CHƠI XỔ SỐ 5D</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">*Quy định cá cược xổ số</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">( 1 ) Không được phép cược 2 bên (cược đối lập) ví dụ: trong một kỳ xổ không được đặt cược Lớn/Nhỏ,Chẵn/Lẻ...</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">( 2 )&nbsp;</font><span style="font-family: &quot;Times New Roman&quot;;">Nếu bị phát hiện có hành vi đặt cược phi pháp hoặc đặt cược đối đầu, sẽ bị hủy bỏ lệnh rút tiền.</span></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">HƯỚNG DẪN GIẢI THƯỞNG</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">Mỗi kỳ sẽ mở ngẫu nhiên 5 con số （00000-99999）</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">Ví dụ :</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">Kỳ xổ hiện tại là 12345</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">A=1</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">B=2</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">C=3</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">D=4</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">E=5</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">Tổng =A+B+C+D+E=15</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">Cách chơi</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">Người chơi có thể chỉ định đặt cược A,B,C,D,E và tổng hợp của năm kết quả</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">A,B,C,D,E có thể mua</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">Con số（0 1 2 3 4 5 6 7 8 9）</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">Nhỏ&nbsp; （0 1 2 3 4）</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">Lớn&nbsp; （5 6 7 8 9）</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">Lẻ&nbsp; &nbsp;（1 3 5 7 9）</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">Chẵn （0 2 4 6 8）</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">Tổng hợp =A+B+C+D+E có thể mua</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">Nhỏ&nbsp; （0-22）</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">Lớn&nbsp; （23-45）</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">Lẻ&nbsp; &nbsp;（1 3 ···43 45）</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="Times New Roman">Chẵn （0 2 ···42 44）</font></p>'
}]
  , vd = [{
    typeID: 9,
    typeName: "K3 Lotre<br />1Min",
    tabName: "K3 1Min",
    intervalM: 1,
    scope: "1000|10000|100000|1000000",
    sort: 1,
    gamePresentation: '<p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="宋体">Xổ số Fast 3 mỗi kỳ xổ sẽ là 3 con số,con số sẽ được mở ngẫu nhiên từ 111 đến 666 không có số 0 và các con số xổ không theo thứ tự cụ thể Fast 3 đó là đoán tất cả hoặc một phần của 3 con số trúng thưởng</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="宋体">Cược tổng</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="宋体">Cược số tổng của 3 viên xúc xắc</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="宋体">Cược bộ 3 toàn bộ</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="宋体">Người chơi đặt cược nhóm các bộ ba giống nhau như: （111、222、…、666）bao trọn bộ và tiến hành đặt cược</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="宋体">Cược bộ 3 đơn</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="宋体">Người chơi chọn một trong tất cả các bộ ba bất kỳ（111、…、666）và tiến hành đặt cược</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="宋体">Cược hai số đôi</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="宋体">Đặt cược vào ba số gồm hai số đôi được chỉ định và một số bất kỳ</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="宋体">Cược số đôi +1 số đơn</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="宋体">Đặt cược vào ba số được chỉ định gồm hai số đôi và một số khác</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="宋体">Cược 3 số khác nhau</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="宋体">Đặt cược vào ba số hoàn toàn khác nhau</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="宋体">Cược 2 số khác nhau</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="宋体">Đặt cược 2 số khác nhau + 1 số khác để đặt chung trong 1 vé cược</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="宋体">Cược 3 số liên tiếp</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="宋体">Cược toàn bộ các số liên tiếp là [123, 234, 345, 456] tiến hành đặt cược<br></font></p>'
}, {
    typeID: 10,
    typeName: "K3 Lotre<br />3Min",
    tabName: "K3 3Min",
    intervalM: 3,
    scope: "1000|10000|100000|1000000",
    sort: 2,
    gamePresentation: '<p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="宋体">Xổ số Fast 3 mỗi kỳ xổ sẽ là 3 con số,con số sẽ được mở ngẫu nhiên từ 111 đến 666 không có số 0 và các con số xổ không theo thứ tự cụ thể Fast 3 đó là đoán tất cả hoặc một phần của 3 con số trúng thưởng</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="宋体">Cược tổng</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="宋体">Cược số tổng của 3 viên xúc xắc</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="宋体">Cược bộ 3 toàn bộ</font><span style="font-family: 宋体;">Xổ số Fast 3 mỗi kỳ xổ sẽ là 3 con số,con số sẽ được mở ngẫu nhiên từ 111 đến 666 không có số 0 và các con số xổ không theo thứ tự cụ thể Fast 3 đó là đoán tất cả hoặc một phần của 3 con số trúng thưởng</span></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="宋体">Cược tổng</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="宋体">Cược số tổng của 3 viên xúc xắc</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="宋体">Cược bộ 3 toàn bộ</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="宋体">Người chơi đặt cược nhóm các bộ ba giống nhau như: （111、222、…、666）bao trọn bộ và tiến hành đặt cược</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="宋体">Cược bộ 3 đơn</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="宋体">Người chơi chọn một trong tất cả các bộ ba bất kỳ（111、…、666）và tiến hành đặt cược</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="宋体">Cược hai số đôi</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="宋体">Đặt cược vào ba số gồm hai số đôi được chỉ định và một số bất kỳ</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="宋体">Cược số đôi +1 số đơn</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="宋体">Đặt cược vào ba số được chỉ định gồm hai số đôi và một số khác</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="宋体">Cược 3 số khác nhau</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="宋体">Đặt cược vào ba số hoàn toàn khác nhau</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="宋体">Cược 2 số khác nhau</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="宋体">Đặt cược 2 số khác nhau + 1 số khác để đặt chung trong 1 vé cược</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="宋体">Cược 3 số liên tiếp</font></p><p class="MsoNormal" style="margin-bottom: 0px; -webkit-tap-highlight-color: transparent;"><font face="宋体">Cược toàn bộ các số liên tiếp là [123, 234, 345, 456] tiến hành đặt cược<br></font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="宋体">Người chơi đặt cược nhóm các bộ ba giống nhau như: （111、222、…、666）bao trọn bộ và tiến hành đặt cược</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="宋体">Cược bộ 3 đơn</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="宋体">Người chơi chọn một trong tất cả các bộ ba bất kỳ（111、…、666）và tiến hành đặt cược</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="宋体">Cược hai số đôi</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="宋体">Đặt cược vào ba số gồm hai số đôi được chỉ định và một số bất kỳ</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="宋体">Cược số đôi +1 số đơn</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="宋体">Đặt cược vào ba số được chỉ định gồm hai số đôi và một số khác</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="宋体">Cược 3 số khác nhau</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="宋体">Đặt cược vào ba số hoàn toàn khác nhau</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="宋体">Cược 2 số khác nhau</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="宋体">Đặt cược 2 số khác nhau + 1 số khác để đặt chung trong 1 vé cược</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="宋体">Cược 3 số liên tiếp</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="宋体">Cược toàn bộ các số liên tiếp là [123, 234, 345, 456] tiến hành đặt cược<br></font></p>'
}, {
    typeID: 11,
    typeName: "K3 Lotre<br />5Min",
    tabName: "K3 5Min",
    intervalM: 5,
    scope: "1000|10000|100000|1000000",
    sort: 3,
    gamePresentation: '<p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="宋体">Xổ số Fast 3 mỗi kỳ xổ sẽ là 3 con số,con số sẽ được mở ngẫu nhiên từ 111 đến 666 không có số 0 và các con số xổ không theo thứ tự cụ thể Fast 3 đó là đoán tất cả hoặc một phần của 3 con số trúng thưởng</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="宋体">Cược tổng</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="宋体">Cược số tổng của 3 viên xúc xắc</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="宋体">Cược bộ 3 toàn bộ</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="宋体">Người chơi đặt cược nhóm các bộ ba giống nhau như: （111、222、…、666）bao trọn bộ và tiến hành đặt cược</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="宋体">Cược bộ 3 đơn</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="宋体">Người chơi chọn một trong tất cả các bộ ba bất kỳ（111、…、666）và tiến hành đặt cược</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="宋体">Cược hai số đôi</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="宋体">Đặt cược vào ba số gồm hai số đôi được chỉ định và một số bất kỳ</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="宋体">Cược số đôi +1 số đơn</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="宋体">Đặt cược vào ba số được chỉ định gồm hai số đôi và một số khác</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="宋体">Cược 3 số khác nhau</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="宋体">Đặt cược vào ba số hoàn toàn khác nhau</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="宋体">Cược 2 số khác nhau</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="宋体">Đặt cược 2 số khác nhau + 1 số khác để đặt chung trong 1 vé cược</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="宋体">Cược 3 số liên tiếp</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="宋体">Cược toàn bộ các số liên tiếp là [123, 234, 345, 456] tiến hành đặt cược<br></font></p>'
}, {
    typeID: 12,
    typeName: "K3 Lotre<br />10Min",
    tabName: "K3 10Min",
    intervalM: 10,
    scope: "1000|10000|100000|1000000",
    sort: 4,
    gamePresentation: '<p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="宋体">Xổ số Fast 3 mỗi kỳ xổ sẽ là 3 con số,con số sẽ được mở ngẫu nhiên từ 111 đến 666 không có số 0 và các con số xổ không theo thứ tự cụ thể Fast 3 đó là đoán tất cả hoặc một phần của 3 con số trúng thưởng</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="宋体">Cược tổng</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="宋体">Cược số tổng của 3 viên xúc xắc</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="宋体">Cược bộ 3 toàn bộ</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="宋体">Người chơi đặt cược nhóm các bộ ba giống nhau như: （111、222、…、666）bao trọn bộ và tiến hành đặt cược</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="宋体">Cược bộ 3 đơn</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="宋体">Người chơi chọn một trong tất cả các bộ ba bất kỳ（111、…、666）và tiến hành đặt cược</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="宋体">Cược hai số đôi</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="宋体">Đặt cược vào ba số gồm hai số đôi được chỉ định và một số bất kỳ</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="宋体">Cược số đôi +1 số đơn</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="宋体">Đặt cược vào ba số được chỉ định gồm hai số đôi và một số khác</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="宋体">Cược 3 số khác nhau</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="宋体">Đặt cược vào ba số hoàn toàn khác nhau</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="宋体">Cược 2 số khác nhau</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="宋体">Đặt cược 2 số khác nhau + 1 số khác để đặt chung trong 1 vé cược</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="宋体">Cược 3 số liên tiếp</font></p><p class="MsoNormal" style="-webkit-tap-highlight-color: transparent;"><font face="宋体">Cược toàn bộ các số liên tiếp là [123, 234, 345, 456] tiến hành đặt cược<br></font></p>'
}]
  , kd = s => Ne(ze.GetMyBingo18HistoryBetting, s)
  , hd = () => Ne(ze.GetBinguoGameConfig)
  , fd = () => Ne(ze.GetBingo18OddsList)
  , yd = () => Ne(ze.GetGameBingo18Issue)
  , $d = () => Ne(ze.GetBingo18LastGameResult)
  , Td = s => Ne(ze.GetBingo18BetAmount, s)
  , Cd = s => Ne(ze.Bingo18Betting, s)
  , Ea = () => Ne(ze.GetBingo18Last50Result)
  , wd = () => Ne(ze.GetTrendstatistics)
  , Ld = () => Ne(ze.GetLotteryRankList)
  , Nd = () => Ne(ze.GetLotteryResult7Day)
  , zd = s => Ne(ze.GetUserRankList, {
    uid: s
})
  , ue = qt({
    currentTabIndex: 0,
    resultSumTrend: [],
    smallAndBigTrend: void 0,
    threeSameTrend: [],
    twoSameTrend: [],
    isTrend: !1,
    trendList: [],
    last50List: [],
    userRank: 0,
    last7Day: []
})
  , {t: ri} = Mi.global
  , zi = v([{
    title: ri("time"),
    key: "issueEndTime",
    isLockColumn: !0,
    isSlot: !0,
    width: "50px",
    cusTdClass: "column_time"
}])
  , Je = () => {
    const s = {
        1: {
            player: ri("xosoTxt60"),
            Big: {
                class: "big"
            },
            Small: {
                class: "small"
            },
            Drawn: {
                class: "sum"
            }
        },
        2: {
            player: ri("same"),
            class: "small"
        },
        3: {
            player: ri("sameNum")
        },
        4: {
            player: ri("numbersMatch")
        }
    }
      , i = Q( () => {
        let T = []
          , f = [];
        for (let N = 0; N < ue.last50List.length; N++)
            f.length < 5 || (T.push(f),
            f = []),
            f.push(ue.last50List[N].resultSum),
            N === ue.last50List.length - 1 && T.push(f);
        return T
    }
    )
      , o = Q( () => {
        let T = ue.last50List.map(N => N.resultSum)
          , f = m(T).slice(0, 10).reverse();
        return f.forEach(N => {
            if (N.length < 5) {
                let k = 5 - N.length;
                for (let y = 0; y < k; y++)
                    N.push("")
            }
        }
        ),
        f
    }
    )
      , c = Q( () => ue.last50List.map(T => {
        const f = T.result.split("")
          , N = {};
        for (let k = 1; k <= 6; k++)
            N["num" + k] = f.filter(y => y === k.toString()).length;
        return {
            issueNo: T.issueNo,
            sum: T.resultSum,
            ...N
        }
    }
    ))
      , p = async () => {
        const T = await nt(Nd());
        if (T != null && T.data) {
            zi.value = [{
                title: ri("time"),
                key: "issueEndTime",
                isLockColumn: !0,
                isSlot: !0,
                width: "50px",
                cusTdClass: "column_time"
            }];
            let f = T.data.reverse();
            [...new Set(T.data.map($ => $.startDate))].slice(0, 7).reverse().forEach( ($, h) => {
                zi.value.push({
                    key: "time_index_" + h,
                    title: $,
                    isSlot: !0
                })
            }
            );
            let k = b(f, "issueEndTime")
              , y = [];
            Object.entries(k).forEach( ([$,h]) => {
                let I = {};
                h.forEach( (w, x) => {
                    var S;
                    let z = (S = zi.value.find(M => M.title === w.startDate)) == null ? void 0 : S.key;
                    I[`${z}`] = w
                }
                ),
                y.push({
                    issueEndTime: $,
                    ...I
                })
            }
            ),
            ue.last7Day = y.sort( ($, h) => {
                const I = $.issueEndTime.split(":")
                  , w = h.issueEndTime.split(":")
                  , x = parseInt(I[0])
                  , z = parseInt(I[1])
                  , S = parseInt(w[0])
                  , M = parseInt(w[1]);
                return x === S ? z - M : x - S
            }
            )
        }
    }
    ;
    function b(T, f) {
        const N = {};
        return T.forEach(k => {
            const y = k[f];
            N[y] || (N[y] = []),
            N[y].push(k)
        }
        ),
        N
    }
    const l = async () => {
        const T = await nt(Ld());
        T != null && T.data && (ue.trendList = T.data);
        const N = ve().getUserInfo
          , k = await nt(zd(N.userId));
        k != null && k.data && (k.data < 100 && (ue.isTrend = !0),
        ue.userRank = k.data)
    }
      , r = async () => {
        const T = await nt(Ea());
        T != null && T.data && (ue.last50List = T.data)
    }
      , g = async () => {
        const T = await nt(wd());
        T && (ue.resultSumTrend = T.data.resultSumTrend,
        ue.smallAndBigTrend = T.data.smallAndBigTrend,
        ue.threeSameTrend = T.data.threeSameTrend,
        ue.twoSameTrend = T.data.twoSameTrend)
    }
      , u = (T, f) => {
        let N = ""
          , k = "";
        return T === 1 ? (Number(f) ? N = _(Number(f)) : N = s[1][f].class,
        k = s[1].player) : T === 2 ? (N = s[2].class,
        k = s[2].player) : T === 3 ? (Number(f) < 5 ? N = "small" : Number(f) === 5 ? N = "sum" : N = "big",
        k = s[3].player) : T === 4 && (f.includes("*") ? N = "big" : /[123]/.test(f) ? N = "small" : N = "big",
        k = s[4].player),
        {
            className: N,
            playerName: k
        }
    }
    ;
    function m(T) {
        const f = []
          , N = [];
        let k = "";
        const y = h => h < 10 ? "small" : h > 11 ? "big" : "sum"
          , $ = (h, I) => {
            let w = 0;
            if (h !== I[I.length - 1])
                return 0;
            for (let x = I.length - 1; x >= 0; x--)
                if (h === I[x])
                    w += 1;
                else
                    return w;
            return w
        }
        ;
        for (let h = 0; h < T.length; h++) {
            const I = T[h]
              , w = y(I);
            if (f.length === 0 || w !== k) {
                f.push([I]),
                k = w,
                N.push(k);
                continue
            }
            if (f[f.length - 1].length < 5)
                f[f.length - 1].push(I);
            else {
                let x = $(w, N)
                  , z = f[f.length - x].length;
                z === 5 ? (f.splice(f.length - x, 0, [I]),
                N.push(w)) : (z > 5,
                f[f.length - x].unshift(I))
            }
            k = w
        }
        return f
    }
    const _ = T => Number(T) < 10 ? "small" : Number(T) > 11 ? "big" : "sum";
    return {
        store: ue,
        last50Result: i,
        last50Record: o,
        last50RecordResult: c,
        columnOptions: zi,
        filterStyle: _,
        filterGameType: u,
        getTrendstatistics: g,
        getLotteryRankList: l,
        getLotteryResult7Day: p,
        getBingo18Last50Result: r
    }
}
  , Id = {
    class: "noticeBar__container"
}
  , xd = {
    class: "noticeBar__container-body"
}
  , Sd = {
    key: 0,
    class: "noticeBar__container-body-text"
}
  , Rd = F({
    __name: "index",
    props: {
        color: {
            type: String,
            required: !0,
            default: "red"
        }
    },
    setup(s) {
        const i = st()
          , o = ve()
          , c = v(null)
          , p = v(o.messageList)
          , b = async () => {
            const l = await nt(ha({
                pageNo: 1,
                pageSize: 5
            }));
            if (l) {
                if (o.setMessage(l.data.list),
                p.value = l.data.list,
                !p.value.length)
                    return;
                c.value && clearInterval(c.value),
                c.value = setInterval( () => {
                    p.value.push(p.value.shift())
                }
                , 7e3)
            }
        }
        ;
        return Tt( () => {
            p.value || setTimeout( () => {
                b()
            }
            , 1e3)
        }
        ),
        (l, r) => {
            var u;
            const g = H("svg-icon");
            return n(),
            a("div", Id, [L(g, {
                name: "noticeBarSpeaker"
            }), t("div", xd, [p.value && p.value[0] && p.value[0].siteMessage ? (n(),
            a("div", Sd, e((u = p.value[0]) == null ? void 0 : u.siteMessage), 1)) : C("v-if", !0)]), t("button", {
                onClick: r[0] || (r[0] = m => d(i).push({
                    name: "Notification"
                })),
                class: "hotIcon"
            }, e(l.$t("more")), 1)])
        }
    }
})
  , Pi = V(Rd, [["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/Home/NoticeBar/index.vue"]])
  , Gd = {
    class: "ar-searchbar__selector"
}
  , Bd = {
    key: 0,
    class: "noSelect"
}
  , Md = {
    key: 1,
    class: "ar-searchbar__selector-default"
}
  , Ad = F({
    __name: "Calendar",
    emits: ["confirm"],
    setup(s, {expose: i, emit: o}) {
        const {minDate: c, maxDate: p} = fa()
          , b = v("")
          , l = v("")
          , r = v(!1)
          , g = _ => `${_.getFullYear()}-${_.getMonth() + 1}-${_.getDate()}`
          , u = async _ => {
            r.value = !1;
            const [T,f] = _;
            b.value = g(T),
            l.value = g(f),
            o("confirm")
        }
        ;
        function m() {
            r.value = !0
        }
        return i({
            startDateValue: b,
            endDateValue: l
        }),
        (_, T) => {
            const f = H("van-icon")
              , N = H("van-calendar");
            return n(),
            a(R, null, [t("div", Gd, [t("div", {
                onClick: m
            }, [b.value === "" || l.value === "" ? (n(),
            a("span", Bd, e(_.$t("datePick")), 1)) : (n(),
            a("span", Md, e(b.value) + "/" + e(l.value), 1)), L(f, {
                name: "arrow-down"
            })])]), C(`<ArSelect @click-select="onClickSelectT" :selectName="$t('datePick')|| (startDateValue / endDateValue )"></ArSelect>`), C(' <van-popup v-model:show="showDataPick" round position="bottom"> '), L(N, {
                show: r.value,
                "onUpdate:show": T[0] || (T[0] = k => r.value = k),
                type: "range",
                onConfirm: u,
                "min-date": d(c),
                "max-date": d(p),
                teleport: "body"
            }, null, 8, ["show", "min-date", "max-date"]), C(" </van-popup> ")], 64)
        }
    }
})
  , Pd = V(Ad, [["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/common/Calendar.vue"]])
  , Dd = s => (wt("data-v-1115ff02"),
s = s(),
Lt(),
s)
  , Od = {
    class: "x-4d-head"
}
  , qd = {
    class: "menu"
}
  , jd = ["onClick"]
  , Hd = {
    class: "main"
}
  , Wd = {
    class: "item"
}
  , Ed = Dd( () => t("div", {
    class: "box"
}, [t("div")], -1))
  , Fd = [Ed]
  , Vd = {
    class: "mask"
}
  , Ud = ["onClick"]
  , Kd = {
    class: "img"
}
  , Xd = F({
    __name: "lotterylist",
    props: {
        modelValue: {
            type: Boolean,
            required: !0,
            default: !1
        },
        timeIndex: {
            type: Number,
            required: !0,
            default: 0
        },
        timeVal: {
            type: String,
            required: !0,
            default: _e().format("YYYY-MM-DD")
        },
        lotteryList: {
            type: Array,
            required: !0
        },
        lotteryTab: {
            type: Array,
            required: !0
        },
        timeWeek: {
            type: Function,
            required: !0,
            default: () => ""
        }
    },
    emits: ["onLotteryTab", "onTime", "update:modelValue"],
    setup(s, {emit: i}) {
        const c = Eo(s, "modelValue", i)
          , p = (m, _) => {
            i("onLotteryTab", m, _)
        }
          , b = (m, _) => {
            i("onTime", m, _)
        }
          , l = () => {
            c.value = !0
        }
          , r = () => {
            c.value = !1
        }
          , g = () => {
            c.value ? r() : l()
        }
          , u = v(null);
        return Fo(u, m => {
            c.value = !1
        }
        ),
        (m, _) => {
            var N;
            const T = H("van-skeleton")
              , f = Ot("lazy");
            return n(),
            a("div", Od, [t("div", {
                class: "time",
                ref_key: "target",
                ref: u
            }, [t("div", {
                class: "box",
                onClick: g
            }, e(m.timeVal.replace(/-/g, "/")) + " " + e(m.timeWeek(m.timeVal)), 1), dt(t("div", qd, [t("h3", {
                onClick: r
            }, e(m.$t("Drawdate")), 1), t("ul", null, [(n(!0),
            a(R, null, B(m.lotteryTab, (k, y) => (n(),
            a("li", {
                class: G([m.timeVal == k.date ? "active" : ""]),
                key: y,
                onClick: $ => b(k, y)
            }, e(k.date.replace(/-/g, "/")) + " " + e(m.timeWeek(k.date)), 11, jd))), 128))])], 512), [[Yt, d(c)]])], 512), t("div", Hd, [L(T, {
                loading: !((N = m.lotteryTab[m.timeIndex]) != null && N.games),
                class: "flex"
            }, {
                template: P( () => [(n(),
                a(R, null, B(10, () => t("div", Wd, Fd)), 64))]),
                default: P( () => {
                    var k;
                    return [dt(t("div", Vd, null, 512), [[Yt, d(c)]]), (n(!0),
                    a(R, null, B((k = m.lotteryTab[m.timeIndex]) == null ? void 0 : k.games, (y, $) => (n(),
                    a("div", {
                        class: "item",
                        key: $,
                        onClick: h => p(y, $)
                    }, [t("div", {
                        class: G(["box", [m.lotteryList.includes(y.type) ? "active" : ""]])
                    }, [dt(t("img", Kd, null, 512), [[f, y.typeImg]])], 2)], 8, Ud))), 128))]
                }
                ),
                _: 1
            }, 8, ["loading"])])])
        }
    }
});
const Qd = V(Xd, [["__scopeId", "data-v-1115ff02"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/views/home/AllLotteryGames/4D/components/lotterylist.vue"]])
  , Zd = {
    class: "betType"
}
  , Yd = {
    class: "title"
}
  , Jd = {
    class: "betType-list"
}
  , tp = {
    class: "item action"
}
  , ep = ["onClick"]
  , ip = F({
    __name: "bettype",
    props: {
        betType: {
            type: Array,
            required: !0
        },
        betTypeList: {
            type: Array,
            required: !0
        }
    },
    emits: ["onBetType"],
    setup(s, {emit: i}) {
        const o = c => {
            i("onBetType", c)
        }
        ;
        return (c, p) => {
            const b = H("van-skeleton");
            return n(),
            a(R, null, [C(" 投注类型 "), t("div", Zd, [t("h4", Yd, e(c.$t("xosoTxt78")), 1), t("ul", Jd, [L(b, {
                loading: !c.betTypeList,
                class: "flex"
            }, {
                template: P( () => [(n(),
                a(R, null, B(7, () => t("li", tp)), 64))]),
                default: P( () => [(n(!0),
                a(R, null, B(c.betTypeList, (l, r) => (n(),
                a("li", {
                    class: G([c.betType.includes(l) ? "item action" : "item"]),
                    onClick: g => o(l),
                    key: r
                }, e(c.$t("d4gameType" + l)), 11, ep))), 128))]),
                _: 1
            }, 8, ["loading"])])])], 2112)
        }
    }
});
const np = V(ip, [["__scopeId", "data-v-40039812"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/views/home/AllLotteryGames/4D/components/bettype.vue"]])
  , ap = {
    class: "howPay"
}
  , op = {
    class: "title"
}
  , sp = {
    class: "howPay-list"
}
  , lp = {
    class: "item"
}
  , cp = {
    key: 0,
    class: "icon"
}
  , rp = F({
    __name: "betpay",
    props: {
        rollNum: {
            type: Number,
            required: !0,
            default: 1
        },
        banBetPay: {
            type: Number,
            required: !0,
            default: 0
        },
        betPayId: {
            type: Number,
            required: !0,
            default: 1
        },
        duplex: {
            type: Boolean,
            required: !0,
            default: !1
        },
        betPayList: {
            type: Array,
            required: !0
        }
    },
    emits: ["onBetpay"],
    setup(s, {emit: i}) {
        const o = s
          , c = l => l.includes(5) ? l.slice(0, -1) : l
          , p = l => {
            let r = !1
              , g = (l === 2 || l === 3) && o.banBetPay === 1 || o.rollNum > 0
              , u = o.duplex ? (l === 2 || l === 3 || l === 4) && o.banBetPay === 1 : l === 2 && (l === 2 || l === 3) && o.banBetPay === 1;
            return (g || u) && (r = !0),
            r
        }
          , b = l => {
            i("onBetpay", l)
        }
        ;
        return (l, r) => {
            const g = H("van-icon")
              , u = H("van-button")
              , m = H("van-skeleton");
            return n(),
            a(R, null, [C(" 玩法 "), t("div", ap, [t("h4", op, e(l.$t("gamePlay")), 1), t("ul", sp, [L(m, {
                loading: !c(l.betPayList),
                class: "flex"
            }, {
                template: P( () => [(n(),
                a(R, null, B(4, () => t("li", lp)), 64))]),
                default: P( () => [(n(!0),
                a(R, null, B(c(l.betPayList), (_, T) => (n(),
                J(u, {
                    plain: "",
                    disabled: p(_),
                    class: G([_ == l.betPayId ? "item action" : "item"]),
                    onClick: f => b(_),
                    key: T
                }, {
                    default: P( () => [q(e(l.$t("d4gamePay" + _)) + " ", 1), _ == l.betPayId ? (n(),
                    a("i", cp, [L(g, {
                        name: "success"
                    })])) : C("v-if", !0)]),
                    _: 2
                }, 1032, ["disabled", "class", "onClick"]))), 128))]),
                _: 1
            }, 8, ["loading"])])])], 2112)
        }
    }
});
const up = V(rp, [["__scopeId", "data-v-42192c16"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/views/home/AllLotteryGames/4D/components/betpay.vue"]])
  , dp = {
    class: "betAmount"
}
  , pp = {
    class: "title"
}
  , gp = {
    class: "betAmount-list"
}
  , mp = ["onClick"]
  , bp = F({
    __name: "betamount",
    props: {
        count: {
            type: Number,
            required: !0,
            default: 10
        },
        list: {
            type: Array,
            required: !0
        }
    },
    emits: ["onAmount"],
    setup(s, {emit: i}) {
        const o = c => {
            i("onAmount", c)
        }
        ;
        return (c, p) => (n(),
        a("div", dp, [t("h4", pp, e(c.$t("betAmounts")), 1), t("ul", gp, [(n(!0),
        a(R, null, B(c.list, (b, l) => (n(),
        a("li", {
            class: G([b == c.count ? "item active" : "item"]),
            onClick: r => o(b),
            key: l
        }, e(b), 11, mp))), 128))])]))
    }
});
const _p = V(bp, [["__scopeId", "data-v-1c2e9816"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/views/home/AllLotteryGames/4D/components/betamount.vue"]])
  , vp = s => (wt("data-v-f88540df"),
s = s(),
Lt(),
s)
  , kp = {
    class: "select"
}
  , hp = {
    class: "tab"
}
  , fp = ["onClick"]
  , yp = vp( () => t("span", null, "ALL", -1))
  , $p = {
    class: "numList"
}
  , Tp = ["onClick"]
  , Cp = F({
    __name: "duplexbet",
    props: {
        tabList: {
            type: Array,
            required: !0
        },
        allActive: {
            type: Array,
            required: !0
        },
        numList: {
            type: Array,
            required: !0
        }
    },
    emits: ["allAddnum", "addNumber"],
    setup(s, {emit: i}) {
        const o = p => {
            i("allAddnum", p)
        }
          , c = (p, b) => {
            i("addNumber", p, b)
        }
        ;
        return (p, b) => (n(),
        a("div", kp, [t("ul", hp, [(n(!0),
        a(R, null, B(p.tabList, (l, r) => (n(),
        a("li", {
            onClick: g => o(l.type),
            class: G(p.allActive.includes(l.type) ? "active" : ""),
            key: r
        }, [q(e(l.name) + " ", 1), yp], 10, fp))), 128))]), t("div", $p, [(n(!0),
        a(R, null, B(p.numList, (l, r) => (n(),
        a("ul", {
            key: r
        }, [(n(),
        a(R, null, B(10, (g, u) => t("li", {
            class: G([l != null && l.list.includes(u) ? "action" : ""]),
            key: g,
            onClick: m => c(r, u)
        }, e(u), 11, Tp)), 64))]))), 128))])]))
    }
});
const wp = V(Cp, [["__scopeId", "data-v-f88540df"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/views/home/AllLotteryGames/4D/components/duplexbet.vue"]])
  , Lp = {
    class: "foot"
}
  , Np = {
    class: "item"
}
  , zp = {
    class: "marks"
}
  , Ip = {
    class: "item"
}
  , xp = {
    class: "marks"
}
  , Sp = F({
    __name: "navfoot",
    props: {
        betQuantity: {
            type: Number,
            default: 0
        },
        totalAmount: {
            type: Number,
            default: 0
        }
    },
    emits: ["onBet"],
    setup(s, {emit: i}) {
        const o = s
          , c = () => {
            o.totalAmount > 0 && i("onBet")
        }
        ;
        return (p, b) => (n(),
        a("div", Lp, [t("div", Np, [t("p", null, e(p.$t("quantity")), 1), t("span", zp, e(s.betQuantity), 1)]), C('				<div class="bar" />'), t("div", Ip, [t("p", null, e(p.$t("betAmounts")), 1), t("span", xp, e(d(ya)(s.totalAmount)), 1)]), t("div", {
            class: G(["item bet", [s.totalAmount > 0 ? "active" : ""]]),
            onClick: c
        }, e(p.$t("betting")), 3)]))
    }
});
const Rp = V(Sp, [["__scopeId", "data-v-fd9536f0"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/views/home/AllLotteryGames/4D/components/navfoot.vue"]])
  , Gp = {
    class: "x-bet"
}
  , Bp = {
    class: "x-bet-sub"
}
  , Mp = {
    class: "x-bet-lottery"
}
  , Ap = {
    class: "x-bet-title"
}
  , Pp = {
    class: "box"
}
  , Dp = {
    class: "img"
}
  , Op = {
    class: "x-bet-type"
}
  , qp = {
    class: "x-bet-title"
}
  , jp = {
    class: "box"
}
  , Hp = {
    class: "x-bet-multiple"
}
  , Wp = {
    class: "tit"
}
  , Ep = {
    class: "box"
}
  , Fp = {
    class: "multiple-list"
}
  , Vp = {
    class: "box"
}
  , Up = ["onClick"]
  , Kp = {
    class: "x-bet-list"
}
  , Xp = {
    class: "item"
}
  , Qp = {
    class: "lab"
}
  , Zp = {
    class: "number"
}
  , Yp = {
    class: "item"
}
  , Jp = {
    class: "lab"
}
  , tg = {
    class: "balance"
}
  , eg = {
    class: "item"
}
  , ig = {
    class: "lab"
}
  , ng = {
    class: "amount"
}
  , ag = {
    key: 0,
    class: "x-bet-wallet"
}
  , og = {
    class: "tip"
}
  , sg = {
    class: "x-bet-agree"
}
  , lg = {
    class: "agree"
}
  , cg = {
    class: "x-bet-foot"
}
  , rg = F({
    __name: "betpopup",
    props: {
        betShow: {
            type: Boolean,
            required: !0,
            default: !1
        },
        betQuantity: {
            type: Number,
            required: !0,
            default: 0
        },
        timeIndex: {
            type: Number,
            required: !0,
            default: 0
        },
        totalAmount: {
            type: Number,
            required: !0,
            default: 0
        },
        balance: {
            type: Number,
            required: !0,
            default: 0
        },
        lotteryList: {
            type: Array,
            required: !0
        },
        betType: {
            type: Array,
            required: !0
        },
        countVal: {
            type: [String, Number],
            required: !0
        },
        multipleList: {
            type: Array,
            required: !0
        },
        checked: {
            type: Boolean,
            required: !0,
            default: !1
        },
        preSaleRule: {
            type: Boolean,
            required: !0,
            default: !1
        },
        lotteryTab: {
            type: Array,
            required: !0
        }
    },
    emits: ["getClear", "onStepper", "changeStep", "onMltiple", "checkboxChange", "onCancel", "update:checked", "update:betShow", "update:countVal", "update:preSaleRule", "onBet"],
    setup(s, {emit: i}) {
        const o = s
          , c = st()
          , p = y => {
            i("getClear", y)
        }
          , b = y => {
            i("onStepper", y)
        }
          , l = y => {
            i("changeStep", y)
        }
          , r = y => {
            i("onMltiple", y)
        }
          , g = y => {
            i("checkboxChange", y)
        }
          , u = () => {
            i("onCancel")
        }
          , m = () => {
            i("onBet")
        }
          , _ = y => {
            const {lotteryTab: $, timeIndex: h} = o;
            let I = $[h].games.find(w => w.type == y);
            return I == null ? void 0 : I.typeImg
        }
          , {checked: T, betShow: f, countVal: N, preSaleRule: k} = ca(o, i);
        return (y, $) => {
            const h = H("van-icon")
              , I = H("van-field")
              , w = H("van-checkbox")
              , x = H("van-popup")
              , z = Ot("lazy");
            return n(),
            J(x, {
                show: d(f),
                "onUpdate:show": $[7] || ($[7] = S => de(f) ? f.value = S : null),
                position: "bottom",
                "close-on-click-overlay": !1,
                style: {
                    borderRadius: "15px 15px 0 0"
                }
            }, {
                default: P( () => [t("div", Gp, [t("div", Bp, [q(e(y.$t("betting")) + " ", 1), t("div", {
                    class: "clear",
                    onClick: $[0] || ($[0] = S => p(1))
                }, [L(h, {
                    class: "icon",
                    name: "delete-o"
                }), q(e(y.$t("Clear")), 1)])]), C("  "), C(` <div class="x-bet-maxbet" v-if="tipShow"><span class="tip"> {{ $t('d4BetTip',[7000]) }}</span></div> `), t("div", Mp, [t("h5", Ap, e(y.$t("ColorSpecies")), 1), t("ul", Pp, [(n(!0),
                a(R, null, B(y.lotteryList, (S, M) => (n(),
                a("li", {
                    class: "item",
                    key: M
                }, [dt(t("img", Dp, null, 512), [[z, _(S)]])]))), 128))])]), t("div", Op, [t("h5", qp, e(y.$t("xosoTxt78")), 1), t("ul", jp, [(n(!0),
                a(R, null, B(y.betType, (S, M) => (n(),
                a("li", {
                    class: "item",
                    key: M
                }, e(y.$t("d4gameType" + S)), 1))), 128))])]), C(" 投注 "), he(y.$slots, "default", {}, void 0, !0), t("div", Hp, [t("div", Wp, e(y.$t("multiple")), 1), t("div", Ep, [t("div", {
                    class: "li minus",
                    onClick: $[1] || ($[1] = S => b(1))
                }, [L(h, {
                    name: "minus"
                })]), L(I, {
                    class: "digit",
                    modelValue: d(N),
                    "onUpdate:modelValue": $[2] || ($[2] = S => de(N) ? N.value = S : null),
                    type: "digit",
                    maxlength: 5,
                    onInput: l
                }, null, 8, ["modelValue"]), t("div", {
                    class: "li plus",
                    onClick: $[3] || ($[3] = S => b(2))
                }, [L(h, {
                    name: "plus"
                })])])]), t("div", Fp, [t("div", Vp, [(n(!0),
                a(R, null, B(y.multipleList, (S, M) => (n(),
                a("div", {
                    key: M,
                    class: G(d(N) == S ? "active item" : "item"),
                    onClick: A => r(S)
                }, " X" + e(S), 11, Up))), 128))])]), t("div", Kp, [t("div", Xp, [t("div", Qp, e(y.$t("quantity")), 1), t("div", Zp, e(y.betQuantity) + e(y.$t("note")), 1)]), t("div", Yp, [t("div", Jp, e(y.$t("walletBalance")), 1), t("div", tg, e(d(zt)(y.balance)), 1)]), t("div", eg, [t("div", ig, e(y.$t("betAmounts")), 1), t("div", ng, e(d(ya)(y.totalAmount)), 1), C("K")])]), y.totalAmount > y.balance ? (n(),
                a("div", ag, [t("div", og, [L(h, {
                    name: "warning-o",
                    color: "var(--norm_red-color)",
                    size: "17"
                }), q(" " + e(y.$t("insufficientWallet")), 1)]), t("div", {
                    class: "txt",
                    onClick: $[4] || ($[4] = S => d(c).push({
                        name: "Recharge"
                    }))
                }, e(y.$t("torecharge")) + " >>", 1)])) : C("v-if", !0), t("div", sg, [L(w, {
                    modelValue: d(T),
                    "onUpdate:modelValue": $[5] || ($[5] = S => de(T) ? T.value = S : null),
                    "checked-color": "var(--main-color)",
                    onChange: g
                }, {
                    default: P( () => [t("div", lg, e(y.$t("agree")), 1)]),
                    _: 1
                }, 8, ["modelValue"]), t("span", {
                    class: "txt",
                    onClick: $[6] || ($[6] = S => k.value = !0)
                }, e(y.$t("presaleRules")), 1)])]), t("div", cg, [t("div", {
                    class: "cancel",
                    onClick: u
                }, e(y.$t("cancel")), 1), t("div", {
                    class: "bet",
                    onClick: m
                }, e(y.$t("betting")), 1)])]),
                _: 3
            }, 8, ["show"])
        }
    }
});
const ug = V(rg, [["__scopeId", "data-v-3557dd80"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/views/home/AllLotteryGames/4D/components/betpopup.vue"]])
  , dg = {
    class: "x-bet"
}
  , pg = {
    key: 0,
    class: "x-bet-box"
}
  , gg = {
    class: "item"
}
  , mg = {
    class: "pay"
}
  , bg = {
    class: "txt"
}
  , _g = {
    class: "item"
}
  , vg = {
    class: "num"
}
  , kg = {
    class: "txt"
}
  , hg = {
    key: 1,
    class: "x-bet-pay"
}
  , fg = {
    class: "x-bet-title"
}
  , yg = {
    class: "name"
}
  , $g = {
    key: 2,
    class: "x-bet-dupleList"
}
  , Tg = {
    class: "digits"
}
  , Cg = {
    class: "sub"
}
  , wg = {
    class: "list"
}
  , Lg = {
    class: "item"
}
  , Ng = F({
    __name: "betcontent",
    props: {
        tabId: {
            type: Number,
            required: !0,
            default: 0
        },
        betPay: {
            type: Number,
            required: !0,
            default: 0
        },
        num: {
            type: String,
            required: !0
        },
        dupleList: {
            type: Array,
            required: !0
        },
        tabList: {
            type: Array,
            required: !0
        }
    },
    setup(s) {
        return (i, o) => (n(),
        a("div", dg, [C(" 输入投注 "), i.tabId === 1 ? (n(),
        a("div", pg, [t("div", gg, [t("span", mg, e(i.$t("d4gamePay" + i.betPay)), 1), t("p", bg, e(i.$t("gamePlay")), 1)]), t("div", _g, [t("span", vg, e(i.num), 1), t("p", kg, e(i.$t("bettingnumber")), 1)])])) : C("v-if", !0), C(" 选择投注 "), i.tabId === 2 ? (n(),
        a("div", hg, [t("h5", fg, e(i.$t("gamePlay")), 1), t("div", yg, e(i.$t("d4gamePay" + i.betPay)), 1)])) : C("v-if", !0), i.tabId === 2 ? (n(),
        a("div", $g, [(n(!0),
        a(R, null, B(i.dupleList, (c, p) => (n(),
        a("div", {
            class: "box",
            key: p
        }, [t("div", Tg, [t("div", Cg, e(i.tabList[p].name), 1), t("div", wg, [(n(!0),
        a(R, null, B(c.list, (b, l) => (n(),
        a("div", {
            class: "num",
            key: l
        }, [t("div", Lg, e(b), 1)]))), 128))])])]))), 128))])) : C("v-if", !0)]))
    }
});
const zg = V(Ng, [["__scopeId", "data-v-d0caa9aa"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/views/home/AllLotteryGames/4D/components/betcontent.vue"]])
  , Jn = v(!1)
  , ln = v(!1)
  , ta = v(0)
  , Ii = v()
  , ea = v();
function mi() {
    const s = qt({
        timeVal: _e().format("YYYY-MM-DD"),
        timeIndex: 0,
        lotteryList: [],
        lotteryTab: [],
        tabId: 1,
        rollNum: 0,
        betQuantity: 0,
        betAmount: 0,
        totalAmount: 0,
        betType: [],
        betTypeList: [],
        betPay: 1,
        betPayList: [],
        dupleList: [{
            list: []
        }, {
            list: []
        }, {
            list: []
        }, {
            list: []
        }],
        allActive: [],
        banbetpay: 0,
        multipleList: [1, 5, 10, 20, 50, 100],
        betAmountList: [10, 50, 100, 500, 1e3, 5e3],
        duplex: !1,
        balance: 0,
        stopTime: null
    })
      , {t: i} = bt()
      , {setLoading: o} = Bi()
      , c = v("")
      , p = v(1)
      , b = v(!0)
      , l = v(!1)
      , r = v(!1)
      , g = v([{}])
      , u = v()
      , m = v()
      , _ = [{
        name: i("xosoTxt90"),
        type: 0
    }, {
        name: i("xosoTxt89"),
        type: 1
    }, {
        name: i("xosoTxt88"),
        type: 2
    }, {
        name: i("xosoTxt87"),
        type: 3
    }]
      , T = Q( () => s.timeVal)
      , f = Q( () => s.timeIndex)
      , N = Q( () => s.lotteryList)
      , k = Q( () => s.lotteryTab)
      , y = Q( () => s.tabId)
      , $ = Q( () => s.rollNum)
      , h = Q( () => s.betType)
      , I = Q( () => s.betTypeList)
      , w = Q( () => s.betPay)
      , x = Q( () => s.betPayList)
      , z = Q( () => s.betAmount)
      , S = Q( () => s.totalAmount)
      , M = Q( () => s.betQuantity)
      , A = Q( () => s.banbetpay)
      , D = Q( () => s.dupleList)
      , W = Q( () => s.allActive)
      , X = Q( () => s.multipleList)
      , rt = Q( () => s.betAmountList)
      , ht = Q( () => s.duplex)
      , lt = Q( () => s.balance)
      , at = U => {
        const et = [i("Sunday"), i("Monday"), i("Tuesday"), i("Wednesday"), i("Thursday"), i("Friday"), i("Saturday")]
          , pt = new Date(U);
        return et[pt.getDay()]
    }
      , Y = (U, et) => {
        s.timeIndex = et,
        s.timeVal = U.date,
        jt(1),
        Jn.value = !1
    }
      , _t = (U, et) => {
        if (s.lotteryList.includes(U.type)) {
            let pt = s.lotteryList.indexOf(U.type);
            s.lotteryList.splice(pt, 1)
        } else
            s.lotteryList.push(U.type);
        tt(s.betType.length, s.betAmount, s.betPay)
    }
      , Gt = U => {
        s.tabId = U,
        jt(0)
    }
      , jt = U => {
        c.value = "",
        s.betPay = 1,
        s.rollNum = 0,
        s.betType.length = 0,
        s.betAmount = s.betAmountList[0],
        s.dupleList.forEach(et => et.list = []),
        s.allActive.length = 0,
        p.value = 1,
        gt(),
        r.value = !1,
        U == 1 && (s.lotteryList.length = 0)
    }
      , gt = () => {
        s.totalAmount = 0,
        s.betQuantity = 0,
        s.banbetpay = 0
    }
      , Dt = () => {
        if (s.rollNum >= 2 || c.value.length >= 4)
            return Pt(i("EnterTip"));
        s.betPay = 5,
        c.value += "R",
        s.rollNum = Nt(c.value.split("")),
        tt(s.betType.length, s.betAmount, s.betPay)
    }
      , Vt = U => {
        c.value = U.target.value,
        c.value == "" && (s.betPay = 1),
        c.value.length !== 4 ? gt() : Ct(U.target.value) ? (tt(s.betType.length, s.betAmount, s.betPay),
        s.banbetpay = ft(c.value),
        s.banbetpay === 1 && (s.betPay = 1)) : (c.value = "",
        s.betPay = 1,
        Pt(i("FormatTip1"))),
        s.rollNum = Nt(c.value.split(""))
    }
      , yt = U => {
        if (U.target.value == "" || U.target.value.length !== 4)
            return;
        Ct(U.target.value) || (c.value = "",
        s.betPay = 1,
        Pt(i("FormatTip1")))
    }
      , Ct = U => /^[0-9]{4}|\R[0-9]{3}|[0-9]{1}\R[0-9]{2}|[0-9]{2}\R[0-9]{1}|\R[0-9]{2}\R|[0-9]{2}\R{2}|\R{2}[0-9]{2}|[0-9]{3}\R|[0-9]\R{2}[0-9]|[0-9]\R[0-9]\R|\R[0-9]\R[0-9]$/.test(U)
      , Nt = U => {
        let et = U.indexOf("R")
          , pt = 0;
        for (; et !== -1; )
            pt++,
            et = U.indexOf("R", et + 1);
        return pt
    }
      , $t = U => {
        const {betType: et, betAmount: pt, betPay: It} = s;
        if (et.includes(U)) {
            let Wt = et.indexOf(U);
            et.splice(Wt, 1)
        } else
            et.push(U);
        tt(et.length, pt, It)
    }
      , ot = U => {
        s.betPay = U,
        tt(s.betType.length, s.betAmount, U)
    }
      , Z = U => {
        s.betAmount = U,
        tt(s.betType.length, U, s.betPay)
    }
      , tt = (U, et, pt) => {
        let {tabId: It, dupleList: Wt, lotteryList: At} = s;
        if (It === 1) {
            if (c.value.length !== 4)
                return !1;
            O(U, et, c.value, pt)
        } else if (Ie(Wt))
            s.betQuantity = vt(Wt) * At.length * s.betType.length,
            s.totalAmount = s.betQuantity * et * At.length * p.value;
        else {
            const Ut = Wt.map(Ht => Ht.list[0]).join("");
            if (Ut.length !== 4)
                return;
            s.banbetpay = ft(Ut),
            O(U, et, Ut, pt)
        }
    }
      , O = (U, et, pt, It) => {
        let {rollNum: Wt, lotteryList: At} = s
          , Ut = U * et * At.length * p.value
          , Ht = U * At.length
          , ee = 0
          , re = 0;
        if (It === 1 || It === 2)
            ee = Ut,
            re = Ht;
        else if (It === 3) {
            const je = ft(pt);
            ee = Ut * je,
            re = Ht * je
        } else if (It === 4) {
            const je = it(pt);
            ee = Ut * (je ? 1 : 2),
            re = Ht * (je ? 1 : 2)
        } else
            It === 5 && (ee = Ut * (Wt > 0 ? Wt == 1 ? 10 : 10 * 10 : 0),
            re = Ht * (Wt > 0 ? Wt == 1 ? 10 : 10 * 10 : 0));
        s.totalAmount = ee,
        s.betQuantity = re
    }
      , it = U => U === U.split("").reverse().join("");
    function ft(U) {
        function et(Ht) {
            return Ht <= 1 ? 1 : Ht * et(Ht - 1)
        }
        let pt = U.split("").map(Number)
          , It = [...new Set(pt)]
          , Wt = et(pt.length)
          , At = 1;
        for (const Ht of It) {
            const ee = pt.filter(re => re === Ht).length;
            At *= et(ee)
        }
        return Wt / At
    }
    const Bt = U => {
        const {dupleList: et, allActive: pt, betType: It, betAmount: Wt} = s;
        if (et[U].list = [],
        pt.includes(U)) {
            let At = pt.indexOf(U);
            pt.splice(At, 1)
        } else {
            pt.push(U);
            for (let At = 0; At < 10; At++)
                et[U].list.push(At)
        }
        oe(),
        tt(It.length, Wt)
    }
      , ke = (U, et) => {
        const {dupleList: pt, allActive: It, betType: Wt, betAmount: At, betPay: Ut} = s
          , Ht = pt[U].list;
        if (Ht.includes(et)) {
            let ee = Ht.indexOf(et);
            Ht.splice(ee, 1)
        } else
            Ht.push(et);
        if (Ht.length === 10)
            It.push(U);
        else if (It.includes(U)) {
            let ee = It.indexOf(U);
            It.splice(ee, 1)
        }
        if (oe(),
        vt(pt) > 0) {
            if (tt(Wt.length, At, Ut),
            vt(pt) === 1) {
                const ee = pt.map(re => re.list[0]).join("");
                s.banbetpay = ft(ee)
            }
            s.banbetpay === 1 && (s.betPay = 1)
        } else
            Ie(pt) ? s.banbetpay = Ie(pt) ? 1 : 0 : gt()
    }
      , oe = () => {
        const {dupleList: U} = s;
        s.duplex = Ie(U),
        s.banbetpay = Ie(U) ? 1 : 0,
        Ie(U) && (s.betPay = 1)
    }
    ;
    function Ie(U) {
        for (let et = 0; et < U.length; et++) {
            const pt = U[et].list;
            if (Array.isArray(pt) && pt.length > 1)
                return !0
        }
        return !1
    }
    function vt(U) {
        let et = 1;
        return U.forEach( (pt, It) => {
            et *= pt.list.length
        }
        ),
        et
    }
    const xe = () => {
        r.value = !0
    }
      , Me = U => {
        const {betType: et, betAmount: pt, betPay: It} = s;
        switch (U) {
        case 1:
            p.value > 1 && p.value--;
            break;
        case 2:
            p.value++;
            break
        }
        tt(et.length, pt, It)
    }
      , Se = U => {
        const {betType: et, betAmount: pt, betPay: It} = s;
        p.value = U.target.value,
        tt(et.length, pt, It)
    }
      , Fe = U => {
        const {betType: et, betAmount: pt, betPay: It} = s;
        p.value = U,
        tt(et.length, pt, It)
    }
      , xt = U => {
        b.value = U
    }
      , Te = () => {
        const {lotteryList: U, lotteryTab: et, timeIndex: pt, tabId: It, betPay: Wt, betType: At, betQuantity: Ut, betAmount: Ht, dupleList: ee, totalAmount: re, balance: je} = s;
        if (re > je)
            return Pt(i("wfDesc3"));
        if (Ut / U.length > 7e3)
            return Pt(i("d4BetTip", [7e3]));
        if (!b.value)
            return Pt(i("agreePresaleRules"));
        let pe = {};
        pe.type = U,
        pe.gameType = Wt;
        let hi = "";
        It === 1 ? hi = c.value : hi = ee.map(ni => ni.list.sort( (Pe, He) => Pe - He).join(",")).join("|"),
        pe.betContent = hi,
        pe.betType = At,
        pe.betMethod = It,
        pe.betNumber = Ut,
        pe.multiple = Number(p.value),
        pe.amount = Ht,
        pe.issueNumber = U.map(ni => {
            const Pe = et[pt].games.find(He => He.type === ni);
            return Pe == null ? void 0 : Pe.issueNumber
        }
        ),
        r.value = !1,
        wi(pe),
        ti()
    }
      , ti = () => {
        setTimeout( () => {
            ln.value = !1
        }
        , 1500)
    }
      , Ce = async () => {
        const U = await nt(vn());
        U != null && U.data && (s.balance = (U == null ? void 0 : U.data.amount) || 0)
    }
      , Xi = async () => {
        const U = await nt(us());
        U != null && U.data && (s.multipleList = (U == null ? void 0 : U.data.betMultiplier) || [],
        s.betAmountList = (U == null ? void 0 : U.data.betAmount) || [],
        s.betTypeList = (U == null ? void 0 : U.data.betType) || [],
        s.betPayList = (U == null ? void 0 : U.data.gameType) || [],
        s.betAmount = (U == null ? void 0 : U.data.betAmount[0]) || 0)
    }
      , te = async () => {
        o(!0);
        const U = await nt(ds());
        U != null && U.data && (s.timeVal = U.data[s.timeIndex].date,
        s.lotteryTab = (U == null ? void 0 : U.data) || []),
        o(!1)
    }
      , wi = async U => {
        const et = await nt(ps(U));
        (et == null ? void 0 : et.code) === 0 ? (ln.value = !0,
        Ce(),
        ta.value === 1 && Ae({
            pageSize: 10,
            pageNo: 1,
            type: 0,
            date: _e(new Date).format("YYYY-MM-DD") + " 00:00:00"
        }),
        ti()) : te(),
        jt(1)
    }
      , Xt = async () => {
        o(!0),
        g.value.length = 0;
        const U = await nt(gs());
        U != null && U.data && (U == null || U.data.forEach(et => {
            let pt = []
              , It = []
              , Wt = [];
            et.items.forEach(At => {
                At.playId.split("_").length == 1 ? Wt.push({
                    ...At,
                    code: At.playId
                }) : (At.playId.split("_")[0] == "1" && pt.push({
                    ...At,
                    code: At.playId.split("_")[1]
                }),
                At.playId.split("_")[0] == "2" && It.push({
                    ...At,
                    code: At.playId.split("_")[1]
                }))
            }
            ),
            g.value.push({
                playTypeId: et.playTypeId,
                playTypeTitle: et.playTypeTitle,
                lists: [{
                    type: 1,
                    list: pt
                }, {
                    type: 2,
                    list: It
                }, {
                    type: 3,
                    list: Wt
                }]
            })
        }
        )),
        o(!1)
    }
      , ki = async () => {
        if (Ii.value)
            return;
        o(!0);
        const U = await nt(ms());
        U != null && U.data && (Ii.value = U.data.map(et => (et.typeName = i(`d4LType${et.typeId}`),
        et)),
        Ii.value.unshift({
            typeId: 0,
            typeName: i("all")
        })),
        o(!1)
    }
      , Ae = async U => {
        o(!0);
        const et = await nt(bs(U));
        et != null && et.data && (ea.value = (et == null ? void 0 : et.data) || {}),
        o(!1)
    }
      , ei = async () => {
        o(!0);
        const U = await nt(_s());
        U != null && U.data && (u.value = (U == null ? void 0 : U.data) || []),
        o(!1)
    }
      , qe = async U => {
        o(!0);
        const et = await nt(vs(U));
        et && (m.value = (et == null ? void 0 : et.data) || {}),
        o(!1)
    }
      , ii = async U => {
        const et = await nt(ks(U));
        return new Promise(async (pt, It) => {
            et ? pt(et) : It(et)
        }
        )
    }
    ;
    return Ee( () => {
        clearInterval(s.stopTime)
    }
    ),
    {
        tabList: _,
        getTimeWeek: at,
        onTime: Y,
        lotterTab: _t,
        onTab: Gt,
        getClear: jt,
        onRoll: Dt,
        getInput: Vt,
        getBlur: yt,
        onBetType: $t,
        onBetpay: ot,
        onAmount: Z,
        onClickBet: xe,
        addNumber: ke,
        allAddnum: Bt,
        onStepper: Me,
        changeStep: Se,
        onMltiple: Fe,
        checkboxChange: xt,
        onBet: Te,
        getWinsUserAmount: Ce,
        getGameConfig: Xi,
        getGameIssue: te,
        getOddsList: Xt,
        getTypeList: ki,
        getMy4DHistory: Ae,
        get4DResult: ei,
        gameResultByType: qe,
        gameCancelOrder: ii,
        gameListIndex: ta,
        timeVal: T,
        lotteryTab: k,
        timeIndex: f,
        lotteryList: N,
        timeShow: Jn,
        betShow: r,
        tabId: y,
        rollNum: $,
        banbetpay: A,
        num: c,
        betType: h,
        betTypeList: I,
        betPay: w,
        betPayList: x,
        count: z,
        totalAmount: S,
        betQuantity: M,
        allActive: W,
        dupleList: D,
        countVal: p,
        checked: b,
        preSaleRule: l,
        multipleList: X,
        betAmountList: rt,
        duplex: ht,
        balance: lt,
        promptShow: ln,
        oddsList: g,
        typeList: Ii,
        myHistory: ea,
        newGameResult: u,
        gameResultByTypeO: m
    }
}
const Ig = {
    key: 0,
    class: "resultBox"
}
  , xg = {
    class: "r123"
}
  , Sg = {
    class: "r"
}
  , Rg = {
    class: "num"
}
  , Gg = {
    class: "r"
}
  , Bg = {
    class: "num"
}
  , Mg = {
    class: "r"
}
  , Ag = {
    class: "num"
}
  , Pg = {
    class: "title"
}
  , Dg = {
    class: "rOther"
}
  , Og = {
    class: "title"
}
  , qg = {
    class: "rOther"
}
  , jg = F({
    __name: "showResult",
    props: {
        data: {
            type: null,
            required: !1
        }
    },
    setup(s) {
        return (i, o) => {
            var c, p, b, l, r;
            return i.data ? (n(),
            a("div", Ig, [t("div", xg, [t("div", Sg, [t("div", Rg, [(n(!0),
            a(R, null, B((c = i.data) == null ? void 0 : c.firstPrize.split(""), (g, u) => (n(),
            a("span", {
                key: u
            }, e(g), 1))), 128))]), t("p", null, e(i.$t("d4gameType3")), 1)]), t("div", Gg, [t("div", Bg, [(n(!0),
            a(R, null, B((p = i.data) == null ? void 0 : p.secondPrize.split(""), (g, u) => (n(),
            a("span", {
                key: u
            }, e(g), 1))), 128))]), t("p", null, e(i.$t("d4gameType4")), 1)]), t("div", Mg, [t("div", Ag, [(n(!0),
            a(R, null, B((b = i.data) == null ? void 0 : b.thirdPrize.split(""), (g, u) => (n(),
            a("span", {
                key: u
            }, e(g), 1))), 128))]), t("p", null, e(i.$t("d4gameType5")), 1)])]), t("div", Pg, e(i.$t("d4gameType6")), 1), t("div", Dg, [(n(!0),
            a(R, null, B((l = i.data) == null ? void 0 : l.specialPrize.split(","), (g, u) => (n(),
            a("span", {
                key: u
            }, e(g), 1))), 128))]), t("div", Og, e(i.$t("d4gameType7")), 1), t("div", qg, [(n(!0),
            a(R, null, B((r = i.data) == null ? void 0 : r.consolationPrize.split(","), (g, u) => (n(),
            a("span", {
                key: u
            }, e(g), 1))), 128))])])) : C("v-if", !0)
        }
    }
});
const $n = V(jg, [["__scopeId", "data-v-fd6be9e5"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/Home/AllLotteryGames/4D/showResult.vue"]])
  , Oe = s => (wt("data-v-aec2245d"),
s = s(),
Lt(),
s)
  , Hg = {
    key: 0,
    class: "gameBox"
}
  , Wg = {
    class: "items"
}
  , Eg = ["onClick"]
  , Fg = {
    class: "left"
}
  , Vg = {
    class: "time"
}
  , Ug = {
    class: "right"
}
  , Kg = {
    key: 0,
    class: "info"
}
  , Xg = {
    class: "order"
}
  , Qg = ["onClick"]
  , Zg = {
    class: "copy"
}
  , Yg = Oe( () => t("div", {
    class: "line"
}, null, -1))
  , Jg = ["onClick"]
  , tm = {
    class: "copy"
}
  , em = Oe( () => t("div", {
    class: "line"
}, null, -1))
  , im = {
    class: "li"
}
  , nm = {
    class: "otherTip"
}
  , am = Oe( () => t("div", {
    class: "line"
}, null, -1))
  , om = {
    class: "li"
}
  , sm = {
    class: "otherTip"
}
  , lm = Oe( () => t("div", {
    class: "line"
}, null, -1))
  , cm = {
    class: "li"
}
  , rm = {
    class: "otherTip"
}
  , um = Oe( () => t("div", {
    class: "line"
}, null, -1))
  , dm = {
    class: "li"
}
  , pm = {
    class: "otherTip"
}
  , gm = Oe( () => t("div", {
    class: "line"
}, null, -1))
  , mm = {
    class: "li"
}
  , bm = {
    class: "otherTip"
}
  , _m = Oe( () => t("div", {
    class: "line"
}, null, -1))
  , vm = {
    class: "li"
}
  , km = {
    class: "type"
}
  , hm = Oe( () => t("div", {
    class: "line1"
}, [t("p")], -1))
  , fm = {
    class: "order"
}
  , ym = {
    class: "li"
}
  , $m = {
    class: "numTit"
}
  , Tm = {
    class: "num type"
}
  , Cm = {
    class: "li"
}
  , wm = {
    class: "numTit"
}
  , Lm = {
    class: "num select"
}
  , Nm = {
    class: "n"
}
  , zm = {
    class: "li"
}
  , Im = Oe( () => t("div", {
    class: "line"
}, null, -1))
  , xm = {
    class: "li"
}
  , Sm = {
    key: 1,
    class: "otherTip"
}
  , Rm = Oe( () => t("div", {
    class: "line"
}, null, -1))
  , Gm = {
    class: "li"
}
  , Bm = {
    class: "otherTip"
}
  , Mm = {
    class: "reTitle"
}
  , Am = ["onClick"]
  , Pm = {
    class: "foot"
}
  , Dm = {
    class: "page"
}
  , Om = F({
    __name: "showGame",
    props: {
        pageQuery: {
            type: Object,
            required: !0
        }
    },
    emits: ["update:pageQuery"],
    setup(s, {emit: i}) {
        const o = s
          , {pageQuery: c} = ca(o, i)
          , {gameCancelOrder: p, myHistory: b, tabList: l, getMy4DHistory: r} = mi()
          , {t: g} = bt()
          , u = v(!1)
          , m = v("")
          , _ = v(-1);
        function T(h) {
            switch (h) {
            case 1:
                return g("bettingResultState1");
            case 2:
                return g("bettingResultState3");
            case 3:
                return g("hasWon");
            case 4:
                return g("xosoTxt74");
            case 5:
                return g("xosoTxt75");
            case 6:
                return g("xosoTxt76");
            default:
                return h
            }
        }
        const f = () => {
            c.value.pageNo--,
            _.value = -1,
            r(c.value)
        }
          , N = () => {
            c.value.pageNo++,
            _.value = -1,
            r(c.value)
        }
          , k = h => {
            _.value === h ? _.value = -1 : _.value = h
        }
        ;
        function y(h) {
            u.value = !0,
            m.value = h
        }
        function $() {
            u.value = !1,
            p({
                orderNumber: m.value
            }).then(h => {
                h && (_n(g("xosoTxt96")),
                r(c.value))
            }
            ).catch(h => {}
            )
        }
        return (h, I) => {
            var z, S, M;
            const w = H("svg-icon")
              , x = H("van-icon");
            return n(),
            a(R, null, [((z = d(b)) == null ? void 0 : z.list.length) > 0 ? (n(),
            a("div", Hg, [t("div", Wg, [(n(!0),
            a(R, null, B(d(b).list, (A, D) => (n(),
            a("div", {
                class: G(["itemBox", {
                    active: _.value === D
                }])
            }, [t("div", {
                class: "item",
                onClick: W => k(D)
            }, [t("div", Fg, [t("div", {
                class: G(["name", {
                    bold: _.value === D
                }])
            }, e(h.$t(`d4LType${A.type}`)), 3), t("div", Vg, e(A.createTime), 1)]), t("div", Ug, [t("div", {
                class: G(["state", `state${A.state}`])
            }, e(T(A.state)), 3), [2, 3].includes(A.state) ? (n(),
            a("div", {
                key: 0,
                class: G(["amount", A.state == 3 ? "green" : "red"])
            }, e(A.profitAmount), 3)) : C("v-if", !0)])], 8, Eg), _.value === D ? (n(),
            a("div", Kg, [t("div", Xg, [t("div", {
                class: "li",
                onClick: W => d(Ve)(A.orderNumber)
            }, [t("span", null, [L(w, {
                name: "Circle1",
                class: "svg1"
            }), q(" " + e(h.$t("orderNo")), 1)]), t("h6", Zg, [q(e(A.orderNumber) + " ", 1), t("i", null, [L(w, {
                name: "copy",
                class: "svg2"
            })])])], 8, Qg), Yg, t("div", {
                class: "li",
                onClick: W => d(Ve)(A.issueNumber)
            }, [t("span", null, [L(w, {
                name: "Circle2",
                class: "svg"
            }), q(" " + e(h.$t("betNumber")), 1)]), t("h6", tm, [q(e(A.issueNumber) + " ", 1), L(w, {
                name: "copy",
                class: "svg2"
            })])], 8, Jg), em, t("div", im, [t("span", null, [L(w, {
                name: "Circle2",
                class: "svg"
            }), q(" " + e(h.$t("ColorSpecies")), 1)]), t("h6", nm, e(h.$t(`d4LType${A.type}`)), 1)]), am, t("div", om, [t("span", null, [L(w, {
                name: "Circle2",
                class: "svg"
            }), q(" " + e(h.$t("gamePlay")), 1)]), t("h6", sm, e(h.$t(`d4gamePay${A.gameType}`)), 1)]), lm, t("div", cm, [t("span", null, [L(w, {
                name: "Circle2",
                class: "svg"
            }), q(" " + e(h.$t("betAmounts")), 1)]), t("h6", rm, e(d(zt)(A.amount)), 1)]), um, t("div", dm, [t("span", null, [L(w, {
                name: "Circle2",
                class: "svg"
            }), q(" " + e(h.$t("xosoTxt79")), 1)]), t("h6", pm, e(A.betNumber) + " " + e(h.$t("note")), 1)]), gm, t("div", mm, [t("span", null, [L(w, {
                name: "Circle2",
                class: "svg"
            }), q(e(h.$t("multiple")), 1)]), t("h6", bm, e(A.multiple), 1)]), _m, t("div", vm, [t("span", null, [L(w, {
                name: "Circle2",
                class: "svg"
            }), q(e(h.$t("xosoTxt78")), 1)])]), t("div", km, [(n(!0),
            a(R, null, B(A.betType.split(","), W => (n(),
            a("span", null, e(h.$t(`d4gameType${W}`)), 1))), 256))]), hm]), t("div", fm, [A.betMethod == 1 ? (n(),
            a(R, {
                key: 0
            }, [t("div", ym, [t("span", $m, [L(w, {
                name: "Circle1",
                class: "svg1"
            }), q(e(h.$t("bettingnumber")) + " (" + e(h.$t("EnterBet")) + ") ", 1)])]), t("div", Tm, [t("span", null, e(A.betContent), 1)])], 64)) : C("v-if", !0), A.betMethod == 2 ? (n(),
            a(R, {
                key: 1
            }, [t("div", Cm, [t("span", wm, [L(w, {
                name: "Circle1",
                class: "svg1"
            }), q(e(h.$t("bettingnumber")) + " (" + e(h.$t("SelectBet")) + ")", 1)])]), t("div", Lm, [(n(!0),
            a(R, null, B(A.betContent.split("|"), (W, X) => (n(),
            a("div", {
                key: X
            }, [t("h6", null, e(d(l)[X].name), 1), t("div", Nm, [(n(!0),
            a(R, null, B(W.split(","), (rt, ht) => (n(),
            a("span", {
                key: ht
            }, e(rt), 1))), 128))])]))), 128))])], 64)) : C("v-if", !0), t("div", zm, [t("span", null, [L(w, {
                name: "Circle2",
                class: "svg"
            }), q(e(h.$t("statusMay")), 1)]), t("h6", {
                class: G(["stateInfo", `state${A.state}`])
            }, e(T(A.state)), 3)]), Im, t("div", xm, [t("span", null, [L(w, {
                name: "Circle2",
                class: "svg"
            }), q(e(h.$t("winOrLose")), 1)]), [2, 3].includes(A.state) ? (n(),
            a("h6", {
                key: 0,
                class: G(["amountInfo", A.state == 3 ? "green" : "red"])
            }, e(A.profitAmount), 3)) : (n(),
            a("h6", Sm, "--"))]), Rm, t("div", Gm, [t("span", null, [L(w, {
                name: "Circle2",
                class: "svg"
            }), q(e(h.$t("createTime")), 1)]), t("h6", Bm, e(A.createTime), 1)])]), [2, 3].includes(A.state) ? (n(),
            a(R, {
                key: 0
            }, [t("div", Mm, e(h.$t("betResult")), 1), L($n, {
                data: A
            }, null, 8, ["data"])], 64)) : C("v-if", !0), A.state == 1 ? (n(),
            a("div", {
                key: 1,
                class: "btn",
                onClick: W => y(A.orderNumber)
            }, e(h.$t("xosoTxt82")), 9, Am)) : C("v-if", !0)])) : C("v-if", !0)], 2))), 256))]), t("div", Pm, [t("div", {
                class: G(["previous", {
                    disabled: d(b).pageNo <= 1
                }]),
                onClick: f
            }, [L(x, {
                name: "arrow-left",
                size: "20"
            })], 2), t("div", Dm, e(d(b).pageNo) + "/" + e((S = d(b)) == null ? void 0 : S.totalPage), 1), t("div", {
                class: G(["next", {
                    disabled: d(b).pageNo >= ((M = d(b)) == null ? void 0 : M.totalPage)
                }]),
                onClick: N
            }, [L(x, {
                name: "arrow",
                size: "20"
            })], 2)])])) : (n(),
            J(ge, {
                key: 1
            })), L(Ge, {
                show: u.value,
                "onUpdate:show": I[0] || (I[0] = A => u.value = A),
                title: h.$t("xosoTxt99"),
                onConfirm: I[1] || (I[1] = A => $())
            }, null, 8, ["show", "title"])], 64)
        }
    }
});
const Fa = V(Om, [["__scopeId", "data-v-aec2245d"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/Home/AllLotteryGames/4D/showGame.vue"]])
  , qm = {
    class: "gamelist"
}
  , jm = {
    class: "tab"
}
  , Hm = {
    class: "con"
}
  , Wm = {
    class: "head"
}
  , Em = ["src"]
  , Fm = F({
    __name: "gameList",
    setup(s) {
        const i = st()
          , {gameListIndex: o, newGameResult: c, get4DResult: p, getMy4DHistory: b} = mi();
        function l(m) {
            o.value = m,
            u()
        }
        function r() {
            o.value == 0 ? i.push({
                name: "AllLotteryGames-4DLotteryResults"
            }) : o.value == 1 && i.push({
                name: "AllLotteryGames-4DmyGame"
            })
        }
        const g = qt({
            type: 0,
            date: _e(new Date).format("YYYY-MM-DD 00:00:00"),
            pageSize: 10,
            pageNo: 1
        });
        function u() {
            o.value == 0 ? p() : b(g)
        }
        return Tt( () => {
            u()
        }
        ),
        (m, _) => {
            var f;
            const T = H("svg-icon");
            return n(),
            a("div", qm, [t("div", jm, [t("div", {
                class: G({
                    active: d(o) == 0
                }),
                onClick: _[0] || (_[0] = N => l(0))
            }, e(m.$t("d4Tip1")), 3), t("div", {
                class: G({
                    active: d(o) == 1
                }),
                onClick: _[1] || (_[1] = N => l(1))
            }, e(m.$t("myGame")), 3)]), t("div", Hm, [t("div", {
                class: "more",
                onClick: r
            }, [q(e(m.$t("more")), 1), L(T, {
                name: "more"
            })]), d(o) == 0 ? (n(),
            a(R, {
                key: 0
            }, [(n(!0),
            a(R, null, B(d(c), N => (n(),
            a("div", {
                class: "items",
                key: N.issueNumber
            }, [t("div", Wm, [t("img", {
                src: N.typeImg,
                alt: ""
            }, null, 8, Em), t("h1", null, e(m.$t(`d4LType${N.type}`)), 1), t("p", null, e(N.openDate) + " " + e(m.$t(`${d(_e)(N.openDate).format("dddd")}`)), 1)]), L($n, {
                data: N
            }, null, 8, ["data"])]))), 128)), ((f = d(c)) == null ? void 0 : f.length) == 0 ? (n(),
            J(ge, {
                key: 0
            })) : C("v-if", !0)], 64)) : C("v-if", !0), d(o) == 1 ? (n(),
            J(Fa, {
                key: 1,
                pageQuery: g,
                "onUpdate:pageQuery": _[2] || (_[2] = N => g = N)
            }, null, 8, ["pageQuery"])) : C("v-if", !0)])])
        }
    }
});
const Vm = V(Fm, [["__scopeId", "data-v-e3178c7d"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/views/home/AllLotteryGames/4D/components/gameList.vue"]])
  , Um = {
    class: "x-4d"
}
  , Km = {
    class: "x-4d-more"
}
  , Xm = {
    class: "x-4d-body"
}
  , Qm = {
    class: "x-4d-tab"
}
  , Zm = {
    class: "x-4d-content"
}
  , Ym = {
    key: 0,
    class: "enter"
}
  , Jm = ["placeholder"]
  , tb = ["placeholder"]
  , eb = {
    class: "box"
}
  , ib = {
    class: "PreSale"
}
  , nb = {
    class: "head"
}
  , ab = {
    class: "body"
}
  , ob = {
    class: "foot"
}
  , sb = F({
    __name: "index",
    setup(s) {
        const {t: i} = bt()
          , o = st()
          , {getTimeWeek: c, onTime: p, lotterTab: b, onTab: l, getClear: r, onRoll: g, getInput: u, getBlur: m, onBetType: _, onBetpay: T, onAmount: f, onClickBet: N, addNumber: k, allAddnum: y, onStepper: $, changeStep: h, onMltiple: I, checkboxChange: w, onBet: x, getWinsUserAmount: z, getGameConfig: S, getGameIssue: M, tabList: A, timeVal: D, lotteryTab: W, timeIndex: X, lotteryList: rt, timeShow: ht, betShow: lt, tabId: at, num: Y, rollNum: _t, banbetpay: Gt, betType: jt, betTypeList: gt, betPay: Dt, betPayList: Vt, count: yt, totalAmount: Ct, betQuantity: Nt, dupleList: $t, allActive: ot, countVal: Z, checked: tt, preSaleRule: O, multipleList: it, betAmountList: ft, duplex: Bt, balance: ke, promptShow: oe} = mi();
        return Tt( () => {
            z(),
            S(),
            M()
        }
        ),
        (Ie, vt) => {
            const xe = H("svg-icon")
              , Me = H("NavBar")
              , Se = H("van-button")
              , Fe = H("van-popup");
            return n(),
            a("div", Um, [L(Me, {
                "left-arrow": "",
                onClickLeft: vt[2] || (vt[2] = xt => d(o).go(-1)),
                class: "main",
                title: "4D"
            }, {
                right: P( () => [t("div", Km, [L(xe, {
                    name: "howpay",
                    class: "svg",
                    onClick: vt[0] || (vt[0] = () => d(o).push({
                        name: "AllLotteryGames-4DPlay"
                    }))
                }), L(xe, {
                    name: "odds",
                    class: "svg",
                    onClick: vt[1] || (vt[1] = () => d(o).push({
                        name: "AllLotteryGames-4DOdds"
                    }))
                })])]),
                _: 1
            }), C(" 头部彩种 "), L(Qd, {
                onOnTime: d(p),
                "lottery-tab": d(W),
                "time-index": d(X),
                onOnLotteryTab: d(b),
                "time-week": d(c),
                "lottery-list": d(rt),
                modelValue: d(ht),
                "onUpdate:modelValue": vt[3] || (vt[3] = xt => de(ht) ? ht.value = xt : null),
                "time-val": d(D)
            }, null, 8, ["onOnTime", "lottery-tab", "time-index", "onOnLotteryTab", "time-week", "lottery-list", "modelValue", "time-val"]), t("div", Xm, [t("div", Qm, [t("div", {
                onClick: vt[4] || (vt[4] = xt => d(l)(1)),
                class: G([d(at) == 1 ? "active" : ""])
            }, e(d(i)("EnterBet")), 3), t("div", {
                onClick: vt[5] || (vt[5] = xt => d(l)(2)),
                class: G([d(at) == 2 ? "active" : ""])
            }, e(d(i)("SelectBet")), 3)]), t("div", Zm, [d(at) === 1 ? (n(),
            a("div", Ym, [d(Dt) != 5 ? dt((n(),
            a("input", {
                key: 0,
                class: G(d(Y).length > 0 ? "input fz24" : "input"),
                oninput: "value=value.replace(/\\D/g,'')",
                "onUpdate:modelValue": vt[6] || (vt[6] = xt => de(Y) ? Y.value = xt : null),
                type: "text",
                placeholder: d(i)("PenterNumber"),
                maxlength: "4",
                onInput: vt[7] || (vt[7] = (...xt) => d(u) && d(u)(...xt)),
                onBlur: vt[8] || (vt[8] = (...xt) => d(m) && d(m)(...xt))
            }, null, 42, Jm)), [[pn, d(Y)]]) : dt((n(),
            a("input", {
                key: 1,
                class: G(d(Y).length > 0 ? "input fz24" : "input"),
                oninput: "value=value.replace(/[^A-Z0-9]/g,'').toUpperCase()",
                "onUpdate:modelValue": vt[9] || (vt[9] = xt => de(Y) ? Y.value = xt : null),
                type: "text",
                placeholder: d(i)("PenterNumber"),
                maxlength: "4",
                onInput: vt[10] || (vt[10] = (...xt) => d(u) && d(u)(...xt)),
                onBlur: vt[11] || (vt[11] = (...xt) => d(m) && d(m)(...xt))
            }, null, 42, tb)), [[pn, d(Y)]]), dt(L(Se, {
                class: "btn",
                onClick: d(g)
            }, {
                default: P( () => [q("ROll")]),
                _: 1
            }, 8, ["onClick"]), [[Yt, d(Vt).includes(5)]])])) : C("v-if", !0), C(" 投注类型 "), L(np, {
                class: "mb30",
                "bet-type": d(jt),
                "bet-type-list": d(gt),
                onOnBetType: d(_)
            }, null, 8, ["bet-type", "bet-type-list", "onOnBetType"]), C(" 选择投注 下注盘 "), d(at) === 2 ? (n(),
            J(wp, {
                key: 1,
                "tab-list": d(A),
                "all-active": d(ot),
                "num-list": d($t),
                onAddNumber: d(k),
                onAllAddnum: d(y)
            }, null, 8, ["tab-list", "all-active", "num-list", "onAddNumber", "onAllAddnum"])) : C("v-if", !0), C(" 玩法 "), L(up, {
                class: "mb30",
                "roll-num": d(_t),
                "ban-bet-pay": d(Gt),
                "bet-pay-list": d(Vt),
                "bet-pay-id": d(Dt),
                duplex: d(Bt),
                onOnBetpay: d(T)
            }, null, 8, ["roll-num", "ban-bet-pay", "bet-pay-list", "bet-pay-id", "duplex", "onOnBetpay"]), C(" 投注金额 "), L(_p, {
                count: d(yt),
                list: d(ft),
                onOnAmount: d(f)
            }, null, 8, ["count", "list", "onOnAmount"])])]), C(" 开奖记录 && 我的比赛记录 "), L(Vm), L(Rp, {
                "total-amount": d(Ct),
                "bet-quantity": d(Nt),
                onOnBet: d(N)
            }, null, 8, ["total-amount", "bet-quantity", "onOnBet"]), C(" 投注弹窗 "), L(ug, {
                betShow: d(lt),
                "onUpdate:betShow": vt[12] || (vt[12] = xt => de(lt) ? lt.value = xt : null),
                "bet-quantity": d(Nt),
                "lottery-tab": d(W),
                "time-index": d(X),
                "total-amount": d(Ct),
                balance: d(ke),
                "lottery-list": d(rt),
                "bet-type": d(jt),
                "multiple-list": d(it),
                "count-val": d(Z),
                "onUpdate:countVal": vt[13] || (vt[13] = xt => de(Z) ? Z.value = xt : null),
                checked: d(tt),
                "onUpdate:checked": vt[14] || (vt[14] = xt => de(tt) ? tt.value = xt : null),
                "pre-sale-rule": d(O),
                "onUpdate:preSaleRule": vt[15] || (vt[15] = xt => de(O) ? O.value = xt : null),
                onCheckboxChange: d(w),
                onOnCancel: vt[16] || (vt[16] = xt => lt.value = !1),
                onGetClear: d(r),
                onOnStepper: d($),
                onOnMltiple: d(I),
                onChangeStep: d(h),
                onOnBet: d(x)
            }, {
                default: P( () => [L(zg, {
                    num: d(Y),
                    "tab-id": d(at),
                    "bet-pay": d(Dt),
                    "duple-list": d($t),
                    "tab-list": d(A)
                }, null, 8, ["num", "tab-id", "bet-pay", "duple-list", "tab-list"])]),
                _: 1
            }, 8, ["betShow", "bet-quantity", "lottery-tab", "time-index", "total-amount", "balance", "lottery-list", "bet-type", "multiple-list", "count-val", "checked", "pre-sale-rule", "onCheckboxChange", "onGetClear", "onOnStepper", "onOnMltiple", "onChangeStep", "onOnBet"]), C(" 投注成功提示 "), L(Fe, {
                show: d(oe),
                "onUpdate:show": vt[17] || (vt[17] = xt => de(oe) ? oe.value = xt : null),
                position: "center",
                class: "x-4d-prompt",
                style: {
                    borderRadius: "10px",
                    width: "8rem",
                    height: "80px"
                }
            }, {
                default: P( () => [t("div", eb, [L(xe, {
                    name: "success",
                    class: "svg"
                }), q(" " + e(Ie.$t("code402")), 1)])]),
                _: 1
            }, 8, ["show"]), C(" 预售规则 "), L(Fe, {
                show: d(O),
                "onUpdate:show": vt[19] || (vt[19] = xt => de(O) ? O.value = xt : null),
                class: "PreSaleRule",
                "close-on-click-overlay": !1,
                round: ""
            }, {
                default: P( () => [t("div", ib, [t("div", nb, e(d(i)("presaleRules")), 1), t("div", ab, e(Ie.$t("betPopTXT")), 1), t("div", ob, [t("div", {
                    class: "btn",
                    onClick: vt[18] || (vt[18] = xt => O.value = !1)
                }, e(d(i)("iKonw")), 1)])])]),
                _: 1
            }, 8, ["show"]), C(` <van-popup v-model:show="preSaleRule" position="center" class="x-4d-prompt" :style="{ borderRadius: '10px',width:'8rem',height:'80px' }">
            <div class="box">
                
                预售规则
            </div>
        </van-popup> `)])
        }
    }
});
const lb = V(sb, [["__scopeId", "data-v-c4174cb0"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/views/home/AllLotteryGames/4D/index.vue"]])
  , LB = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: lb
}, Symbol.toStringTag, {
    value: "Module"
}))
  , cb = {
    class: "LR"
}
  , rb = {
    class: "lotterys"
}
  , ub = ["onClick"]
  , db = {
    alt: ""
}
  , pb = {
    class: "date"
}
  , gb = {
    class: "dateBox"
}
  , mb = {
    class: "result"
}
  , bb = F({
    __name: "index",
    setup(s) {
        const {typeList: i, getTypeList: o, gameResultByType: c, gameResultByTypeO: p} = mi();
        o();
        const {t: b} = bt()
          , l = st()
          , r = v(0)
          , g = Q( () => i.value ? i.value.slice(1) : [])
          , {minDate: u, maxDate: m} = fa(0)
          , _ = _e(m).startOf("day")
          , T = v(!1)
          , f = qt({
            type: 0,
            date: _.format("YYYY-MM-DD")
        });
        Mt( () => g, () => {
            g.value.length > 0 && (f.type = g.value[0].typeId,
            c(f))
        }
        , {
            deep: !0,
            immediate: !0
        });
        const N = Q( () => _e(f.date).format("YYYY-MM-DD") + " " + b(`${_e(f.date).format("dddd")}`))
          , k = $ => {
            T.value = !1,
            f.date = _e($).format("YYYY-MM-DD"),
            c(f)
        }
        ;
        function y($, h) {
            r.value = h,
            f.type = $.typeId,
            c(f)
        }
        return ($, h) => {
            const I = H("NavBar")
              , w = H("svg-icon")
              , x = H("ArSelect")
              , z = H("van-calendar")
              , S = Ot("lazy");
            return n(),
            a("div", cb, [L(I, {
                "left-arrow": "",
                onClickLeft: h[0] || (h[0] = () => d(l).back()),
                title: $.$t("d4Tip2")
            }, null, 8, ["title"]), t("div", rb, [(n(!0),
            a(R, null, B(g.value, (M, A) => (n(),
            a("div", {
                class: G(["main", {
                    active: r.value === A
                }]),
                onClick: D => y(M, A),
                key: A
            }, [dt(t("img", db, null, 512), [[S, M.typeImg]])], 10, ub))), 128))]), t("div", pb, [t("div", gb, [L(w, {
                name: "arrLeft"
            }), L(x, {
                onClickSelect: h[1] || (h[1] = M => T.value = !0),
                selectName: N.value
            }, null, 8, ["selectName"]), L(w, {
                name: "arrLeft"
            })])]), t("div", mb, [t("h1", null, e($.$t("betResult")), 1), JSON.stringify(d(p)) !== "{}" ? (n(),
            J($n, {
                key: 0,
                data: d(p)
            }, null, 8, ["data"])) : (n(),
            J(ge, {
                key: 1
            }))]), L(z, {
                show: T.value,
                "onUpdate:show": h[2] || (h[2] = M => T.value = M),
                onCancel: h[3] || (h[3] = () => T.value = !1),
                onConfirm: k,
                "min-date": d(u),
                "max-date": d(m)
            }, null, 8, ["show", "min-date", "max-date"])])
        }
    }
});
const _b = V(bb, [["__scopeId", "data-v-d1d6b410"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/views/home/AllLotteryGames/4DLotteryResults/index.vue"]])
  , NB = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: _b
}, Symbol.toStringTag, {
    value: "Module"
}))
  , bi = s => (wt("data-v-789ad0bd"),
s = s(),
Lt(),
s)
  , vb = {
    class: "oddsBox"
}
  , kb = {
    class: "title"
}
  , hb = {
    class: "words"
}
  , fb = {
    class: "tabHead"
}
  , yb = {
    class: "tabCon1"
}
  , $b = {
    class: "item"
}
  , Tb = bi( () => t("div", null, null, -1))
  , Cb = bi( () => t("div", null, null, -1))
  , wb = [Tb, Cb]
  , Lb = {
    class: "tabHead h2"
}
  , Nb = {
    class: "tabCon2"
}
  , zb = {
    class: "tabHead h2"
}
  , Ib = {
    key: 0
}
  , xb = {
    key: 1
}
  , Sb = {
    key: 2
}
  , Rb = bi( () => t("br", null, null, -1))
  , Gb = bi( () => t("br", null, null, -1))
  , Bb = bi( () => t("br", null, null, -1))
  , Mb = bi( () => t("br", null, null, -1))
  , Ab = {
    class: "tabCon1 c2"
}
  , Pb = F({
    __name: "index",
    setup(s) {
        const {t: i} = bt()
          , o = st()
          , {getOddsList: c, oddsList: p} = mi();
        return Tt( () => {
            c()
        }
        ),
        (b, l) => {
            const r = H("NavBar")
              , g = H("svg-icon");
            return n(),
            a("div", vb, [L(r, {
                "left-arrow": "",
                title: d(i)("odds"),
                onClickLeft: l[0] || (l[0] = () => d(o).back())
            }, null, 8, ["title"]), (n(!0),
            a(R, null, B(d(p), u => {
                var m, _, T, f, N;
                return n(),
                a("div", {
                    class: "items",
                    key: u.playTypeId
                }, [t("div", kb, [t("div", hb, e(d(i)(`d4gamePay${u.playTypeId}`)), 1), L(g, {
                    name: "oddBg",
                    class: "odd"
                })]), u.playTypeId != 2 ? (n(),
                a(R, {
                    key: 0
                }, [t("div", fb, [t("span", null, e(d(i)("d4gameType1")), 1), t("span", null, e(d(i)("d4gameType2")), 1)]), t("div", yb, [(n(!0),
                a(R, null, B((m = u.lists) == null ? void 0 : m.filter(k => [1, 2].includes(k.type)), k => (n(),
                a("div", {
                    key: k.type
                }, [(n(!0),
                a(R, null, B(k.list, y => (n(),
                a("div", {
                    class: "item",
                    key: y.playId
                }, [t("div", null, e(d(i)(`d4gameType${y.code}`)), 1), t("div", null, e(y.odds > 0 ? y.odds : y.oddsDefault), 1)]))), 128)), k.list.length < 5 ? (n(),
                a(R, {
                    key: 0
                }, B(2, y => t("div", $b, wb)), 64)) : C("v-if", !0)]))), 128))]), t("div", Lb, [(n(!0),
                a(R, null, B((T = (_ = u.lists) == null ? void 0 : _.filter(k => [3].includes(k.type))[0]) == null ? void 0 : T.list, k => (n(),
                a("span", {
                    key: k.playId
                }, e(d(i)(`d4gameType${k.playId}`)), 1))), 128))]), t("div", Nb, [(n(!0),
                a(R, null, B((N = (f = u.lists) == null ? void 0 : f.filter(k => [3].includes(k.type))[0]) == null ? void 0 : N.list, k => (n(),
                a("div", {
                    key: k.playId
                }, e(k.odds > 0 ? k.odds : k.oddsDefault), 1))), 128))])], 64)) : (n(!0),
                a(R, {
                    key: 1
                }, B(u.lists, k => (n(),
                a(R, null, [t("div", zb, [k.type == 1 ? (n(),
                a("span", Ib, e(d(i)("d4gameType1")), 1)) : C("v-if", !0), k.type == 2 ? (n(),
                a("span", xb, e(d(i)("d4gameType2")), 1)) : C("v-if", !0), k.type == 3 ? (n(),
                a("span", Sb, e(d(i)("d4Tip3")), 1)) : C("v-if", !0), t("span", null, [q(e(d(i)("d4Tip4")), 1), Rb, q("24")]), t("span", null, [q(e(d(i)("d4Tip4")), 1), Gb, q("12")]), t("span", null, [q(e(d(i)("d4Tip4")), 1), Bb, q("6")]), t("span", null, [q(e(d(i)("d4Tip4")), 1), Mb, q("4")])]), t("div", Ab, [(n(!0),
                a(R, null, B(k.list, y => (n(),
                a("div", {
                    class: "itemR item",
                    key: y.playId
                }, [t("div", null, e(d(i)(`d4gameType${y.code}`)), 1), t("div", null, e(y.odds24 > 0 ? y.odds24 : y.oddsDefault24), 1), t("div", null, e(y.odds12 > 0 ? y.odds12 : y.oddsDefault12), 1), t("div", null, e(y.odds6 > 0 ? y.odds6 : y.oddsDefault6), 1), t("div", null, e(y.odds4 > 0 ? y.odds4 : y.oddsDefault4), 1)]))), 128))])], 64))), 256))])
            }
            ), 128))])
        }
    }
});
const Db = V(Pb, [["__scopeId", "data-v-789ad0bd"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/views/home/AllLotteryGames/4DOdds/index.vue"]])
  , zB = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: Db
}, Symbol.toStringTag, {
    value: "Module"
}))
  , Ob = {
    class: "playBox"
}
  , qb = {
    class: "con"
}
  , jb = {
    class: "tip"
}
  , Hb = {
    class: "tip"
}
  , Wb = ["innerHTML"]
  , Eb = {
    class: "txt"
}
  , Fb = {
    key: 0,
    class: "num"
}
  , Vb = ["innerHTML"]
  , Ub = F({
    __name: "index",
    setup(s) {
        const {t: i} = bt()
          , o = st()
          , c = v(0)
          , p = v([{
            title: i("d4gamePay1"),
            tip1: i("Play4DTip2"),
            tip2: i("Play4DTip4"),
            txt: {
                tip1: "[1234]",
                tip2: "",
                tip3: [],
                tip4: i("Play4DTip1", ["1234"])
            }
        }, {
            title: i("d4gamePay5"),
            tip1: i("Play4DTip5"),
            tip2: i("Play4DTip6"),
            txt: {
                tip1: "[123R]",
                tip2: i("Play4DTip10", [10]),
                tip3: ["1230", "1231", "1232", "1233", "1234", "1235", "1236", "1237", "1238", "1239"],
                tip4: i("Play4DTip1", ["1234"])
            }
        }, {
            title: i("d4gamePay2"),
            tip1: i("Play4DTip7"),
            tip2: i("Play4DTip8"),
            txt: {
                tip1: "[1122]",
                tip2: i("Play4DTip11"),
                tip3: ["1122", "1212", "1221", "2112", "2121", "2211"],
                tip4: i("Play4DTip1", ["1212"])
            }
        }, {
            title: i("d4gamePay3"),
            tip1: i("Play4DTip9"),
            tip2: i("Play4DTip8"),
            txt: {
                tip1: "[1122]",
                tip2: i("Play4DTip10", [6]),
                tip3: ["1122", "1212", "1221", "2112", "2121", "2211"],
                tip4: i("Play4DTip1", ["1212"])
            }
        }, {
            title: i("d4gamePay4"),
            tip1: i("Play4DTip3"),
            tip2: i("Play4DTip4"),
            txt: {
                tip1: "[1234]",
                tip2: i("Play4DTip10", [2]),
                tip3: ["1234", "4321"],
                tip4: i("Play4DTip1", ["1234"])
            }
        }]);
        return (b, l) => {
            const r = H("NavBar")
              , g = H("van-icon")
              , u = H("van-tab")
              , m = H("van-tabs");
            return n(),
            a("div", Ob, [L(r, {
                "left-arrow": "",
                title: d(i)("lotteryManual"),
                onClickLeft: l[0] || (l[0] = () => d(o).back())
            }, null, 8, ["title"]), L(m, {
                active: c.value,
                "onUpdate:active": l[1] || (l[1] = _ => c.value = _),
                type: "card",
                "swipe-threshold": 3
            }, {
                default: P( () => [(n(!0),
                a(R, null, B(p.value, (_, T) => (n(),
                J(u, {
                    title: _.title,
                    key: T
                }, {
                    default: P( () => [t("div", qb, [t("h1", null, [L(g, {
                        name: "play",
                        class: "icon",
                        size: "20"
                    }), q(e(d(i)("betting")), 1)]), t("div", jb, e(_.tip1), 1), t("h1", null, [L(g, {
                        name: "play",
                        class: "icon",
                        size: "20"
                    }), q(e(d(i)("winningconditions")), 1)]), t("div", Hb, [t("span", {
                        innerHTML: _.tip2
                    }, null, 8, Wb)]), t("div", Eb, [t("div", null, e(d(i)("example")), 1), t("div", null, e(d(i)("betting")) + ":   " + e(_.txt.tip1), 1), t("div", null, e(_.txt.tip2), 1), _.txt.tip3.length > 0 ? (n(),
                    a("div", Fb, [(n(!0),
                    a(R, null, B(_.txt.tip3, (f, N) => (n(),
                    a("span", {
                        key: N
                    }, e(f), 1))), 128))])) : C("v-if", !0), t("div", null, [q(e(d(i)("result")) + ":   ", 1), t("span", {
                        innerHTML: _.txt.tip4
                    }, null, 8, Vb)])])])]),
                    _: 2
                }, 1032, ["title"]))), 128))]),
                _: 1
            }, 8, ["active"])])
        }
    }
});
const Kb = V(Ub, [["__scopeId", "data-v-fa33b84e"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/views/home/AllLotteryGames/4DPlay/index.vue"]])
  , IB = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: Kb
}, Symbol.toStringTag, {
    value: "Module"
}))
  , Xb = {
    class: "MG"
}
  , Qb = F({
    __name: "index",
    setup(s) {
        const {getTypeList: i, typeList: o, getMy4DHistory: c} = mi();
        i();
        const {t: p} = bt()
          , b = st()
          , l = v(!1)
          , r = v(p("all"))
          , g = qt({
            type: 0,
            date: "",
            pageSize: 20,
            pageNo: 1
        });
        c(g);
        const u = async ({selectedOptions: m}) => {
            l.value = !1,
            g.type = m[0].typeId,
            g.pageNo = 1,
            r.value = m[0].typeName,
            c(g)
        }
        ;
        return (m, _) => {
            const T = H("NavBar")
              , f = H("ArSelect")
              , N = H("van-picker")
              , k = H("van-popup");
            return n(),
            a("div", Xb, [L(T, {
                "left-arrow": "",
                onClickLeft: _[0] || (_[0] = () => d(b).back()),
                title: m.$t("xosoTxt73")
            }, null, 8, ["title"]), L(f, {
                onClickSelect: _[1] || (_[1] = y => l.value = !0),
                selectName: r.value
            }, null, 8, ["selectName"]), L(Fa, {
                pageQuery: g,
                "onUpdate:pageQuery": _[2] || (_[2] = y => g = y)
            }, null, 8, ["pageQuery"]), L(k, {
                show: l.value,
                "onUpdate:show": _[4] || (_[4] = y => l.value = y),
                round: "",
                position: "bottom"
            }, {
                default: P( () => [L(N, {
                    "columns-field-names": {
                        text: "typeName",
                        value: "typeId"
                    },
                    columns: d(o),
                    onCancel: _[3] || (_[3] = y => l.value = !1),
                    onConfirm: u
                }, null, 8, ["columns"])]),
                _: 1
            }, 8, ["show"])])
        }
    }
});
const Zb = V(Qb, [["__scopeId", "data-v-34a342e1"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/views/home/AllLotteryGames/4DmyGame/index.vue"]])
  , xB = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: Zb
}, Symbol.toStringTag, {
    value: "Module"
}))
  , Yb = {
    class: "Wallet__C"
}
  , Jb = {
    class: "Wallet__C-balance"
}
  , t_ = {
    class: "Wallet__C-balance-l1"
}
  , e_ = {
    class: "Wallet__C-balance-l2"
}
  , i_ = {
    class: "Wallet__C-balance-l3"
}
  , n_ = F({
    __name: "Wallet",
    setup(s, {expose: i}) {
        const {t: o} = bt()
          , c = v(0)
          , p = async (r=!0) => {
            const g = await nt(vn());
            g && (c.value = (g == null ? void 0 : g.data.amount) || 0,
            r && fe(o("refreshSuccess")))
        }
          , b = st()
          , l = r => {
            b.push({
                name: r
            })
        }
        ;
        return Tt( () => {
            p(!1)
        }
        ),
        i({
            getWinsUserAmount: p
        }),
        (r, g) => {
            const u = H("svg-icon")
              , m = Ot("throttle-click");
            return n(),
            a("div", Yb, [t("div", Jb, [t("div", t_, [dt((n(),
            a("div", null, [q(e(d(zt)(c.value)), 1)])), [[m, {
                handler: p,
                wait: 2e3
            }]])]), t("div", e_, [L(u, {
                name: "lottyWallet"
            }), t("div", null, e(r.$t("walletBalance")), 1)]), t("div", i_, [t("div", {
                onClick: g[0] || (g[0] = _ => l("Withdraw"))
            }, e(r.$t("withdraw")), 1), t("div", {
                onClick: g[1] || (g[1] = _ => l("Recharge"))
            }, e(r.$t("recharge")), 1)])])])
        }
    }
});
const Di = V(n_, [["__scopeId", "data-v-7dd1adab"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/Home/AllLotteryGames/WinGo/Wallet.vue"]])
  , a_ = {
    class: "GameList__C"
}
  , o_ = ["onClick"]
  , s_ = ["innerHTML"]
  , l_ = F({
    __name: "GameList",
    props: {
        gameList: {
            type: null,
            required: !0,
            default: {
                type: Array,
                default: () => []
            }
        },
        currentGameIndex: {
            type: null,
            required: !0,
            default: {
                type: Number,
                default: 0
            }
        }
    },
    setup(s) {
        const i = s;
        return (o, c) => (n(),
        a("div", a_, [(n(!0),
        a(R, null, B(i.gameList, (p, b) => (n(),
        a("div", {
            key: b,
            class: G(["GameList__C-item", {
                active: o.currentGameIndex == b
            }]),
            onClick: l => o.$emit("changeGame", b)
        }, [t("div", {
            innerHTML: p.typeName
        }, null, 8, s_)], 10, o_))), 128))]))
    }
});
const Oi = V(l_, [["__scopeId", "data-v-17d56002"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/Home/AllLotteryGames/WinGo/GameList.vue"]])
  , c_ = {
    class: "TimeLeft__C-PreSale"
}
  , r_ = {
    class: "TimeLeft__C-PreSale-head"
}
  , u_ = {
    class: "TimeLeft__C-PreSale-body"
}
  , d_ = ["innerHTML"]
  , p_ = {
    class: "TimeLeft__C-PreSale-foot"
}
  , g_ = F({
    __name: "rule",
    props: {
        howPlayShow: {
            type: Boolean,
            default: !1
        },
        gamePresentation: {
            type: String,
            default: ""
        }
    },
    emits: ["close"],
    setup(s, {emit: i}) {
        const o = s
          , c = Q({
            get() {
                return o.howPlayShow || !1
            },
            set(p) {
                p || i("close")
            }
        });
        return (p, b) => {
            const l = H("van-popup");
            return n(),
            a(R, null, [C(" 规则弹层 begin"), L(l, {
                show: c.value,
                "onUpdate:show": b[1] || (b[1] = r => c.value = r),
                "close-on-click-overlay": !1,
                round: ""
            }, {
                default: P( () => [t("div", c_, [t("div", r_, e(p.$t("winTrxIndicate")), 1), t("div", u_, [t("div", {
                    innerHTML: s.gamePresentation
                }, null, 8, d_)]), t("div", p_, [t("div", {
                    class: "TimeLeft__C-PreSale-foot-btn",
                    onClick: b[0] || (b[0] = r => i("close"))
                }, e(p.$t("winTrxClose")), 1)])])]),
                _: 1
            }, 8, ["show"])], 2112)
        }
    }
});
const qi = V(g_, [["__scopeId", "data-v-0bba67ea"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/Home/AllLotteryGames/WinGo/rule.vue"]])
  , Va = s => (wt("data-v-69f351dd"),
s = s(),
Lt(),
s)
  , m_ = {
    class: "FDTL__C"
}
  , b_ = {
    class: "FDTL__C-l1"
}
  , __ = {
    class: "left"
}
  , v_ = Va( () => t("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: "32",
    height: "32",
    viewBox: "0 0 32 32",
    fill: "none"
}, [t("path", {
    d: "M8.5484 25.8291L8.54089 25.8366L8.53366 25.8444C7.97797 26.4409 7.47942 26.802 7.06631 26.9804C6.65908 27.1562 6.37147 27.1416 6.17169 27.0556C5.96753 26.9677 5.74252 26.7566 5.56263 26.3155C5.38195 25.8725 5.26602 25.2383 5.26602 24.4V9.38666C5.26602 6.69084 5.59509 5.24007 6.36083 4.42157C7.11326 3.6173 8.44055 3.26666 10.9593 3.26666H21.0393C23.5584 3.26666 24.8852 3.61741 25.6358 4.42118C26.3997 5.23909 26.726 6.68929 26.7193 9.38518V9.38666V24.3867C26.7193 25.2254 26.6041 25.8598 26.4242 26.3031C26.2451 26.7444 26.0211 26.9549 25.8182 27.0425C25.6198 27.1281 25.3328 27.1431 24.9244 26.967C24.5105 26.7884 24.0102 26.4271 23.4512 25.8305C22.7918 25.1231 21.9328 24.7739 21.0701 24.8209C20.2074 24.8679 19.3916 25.3082 18.8127 26.08L18.8123 26.0806L17.4676 27.8779C17.4673 27.8783 17.467 27.8787 17.4667 27.8791C17.0231 28.4644 16.4844 28.71 15.9927 28.71C15.501 28.71 14.9623 28.4644 14.5187 27.8791C14.5184 27.8787 14.5181 27.8783 14.5177 27.8779L13.1733 26.0808C13.1732 26.0807 13.1732 26.0806 13.1731 26.0806C12.0033 24.5156 9.90283 24.3999 8.55577 25.8217L8.5484 25.8291ZM8.43935 14.6667C8.43935 15.7314 9.30798 16.6 10.3727 16.6C11.4374 16.6 12.306 15.7314 12.306 14.6667C12.306 13.602 11.4374 12.7333 10.3727 12.7333C9.30798 12.7333 8.43935 13.602 8.43935 14.6667ZM8.43935 9.33333C8.43935 10.398 9.30798 11.2667 10.3727 11.2667C11.4374 11.2667 12.306 10.398 12.306 9.33333C12.306 8.26863 11.4374 7.4 10.3727 7.4C9.30798 7.4 8.43935 8.26863 8.43935 9.33333ZM14.306 16.2667H21.6393C22.5174 16.2667 23.2393 15.5447 23.2393 14.6667C23.2393 13.7886 22.5174 13.0667 21.6393 13.0667H14.306C13.428 13.0667 12.706 13.7886 12.706 14.6667C12.706 15.5447 13.428 16.2667 14.306 16.2667ZM14.306 10.9333H21.6393C22.5174 10.9333 23.2393 10.2114 23.2393 9.33333C23.2393 8.45529 22.5174 7.73333 21.6393 7.73333H14.306C13.428 7.73333 12.706 8.45529 12.706 9.33333C12.706 10.2114 13.428 10.9333 14.306 10.9333Z",
    stroke: "currentColor",
    "stroke-width": "1.2"
})], -1))
  , k_ = {
    class: "FDTL__C-l2"
}
  , h_ = {
    class: "FDTL__C-time"
}
  , f_ = Va( () => t("div", {
    notime: ""
}, ":", -1))
  , y_ = {
    class: "FDTL__C-l3"
}
  , $_ = {
    class: "box"
}
  , T_ = ["num"]
  , C_ = fi('<div class="slot-num" data-v-69f351dd>1</div><div class="slot-num" data-v-69f351dd>2</div><div class="slot-num" data-v-69f351dd>0</div><div class="slot-num" data-v-69f351dd>1</div><div class="slot-num" data-v-69f351dd>2</div><div class="slot-num" data-v-69f351dd>3</div><div class="slot-num" data-v-69f351dd>4</div><div class="slot-num" data-v-69f351dd>5</div><div class="slot-num" data-v-69f351dd>6</div><div class="slot-num" data-v-69f351dd>7</div><div class="slot-num" data-v-69f351dd>8</div><div class="slot-num" data-v-69f351dd>9</div><div class="slot-num" data-v-69f351dd>0</div><div class="slot-num" data-v-69f351dd>1</div><div class="slot-num" data-v-69f351dd>2</div><div class="slot-num" data-v-69f351dd>3</div><div class="slot-num" data-v-69f351dd>4</div><div class="slot-num" data-v-69f351dd>5</div><div class="slot-num" data-v-69f351dd>6</div><div class="slot-num" data-v-69f351dd>7</div><div class="slot-num" data-v-69f351dd>8</div><div class="slot-num" data-v-69f351dd>9</div><div class="slot-num" data-v-69f351dd>0</div><div class="slot-num" data-v-69f351dd>1</div><div class="slot-num" data-v-69f351dd>2</div><div class="slot-num" data-v-69f351dd>3</div><div class="slot-num" data-v-69f351dd>4</div><div class="slot-num" data-v-69f351dd>5</div><div class="slot-num" data-v-69f351dd>6</div><div class="slot-num" data-v-69f351dd>7</div><div class="slot-num" data-v-69f351dd>8</div><div class="slot-num" data-v-69f351dd>9</div>', 32)
  , w_ = ["num"]
  , L_ = F({
    __name: "TimeLeft",
    props: {
        premium: {
            type: null,
            required: !0
        },
        currentInfo: {
            type: null,
            required: !0
        },
        currentGame: {
            type: null,
            required: !0
        }
    },
    setup(s, {expose: i}) {
        const o = s
          , c = v(0)
          , p = v([{
            arr: []
        }, {
            arr: []
        }, {
            arr: []
        }, {
            arr: []
        }, {
            arr: []
        }]);
        Mt( () => o.premium, m => {
            m && (p.value = b(m))
        }
        );
        const b = m => {
            let _ = [];
            for (let f = 0; f < m.length; f++) {
                let N = m[f];
                var T = [];
                switch (N) {
                case 9:
                    T.push(N - 8, N - 9, N);
                    break;
                case 0:
                    T.push(N + 8, N + 9, N);
                    break;
                default:
                    T.push(N - 2, N - 1, N)
                }
                _.push({
                    arr: T
                })
            }
            return _
        }
          , l = () => {
            c.value = 1,
            setTimeout( () => {
                c.value = 0
            }
            , 3e3)
        }
          , r = v(!1)
          , g = $e()
          , u = () => {
            r.value = !0,
            g.get5DRule(o.currentGame.typeID)
        }
        ;
        return i({
            animationShow: l
        }),
        (m, _) => (n(),
        a(R, null, [t("div", m_, [t("div", b_, [t("div", __, [t("div", null, e(m.$t("betIssue")), 1), t("div", {
            class: "FDTL__C-rule",
            onClick: u
        }, [v_, q(e(m.$t("winTrxIndicate")), 1)])]), t("div", null, e(m.$t("k3TimeLeftToBuy")), 1)]), t("div", k_, [t("div", null, e(o.currentInfo.gameNo), 1), t("div", h_, [t("div", null, e(m.currentInfo.time1), 1), t("div", null, e(m.currentInfo.time2), 1), f_, t("div", null, e(m.currentInfo.time3), 1), t("div", null, e(m.currentInfo.time4), 1)])]), t("div", y_, [t("div", $_, [(n(!0),
        a(R, null, B(p.value, (T, f) => (n(),
        a("div", {
            key: f,
            class: "slot-column"
        }, [t("div", {
            class: G(["slot-transform", "transform" + f, c.value == 1 && "slot-scroll"])
        }, [(n(!0),
        a(R, null, B(T.arr, (N, k) => (n(),
        a("div", {
            class: "slot-num",
            num: T,
            key: "2" + k
        }, e(N), 9, T_))), 128)), C_, (n(!0),
        a(R, null, B(T.arr, (N, k) => (n(),
        a("div", {
            class: "slot-num",
            num: T,
            key: "2" + k
        }, e(N), 9, w_))), 128))], 2)]))), 128))])])]), C(" 规则弹层 begin"), L(qi, {
            howPlayShow: r.value,
            gamePresentation: m.currentGame.gamePresentation,
            onClose: _[0] || (_[0] = T => r.value = !1)
        }, null, 8, ["howPlayShow", "gamePresentation"])], 64))
    }
});
const N_ = V(L_, [["__scopeId", "data-v-69f351dd"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/Home/AllLotteryGames/FD/TimeLeft.vue"]])
  , z_ = {
    class: "FDB__C-nav"
}
  , I_ = ["onClick"]
  , x_ = {
    class: "FDB__C-H"
}
  , S_ = ["onClick"]
  , R_ = {
    class: "FDB__C-Num"
}
  , G_ = ["txt", "onClick"]
  , B_ = {
    class: "round"
}
  , M_ = {
    class: "rate"
}
  , A_ = F({
    __name: "BetCom",
    props: {
        betTypeNameMap: {
            type: null,
            required: !0
        },
        betType: {
            type: null,
            required: !0
        },
        BettingH: {
            type: null,
            required: !0
        },
        onTabID: {
            type: null,
            required: !0
        },
        numberChack: {
            type: null,
            required: !0
        },
        OddsList: {
            type: null,
            required: !0
        }
    },
    emits: ["changeType", "onTab", "numberTab"],
    setup(s, {emit: i}) {
        return (o, c) => (n(),
        a(R, null, [t("div", z_, [(n(!0),
        a(R, null, B(o.betTypeNameMap, (p, b) => (n(),
        a("div", {
            key: b,
            class: G({
                active: o.betType == b
            }),
            onClick: l => i("changeType", b)
        }, e(p), 11, I_))), 128))]), t("div", x_, [(n(!0),
        a(R, null, B(o.BettingH, (p, b) => (n(),
        a("div", {
            key: b,
            class: G({
                active: o.onTabID == p.id
            }),
            onClick: l => i("onTab", p.id)
        }, [t("span", null, e(p.name), 1), t("span", null, e(p.rate), 1)], 10, S_))), 128))]), t("div", R_, [o.betType != 5 ? (n(),
        a(R, {
            key: 0
        }, B(10, (p, b) => t("div", {
            key: b,
            txt: b,
            class: G({
                active: o.numberChack[b]
            }),
            onClick: l => i("numberTab", b)
        }, [t("div", B_, e(b), 1), t("div", M_, e(o.OddsList[0].playRate ? o.OddsList[0].playRate : o.OddsList[0].playRate_Original), 1)], 10, G_)), 64)) : C("v-if", !0)])], 64))
    }
});
const ia = V(A_, [["__scopeId", "data-v-baf77bdf"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/Home/AllLotteryGames/FD/BetCom.vue"]])
  , P_ = s => (wt("data-v-7181abf7"),
s = s(),
Lt(),
s)
  , D_ = {
    class: "Betting__Popup-body"
}
  , O_ = {
    class: "Betting__Popup-body-line"
}
  , q_ = {
    class: "Betting__Popup-body-line-list"
}
  , j_ = ["onClick"]
  , H_ = {
    class: "Betting__Popup-body-line"
}
  , W_ = {
    class: "Betting__Popup-body-line-btnL"
}
  , E_ = {
    class: "Betting__Popup-body-line"
}
  , F_ = P_( () => t("div", null, null, -1))
  , V_ = {
    class: "Betting__Popup-body-line-list"
}
  , U_ = ["onClick"]
  , K_ = {
    class: "Betting__Popup-body-line"
}
  , X_ = {
    class: "Betting__Popup-foot"
}
  , Q_ = {
    class: "Betting__Popup-foot-s bgcolor"
}
  , Z_ = {
    class: "Betting__Popup-PreSale"
}
  , Y_ = {
    class: "Betting__Popup-PreSale-head"
}
  , J_ = {
    class: "Betting__Popup-PreSale-body"
}
  , tv = {
    class: "Betting__Popup-PreSale-foot"
}
  , ev = F({
    __name: "BettingPopup",
    props: {
        currentInfo: {
            type: null,
            required: !0
        },
        currentGame: {
            type: null,
            required: !0
        },
        bettingPopupShow: {
            type: null,
            required: !0
        },
        betTypeList: {
            type: null,
            required: !0
        },
        selectInfo: {
            type: null,
            required: !0
        }
    },
    emits: ["update:bettingPopupShow", "update:selectInfo", "clearBetting", "computedCoin", "submitBetting"],
    setup(s, {emit: i}) {
        const o = s
          , {t: c} = bt()
          , p = v(!1)
          , b = v(!0)
          , l = Q( () => o.currentGame.betMultiple.split("|"));
        Mt( () => l, () => {
            o.selectInfo.count = l.value[0]
        }
        , {
            deep: !0,
            immediate: !0
        });
        let r = Q({
            get() {
                return o.bettingPopupShow || !1
            },
            set(N) {
                i("update:bettingPopupShow", N)
            }
        });
        const g = N => {
            switch (N) {
            case 1:
                o.selectInfo.count > 1 && o.selectInfo.count--;
                break;
            case 2:
                o.selectInfo.count++;
                break
            }
            i("computedCoin")
        }
          , u = N => {
            N > 0 && (o.selectInfo.count = Math.floor(N)),
            i("computedCoin")
        }
          , m = N => {
            o.selectInfo.count = N,
            i("computedCoin")
        }
          , _ = N => {
            o.selectInfo.coin = N,
            i("computedCoin")
        }
          , T = () => {
            p.value = !1,
            b.value = !0
        }
          , f = async () => {
            if (!b.value) {
                fe(c("agreePresaleRules"));
                return
            }
            i("submitBetting")
        }
        ;
        return (N, k) => {
            const y = H("van-field")
              , $ = H("van-popup")
              , h = Ot("throttle-click");
            return n(),
            a(R, null, [C(" 投注内容 begin "), L($, {
                show: d(r),
                "onUpdate:show": k[6] || (k[6] = I => de(r) ? r.value = I : r = I),
                position: "bottom",
                style: {
                    "box-shadow": "0px -18px 40px rgba(37, 37, 60, 0.26)"
                },
                round: !0,
                "close-on-click-overlay": !1
            }, {
                default: P( () => [t("div", D_, [he(N.$slots, "default", {}, void 0, !0), t("div", O_, [q(e(d(c)("amount")) + " ", 1), t("div", q_, [(n(!0),
                a(R, null, B(N.betTypeList, (I, w) => (n(),
                a("div", {
                    key: w,
                    class: G(["Betting__Popup-body-line-item", {
                        bgcolor: o.selectInfo.coin == I
                    }]),
                    onClick: x => _(I)
                }, e(I), 11, j_))), 128))])]), t("div", H_, [q(e(d(c)("numbers")) + " ", 1), t("div", W_, [t("div", {
                    class: G(["Betting__Popup-btn", {
                        bgcolor: o.selectInfo.count > 0
                    }]),
                    onClick: k[0] || (k[0] = I => g(1))
                }, "-", 2), L(y, {
                    class: "Betting__Popup-input",
                    modelValue: o.selectInfo.count,
                    "onUpdate:modelValue": k[1] || (k[1] = I => o.selectInfo.count = I),
                    modelModifiers: {
                        number: !0
                    },
                    type: "digit",
                    maxlength: 4,
                    onInput: u
                }, null, 8, ["modelValue"]), t("div", {
                    class: "Betting__Popup-btn bgcolor",
                    onClick: k[2] || (k[2] = I => g(2))
                }, "+")])]), t("div", E_, [F_, t("div", V_, [(n(!0),
                a(R, null, B(l.value, (I, w) => (n(),
                a("div", {
                    key: w,
                    class: G(["Betting__Popup-body-line-item setBorder", {
                        bgcolor: o.selectInfo.count == I
                    }]),
                    onClick: x => m(I)
                }, " X" + e(I), 11, U_))), 128))])]), t("div", K_, [t("span", {
                    class: G(["Betting__Popup-agree", {
                        active: b.value
                    }]),
                    onClick: k[3] || (k[3] = I => b.value = !b.value)
                }, e(d(c)("agree")), 3), t("span", {
                    onClick: k[4] || (k[4] = I => p.value = !0),
                    class: "Betting__Popup-preSaleShow"
                }, e(d(c)("presaleRules")), 1)])]), t("div", X_, [t("div", {
                    class: "Betting__Popup-foot-c",
                    onClick: k[5] || (k[5] = I => i("clearBetting"))
                }, e(d(c)("cancel")), 1), dt((n(),
                a("div", Q_, [q(e(d(c)("totalAmount")) + e(d(zt)(o.selectInfo.allCoin || 0)), 1)])), [[h, {
                    handler: f,
                    wait: 2e3
                }]])])]),
                _: 3
            }, 8, ["show"]), C(" 规则弹层 begin"), L($, {
                show: p.value,
                "onUpdate:show": k[7] || (k[7] = I => p.value = I),
                "close-on-click-overlay": !1,
                round: ""
            }, {
                default: P( () => [t("div", Z_, [t("div", Y_, e(d(c)("presaleRules")), 1), t("div", J_, e(N.$t("betPopTXT")), 1), t("div", tv, [t("div", {
                    class: "Betting__Popup-PreSale-foot-btn",
                    onClick: T
                }, e(d(c)("iKonw")), 1)])])]),
                _: 1
            }, 8, ["show"])], 64)
        }
    }
});
const iv = V(ev, [["__scopeId", "data-v-7181abf7"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/Home/AllLotteryGames/FD/BettingPopup.vue"]])
  , nv = {
    class: "FDB__C"
}
  , av = {
    class: "FDB__C-mark"
}
  , ov = F({
    __name: "Betting",
    props: {
        currentInfo: {
            type: Object,
            default: () => ({})
        },
        ProhibitBuyTime: {
            type: Number,
            default: 5
        },
        currentGame: {
            type: Object,
            default: () => ({})
        }
    },
    emits: ["betting", "changeBettingP"],
    setup(s, {expose: i, emit: o}) {
        const c = s
          , {t: p} = bt();
        v();
        const b = v(!1);
        Mt( () => b.value, A => {
            A && (f.value.coin = k.value[0])
        }
        );
        const l = v(0)
          , r = v(["A", "B", "C", "D", "E", "SUM"])
          , g = v([{
            playID: 1,
            playType: 1,
            playBet: "0-9",
            playResult: "0-9",
            playRate: 9,
            playRate_Original: 9
        }, {
            playID: 2,
            playType: 2,
            playBet: "H",
            playResult: "H",
            playRate: 2,
            playRate_Original: 2
        }, {
            playID: 3,
            playType: 2,
            playBet: "L",
            playResult: "L",
            playRate: 2,
            playRate_Original: 2
        }, {
            playID: 4,
            playType: 3,
            playBet: "O",
            playResult: "O",
            playRate: 2,
            playRate_Original: 2
        }, {
            playID: 5,
            playType: 3,
            playBet: "E",
            playResult: "E",
            playRate: 2,
            playRate_Original: 2
        }])
          , u = v(0)
          , m = v([])
          , _ = v([!1, !1, !1, !1, !1, !1, !1, !1])
          , T = Q( () => [{
            id: 1,
            name: p("k3Big"),
            rate: g.value[1].playRate || g.value[1].playRate_Original
        }, {
            id: 2,
            name: p("k3Small"),
            rate: g.value[2].playRate || g.value[2].playRate_Original
        }, {
            id: 3,
            name: p("k3Odd"),
            rate: g.value[3].playRate || g.value[3].playRate_Original
        }, {
            id: 4,
            name: p("k3Even"),
            rate: g.value[4].playRate || g.value[4].playRate_Original
        }])
          , f = v({
            coin: 0,
            count: 1,
            allCoin: 0,
            gametype: 0,
            typeid: 1,
            issuenumber: "2020",
            selecttype: ""
        })
          , N = Q( () => (c.currentInfo.passTime < c.ProhibitBuyTime && z(),
        c.currentInfo.passTime < c.ProhibitBuyTime))
          , k = Q( () => c.currentGame.scope ? c.currentGame.scope.split("|").map(A => Number(A)) : [])
          , y = A => {
            l.value = A,
            A == 5 && x()
        }
          , $ = async () => {
            const [A,D] = await ne(hs());
            D && (g.value = D)
        }
          , h = A => {
            x(),
            u.value == A ? (u.value = 0,
            b.value = !0) : (u.value = A,
            b.value = !0),
            w()
        }
          , I = A => {
            if (u.value = 0,
            _.value[A]) {
                _.value[A] = !1;
                const D = m.value.indexOf(A);
                D > -1 && m.value.splice(D, 1),
                b.value = !0
            } else
                m.value.push(A),
                _.value[A] = !0,
                b.value = !0;
            w()
        }
          , w = () => {
            ie( () => {
                m.value.length > 0 ? f.value.allCoin = f.value.coin * f.value.count * m.value.length : u.value ? f.value.allCoin = f.value.coin * f.value.count : f.value.allCoin = 0
            }
            )
        }
          , x = () => {
            m.value = [];
            for (let A = 0; _.value.length > A; A++)
                _.value[A] = !1;
            w()
        }
          , z = () => {
            var A;
            f.value.count = ((A = c.currentGame.betMultiple) == null ? void 0 : A.split("|")[0]) || 1,
            b.value = !1,
            S()
        }
          , S = () => {
            m.value = [],
            _.value = [!1, !1, !1, !1, !1, !1, !1, !1],
            u.value = 0
        }
          , M = async () => {
            if (f.value.count == 0)
                return Pt(p("bteNoCount"));
            let A;
            if (m.value.length > 0)
                A = m.value.join("|");
            else
                switch (u.value) {
                case 1:
                    A = "H";
                    break;
                case 2:
                    A = "L";
                    break;
                case 3:
                    A = "O";
                    break;
                case 4:
                    A = "E";
                    break
                }
            if (!A)
                return Pt(p("pleaseBet"));
            const D = {
                issuenumber: c.currentInfo.gameNo,
                typeId: c.currentGame.typeID,
                amount: f.value.coin,
                betCount: Number(f.value.count),
                gameType: l.value + 1,
                selectType: A
            }
              , W = await nt($a(D));
            (W == null ? void 0 : W.code) === 0 && (fe(p("code" + (W == null ? void 0 : W.msgCode))),
            b.value = !1,
            S(),
            o("betting", c.currentInfo.gameNo))
        }
        ;
        return Tt( () => {
            $()
        }
        ),
        i({
            bettingPopupShow: b
        }),
        (A, D) => (n(),
        a("div", nv, [dt(t("div", av, [t("div", null, e(c.currentInfo.time3 || "0"), 1), t("div", null, e(c.currentInfo.time4 || "0"), 1)], 512), [[Yt, N.value]]), L(ia, {
            betTypeNameMap: r.value,
            betType: l.value,
            BettingH: T.value,
            onTabID: u.value,
            OddsList: g.value,
            numberChack: _.value,
            onChangeType: y,
            onNumberTab: I,
            onOnTab: h
        }, null, 8, ["betTypeNameMap", "betType", "BettingH", "onTabID", "OddsList", "numberChack"]), L(iv, {
            currentInfo: s.currentInfo,
            currentGame: s.currentGame,
            bettingPopupShow: b.value,
            betTypeList: k.value,
            selectInfo: f.value,
            onComputedCoin: w,
            onClearBetting: z,
            onSubmitBetting: M
        }, {
            default: P( () => [L(ia, {
                betTypeNameMap: r.value,
                betType: l.value,
                BettingH: T.value,
                onTabID: u.value,
                OddsList: g.value,
                numberChack: _.value,
                onChangeType: y,
                onNumberTab: I,
                onOnTab: h
            }, null, 8, ["betTypeNameMap", "betType", "BettingH", "onTabID", "OddsList", "numberChack"])]),
            _: 1
        }, 8, ["currentInfo", "currentGame", "bettingPopupShow", "betTypeList", "selectInfo"])]))
    }
});
const sv = V(ov, [["__scopeId", "data-v-28e57f6a"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/Home/AllLotteryGames/FD/Betting.vue"]])
  , lv = {
    class: "RecordNav__C"
}
  , cv = ["onClick"]
  , rv = F({
    __name: "RecordNav",
    props: {
        record: {
            type: String,
            default: "GameRecord"
        }
    },
    setup(s) {
        const i = s
          , {t: o} = bt()
          , c = v([{
            name: o("gameRecords"),
            componentName: "GameRecord"
        }, {
            name: o("chartTrends"),
            componentName: "Trend"
        }, {
            name: o("myGameRecords"),
            componentName: "MyGameRecord"
        }]);
        return (p, b) => (n(),
        a("div", lv, [(n(!0),
        a(R, null, B(c.value, (l, r) => (n(),
        a("div", {
            key: r,
            onClick: g => p.$emit("changeC", l.componentName),
            class: G({
                active: i.record == l.componentName
            })
        }, e(l.name), 11, cv))), 128))]))
    }
});
const ji = V(rv, [["__scopeId", "data-v-72f81e71"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/Home/AllLotteryGames/WinGo/RecordNav.vue"]])
  , uv = {
    class: "GameRecord__C"
}
  , dv = {
    class: "GameRecord__C-head"
}
  , pv = {
    class: "GameRecord__C-body"
}
  , gv = {
    class: "numList"
}
  , mv = {
    class: "numItem"
}
  , bv = {
    class: "redNumItem"
}
  , _v = {
    key: 1,
    class: "GameRecord__C-body-empty"
}
  , vv = {
    key: 0,
    class: "GameRecord__C-foot"
}
  , kv = {
    class: "GameRecord__C-foot-page"
}
  , hv = F({
    __name: "GameRecord",
    props: {
        typeid: {
            type: Number,
            required: !0
        }
    },
    setup(s, {expose: i}) {
        const o = s
          , c = v([])
          , p = v(4)
          , b = v(10)
          , l = v(1)
          , r = () => {
            l.value--,
            u()
        }
          , g = () => {
            l.value++,
            u()
        }
          , u = async (m=!1) => {
            if (o.typeid == null)
                return;
            m && (l.value = 1);
            const _ = await nt(Ta({
                pageSize: b.value,
                pageNo: l.value,
                typeId: o.typeid
            }));
            c.value = (_ == null ? void 0 : _.data.list) || [],
            p.value = (_ == null ? void 0 : _.data.totalPage) || 0
        }
        ;
        return i({
            getData: u
        }),
        ye( () => {
            u()
        }
        ),
        (m, _) => {
            const T = H("van-col")
              , f = H("van-row")
              , N = H("van-icon");
            return n(),
            a("div", uv, [t("div", dv, [L(f, null, {
                default: P( () => [L(T, {
                    span: "10"
                }, {
                    default: P( () => [q(e(m.$t("FDNumber")), 1)]),
                    _: 1
                }), L(T, {
                    span: "10"
                }, {
                    default: P( () => [q(e(m.$t("FDResult")), 1)]),
                    _: 1
                }), L(T, {
                    span: "4"
                }, {
                    default: P( () => [q(e(m.$t("FDTotal")), 1)]),
                    _: 1
                })]),
                _: 1
            })]), t("div", pv, [c.value.length ? (n(!0),
            a(R, {
                key: 0
            }, B(c.value, (k, y) => (n(),
            J(f, {
                key: y
            }, {
                default: P( () => [L(T, {
                    span: "10"
                }, {
                    default: P( () => [q(e(k.issueNumber), 1)]),
                    _: 2
                }, 1024), L(T, {
                    span: "10"
                }, {
                    default: P( () => [t("div", gv, [(n(!0),
                    a(R, null, B([...k.premium], ($, h) => (n(),
                    a("div", mv, e($), 1))), 256))])]),
                    _: 2
                }, 1024), L(T, {
                    span: "4"
                }, {
                    default: P( () => [t("span", bv, e(k.sumCount), 1)]),
                    _: 2
                }, 1024)]),
                _: 2
            }, 1024))), 128)) : (n(),
            a("div", _v, [L(ge)]))]), c.value.length ? (n(),
            a("div", vv, [t("div", {
                class: G(["GameRecord__C-foot-previous", {
                    disabled: l.value <= 1
                }]),
                onClick: r
            }, [L(N, {
                name: "arrow-left",
                class: "GameRecord__C-icon",
                size: "20"
            })], 2), t("div", kv, e(l.value) + "/" + e(p.value), 1), t("div", {
                class: G(["GameRecord__C-foot-next", {
                    disabled: l.value >= p.value
                }]),
                onClick: g
            }, [L(N, {
                name: "arrow",
                class: "GameRecord__C-icon",
                size: "20"
            })], 2)])) : C("v-if", !0)])
        }
    }
});
const fv = V(hv, [["__scopeId", "data-v-9215aba8"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/Home/AllLotteryGames/FD/GameRecord.vue"]])
  , yv = {
    class: "Trend__C"
}
  , $v = {
    class: "Trend__C-body1"
}
  , Tv = {
    class: "Trend__C-nav"
}
  , Cv = ["onClick"]
  , wv = {
    class: "Trend__C-body1-line"
}
  , Lv = {
    key: 0,
    class: "Trend__C-body1-line"
}
  , Nv = {
    class: "Trend__C-body1-line-num"
}
  , zv = {
    key: 1,
    class: "Trend__C-body1-line"
}
  , Iv = {
    class: "Trend__C-body1-line-num"
}
  , xv = {
    key: 2,
    class: "Trend__C-body1-line"
}
  , Sv = {
    class: "Trend__C-body1-line-num"
}
  , Rv = {
    key: 3,
    class: "Trend__C-body1-line"
}
  , Gv = {
    class: "Trend__C-body1-line-num"
}
  , Bv = {
    class: "Trend__C-head"
}
  , Mv = {
    class: "Trend__C-body2"
}
  , Av = ["IssueNumber", "Number", "Colour", "rowId"]
  , Pv = {
    class: "Trend__C-body2-IssueNumber"
}
  , Dv = {
    class: "Trend__C-body2-Num"
}
  , Ov = ["id"]
  , qv = {
    key: 1,
    class: "Trend__C-body2-empty"
}
  , jv = {
    key: 0,
    class: "Trend__C-foot"
}
  , Hv = {
    class: "Trend__C-foot-page"
}
  , Wv = F({
    __name: "Trend",
    props: {
        typeid: {
            type: Number,
            required: !0
        }
    },
    setup(s, {expose: i}) {
        const o = s
          , c = v([])
          , p = v([])
          , b = v()
          , l = v()
          , r = v()
          , g = v()
          , u = v()
          , m = v(["A", "B", "C", "D", "E"])
          , _ = v(0)
          , T = v(1)
          , f = v(4);
        function N() {
            ie( () => {
                for (let x = 0; x < p.value.length; x++)
                    p.value[x + 1] && y(p.value[x], p.value[x + 1])
            }
            )
        }
        const k = x => {
            _.value = x,
            I(!0)
        }
        ;
        function y(x, z) {
            let S = parseInt(x.number)
              , M = parseInt(z.number);
            var A = document.getElementById("myCanvas" + x.rowId);
            if (A && A.getContext) {
                var D = A.getContext("2d");
                D.clearRect(0, 0, A.width, A.height),
                D.beginPath(),
                D.moveTo(S == 0 ? 14 : S * 27 + 14, 0),
                D.lineTo(M == 0 ? 14 : M * 27 + 14, A.height),
                D.strokeStyle = "red",
                D.stroke(),
                D.closePath()
            }
        }
        const $ = () => {
            T.value--,
            w()
        }
          , h = () => {
            T.value++,
            w()
        }
          , I = async (x=!1) => {
            if (o.typeid == null)
                return;
            w(),
            x && (T.value = 1);
            const z = await nt(fs({
                typeId: o.typeid,
                typeNumber: _.value + 1
            }));
            if (z) {
                const S = Object.keys(z.data[0]).filter(M => M.startsWith("number_"));
                c.value = z.data.filter(M => M.type_Number == _.value + 1).map(M => {
                    const A = {
                        list: [],
                        type: 0
                    };
                    return A.type = M.type,
                    A.list = [],
                    S.forEach(D => {
                        A.list.push(M[D])
                    }
                    ),
                    A
                }
                )
            }
            b.value = c.value.find(S => S.type == 1),
            l.value = c.value.find(S => S.type == 2),
            r.value = c.value.find(S => S.type == 3),
            g.value = c.value.find(S => S.type == 4),
            u.value = c.value.find(S => S.type == 5)
        }
          , w = async (x=!1) => {
            if (o.typeid == null)
                return;
            x && (T.value = 1);
            const z = await nt(Ta({
                pageSize: 10,
                pageNo: T.value,
                typeId: o.typeid
            }));
            z && (p.value = z.data.list.map( (S, M) => (S.rowId = M,
            S.number = S.premium[_.value],
            S)) || []),
            f.value = (z == null ? void 0 : z.data.totalPage) || 0,
            N()
        }
        ;
        return i({
            getData: I
        }),
        ye( () => {
            I()
        }
        ),
        (x, z) => {
            const S = H("van-col")
              , M = H("van-row")
              , A = H("van-icon");
            return n(),
            a("div", yv, [t("div", $v, [t("div", Tv, [(n(!0),
            a(R, null, B(m.value, (D, W) => (n(),
            a("div", {
                key: W,
                class: G({
                    active: _.value == W
                }),
                onClick: X => k(W)
            }, e(D), 11, Cv))), 128))]), t("div", wv, e(x.$t("trendDesc1")), 1), l.value ? (n(),
            a("div", Lv, [t("div", null, e(x.$t("trendDesc3")), 1), t("div", Nv, [(n(!0),
            a(R, null, B(l.value.list, (D, W) => (n(),
            a("div", {
                key: "2" + W
            }, e(D), 1))), 128))])])) : C("v-if", !0), g.value ? (n(),
            a("div", zv, [t("div", null, e(x.$t("trendDesc4")), 1), t("div", Iv, [(n(!0),
            a(R, null, B(g.value.list, (D, W) => (n(),
            a("div", {
                key: "4" + W
            }, e(D), 1))), 128))])])) : C("v-if", !0), b.value ? (n(),
            a("div", xv, [t("div", null, e(x.$t("trendDesc5")), 1), t("div", Sv, [(n(!0),
            a(R, null, B(b.value.list, (D, W) => (n(),
            a("div", {
                key: "5" + W
            }, e(D), 1))), 128))])])) : C("v-if", !0), r.value ? (n(),
            a("div", Rv, [t("div", null, e(x.$t("trendDesc6")), 1), t("div", Gv, [(n(!0),
            a(R, null, B(r.value.list, (D, W) => (n(),
            a("div", {
                key: "3" + W
            }, e(D), 1))), 128))])])) : C("v-if", !0)]), t("div", Bv, [L(M, null, {
                default: P( () => [L(S, {
                    span: "9"
                }, {
                    default: P( () => [q(e(x.$t("betIssue")), 1)]),
                    _: 1
                }), L(S, {
                    span: "15"
                }, {
                    default: P( () => [q(e(x.$t("number")), 1)]),
                    _: 1
                })]),
                _: 1
            })]), t("div", Mv, [p.value.length ? (n(!0),
            a(R, {
                key: 0
            }, B(p.value, (D, W) => (n(),
            a("div", {
                key: W,
                IssueNumber: D.issueNumber,
                Number: D.number,
                Colour: D.colour,
                rowId: D.rowId
            }, [L(M, null, {
                default: P( () => [L(S, {
                    span: "9"
                }, {
                    default: P( () => [t("div", Pv, e(D.issueNumber), 1)]),
                    _: 2
                }, 1024), L(S, {
                    span: "15"
                }, {
                    default: P( () => [t("div", Dv, [t("canvas", {
                        canvas: "",
                        id: "myCanvas" + D.rowId,
                        ref_for: !0,
                        ref: "canvas",
                        class: "line-canvas"
                    }, null, 8, Ov), (n(),
                    a(R, null, B(10, X => t("div", {
                        class: G(["Trend__C-body2-Num-item", {
                            action: Number(D.number) == X - 1
                        }]),
                        key: X
                    }, e(X - 1), 3)), 64)), t("div", {
                        class: G(["Trend__C-body2-Num-BS", {
                            isB: Number(D.number) > 4
                        }])
                    }, e(Number(D.number) > 4 ? "H" : "L"), 3), t("div", {
                        class: G(["Trend__C-body2-Num-OE", {
                            isE: Number(D.number) % 2
                        }])
                    }, e(Number(D.number) % 2 ? "O" : "E"), 3)])]),
                    _: 2
                }, 1024)]),
                _: 2
            }, 1024)], 8, Av))), 128)) : (n(),
            a("div", qv, [L(ge)]))]), p.value.length ? (n(),
            a("div", jv, [t("div", {
                class: G(["Trend__C-foot-previous", {
                    disabled: T.value <= 1
                }]),
                onClick: $
            }, [L(A, {
                name: "arrow-left",
                class: "Trend__C-icon",
                size: "20"
            })], 2), t("div", Hv, e(T.value) + "/" + e(f.value), 1), t("div", {
                class: G(["Trend__C-foot-next", {
                    disabled: T.value >= f.value
                }]),
                onClick: h
            }, [L(A, {
                name: "arrow",
                class: "Trend__C-icon",
                size: "20"
            })], 2)])) : C("v-if", !0)])
        }
    }
});
const Ev = V(Wv, [["__scopeId", "data-v-9d93d892"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/Home/AllLotteryGames/FD/Trend.vue"]])
  , Fv = {
    class: "MyGameRecordList__C"
}
  , Vv = ["onClick"]
  , Uv = {
    class: "MyGameRecordList__C-item-m"
}
  , Kv = {
    class: "MyGameRecordList__C-item-m-top"
}
  , Xv = {
    class: "MyGameRecordList__C-item-m-bottom"
}
  , Qv = {
    key: 0,
    class: "MyGameRecordList__C-detail"
}
  , Zv = {
    class: "MyGameRecordList__C-detail-text"
}
  , Yv = {
    key: 0,
    class: "MyGameRecordList__C-detail-line"
}
  , Jv = ["onClick"]
  , t1 = {
    class: "MyGameRecordList__C-detail-line"
}
  , e1 = {
    class: "MyGameRecordList__C-detail-line"
}
  , i1 = {
    class: "MyGameRecordList__C-detail-line"
}
  , n1 = {
    class: "MyGameRecordList__C-detail-line"
}
  , a1 = {
    class: "red"
}
  , o1 = {
    class: "MyGameRecordList__C-detail-line"
}
  , s1 = {
    class: "MyGameRecordList__C-detail-line"
}
  , l1 = {
    key: 0,
    class: "numList"
}
  , c1 = {
    key: 1
}
  , r1 = {
    class: "MyGameRecordList__C-detail-line"
}
  , u1 = {
    class: "line1"
}
  , d1 = {
    class: "MyGameRecordList__C-detail-line"
}
  , p1 = {
    key: 1
}
  , g1 = {
    class: "MyGameRecordList__C-detail-line"
}
  , m1 = {
    key: 1
}
  , b1 = {
    class: "MyGameRecordList__C-detail-line"
}
  , _1 = F({
    __name: "MayrecordList",
    props: {
        mayrecord: {
            type: Array,
            required: !0
        }
    },
    setup(s) {
        const {t: i} = bt()
          , o = v(-1)
          , c = r => ["", "A", "B", "C", "D", "E"][r]
          , p = r => {
            switch (r) {
            case "L":
                return i("k3Small");
            case "O":
                return i("k3Odd");
            case "E":
                return i("k3Even");
            case "H":
                return i("k3Big");
            default:
                return r
            }
        }
          , b = r => {
            o.value == r ? o.value = -1 : o.value = r
        }
          , l = r => {
            switch (r) {
            case "E":
                return "Even";
            case "O":
                return "Odd";
            case "H":
                return "Big";
            case "L":
                return "Small";
            default:
                return r
            }
        }
        ;
        return (r, g) => {
            const u = H("svg-icon");
            return n(),
            a("div", Fv, [(n(!0),
            a(R, null, B(r.mayrecord, (m, _) => (n(),
            a(R, {
                key: _
            }, [t("div", {
                class: "MyGameRecordList__C-item",
                onClick: Jt(T => b(_), ["stop", "prevent"])
            }, [t("div", {
                class: G(["MyGameRecordList__C-item-l", ["MyGameRecordList__C-item-l-" + m.selectType]])
            }, e(l(m.selectType)), 3), t("div", Uv, [t("div", Kv, e(m.issueNumber), 1), t("div", Xv, e(m.addTime), 1)]), m.profitAmount ? (n(),
            a("div", {
                key: 0,
                class: G(["MyGameRecordList__C-item-r", {
                    success: m.state
                }])
            }, [m.profitAmount ? (n(),
            a("div", {
                key: 0,
                class: G({
                    success: m.state
                })
            }, e(m.state ? r.$t("success") : r.$t("fail")), 3)) : C("v-if", !0), t("span", null, e(`${m.state ? "+" : "-"}${d(zt)(m.profitAmount)}`), 1)], 2)) : C("v-if", !0)], 8, Vv), _ == o.value ? (n(),
            a("div", Qv, [t("div", Zv, e(r.$t("detailMay")), 1), m.orderNumber ? (n(),
            a("div", Yv, [q(e(r.$t("orderNoMay")) + " ", 1), t("div", {
                onClick: T => d(Ve)(m.orderNumber)
            }, [q(e(m.orderNumber) + " ", 1), L(u, {
                name: "copy"
            })], 8, Jv)])) : C("v-if", !0), t("div", t1, [q(e(r.$t("issueMay")) + " ", 1), t("div", null, e(m.issueNumber), 1)]), t("div", e1, [q(e(r.$t("amountMay")) + " ", 1), t("div", null, e(d(zt)(m.amount)), 1)]), t("div", i1, [q(e(r.$t("numMay")) + " ", 1), t("div", null, e(m.betCount), 1)]), t("div", n1, [q(e(r.$t("afterTaxAmount")) + " ", 1), t("div", a1, e(d(zt)(m.realAmount)), 1)]), t("div", o1, [q(e(r.$t("tax")) + " ", 1), t("div", null, e(d(zt)(m.fee)), 1)]), t("div", s1, [q(e(r.$t("resultMay")) + " ", 1), m.premium ? (n(),
            a("div", l1, [(n(!0),
            a(R, null, B(m.premium, (T, f) => (n(),
            a("div", {
                key: f
            }, e(T), 1))), 128))])) : (n(),
            a("div", c1, "--"))]), t("div", r1, [q(e(r.$t("selectMay")) + " ", 1), t("div", u1, [t("div", null, e(c(m.gameType)), 1), (n(!0),
            a(R, null, B(m.selectType.split("|"), (T, f) => (n(),
            a("div", {
                class: "num",
                key: f
            }, e(p(T)), 1))), 128))])]), t("div", d1, [q(e(r.$t("statusMay")) + " ", 1), m.state != 2 ? (n(),
            a("div", {
                key: 0,
                class: G([m.state ? "green" : "red"])
            }, e(m.state ? r.$t("success") : r.$t("fail")), 3)) : (n(),
            a("div", p1, e(r.$t("unsettled")), 1))]), t("div", g1, [q(e(r.$t("winOrLose")) + " ", 1), m.state != 2 ? (n(),
            a("div", {
                key: 0,
                class: G([m.state ? "green" : "red"])
            }, e(`${m.state ? "+" : "-"} ${d(zt)(m.profitAmount)}`), 3)) : (n(),
            a("div", m1, "--"))]), t("div", b1, [q(e(r.$t("createTime")) + " ", 1), t("div", null, e(m.addTime), 1)])])) : C("v-if", !0)], 64))), 128))])
        }
    }
});
const Ua = V(_1, [["__scopeId", "data-v-8bb41fd5"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/Home/AllLotteryGames/FD/MayrecordList.vue"]])
  , v1 = {
    class: "MyGameRecord__C"
}
  , k1 = {
    key: 0,
    class: "MyGameRecord__C-head"
}
  , h1 = {
    class: "MyGameRecord__C-body"
}
  , f1 = {
    key: 1,
    class: "MyGameRecord__C-body-empty"
}
  , y1 = {
    key: 1,
    class: "MyGameRecord__C-foot"
}
  , $1 = {
    class: "MyGameRecord__C-foot-page"
}
  , T1 = F({
    __name: "MyGameRecord",
    props: {
        typeid: {
            type: Number,
            required: !0
        },
        goPathName: {
            type: String,
            required: !0
        },
        hasHead: {
            type: Boolean,
            required: !0,
            default: !0
        }
    },
    setup(s, {expose: i}) {
        const o = s
          , c = st()
          , p = v(4)
          , b = v(20)
          , l = v(1)
          , r = v([])
          , g = T => {
            c.push({
                name: T
            })
        }
          , u = () => {
            l.value--,
            _()
        }
          , m = () => {
            l.value++,
            _()
        }
          , _ = async (T=!1) => {
            if (o.typeid == null)
                return;
            T && (l.value = 1);
            const f = await nt(Ca({
                pageSize: b.value,
                pageNo: l.value,
                typeId: o.typeid
            }));
            r.value = (f == null ? void 0 : f.data.list) || [],
            p.value = (f == null ? void 0 : f.data.totalPage) || 0
        }
        ;
        return i({
            getData: _
        }),
        ye( () => {
            _()
        }
        ),
        (T, f) => {
            const N = H("svg-icon")
              , k = H("van-icon");
            return n(),
            a("div", v1, [T.hasHead ? (n(),
            a("div", k1, [t("div", {
                class: "MyGameRecord__C-head-moreB",
                onClick: f[0] || (f[0] = y => g(T.goPathName))
            }, [q(e(T.$t("more")) + " ", 1), L(N, {
                name: "rightCircle"
            })])])) : C("v-if", !0), t("div", h1, [r.value.length ? (n(),
            J(Ua, {
                key: 0,
                mayrecord: r.value
            }, null, 8, ["mayrecord"])) : (n(),
            a("div", f1, [L(ge)]))]), r.value.length ? (n(),
            a("div", y1, [t("div", {
                class: G(["MyGameRecord__C-foot-previous", {
                    disabled: l.value <= 1
                }]),
                onClick: u
            }, [L(k, {
                name: "arrow-left",
                class: "MyGameRecord__C-icon",
                size: "20"
            })], 2), t("div", $1, e(l.value) + "/" + e(p.value), 1), t("div", {
                class: G(["MyGameRecord__C-foot-next", {
                    disabled: l.value >= p.value
                }]),
                onClick: m
            }, [L(k, {
                name: "arrow",
                class: "MyGameRecord__C-icon",
                size: "20"
            })], 2)])) : C("v-if", !0)])
        }
    }
});
const Ka = V(T1, [["__scopeId", "data-v-36ddca8e"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/Home/AllLotteryGames/FD/MyGameRecord.vue"]])
  , C1 = s => (wt("data-v-f388b770"),
s = s(),
Lt(),
s)
  , w1 = {
    class: "FDP__C"
}
  , L1 = {
    class: "FDP__C-text"
}
  , N1 = {
    class: "FDP__C-list"
}
  , z1 = {
    class: "num"
}
  , I1 = {
    class: "letter"
}
  , x1 = C1( () => t("div", {
    class: "FDP__C-symbol"
}, "=", -1))
  , S1 = {
    class: "FDP__C-sum"
}
  , R1 = F({
    __name: "premium",
    props: {
        sumCount: {
            type: Number,
            default: 0
        },
        premium: {
            type: String,
            default: "00000"
        }
    },
    setup(s) {
        const i = s
          , o = Q( () => [...i.premium])
          , c = v(["A", "B", "C", "D", "E"]);
        return (p, b) => (n(),
        a("div", w1, [t("div", L1, e(p.$t("betResult")), 1), t("div", N1, [(n(!0),
        a(R, null, B(o.value, (l, r) => (n(),
        a("div", {
            key: r
        }, [t("div", z1, e(l), 1), t("div", I1, e(c.value[r]), 1)]))), 128))]), x1, t("div", S1, e(s.sumCount), 1)]))
    }
});
const G1 = V(R1, [["__scopeId", "data-v-f388b770"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/Home/AllLotteryGames/FD/premium.vue"]])
  , B1 = s => (wt("data-v-e05c7c66"),
s = s(),
Lt(),
s)
  , M1 = {
    key: 1,
    class: "WinningTip__C-body-l1"
}
  , A1 = {
    class: "WinningTip__C-body-l2"
}
  , P1 = {
    class: "line1"
}
  , D1 = {
    class: "title"
}
  , O1 = {
    class: "num"
}
  , q1 = B1( () => t("div", {
    class: "title sum"
}, "SUM", -1))
  , j1 = {
    class: "num"
}
  , H1 = {
    class: "WinningTip__C-body-l3"
}
  , W1 = {
    key: 0,
    class: "isLose"
}
  , E1 = {
    class: "head"
}
  , F1 = {
    class: "bonus"
}
  , V1 = {
    class: "gameDetail"
}
  , U1 = {
    class: "WinningTip__C-body-l4"
}
  , K1 = ["onClick"]
  , X1 = F({
    __name: "WinningTips",
    setup(s, {expose: i}) {
        const o = Q( () => b.value[0] ? b.value[0].state == 0 : !1)
          , c = Q( () => b.value[0] || {})
          , p = v(!1)
          , b = v([])
          , l = v(["A", "B", "C", "D", "E", "SUM"]);
        let r = v();
        const g = () => {
            clearTimeout(r.value),
            b.value.shift(),
            p.value && b.value.length && (r.value = setTimeout( () => {
                g()
            }
            , 1e3 * 3))
        }
          , u = () => {
            p.value = !p.value,
            p.value ? r.value = setTimeout( () => {
                g()
            }
            , 1e3 * 3) : clearTimeout(r.value)
        }
          , m = T => {
            T.list = T.premium.split(""),
            T.sum = T.sumCount,
            b.value.push(T),
            p.value && (r.value = setTimeout( () => {
                g()
            }
            , 1e3 * 3))
        }
          , _ = () => {
            b.value = []
        }
        ;
        return i({
            showMark: m
        }),
        (T, f) => {
            const N = H("van-icon");
            return dt((n(),
            a("div", {
                class: "WinningTip__C",
                onClick: g
            }, [t("div", {
                class: G(["WinningTip__C-body", {
                    isL: o.value
                }])
            }, [o.value ? (n(),
            a("div", {
                key: 0,
                class: G(["WinningTip__C-body-l1", {
                    isL: o.value
                }])
            }, e(T.$t("k3WarningTip1")), 3)) : (n(),
            a("div", M1, e(T.$t("k3WarningTip2")), 1)), t("div", A1, [q(e(T.$t("betResult")) + " ", 1), t("div", P1, [(n(!0),
            a(R, null, B(c.value.list, (k, y) => (n(),
            a("div", {
                key: y
            }, [t("div", D1, e(l.value[y]), 1), t("div", O1, e(k), 1)]))), 128)), t("div", null, [q1, t("div", j1, e(c.value.sum), 1)])])]), t("div", H1, [o.value ? (n(),
            a("div", W1, e(T.$t("k3WarningTip3")), 1)) : (n(),
            a(R, {
                key: 1
            }, [t("div", E1, e(T.$t("k3WarningTip4")), 1), t("div", F1, e(d(zt)(Number(c.value.winAmount))), 1)], 64)), t("div", V1, e(T.$t("k3WarningTip5")) + e(c.value.typeName) + " " + e(c.value.issueNumber), 1)]), t("div", U1, [t("div", {
                class: G(["acitveBtn", {
                    active: p.value
                }]),
                onClick: Jt(u, ["stop"])
            }, null, 10, K1), q(" " + e(T.$t("autoShutOff3s")), 1)]), t("div", {
                class: "closeBtn",
                onClick: _
            }), dt(L(N, {
                name: "arrow",
                color: "#fff",
                size: "30px",
                class: "arrowBtn",
                onClick: Jt(g, ["stop"])
            }, null, 8, ["onClick"]), [[Yt, b.value.length > 1]])], 2)], 512)), [[Yt, b.value.length]])
        }
    }
});
const Q1 = V(X1, [["__scopeId", "data-v-e05c7c66"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/Home/AllLotteryGames/FD/WinningTips.vue"]])
  , Z1 = F({
    __name: "ChangLong",
    setup(s) {
        const i = st()
          , {isAlowGame: o} = ae()
          , c = async () => {
            o("", () => {
                i.push({
                    name: "AllLotteryGames-ChangLong"
                })
            }
            )
        }
        ;
        return (p, b) => (n(),
        a("div", {
            class: "changlongEnter changlong",
            onClick: c
        }))
    }
});
const Hi = V(Z1, [["__scopeId", "data-v-0ac3de13"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/common/ChangLong.vue"]])
  , Y1 = "/assets/mp3/di1-0f3d86cb.mp3"
  , J1 = "/assets/mp3/di2-ad9aa8fb.mp3"
  , tk = ["muted"]
  , ek = t("source", {
    src: Y1,
    type: "audio/mpeg"
}, null, -1)
  , ik = [ek]
  , nk = ["muted"]
  , ak = t("source", {
    src: J1,
    type: "audio/mpeg"
}, null, -1)
  , ok = [ak]
  , sk = F({
    __name: "audio",
    setup(s) {
        const i = v(!1);
        Mt( () => ve().visibility, c => {
            c === 0 ? i.value = !0 : setTimeout( () => {
                i.value = !1
            }
            , 500)
        }
        );
        const o = () => {
            i.value = !0,
            ie( () => {
                const c = document.getElementById("voice1")
                  , p = document.getElementById("voice2");
                c.play(),
                p.play(),
                c.pause(),
                p.pause(),
                i.value = !1,
                document.removeEventListener("touchstart", o)
            }
            )
        }
        ;
        return Tt( () => {
            document.addEventListener("touchstart", o)
        }
        ),
        (c, p) => (n(),
        a(R, null, [t("audio", {
            id: "voice1",
            muted: i.value
        }, ik, 8, tk), t("audio", {
            id: "voice2",
            muted: i.value
        }, ok, 8, nk)], 64))
    }
})
  , Wi = V(sk, [["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/Home/AllLotteryGames/WinGo/audio.vue"]])
  , lk = {
    class: "FD__C"
}
  , ck = {
    class: "FD__C-head-more"
}
  , rk = F({
    __name: "index",
    setup(s) {
        const i = {
            GameRecord: fv,
            Trend: Ev,
            MyGameRecord: Ka
        }
          , o = v()
          , c = v()
          , p = v()
          , b = v()
          , l = v(!1)
          , r = v("GameRecord")
          , g = st()
          , u = $e();
        let m = qt([]);
        const _ = v(0)
          , T = v(localStorage.getItem("volumeShow") || "1")
          , f = v(!1)
          , N = v(null)
          , k = v({
            gameNo: "loading",
            currentTime: "",
            beginTime: "",
            passTime: 180,
            time1: 0,
            time2: 0,
            time3: 0,
            time4: 0
        })
          , y = v(5)
          , $ = v("")
          , h = v(!1)
          , I = v(null)
          , w = v("00000")
          , x = v(0)
          , z = Q( () => u.fiveD[_.value] || {})
          , S = Be()
          , M = Q( () => S.getIsShowLotteryDragon)
          , D = Xe().query.typeId;
        Tt( () => {
            ht()
        }
        ),
        Ee( () => {
            clearInterval(N.value),
            yt.value.forEach(Z => {
                clearInterval(Z)
            }
            ),
            $t.value && clearTimeout($t.value)
        }
        ),
        Mt( () => ve().visibility, Z => {
            Z === 0 ? clearInterval(N.value) : ht(_.value)
        }
        );
        const W = () => {
            g.go(-1),
            sessionStorage.setItem("clickedGameType", "lottery")
        }
          , X = () => {
            T.value == "1" ? T.value = "2" : T.value = "1",
            localStorage.setItem("volumeShow", T.value)
        }
          , rt = Z => {
            g.push({
                name: Z
            })
        }
          , ht = async (Z=null) => {
            await u.get5DData(),
            m = u.get5D;
            const tt = m.findIndex(O => O.typeID == D);
            I.value == null && !D ? at(0) : at(Z ?? tt)
        }
          , lt = async (Z, tt=!1) => {
            const [O,it] = await ne($s({
                typeId: Z
            }));
            w.value = it.premium,
            x.value = it.sumCount,
            tt && b.value.animationShow()
        }
          , at = Z => {
            u.get5DData(),
            _.value = Z,
            I.value = m[Z].typeID,
            Y(I.value),
            ie( () => {
                o.value.getData(I.value)
            }
            )
        }
          , Y = async (Z, tt=!1) => {
            lt(Z, tt);
            const [O,it] = await ne(ys({
                typeId: Z
            }));
            k.value.gameNo = it.issueNumber,
            k.value.currentTime = it.serviceTime.replace(/-/g, "/"),
            k.value.beginTime = it.startTime.replace(/-/g, "/"),
            _t()
        }
          , _t = () => {
            if (!m.length)
                return;
            var Z = new Date(k.value.currentTime).getTime()
              , tt = new Date(k.value.beginTime).getTime();
            let O = (Z - tt) / 1e3
              , it = m[_.value];
            if (O > it.intervalM * 60 && (O = it.intervalM * 60),
            k.value.passTime = it.intervalM * 60 - O,
            k.value.passTime < 0) {
                $.value = "An error occurred, please contact customer service。The game time is " + it.intervalM + " minutes,start time is " + k.value.beginTime + ",current time is" + k.value.currentTime + "!",
                f.value = !0;
                return
            }
            Gt()
        }
          , Gt = () => {
            clearInterval(N.value),
            jt(!1),
            N.value = setInterval(function() {
                jt()
            }, 1e3)
        }
          , jt = (Z=!0) => {
            if (k.value.passTime <= y.value && (h.value = !1),
            T.value == "1" && (k.value.passTime <= y.value && k.value.passTime > 1 ? gt(1) : k.value.passTime == 1 && gt(2)),
            k.value.passTime > 0) {
                let tt = k.value.passTime;
                k.value.time2 = Math.floor(tt / 60),
                k.value.time3 = Math.floor(tt % 60 / 10),
                k.value.time4 = Math.floor(tt % 10),
                k.value.passTime--
            } else
                clearInterval(N.value),
                Z && Dt()
        }
          , gt = (Z=1) => {
            const tt = document.getElementById(`voice${Z}`);
            tt && (tt.currentTime = 0,
            tt.play())
        }
          , Dt = () => {
            Y(I.value, !0),
            p.value.getWinsUserAmount(!1),
            o.value.getData(!0)
        }
          , Vt = v({})
          , yt = v([])
          , Ct = Z => {
            if (p.value.getWinsUserAmount(!1),
            o.value.getData(),
            Vt.value[Z])
                return;
            Vt.value[Z] = !0;
            const {time1: tt, time2: O, time3: it, time4: ft} = k.value
              , Bt = (tt * 10 * 60 + O * 60 + it * 10 + ft) * 1e3;
            yt.value[z.value.intervalM] = setTimeout( () => {
                ot(Z)
            }
            , Bt)
        }
          , Nt = Z => {
            l.value = Z
        }
          , $t = v(null)
          , ot = async Z => {
            const [tt,O] = await ne(Ts({
                issueNumber: Z
            }));
            if (O.data)
                if (O.data.state != 2)
                    c.value.showMark(O.data),
                    delete Vt.value[Z];
                else {
                    $t.value = setTimeout( () => {
                        ot(Z)
                    }
                    , 2e3);
                    return
                }
        }
        ;
        return (Z, tt) => {
            const O = H("NavBar");
            return n(),
            a("div", lk, [L(O, {
                "left-arrow": "",
                onClickLeft: W,
                class: "main",
                headLogo: !0
            }, {
                right: P( () => [t("div", ck, [t("div", {
                    onClick: tt[0] || (tt[0] = it => rt("CustomerService"))
                }), t("div", {
                    class: G({
                        disableVoice: T.value == "2"
                    }),
                    onClick: X
                }, null, 2)])]),
                _: 1
            }), C(" 钱包余额 "), L(Di, {
                ref_key: "WallteRef",
                ref: p
            }, null, 512), L(Pi, {
                key: "5d"
            }), C(" 游戏类型 "), L(Oi, {
                gameList: d(m),
                currentGameIndex: _.value,
                onChangeGame: at
            }, null, 8, ["gameList", "currentGameIndex"]), L(G1, {
                premium: w.value,
                sumCount: x.value
            }, null, 8, ["premium", "sumCount"]), C(" 游戏开始时间倒计时 "), L(N_, {
                ref_key: "tiemLeftRef",
                ref: b,
                currentInfo: k.value,
                premium: w.value,
                currentGame: z.value
            }, null, 8, ["currentInfo", "premium", "currentGame"]), C(" 投注表 "), L(sv, {
                currentInfo: k.value,
                currentGame: z.value,
                VoiceType: T.value,
                typeid: I.value,
                onBetting: Ct,
                onChangeBettingP: Nt
            }, null, 8, ["currentInfo", "currentGame", "VoiceType", "typeid"]), C(" 记录导航 "), L(ji, {
                record: r.value,
                onChangeC: tt[1] || (tt[1] = it => r.value = it)
            }, null, 8, ["record"]), C(" 动态展示对应的组件 "), (n(),
            J(Qe, null, [(n(),
            J(We(i[r.value]), {
                ref_key: "RecordComponent",
                ref: o,
                typeid: I.value,
                EmerdApi: d(wa),
                goPathName: "AllLotteryGames-BettingRecord5D"
            }, null, 8, ["typeid", "EmerdApi"]))], 1024)), C(" 弹窗组件 "), L(Ge, {
                show: f.value,
                onConfirm: tt[2] || (tt[2] = it => rt("/login"))
            }, {
                content: P( () => [t("div", null, e($.value), 1)]),
                _: 1
            }, 8, ["show"]), C(" 中奖提示组件 "), L(Q1, {
                ref_key: "WinningTipsRef",
                ref: c
            }, null, 512), M.value ? (n(),
            J(Hi, {
                key: 0
            })) : C("v-if", !0), L(Wi)])
        }
    }
});
const uk = V(rk, [["__scopeId", "data-v-4f526022"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/views/home/AllLotteryGames/5D/index.vue"]])
  , SB = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: uk
}, Symbol.toStringTag, {
    value: "Module"
}))
  , dk = {
    class: "BettingRecord5D__C"
}
  , pk = {
    class: "BettingRecord5D__C-head"
}
  , gk = {
    class: "BettingRecord5D__C-nav"
}
  , mk = ["innerHTML"]
  , bk = {
    class: "BettingRecord5D__C-list"
}
  , _k = {
    key: 0,
    class: "BettingRecord5D__C-foot"
}
  , vk = {
    class: "BettingRecord5D__C-foot-page"
}
  , kk = F({
    __name: "index",
    setup(s) {
        const i = st()
          , o = $e()
          , c = v(_d)
          , p = v([])
          , b = v(0)
          , l = v(1)
          , r = v(4)
          , g = k => {
            u.value = k.name,
            l.value = 1,
            m()
        }
          , u = v(0)
          , m = async () => {
            const k = await nt(Ca({
                pageSize: 20,
                pageNo: l.value,
                typeId: u.value
            }));
            p.value = (k == null ? void 0 : k.data.list) || [],
            r.value = (k == null ? void 0 : k.data.totalPage) || 0
        }
          , _ = async () => {
            await o.get5DData(),
            c.value = o.get5D,
            u.value = c.value[0].typeID,
            await m()
        }
        ;
        function T() {
            i.go(-1)
        }
        const f = () => {
            l.value--,
            m()
        }
          , N = () => {
            l.value++,
            m()
        }
        ;
        return Tt( () => {
            _()
        }
        ),
        (k, y) => {
            const $ = H("NavBar")
              , h = H("van-tab")
              , I = H("van-tabs")
              , w = H("van-icon");
            return n(),
            a("div", dk, [t("div", pk, [L($, {
                "left-arrow": "",
                onClickLeft: T,
                class: "main",
                title: "5D Lotre"
            })]), t("div", gk, [L(I, {
                active: b.value,
                "onUpdate:active": y[0] || (y[0] = x => b.value = x),
                onClickTab: g
            }, {
                default: P( () => [(n(!0),
                a(R, null, B(c.value, (x, z) => (n(),
                J(h, {
                    key: z,
                    name: x.typeID
                }, {
                    title: P( () => [t("div", {
                        innerHTML: x.typeName.replace(/<br ?\/?>/, "")
                    }, null, 8, mk)]),
                    _: 2
                }, 1032, ["name"]))), 128))]),
                _: 1
            }, 8, ["active"])]), t("div", bk, [L(Ua, {
                mayrecord: p.value
            }, null, 8, ["mayrecord"])]), p.value.length ? (n(),
            a("div", _k, [t("div", {
                class: G(["BettingRecord5D__C-foot-previous", {
                    disabled: l.value <= 1
                }]),
                onClick: f
            }, [L(w, {
                name: "arrow-left",
                class: "BettingRecord5D__C-icon",
                size: "20"
            })], 2), t("div", vk, e(l.value) + "/" + e(r.value), 1), t("div", {
                class: G(["BettingRecord5D__C-foot-next", {
                    disabled: l.value >= r.value
                }]),
                onClick: N
            }, [L(w, {
                name: "arrow",
                class: "BettingRecord5D__C-icon",
                size: "20"
            })], 2)])) : C("v-if", !0)])
        }
    }
});
const hk = V(kk, [["__scopeId", "data-v-8ab0e403"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/views/home/AllLotteryGames/BettingRecord5D/index.vue"]])
  , RB = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: hk
}, Symbol.toStringTag, {
    value: "Module"
}))
  , fk = {
    class: "MyGameRecordList__C"
}
  , yk = ["onClick"]
  , $k = {
    class: "MyGameRecordList__C-item-m"
}
  , Tk = {
    class: "MyGameRecordList__C-item-m-top"
}
  , Ck = {
    class: "MyGameRecordList__C-item-m-bottom"
}
  , wk = {
    key: 0,
    class: "MyGameRecordList__C-detail"
}
  , Lk = {
    class: "MyGameRecordList__C-detail-text"
}
  , Nk = {
    key: 0,
    class: "MyGameRecordList__C-detail-line"
}
  , zk = ["onClick"]
  , Ik = {
    class: "MyGameRecordList__C-detail-line"
}
  , xk = {
    class: "MyGameRecordList__C-detail-line"
}
  , Sk = {
    class: "MyGameRecordList__C-detail-line"
}
  , Rk = {
    class: "MyGameRecordList__C-detail-line"
}
  , Gk = {
    class: "red"
}
  , Bk = {
    class: "MyGameRecordList__C-detail-line"
}
  , Mk = {
    class: "MyGameRecordList__C-detail-line"
}
  , Ak = {
    key: 0,
    class: "numList"
}
  , Pk = {
    key: 1
}
  , Dk = {
    class: "MyGameRecordList__C-detail-line noLine"
}
  , Ok = {
    key: 0,
    class: "line1"
}
  , qk = {
    key: 1,
    class: "line1"
}
  , jk = {
    class: ""
}
  , Hk = {
    class: ""
}
  , Wk = {
    key: 2,
    class: "line1"
}
  , Ek = {
    class: ""
}
  , Fk = {
    key: 1,
    class: "btn actionBtn"
}
  , Vk = {
    key: 3,
    class: "line1"
}
  , Uk = {
    class: ""
}
  , Kk = {
    key: 1,
    class: "actionBtn"
}
  , Xk = {
    class: ""
}
  , Qk = {
    class: "MyGameRecordList__C-detail-line"
}
  , Zk = {
    key: 1
}
  , Yk = {
    class: "MyGameRecordList__C-detail-line"
}
  , Jk = {
    key: 1
}
  , th = {
    class: "MyGameRecordList__C-detail-line"
}
  , eh = F({
    __name: "MayrecordList",
    props: {
        mayrecord: {
            type: Array,
            required: !0
        }
    },
    setup(s) {
        const {t: i} = bt()
          , o = v(-1)
          , c = r => {
            switch (r) {
            case "H":
                return i("k3Big");
            case "L":
                return i("k3Small");
            case "O":
                return i("k3Odd");
            case "E":
                return i("k3Even");
            default:
                return r
            }
        }
          , p = r => {
            o.value == r ? o.value = -1 : o.value = r
        }
          , b = r => {
            var g, u, m;
            if (r.gameType == "3") {
                if (r.selectType == "|AAA|")
                    return "3=";
                if (r.oneList.length)
                    return r.oneList[0]
            }
            if (r.gameType == "4")
                return r.selectType == "|ABC|" ? "3≠" : r.threeList.length ? `${r.threeList.join("")}` : `${r.oneList.join("")}`;
            if ((g = r.towList) != null && g.length)
                return r.towList[0];
            if ((u = r.towListArr) != null && u.length)
                return r.towListArr[0];
            if ((m = r.oneList) != null && m.length)
                switch (r.oneList[0]) {
                case "H":
                    return "Big";
                case "L":
                    return "Small";
                case "O":
                    return "Odd";
                case "E":
                    return "Even";
                default:
                    return r.oneList[0]
                }
        }
          , l = r => {
            var g, u;
            if ((g = r.towList) != null && g.length)
                return "num";
            if ((u = r.oneList) != null && u.length)
                return r.oneList[0].length > 2 ? "num" : r.oneList[0]
        }
        ;
        return (r, g) => {
            const u = H("svg-icon");
            return n(),
            a("div", fk, [(n(!0),
            a(R, null, B(r.mayrecord, (m, _) => (n(),
            a(R, {
                key: _
            }, [t("div", {
                class: "MyGameRecordList__C-item",
                onClick: Jt(T => p(_), ["stop", "prevent"])
            }, [t("div", {
                class: G(["MyGameRecordList__C-item-l", ["MyGameRecordList__C-item-l-" + l(m)]])
            }, e(b(m)), 3), t("div", $k, [t("div", Tk, e(m.issueNumber), 1), t("div", Ck, e(m.addTime), 1)]), m.profitAmount ? (n(),
            a("div", {
                key: 0,
                class: G(["MyGameRecordList__C-item-r", {
                    success: m.state
                }])
            }, [m.profitAmount ? (n(),
            a("div", {
                key: 0,
                class: G({
                    success: m.state
                })
            }, e(m.state ? r.$t("success") : r.$t("fail")), 3)) : C("v-if", !0), t("span", null, e(`${m.state ? "+" : "-"}${d(zt)(m.profitAmount)}`), 1)], 2)) : C("v-if", !0)], 8, yk), _ == o.value ? (n(),
            a("div", wk, [t("div", Lk, e(r.$t("detailMay")), 1), m.orderNumber ? (n(),
            a("div", Nk, [q(e(r.$t("orderNoMay")) + " ", 1), t("div", {
                onClick: T => d(Ve)(m.orderNumber)
            }, [q(e(m.orderNumber) + " ", 1), L(u, {
                name: "copy"
            })], 8, zk)])) : C("v-if", !0), t("div", Ik, [q(e(r.$t("issueMay")) + " ", 1), t("div", null, e(m.issueNumber), 1)]), t("div", xk, [q(e(r.$t("amountMay")) + " ", 1), t("div", null, e(d(zt)(m.amount)), 1)]), t("div", Sk, [q(e(r.$t("numMay")) + " ", 1), t("div", null, e(m.betCount), 1)]), t("div", Rk, [q(e(r.$t("afterTaxAmount")) + " ", 1), t("div", Gk, e(d(zt)(m.realAmount)), 1)]), t("div", Bk, [q(e(r.$t("tax")) + " ", 1), t("div", null, e(d(zt)(m.fee)), 1)]), t("div", Mk, [q(e(r.$t("resultMay")) + " ", 1), m.premium ? (n(),
            a("div", Ak, [(n(!0),
            a(R, null, B(m.premium, (T, f) => (n(),
            a("div", {
                key: f,
                class: G(["n" + T])
            }, null, 2))), 128))])) : (n(),
            a("div", Pk, "--"))]), t("div", Dk, [q(e(r.$t("selectMay")) + " ", 1), m.gameType == 1 ? (n(),
            a("div", Ok, [m.oneList.length > 0 ? (n(),
            a(R, {
                key: 0
            }, [t("span", null, e(r.$t("k3RecordDesc1")), 1), (n(!0),
            a(R, null, B(m.oneList, (T, f) => (n(),
            a("span", {
                key: f + "1",
                class: "btn"
            }, e(c(T)), 1))), 128))], 64)) : C("v-if", !0)])) : C("v-if", !0), C(" 2个相同的数字 "), m.gameType == 2 ? (n(),
            a("div", qk, [m.oneList.length > 0 ? (n(),
            a(R, {
                key: 0
            }, [t("span", jk, e(r.$t("k3RecordDesc2")), 1), (n(!0),
            a(R, null, B(m.oneList, (T, f) => (n(),
            a("span", {
                class: "btn actionViolet",
                key: f + "1"
            }, e(T), 1))), 128))], 64)) : C("v-if", !0), m.towList.length > 0 ? (n(),
            a(R, {
                key: 1
            }, [t("span", Hk, e(r.$t("k3RecordDesc3")), 1), (n(!0),
            a(R, null, B(m.towList, (T, f) => (n(),
            a("span", {
                class: "btn actionRedGreen",
                key: f + "1"
            }, e(T), 1))), 128))], 64)) : C("v-if", !0)])) : C("v-if", !0), m.gameType == 3 ? (n(),
            a("div", Wk, [m.oneList.length > 0 ? (n(),
            a(R, {
                key: 0
            }, [t("span", Ek, e(r.$t("k3RecordDesc4")), 1), (n(!0),
            a(R, null, B(m.oneList, (T, f) => (n(),
            a("span", {
                class: "btn actionViolet",
                key: f + "1"
            }, e(T), 1))), 128))], 64)) : C("v-if", !0), m.towList ? (n(),
            a("div", Fk, e(r.$t("k3RecordDesc5")), 1)) : C("v-if", !0)])) : C("v-if", !0), C(" 不同的号码 "), m.gameType == 4 ? (n(),
            a("div", Vk, [m.oneList.length > 0 ? (n(),
            a(R, {
                key: 0
            }, [t("span", Uk, e(r.$t("k3RecordDesc6")), 1), (n(!0),
            a(R, null, B(m.oneList, (T, f) => (n(),
            a("span", {
                class: "actionViolet",
                key: f + "1"
            }, e(T), 1))), 128))], 64)) : C("v-if", !0), m.towList ? (n(),
            a("div", Kk, e(r.$t("k3RecordDesc7")), 1)) : C("v-if", !0), m.threeList.length > 0 ? (n(),
            a(R, {
                key: 2
            }, [t("span", Xk, e(r.$t("k3RecordDesc8")), 1), (n(!0),
            a(R, null, B(m.threeList, (T, f) => (n(),
            a("span", {
                class: "actionViolet",
                key: f + "1"
            }, e(T), 1))), 128))], 64)) : C("v-if", !0)])) : C("v-if", !0)]), t("div", Qk, [q(e(r.$t("statusMay")) + " ", 1), m.state != 2 ? (n(),
            a("div", {
                key: 0,
                class: G([m.state ? "green" : "red"])
            }, e(m.state ? r.$t("success") : r.$t("fail")), 3)) : (n(),
            a("div", Zk, e(r.$t("k3RecordDesc9")), 1))]), t("div", Yk, [q(e(r.$t("winOrLose")) + " ", 1), m.state != 2 ? (n(),
            a("div", {
                key: 0,
                class: G([m.state ? "green" : "red"])
            }, e(`${m.state ? "+" : "-"} ${d(zt)(m.profitAmount)}`), 3)) : (n(),
            a("div", Jk, "--"))]), t("div", th, [q(e(r.$t("createTime")) + " ", 1), t("div", null, e(m.addTime), 1)])])) : C("v-if", !0)], 64))), 128))])
        }
    }
});
const Xa = V(eh, [["__scopeId", "data-v-a5ef3154"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/Home/AllLotteryGames/K3/MayrecordList.vue"]])
  , ih = {
    class: "BettingRecordK3__C"
}
  , nh = {
    class: "BettingRecordK3__C-head"
}
  , ah = {
    class: "BettingRecordK3__C-nav"
}
  , oh = ["innerHTML"]
  , sh = {
    class: "BettingRecordK3__C-list"
}
  , lh = {
    key: 0,
    class: "BettingRecordK3__C-foot"
}
  , ch = {
    class: "BettingRecordK3__C-foot-page"
}
  , rh = F({
    __name: "index",
    setup(s) {
        const i = st()
          , o = $e()
          , c = v(vd)
          , p = v([])
          , b = v(0)
          , l = v(1)
          , r = v(4)
          , g = y => {
            u.value = y.name,
            l.value = 1,
            m()
        }
          , u = v(0)
          , m = async () => {
            const y = await nt(La({
                pageSize: 20,
                pageNo: l.value,
                typeId: u.value
            }))
              , $ = (y == null ? void 0 : y.data.list) || [];
            for (let h = 0; $.length > h; h++) {
                let I = $[h].gameType.split(",")
                  , w = $[h].selectType.split(",");
                for (let x = 0; I.length > x; x++)
                    if (I[x] == "1" || I[x] == "2" || I[x] == "3")
                        $[h].gameType = "1",
                        $[h].oneList = w;
                    else if (I[x] == "5" || I[x] == "6") {
                        let z = []
                          , S = []
                          , M = [];
                        for (let A = 0; w.length > A; A++) {
                            if (w[A] == "|11|" || w[A] == "|22|" || w[A] == "|33|" || w[A] == "|44|" || w[A] == "|55|" || w[A] == "|66|") {
                                let D = w[A].split("|");
                                D.pop(),
                                D.shift(),
                                z.push(D.join())
                            }
                            if (w[A] == ":11:" || w[A] == ":22:" || w[A] == ":33:" || w[A] == ":44:" || w[A] == ":55:" || w[A] == ":66:") {
                                let D = w[A].split(":");
                                D.pop(),
                                D.shift(),
                                S.push(D.join())
                            }
                            if (w[A] == ":1:" || w[A] == ":2:" || w[A] == ":3:" || w[A] == ":4:" || w[A] == ":5:" || w[A] == ":6:") {
                                let D = w[A].split(":");
                                D.pop(),
                                D.shift(),
                                M.push(D.join())
                            }
                        }
                        $[h].gameType = "2",
                        $[h].oneList = z,
                        $[h].towList = !!_(S, M),
                        $[h].towListArr = _(S, M)
                    } else if (I[x] == "7" || I[x] == "8") {
                        let z = []
                          , S = !1;
                        for (let M = 0; w.length > M; M++) {
                            if (w[M] == "|111|" || w[M] == "|222|" || w[M] == "|333|" || w[M] == "|444|" || w[M] == "|555|" || w[M] == "|666|") {
                                let A = w[M].split("|");
                                A.pop(),
                                A.shift(),
                                z.push(A.join())
                            }
                            w[M] == "|AAA|" && (S = !0),
                            $[h].oneList = z,
                            $[h].towList = S,
                            $[h].gameType = "3"
                        }
                    } else if (I[x] == "9" || I[x] == "10" || I[x] == "4") {
                        let z = []
                          , S = !1
                          , M = [];
                        for (let A = 0; w.length > A; A++) {
                            if (w[A] == "|1|" || w[A] == "|2|" || w[A] == "|3|" || w[A] == "|4|" || w[A] == "|5|" || w[A] == "|6|") {
                                let D = w[A].split("|");
                                D.pop(),
                                D.shift(),
                                z.push(D.join())
                            }
                            if (w[A] == "|ABC|" && (S = !0),
                            w[A] == ".1." || w[A] == ".2." || w[A] == ".3." || w[A] == ".4." || w[A] == ".5." || w[A] == ".6.") {
                                let D = w[A].split(".");
                                D.pop(),
                                D.shift(),
                                M.push(D.join())
                            }
                        }
                        $[h].oneList = z,
                        $[h].towList = S,
                        $[h].threeList = M,
                        $[h].gameType = "4"
                    }
            }
            p.value = $ || [],
            r.value = (y == null ? void 0 : y.data.totalPage) || 0
        }
          , _ = (y, $) => {
            let h = [];
            for (var I = 0; y.length > I; I++) {
                let x = y[I]
                  , z = [];
                for (var w = 0; $.length > w; w++)
                    z.push($[w]);
                if (z.length > 0) {
                    let S = z.sort().join(",");
                    h.push(x + "|" + S)
                }
            }
            return h.sort()
        }
          , T = async () => {
            await o.getK3Data(),
            c.value = o.getK3,
            u.value = c.value[0].typeID,
            await m()
        }
        ;
        function f() {
            i.go(-1)
        }
        const N = () => {
            l.value--,
            m()
        }
          , k = () => {
            l.value++,
            m()
        }
        ;
        return Tt( () => {
            T()
        }
        ),
        (y, $) => {
            const h = H("NavBar")
              , I = H("van-tab")
              , w = H("van-tabs")
              , x = H("van-icon");
            return n(),
            a("div", ih, [t("div", nh, [L(h, {
                "left-arrow": "",
                onClickLeft: f,
                class: "main",
                title: "K3 Lotre"
            })]), t("div", ah, [L(w, {
                active: b.value,
                "onUpdate:active": $[0] || ($[0] = z => b.value = z),
                onClickTab: g
            }, {
                default: P( () => [(n(!0),
                a(R, null, B(c.value, (z, S) => (n(),
                J(I, {
                    key: S,
                    name: z.typeID
                }, {
                    title: P( () => [t("div", {
                        innerHTML: z.typeName.replace(/<br ?\/?>/, "")
                    }, null, 8, oh)]),
                    _: 2
                }, 1032, ["name"]))), 128))]),
                _: 1
            }, 8, ["active"])]), t("div", sh, [L(Xa, {
                mayrecord: p.value
            }, null, 8, ["mayrecord"])]), p.value.length ? (n(),
            a("div", lh, [t("div", {
                class: G(["BettingRecordK3__C-foot-previous", {
                    disabled: l.value <= 1
                }]),
                onClick: N
            }, [L(x, {
                name: "arrow-left",
                class: "BettingRecordK3__C-icon",
                size: "20"
            })], 2), t("div", ch, e(l.value) + "/" + e(r.value), 1), t("div", {
                class: G(["BettingRecordK3__C-foot-next", {
                    disabled: l.value >= r.value
                }]),
                onClick: k
            }, [L(x, {
                name: "arrow",
                class: "BettingRecordK3__C-icon",
                size: "20"
            })], 2)])) : C("v-if", !0)])
        }
    }
});
const uh = V(rh, [["__scopeId", "data-v-c228f246"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/views/home/AllLotteryGames/BettingRecordK3/index.vue"]])
  , GB = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: uh
}, Symbol.toStringTag, {
    value: "Module"
}))
  , dh = {
    class: "MyGameRecordList__C"
}
  , ph = ["onClick"]
  , gh = {
    class: "MyGameRecordList__C-item-m"
}
  , mh = {
    class: "MyGameRecordList__C-item-m-top"
}
  , bh = {
    class: "MyGameRecordList__C-item-m-bottom"
}
  , _h = {
    key: 0,
    class: "MyGameRecordList__C-detail"
}
  , vh = {
    class: "MyGameRecordList__C-detail-text"
}
  , kh = {
    key: 0,
    class: "MyGameRecordList__C-detail-line"
}
  , hh = ["onClick"]
  , fh = {
    class: "MyGameRecordList__C-detail-line"
}
  , yh = {
    class: "MyGameRecordList__C-detail-line"
}
  , $h = {
    class: "MyGameRecordList__C-detail-line"
}
  , Th = {
    class: "MyGameRecordList__C-detail-line"
}
  , Ch = {
    class: "red"
}
  , wh = {
    class: "MyGameRecordList__C-detail-line"
}
  , Lh = {
    class: "MyGameRecordList__C-detail-line"
}
  , Nh = {
    key: 0
}
  , zh = {
    class: "MyGameRecordList__C-inlineB"
}
  , Ih = {
    key: 0,
    class: "MyGameRecordList__C-inlineB purpleColor"
}
  , xh = {
    key: 1
}
  , Sh = {
    class: "MyGameRecordList__C-detail-line"
}
  , Rh = {
    class: "MyGameRecordList__C-detail-line"
}
  , Gh = {
    key: 1
}
  , Bh = {
    class: "MyGameRecordList__C-detail-line"
}
  , Mh = {
    key: 1
}
  , Ah = {
    class: "MyGameRecordList__C-detail-line"
}
  , Ph = F({
    __name: "MayrecordList",
    props: {
        mayrecord: {
            type: Array,
            required: !0
        }
    },
    setup(s) {
        const {t: i} = bt()
          , o = v(-1)
          , c = g => {
            switch (g) {
            case "big":
                return "big";
            case "green":
            case "red":
            case "violet":
                return "";
            default:
                return g
            }
        }
          , p = g => {
            switch (g % 2) {
            case 1:
                return i("greenColor");
            default:
                return i("redColor")
            }
        }
          , b = g => {
            switch (g % 2) {
            case 1:
                return "greenColor";
            default:
                return "redColor"
            }
        }
          , l = g => {
            switch (g) {
            case "small":
                return i("small");
            case "big":
                return i("big");
            case "green":
                return i("green");
            case "violet":
                return i("purpleColor");
            case "red":
                return i("redColor");
            default:
                return g
            }
        }
          , r = g => {
            o.value == g ? o.value = -1 : o.value = g
        }
        ;
        return (g, u) => {
            const m = H("svg-icon");
            return n(),
            a("div", dh, [(n(!0),
            a(R, null, B(g.mayrecord, (_, T) => (n(),
            a(R, {
                key: T
            }, [t("div", {
                class: "MyGameRecordList__C-item",
                onClick: Jt(f => r(T), ["stop", "prevent"])
            }, [t("div", {
                class: G(["MyGameRecordList__C-item-l", ["MyGameRecordList__C-item-l-" + _.selectType]])
            }, e(c(_.selectType)), 3), t("div", gh, [t("div", mh, e(_.issueNumber), 1), t("div", bh, e(_.addTime), 1)]), _.profitAmount ? (n(),
            a("div", {
                key: 0,
                class: G(["MyGameRecordList__C-item-r", {
                    success: _.state
                }])
            }, [_.profitAmount ? (n(),
            a("div", {
                key: 0,
                class: G({
                    success: _.state
                })
            }, e(_.state ? g.$t("success") : g.$t("fail")), 3)) : C("v-if", !0), t("span", null, e(`${_.state ? "+" : "-"}${d(zt)(_.profitAmount)}`), 1)], 2)) : C("v-if", !0)], 8, ph), T == o.value ? (n(),
            a("div", _h, [t("div", vh, e(g.$t("detailMay")), 1), _.orderNumber ? (n(),
            a("div", kh, [t("span", null, e(g.$t("orderNoMay")), 1), t("div", {
                onClick: f => d(Ve)(_.orderNumber)
            }, [q(e(_.orderNumber) + " ", 1), L(m, {
                name: "copy"
            })], 8, hh)])) : C("v-if", !0), t("div", fh, [t("span", null, e(g.$t("issueMay")), 1), t("div", null, e(_.issueNumber), 1)]), t("div", yh, [t("span", null, e(g.$t("amountMay")), 1), t("div", null, e(d(zt)(_.amount)), 1)]), t("div", $h, [t("span", null, e(g.$t("numMay")), 1), t("div", null, e(_.betCount), 1)]), t("div", Th, [t("span", null, e(g.$t("afterTaxAmount")), 1), t("div", Ch, e(d(zt)(_.realAmount)), 1)]), t("div", wh, [t("span", null, e(g.$t("tax")), 1), t("div", null, e(d(zt)(_.fee)), 1)]), t("div", Lh, [t("span", null, e(g.$t("resultMay")), 1), _.number ? (n(),
            a("div", Nh, [t("div", zh, e(_.number), 1), t("div", {
                class: G(["MyGameRecordList__C-inlineB", [b(Number(_.number))]])
            }, e(p(Number(_.number))), 3), _.number == 0 || _.number == 5 ? (n(),
            a("div", Ih, e(g.$t("purpleColor")), 1)) : C("v-if", !0), t("div", {
                class: G(["MyGameRecordList__C-inlineB", [Number(_.number) > 4 ? "big" : "small"]])
            }, e(Number(_.number) > 4 ? g.$t("big") : g.$t("small")), 3)])) : (n(),
            a("div", xh, "--"))]), t("div", Sh, [t("span", null, e(g.$t("selectMay")), 1), t("div", null, e(l(_.selectType)), 1)]), t("div", Rh, [t("span", null, e(g.$t("statusMay")), 1), _.state != 2 ? (n(),
            a("div", {
                key: 0,
                class: G([_.state ? "green" : "red"])
            }, e(_.state ? g.$t("success") : g.$t("fail")), 3)) : (n(),
            a("div", Gh, e(g.$t("k3RecordDesc9")), 1))]), t("div", Bh, [t("span", null, e(g.$t("winOrLose")), 1), _.state != 2 ? (n(),
            a("div", {
                key: 0,
                class: G([_.state ? "green" : "red"])
            }, e(`${_.state ? "+" : "-"} ${d(zt)(_.profitAmount)}`), 3)) : (n(),
            a("div", Mh, "--"))]), t("div", Ah, [t("span", null, e(g.$t("createTime")), 1), t("div", null, e(_.addTime), 1)])])) : C("v-if", !0)], 64))), 128))])
        }
    }
});
const Tn = V(Ph, [["__scopeId", "data-v-2faec5cb"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/Home/AllLotteryGames/WinGo/MayrecordList.vue"]])
  , Dh = {
    class: "BettingRecordWin__C"
}
  , Oh = {
    class: "BettingRecordWin__C-head"
}
  , qh = {
    class: "BettingRecordWin__C-nav"
}
  , jh = ["innerHTML"]
  , Hh = {
    class: "BettingRecordWin__C-list"
}
  , Wh = {
    key: 0,
    class: "BettingRecordWin__C-foot"
}
  , Eh = {
    class: "BettingRecordWin__C-foot-page"
}
  , Fh = F({
    __name: "index",
    setup(s) {
        const i = st()
          , o = $e();
        let c = v([]);
        const p = v([])
          , b = v(0)
          , l = v(1)
          , r = v(4)
          , g = k => {
            u.value = k.name,
            l.value = 1,
            m()
        }
          , u = v(0)
          , m = async () => {
            const [k,y] = await ne(kn({
                pageSize: 20,
                pageNo: l.value,
                typeId: u.value
            }));
            p.value = y.list || [],
            r.value = y.totalPage
        }
          , _ = async () => {
            await o.getWinGoData(),
            c.value = o.getWingo,
            u.value = c.value[0].typeID,
            m()
        }
        ;
        function T() {
            i.go(-1)
        }
        const f = () => {
            l.value--,
            m()
        }
          , N = () => {
            l.value++,
            m()
        }
        ;
        return Tt( () => {
            _()
        }
        ),
        (k, y) => {
            const $ = H("NavBar")
              , h = H("van-tab")
              , I = H("van-tabs")
              , w = H("van-icon");
            return n(),
            a("div", Dh, [t("div", Oh, [L($, {
                "left-arrow": "",
                onClickLeft: T,
                class: "main",
                title: "Win Go"
            })]), t("div", qh, [L(I, {
                active: b.value,
                "onUpdate:active": y[0] || (y[0] = x => b.value = x),
                onClickTab: g
            }, {
                default: P( () => [(n(!0),
                a(R, null, B(d(c), (x, z) => (n(),
                J(h, {
                    key: z,
                    name: x.typeID
                }, {
                    title: P( () => [t("div", {
                        innerHTML: x.typeName.replace(/<br ?\/?>/, "")
                    }, null, 8, jh)]),
                    _: 2
                }, 1032, ["name"]))), 128))]),
                _: 1
            }, 8, ["active"])]), t("div", Hh, [L(Tn, {
                mayrecord: p.value
            }, null, 8, ["mayrecord"])]), p.value.length ? (n(),
            a("div", Wh, [t("div", {
                class: G(["BettingRecordWin__C-foot-previous", {
                    disabled: l.value <= 1
                }]),
                onClick: f
            }, [L(w, {
                name: "arrow-left",
                class: "BettingRecordWin__C-icon",
                size: "20"
            })], 2), t("div", Eh, e(l.value) + "/" + e(r.value), 1), t("div", {
                class: G(["BettingRecordWin__C-foot-next", {
                    disabled: l.value >= r.value
                }]),
                onClick: N
            }, [L(w, {
                name: "arrow",
                class: "BettingRecordWin__C-icon",
                size: "20"
            })], 2)])) : C("v-if", !0)])
        }
    }
});
const Vh = V(Fh, [["__scopeId", "data-v-6d173501"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/views/home/AllLotteryGames/BettingRecordWin/index.vue"]])
  , BB = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: Vh
}, Symbol.toStringTag, {
    value: "Module"
}))
  , Uh = {
    class: "BettingRecordWinTrx__C"
}
  , Kh = {
    class: "BettingRecordWinTrx__C-head"
}
  , Xh = {
    class: "BettingRecordWinTrx__C-nav"
}
  , Qh = ["innerHTML"]
  , Zh = {
    class: "BettingRecordWinTrx__C-list"
}
  , Yh = {
    key: 0,
    class: "BettingRecordWinTrx__C-foot"
}
  , Jh = {
    class: "BettingRecordWinTrx__C-foot-page"
}
  , tf = F({
    __name: "index",
    setup(s) {
        const i = st()
          , o = $e()
          , c = v(bd)
          , p = v([])
          , b = v(0)
          , l = v(1)
          , r = v(0)
          , g = v(4)
          , u = k => {
            r.value = k.name,
            l.value = 1,
            m()
        }
          , m = async () => {
            const [k,y] = await ne(hn({
                pageSize: 20,
                pageNo: l.value,
                typeId: r.value
            }));
            p.value = y.list || [],
            g.value = y.totalPage
        }
          , _ = async () => {
            await o.getTrxData(),
            c.value = o.getTrx,
            r.value = c.value[0].typeID,
            m()
        }
        ;
        function T() {
            i.go(-1)
        }
        const f = () => {
            l.value--,
            m()
        }
          , N = () => {
            l.value++,
            m()
        }
        ;
        return Tt( () => {
            _()
        }
        ),
        (k, y) => {
            const $ = H("NavBar")
              , h = H("van-tab")
              , I = H("van-tabs")
              , w = H("van-icon");
            return n(),
            a("div", Uh, [t("div", Kh, [L($, {
                "left-arrow": "",
                onClickLeft: T,
                class: "main",
                title: "Trx Win Go"
            })]), t("div", Xh, [L(I, {
                active: b.value,
                "onUpdate:active": y[0] || (y[0] = x => b.value = x),
                onClickTab: u
            }, {
                default: P( () => [(n(!0),
                a(R, null, B(c.value, (x, z) => (n(),
                J(h, {
                    key: z,
                    name: x.typeID
                }, {
                    title: P( () => [t("div", {
                        innerHTML: x.typeName.replace(/<br ?\/?>/, "")
                    }, null, 8, Qh)]),
                    _: 2
                }, 1032, ["name"]))), 128))]),
                _: 1
            }, 8, ["active"])]), t("div", Zh, [L(Tn, {
                mayrecord: p.value
            }, null, 8, ["mayrecord"])]), p.value.length ? (n(),
            a("div", Yh, [t("div", {
                class: G(["BettingRecordWinTrx__C-foot-previous", {
                    disabled: l.value <= 1
                }]),
                onClick: f
            }, [L(w, {
                name: "arrow-left",
                class: "BettingRecordWinTrx__C-icon",
                size: "20"
            })], 2), t("div", Jh, e(l.value) + "/" + e(g.value), 1), t("div", {
                class: G(["BettingRecordWinTrx__C-foot-next", {
                    disabled: l.value >= g.value
                }]),
                onClick: N
            }, [L(w, {
                name: "arrow",
                class: "BettingRecordWinTrx__C-icon",
                size: "20"
            })], 2)])) : C("v-if", !0)])
        }
    }
});
const ef = V(tf, [["__scopeId", "data-v-7bbbf1c1"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/views/home/AllLotteryGames/BettingRecordWinTrx/index.vue"]])
  , MB = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: ef
}, Symbol.toStringTag, {
    value: "Module"
}))
  , ct = v({
    odds: 1.5,
    money_list: [100, 1e3, 200, 5e3, 1e4],
    bet_money: 0,
    binguoType: 1,
    currentNumber: "20230610858776",
    award_result: "246",
    bet_item: "",
    trend_result: ["6", "7", "8", "9", "10", "12", "13", "14", "15", "16", "17", "18", "5"],
    trend_result2: ["123", "245", "532", "666"],
    currentMoneyIndex: 0,
    bet_number: "",
    beishu: 1,
    beishuList: [1, 5, 10, 20, 50, 100],
    currentBeishuIndex: 0,
    currentBetType: void 0,
    currentPlayId: 0,
    currentSelectType: "",
    currentOdds: "",
    drawIssnum: ""
})
  , oi = v()
  , cn = v(!1)
  , si = v(!1)
  , na = v(!0)
  , aa = v(!1)
  , nf = v(!1)
  , rn = v("00:00")
  , af = v(!1)
  , un = v(!0)
  , {t: dn} = Mi.global
  , li = v([])
  , Ue = v([{
    value: dn("small"),
    type: 1,
    range: "3-9",
    beishu: "2.0",
    bet_amount: 0,
    key: "Small",
    groupId: 1,
    playId: 0,
    hot: !1
}, {
    value: dn("binguoHe"),
    type: 2,
    range: "10-11",
    beishu: "3.0",
    bet_amount: 0,
    key: "Drawn",
    groupId: 1,
    playId: 0,
    hot: !1
}, {
    value: dn("k3Big"),
    type: 3,
    range: "12-18",
    beishu: "5.0",
    bet_amount: 0,
    key: "Big",
    groupId: 1,
    playId: 0,
    hot: !1
}])
  , ci = v(Array.from({
    length: 16
}, (s, i) => {
    const o = i + 3;
    return {
        value: o,
        type: o < 10 ? 1 : o > 11 ? 3 : 2,
        beishu: "2.0",
        bet_amount: 0,
        hot: !1,
        groupId: 1,
        playId: 0
    }
}
))
  , Re = v({
    third: {
        amount1: 0,
        amount2: 0
    },
    two: 0,
    one: {
        amount1: 0,
        amount2: 0,
        amount3: 0
    }
})
  , De = v([{
    value: "1",
    amount1: 0,
    amount2: 0,
    amount3: 0,
    hot1: !1,
    hot2: !1,
    hot3: !1
}, {
    value: "2",
    amount1: 0,
    amount2: 0,
    amount3: 0,
    hot1: !1,
    hot2: !1,
    hot3: !1
}, {
    value: "3",
    amount1: 0,
    amount2: 0,
    amount3: 0,
    hot1: !1,
    hot2: !1,
    hot3: !1
}, {
    value: "4",
    amount1: 0,
    amount2: 0,
    amount3: 0,
    hot1: !1,
    hot2: !1,
    hot3: !1
}, {
    value: "5",
    amount1: 0,
    amount2: 0,
    amount3: 0,
    hot1: !1,
    hot2: !1,
    hot3: !1
}, {
    value: "6",
    amount1: 0,
    amount2: 0,
    amount3: 0,
    hot1: !1,
    hot2: !1,
    hot3: !1
}, {
    value: "*",
    amount1: 0,
    amount2: 0,
    amount3: 0,
    hot1: !1,
    hot2: !1,
    hot3: !1
}])
  , Ei = () => {
    const {t: s} = bt()
      , i = v()
      , o = Q( () => [Zt("home/AllLotteryGames/binguo", "dice_" + ct.value.award_result.toString()[0]), Zt("home/AllLotteryGames/binguo", "dice_" + ct.value.award_result.toString()[1]), Zt("home/AllLotteryGames/binguo", "dice_" + ct.value.award_result.toString()[2])])
      , c = Q( () => ct.value.currentBetType === 1 ? "small" : ct.value.currentBetType === 2 ? "and" : "big")
      , p = async () => {
        const z = await nt(hd());
        z != null && z.data && (ct.value.money_list = z.data.betAmount,
        ct.value.beishuList = z.data.betMultiplier,
        ct.value.bet_money = z.data.betAmount[0])
    }
      , b = async () => {
        const z = await nt(fd());
        if (z != null && z.data) {
            li.value = z == null ? void 0 : z.data;
            let S = z == null ? void 0 : z.data;
            S.filter(D => D.groupId === 1).forEach(D => {
                Number(D.betType) ? ci.value.forEach(W => {
                    D.betType === W.value + "" && (W.beishu = D.odds,
                    W.playId = D.playId)
                }
                ) : Ue.value.forEach(W => {
                    W.key === D.betType && (W.beishu = D.odds,
                    W.playId = D.playId)
                }
                )
            }
            ),
            S.filter(D => D.groupId !== 1).forEach(D => {
                D.groupId === 4 && (D.betType === "1" ? Re.value.third.amount1 = D.odds : Re.value.third.amount2 = D.odds),
                D.groupId === 3 && (Re.value.two = D.odds),
                D.groupId === 2 && (D.betType === "1" ? Re.value.one.amount1 = D.odds : D.betType === "2" ? Re.value.one.amount2 = D.odds : Re.value.one.amount3 = D.odds)
            }
            )
        }
    }
      , l = async () => {
        const z = await nt(Td({
            issueNumber: ct.value.currentNumber
        }));
        z != null && z.data && (z.data.forEach(S => {
            switch (Ue.value.forEach(M => {
                S.playId === M.playId && (M.bet_amount = S.amount)
            }
            ),
            ci.value.forEach(M => {
                S.playId === M.playId && (M.bet_amount = S.amount)
            }
            ),
            S.playId) {
            case 28:
                De.value[Number(S.selectType[0]) - 1].amount1 = S.amount;
                break;
            case 29:
                De.value[6].amount1 = S.amount;
                break;
            case 27:
                De.value[Number(S.selectType[0]) - 1].amount2 = S.amount;
                break;
            case 24:
                De.value[Number(S.selectType[0]) - 1].amount3 = S.amount;
                break
            }
        }
        ),
        await r(0),
        ie( () => {
            z.data.sort( (A, D) => D.amount - A.amount).slice(0, 3).forEach(A => {
                let D = Ue.value.findIndex(X => A.playId === X.playId);
                D > -1 && (Ue.value[D].hot = !0);
                let W = ci.value.findIndex(X => A.playId === X.playId);
                switch (W > -1 && (ci.value[W].hot = !0),
                A.playId) {
                case 28:
                    De.value[Number(A.selectType[0]) - 1].hot1 = !0;
                    break;
                case 29:
                    De.value[6].hot1 = !0;
                    break;
                case 27:
                    De.value[Number(A.selectType[0]) - 1].hot2 = !0;
                    break;
                case 24:
                    De.value[Number(A.selectType[0]) - 1].hot3 = !0;
                    break
                }
            }
            )
        }
        ))
    }
      , r = async z => {
        De.value.forEach(S => {
            S.hot1 = !1,
            S.hot2 = !1,
            S.hot3 = !1,
            z === 1 && (S.amount1 = 0,
            S.amount2 = 0,
            S.amount3 = 0)
        }
        ),
        Ue.value.forEach(S => {
            z === 1 && (S.bet_amount = 0),
            S.hot = !1
        }
        ),
        ci.value.forEach(S => {
            z === 1 && (S.bet_amount = 0),
            S.hot = !1
        }
        )
    }
      , g = async () => {
        const z = await nt(yd());
        z && (z.data ? z.data.startTime && z.data.endTime && (ct.value.currentNumber = z == null ? void 0 : z.data.issueNumber,
        y(z.data.serviceTime, z.data.endTime, async () => {
            rn.value = "10:00",
            await g(),
            clearInterval(i.value),
            setTimeout( () => {
                u()
            }
            , 60 * 1e3),
            r(1)
        }
        )) : un.value = !1,
        await l())
    }
      , u = async () => {
        let z = 1;
        i.value = setInterval(async () => {
            z === 10 ? clearInterval(i.value) : (await m(),
            await _(),
            z++)
        }
        , 1e4)
    }
      , m = async () => {
        const z = await nt($d());
        z && (ct.value.award_result = z == null ? void 0 : z.data.result,
        ct.value.drawIssnum = z == null ? void 0 : z.data.issueNo)
    }
      , _ = async () => {
        const z = await nt(Ea());
        z && (ct.value.trend_result = z == null ? void 0 : z.data.map(S => S.resultSum + "").slice(0, 13).reverse(),
        ct.value.trend_result2 = z == null ? void 0 : z.data.map(S => S.result + "").slice(0, 4).reverse())
    }
      , T = z => {
        si.value = !0,
        ct.value.bet_number = z.value + "",
        ct.value.currentBetType = z.type,
        ct.value.currentPlayId = z.playId,
        ct.value.currentOdds = z.beishu + ""
    }
      , f = (z, S) => {
        var M, A, D, W;
        S === 1 ? (ct.value.bet_number = z,
        ct.value.currentBetType = S,
        ct.value.currentPlayId = (M = li.value.find(X => X.betType === "1" && X.groupId === 2)) == null ? void 0 : M.playId,
        ct.value.currentOdds = Re.value.one.amount1 + "") : S === 2 ? (ct.value.bet_number = z + "," + z,
        z.includes("6") ? ct.value.currentBetType = 3 : z.includes("5") ? ct.value.currentBetType = 2 : ct.value.currentBetType = 1,
        ct.value.currentOdds = Re.value.two + "",
        ct.value.currentPlayId = (A = li.value.find(X => X.betType === "2" && X.groupId === 3)) == null ? void 0 : A.playId) : S === 3 && (ct.value.bet_number = z + "," + z + "," + z,
        /[123]/.test(z) ? ct.value.currentBetType = 1 : ct.value.currentBetType = 3,
        z.includes("*") ? (ct.value.currentOdds = Re.value.third.amount2 + "",
        ct.value.currentPlayId = (D = li.value.find(X => X.betType === "2" && X.groupId === 4)) == null ? void 0 : D.playId) : (ct.value.currentOdds = Re.value.third.amount1 + "",
        ct.value.currentPlayId = (W = li.value.find(X => X.betType === "1" && X.groupId === 4)) == null ? void 0 : W.playId)),
        si.value = !0
    }
      , N = async () => {
        var D;
        if (!un.value) {
            si.value = !1,
            aa.value = !0;
            return
        }
        if (!na.value)
            return;
        let z = li.value.find(W => W.playId === ct.value.currentPlayId)
          , S = "";
        (z == null ? void 0 : z.groupId) === 2 || (z == null ? void 0 : z.groupId) === 3 ? S = ct.value.bet_number.split(",")[0] : (z == null ? void 0 : z.groupId) === 4 ? S = ct.value.bet_number.includes("*") ? "***" : ct.value.bet_number.split(",").join("") : S = Number(ct.value.bet_number) ? ct.value.bet_number : (D = Ue.value.find(W => W.value === ct.value.bet_number)) == null ? void 0 : D.key;
        let M = {
            issueNumber: ct.value.currentNumber,
            amount: ct.value.bet_money * ct.value.beishu,
            figure: Number(ct.value.beishu),
            gameType: (z == null ? void 0 : z.groupId) + "",
            selectType: S,
            playId: ct.value.currentPlayId
        };
        (await nt(Cd(M))).data && (_n(s("code402")),
        si.value = !1,
        l())
    }
      , k = (z, S) => {
        let M = new Date(z.replace(/-/g, "/"));
        return new Date(S.replace(/-/g, "/")).getTime() - M.getTime()
    }
      , y = (z, S, M) => {
        clearInterval(oi.value),
        oi.value = void 0;
        let A = k(z, S);
        if (A <= 1e3)
            throw new Error("时间不正确");
        oi.value = setInterval( () => {
            if (A -= 1e3,
            A <= 1e3) {
                clearInterval(oi.value),
                M();
                return
            }
            rn.value = Cs(A, "mm:ss")
        }
        , 1e3)
    }
      , $ = () => cn.value = !cn.value
      , h = z => {
        z === "add" ? ct.value.beishu = Number(ct.value.beishu) + 1 : ct.value.beishu = Number(ct.value.beishu) - 1
    }
      , I = () => {
        si.value = !1,
        ct.value.currentBeishuIndex = 0,
        ct.value.currentMoneyIndex = 0
    }
      , w = () => mn.back()
      , x = z => z >= 1e6 ? (z / 1e6).toFixed(1).replace(/\.0$/, "") + "M" : z >= 1e3 ? (z / 1e3).toFixed(1).replace(/\.0$/, "") + "K" : z + "";
    return Mt( () => ct.value.currentMoneyIndex, z => {
        ct.value.bet_money = Number(ct.value.money_list[z])
    }
    , {
        immediate: !0
    }),
    Mt( () => ct.value.bet_number, () => {
        ct.value.currentMoneyIndex = 0,
        ct.value.currentBeishuIndex = 0
    }
    , {
        immediate: !0
    }),
    Mt( () => ct.value.currentBeishuIndex, z => {
        ct.value.beishu = Number(ct.value.beishuList[z])
    }
    , {
        immediate: !0
    }),
    Ee( () => {
        clearInterval(oi.value)
    }
    ),
    {
        store: ct,
        timer: oi,
        isShowBetMoney: cn,
        filterNumberSize: c,
        handleToggleShwoMoney: $,
        handleBet: T,
        goBack: w,
        handleStep: h,
        handleCancel: I,
        isSell: un,
        handleAlike: f,
        getBinguoConfig: p,
        getBinguoOddsList: b,
        getGameBingo18Issue: g,
        countdownTimeFun: y,
        getBingo18LastGameResult: m,
        getBingo18BetAmount: l,
        handleBetSubmit: N,
        getBingo18Last50Result: _,
        formatNum: x,
        checkRule: na,
        resultImgList: o,
        betSizeList: Ue,
        betNumberList: ci,
        betSheetVisible: si,
        overVisble: aa,
        alikeList: De,
        timeText: rn,
        oddObject: Re,
        playerRuleVisble: nf,
        betPopTXT: af
    }
}
  , Qa = s => (wt("data-v-5ba4aae3"),
s = s(),
Lt(),
s)
  , of = {
    class: "binguo_info"
}
  , sf = {
    class: "binguo_award"
}
  , lf = {
    key: 0,
    class: "main"
}
  , cf = {
    class: "current_award"
}
  , rf = {
    class: "tit"
}
  , uf = {
    class: "current_number"
}
  , df = {
    class: "award_time"
}
  , pf = {
    class: "award_result"
}
  , gf = {
    class: "tit"
}
  , mf = {
    class: "award_type"
}
  , bf = {
    key: 1,
    class: "over_tip"
}
  , _f = {
    class: "trend"
}
  , vf = {
    key: 0,
    class: "trend_result1"
}
  , kf = {
    class: "text"
}
  , hf = {
    class: "result_list"
}
  , ff = Qa( () => t("span", {
    class: "tag animation_tag"
}, "-", -1))
  , yf = {
    key: 1,
    class: "trend_result2"
}
  , $f = {
    class: "result_list2"
}
  , Tf = {
    class: "result_list2"
}
  , Cf = {
    class: "animation_tag"
}
  , wf = Qa( () => t("div", {
    id: "time"
}, null, -1))
  , Lf = F({
    __name: "BinguoInfo",
    setup(s) {
        const {store: i, resultImgList: o, isSell: c, timeText: p, getGameBingo18Issue: b, getBingo18LastGameResult: l, getBingo18Last50Result: r} = Ei()
          , g = st();
        function u(_) {
            let T = 0;
            return i.value.binguoType === 1 ? T = Number(_) : (T = 0,
            _.split("").forEach(f => {
                T += Number(f)
            }
            )),
            T < 10 ? "small" : T === 11 || T === 10 ? "sum" : "big"
        }
        const m = () => {
            g.push({
                path: "/home/AllLotteryGames/BinguoCount"
            })
        }
        ;
        return b(),
        l(),
        r(),
        (_, T) => {
            const f = H("van-icon");
            return n(),
            a(R, null, [t("div", of, [t("div", sf, [d(c) ? (n(),
            a("div", lf, [t("div", cf, [t("div", rf, e(_.$t("currentIssNumber")), 1), t("div", uf, e(d(i).currentNumber), 1)]), t("div", df, e(d(p)), 1), t("div", pf, [t("div", gf, e(d(i).drawIssnum), 1), t("div", mf, [t("div", {
                style: ce({
                    backgroundImage: `url(${d(o)[0]}) `
                })
            }, null, 4), d(i).binguoType !== 2 ? (n(),
            J(f, {
                key: 0,
                name: d(Zt)("home/AllLotteryGames/binguo", "add")
            }, null, 8, ["name"])) : C("v-if", !0), t("div", {
                style: ce({
                    backgroundImage: `url(${d(o)[1]}) `
                })
            }, null, 4), d(i).binguoType !== 2 ? (n(),
            J(f, {
                key: 1,
                name: d(Zt)("home/AllLotteryGames/binguo", "add")
            }, null, 8, ["name"])) : C("v-if", !0), t("div", {
                style: ce({
                    backgroundImage: `url(${d(o)[2]})`
                })
            }, null, 4)])])])) : (n(),
            a("div", bf, e(_.$t("playerEnd")), 1))]), t("div", _f, [d(i).binguoType === 1 ? (n(),
            a("div", vf, [t("div", kf, e(_.$t("result")), 1), t("div", hf, [(n(!0),
            a(R, null, B(d(i).trend_result, N => (n(),
            a("span", {
                class: G(["tag", `${u(N)}_tag`])
            }, e(N), 3))), 256)), ff])])) : (n(),
            a("div", yf, [(n(!0),
            a(R, null, B(d(i).trend_result2, N => (n(),
            a("div", $f, [(n(!0),
            a(R, null, B(N, k => (n(),
            a("span", {
                class: G(`${u(N)}_tag`)
            }, e(k), 3))), 256))]))), 256)), t("div", Tf, [(n(),
            a(R, null, B(3, () => t("span", Cf)), 64))])])), t("div", {
                class: "trend_img",
                onClick: T[0] || (T[0] = N => m())
            })])]), wf], 64)
        }
    }
});
const Nf = V(Lf, [["__scopeId", "data-v-5ba4aae3"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/views/home/AllLotteryGames/Binguo/components/BinguoInfo.vue"]])
  , zf = s => (wt("data-v-88d327d7"),
s = s(),
Lt(),
s)
  , If = {
    class: "main_desk"
}
  , xf = {
    key: 0,
    class: "rule_tip"
}
  , Sf = {
    class: "bet_size"
}
  , Rf = ["onClick"]
  , Gf = {
    class: "head"
}
  , Bf = {
    class: "range"
}
  , Mf = {
    key: 0,
    class: "hot"
}
  , Af = ["onClick"]
  , Pf = {
    key: 1,
    class: "alike_box"
}
  , Df = {
    class: "rule_tip"
}
  , Of = {
    class: "alike"
}
  , qf = ["onClick"]
  , jf = {
    class: "amount"
}
  , Hf = {
    class: "third_list"
}
  , Wf = {
    class: "ball"
}
  , Ef = {
    class: "ball2"
}
  , Ff = {
    key: 0,
    class: "ball_hot2"
}
  , Vf = {
    class: "rule_tip"
}
  , Uf = {
    class: "alike two_alike"
}
  , Kf = ["onClick"]
  , Xf = {
    class: "amount"
}
  , Qf = {
    class: "third_list"
}
  , Zf = {
    class: "ball"
}
  , Yf = {
    class: "ball2"
}
  , Jf = {
    key: 0,
    class: "ball_hot2"
}
  , ty = {
    class: "rule_tip"
}
  , ey = {
    class: "alike one_alike"
}
  , iy = ["onClick"]
  , ny = {
    class: "amount"
}
  , ay = zf( () => t("div", {
    class: "ball_hot"
}, null, -1))
  , oy = {
    class: "third_list"
}
  , sy = {
    class: "ball"
}
  , ly = {
    class: "ball2"
}
  , cy = {
    key: 0,
    class: "ball_hot2"
}
  , ry = {
    class: "rule_tip_header"
}
  , uy = ["src"]
  , dy = {
    class: "rule_tip_dialog"
}
  , py = {
    class: "rule_tip_tit"
}
  , gy = {
    class: "rule_tip_text"
}
  , my = F({
    __name: "BinguoMainDesk",
    setup(s) {
        const {t: i} = bt()
          , {betSizeList: o, betNumberList: c, isShowBetMoney: p, handleBet: b, store: l, alikeList: r, handleAlike: g, oddObject: u, formatNum: m} = Ei()
          , _ = {
            sum: {
                dice: "1,3,6",
                tip1: i("result"),
                tip2: i("binguoRuleTipText1")
            },
            third: {
                dice: "6,6,6",
                tip1: i("numbersMatch"),
                tip2: i("binguoRuleTipText2")
            },
            two: {
                dice: "6,6",
                tip1: i("sameNum"),
                tip2: i("binguoRuleTipText3")
            },
            one: {
                dice: "1,2,3,5,4,6",
                tip1: i("same"),
                tip2: i("binguoRuleTipText4")
            }
        }
          , T = v(!1)
          , f = v()
          , N = () => {
            const k = document.querySelectorAll(".rule_tip");
            for (let y = 0; y < k.length; y++)
                k[y].addEventListener("click", () => {
                    T.value = !0,
                    y === 0 && (f.value = _.sum),
                    y === 1 && (f.value = _.third),
                    y === 2 && (f.value = _.two),
                    y === 3 && (f.value = _.one)
                }
                )
        }
        ;
        return Mt( () => l.value.binguoType, k => {
            k === 2 && ie( () => {
                N()
            }
            )
        }
        , {
            deep: !0,
            immediate: !0
        }),
        (k, y) => (n(),
        a("div", If, [d(l).binguoType === 2 ? (n(),
        a("div", xf, e(k.$t("xosoTxt60")), 1)) : C("v-if", !0), t("div", Sf, [(n(!0),
        a(R, null, B(d(o), $ => (n(),
        a("div", {
            class: "size_item",
            onClick: Jt(h => d(b)($), ["stop"])
        }, [t("div", Gf, [t("span", null, e(d(p) && $.bet_amount ? d(m)($.bet_amount) : ""), 1), t("span", null, e($.beishu + "x" || ""), 1)]), t("div", {
            class: G(`value value_${$.type}`)
        }, e($.value), 3), t("div", Bf, e($.range), 1), $.hot && d(p) ? (n(),
        a("div", Mf)) : C("v-if", !0)], 8, Rf))), 256))]), t("div", {
            class: G(["bet_number", {
                betAll: d(l).binguoType === 2
            }])
        }, [(n(!0),
        a(R, null, B(d(c), $ => (n(),
        a("div", {
            key: $.value,
            class: "item",
            onClick: h => d(b)($)
        }, [t("div", null, e(d(p) && $.bet_amount ? d(m)($.bet_amount) : ""), 1), t("div", null, e($.value), 1), t("div", null, e($.beishu) + "X", 1), $.hot && d(p) ? (n(),
        a("div", {
            key: 0,
            class: G(["hot", {
                hot2: d(l).binguoType === 2
            }])
        }, null, 2)) : C("v-if", !0)], 8, Af))), 128))], 2), d(l).binguoType === 2 ? (n(),
        a("div", Pf, [t("div", Df, e(k.$t("trendTXT4")) + " " + e(k.$t("odds")) + e(d(u).third.amount1) + "x " + e(k.$t("k3bet3Desc4")) + " " + e(k.$t("odds")) + e(d(u).third.amount2) + "x ", 1), t("div", Of, [(n(!0),
        a(R, null, B(d(r), $ => (n(),
        a("div", {
            class: "alike_item",
            onClick: h => d(g)($.value, 3)
        }, [t("div", jf, e(d(p) && $.amount1 ? d(m)($.amount1) : ""), 1), t("div", Hf, [(n(),
        a(R, null, B(3, () => t("div", Wf, [t("span", Ef, e($.value), 1), $.hot1 ? (n(),
        a("span", Ff)) : C("v-if", !0)])), 64))])], 8, qf))), 256))]), t("div", Vf, e(k.$t("trendTXT3") + k.$t("odds")) + " " + e(d(u).two) + "x", 1), t("div", Uf, [(n(!0),
        a(R, null, B(d(r).slice(0, 6), $ => (n(),
        a("div", {
            class: "alike_item",
            onClick: h => d(g)($.value, 2)
        }, [t("div", Xf, e(d(p) && $.amount2 ? d(m)($.amount2) : ""), 1), t("div", Qf, [(n(),
        a(R, null, B(2, () => t("div", Zf, [t("span", Yf, e($.value), 1), $.hot2 ? (n(),
        a("span", Jf)) : C("v-if", !0)])), 64))])], 8, Kf))), 256))]), t("div", ty, e(k.$t("binguoRuleTip1")) + e(d(u).one.amount1) + "x " + e(k.$t("binguoRuleTip2")) + e(d(u).one.amount2) + "x " + e(k.$t("binguoRuleTip3")) + " " + e(d(u).one.amount3) + "x ", 1), t("div", ey, [(n(!0),
        a(R, null, B(d(r).slice(0, 6), $ => (n(),
        a("div", {
            class: "alike_item",
            onClick: h => d(g)($.value, 1)
        }, [t("div", ny, e(d(p) && $.amount3 ? d(m)($.amount3) : ""), 1), ay, t("div", oy, [t("span", sy, [t("span", ly, e($.value), 1), $.hot3 ? (n(),
        a("span", cy)) : C("v-if", !0)])])], 8, iy))), 256))])])) : C("v-if", !0), L(Ge, {
            show: T.value,
            "onUpdate:show": y[0] || (y[0] = $ => T.value = $),
            showCloseIcon: !0,
            clickOutSide: !0,
            "show-cancel-btn": !1,
            showFooter: !1,
            isShowHeader: !1
        }, {
            title: P( () => {
                var $;
                return [t("div", ry, [(n(!0),
                a(R, null, B(($ = f.value) == null ? void 0 : $.dice.split(","), h => (n(),
                a("img", {
                    src: d(Zt)("home/AllLotteryGames/binguo", `rule_dice_${h}`),
                    alt: ""
                }, null, 8, uy))), 256))])]
            }
            ),
            content: P( () => {
                var $, h;
                return [t("div", dy, [t("div", py, e(($ = f.value) == null ? void 0 : $.tip1), 1), t("div", gy, e((h = f.value) == null ? void 0 : h.tip2), 1)])]
            }
            ),
            footer: P( () => []),
            _: 1
        }, 8, ["show"])]))
    }
});
const by = V(my, [["__scopeId", "data-v-88d327d7"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/views/home/AllLotteryGames/Binguo/components/BinguoMainDesk.vue"]])
  , _y = {
    class: "bet_content"
}
  , vy = {
    class: "bet_tit"
}
  , ky = {
    class: "bet_cnt"
}
  , hy = {
    class: "bet_item"
}
  , fy = {
    class: "bet_item_tit"
}
  , yy = {
    class: "bet_money_list"
}
  , $y = ["onClick"]
  , Ty = {
    class: "bet_item"
}
  , Cy = {
    class: "bet_item_tit"
}
  , wy = {
    class: "bet_step"
}
  , Ly = {
    class: "bet_money_list bet_beishu"
}
  , Ny = ["onClick"]
  , zy = {
    class: "bet_info"
}
  , Iy = {
    class: "tit"
}
  , xy = {
    class: "pl",
    style: {
        color: "#fff"
    }
}
  , Sy = {
    class: "bet_info"
}
  , Ry = {
    class: "tit"
}
  , Gy = {
    class: "pl",
    style: {
        color: "#cee98c"
    }
}
  , By = {
    class: "bet_info"
}
  , My = {
    class: "tit"
}
  , Ay = {
    class: "pl",
    style: {
        color: "#f9bc36"
    }
}
  , Py = {
    key: 0,
    class: "recharge_tip"
}
  , Dy = {
    class: "apply"
}
  , Oy = {
    class: "bet_btn_group"
}
  , qy = F({
    __name: "BinguoBetSheet",
    setup(s) {
        const {betSheetVisible: i, store: o, betPopTXT: c, filterNumberSize: p, handleStep: b, checkRule: l, handleCancel: r, handleBetSubmit: g} = Ei()
          , m = ve().getUserInfo
          , _ = st()
          , T = () => {
            _.push("/wallet/recharge")
        }
        ;
        return (f, N) => {
            const k = H("van-field")
              , y = H("van-icon")
              , $ = H("van-checkbox")
              , h = H("van-action-sheet");
            return n(),
            J(h, {
                show: d(i),
                "onUpdate:show": N[8] || (N[8] = I => de(i) ? i.value = I : null),
                closeable: !1
            }, {
                default: P( () => [t("div", _y, [t("div", vy, e(f.$t("betting")), 1), t("div", ky, [(n(!0),
                a(R, null, B(d(o).bet_number.split(","), I => (n(),
                a("span", {
                    class: G(`${d(p)}`)
                }, e(I), 3))), 256))]), t("div", hy, [t("div", fy, e(f.$t("amount")), 1), t("div", yy, [(n(!0),
                a(R, null, B(d(o).money_list, (I, w) => (n(),
                a("div", {
                    class: G(["money_item", {
                        monyActive: d(o).currentMoneyIndex === w
                    }]),
                    onClick: x => d(o).currentMoneyIndex = w
                }, e(I), 11, $y))), 256))])]), t("div", Ty, [t("div", Cy, [t("span", null, e(f.$t("multiple")), 1), t("div", wy, [t("span", {
                    onClick: N[0] || (N[0] = I => d(b)("sub"))
                }, "-"), L(k, {
                    modelValue: d(o).beishu,
                    "onUpdate:modelValue": N[1] || (N[1] = I => d(o).beishu = I),
                    "input-align": "center",
                    onInput: N[2] || (N[2] = I => {
                        if (9999 < Number(I.target.value)) {
                            d(o).beishu = 9999;
                            return
                        }
                        if (Number(I.target.value) < 1) {
                            d(o).beishu = 0;
                            return
                        }
                        d(o).beishu = Number(I.target.value)
                    }
                    ),
                    type: "digit",
                    class: "bet_beishu_input"
                }, null, 8, ["modelValue"]), t("span", {
                    onClick: N[3] || (N[3] = I => d(b)("add"))
                }, "+")])]), t("div", Ly, [(n(!0),
                a(R, null, B(d(o).beishuList, (I, w) => (n(),
                a("div", {
                    class: G(["money_item", {
                        monyActive: d(o).currentBeishuIndex === w
                    }]),
                    onClick: x => d(o).currentBeishuIndex = w
                }, " X" + e(I), 11, Ny))), 256))])]), t("div", zy, [t("div", Iy, e(f.$t("odds")), 1), t("div", xy, e(d(o).currentOdds), 1)]), t("div", Sy, [t("div", Ry, e(f.$t("walletBalance")), 1), t("div", Gy, e(d(m).amount), 1)]), t("div", By, [t("div", My, e(f.$t("betAmounts")), 1), t("div", Ay, e(d(o).bet_money * d(o).beishu), 1)]), d(m).amount < d(o).bet_money * d(o).beishu ? (n(),
                a("div", Py, [t("div", null, [L(y, {
                    name: "warning-o",
                    size: "18"
                }), q(" " + e(f.$t("walletTip")), 1)]), t("span", {
                    onClick: T
                }, e(f.$t("goRecharge")) + " >>", 1)])) : C("v-if", !0), L($, {
                    modelValue: d(l),
                    "onUpdate:modelValue": N[5] || (N[5] = I => de(l) ? l.value = I : null),
                    "checked-color": "#CEE98C",
                    "label-disabled": "",
                    "icon-size": "24px"
                }, {
                    default: P( () => [t("span", Dy, e(f.$t("agree")), 1), t("span", {
                        class: "rule",
                        onClick: N[4] || (N[4] = () => {
                            i.value = !1,
                            c.value = !0
                        }
                        )
                    }, e(f.$t("presaleRules")), 1)]),
                    _: 1
                }, 8, ["modelValue"]), t("div", Oy, [t("div", {
                    class: "cancel_btn",
                    onClick: N[6] || (N[6] = (...I) => d(r) && d(r)(...I))
                }, e(f.$t("cancel")), 1), t("div", {
                    class: G(["bet_btn", {
                        inconformity: d(m).amount < d(o).bet_money * d(o).beishu || !d(l) || d(o).bet_money * d(o).beishu === 0
                    }]),
                    onClick: N[7] || (N[7] = (...I) => d(g) && d(g)(...I))
                }, e(f.$t("betting")), 3)])])]),
                _: 1
            }, 8, ["show"])
        }
    }
});
const jy = V(qy, [["__scopeId", "data-v-e3548ddc"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/views/home/AllLotteryGames/Binguo/components/BinguoBetSheet.vue"]]);
const Hy = {}
  , Cn = s => (wt("data-v-a175919f"),
s = s(),
Lt(),
s)
  , Wy = {
    class: "container"
}
  , Ey = {
    class: "first-paragraph"
}
  , Fy = {
    class: "first-statement"
}
  , Vy = {
    class: "paragraph-two"
}
  , Uy = {
    class: "paragraph-two-statement"
}
  , Ky = {
    class: "paragraph-three"
}
  , Xy = {
    class: "paragraph-three-statement"
}
  , Qy = {
    class: "svg-container"
}
  , Zy = fi('<div class="first-vector" data-v-a175919f><svg xmlns="http://www.w3.org/2000/svg" width="132" height="14" viewBox="0 0 132 14" fill="none" data-v-a175919f><path fill-rule="evenodd" clip-rule="evenodd" d="M0 6.99997C-2.41411e-08 6.72383 0.223857 6.49997 0.499999 6.49997L119.5 6.49996C119.776 6.49996 120 6.72382 120 6.99996C120 7.27611 119.776 7.49996 119.5 7.49996L0.5 7.49997C0.223858 7.49997 2.41411e-08 7.27612 0 6.99997Z" fill="url(#paint0_linear_22_2052)" data-v-a175919f></path><path d="M119.515 8.41418C118.734 7.63313 118.734 6.3668 119.515 5.58575L123.757 1.34311C124.538 0.562062 125.805 0.562062 126.586 1.34311L130.828 5.58575C131.609 6.3668 131.609 7.63313 130.828 8.41418L126.586 12.6568C125.805 13.4379 124.538 13.4379 123.757 12.6568L119.515 8.41418Z" fill="url(#paint1_linear_22_2052)" data-v-a175919f></path><defs data-v-a175919f><linearGradient id="paint0_linear_22_2052" x1="126" y1="7.00003" x2="-4.8188e-08" y2="7.00003" gradientUnits="userSpaceOnUse" data-v-a175919f><stop stop-color="#5DBA47" data-v-a175919f></stop><stop offset="1" stop-color="#5DBA47" stop-opacity="0" data-v-a175919f></stop></linearGradient><linearGradient id="paint1_linear_22_2052" x1="126" y1="7.00003" x2="-4.8188e-08" y2="7.00003" gradientUnits="userSpaceOnUse" data-v-a175919f><stop stop-color="#5DBA47" data-v-a175919f></stop><stop offset="1" stop-color="#5DBA47" stop-opacity="0" data-v-a175919f></stop></linearGradient></defs></svg></div>', 1)
  , Yy = {
    class: "vector-heading"
}
  , Jy = fi('<div class="vector-two" data-v-a175919f><svg xmlns="http://www.w3.org/2000/svg" width="132" height="14" viewBox="0 0 132 14" fill="none" data-v-a175919f><path fill-rule="evenodd" clip-rule="evenodd" d="M132 6.99997C132 6.72383 131.776 6.49997 131.5 6.49997L12.5 6.49996C12.2239 6.49996 12 6.72382 12 6.99996C12 7.27611 12.2239 7.49996 12.5 7.49996L131.5 7.49997C131.776 7.49997 132 7.27612 132 6.99997Z" fill="url(#paint0_linear_22_2053)" data-v-a175919f></path><path d="M12.4853 8.41418C13.2664 7.63313 13.2664 6.3668 12.4853 5.58575L8.24268 1.34311C7.46163 0.562062 6.1953 0.562062 5.41425 1.34311L1.17162 5.58575C0.390564 6.3668 0.390564 7.63313 1.17162 8.41418L5.41425 12.6568C6.1953 13.4379 7.46163 13.4379 8.24268 12.6568L12.4853 8.41418Z" fill="url(#paint1_linear_22_2053)" data-v-a175919f></path><defs data-v-a175919f><linearGradient id="paint0_linear_22_2053" x1="6.00001" y1="7.00003" x2="132" y2="7.00003" gradientUnits="userSpaceOnUse" data-v-a175919f><stop stop-color="#5DBA47" data-v-a175919f></stop><stop offset="1" stop-color="#5DBA47" stop-opacity="0" data-v-a175919f></stop></linearGradient><linearGradient id="paint1_linear_22_2053" x1="6.00001" y1="7.00003" x2="132" y2="7.00003" gradientUnits="userSpaceOnUse" data-v-a175919f><stop stop-color="#5DBA47" data-v-a175919f></stop><stop offset="1" stop-color="#5DBA47" stop-opacity="0" data-v-a175919f></stop></linearGradient></defs></svg></div>', 1)
  , t0 = {
    class: "details-container-one"
}
  , e0 = {
    class: "details-container-items"
}
  , i0 = {
    class: "first-heading"
}
  , n0 = {
    class: "fontBold"
}
  , a0 = {
    class: "paragraph-inside-container"
}
  , o0 = {
    class: "paragraph-title"
}
  , s0 = {
    class: "paragraph-inside-container"
}
  , l0 = {
    class: "paragraph-title"
}
  , c0 = {
    class: "paragraph-inside-container"
}
  , r0 = {
    class: "paragraph-title"
}
  , u0 = {
    class: "paragraph-inside-container"
}
  , d0 = {
    class: "paragraph-title"
}
  , p0 = {
    class: "details-container-one"
}
  , g0 = {
    class: "details-container-items"
}
  , m0 = {
    class: "first-heading"
}
  , b0 = Cn( () => t("span", {
    class: "fontBold"
}, "1,2,3,4,5,6", -1))
  , _0 = {
    class: "paragraph-inside-container"
}
  , v0 = {
    class: "paragraph-title"
}
  , k0 = {
    class: "details-container-one"
}
  , h0 = {
    class: "details-container-items"
}
  , f0 = {
    class: "first-heading"
}
  , y0 = Cn( () => t("span", {
    class: "fontBold"
}, "11,22...66", -1))
  , $0 = {
    class: "paragraph-inside-container"
}
  , T0 = {
    class: "paragraph-title"
}
  , C0 = {
    class: "details-container-one"
}
  , w0 = {
    class: "details-container-items"
}
  , L0 = {
    class: "first-heading"
}
  , N0 = Cn( () => t("span", {
    class: "fontBold"
}, "111,222...666,***", -1))
  , z0 = {
    class: "paragraph-inside-container"
}
  , I0 = {
    class: "paragraph-title"
}
  , x0 = {
    class: "paragraph-inside-container"
}
  , S0 = {
    class: "paragraph-title"
};
function R0(s, i) {
    return n(),
    a("div", Wy, [t("div", Ey, [t("p", Fy, e(s.$t("binguoRuleText1")), 1)]), C(" ------------------------- First paragraph ends here--------------------------- "), t("div", Vy, [t("p", Uy, e(s.$t("binguoRuleText2")), 1)]), C(" ------------------------- Paragraph two ends here--------------------------- "), t("div", Ky, [t("p", Xy, e(s.$t("binguoRuleText3")), 1)]), C(" ------------------------- Paragraph three ends here--------------------------- "), t("div", Qy, [Zy, t("div", Yy, e(s.$t("gamePlay")), 1), C(" ------------------------- vector heading ends here--------------------------- "), Jy]), C(" ------------------------- vector two ends here--------------------------- "), C(" ///////////////////////////////////////////////////// First container div starts from here   ///////////////////////////////////////////////////////////////////// "), t("div", t0, [t("div", e0, e(s.$t("xosoTxt60")), 1), C(" ------------------------- svg right ends here--------------------------- "), C(" ------------------------- details container heading ends here--------------------------- "), t("div", i0, [q(e(s.$t("binguoRuleText4")) + " ", 1), t("span", n0, e(s.$t("binguoRuleText5")), 1), q(e(s.$t("binguoRuleText6")), 1)]), C(" ------------------------- first-heading ends here--------------------------- "), t("div", a0, [t("div", o0, [t("span", null, e(s.$t("binguoRuleText7")) + ":", 1), q(e(s.$t("binguoRuleText8")), 1)])]), t("div", s0, [t("div", l0, [t("span", null, e(s.$t("binguoRuleText9")) + ":", 1), q(e(s.$t("binguoRuleText10")), 1)])]), t("div", c0, [t("div", r0, [t("span", null, e(s.$t("binguoRuleText17")) + ":", 1), q(e(s.$t("binguoRuleText18")), 1)])]), t("div", u0, [t("div", d0, [t("span", null, e(s.$t("binguoRuleText11")) + ",", 1), q(e(s.$t("binguoRuleText12")), 1)])])]), C(" First container ends here  "), C(" ///////////////////////////////////////////////////// 2nd container div starts from here   ///////////////////////////////////////////////////////////////////// "), t("div", p0, [t("div", g0, e(s.$t("same")), 1), C(" ------------------------- svg right ends here--------------------------- "), C(" ------------------------- details container heading ends here--------------------------- "), t("div", m0, [q(e(s.$t("binguoRuleText4")) + " ", 1), b0]), C(" ------------------------- first-heading ends here--------------------------- "), t("div", _0, [t("div", v0, e(s.$t("binguoRuleText13")), 1)])]), C(" ///////////////////////////////////////////////////// 3rd container div starts from here   ///////////////////////////////////////////////////////////////////// "), t("div", k0, [t("div", h0, e(s.$t("sameNum")), 1), C(" ------------------------- svg right ends here--------------------------- "), C(" ------------------------- details container heading ends here--------------------------- "), t("div", f0, [q(e(s.$t("binguoRuleText4")), 1), y0]), C(" ------------------------- first-heading ends here--------------------------- "), t("div", $0, [t("div", T0, e(s.$t("binguoRuleText14")), 1)])]), C(" ///////////////////////////////////////////////////// 4th container div starts from here   ///////////////////////////////////////////////////////////////////// "), t("div", C0, [t("div", w0, e(s.$t("numbersMatch")), 1), C(" ------------------------- svg right ends here--------------------------- "), C(" ------------------------- details container heading ends here--------------------------- "), t("div", L0, [q(e(s.$t("binguoRuleText4")), 1), N0]), C(" ------------------------- first-heading ends here--------------------------- "), t("div", z0, [t("div", I0, e(s.$t("binguoRuleText15")), 1)]), t("div", x0, [t("div", S0, e(s.$t("binguoRuleText16")), 1)])])])
}
const G0 = V(Hy, [["render", R0], ["__scopeId", "data-v-a175919f"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/Home/AllLotteryGames/Bingo/Rule.vue"]])
  , B0 = s => (wt("data-v-278561a4"),
s = s(),
Lt(),
s)
  , M0 = {
    class: "binguo_container"
}
  , A0 = B0( () => t("span", {
    class: "nav_title"
}, "BINGO18", -1))
  , P0 = {
    class: "nav_right"
}
  , D0 = {
    class: "binguo_btn_group"
}
  , O0 = ["src"]
  , q0 = {
    class: "over_dialog_tip"
}
  , j0 = {
    class: "playerRule"
}
  , H0 = {
    class: "playerRule"
}
  , W0 = {
    style: {
        color: "#fff"
    }
}
  , E0 = F({
    __name: "index",
    setup(s) {
        const {goBack: i, betPopTXT: o, isShowBetMoney: c, handleToggleShwoMoney: p, store: b, overVisble: l, getBinguoConfig: r, getBinguoOddsList: g, playerRuleVisble: u} = Ei()
          , m = st()
          , _ = () => {
            m.push({
                path: "/home/AllLotteryGames/BinguoRecord"
            })
        }
        ;
        return Tt( () => {
            r(),
            g()
        }
        ),
        (T, f) => {
            const N = H("van-icon")
              , k = H("NavBar");
            return n(),
            a("div", M0, [L(k, {
                "left-arrow": "",
                onClickLeft: d(i),
                backgroundColor: "#0a4529"
            }, {
                left: P( () => [L(N, {
                    name: "arrow-left",
                    size: 24
                }), A0]),
                right: P( () => [t("div", P0, [t("div", {
                    onClick: f[0] || (f[0] = Jt( () => u.value = !0, ["stop"])),
                    class: "binguo_explain"
                }), t("div", {
                    class: G(["binguo_money", d(c) ? "binguo_money_look" : "binguo_money_hidden"]),
                    onClick: f[1] || (f[1] = Jt( () => d(p)(), ["stop"]))
                }, null, 2), t("div", {
                    onClick: f[2] || (f[2] = Jt( () => _(), ["stop"])),
                    class: "binguo_count1"
                })])]),
                _: 1
            }, 8, ["onClickLeft"]), t("div", D0, [t("div", {
                class: G(["btn_1", {
                    active_btn: d(b).binguoType === 1
                }]),
                onClick: f[3] || (f[3] = y => d(b).binguoType = 1)
            }, e(T.$t("binguoDesk1")), 3), t("div", {
                class: G(["btn_2", {
                    active_btn: d(b).binguoType === 2
                }]),
                onClick: f[4] || (f[4] = y => d(b).binguoType = 2)
            }, e(T.$t("binguoDesk2")), 3)]), L(Nf), L(by), L(jy), L(Ge, {
                show: d(l),
                onConfirm: f[5] || (f[5] = y => l.value = !1),
                "show-cancel-btn": !1,
                confirmText: T.$t("confirm")
            }, {
                header: P( () => [t("img", {
                    src: d(Zt)("home/AllLotteryGames/binguo", "binguo_tip"),
                    alt: "",
                    class: "binguo_tip"
                }, null, 8, O0)]),
                content: P( () => [t("div", q0, e(T.$t("over_dialog_tip")), 1)]),
                _: 1
            }, 8, ["show", "confirmText"]), L(Ge, {
                class: "rule_dialog",
                show: d(u),
                onConfirm: f[6] || (f[6] = y => u.value = !1),
                "show-cancel-btn": !1,
                isShowHeader: !1,
                confirmText: T.$t("iKonw")
            }, {
                title: P( () => [t("div", null, e(T.$t("binguo_playerRule")), 1)]),
                content: P( () => [t("div", j0, [L(G0)])]),
                _: 1
            }, 8, ["show", "confirmText"]), L(Ge, {
                class: "rule_dialog",
                show: d(o),
                onConfirm: f[7] || (f[7] = y => o.value = !1),
                "show-cancel-btn": !1,
                isShowHeader: !1,
                confirmText: T.$t("iKonw")
            }, {
                title: P( () => [t("div", null, e(T.$t("presaleRules")), 1)]),
                content: P( () => [t("div", H0, [t("div", W0, e(T.$t("betPopTXT")), 1)])]),
                _: 1
            }, 8, ["show", "confirmText"])])
        }
    }
});
const F0 = V(E0, [["__scopeId", "data-v-278561a4"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/views/home/AllLotteryGames/Binguo/index.vue"]])
  , AB = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: F0
}, Symbol.toStringTag, {
    value: "Module"
}))
  , V0 = {
    class: "binguo_count_tab"
}
  , U0 = ["onClick"]
  , K0 = F({
    __name: "BinguoTab",
    setup(s) {
        const {store: i} = Je()
          , {t: o} = bt()
          , c = [{
            lable: o("betting"),
            value: 1
        }, {
            lable: o("detail"),
            value: 2
        }, {
            lable: o("thisWeek"),
            value: 3
        }, {
            lable: o("binguoLeaderboard"),
            value: 4
        }];
        return (p, b) => (n(),
        a("div", V0, [(n(),
        a(R, null, B(c, (l, r) => t("div", {
            class: G(["item", {
                active: d(i).currentTabIndex === r
            }]),
            key: l.value,
            onClick: g => d(i).currentTabIndex = r
        }, e(l.lable), 11, U0)), 64))]))
    }
});
const X0 = V(K0, [["__scopeId", "data-v-44316bfe"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/views/home/AllLotteryGames/BinguoCount/components/BinguoTab.vue"]])
  , Q0 = s => (wt("data-v-ca8cfc1e"),
s = s(),
Lt(),
s)
  , Z0 = {
    class: "t-table_border"
}
  , Y0 = {
    class: "t-table_th_round"
}
  , J0 = {
    class: "tab_header"
}
  , t2 = {
    key: 0,
    class: "tab_default_cell"
}
  , e2 = {
    class: "tab_default_cell"
}
  , i2 = {
    key: 0
}
  , n2 = {
    key: 0
}
  , a2 = ["colspan"]
  , o2 = Q0( () => t("div", {
    style: {
        color: "#666",
        "font-size": "14px",
        padding: "6px",
        "text-align": "center"
    }
}, "暂无数据", -1))
  , s2 = F({
    __name: "index",
    props: {
        dataSource: {
            type: Array,
            required: !0
        },
        columnOptions: {
            type: Array,
            required: !0
        },
        headerClass: {
            type: String,
            required: !1
        },
        bodyClass: {
            type: String,
            required: !1
        },
        isLockHeader: {
            type: Boolean,
            required: !1
        },
        border: {
            type: Boolean,
            required: !1,
            default: !0
        },
        scroll: {
            type: Boolean,
            required: !1,
            default: !0
        },
        borderColor: {
            type: String,
            required: !1,
            default: "#0B462A"
        },
        hBgColor: {
            type: String,
            required: !1,
            default: "linear-gradient(180deg, #0A603E 0%, #168055 100%)"
        },
        hColor: {
            type: String,
            required: !1,
            default: "#F9BC36"
        },
        align: {
            type: String,
            required: !1,
            default: "center"
        },
        rowHeight: {
            type: String,
            required: !1,
            default: "auto"
        },
        rowBgColor: {
            type: String,
            required: !1,
            default: "#09613E"
        },
        tabWidth: {
            type: String,
            required: !1,
            default: "100%"
        },
        tabHeight: {
            type: String,
            required: !1,
            default: "600px"
        }
    },
    setup(s) {
        const i = s;
        Vo(u => ({
            "ca8cfc1e-tabWidth": u.tabWidth,
            "ca8cfc1e-tabHeight": u.tabHeight,
            "ca8cfc1e-rowHeight": d(l),
            "ca8cfc1e-align": d(p),
            "ca8cfc1e-rowBgColor": d(c),
            "ca8cfc1e-hColor": u.hColor,
            "ca8cfc1e-hBgColor": d(b)
        }));
        const o = v([])
          , {rowBgColor: c, align: p, hBgColor: b, rowHeight: l} = i
          , r = () => {
            o.value = JSON.parse(JSON.stringify(i.dataSource))
        }
          , g = () => {
            i.columnOptions.forEach( (u, m) => {
                if (u.isLockColumn) {
                    let _ = document.querySelector(`.th_${u.key}_${m}`)
                      , T = document.querySelectorAll(`.td_${u.key}`);
                    _.style.position = "sticky",
                    _.style.top = "-2px",
                    _.style.left = "0",
                    _.style.zIndex = "11",
                    T.forEach(f => {
                        f.style.position = "sticky",
                        f.style.left = "0",
                        f.style.zIndex = "10"
                    }
                    )
                }
            }
            )
        }
        ;
        return Tt( () => {
            g()
        }
        ),
        Mt( () => i.dataSource, (u, m) => {
            u !== m && (r(),
            g())
        }
        , {
            deep: !0
        }),
        (u, m) => (n(),
        a("div", {
            class: "cuTable",
            style: ce({
                ...u.scroll && {
                    overflowX: "auto"
                },
                ...!u.scroll && {
                    overflow: "hidden"
                }
            })
        }, [t("div", Z0, [t("table", Y0, [t("tr", J0, [(n(!0),
        a(R, null, B(u.columnOptions, (_, T) => (n(),
        a("th", {
            style: ce({
                width: _.width || 100 / u.columnOptions.length + "%"
            }),
            key: T + "p",
            class: G(`th_${_.key}_${T} default_header_cell ${u.border ? "" : "noBorder"}`)
        }, [_.isSlotHeader ? he(u.$slots, _.key + "_head", {
            key: 1,
            item: _
        }, void 0, !0) : (n(),
        a("div", t2, e(_.title), 1))], 6))), 128))]), (n(!0),
        a(R, null, B(u.dataSource, (_, T) => dt((n(),
        a("tr", {
            class: "tab_body",
            key: T + "p1"
        }, [(n(!0),
        a(R, null, B(u.columnOptions, (f, N) => (n(),
        a("td", {
            key: N + "p2",
            class: G(`td_${f.key} default_cell ${f.cusTdClass || ""} ${u.border ? "" : "noBorder"}`),
            style: ce({
                width: f.width
            })
        }, [t("div", e2, [f.isSlot ? C("v-if", !0) : (n(),
        a("span", i2, e(_[f.key]), 1)), he(u.$slots, f.key, {
            item: _
        }, void 0, !0)])], 6))), 128))])), [[Yt, u.dataSource && u.dataSource.length > 0]])), 128)), u.dataSource.length === 0 ? (n(),
        a("tr", n2, [t("td", {
            colspan: u.columnOptions.length
        }, [he(u.$slots, "empty", {}, () => [o2], !0)], 8, a2)])) : C("v-if", !0)])])], 4))
    }
});
const Ke = V(s2, [["__scopeId", "data-v-ca8cfc1e"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/table/index.vue"]])
  , l2 = {
    class: "binguo_bet_count"
}
  , c2 = {
    class: "bingtip_count_title"
}
  , r2 = {
    class: "lately"
}
  , u2 = {
    class: "average_column"
}
  , d2 = {
    class: "noaverage_column"
}
  , p2 = {
    class: "average_column"
}
  , g2 = {
    class: "noaverage_column"
}
  , m2 = {
    class: "progress_box"
}
  , b2 = {
    class: "progress"
}
  , _2 = {
    class: "tit"
}
  , v2 = {
    class: "progress"
}
  , k2 = {
    class: "tit"
}
  , h2 = {
    class: "progress"
}
  , f2 = {
    class: "tit"
}
  , y2 = {
    class: "bingtip_count_title"
}
  , $2 = {
    class: "alike_column"
}
  , T2 = {
    class: "big"
}
  , C2 = {
    class: "bingtip_count_title two_title"
}
  , w2 = {
    class: "alike_column"
}
  , L2 = {
    class: "big"
}
  , N2 = F({
    __name: "BinguoBetCount",
    setup(s) {
        const {store: i, filterStyle: o} = Je()
          , {t: c} = bt()
          , p = Q( () => {
            var g, u, m, _;
            return (g = i.smallAndBigTrend) != null && g.bigCount ? ((u = i.smallAndBigTrend) == null ? void 0 : u.bigCount) + ((m = i.smallAndBigTrend) == null ? void 0 : m.smallCount) + ((_ = i.smallAndBigTrend) == null ? void 0 : _.equalCount) : 0
        }
        )
          , b = v([{
            title: c("xosoTxt60"),
            key: "number",
            isSlot: !0,
            cusTdClass: "sum_column"
        }, {
            title: c("binguoAvgCount"),
            key: "avgCount",
            isSlot: !0
        }, {
            title: c("binguoNotOpenCount"),
            key: "notOpenCount",
            isSlot: !0
        }])
          , l = v([{
            title: c("numbersMatch"),
            key: "number",
            isSlot: !0,
            cusTdClass: "sum_column"
        }, {
            title: c("binguoOpenCount"),
            key: "openCount",
            isSlot: !1
        }, {
            title: c("binguoAvgCount"),
            key: "avgCount",
            isSlot: !1
        }, {
            title: c("binguoNotOpenCount"),
            key: "notOpenCount",
            isSlot: !1
        }])
          , r = Q( () => {
            let g = Na(l.value);
            return g[0].title = c("sameNum"),
            g
        }
        );
        return (g, u) => {
            var _, T, f, N, k, y;
            const m = H("van-progress");
            return n(),
            a("div", l2, [t("div", c2, e(g.$t("binguoLastIssue")), 1), t("div", r2, [L(Ke, {
                "column-options": b.value,
                "data-source": d(i).resultSumTrend.slice(0, 8),
                rowHeight: "40px",
                tabWidth: "49.6%",
                tabHeight: "100%",
                border: !1
            }, {
                number: P( ({item: $}) => [t("div", {
                    class: G(`sum_column ${d(o)($.number)}`)
                }, e($.number), 3)]),
                avgCount: P( ({item: $}) => [t("div", u2, e($.avgCount), 1)]),
                notOpenCount: P( ({item: $}) => [t("div", d2, e($.notOpenCount), 1)]),
                _: 1
            }, 8, ["column-options", "data-source"]), L(Ke, {
                "column-options": b.value,
                "data-source": d(i).resultSumTrend.slice(8, 16),
                rowHeight: "40px",
                tabWidth: "49.6%",
                tabHeight: "100%",
                border: !1
            }, {
                number: P( ({item: $}) => [t("div", {
                    class: G(`sum_column ${d(o)($.number)}`)
                }, e($.number), 3)]),
                avgCount: P( ({item: $}) => [t("div", p2, e($.avgCount), 1)]),
                notOpenCount: P( ({item: $}) => [t("div", g2, e($.notOpenCount), 1)]),
                _: 1
            }, 8, ["column-options", "data-source"])]), C(" 进度条 "), t("div", m2, [t("div", b2, [t("div", _2, [t("span", null, e(g.$t("small")), 1), t("div", null, [q(e(g.$t("binguoAppeared")), 1), t("span", null, e((_ = d(i).smallAndBigTrend) == null ? void 0 : _.smallCount), 1)])]), L(m, {
                percentage: ((T = d(i).smallAndBigTrend) == null ? void 0 : T.smallCount) / p.value * 100,
                "stroke-width": "10",
                "track-color": "#0A603E",
                color: "#5DBA47"
            }, null, 8, ["percentage"])]), t("div", v2, [t("div", k2, [t("span", null, e(g.$t("binguoHe")), 1), t("div", null, [q(e(g.$t("binguoAppeared")), 1), t("span", null, e((f = d(i).smallAndBigTrend) == null ? void 0 : f.equalCount), 1)])]), L(m, {
                percentage: ((N = d(i).smallAndBigTrend) == null ? void 0 : N.equalCount) / p.value * 100,
                "stroke-width": "10",
                "track-color": "#0A603E",
                color: "#F9BC36"
            }, null, 8, ["percentage"])]), t("div", h2, [t("div", f2, [t("span", null, e(g.$t("k3Big")), 1), t("div", null, [q(e(g.$t("binguoAppeared")), 1), t("span", null, e((k = d(i).smallAndBigTrend) == null ? void 0 : k.bigCount), 1)])]), L(m, {
                percentage: ((y = d(i).smallAndBigTrend) == null ? void 0 : y.bigCount) / p.value * 100,
                "stroke-width": "10",
                "track-color": "#0A603E",
                color: "#5DBA47"
            }, null, 8, ["percentage"])])]), t("div", y2, e(g.$t("binguoThirdAlike")), 1), L(Ke, {
                "column-options": l.value,
                "data-source": d(i).threeSameTrend,
                rowHeight: "40px",
                tabWidth: "100%",
                tabHeight: "100%",
                border: !1,
                class: "binguoCountTable"
            }, {
                number: P( ({item: $}) => [t("div", $2, [(n(!0),
                a(R, null, B(($.number + "").split(""), h => (n(),
                a("div", T2, e(h), 1))), 256))])]),
                _: 1
            }, 8, ["column-options", "data-source"]), t("div", C2, e(g.$t("binguoTwoAlike")), 1), L(Ke, {
                "column-options": r.value,
                "data-source": d(i).twoSameTrend,
                rowHeight: "40px",
                tabWidth: "100%",
                tabHeight: "100%",
                border: !1,
                class: "binguoCountTable"
            }, {
                number: P( ({item: $}) => [t("div", w2, [(n(!0),
                a(R, null, B(($.number + "").split(""), h => (n(),
                a("div", L2, e(h), 1))), 256))])]),
                _: 1
            }, 8, ["column-options", "data-source"])])
        }
    }
});
const z2 = V(N2, [["__scopeId", "data-v-cd38c622"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/views/home/AllLotteryGames/BinguoCount/components/BinguoBetCount.vue"]])
  , _i = s => (wt("data-v-f03aed68"),
s = s(),
Lt(),
s)
  , I2 = {
    class: "binguo_detail"
}
  , x2 = {
    class: "bingtip_count_title"
}
  , S2 = {
    class: "result1"
}
  , R2 = {
    class: "column_list"
}
  , G2 = {
    class: "bingtip_count_title"
}
  , B2 = {
    class: "record_list"
}
  , M2 = {
    class: "record_item"
}
  , A2 = {
    class: "item"
}
  , P2 = {
    key: 1
}
  , D2 = {
    class: "bingtip_count_title"
}
  , O2 = {
    class: "issueNo_head"
}
  , q2 = {
    class: "issue_text"
}
  , j2 = {
    class: "issue_number"
}
  , H2 = _i( () => t("div", {
    class: "ball"
}, "1", -1))
  , W2 = _i( () => t("div", {
    class: "ball"
}, "2", -1))
  , E2 = _i( () => t("div", {
    class: "ball"
}, "3", -1))
  , F2 = _i( () => t("div", {
    class: "ball"
}, "4", -1))
  , V2 = _i( () => t("div", {
    class: "ball"
}, "5", -1))
  , U2 = _i( () => t("div", {
    class: "ball"
}, "6", -1))
  , K2 = {
    class: "issueNo_column"
}
  , X2 = F({
    __name: "BinguoDetail",
    setup(s) {
        const {t: i} = bt()
          , o = v([{
            title: i("betNumber"),
            key: "issueNo",
            isSlotHeader: !0,
            isSlot: !0,
            width: "28%"
        }, {
            title: "1",
            key: "num1",
            isSlotHeader: !0,
            isSlot: !0,
            width: "10%"
        }, {
            title: "2",
            key: "num2",
            isSlotHeader: !0,
            isSlot: !0,
            width: "10%"
        }, {
            title: "3",
            key: "num3",
            isSlotHeader: !0,
            isSlot: !0,
            width: "10%"
        }, {
            title: "4",
            key: "num4",
            isSlotHeader: !0,
            isSlot: !0,
            width: "10%"
        }, {
            title: "5",
            key: "num5",
            isSlotHeader: !0,
            isSlot: !0,
            width: "10%"
        }, {
            title: "6",
            key: "num6",
            isSlotHeader: !0,
            isSlot: !0,
            width: "10%"
        }, {
            title: i("gameRecordTotal"),
            key: "sum",
            isSlot: !0,
            width: "10%"
        }])
          , {filterStyle: c, last50Result: p, last50Record: b, last50RecordResult: l} = Je();
        return (r, g) => (n(),
        a("div", I2, [t("div", x2, e(r.$t("binguoLast50")), 1), t("div", S2, [(n(!0),
        a(R, null, B(d(p), u => (n(),
        a("div", R2, [(n(!0),
        a(R, null, B(u, m => (n(),
        a("div", {
            class: G(`item ${d(c)(m)}`)
        }, e(m), 3))), 256))]))), 256))]), t("div", G2, e(r.$t("binguoLast50Record")), 1), t("div", B2, [(n(!0),
        a(R, null, B(d(b), u => (n(),
        a("div", M2, [(n(!0),
        a(R, null, B(u, m => (n(),
        a("div", A2, [m ? (n(),
        a("div", {
            key: 0,
            class: G(`${d(c)(m)}`)
        }, e(m), 3)) : (n(),
        a("div", P2))]))), 256))]))), 256))]), t("div", D2, e(r.$t("binguoRecordResult")), 1), L(Ke, {
            "column-options": o.value,
            "data-source": d(l),
            rowHeight: "30px",
            tabWidth: "100%",
            hBgColor: "linear-gradient(180deg, #0A603E 0%, #168055 100%)",
            tabHeight: "100%",
            border: !0,
            hColor: "#FFF880"
        }, {
            issueNo_head: P( () => [t("div", O2, [t("span", q2, e(r.$t("betNumber")), 1), t("span", j2, e(r.$t("binguoNumber")), 1)])]),
            num1_head: P( () => [H2]),
            num2_head: P( () => [W2]),
            num3_head: P( () => [E2]),
            num4_head: P( () => [F2]),
            num5_head: P( () => [V2]),
            num6_head: P( () => [U2]),
            issueNo: P( ({item: u}) => [t("div", K2, e(u.issueNo), 1)]),
            sum: P( ({item: u}) => [t("div", {
                class: G(`sum_column ${d(c)(u.sum)}`)
            }, e(u.sum), 3)]),
            num1: P( ({item: u}) => [t("div", {
                class: G(`num_column num_column${u.num1}`)
            }, [(n(!0),
            a(R, null, B(u.num1, () => (n(),
            a("div"))), 256))], 2)]),
            num2: P( ({item: u}) => [t("div", {
                class: G(`num_column num_column${u.num2}`)
            }, [(n(!0),
            a(R, null, B(u.num2, () => (n(),
            a("div"))), 256))], 2)]),
            num3: P( ({item: u}) => [t("div", {
                class: G(`num_column num_column${u.num3}`)
            }, [(n(!0),
            a(R, null, B(u.num3, () => (n(),
            a("div"))), 256))], 2)]),
            num4: P( ({item: u}) => [t("div", {
                class: G(`num_column num_column${u.num4}`)
            }, [(n(!0),
            a(R, null, B(u.num4, () => (n(),
            a("div"))), 256))], 2)]),
            num5: P( ({item: u}) => [t("div", {
                class: G(`num_column num_column${u.num5}`)
            }, [(n(!0),
            a(R, null, B(u.num5, () => (n(),
            a("div"))), 256))], 2)]),
            num6: P( ({item: u}) => [t("div", {
                class: G(`num_column num_column${u.num6}`)
            }, [(n(!0),
            a(R, null, B(u.num6, () => (n(),
            a("div"))), 256))], 2)]),
            _: 1
        }, 8, ["column-options", "data-source"])]))
    }
});
const Q2 = V(X2, [["__scopeId", "data-v-f03aed68"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/views/home/AllLotteryGames/BinguoCount/components/BinguoDetail.vue"]])
  , wn = s => (wt("data-v-ec5b8d89"),
s = s(),
Lt(),
s)
  , Z2 = {
    class: "trend_container"
}
  , Y2 = {
    class: "trend_header"
}
  , J2 = {
    class: "trend_header_title"
}
  , t$ = wn( () => t("span", null, "7", -1))
  , e$ = wn( () => t("br", null, null, -1))
  , i$ = wn( () => t("span", null, "100", -1))
  , n$ = ["src"]
  , a$ = ["src"]
  , o$ = {
    class: "trend_table"
}
  , s$ = {
    class: "trend_tip"
}
  , l$ = {
    class: "tip_text"
}
  , c$ = {
    key: 0
}
  , r$ = {
    key: 0
}
  , u$ = {
    class: "custom_column"
}
  , d$ = {
    class: "custom_column winmount_column"
}
  , p$ = F({
    __name: "BinguoTrend",
    setup(s) {
        const {store: i} = Je()
          , {t: o} = bt()
          , c = v([{
            title: "Top",
            key: "rankID",
            isSlot: !0,
            width: "20%",
            cusTdClass: "rankID_column"
        }, {
            title: o("account"),
            key: "userName",
            width: "38%",
            isSlot: !0
        }, {
            title: o("winningAmount"),
            width: "42%",
            key: "winAmount",
            isSlot: !0
        }])
          , p = st()
          , b = () => {
            i.isTrend || p.back()
        }
        ;
        return (l, r) => (n(),
        a("div", Z2, [t("div", Y2, [t("div", J2, [q(e(l.$t("binguoLately")), 1), t$, q(e(l.$t("days")), 1), e$, q(" " + e(l.$t("binguoQian")), 1), i$, q(e(l.$t("binguoMin") + l.$t("binguoPaimin")), 1)]), t("img", {
            src: d(Zt)("home/AllLotteryGames/binguo", "trend1"),
            class: "trend1",
            alt: ""
        }, null, 8, n$), t("img", {
            src: d(Zt)("home/AllLotteryGames/binguo", "trend2"),
            class: "trend2",
            alt: ""
        }, null, 8, a$)]), t("div", o$, [t("div", s$, [t("div", l$, [q(e(d(i).isTrend ? l.$t("binguoMyLead") : l.$t("binguoNotBoard")) + " ", 1), d(i).isTrend ? C("v-if", !0) : (n(),
        a("br", c$)), q(" " + e(d(i).isTrend ? "" : l.$t("binguoGoPlay")), 1)]), t("div", {
            class: "trend_go",
            onClick: b
        }, [q(e(d(i).isTrend ? d(i).userRank : "GO") + " ", 1), d(i).isTrend ? (n(),
        a("span", r$, e(l.$t("binguoMin")), 1)) : C("v-if", !0)])]), L(Ke, {
            "column-options": c.value,
            "data-source": d(i).trendList,
            rowHeight: "50px",
            tabWidth: "100%",
            hBgColor: "linear-gradient(180deg, #13AB62 0%, #0F6946 100%)",
            tabHeight: "100%",
            border: !1,
            hColor: "#FFF880"
        }, {
            rankID: P( ({item: g}) => [t("div", {
                class: G(["rankID_column", `${g.rankID < 4 ? "top_" + g.rankID : "rank_text"}`])
            }, e(g.rankID > 3 ? g.rankID : ""), 3)]),
            userName: P( ({item: g}) => [t("div", u$, e(g.userName), 1)]),
            winAmount: P( ({item: g}) => [t("div", d$, e(d(zt)(g.winAmount)), 1)]),
            _: 1
        }, 8, ["column-options", "data-source"])])]))
    }
});
const g$ = V(p$, [["__scopeId", "data-v-ec5b8d89"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/views/home/AllLotteryGames/BinguoCount/components/BinguoTrend.vue"]])
  , m$ = {
    class: "last7Day_container"
}
  , b$ = {
    class: "bingtip_count_title"
}
  , _$ = {
    class: "column_time"
}
  , v$ = {
    key: 0,
    class: "result"
}
  , k$ = {
    class: "quan"
}
  , h$ = {
    key: 0,
    class: "result"
}
  , f$ = {
    class: "quan"
}
  , y$ = {
    key: 0,
    class: "result"
}
  , $$ = {
    class: "quan"
}
  , T$ = {
    key: 0,
    class: "result"
}
  , C$ = {
    class: "quan"
}
  , w$ = {
    key: 0,
    class: "result"
}
  , L$ = {
    class: "quan"
}
  , N$ = {
    key: 0,
    class: "result"
}
  , z$ = {
    class: "quan"
}
  , I$ = {
    key: 0,
    class: "result"
}
  , x$ = {
    class: "quan"
}
  , S$ = F({
    __name: "BinguoLast7Day",
    setup(s) {
        const {store: i, columnOptions: o, filterStyle: c} = Je();
        return (p, b) => (n(),
        a("div", m$, [t("div", b$, e(p.$t("binguoLast7Result")), 1), L(Ke, {
            "column-options": d(o),
            "data-source": d(i).last7Day,
            rowHeight: "40px",
            "tab-height": "1200px"
        }, {
            issueEndTime: P( ({item: l}) => [t("div", _$, e(l.issueEndTime), 1)]),
            time_index_0: P( ({item: l}) => {
                var r, g, u;
                return [l.time_index_0 ? (n(),
                a("div", v$, [t("div", k$, [(n(!0),
                a(R, null, B((r = l.time_index_0) == null ? void 0 : r.result.split(""), m => (n(),
                a("div", null, e(m), 1))), 256))]), t("div", {
                    class: G(["result_sum", d(c)((g = l.time_index_0) == null ? void 0 : g.resultSum)])
                }, e((u = l.time_index_0) == null ? void 0 : u.resultSum), 3)])) : C("v-if", !0)]
            }
            ),
            time_index_1: P( ({item: l}) => {
                var r, g, u;
                return [l.time_index_1 ? (n(),
                a("div", h$, [t("div", f$, [(n(!0),
                a(R, null, B((r = l.time_index_1) == null ? void 0 : r.result.split(""), m => (n(),
                a("div", null, e(m), 1))), 256))]), t("div", {
                    class: G(["result_sum", d(c)((g = l.time_index_1) == null ? void 0 : g.resultSum)])
                }, e((u = l.time_index_1) == null ? void 0 : u.resultSum), 3)])) : C("v-if", !0)]
            }
            ),
            time_index_2: P( ({item: l}) => {
                var r, g, u;
                return [l.time_index_2 ? (n(),
                a("div", y$, [t("div", $$, [(n(!0),
                a(R, null, B((r = l.time_index_2) == null ? void 0 : r.result.split(""), m => (n(),
                a("div", null, e(m), 1))), 256))]), t("div", {
                    class: G(["result_sum", d(c)((g = l.time_index_2) == null ? void 0 : g.resultSum)])
                }, e((u = l.time_index_2) == null ? void 0 : u.resultSum), 3)])) : C("v-if", !0)]
            }
            ),
            time_index_3: P( ({item: l}) => {
                var r, g, u;
                return [l.time_index_3 ? (n(),
                a("div", T$, [t("div", C$, [(n(!0),
                a(R, null, B((r = l.time_index_3) == null ? void 0 : r.result.split(""), m => (n(),
                a("div", null, e(m), 1))), 256))]), t("div", {
                    class: G(["result_sum", d(c)((g = l.time_index_3) == null ? void 0 : g.resultSum)])
                }, e((u = l.time_index_3) == null ? void 0 : u.resultSum), 3)])) : C("v-if", !0)]
            }
            ),
            time_index_4: P( ({item: l}) => {
                var r, g, u;
                return [l.time_index_4 ? (n(),
                a("div", w$, [t("div", L$, [(n(!0),
                a(R, null, B((r = l.time_index_4) == null ? void 0 : r.result.split(""), m => (n(),
                a("div", null, e(m), 1))), 256))]), t("div", {
                    class: G(["result_sum", d(c)((g = l.time_index_4) == null ? void 0 : g.resultSum)])
                }, e((u = l.time_index_4) == null ? void 0 : u.resultSum), 3)])) : C("v-if", !0)]
            }
            ),
            time_index_5: P( ({item: l}) => {
                var r, g, u;
                return [l.time_index_5 ? (n(),
                a("div", N$, [t("div", z$, [(n(!0),
                a(R, null, B((r = l.time_index_5) == null ? void 0 : r.result.split(""), m => (n(),
                a("div", null, e(m), 1))), 256))]), t("div", {
                    class: G(["result_sum", d(c)((g = l.time_index_5) == null ? void 0 : g.resultSum)])
                }, e((u = l.time_index_5) == null ? void 0 : u.resultSum), 3)])) : C("v-if", !0)]
            }
            ),
            time_index_6: P( ({item: l}) => {
                var r, g, u;
                return [l.time_index_6 ? (n(),
                a("div", I$, [t("div", x$, [(n(!0),
                a(R, null, B((r = l.time_index_6) == null ? void 0 : r.result.split(""), m => (n(),
                a("div", null, e(m), 1))), 256))]), t("div", {
                    class: G(["result_sum", d(c)((g = l.time_index_6) == null ? void 0 : g.resultSum)])
                }, e((u = l.time_index_6) == null ? void 0 : u.resultSum), 3)])) : C("v-if", !0)]
            }
            ),
            _: 1
        }, 8, ["column-options", "data-source"])]))
    }
});
const R$ = V(S$, [["__scopeId", "data-v-177bff59"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/views/home/AllLotteryGames/BinguoCount/components/BinguoLast7Day.vue"]])
  , G$ = {
    class: "binguo_count"
}
  , B$ = F({
    __name: "index",
    setup(s) {
        const {store: i, getTrendstatistics: o, getLotteryRankList: c, getLotteryResult7Day: p, getBingo18Last50Result: b} = Je()
          , l = st()
          , r = () => {
            l.back()
        }
        ;
        return Mt( () => i.currentTabIndex, g => {
            switch (g) {
            case 0:
                o();
                break;
            case 1:
                b();
                break;
            case 2:
                p();
                break;
            case 3:
                c();
                break
            }
        }
        , {
            immediate: !0
        }),
        (g, u) => {
            const m = H("NavBar");
            return n(),
            a("div", G$, [L(m, {
                "left-arrow": "",
                onClickLeft: r,
                backgroundColor: "#0a4529",
                title: `${g.$t("binguoCount")}`
            }, null, 8, ["title"]), L(X0), d(i).currentTabIndex === 0 ? (n(),
            J(z2, {
                key: 0
            })) : C("v-if", !0), d(i).currentTabIndex === 1 ? (n(),
            J(Q2, {
                key: 1
            })) : C("v-if", !0), d(i).currentTabIndex === 2 ? (n(),
            J(R$, {
                key: 2
            })) : C("v-if", !0), d(i).currentTabIndex === 3 ? (n(),
            J(g$, {
                key: 3
            })) : C("v-if", !0)])
        }
    }
});
const M$ = V(B$, [["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/views/home/AllLotteryGames/BinguoCount/index.vue"]])
  , PB = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: M$
}, Symbol.toStringTag, {
    value: "Module"
}))
  , Fi = s => (wt("data-v-8073d5d0"),
s = s(),
Lt(),
s)
  , A$ = {
    class: "body-container"
}
  , P$ = {
    class: "MyGameRecordList__C"
}
  , D$ = ["onClick"]
  , O$ = {
    class: "MyGameRecordList__C_left"
}
  , q$ = {
    class: "MyGameRecordList__C-item-m"
}
  , j$ = {
    class: "MyGameRecordList__C-item-m-top"
}
  , H$ = {
    class: "MyGameRecordList__C-item-m-bottom"
}
  , W$ = {
    key: 0
}
  , E$ = {
    key: 0,
    class: "MyGameRecordList__C-detail"
}
  , F$ = {
    class: "detail_title"
}
  , V$ = {
    class: "detail_item"
}
  , U$ = {
    class: "item_title"
}
  , K$ = {
    class: "item_result"
}
  , X$ = ["onClick"]
  , Q$ = Fi( () => t("path", {
    d: "M6.5 6.2158V3.90625C6.5 3.1296 7.1296 2.5 7.90625 2.5H20.0938C20.8704 2.5 21.5 3.1296 21.5 3.90625V16.0938C21.5 16.8704 20.8704 17.5 20.0938 17.5H17.7582",
    stroke: "#87C7AF",
    "stroke-width": "2",
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
}, null, -1))
  , Z$ = Fi( () => t("path", {
    d: "M16.0938 6.5H3.90625C3.1296 6.5 2.5 7.1296 2.5 7.90625V20.0938C2.5 20.8704 3.1296 21.5 3.90625 21.5H16.0938C16.8704 21.5 17.5 20.8704 17.5 20.0938V7.90625C17.5 7.1296 16.8704 6.5 16.0938 6.5Z",
    fill: "#87C7AF",
    stroke: "#87C7AF",
    "stroke-width": "2",
    "stroke-linejoin": "round"
}, null, -1))
  , Y$ = [Q$, Z$]
  , J$ = {
    class: "detail_item"
}
  , t3 = {
    class: "item_title"
}
  , e3 = {
    class: "item_result"
}
  , i3 = ["onClick"]
  , n3 = Fi( () => t("path", {
    d: "M6.5 6.2158V3.90625C6.5 3.1296 7.1296 2.5 7.90625 2.5H20.0938C20.8704 2.5 21.5 3.1296 21.5 3.90625V16.0938C21.5 16.8704 20.8704 17.5 20.0938 17.5H17.7582",
    stroke: "#87C7AF",
    "stroke-width": "2",
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
}, null, -1))
  , a3 = Fi( () => t("path", {
    d: "M16.0938 6.5H3.90625C3.1296 6.5 2.5 7.1296 2.5 7.90625V20.0938C2.5 20.8704 3.1296 21.5 3.90625 21.5H16.0938C16.8704 21.5 17.5 20.8704 17.5 20.0938V7.90625C17.5 7.1296 16.8704 6.5 16.0938 6.5Z",
    fill: "#87C7AF",
    stroke: "#87C7AF",
    "stroke-width": "2",
    "stroke-linejoin": "round"
}, null, -1))
  , o3 = [n3, a3]
  , s3 = {
    class: "detail_item"
}
  , l3 = {
    class: "item_title"
}
  , c3 = {
    class: "item_result"
}
  , r3 = {
    class: "detail_item"
}
  , u3 = {
    class: "item_title"
}
  , d3 = {
    class: "item_result"
}
  , p3 = {
    class: "detail_item"
}
  , g3 = {
    class: "item_title"
}
  , m3 = {
    class: "item_result"
}
  , b3 = {
    class: "detail_item"
}
  , _3 = {
    class: "item_title"
}
  , v3 = {
    class: "item_result"
}
  , k3 = {
    class: "detail_item"
}
  , h3 = {
    class: "item_title"
}
  , f3 = {
    class: "item_result"
}
  , y3 = {
    class: "detail_item"
}
  , $3 = {
    class: "item_title"
}
  , T3 = {
    class: "item_result"
}
  , C3 = {
    class: "draw_result"
}
  , w3 = {
    class: "detail_item"
}
  , L3 = {
    class: "item_title"
}
  , N3 = {
    key: 1,
    class: "item_result"
}
  , z3 = {
    class: "detail_item"
}
  , I3 = {
    class: "item_title"
}
  , x3 = {
    class: "detail_item"
}
  , S3 = {
    class: "item_title"
}
  , R3 = {
    class: "item_result"
}
  , G3 = {
    class: "detail_item"
}
  , B3 = {
    class: "item_title"
}
  , M3 = {
    class: "item_result"
}
  , A3 = F({
    __name: "RecordList",
    props: {
        mayrecord: {
            type: Array,
            required: !0
        }
    },
    setup(s) {
        const {t: i} = bt()
          , {filterGameType: o} = Je()
          , c = v(-1)
          , p = r => {
            c.value == r ? c.value = -1 : c.value = r
        }
          , b = (r, g) => {
            if (g == 1)
                switch (r) {
                case 0:
                    return i("bettingResultState3");
                case 1:
                    return i("hasWon");
                case 2:
                    return i("bettingResultState1");
                case 3:
                    return i("xosoTxt76");
                default:
                    return ""
                }
            else
                switch (r) {
                case 0:
                    return "fail";
                case 1:
                    return "success";
                case 2:
                    return "wait";
                case 3:
                    return "ing";
                default:
                    return "ing"
                }
        }
          , l = r => {
            switch (r) {
            case "Big":
                return i("big");
            case "Drawn":
                return i("binguoHe");
            case "Small":
                return i("small");
            default:
                return r
            }
        }
        ;
        return (r, g) => (n(),
        a("div", A$, [t("div", P$, [(n(!0),
        a(R, null, B(r.mayrecord, (u, m) => (n(),
        a(R, {
            key: m
        }, [t("div", {
            class: "MyGameRecordList__C-item",
            onClick: _ => p(m)
        }, [t("div", {
            class: G(["MyGameRecordList__C-item-l", d(o)(Number(u.gameType), u.selectType).className])
        }, e(l(u.selectType)), 3), t("div", O$, [t("div", q$, [t("div", j$, e(u.issueNumber), 1), t("div", H$, e(u.addTime), 1)]), t("div", {
            class: G(["MyGameRecordList__C-item-r", b(u.state, 2)])
        }, [t("div", {
            class: G(b(u.state, 2))
        }, e(b(u.state, 1)), 3), u.premium ? (n(),
        a("span", W$, e(d(zt)(u.profitAmount)), 1)) : C("v-if", !0)], 2)])], 8, D$), m == c.value ? (n(),
        a("div", E$, [t("div", F$, e(r.$t("details")), 1), t("div", V$, [t("div", U$, e(r.$t("orderNoMay")), 1), t("div", K$, [q(e(u.orderNumber) + " ", 1), (n(),
        a("svg", {
            onClick: _ => d(Ve)(u.orderNumber),
            xmlns: "http://www.w3.org/2000/svg",
            width: "24",
            height: "24",
            viewBox: "0 0 24 24",
            fill: "none"
        }, Y$, 8, X$))])]), t("div", J$, [t("div", t3, e(r.$t("issueMay")), 1), t("div", e3, [q(e(u.issueNumber) + " ", 1), (n(),
        a("svg", {
            onClick: _ => d(Ve)(u.issueNumber),
            xmlns: "http://www.w3.org/2000/svg",
            width: "24",
            height: "24",
            viewBox: "0 0 24 24",
            fill: "none"
        }, o3, 8, i3))])]), t("div", s3, [t("div", l3, e(r.$t("gamePlay")), 1), t("div", c3, e(d(o)(Number(u.gameType), u.selectType).playerName), 1)]), t("div", r3, [t("div", u3, e(r.$t("amountMay")), 1), t("div", d3, e(u.amount), 1)]), t("div", p3, [t("div", g3, e(r.$t("multiple")), 1), t("div", m3, e(u.figure), 1)]), t("div", b3, [t("div", _3, e(r.$t("afterTaxAmount")), 1), t("div", v3, e(u.realAmount), 1)]), t("div", k3, [t("div", h3, e(r.$t("tax")), 1), t("div", f3, e(u.serviceCharge || "-"), 1)]), t("div", y3, [t("div", $3, e(r.$t("winTips3")), 1), t("div", T3, [t("div", {
            class: G(["draw_num", `${u.sumCount ? d(o)(Number(u.gameType), u.selectType).className : ""}`])
        }, e(u.sumCount || "-"), 3), u.premium ? (n(!0),
        a(R, {
            key: 0
        }, B(u.premium.split(""), _ => (n(),
        a("div", C3, e(_), 1))), 256)) : C("v-if", !0)])]), t("div", w3, [t("div", L3, e(r.$t("betting")), 1), u.gameType === "2" || u.gameType === "1" ? (n(),
        a("div", {
            key: 0,
            class: G(["item_result item_bet", `${d(o)(Number(u.gameType), u.selectType).className}`])
        }, e(u.selectType), 3)) : (n(),
        a("div", N3, [(n(!0),
        a(R, null, B(u.selectType.split(""), _ => (n(),
        a("div", {
            class: G(["item_result item_bet item_alike", `${d(o)(Number(u.gameType), u.selectType).className}`])
        }, e(_), 3))), 256))]))]), t("div", z3, [t("div", I3, e(r.$t("statusMay")), 1), t("div", {
            class: G(["item_result", b(u.state, 2)])
        }, e(b(u.state, 1)), 3)]), t("div", x3, [t("div", S3, e(r.$t("winOrLose")), 1), t("div", R3, e(u.profitAmount ? d(zt)(u.profitAmount) : "-"), 1)]), t("div", G3, [t("div", B3, e(r.$t("createTime")), 1), t("div", M3, e(u.addTime), 1)])])) : C("v-if", !0)], 64))), 128))])]))
    }
});
const P3 = V(A3, [["__scopeId", "data-v-8073d5d0"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/Home/AllLotteryGames/Bingo/RecordList.vue"]])
  , D3 = {
    class: "record-container"
}
  , O3 = {
    class: "WinTrx__C-head-more"
}
  , q3 = F({
    __name: "index",
    setup(s) {
        const i = st()
          , o = () => {
            i.back()
        }
          , c = v([])
          , p = v({
            pageSize: 20
        })
          , b = () => {}
          , l = () => {}
          , r = v("");
        return (g, u) => {
            const m = H("NavBar");
            return n(),
            a("div", D3, [L(m, {
                "left-arrow": "",
                onClickLeft: o,
                "background-color": "#0a4529",
                title: g.$t("xosoTxt73")
            }, {
                right: P( () => [t("div", O3, [t("div", {
                    onClick: u[0] || (u[0] = _ => b())
                }), t("div", {
                    class: G({
                        disableVoice: r.value == "2"
                    }),
                    onClick: l
                }, null, 2)])]),
                _: 1
            }, 8, ["title"]), L(ka, {
                list: c.value,
                "onUpdate:list": u[1] || (u[1] = _ => c.value = _),
                pageQuery: p.value,
                "onUpdate:pageQuery": u[2] || (u[2] = _ => p.value = _),
                api: d(kd),
                distance: 100,
                ref: "listRef",
                isAutoLoad: !0
            }, {
                content: P( () => [L(P3, {
                    mayrecord: c.value
                }, null, 8, ["mayrecord"])]),
                _: 1
            }, 8, ["list", "pageQuery", "api"])])
        }
    }
});
const j3 = V(q3, [["__scopeId", "data-v-5e0daa42"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/views/home/AllLotteryGames/BinguoRecord/index.vue"]])
  , DB = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: j3
}, Symbol.toStringTag, {
    value: "Module"
}))
  , H3 = s => (wt("data-v-6c7a1db6"),
s = s(),
Lt(),
s)
  , W3 = {
    class: "Betting__Popup"
}
  , E3 = {
    class: "Betting__Popup-head"
}
  , F3 = {
    class: "Betting__Popup-head-title"
}
  , V3 = {
    class: "Betting__Popup-head-selectName"
}
  , U3 = {
    class: "Betting__Popup-body"
}
  , K3 = {
    class: "Betting__Popup-body-line"
}
  , X3 = {
    class: "Betting__Popup-body-line-list"
}
  , Q3 = ["onClick"]
  , Z3 = {
    class: "Betting__Popup-body-line"
}
  , Y3 = {
    class: "Betting__Popup-body-line-btnL"
}
  , J3 = {
    class: "Betting__Popup-body-line"
}
  , t5 = H3( () => t("div", null, null, -1))
  , e5 = {
    class: "Betting__Popup-body-line-list"
}
  , i5 = ["onClick"]
  , n5 = {
    class: "Betting__Popup-body-line"
}
  , a5 = {
    class: "Betting__Popup-foot"
}
  , o5 = {
    class: "Betting__Popup-foot-s bgcolor"
}
  , s5 = {
    class: "Betting__Popup-PreSale"
}
  , l5 = {
    class: "Betting__Popup-PreSale-head"
}
  , c5 = {
    class: "Betting__Popup-PreSale-body"
}
  , r5 = {
    class: "Betting__Popup-PreSale-foot"
}
  , u5 = F({
    __name: "BettingPopup",
    props: {
        selectInfo: {
            type: Object,
            default: () => ({})
        },
        bettingPopupShow: {
            type: Boolean,
            default: v(!1)
        },
        actionItem: {
            type: Object,
            default: () => ({})
        }
    },
    emits: ["update:bettingPopupShow", "update:selectInfo", "clearBetting", "submitBetting"],
    setup(s, {emit: i}) {
        const o = s
          , {t: c} = bt()
          , p = v(!1)
          , b = v(!0)
          , l = Q( () => o.actionItem.scopeList || [])
          , r = v([1, 5, 10, 20, 50, 100])
          , g = Q({
            get() {
                return o.bettingPopupShow || !1
            },
            set(y) {
                i("update:bettingPopupShow", y)
            }
        })
          , u = y => {
            switch (y) {
            case 1:
                o.selectInfo.count > 1 && (o.selectInfo.count--,
                k());
                break;
            case 2:
                o.selectInfo.count++,
                k();
                break
            }
        }
          , m = y => {
            y > 0 && (o.selectInfo.count = parseInt(y),
            k())
        }
          , _ = y => {
            o.selectInfo.count = y,
            k()
        }
          , T = y => {
            o.selectInfo.coin = y,
            k()
        }
          , f = () => {
            p.value = !1,
            b.value = !0
        }
          , N = () => {
            b.value ? i("submitBetting") : fe(c("agreePresaleRules"))
        }
          , k = () => {
            o.selectInfo.allCoin = o.selectInfo.coin * o.selectInfo.count
        }
        ;
        return (y, $) => {
            const h = H("van-field")
              , I = H("van-popup")
              , w = Ot("throttle-click");
            return n(),
            a(R, null, [C(" 投注内容 begin "), L(I, {
                show: g.value,
                "onUpdate:show": $[6] || ($[6] = x => g.value = x),
                position: "bottom",
                round: !0,
                "close-on-click-overlay": !1
            }, {
                default: P( () => [t("div", W3, [t("div", E3, [t("div", F3, e(s.actionItem.lotteryName), 1), t("div", V3, [t("span", null, e(d(c)("choose")), 1), t("span", null, e(s.selectInfo.selectCon), 1)])]), t("div", U3, [t("div", K3, [q(e(d(c)("amount")) + " ", 1), t("div", X3, [(n(!0),
                a(R, null, B(l.value, (x, z) => (n(),
                a("div", {
                    key: z,
                    class: G(["Betting__Popup-body-line-item", {
                        bgcolor: s.selectInfo.coin == x
                    }]),
                    onClick: S => T(x)
                }, e(x), 11, Q3))), 128))])]), t("div", Z3, [q(e(d(c)("numbers")) + " ", 1), t("div", Y3, [t("div", {
                    class: G(["Betting__Popup-btn", {
                        bgcolor: s.selectInfo.count > 0
                    }]),
                    onClick: $[0] || ($[0] = x => u(1))
                }, "-", 2), L(h, {
                    class: "Betting__Popup-input",
                    modelValue: s.selectInfo.count,
                    "onUpdate:modelValue": $[1] || ($[1] = x => s.selectInfo.count = x),
                    type: "digit",
                    maxlength: 4,
                    onInput: m
                }, null, 8, ["modelValue"]), t("div", {
                    class: "Betting__Popup-btn bgcolor",
                    onClick: $[2] || ($[2] = x => u(2))
                }, "+")])]), t("div", J3, [t5, t("div", e5, [(n(!0),
                a(R, null, B(r.value, (x, z) => (n(),
                a("div", {
                    key: z,
                    class: G(["Betting__Popup-body-line-item", {
                        bgcolor: s.selectInfo.count == x
                    }]),
                    onClick: S => _(x)
                }, " X" + e(x), 11, i5))), 128))])]), t("div", n5, [t("span", {
                    class: G(["Betting__Popup-agree", {
                        active: b.value
                    }]),
                    onClick: $[3] || ($[3] = x => b.value = !b.value)
                }, e(d(c)("agree")), 3), t("span", {
                    onClick: $[4] || ($[4] = x => p.value = !0),
                    class: "Betting__Popup-preSaleShow"
                }, e(d(c)("presaleRules")), 1)])]), t("div", a5, [t("div", {
                    class: "Betting__Popup-foot-c",
                    onClick: $[5] || ($[5] = x => i("clearBetting"))
                }, e(d(c)("cancel")), 1), dt((n(),
                a("div", o5, [q(e(d(c)("totalAmount")) + " " + e(d(zt)(s.selectInfo.count * s.selectInfo.coin || 0)), 1)])), [[w, {
                    handler: N,
                    wait: 2e3
                }]])])])]),
                _: 1
            }, 8, ["show"]), C(" 规则弹层 begin"), L(I, {
                show: p.value,
                "onUpdate:show": $[7] || ($[7] = x => p.value = x),
                "close-on-click-overlay": !1,
                round: ""
            }, {
                default: P( () => [t("div", s5, [t("div", l5, e(d(c)("presaleRules")), 1), t("div", c5, e(y.$t("betPopTXT")), 1), t("div", r5, [t("div", {
                    class: "Betting__Popup-PreSale-foot-btn",
                    onClick: f
                }, e(d(c)("iKonw")), 1)])])]),
                _: 1
            }, 8, ["show"])], 64)
        }
    }
});
const d5 = V(u5, [["__scopeId", "data-v-6c7a1db6"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/Home/AllLotteryGames/ChangLong/BettingPopup.vue"]])
  , p5 = {
    class: "changLong__C"
}
  , g5 = {
    class: "changLong__C-bet"
}
  , m5 = {
    class: "changLong__C-bet-l"
}
  , b5 = {
    class: "num"
}
  , _5 = {
    class: "time"
}
  , v5 = {
    class: "other"
}
  , k5 = {
    class: "remark"
}
  , h5 = {
    class: "issue"
}
  , f5 = ["onClick"]
  , y5 = ["onClick"]
  , $5 = ["onClick"]
  , T5 = ["onClick"]
  , C5 = ["onClick"]
  , w5 = ["onClick"]
  , L5 = ["onClick"]
  , N5 = ["onClick"]
  , z5 = ["onClick"]
  , I5 = ["onClick"]
  , x5 = ["onClick"]
  , oa = 5
  , S5 = F({
    __name: "Bet",
    setup(s) {
        const i = Mi.global.t
          , o = v(!1)
          , c = v({})
          , p = v({
            coin: 0,
            count: 1,
            allCoin: 0,
            gametype: 0,
            typeid: 1,
            issuenumber: "2020",
            selecttype: 1,
            selectCon: ""
        })
          , b = Uo([]);
        let l = null;
        const r = (h, I, w, x, z) => {
            if (b.value[I].action = w,
            c.value = h,
            p.value.selectCon = x,
            p.value.coin = h.scopeList[0],
            p.value.typeid = h.type,
            p.value.gametype = h.bettingGameType,
            h.type > 4 && h.type != 30)
                z == "big" ? p.value.selecttype = "H" : z == "small" ? p.value.selecttype = "L" : p.value.selecttype = z;
            else {
                const S = {
                    red: 10,
                    green: 11,
                    violet: 12,
                    big: 13,
                    small: 14
                };
                p.value.selecttype = S[z]
            }
            p.value.issuenumber = h.issueNumber,
            o.value = !0
        }
          , g = v(!1)
          , u = async () => {
            if (l && clearInterval(l),
            g.value)
                return;
            g.value = !0;
            const h = await nt(ws({
                gameType: -1
            }));
            if (g.value = !1,
            !h)
                return;
            const I = h.data.serviceTime;
            b.value = h.data.list.map(w => {
                let x = new Date(I).getTime()
                  , z = new Date(w.startTime).getTime()
                  , S = (x - z) / 1e3;
                return S > w.intervalM * 60 && (S = w.intervalM * 60),
                w.scopeList = w.scope.split("|").map(M => Number(M)),
                w.passTime = Math.floor(w.intervalM * 60 - S),
                w.time1 = 0,
                w.time2 = Math.floor(w.passTime / 60),
                w.time3 = Math.floor(w.passTime % 60 / 10),
                w.time4 = Math.floor(w.passTime % 10),
                w
            }
            ),
            l = setInterval(function() {
                m()
            }, 1e3)
        }
          , m = () => {
            const h = b.value.length;
            let I = !1;
            for (let w = 0; w < h; w++) {
                let x = b.value[w];
                if (x.passTime < oa && x.issueNumber == c.value.issueNumber && _(),
                x.passTime > 0)
                    x.time2 = Math.floor(x.passTime / 60),
                    x.time3 = Math.floor(x.passTime % 60 / 10),
                    x.time4 = Math.floor(x.passTime % 10),
                    x.passTime--;
                else {
                    I = !1,
                    clearInterval(l),
                    u();
                    break
                }
                I = x.time3 + x.time4 == 0
            }
            Ko(b),
            I && (clearInterval(l),
            u())
        }
          , _ = () => {
            o.value = !1;
            let h = b.value.findIndex(I => JSON.stringify(I) == JSON.stringify(c.value));
            h != -1 && (b.value[h].action = 0),
            p.value.coin = c.value.scopeList ? c.value.scopeList[0] : 0,
            p.value.count = 1,
            c.value = {}
        }
          , T = () => {
            const {typeid: h=0} = p.value;
            h && (h < 5 || h == 30 ? N() : h < 9 ? y() : k())
        }
          , f = h => h < 5 || h == 30 ? "winGo" : h < 9 ? "Fd" : "k3"
          , N = async () => {
            const h = await nt(za({
                typeId: p.value.typeid,
                issuenumber: p.value.issuenumber,
                amount: p.value.coin,
                betCount: Number(p.value.count),
                gameType: p.value.gametype,
                selectType: p.value.selecttype
            }));
            (h == null ? void 0 : h.code) === 0 && (fe(i("code" + h.msgCode)),
            _())
        }
          , k = async () => {
            let {coin: h, count: I, issuenumber: w, gametype: x, selecttype: z, typeid: S} = p.value;
            const M = await nt(Ia({
                amount: h,
                betCount: Number(I),
                gameType: x.toString(),
                selectType: z,
                typeId: S,
                issuenumber: w
            }));
            (M == null ? void 0 : M.code) === 0 && (fe(i("code" + M.msgCode)),
            _())
        }
          , y = async () => {
            let {coin: h, count: I, issuenumber: w, gametype: x, selecttype: z, typeid: S} = p.value;
            const M = {
                issuenumber: w,
                typeId: S,
                amount: h,
                betCount: Number(I),
                gameType: x,
                selectType: z
            }
              , A = await nt($a(M));
            (A == null ? void 0 : A.code) === 0 && (fe(i("code" + A.msgCode)),
            _())
        }
          , $ = h => h == "H" ? "B" : h.trim() == "L" ? "S" : h;
        return Tt( () => {
            u()
        }
        ),
        Ee( () => {
            clearInterval(l)
        }
        ),
        Mt( () => ve().visibility, h => {
            u()
        }
        ),
        (h, I) => (n(),
        a(R, null, [t("div", p5, [(n(!0),
        a(R, null, B(b.value, (w, x) => (n(),
        a("div", g5, [t("div", m5, [t("div", {
            class: G(["titel", [f(w.type)]])
        }, e(w.lotteryName), 3), t("div", b5, [q(e(w.issueNumber) + " ", 1), t("span", _5, e(`${w.time1}${w.time2}:${w.time3}${w.time4}`), 1)]), t("div", v5, [t("div", k5, e(w.remark), 1), t("div", {
            class: G(["gameResult", "bg-" + w.gameResult])
        }, e($(w.gameResult)), 3), t("div", h5, e(w.issue) + e(h.$t("betIssues")), 1)])]), t("div", {
            class: G(["changLong__C-bet-r", {
                disable: w.passTime < oa
            }])
        }, [w.gameType == 0 ? (n(),
        a(R, {
            key: 0
        }, [t("div", {
            class: G({
                active: w.action == 1
            }),
            onClick: z => r(w, x, 1, h.$t("betBig"), "big")
        }, e(h.$t("betBig")), 11, f5), t("div", {
            class: G({
                active: w.action == 2
            }),
            onClick: z => r(w, x, 2, h.$t("betSmall"), "small")
        }, e(h.$t("betSmall")), 11, y5)], 64)) : C("v-if", !0), w.gameType == 1 ? (n(),
        a(R, {
            key: 1
        }, [t("div", {
            class: G({
                active: w.action == 1
            }),
            onClick: z => r(w, x, 1, h.$t("betRed"), "red")
        }, e(h.$t("betRed")), 11, $5), t("div", {
            class: G({
                active: w.action == 2
            }),
            onClick: z => r(w, x, 2, h.$t("betGreen"), "green")
        }, e(h.$t("betGreen")), 11, T5), t("div", {
            class: G({
                active: w.action == 3
            }),
            onClick: z => r(w, x, 3, h.$t("betPurple"), "violet")
        }, e(h.$t("betPurple")), 11, C5)], 64)) : C("v-if", !0), w.gameType == 2 ? (n(),
        a(R, {
            key: 2
        }, [t("div", {
            class: G({
                active: w.action == 1
            }),
            onClick: z => r(w, x, 1, h.$t("betOdd"), "O")
        }, e(h.$t("betOdd")), 11, w5), t("div", {
            class: G({
                active: w.action == 2
            }),
            onClick: z => r(w, x, 2, h.$t("betEven"), "E")
        }, e(h.$t("betEven")), 11, L5)], 64)) : C("v-if", !0), w.gameType == 3 ? (n(),
        a(R, {
            key: 3
        }, [t("div", {
            class: G({
                active: w.action == 1
            }),
            onClick: z => r(w, x, 1, h.$t("betWithSingle"), "O")
        }, e(h.$t("betWithSingle")), 11, N5), t("div", {
            class: G({
                active: w.action == 2
            }),
            onClick: z => r(w, x, 2, h.$t("betWithDouble"), "E")
        }, e(h.$t("betWithDouble")), 11, z5)], 64)) : C("v-if", !0), w.gameType == 4 ? (n(),
        a(R, {
            key: 4
        }, [t("div", {
            class: G({
                active: w.action == 1
            }),
            onClick: z => r(w, x, 1, h.$t("betWithBig"), "H")
        }, e(h.$t("betWithBig")), 11, I5), t("div", {
            class: G({
                active: w.action == 2
            }),
            onClick: z => r(w, x, 2, h.$t("betWithSmall"), "L")
        }, e(h.$t("betWithSmall")), 11, x5)], 64)) : C("v-if", !0)], 2)]))), 256))]), L(d5, {
            bettingPopupShow: o.value,
            selectInfo: p.value,
            actionItem: c.value,
            onClearBetting: _,
            onSubmitBetting: T
        }, null, 8, ["bettingPopupShow", "selectInfo", "actionItem"])], 64))
    }
});
const R5 = V(S5, [["__scopeId", "data-v-91d808d9"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/Home/AllLotteryGames/ChangLong/Bet.vue"]])
  , G5 = {
    class: "MyGameRecord__C"
}
  , B5 = {
    key: 0,
    class: "MyGameRecord__C-head"
}
  , M5 = {
    class: "MyGameRecord__C-body"
}
  , A5 = {
    key: 1,
    class: "MyGameRecord__C-body-empty"
}
  , P5 = {
    key: 1,
    class: "MyGameRecord__C-foot"
}
  , D5 = {
    class: "MyGameRecord__C-foot-page"
}
  , O5 = F({
    __name: "MyGameRecord",
    props: {
        typeid: {
            type: Number,
            required: !0
        },
        ApiFun: {
            type: Function,
            required: !0
        },
        goPathName: {
            type: String,
            required: !0
        },
        hasHead: {
            type: Boolean,
            required: !0,
            default: !0
        }
    },
    setup(s, {expose: i}) {
        const o = s
          , c = st()
          , p = v(4)
          , b = v(20)
          , l = v(1)
          , r = v([])
          , g = T => {
            c.push({
                name: T
            })
        }
          , u = () => {
            l.value--,
            _()
        }
          , m = () => {
            l.value++,
            _()
        }
          , _ = async (T=!1) => {
            if (o.typeid == null)
                return;
            T && (l.value = 1);
            const [f,N] = await ne(o.ApiFun({
                pageSize: b.value,
                pageNo: l.value,
                typeId: o.typeid
            }));
            N && (r.value = (N == null ? void 0 : N.list) || [],
            p.value = (N == null ? void 0 : N.totalPage) || 0)
        }
        ;
        return i({
            getData: _
        }),
        ye( () => {
            _()
        }
        ),
        (T, f) => {
            const N = H("svg-icon")
              , k = H("van-icon");
            return n(),
            a("div", G5, [T.hasHead ? (n(),
            a("div", B5, [t("div", {
                class: "MyGameRecord__C-head-moreB",
                onClick: f[0] || (f[0] = y => g(T.goPathName))
            }, [q(e(T.$t("more")) + " ", 1), L(N, {
                name: "rightCircle"
            })])])) : C("v-if", !0), t("div", M5, [r.value.length ? (n(),
            J(Tn, {
                key: 0,
                mayrecord: r.value
            }, null, 8, ["mayrecord"])) : (n(),
            a("div", A5, [L(ge)]))]), r.value.length ? (n(),
            a("div", P5, [t("div", {
                class: G(["MyGameRecord__C-foot-previous", {
                    disabled: l.value <= 1
                }]),
                onClick: u
            }, [L(k, {
                name: "arrow-left",
                class: "MyGameRecord__C-icon",
                size: "20"
            })], 2), t("div", D5, e(l.value) + "/" + e(p.value), 1), t("div", {
                class: G(["MyGameRecord__C-foot-next", {
                    disabled: l.value >= p.value
                }]),
                onClick: m
            }, [L(k, {
                name: "arrow",
                class: "MyGameRecord__C-icon",
                size: "20"
            })], 2)])) : C("v-if", !0)])
        }
    }
});
const Ln = V(O5, [["__scopeId", "data-v-4b21e13b"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/Home/AllLotteryGames/WinGo/MyGameRecord.vue"]])
  , q5 = {
    class: "MyGameRecord__C"
}
  , j5 = {
    key: 0,
    class: "MyGameRecord__C-head"
}
  , H5 = {
    class: "MyGameRecord__C-body"
}
  , W5 = {
    key: 1,
    class: "MyGameRecord__C-body-empty"
}
  , E5 = {
    key: 1,
    class: "MyGameRecord__C-foot"
}
  , F5 = {
    class: "MyGameRecord__C-foot-page"
}
  , V5 = F({
    __name: "MyGameRecord",
    props: {
        typeid: {
            type: Number,
            required: !0
        },
        goPathName: {
            type: String,
            required: !0
        },
        hasHead: {
            type: Boolean,
            required: !0,
            default: !0
        }
    },
    setup(s, {expose: i}) {
        const o = s
          , c = st()
          , p = v(4)
          , b = v(20)
          , l = v(1)
          , r = v([])
          , g = f => {
            c.push({
                name: f
            })
        }
          , u = () => {
            l.value--,
            _()
        }
          , m = () => {
            l.value++,
            _()
        }
          , _ = async (f=!1) => {
            if (o.typeid == null)
                return;
            f && (l.value = 1);
            const N = await nt(La({
                pageSize: b.value,
                pageNo: l.value,
                typeId: o.typeid
            }))
              , k = (N == null ? void 0 : N.data.list) || [];
            for (let y = 0; k.length > y; y++) {
                let $ = k[y].gameType.split(",")
                  , h = k[y].selectType.split(",");
                for (let I = 0; $.length > I; I++)
                    if ($[I] == "1" || $[I] == "2" || $[I] == "3")
                        k[y].gameType = "1",
                        k[y].oneList = h;
                    else if ($[I] == "5" || $[I] == "6") {
                        let w = []
                          , x = []
                          , z = [];
                        for (let S = 0; h.length > S; S++) {
                            if (h[S] == "|11|" || h[S] == "|22|" || h[S] == "|33|" || h[S] == "|44|" || h[S] == "|55|" || h[S] == "|66|") {
                                let M = h[S].split("|");
                                M.pop(),
                                M.shift(),
                                w.push(M.join())
                            }
                            if (h[S] == ":11:" || h[S] == ":22:" || h[S] == ":33:" || h[S] == ":44:" || h[S] == ":55:" || h[S] == ":66:") {
                                let M = h[S].split(":");
                                M.pop(),
                                M.shift(),
                                x.push(M.join())
                            }
                            if (h[S] == ":1:" || h[S] == ":2:" || h[S] == ":3:" || h[S] == ":4:" || h[S] == ":5:" || h[S] == ":6:") {
                                let M = h[S].split(":");
                                M.pop(),
                                M.shift(),
                                z.push(M.join())
                            }
                        }
                        k[y].gameType = "2",
                        k[y].oneList = w,
                        k[y].towList = T(x, z)
                    } else if ($[I] == "7" || $[I] == "8") {
                        let w = []
                          , x = !1;
                        for (let z = 0; h.length > z; z++) {
                            if (h[z] == "|111|" || h[z] == "|222|" || h[z] == "|333|" || h[z] == "|444|" || h[z] == "|555|" || h[z] == "|666|") {
                                let S = h[z].split("|");
                                S.pop(),
                                S.shift(),
                                w.push(S.join())
                            }
                            h[z] == "|AAA|" && (x = !0),
                            k[y].oneList = w,
                            k[y].towList = x,
                            k[y].gameType = "3"
                        }
                    } else if ($[I] == "9" || $[I] == "10" || $[I] == "4") {
                        let w = []
                          , x = !1
                          , z = [];
                        for (let S = 0; h.length > S; S++) {
                            if (h[S] == "|1|" || h[S] == "|2|" || h[S] == "|3|" || h[S] == "|4|" || h[S] == "|5|" || h[S] == "|6|") {
                                let M = h[S].split("|");
                                M.pop(),
                                M.shift(),
                                w.push(M.join())
                            }
                            if (h[S] == "|ABC|" && (x = !0),
                            h[S] == ".1." || h[S] == ".2." || h[S] == ".3." || h[S] == ".4." || h[S] == ".5." || h[S] == ".6.") {
                                let M = h[S].split(".");
                                M.pop(),
                                M.shift(),
                                z.push(M.join())
                            }
                        }
                        k[y].oneList = w,
                        k[y].towList = x,
                        k[y].threeList = z,
                        k[y].gameType = "4"
                    }
            }
            r.value = k || [],
            p.value = (N == null ? void 0 : N.data.totalPage) || 0
        }
          , T = (f, N) => {
            let k = [];
            for (var y = 0; f.length > y; y++) {
                let h = f[y]
                  , I = [];
                for (var $ = 0; N.length > $; $++)
                    I.push(N[$]);
                if (I.length > 0) {
                    let w = I.sort().join(",");
                    k.push(h + "|" + w)
                }
            }
            return k.sort()
        }
        ;
        return i({
            getData: _
        }),
        ye( () => {
            _()
        }
        ),
        (f, N) => {
            const k = H("svg-icon")
              , y = H("van-icon");
            return n(),
            a("div", q5, [f.hasHead ? (n(),
            a("div", j5, [t("div", {
                class: "MyGameRecord__C-head-moreB",
                onClick: N[0] || (N[0] = $ => g(f.goPathName))
            }, [q(e(f.$t("more")) + " ", 1), L(k, {
                name: "rightCircle"
            })])])) : C("v-if", !0), t("div", H5, [r.value.length ? (n(),
            J(Xa, {
                key: 0,
                mayrecord: r.value
            }, null, 8, ["mayrecord"])) : (n(),
            a("div", W5, [L(ge)]))]), r.value.length ? (n(),
            a("div", E5, [t("div", {
                class: G(["MyGameRecord__C-foot-previous", {
                    disabled: l.value <= 1
                }]),
                onClick: u
            }, [L(y, {
                name: "arrow-left",
                class: "MyGameRecord__C-icon",
                size: "20"
            })], 2), t("div", F5, e(l.value) + "/" + e(p.value), 1), t("div", {
                class: G(["MyGameRecord__C-foot-next", {
                    disabled: l.value >= p.value
                }]),
                onClick: m
            }, [L(y, {
                name: "arrow",
                class: "MyGameRecord__C-icon",
                size: "20"
            })], 2)])) : C("v-if", !0)])
        }
    }
});
const Za = V(V5, [["__scopeId", "data-v-cffd8c9f"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/Home/AllLotteryGames/K3/MyGameRecord.vue"]])
  , U5 = {
    class: "BetRecord__C"
}
  , K5 = ["innerHTML"]
  , X5 = F({
    __name: "BetRecord",
    setup(s) {
        const i = {
            Win: Ln,
            FD: Ka,
            K3: Za
        }
          , o = $e()
          , c = v()
          , p = v(0)
          , b = v(0)
          , l = v("wingo")
          , r = Q( () => o[`${l.value}`])
          , g = v([{
            name: "WinGo",
            com: "Win"
        }, {
            name: "5D Lotre",
            com: "FD"
        }, {
            name: "K3Lotre",
            com: "K3"
        }])
          , u = v(1)
          , m = async () => {
            p.value === 0 ? (await o.getWinGoData(),
            l.value = "wingo") : p.value === 1 ? (await o.get5DData(),
            l.value = "fiveD") : (await o.getK3Data(),
            l.value = "k3"),
            u.value = r.value[b.value].typeID,
            ie( () => {
                c.value && c.value.getData()
            }
            )
        }
        ;
        return Tt(async () => {
            m()
        }
        ),
        (_, T) => {
            const f = H("van-tab")
              , N = H("van-tabs");
            return n(),
            a("div", U5, [L(N, {
                class: "BetRecord__C-gameTab",
                active: p.value,
                "onUpdate:active": T[1] || (T[1] = k => p.value = k),
                onClick: m
            }, {
                default: P( () => [(n(!0),
                a(R, null, B(g.value, (k, y) => (n(),
                J(f, {
                    key: y,
                    title: k.name
                }, {
                    default: P( () => [L(N, {
                        class: "BetRecord__C-timeTab",
                        active: b.value,
                        "onUpdate:active": T[0] || (T[0] = $ => b.value = $)
                    }, {
                        default: P( () => [t("template", null, [(n(!0),
                        a(R, null, B(r.value, ($, h) => (n(),
                        J(f, {
                            key: h
                        }, {
                            title: P( () => [t("div", {
                                innerHTML: $.typeName.replace(/<br ?\/?>/, "")
                            }, null, 8, K5)]),
                            _: 2
                        }, 1024))), 128))])]),
                        _: 2
                    }, 1032, ["active"])]),
                    _: 2
                }, 1032, ["title"]))), 128))]),
                _: 1
            }, 8, ["active"]), (n(),
            J(We(i[g.value[p.value].com]), {
                ref_key: "RecRef",
                ref: c,
                typeid: u.value,
                "has-head": !1,
                ApiFun: d(kn),
                "go-path-name": "0"
            }, null, 8, ["typeid", "ApiFun"]))])
        }
    }
});
const Q5 = V(X5, [["__scopeId", "data-v-7c263a55"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/Home/AllLotteryGames/ChangLong/BetRecord.vue"]])
  , Z5 = {
    class: "changLong__C"
}
  , Y5 = F({
    __name: "index",
    setup(s) {
        const i = st()
          , o = v(0);
        function c() {
            i.go(-1)
        }
        return Tt( () => {}
        ),
        (p, b) => {
            const l = H("NavBar")
              , r = H("van-tab")
              , g = H("van-tabs");
            return n(),
            a("div", Z5, [L(l, {
                "left-arrow": "",
                title: p.$t("loongAssistant"),
                class: "main",
                onClickLeft: c
            }, null, 8, ["title"]), L(g, {
                class: "changLong__C-tab",
                active: o.value,
                "onUpdate:active": b[0] || (b[0] = u => o.value = u)
            }, {
                default: P( () => [L(r, {
                    title: p.$t("latestLoong")
                }, null, 8, ["title"]), L(r, {
                    title: p.$t("myBet")
                }, null, 8, ["title"])]),
                _: 1
            }, 8, ["active"]), o.value == 0 ? (n(),
            J(R5, {
                key: 0
            })) : (n(),
            J(Q5, {
                key: 1
            }))])
        }
    }
});
const J5 = V(Y5, [["__scopeId", "data-v-6aad721b"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/views/home/AllLotteryGames/ChangLong/index.vue"]])
  , OB = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: J5
}, Symbol.toStringTag, {
    value: "Module"
}))
  , Ya = s => (wt("data-v-75b35bf5"),
s = s(),
Lt(),
s)
  , tT = {
    class: "K3TL__C"
}
  , eT = {
    class: "K3TL__C-l1"
}
  , iT = {
    class: "left"
}
  , nT = Ya( () => t("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: "33",
    height: "32",
    viewBox: "0 0 33 32",
    fill: "none"
}, [t("path", {
    d: "M9.0484 25.8284L9.04089 25.8359L9.03366 25.8437C8.47797 26.4402 7.97942 26.8014 7.56631 26.9797C7.15908 27.1556 6.87147 27.141 6.67169 27.055C6.46753 26.967 6.24252 26.7559 6.06263 26.3149C5.88195 25.8718 5.76602 25.2377 5.76602 24.3993V9.38602C5.76602 6.69019 6.09509 5.23943 6.86083 4.42092C7.61326 3.61665 8.94055 3.26602 11.4593 3.26602H21.5393C24.0584 3.26602 25.3852 3.61676 26.1358 4.42054C26.8997 5.23844 27.226 6.68864 27.2193 9.38453V9.38602V24.386C27.2193 25.2248 27.1041 25.8592 26.9242 26.3024C26.7451 26.7438 26.5211 26.9543 26.3182 27.0418C26.1198 27.1275 25.8328 27.1424 25.4244 26.9663C25.0105 26.7878 24.5102 26.4264 23.9512 25.8299C23.2918 25.1224 22.4328 24.7733 21.5701 24.8202C20.7074 24.8672 19.8916 25.3075 19.3127 26.0793L19.3123 26.0799L17.9676 27.8772C17.9673 27.8776 17.967 27.878 17.9667 27.8785C17.5231 28.4638 16.9844 28.7094 16.4927 28.7094C16.001 28.7094 15.4623 28.4638 15.0187 27.8785C15.0184 27.878 15.0181 27.8776 15.0177 27.8772L13.6733 26.0802C13.6732 26.0801 13.6732 26.08 13.6731 26.0799C12.5033 24.515 10.4028 24.3993 9.05577 25.8211L9.0484 25.8284ZM8.93935 14.666C8.93935 15.7307 9.80798 16.5993 10.8727 16.5993C11.9374 16.5993 12.806 15.7307 12.806 14.666C12.806 13.6013 11.9374 12.7327 10.8727 12.7327C9.80798 12.7327 8.93935 13.6013 8.93935 14.666ZM8.93935 9.33268C8.93935 10.3974 9.80798 11.266 10.8727 11.266C11.9374 11.266 12.806 10.3974 12.806 9.33268C12.806 8.26798 11.9374 7.39935 10.8727 7.39935C9.80798 7.39935 8.93935 8.26798 8.93935 9.33268ZM14.806 16.266H22.1393C23.0174 16.266 23.7393 15.5441 23.7393 14.666C23.7393 13.788 23.0174 13.066 22.1393 13.066H14.806C13.928 13.066 13.206 13.788 13.206 14.666C13.206 15.5441 13.928 16.266 14.806 16.266ZM14.806 10.9327H22.1393C23.0174 10.9327 23.7393 10.2107 23.7393 9.33268C23.7393 8.45465 23.0174 7.73268 22.1393 7.73268H14.806C13.928 7.73268 13.206 8.45465 13.206 9.33268C13.206 10.2107 13.928 10.9327 14.806 10.9327Z",
    stroke: "currentColor",
    "stroke-width": "1.2"
})], -1))
  , aT = {
    class: "K3TL__C-l2"
}
  , oT = {
    class: "K3TL__C-time"
}
  , sT = Ya( () => t("div", {
    notime: ""
}, ":", -1))
  , lT = {
    class: "K3TL__C-l3"
}
  , cT = {
    class: "box"
}
  , rT = F({
    __name: "TimeLeft",
    props: {
        currentInfo: {
            type: Object,
            default: () => ({
                gameNo: "loading",
                currentTime: "",
                beginTime: "",
                passTime: 180,
                time1: 0,
                time2: 0,
                time3: 0,
                time4: 0
            })
        },
        premium: {
            type: String,
            default: "666"
        },
        currentGame: {
            type: Object,
            default: () => ({})
        }
    },
    setup(s) {
        const i = s
          , o = Q( () => [...i.premium])
          , c = v(!1)
          , p = $e()
          , b = () => {
            c.value = !0,
            p.getK3Rule(i.currentGame.typeID)
        }
        ;
        return (l, r) => (n(),
        a(R, null, [t("div", tT, [t("div", eT, [t("div", iT, [t("div", null, e(l.$t("k3Number")), 1), t("div", {
            class: "K3TL__C-rule",
            onClick: b
        }, [nT, q(" " + e(l.$t("winTrxIndicate")), 1)])]), t("div", null, e(l.$t("k3TimeLeftToBuy")), 1)]), t("div", aT, [t("div", null, e(i.currentInfo.gameNo), 1), t("div", oT, [t("div", null, e(s.currentInfo.time1), 1), t("div", null, e(s.currentInfo.time2), 1), sT, t("div", null, e(s.currentInfo.time3), 1), t("div", null, e(s.currentInfo.time4), 1)])]), t("div", lT, [t("div", cT, [(n(!0),
        a(R, null, B(o.value, (g, u) => (n(),
        a("div", {
            key: u,
            class: G(["num" + g])
        }, null, 2))), 128))])])]), C(" 规则弹层 begin"), L(qi, {
            howPlayShow: c.value,
            gamePresentation: s.currentGame.gamePresentation,
            onClose: r[0] || (r[0] = g => c.value = !1)
        }, null, 8, ["howPlayShow", "gamePresentation"])], 64))
    }
});
const uT = V(rT, [["__scopeId", "data-v-75b35bf5"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/Home/AllLotteryGames/K3/TimeLeft.vue"]])
  , dT = {
    class: "K3B__C-bettingList"
}
  , pT = ["onClick"]
  , gT = {
    key: 1,
    class: ""
}
  , mT = {
    key: 2,
    class: "K3B__C-odds-rate"
}
  , bT = {
    key: 3,
    class: "K3B__C-odds-rate"
}
  , _T = {
    key: 4,
    class: "K3B__C-odds-rate"
}
  , vT = F({
    __name: "Betting1",
    props: {
        OddsList: {
            type: Array,
            required: !0
        },
        betnumList: {
            type: Array,
            required: !0
        }
    },
    emits: ["showP", "upAll"],
    setup(s, {expose: i, emit: o}) {
        const c = s
          , {t: p} = bt()
          , b = v([{
            num: 3,
            odds: 191.16,
            chack: !1
        }, {
            num: 4,
            odds: 63.72,
            chack: !1
        }, {
            num: 5,
            odds: 31.86,
            chack: !1
        }, {
            num: 6,
            odds: 19.11,
            chack: !1
        }, {
            num: 7,
            odds: 12.74,
            chack: !1
        }, {
            num: 8,
            odds: 9.1,
            chack: !1
        }, {
            num: 9,
            odds: 7.64,
            chack: !1
        }, {
            num: 10,
            odds: 7.08,
            chack: !1
        }, {
            num: 11,
            odds: 7.08,
            chack: !1
        }, {
            num: 12,
            odds: 7.64,
            chack: !1
        }, {
            num: 13,
            odds: 9.1,
            chack: !1
        }, {
            num: 14,
            odds: 12.74,
            chack: !1
        }, {
            num: 15,
            odds: 19.11,
            chack: !1
        }, {
            num: 16,
            odds: 31.86,
            chack: !1
        }, {
            num: 17,
            odds: 63.72,
            chack: !1
        }, {
            num: 18,
            odds: 191.16,
            chack: !1
        }, {
            num: "A",
            odds: 2,
            chack: !1
        }, {
            num: "B",
            odds: 2,
            chack: !1
        }, {
            num: "C",
            odds: 2,
            chack: !1
        }, {
            num: "D",
            odds: 2,
            chack: !1
        }])
          , l = T => {
            switch (T) {
            case "A":
                return p("k3Big");
            case "B":
                return p("k3Small");
            case "C":
                return p("k3Odd");
            case "D":
                return p("k3Even");
            default:
                return T
            }
        }
          , r = (T, f) => {
            f < 16 ? b.value[f].chack ? m(T, f) : (c.betnumList.push(T.num),
            b.value[f].chack = !0) : g(T, f),
            c.betnumList.length > 0 ? o("showP", !0) : o("showP", !1),
            o("upAll")
        }
          , g = (T, f) => {
            switch (f) {
            case 16:
                u(T, f, 17);
                break;
            case 17:
                u(T, f, 16);
                break;
            case 18:
                u(T, f, 19);
                break;
            case 19:
                u(T, f, 18);
                break
            }
        }
          , u = (T, f, N) => {
            b.value[N].chack && m(b.value[N], N),
            b.value[f].chack ? m(T, f) : (c.betnumList.push(T.num),
            b.value[f].chack = !0)
        }
          , m = (T, f) => {
            b.value[f].chack = !1;
            let N = c.betnumList.indexOf(T.num);
            N > -1 && c.betnumList.splice(N, 1)
        }
        ;
        return i({
            clearList: () => {
                b.value = b.value.map(T => (T.chack = !1,
                T))
            }
        }),
        (T, f) => (n(),
        a("div", dT, [(n(!0),
        a(R, null, B(b.value, (N, k) => (n(),
        a("div", {
            class: G("num num" + N.num),
            key: k,
            onClick: y => r(N, k)
        }, [k < 16 ? (n(),
        a("div", {
            key: 0,
            class: G(k % 2 == 0 ? "ball rball" : "ball gball")
        }, [t("div", {
            class: G("K3B__C-odds-bet num" + N.num)
        }, e(l(N.num)), 3)], 2)) : (n(),
        a("div", gT, e(l(N.num)), 1)), k < 16 ? (n(),
        a("div", mT, e(c.OddsList[k] && (c.OddsList[k].playRate || c.OddsList[k].playRate_Original)) + "X ", 1)) : k < 18 ? (n(),
        a("div", bT, e(c.OddsList[16] && (c.OddsList[16].playRate || c.OddsList[16].playRate_Original)) + "X ", 1)) : (n(),
        a("div", _T, e(c.OddsList[17] && (c.OddsList[17].playRate || c.OddsList[17].playRate_Original)) + "X ", 1))], 10, pT))), 128))]))
    }
});
const kT = V(vT, [["__scopeId", "data-v-ed0c8e79"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/Home/AllLotteryGames/K3/Betting1.vue"]])
  , hT = {
    class: "K3B__C-betting2"
}
  , fT = {
    class: "K3B__C-betting2-tip1"
}
  , yT = {
    key: 0
}
  , $T = {
    class: "K3B__C-betting2-line1 mb30"
}
  , TT = ["onClick"]
  , CT = {
    class: "K3B__C-betting2-tip1"
}
  , wT = {
    key: 0
}
  , LT = {
    class: "K3B__C-betting2-line2"
}
  , NT = ["onClick"]
  , zT = {
    class: ""
}
  , IT = {
    class: "K3B__C-betting2-line3"
}
  , xT = ["onClick"]
  , ST = {
    class: ""
}
  , RT = F({
    __name: "Betting2",
    props: {
        OddsList: {
            type: Array,
            required: !0
        },
        numList: {
            type: null,
            required: !0
        },
        betnumList: {
            type: Array,
            required: !0
        },
        numTow: {
            type: Array,
            required: !0
        },
        numOne: {
            type: Array,
            required: !0
        },
        numChack: {
            type: Boolean,
            required: !0
        }
    },
    emits: ["showP", "upAll", "selectNum", "onQuestion"],
    setup(s, {emit: i}) {
        const o = s
          , c = (l, r, g) => {
            let u = l.num
              , m = l.num + "" + l.num;
            if (g == 1)
                if (o.numList[r].chackOne) {
                    o.numList[r].chackOne = !1;
                    let _ = o.numTow.indexOf(m);
                    _ > -1 && o.numTow.splice(_, 1)
                } else {
                    o.numList[r].chackOne = !0,
                    o.numList[r].chackTow = !1;
                    let _ = o.numOne.indexOf(u);
                    _ > -1 && o.numOne.splice(_, 1),
                    o.numTow.push(m)
                }
            else if (o.numList[r].chackTow) {
                o.numList[r].chackTow = !1;
                let _ = o.numOne.indexOf(u);
                _ > -1 && o.numOne.splice(_, 1)
            } else {
                o.numList[r].chackTow = !0,
                o.numList[r].chackOne = !1;
                let _ = o.numTow.indexOf(m);
                _ > -1 && o.numTow.splice(_, 1),
                o.numOne.push(u)
            }
            i("selectNum"),
            o.numTow.length > 0 && o.numOne.length > 0 || o.betnumList.length > 0 ? i("showP", !0) : i("showP", !1)
        }
          , p = (l, r) => {
            let g = l.num + "" + l.num;
            if (o.numList[r].chack) {
                o.numList[r].chack = !1;
                let u = o.betnumList.indexOf(g);
                u > -1 && o.betnumList.splice(u, 1)
            } else
                o.betnumList.push(g),
                o.betnumList.sort(),
                o.numList[r].chack = !0;
            o.numChack || o.betnumList.length > 0 || o.numTow.length > 0 && o.numOne.length > 0 ? i("showP", !0) : i("showP", !1)
        }
          , b = (l, r) => {
            i("onQuestion", l, r)
        }
        ;
        return Tt( () => {}
        ),
        (l, r) => {
            const g = H("van-icon");
            return n(),
            a("div", hT, [t("div", fT, [q(e(l.$t("k3bet2Desc1")), 1), l.OddsList[20] ? (n(),
            a("span", yT, "(" + e(l.OddsList[20].playRate ? l.OddsList[20].playRate : l.OddsList[20].playRate_Original) + ")", 1)) : C("v-if", !0), L(g, {
                onClick: r[0] || (r[0] = u => b(l.$t("k3bet2Desc2"), [5, 5])),
                class: "icon",
                color: "#FA574A",
                size: "16",
                name: "question"
            })]), t("div", $T, [(n(!0),
            a(R, null, B(l.numList, (u, m) => (n(),
            a("div", {
                class: G({
                    active: u.chack
                }),
                key: m,
                onClick: _ => p(u, m)
            }, [t("div", null, e(u.num) + e(u.num), 1)], 10, TT))), 128))]), t("div", CT, [q(e(l.$t("k3bet2Desc3")), 1), l.OddsList[19] ? (n(),
            a("span", wT, "(" + e(l.OddsList[19].playRate ? l.OddsList[19].playRate : l.OddsList[19].playRate_Original) + ")", 1)) : C("v-if", !0), L(g, {
                onClick: r[1] || (r[1] = u => b(l.$t("k3bet2Desc4"), [6, 1, 6])),
                class: "icon",
                color: "#FA574A",
                size: "16",
                name: "question"
            })]), t("div", LT, [(n(!0),
            a(R, null, B(l.numList, (u, m) => (n(),
            a("div", {
                class: G({
                    active: u.chackOne
                }),
                key: m,
                onClick: _ => c(u, m, 1)
            }, [t("div", zT, e(u.num) + e(u.num), 1)], 10, NT))), 128))]), t("div", IT, [(n(!0),
            a(R, null, B(l.numList, (u, m) => (n(),
            a("div", {
                class: G({
                    active: u.chackTow
                }),
                key: m,
                onClick: _ => c(u, m, 2)
            }, [t("div", ST, e(u.num), 1)], 10, xT))), 128))])])
        }
    }
});
const GT = V(RT, [["__scopeId", "data-v-5c28a69e"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/Home/AllLotteryGames/K3/Betting2.vue"]])
  , BT = {
    class: "K3B__C-betting3"
}
  , MT = {
    class: "K3B__C-betting3-tip1"
}
  , AT = {
    key: 0
}
  , PT = {
    class: "K3B__C-betting3-line1 mb30"
}
  , DT = ["onClick"]
  , OT = {
    class: "K3B__C-betting3-tip1"
}
  , qT = {
    key: 0
}
  , jT = F({
    __name: "Betting3",
    props: {
        OddsList: {
            type: Array,
            required: !0
        },
        numList: {
            type: null,
            required: !0
        },
        betnumList: {
            type: null,
            required: !0
        },
        numChack: {
            type: null,
            required: !0
        },
        numTow: {
            type: null,
            required: !0
        },
        numOne: {
            type: null,
            required: !0
        }
    },
    emits: ["showP", "upAll", "selectNum", "cNumChack", "onQuestion"],
    setup(s, {emit: i}) {
        const o = s
          , c = (l, r) => {
            let g = l.num + "" + l.num + l.num;
            if (o.numList[r].chack) {
                o.numList[r].chack = !1;
                let u = o.betnumList.indexOf(g);
                u > -1 && o.betnumList.splice(u, 1)
            } else
                o.betnumList.push(g),
                o.betnumList.sort(),
                o.numList[r].chack = !0;
            o.numChack || o.betnumList.length > 0 || o.numTow.length > 0 && o.numOne.length > 0 ? i("showP", !0) : i("showP", !1)
        }
          , p = () => {
            i("cNumChack"),
            ie( () => {
                o.numChack || o.betnumList.length > 0 || o.numTow.length > 1 || o.numOne.length > 2 ? i("showP", !0) : i("showP", !1)
            }
            )
        }
          , b = (l, r) => {
            i("onQuestion", l, r)
        }
        ;
        return Tt( () => {}
        ),
        (l, r) => {
            const g = H("van-icon");
            return n(),
            a("div", BT, [t("div", MT, [q(e(l.$t("k3bet3Desc1")) + " ", 1), l.OddsList[21] ? (n(),
            a("span", AT, "(" + e(l.OddsList[21].playRate ? l.OddsList[21].playRate : l.OddsList[21].playRate_Original) + ")", 1)) : C("v-if", !0), L(g, {
                onClick: r[0] || (r[0] = u => b(l.$t("k3bet3Desc2"), [6, 6, 6])),
                class: "icon",
                color: "#FA574A",
                size: "16",
                name: "question"
            })]), t("div", PT, [(n(!0),
            a(R, null, B(l.numList, (u, m) => (n(),
            a("div", {
                class: G({
                    active: u.chack
                }),
                key: m,
                onClick: _ => c(u, m)
            }, [t("div", null, e(u.num) + e(u.num) + e(u.num), 1)], 10, DT))), 128))]), t("div", OT, [q(e(l.$t("k3bet3Desc3")) + " ", 1), l.OddsList[22] ? (n(),
            a("span", qT, "(" + e(l.OddsList[22].playRate ? l.OddsList[22].playRate : l.OddsList[22].playRate_Original) + ")", 1)) : C("v-if", !0), L(g, {
                onClick: r[1] || (r[1] = u => b(l.$t("k3bet3Desc5"), [7, 7, 7])),
                class: "icon",
                color: "#FA574A",
                size: "16",
                name: "question"
            })]), t("div", {
                class: G(["K3B__C-betting3-btn", {
                    active: o.numChack
                }]),
                onClick: p
            }, e(l.$t("k3bet3Desc4")), 3)])
        }
    }
});
const HT = V(jT, [["__scopeId", "data-v-3deb049d"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/Home/AllLotteryGames/K3/Betting3.vue"]])
  , WT = {
    class: "K3B__C-betting4"
}
  , ET = {
    class: "K3B__C-betting4-tip1"
}
  , FT = {
    key: 0
}
  , VT = {
    class: "K3B__C-betting4-line1 mb30"
}
  , UT = ["onClick"]
  , KT = {
    class: "K3B__C-betting4-tip1"
}
  , XT = {
    key: 0
}
  , QT = {
    class: "K3B__C-betting4-tip1"
}
  , ZT = {
    key: 0
}
  , YT = {
    class: "K3B__C-betting4-line1"
}
  , JT = ["onClick"]
  , t4 = F({
    __name: "Betting4",
    props: {
        OddsList: {
            type: Array,
            required: !0
        },
        numList: {
            type: null,
            required: !0
        },
        numTow: {
            type: Array,
            required: !0
        },
        numOne: {
            type: Array,
            required: !0
        },
        numChack: {
            type: null,
            required: !0
        },
        betnumList: {
            type: null,
            required: !0
        }
    },
    emits: ["showP", "upAll", "selectNum", "cNumChack", "onQuestion"],
    setup(s, {emit: i}) {
        const o = s
          , c = (l, r, g) => {
            if (g == 1)
                if (o.numList[r].chackOne) {
                    o.numList[r].chackOne = !1;
                    var u = o.numOne.indexOf(l.num);
                    u > -1 && o.numOne.splice(u, 1)
                } else
                    o.numList[r].chackOne = !0,
                    o.numOne.push(l.num),
                    o.numOne.sort();
            else if (o.numList[r].chackTow) {
                o.numList[r].chackTow = !1;
                var r = o.numTow.indexOf(l.num);
                r > -1 && o.numTow.splice(r, 1)
            } else
                o.numList[r].chackTow = !0,
                o.numTow.push(l.num),
                o.numTow.sort();
            o.numChack || o.numTow.length > 1 || o.numOne.length > 2 ? i("showP", !0) : i("showP", !1)
        }
          , p = (l, r) => {
            i("onQuestion", l, r)
        }
          , b = () => {
            i("cNumChack"),
            ie( () => {
                o.numChack || o.betnumList.length > 0 || o.numTow.length > 1 || o.numOne.length > 2 ? i("showP", !0) : i("showP", !1)
            }
            )
        }
        ;
        return Tt( () => {}
        ),
        (l, r) => {
            const g = H("van-icon");
            return n(),
            a("div", WT, [t("div", ET, [q(e(l.$t("k3bet4Desc1")) + " ", 1), l.OddsList[23] ? (n(),
            a("span", FT, "(" + e(l.OddsList[23].playRate ? l.OddsList[23].playRate : l.OddsList[23].playRate_Original) + ")", 1)) : C("v-if", !0), L(g, {
                onClick: r[0] || (r[0] = u => p(l.$t("k3bet4Desc2"), [1, 2, 4])),
                class: "icon",
                color: "#FA574A",
                size: "16",
                name: "question"
            })]), t("div", VT, [(n(!0),
            a(R, null, B(l.numList, (u, m) => (n(),
            a("div", {
                class: G({
                    active: u.chackOne
                }),
                key: m,
                onClick: _ => c(u, m, 1)
            }, [t("div", null, e(u.num), 1)], 10, UT))), 128))]), t("div", KT, [q(e(l.$t("k3bet4Desc3")) + " ", 1), l.OddsList[24] ? (n(),
            a("span", XT, "(" + e(l.OddsList[24].playRate ? l.OddsList[24].playRate : l.OddsList[24].playRate_Original) + ")", 1)) : C("v-if", !0), L(g, {
                onClick: r[1] || (r[1] = u => p(l.$t("k3bet4Desc4"), [1, 2, 3])),
                class: "icon",
                color: "#FA574A",
                size: "16",
                name: "question"
            })]), t("div", {
                class: G(["K3B__C-betting4-btn", {
                    active: l.numChack
                }]),
                onClick: b
            }, e(l.$t("betPopDesc7")), 3), t("div", QT, [q(e(l.$t("k3bet4Desc5")) + " ", 1), l.OddsList[18] ? (n(),
            a("span", ZT, "(" + e(l.OddsList[18].playRate ? l.OddsList[18].playRate : l.OddsList[18].playRate_Original) + ")", 1)) : C("v-if", !0), L(g, {
                onClick: r[2] || (r[2] = u => p(l.$t("k3bet4Desc6"), [1, 2])),
                class: "icon",
                color: "#FA574A",
                size: "16",
                name: "question"
            })]), t("div", YT, [(n(!0),
            a(R, null, B(l.numList, (u, m) => (n(),
            a("div", {
                class: G({
                    active: u.chackTow
                }),
                key: m,
                onClick: _ => c(u, m, 2)
            }, [t("div", null, e(u.num), 1)], 10, JT))), 128))])])
        }
    }
});
const e4 = V(t4, [["__scopeId", "data-v-bcf2c3f9"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/Home/AllLotteryGames/K3/Betting4.vue"]])
  , i4 = s => (wt("data-v-5f002ad4"),
s = s(),
Lt(),
s)
  , n4 = {
    class: "Betting__Popup-body"
}
  , a4 = {
    key: 0,
    class: "Betting__Popup-type1"
}
  , o4 = {
    class: "title"
}
  , s4 = {
    class: "list"
}
  , l4 = {
    key: 0,
    class: "Betting__Popup-type2"
}
  , c4 = {
    class: "title"
}
  , r4 = {
    class: "list"
}
  , u4 = {
    key: 1,
    class: "Betting__Popup-type2"
}
  , d4 = {
    class: "title"
}
  , p4 = {
    class: "list"
}
  , g4 = ["innerHTML"]
  , m4 = {
    key: 0,
    class: "Betting__Popup-type2"
}
  , b4 = {
    class: "title"
}
  , _4 = {
    class: "list"
}
  , v4 = {
    key: 1,
    class: "title"
}
  , k4 = {
    key: 2,
    class: "Betting__Popup-type2-r"
}
  , h4 = {
    key: 0,
    class: "Betting__Popup-type2"
}
  , f4 = {
    class: "title"
}
  , y4 = {
    class: "list"
}
  , $4 = {
    key: 1,
    class: "title"
}
  , T4 = {
    key: 2,
    class: "Betting__Popup-type2-r"
}
  , C4 = {
    key: 3,
    class: "Betting__Popup-type2"
}
  , w4 = {
    class: "title"
}
  , L4 = {
    class: "list"
}
  , N4 = {
    class: "Betting__Popup-body-line"
}
  , z4 = {
    class: "Betting__Popup-body-line-list"
}
  , I4 = ["onClick"]
  , x4 = {
    class: "Betting__Popup-body-line"
}
  , S4 = {
    class: "Betting__Popup-body-line-btnL"
}
  , R4 = {
    class: "Betting__Popup-body-line"
}
  , G4 = i4( () => t("div", null, null, -1))
  , B4 = {
    class: "Betting__Popup-body-line-list"
}
  , M4 = ["onClick"]
  , A4 = {
    class: "Betting__Popup-body-line"
}
  , P4 = {
    class: "Betting__Popup-foot"
}
  , D4 = {
    class: "Betting__Popup-foot-s bgcolor"
}
  , O4 = {
    class: "Betting__Popup-PreSale"
}
  , q4 = {
    class: "Betting__Popup-PreSale-head"
}
  , j4 = {
    class: "Betting__Popup-PreSale-body"
}
  , H4 = {
    class: "Betting__Popup-PreSale-foot"
}
  , W4 = F({
    __name: "BettingPopup",
    props: {
        currentInfo: {
            type: null,
            required: !0
        },
        currentGame: {
            type: null,
            required: !0
        },
        bettingPopupShow: {
            type: null,
            required: !0
        },
        betTypeList: {
            type: null,
            required: !0
        },
        betnumList: {
            type: Array,
            required: !0
        },
        numTow: {
            type: Array,
            required: !0
        },
        numOne: {
            type: Array,
            required: !0
        },
        actNav: {
            type: Number,
            required: !0
        },
        numTowList: {
            type: Array,
            required: !0
        },
        numChack: {
            type: null,
            required: !0
        }
    },
    emits: ["update:bettingPopupShow", "update:selectInfo", "clearBetting", "submitBetting"],
    setup(s, {expose: i, emit: o}) {
        const c = s
          , {t: p} = bt()
          , b = v(!1)
          , l = v(!0)
          , r = Q( () => c.currentGame.betMultiple.split("|"));
        Mt( () => c.bettingPopupShow, () => {
            g.value.coin = Number(c.betTypeList[0]),
            g.value.count = r.value[0]
        }
        );
        const g = v({
            coin: 0,
            count: r.value[0],
            allCoin: 0,
            gametype: 0,
            typeid: 1,
            issuenumber: "",
            selecttype: "1"
        });
        Mt( () => r, () => {
            g.value.count = r.value[0]
        }
        , {
            deep: !0,
            immediate: !0
        });
        let u = Q({
            get() {
                return $(),
                c.bettingPopupShow || !1
            },
            set(z) {
                o("update:bettingPopupShow", z)
            }
        });
        const m = z => {
            switch (z) {
            case 1:
                g.value.count > 1 && (g.value.count--,
                $());
                break;
            case 2:
                g.value.count++,
                $();
                break
            }
        }
          , _ = z => {
            z > 0 && (g.value.count = parseInt(z),
            $())
        }
          , T = z => {
            g.value.count = z,
            $()
        }
          , f = z => {
            g.value.coin = z,
            $()
        }
          , N = () => {
            b.value = !1,
            l.value = !0
        }
          , k = async () => {
            if (!l.value) {
                fe(p("agreePresaleRules"));
                return
            }
            let {coin: z, count: S, selecttype: M} = g.value;
            if (S == 0)
                return Pt(p("bteNoCount"));
            let A = null
              , D = c.betnumList;
            if (c.actNav === 0 && c.betnumList.length) {
                A = y(c.betnumList),
                D.sort();
                for (let X = 0; D.length > X; X++)
                    D[X] == "A" && (D[X] = "H"),
                    D[X] == "B" && (D[X] = "L"),
                    D[X] == "C" && (D[X] = "O"),
                    D[X] == "D" && (D[X] = "E");
                M = D.join(",")
            } else if (c.actNav == 1) {
                let X = []
                  , rt = ""
                  , ht = "";
                if (D.length > 0) {
                    let lt = [];
                    for (let at = 0; D.length > at; at++) {
                        let Y = "|" + D[at] + "|";
                        lt.push(Y)
                    }
                    ht = lt.join(","),
                    X.push(6)
                }
                if (c.numTowList.length > 0) {
                    let lt = []
                      , at = [];
                    for (let Y = 0; c.numOne.length > Y; Y++) {
                        let _t = ":" + c.numOne[Y] + ":";
                        lt.push(_t),
                        lt = lt.sort()
                    }
                    for (let Y = 0; c.numTow.length > Y; Y++) {
                        let _t = ":" + c.numTow[Y] + ":";
                        at.push(_t),
                        at = at.sort()
                    }
                    rt = at.join(",") + "," + lt.join(","),
                    X.push(5)
                }
                X = X.sort( (lt, at) => lt - at),
                A = X.join(","),
                rt && (M = rt),
                ht && (M = ht),
                rt && ht && (M = rt + "," + ht)
            } else if (c.actNav == 2) {
                let X = []
                  , rt = ""
                  , ht = "";
                if (D.length > 0) {
                    let lt = [];
                    for (let at = 0; D.length > at; at++) {
                        let Y = "|" + D[at] + "|";
                        lt.push(Y),
                        lt = lt.sort()
                    }
                    rt = lt.join(","),
                    X.push(7)
                }
                c.numChack && (ht = "|AAA|",
                X.push(8)),
                X = X.sort( (lt, at) => lt - at),
                A = X.join(","),
                rt && (M = rt),
                ht && (M = ht),
                rt && ht && (M = rt + "," + ht)
            } else if (c.actNav == 3) {
                let X = []
                  , rt = ""
                  , ht = ""
                  , lt = "";
                if (c.numOne.length > 2) {
                    let at = [];
                    for (let Y = 0; c.numOne.length > Y; Y++) {
                        let _t = "|" + c.numOne[Y] + "|";
                        at.push(_t),
                        at = at.sort()
                    }
                    rt = at.join(","),
                    X.push(9)
                }
                if (c.numChack && (ht = "|ABC|",
                X.push(10)),
                c.numTow.length > 1) {
                    let at = [];
                    for (let Y = 0; c.numTow.length > Y; Y++) {
                        let _t = "." + c.numTow[Y] + ".";
                        at.push(_t),
                        at = at.sort()
                    }
                    lt = at.join(","),
                    X.push(4)
                }
                X = X.sort( (at, Y) => at - Y),
                A = X.join(","),
                lt && (M = lt),
                rt && (M = rt),
                ht && (M = ht),
                rt && ht && (M = rt + "," + ht),
                lt && rt && (M = lt + "," + rt),
                lt && ht && (M = lt + "," + ht),
                lt && rt && ht && (M = lt + "," + rt + "," + ht)
            }
            const W = await nt(Ia({
                amount: z,
                betCount: Number(S),
                gameType: A,
                selectType: M,
                typeId: c.currentGame.typeID,
                issuenumber: c.currentInfo.gameNo
            }));
            (W == null ? void 0 : W.code) === 0 ? (fe(p("code" + (W == null ? void 0 : W.msgCode))),
            o("submitBetting", c.currentInfo.gameNo)) : o("clearBetting")
        }
          , y = z => {
            let S = [];
            for (let M = 0; z.length > M; M++) {
                if (z[M] == "3" || z[M] == "4" || z[M] == "5" || z[M] == "6" || z[M] == "7" || z[M] == "8" || z[M] == "9" || z[M] == "10" || z[M] == "11" || z[M] == "12" || z[M] == "13" || z[M] == "14" || z[M] == "15" || z[M] == "16" || z[M] == "17" || z[M] == "18") {
                    S.push(1);
                    continue
                }
                if (z[M] == "A" || z[M] == "B") {
                    S.push(2);
                    continue
                }
                if (z[M] == "C" || z[M] == "D") {
                    S.push(3);
                    continue
                }
            }
            return S = S.sort(function(M, A) {
                return M - A
            }),
            [...new Set(S)].join(",")
        }
          , $ = () => {
            const z = c.betnumList.length + h() + (c.numChack ? 1 : 0) + I(c.numOne, 3) + I(c.numTow);
            g.value.allCoin = g.value.coin * g.value.count * z
        }
          , h = () => {
            const z = c.numTowList.length;
            return z && c.numTowList[0].split("|")[1].split(",").length * z
        }
          , I = (z, S=2) => {
            if (c.actNav != 3)
                return 0;
            function M(D) {
                let W = 1;
                for (let X = 2; X <= D; X++)
                    W *= X;
                return W
            }
            const A = z.length;
            return A < S ? 0 : M(A) / (M(S) * M(A - S))
        }
          , w = z => {
            switch (z) {
            case "A":
                return p("betBig");
            case "B":
                return p("betSmall");
            case "C":
                return p("betOdd");
            case "D":
                return p("betEven");
            default:
                return z
            }
        }
          , x = z => {
            let S = z.split("|")
              , M = "";
            return S.forEach(A => {
                M += `<div>${A}</div>`
            }
            ),
            M
        }
        ;
        return i({
            setAllCoin: $
        }),
        (z, S) => {
            const M = H("van-field")
              , A = H("van-popup")
              , D = Ot("throttle-click");
            return n(),
            a(R, null, [C(" 投注内容 begin "), L(A, {
                show: d(u),
                "onUpdate:show": S[6] || (S[6] = W => de(u) ? u.value = W : u = W),
                position: "bottom",
                style: {
                    "box-shadow": "0px -18px 40px rgba(37, 37, 60, 0.26)"
                },
                round: !0,
                overlay: !1,
                "close-on-click-overlay": !1,
                "lock-scroll": !1
            }, {
                default: P( () => [t("div", n4, [z.actNav === 0 && z.betnumList.length ? (n(),
                a("div", a4, [t("p", o4, e(z.$t("betPopDesc1")), 1), t("div", s4, [(n(!0),
                a(R, null, B(z.betnumList, (W, X) => (n(),
                a("div", {
                    class: G(W % 2 === 0 ? "green" : "red num" + W),
                    key: X
                }, e(w(W)), 3))), 128))])])) : C("v-if", !0), z.actNav === 1 ? (n(),
                a(R, {
                    key: 1
                }, [z.betnumList.length ? (n(),
                a("div", l4, [t("p", c4, e(z.$t("betPopDesc2")), 1), t("div", r4, [(n(!0),
                a(R, null, B(z.betnumList, (W, X) => (n(),
                a("div", {
                    key: X,
                    class: "Betting__Popup-type2-d"
                }, e(w(W)), 1))), 128))])])) : C("v-if", !0), z.numTowList.length ? (n(),
                a("div", u4, [t("p", d4, e(z.$t("betPopDesc3")), 1), t("div", p4, [(n(!0),
                a(R, null, B(z.numTowList, (W, X) => (n(),
                a("div", {
                    key: X,
                    class: "Betting__Popup-type2-o",
                    innerHTML: x(W)
                }, null, 8, g4))), 128))])])) : C("v-if", !0)], 64)) : C("v-if", !0), z.actNav === 2 ? (n(),
                a(R, {
                    key: 2
                }, [z.betnumList.length ? (n(),
                a("div", m4, [t("p", b4, e(z.$t("betPopDesc4")), 1), t("div", _4, [(n(!0),
                a(R, null, B(z.betnumList, (W, X) => (n(),
                a("div", {
                    key: X,
                    class: "Betting__Popup-type2-d"
                }, e(w(W)), 1))), 128))])])) : C("v-if", !0), z.numChack ? (n(),
                a("p", v4, e(z.$t("betPopDesc5")), 1)) : C("v-if", !0), z.numChack ? (n(),
                a("div", k4, e(z.$t("k3bet3Desc4")), 1)) : C("v-if", !0)], 64)) : C("v-if", !0), z.actNav === 3 ? (n(),
                a(R, {
                    key: 3
                }, [z.numOne.length > 2 ? (n(),
                a("div", h4, [t("p", f4, e(z.$t("betPopDesc6")), 1), t("div", y4, [(n(!0),
                a(R, null, B(z.numOne, (W, X) => (n(),
                a("div", {
                    key: X,
                    class: "Betting__Popup-type2-d"
                }, e(w(W)), 1))), 128))])])) : C("v-if", !0), z.numChack ? (n(),
                a("p", $4, e(z.$t("betPopDesc7")), 1)) : C("v-if", !0), z.numChack ? (n(),
                a("div", T4, e(z.$t("betPopDesc7")), 1)) : C("v-if", !0), z.numTow.length > 1 ? (n(),
                a("div", C4, [t("p", w4, e(z.$t("betPopDesc8")), 1), t("div", L4, [(n(!0),
                a(R, null, B(z.numTow, (W, X) => (n(),
                a("div", {
                    key: X,
                    class: "Betting__Popup-type2-d"
                }, e(w(W)), 1))), 128))])])) : C("v-if", !0)], 64)) : C("v-if", !0), t("div", N4, [q(e(d(p)("amount")) + " ", 1), t("div", z4, [(n(!0),
                a(R, null, B(z.betTypeList, (W, X) => (n(),
                a("div", {
                    key: X,
                    class: G(["Betting__Popup-body-line-item", {
                        bgcolor: g.value.coin == W
                    }]),
                    onClick: rt => f(W)
                }, e(W), 11, I4))), 128))])]), t("div", x4, [q(e(d(p)("numbers")) + " ", 1), t("div", S4, [t("div", {
                    class: G(["Betting__Popup-btn", {
                        bgcolor: g.value.count > 0
                    }]),
                    onClick: S[0] || (S[0] = W => m(1))
                }, "-", 2), L(M, {
                    class: "Betting__Popup-input",
                    modelValue: g.value.count,
                    "onUpdate:modelValue": S[1] || (S[1] = W => g.value.count = W),
                    type: "digit",
                    maxlength: 4,
                    onInput: _
                }, null, 8, ["modelValue"]), t("div", {
                    class: "Betting__Popup-btn bgcolor",
                    onClick: S[2] || (S[2] = W => m(2))
                }, "+")])]), t("div", R4, [G4, t("div", B4, [(n(!0),
                a(R, null, B(r.value, (W, X) => (n(),
                a("div", {
                    key: X,
                    class: G(["Betting__Popup-body-line-item", {
                        bgcolor: g.value.count == W
                    }]),
                    onClick: rt => T(W)
                }, " X" + e(W), 11, M4))), 128))])]), t("div", A4, [t("span", {
                    class: G(["Betting__Popup-agree", {
                        active: l.value
                    }]),
                    onClick: S[3] || (S[3] = W => l.value = !l.value)
                }, e(d(p)("agree")), 3), t("span", {
                    onClick: S[4] || (S[4] = W => b.value = !0),
                    class: "Betting__Popup-preSaleShow"
                }, e(d(p)("presaleRules")), 1)])]), t("div", P4, [t("div", {
                    class: "Betting__Popup-foot-c",
                    onClick: S[5] || (S[5] = W => o("clearBetting"))
                }, e(d(p)("cancel")), 1), dt((n(),
                a("div", D4, [q(e(d(p)("totalAmount")) + " " + e(d(zt)(g.value.allCoin || 0)), 1)])), [[D, {
                    handler: k,
                    wait: 2e3
                }]])])]),
                _: 1
            }, 8, ["show"]), C(" 规则弹层 begin"), L(A, {
                show: b.value,
                "onUpdate:show": S[7] || (S[7] = W => b.value = W),
                "close-on-click-overlay": !1,
                round: ""
            }, {
                default: P( () => [t("div", O4, [t("div", q4, e(d(p)("presaleRules")), 1), t("div", j4, e(z.$t("betPopTXT")), 1), t("div", H4, [t("div", {
                    class: "Betting__Popup-PreSale-foot-btn",
                    onClick: N
                }, e(d(p)("iKonw")), 1)])])]),
                _: 1
            }, 8, ["show"])], 64)
        }
    }
});
const E4 = V(W4, [["__scopeId", "data-v-5f002ad4"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/Home/AllLotteryGames/K3/BettingPopup.vue"]])
  , F4 = {
    class: "K3B__C"
}
  , V4 = {
    class: "K3B__C-mark"
}
  , U4 = {
    class: "K3B__C-nav"
}
  , K4 = ["onClick"]
  , X4 = {
    class: "qpopup-box"
}
  , Q4 = {
    class: "qpopup-box-list"
}
  , Z4 = {
    class: "qpopup-box-txt"
}
  , Y4 = F({
    __name: "Betting",
    props: {
        currentInfo: {
            type: Object,
            default: () => ({})
        },
        ProhibitBuyTime: {
            type: Number,
            default: 5
        },
        currentGame: {
            type: Object,
            default: () => ({})
        }
    },
    emits: ["betting", "changeBettingP"],
    setup(s, {expose: i, emit: o}) {
        const c = s
          , {t: p} = bt()
          , b = {
            bt1: kT,
            bt2: GT,
            bt3: HT,
            bt4: e4
        }
          , l = v()
          , r = v()
          , g = v([])
          , u = v(0)
          , m = v([{
            name: p("totalBet"),
            comp: "bt1"
        }, {
            name: p("sameNum"),
            comp: "bt2"
        }, {
            name: p("numbersMatch"),
            comp: "bt3"
        }, {
            name: p("numbersUnmatch"),
            comp: "bt4"
        }])
          , _ = v([{
            num: 1,
            chack: !1,
            chackOne: !1,
            chackTow: !1
        }, {
            num: 2,
            chack: !1,
            chackOne: !1,
            chackTow: !1
        }, {
            num: 3,
            chack: !1,
            chackOne: !1,
            chackTow: !1
        }, {
            num: 4,
            chack: !1,
            chackOne: !1,
            chackTow: !1
        }, {
            num: 5,
            chack: !1,
            chackOne: !1,
            chackTow: !1
        }, {
            num: 6,
            chack: !1,
            chackOne: !1,
            chackTow: !1
        }])
          , T = v([])
          , f = v([])
          , N = v([])
          , k = v(!1)
          , y = v([])
          , $ = v(!1)
          , h = Q( () => (c.currentInfo.passTime < c.ProhibitBuyTime && w(),
        c.currentInfo.passTime < c.ProhibitBuyTime))
          , I = Q( () => c.currentGame.scope ? c.currentGame.scope.split("|").map(lt => Number(lt)) : [])
          , w = () => {
            $.value = !1,
            x()
        }
          , x = () => {
            r.value.clearList && r.value.clearList(),
            T.value = [],
            f.value = [],
            N.value = [],
            k.value = !1,
            y.value = [],
            _.value = [{
                num: 1,
                chack: !1,
                chackOne: !1,
                chackTow: !1
            }, {
                num: 2,
                chack: !1,
                chackOne: !1,
                chackTow: !1
            }, {
                num: 3,
                chack: !1,
                chackOne: !1,
                chackTow: !1
            }, {
                num: 4,
                chack: !1,
                chackOne: !1,
                chackTow: !1
            }, {
                num: 5,
                chack: !1,
                chackOne: !1,
                chackTow: !1
            }, {
                num: 6,
                chack: !1,
                chackOne: !1,
                chackTow: !1
            }]
        }
          , z = async () => {
            const lt = await nt(Ls());
            g.value = (lt == null ? void 0 : lt.data) || []
        }
          , S = () => {
            l.value.setAllCoin()
        }
          , M = lt => {
            u.value = lt,
            $.value = !1,
            x()
        }
          , A = () => {
            let lt = [];
            for (let at = 0; f.value.length > at; at++) {
                let Y = f.value[at]
                  , _t = [];
                for (let Gt = 0; N.value.length > Gt; Gt++)
                    _t.push(N.value[Gt]);
                if (_t.length > 0) {
                    let Gt = _t.sort().join(",");
                    lt.push(Y + "|" + Gt)
                }
            }
            y.value = lt.sort()
        }
          , D = async lt => {
            o("betting", lt),
            $.value = !1,
            x()
        }
          , W = v(!1)
          , X = v([])
          , rt = v("")
          , ht = (lt, at) => {
            rt.value = lt,
            X.value = at,
            W.value = !0
        }
        ;
        return Tt( () => {
            z()
        }
        ),
        i({
            bettingPopupShow: $
        }),
        (lt, at) => {
            const Y = H("van-popup");
            return n(),
            a("div", F4, [dt(t("div", V4, [t("div", null, e(c.currentInfo.time3 || "0"), 1), t("div", null, e(c.currentInfo.time4 || "0"), 1)], 512), [[Yt, h.value]]), t("div", U4, [(n(!0),
            a(R, null, B(m.value, (_t, Gt) => (n(),
            a("div", {
                key: Gt,
                class: G({
                    active: u.value == Gt
                }),
                onClick: jt => M(Gt)
            }, e(_t.name), 11, K4))), 128))]), (n(),
            J(We(b[m.value[u.value].comp]), {
                ref_key: "BetRef",
                ref: r,
                OddsList: g.value,
                numList: _.value,
                numTow: f.value,
                numOne: N.value,
                numChack: k.value,
                betnumList: T.value,
                onSelectNum: A,
                onShowP: at[0] || (at[0] = _t => $.value = _t),
                onUpAll: S,
                onCNumChack: at[1] || (at[1] = _t => k.value = !k.value),
                onOnQuestion: ht
            }, null, 40, ["OddsList", "numList", "numTow", "numOne", "numChack", "betnumList"])), L(E4, {
                ref_key: "betPopupRef",
                ref: l,
                currentInfo: c.currentInfo,
                bettingPopupShow: $.value,
                numTow: f.value,
                numOne: N.value,
                betTypeList: I.value,
                numTowList: y.value,
                currentGame: s.currentGame,
                actNav: u.value,
                betnumList: T.value,
                numChack: k.value,
                onClearBetting: w,
                onSubmitBetting: D
            }, null, 8, ["currentInfo", "bettingPopupShow", "numTow", "numOne", "betTypeList", "numTowList", "currentGame", "actNav", "betnumList", "numChack"]), C(" 玩法提示 "), L(Y, {
                class: "qpopup",
                show: W.value,
                "onUpdate:show": at[2] || (at[2] = _t => W.value = _t),
                "close-on-click-overlay": !1,
                closeable: "",
                "close-icon": "close",
                "close-icon-position": "bottom-left",
                round: ""
            }, {
                default: P( () => [t("div", X4, [t("div", Q4, [(n(!0),
                a(R, null, B(X.value, (_t, Gt) => (n(),
                a("div", {
                    class: G("num num" + _t),
                    key: Gt
                }, null, 2))), 128))]), t("div", Z4, e(rt.value), 1)])]),
                _: 1
            }, 8, ["show"])])
        }
    }
});
const J4 = V(Y4, [["__scopeId", "data-v-8a4509d7"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/Home/AllLotteryGames/K3/Betting.vue"]])
  , tC = {
    class: "GameRecord__C"
}
  , eC = {
    class: "GameRecord__C-head"
}
  , iC = {
    class: "GameRecord__C-body"
}
  , nC = {
    class: "GameRecord__C-body-premium"
}
  , aC = {
    key: 1,
    class: "GameRecord__C-body-empty"
}
  , oC = {
    key: 0,
    class: "GameRecord__C-foot"
}
  , sC = {
    class: "GameRecord__C-foot-page"
}
  , lC = F({
    __name: "GameRecord",
    props: {
        typeid: {
            type: Number,
            required: !0
        }
    },
    setup(s, {expose: i}) {
        const o = s
          , c = v([])
          , p = v(4)
          , b = v(10)
          , l = v(1)
          , r = () => {
            l.value--,
            u()
        }
          , g = () => {
            l.value++,
            u()
        }
          , u = async (m=!1) => {
            if (o.typeid == null)
                return;
            m && (l.value = 1);
            const [_,T] = await ne(fn({
                pageSize: b.value,
                pageNo: l.value,
                typeId: o.typeid
            }));
            c.value = T.list || [],
            p.value = T.totalPage
        }
        ;
        return i({
            getData: u
        }),
        ye( () => {
            u()
        }
        ),
        (m, _) => {
            const T = H("van-col")
              , f = H("van-row")
              , N = H("van-icon");
            return n(),
            a("div", tC, [t("div", eC, [L(f, null, {
                default: P( () => [L(T, {
                    span: "10"
                }, {
                    default: P( () => [q(e(m.$t("gameRecordNum")), 1)]),
                    _: 1
                }), L(T, {
                    span: "4"
                }, {
                    default: P( () => [q(e(m.$t("gameRecordTotal")), 1)]),
                    _: 1
                }), L(T, {
                    span: "10"
                }, {
                    default: P( () => [q(e(m.$t("gameRecordResult")), 1)]),
                    _: 1
                })]),
                _: 1
            })]), t("div", iC, [c.value.length ? (n(!0),
            a(R, {
                key: 0
            }, B(c.value, (k, y) => (n(),
            J(f, {
                key: y
            }, {
                default: P( () => [L(T, {
                    span: "10"
                }, {
                    default: P( () => [q(e(k.issueNumber), 1)]),
                    _: 2
                }, 1024), L(T, {
                    span: "1"
                }, {
                    default: P( () => [t("span", null, e(k.sumCount), 1)]),
                    _: 2
                }, 1024), L(T, {
                    span: "3"
                }, {
                    default: P( () => [t("span", null, e(k.sumCount > 10 ? m.$t("big") : m.$t("small")), 1)]),
                    _: 2
                }, 1024), L(T, {
                    span: "3"
                }, {
                    default: P( () => [t("span", null, e(k.sumCount % 2 ? m.$t("k3Odd") : m.$t("k3Even")), 1)]),
                    _: 2
                }, 1024), L(T, {
                    span: "6"
                }, {
                    default: P( () => [t("div", nC, [(n(!0),
                    a(R, null, B(k.premium, ($, h) => (n(),
                    a("div", {
                        key: h,
                        class: G("n" + $)
                    }, null, 2))), 128))])]),
                    _: 2
                }, 1024)]),
                _: 2
            }, 1024))), 128)) : (n(),
            a("div", aC, [L(ge)]))]), c.value.length ? (n(),
            a("div", oC, [t("div", {
                class: G(["GameRecord__C-foot-previous", {
                    disabled: l.value <= 1
                }]),
                onClick: r
            }, [L(N, {
                name: "arrow-left",
                class: "GameRecord__C-icon",
                size: "20"
            })], 2), t("div", sC, e(l.value) + "/" + e(p.value), 1), t("div", {
                class: G(["GameRecord__C-foot-next", {
                    disabled: l.value >= p.value
                }]),
                onClick: g
            }, [L(N, {
                name: "arrow",
                class: "GameRecord__C-icon",
                size: "20"
            })], 2)])) : C("v-if", !0)])
        }
    }
});
const cC = V(lC, [["__scopeId", "data-v-4e09079f"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/Home/AllLotteryGames/K3/GameRecord.vue"]])
  , rC = {
    class: "Trend__C"
}
  , uC = {
    class: "Trend__C-head"
}
  , dC = {
    class: "Trend__C-body"
}
  , pC = {
    class: "Trend__C-body-premium"
}
  , gC = {
    class: "Trend__C-body-gameText"
}
  , mC = {
    key: 1,
    class: "Trend__C-body-empty"
}
  , bC = {
    key: 0,
    class: "Trend__C-foot"
}
  , _C = {
    class: "Trend__C-foot-page"
}
  , vC = F({
    __name: "Trend",
    props: {
        typeid: {
            type: Number,
            required: !0
        }
    },
    setup(s, {expose: i}) {
        const o = s
          , {t: c} = bt()
          , p = v([])
          , b = v(4)
          , l = v(10)
          , r = v(1)
          , g = () => {
            r.value--,
            m()
        }
          , u = () => {
            r.value++,
            m()
        }
          , m = async (f=!1) => {
            if (o.typeid == null)
                return;
            f && (r.value = 1);
            const [N,k] = await ne(fn({
                pageSize: l.value,
                pageNo: r.value,
                typeId: o.typeid
            }));
            p.value = k.list.map(y => {
                let $ = [0, 0, 0, 0, 0, 0]
                  , h = y.premium.split("").map(Number)
                  , I = y.premium.split("").map(Number);
                for (let w = 0; $.length > w; w++)
                    $[h[w] - 1] = h[w];
                return y.Premiums = $,
                y.AllEqual = T(I),
                y
            }
            ) || [],
            b.value = k.totalPage
        }
          , _ = v([c("trendTXT1"), c("trendTXT2"), c("trendTXT3"), c("trendTXT4")])
          , T = f => {
            let N = [0, 0, 0, 0, 0, 0]
              , k = f.sort()
              , y = 2;
            for (let $ = 0; $ < k.length - 1; $++)
                k[$] == k[$ + 1] && (N[k[$] - 1] = y++);
            return N
        }
        ;
        return i({
            getData: m
        }),
        ye( () => {
            m()
        }
        ),
        (f, N) => {
            const k = H("van-col")
              , y = H("van-row")
              , $ = H("van-icon");
            return n(),
            a("div", rC, [t("div", uC, [L(y, null, {
                default: P( () => [L(k, {
                    span: "9"
                }, {
                    default: P( () => [q(e(f.$t("trendNumber")), 1)]),
                    _: 1
                }), L(k, {
                    span: "5"
                }, {
                    default: P( () => [q(e(f.$t("trendResult")), 1)]),
                    _: 1
                }), L(k, {
                    span: "10"
                }, {
                    default: P( () => [q(e(f.$t("trendNum")), 1)]),
                    _: 1
                })]),
                _: 1
            })]), t("div", dC, [p.value.length ? (n(!0),
            a(R, {
                key: 0
            }, B(p.value, (h, I) => (n(),
            J(y, {
                key: I
            }, {
                default: P( () => [L(k, {
                    span: "9"
                }, {
                    default: P( () => [q(e(h.issueNumber), 1)]),
                    _: 2
                }, 1024), L(k, {
                    span: "5"
                }, {
                    default: P( () => [t("div", pC, [(n(!0),
                    a(R, null, B(h.premium, (w, x) => (n(),
                    a("div", {
                        key: x,
                        class: G("n" + w)
                    }, null, 2))), 128))])]),
                    _: 2
                }, 1024), L(k, {
                    span: "10"
                }, {
                    default: P( () => [t("div", gC, [t("span", null, e(_.value[h.gameType]), 1)])]),
                    _: 2
                }, 1024)]),
                _: 2
            }, 1024))), 128)) : (n(),
            a("div", mC, [L(ge)]))]), p.value.length ? (n(),
            a("div", bC, [t("div", {
                class: G(["Trend__C-foot-previous", {
                    disabled: r.value <= 1
                }]),
                onClick: g
            }, [L($, {
                name: "arrow-left",
                class: "Trend__C-icon",
                size: "20"
            })], 2), t("div", _C, e(r.value) + "/" + e(b.value), 1), t("div", {
                class: G(["Trend__C-foot-next", {
                    disabled: r.value >= b.value
                }]),
                onClick: u
            }, [L($, {
                name: "arrow",
                class: "Trend__C-icon",
                size: "20"
            })], 2)])) : C("v-if", !0)])
        }
    }
});
const kC = V(vC, [["__scopeId", "data-v-4159c83a"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/Home/AllLotteryGames/K3/Trend.vue"]])
  , hC = {
    key: 1,
    class: "WinningTip__C-body-l1"
}
  , fC = {
    class: "WinningTip__C-body-l2"
}
  , yC = {
    class: "line1"
}
  , $C = {
    class: "line2"
}
  , TC = {
    class: "yuan"
}
  , CC = {
    class: "WinningTip__C-body-l3"
}
  , wC = {
    key: 0,
    class: "isLose"
}
  , LC = {
    class: "head"
}
  , NC = {
    class: "bonus"
}
  , zC = {
    class: "gameDetail"
}
  , IC = {
    class: "WinningTip__C-body-l4"
}
  , xC = ["onClick"]
  , SC = F({
    __name: "WinningTips",
    setup(s, {expose: i}) {
        const o = Q( () => b.value[0] ? b.value[0].state == 0 : !1)
          , c = Q( () => b.value[0] || {})
          , p = v(!1)
          , b = v([]);
        let l = v();
        const r = () => {
            clearTimeout(l.value),
            b.value.shift(),
            p.value && b.value.length && (l.value = setTimeout( () => {
                r()
            }
            , 1e3 * 3))
        }
          , g = () => {
            p.value = !p.value,
            p.value ? l.value = setTimeout( () => {
                r()
            }
            , 1e3 * 3) : clearTimeout(l.value)
        }
          , u = _ => {
            _.list = _.premium.split(""),
            _.sum = Number(_.list[0]) + Number(_.list[1]) + Number(_.list[2]),
            b.value.push(_),
            p.value && (l.value = setTimeout( () => {
                r()
            }
            , 1e3 * 3))
        }
          , m = () => {
            b.value = []
        }
        ;
        return i({
            showMark: u
        }),
        (_, T) => {
            const f = H("van-icon");
            return dt((n(),
            a("div", {
                class: "WinningTip__C",
                onClick: r
            }, [t("div", {
                class: G(["WinningTip__C-body", {
                    isL: o.value
                }])
            }, [o.value ? (n(),
            a("div", {
                key: 0,
                class: G(["WinningTip__C-body-l1", {
                    isL: o.value
                }])
            }, e(_.$t("k3WarningTip1")), 3)) : (n(),
            a("div", hC, e(_.$t("k3WarningTip2")), 1)), t("div", fC, [t("div", yC, [(n(!0),
            a(R, null, B(c.value.list, (N, k) => (n(),
            a("div", {
                class: G(["n" + N])
            }, null, 2))), 256))]), t("div", $C, [t("div", null, e(c.value.premium), 1), t("div", TC, e(c.value.sum > 10 ? _.$t("big") : _.$t("small")), 1), t("div", null, e(c.value.sum % 2 ? _.$t("k3Odd") : _.$t("k3Even")), 1)])]), t("div", CC, [o.value ? (n(),
            a("div", wC, e(_.$t("k3WarningTip3")), 1)) : (n(),
            a(R, {
                key: 1
            }, [t("div", LC, e(_.$t("k3WarningTip4")), 1), t("div", NC, e(d(zt)(Number(c.value.winAmount))), 1)], 64)), t("div", zC, e(_.$t("k3WarningTip5")) + e(c.value.typeName) + " " + e(c.value.issueNumber), 1)]), t("div", IC, [t("div", {
                class: G(["acitveBtn", {
                    active: p.value
                }]),
                onClick: Jt(g, ["stop"])
            }, null, 10, xC), q(" " + e(_.$t("autoShutOff3s")), 1)]), t("div", {
                class: "closeBtn",
                onClick: m
            }), dt(L(f, {
                name: "arrow",
                color: "#fff",
                size: "30px",
                class: "arrowBtn",
                onClick: Jt(r, ["stop"])
            }, null, 8, ["onClick"]), [[Yt, b.value.length > 1]])], 2)], 512)), [[Yt, b.value.length]])
        }
    }
});
const RC = V(SC, [["__scopeId", "data-v-2d418cc5"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/Home/AllLotteryGames/K3/WinningTips.vue"]])
  , GC = {
    class: "K3__C"
}
  , BC = {
    class: "K3__C-head-more"
}
  , MC = F({
    __name: "index",
    setup(s) {
        const i = {
            GameRecord: cC,
            Trend: kC,
            MyGameRecord: Za
        }
          , o = v()
          , c = v()
          , p = v()
          , b = v(!1)
          , l = v("GameRecord")
          , r = st()
          , g = $e();
        let u = qt([]);
        const m = v(0)
          , _ = v(localStorage.getItem("volumeShow") || "1")
          , T = v(!1)
          , f = v([])
          , N = v(null)
          , k = v({
            gameNo: "loading",
            currentTime: "",
            beginTime: "",
            passTime: 180,
            time1: 0,
            time2: 0,
            time3: 0,
            time4: 0
        })
          , y = v("666")
          , $ = v(5)
          , h = v("")
          , I = v(!1)
          , w = v(null)
          , x = Q( () => g.k3[m.value] || {})
          , z = Be()
          , S = Q( () => z.getIsShowLotteryDragon)
          , A = Xe().query.typeId;
        Tt( () => {
            rt()
        }
        ),
        Ee( () => {
            clearInterval(N.value),
            clearInterval(Dt.value),
            Nt.value.forEach(O => {
                clearInterval(O)
            }
            ),
            Z.value && clearTimeout(Z.value)
        }
        ),
        Mt( () => ve().visibility, O => {
            O === 0 ? clearInterval(N.value) : rt(m.value)
        }
        );
        const D = () => {
            r.go(-1),
            sessionStorage.setItem("clickedGameType", "lottery")
        }
          , W = () => {
            _.value == "1" ? _.value = "2" : _.value = "1",
            localStorage.setItem("volumeShow", _.value)
        }
          , X = O => {
            r.push({
                name: O
            })
        }
          , rt = async (O=null) => {
            await g.getK3Data(),
            u = g.getK3;
            const it = u.findIndex(ft => ft.typeID == A);
            w.value == null && !A ? lt(0) : lt(O ?? it)
        }
          , ht = async (O, it=!1) => {
            const ft = await nt(zs({
                typeId: O
            }));
            ft && (y.value = ft.data.premium,
            it && yt(y.value))
        }
          , lt = O => {
            g.getK3Data(),
            m.value = O,
            w.value = u[O].typeID,
            at(w.value),
            ie( () => {
                o.value.getData(w.value)
            }
            )
        }
          , at = async (O, it=!1) => {
            ht(O, it);
            const [ft,Bt] = await ne(Ns({
                typeId: O
            }));
            k.value.gameNo = Bt.issueNumber,
            k.value.currentTime = Bt.serviceTime.replace(/-/g, "/"),
            k.value.beginTime = Bt.startTime.replace(/-/g, "/"),
            Y()
        }
          , Y = () => {
            if (!u.length)
                return;
            var O = new Date(k.value.currentTime).getTime()
              , it = new Date(k.value.beginTime).getTime();
            let ft = (O - it) / 1e3
              , Bt = u[m.value];
            if (ft > Bt.intervalM * 60 && (ft = Bt.intervalM * 60),
            k.value.passTime = Bt.intervalM * 60 - ft,
            k.value.passTime < 0) {
                h.value = "An error occurred, please contact customer service。The game time is " + Bt.intervalM + " minutes,start time is " + k.value.beginTime + ",current time is" + k.value.currentTime + "!",
                T.value = !0;
                return
            }
            _t()
        }
          , _t = () => {
            clearInterval(N.value),
            Gt(!1),
            N.value = setInterval(function() {
                Gt()
            }, 1e3)
        }
          , Gt = (O=!0) => {
            if (k.value.passTime <= $.value && (I.value = !1),
            _.value == "1" && (k.value.passTime <= $.value && k.value.passTime > 1 ? jt(1) : k.value.passTime == 1 && jt(2)),
            k.value.passTime > 0) {
                let it = k.value.passTime;
                k.value.time2 = Math.floor(it / 60),
                k.value.time3 = Math.floor(it % 60 / 10),
                k.value.time4 = Math.floor(it % 10),
                k.value.passTime--
            } else
                clearInterval(N.value),
                O && gt()
        }
          , jt = (O=1) => {
            const it = document.getElementById(`voice${O}`);
            it && it.play()
        }
          , gt = () => {
            at(w.value, !0),
            p.value.getWinsUserAmount(!1),
            o.value.getData(!0)
        }
          , Dt = v(null)
          , Vt = (O, it) => {
            if (O >= 0 && it > 0 && it >= O) {
                let ft = it - O + 1;
                return Math.floor(Math.random() * ft + O)
            } else
                return 0
        }
          , yt = O => {
            Dt.value || (Dt.value = setInterval(function() {
                for (var it = [], ft = 0; 3 > ft; ft++)
                    it.push(Vt(1, 6));
                y.value = it.join("")
            }, 50)),
            setTimeout(function() {
                clearInterval(Dt.value),
                y.value = O,
                Dt.value = null
            }, 2e3)
        }
          , Ct = v({})
          , Nt = v([])
          , $t = O => {
            if (p.value.getWinsUserAmount(!1),
            o.value.getData(),
            Ct.value[O])
                return;
            Ct.value[O] = !0;
            const {time1: it, time2: ft, time3: Bt, time4: ke} = k.value
              , oe = (it * 10 * 60 + ft * 60 + Bt * 10 + ke) * 1e3;
            Nt.value[x.value.intervalM] = setTimeout( () => {
                tt(O)
            }
            , oe)
        }
          , ot = O => {
            b.value = O
        }
          , Z = v(null)
          , tt = async O => {
            const it = await nt(Is({
                issueNumber: O
            }));
            if (it) {
                if (!(it.data.state != 2)) {
                    Z.value = setTimeout( () => {
                        tt(O)
                    }
                    , 2e3);
                    return
                }
                c.value.showMark(it.data),
                delete Ct.value[O]
            }
        }
        ;
        return (O, it) => {
            const ft = H("NavBar");
            return n(),
            a("div", GC, [L(ft, {
                "left-arrow": "",
                onClickLeft: D,
                class: "main",
                headLogo: !0
            }, {
                right: P( () => [t("div", BC, [t("div", {
                    onClick: it[0] || (it[0] = Bt => X("CustomerService"))
                }), t("div", {
                    class: G({
                        disableVoice: _.value == "2"
                    }),
                    onClick: W
                }, null, 2)])]),
                _: 1
            }), C(" 钱包余额 "), L(Di, {
                ref_key: "WallteRef",
                ref: p
            }, null, 512), L(Pi, {
                siteMsg: f.value,
                key: "k3"
            }, null, 8, ["siteMsg"]), C(" 游戏类型 "), L(Oi, {
                gameList: d(u),
                currentGameIndex: m.value,
                onChangeGame: lt
            }, null, 8, ["gameList", "currentGameIndex"]), C(" 游戏开始时间倒计时 "), L(uT, {
                currentInfo: k.value,
                premium: y.value,
                currentGame: x.value
            }, null, 8, ["currentInfo", "premium", "currentGame"]), C(" 投注表 "), L(J4, {
                currentInfo: k.value,
                currentGame: x.value,
                VoiceType: _.value,
                typeid: w.value,
                onBetting: $t,
                onChangeBettingP: ot
            }, null, 8, ["currentInfo", "currentGame", "VoiceType", "typeid"]), C(" 记录导航 "), L(ji, {
                record: l.value,
                onChangeC: it[1] || (it[1] = Bt => l.value = Bt)
            }, null, 8, ["record"]), C(" 动态展示对应的组件 "), (n(),
            J(Qe, null, [(n(),
            J(We(i[l.value]), {
                ref_key: "RecordComponent",
                ref: o,
                typeid: w.value,
                ApiFun: d(hn),
                listApi: d(fn),
                EmerdApi: d(xa),
                goPathName: "AllLotteryGames-BettingRecordK3"
            }, null, 8, ["typeid", "ApiFun", "listApi", "EmerdApi"]))], 1024)), C(" 弹窗组件 "), L(Ge, {
                show: T.value,
                onConfirm: it[2] || (it[2] = Bt => X("/login"))
            }, {
                content: P( () => [t("div", null, e(h.value), 1)]),
                _: 1
            }, 8, ["show"]), C(" 中奖提示组件 "), L(RC, {
                ref_key: "WinningTipsRef",
                ref: c
            }, null, 512), S.value ? (n(),
            J(Hi, {
                key: 0
            })) : C("v-if", !0), L(Wi)])
        }
    }
});
const AC = V(MC, [["__scopeId", "data-v-d024c659"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/views/home/AllLotteryGames/K3/index.vue"]])
  , qB = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: AC
}, Symbol.toStringTag, {
    value: "Module"
}))
  , Vi = s => (wt("data-v-35613996"),
s = s(),
Lt(),
s)
  , PC = {
    class: "TimeLeft__C"
}
  , DC = {
    class: "box"
}
  , OC = {
    class: "tit"
}
  , qC = {
    class: "citycon"
}
  , jC = Vi( () => t("div", {
    class: "citybg"
}, null, -1))
  , HC = {
    class: "font30"
}
  , WC = {
    class: "playmethod"
}
  , EC = {
    key: 0,
    class: "odds"
}
  , FC = Vi( () => t("div", {
    class: "line"
}, "|", -1))
  , VC = {
    class: "odd"
}
  , UC = {
    key: 1,
    class: "color8"
}
  , KC = {
    class: "bettingcut"
}
  , XC = {
    class: "font22"
}
  , QC = {
    class: "info"
}
  , ZC = Vi( () => t("div", {
    class: "illustratebg"
}, null, -1))
  , YC = {
    class: "font24"
}
  , JC = {
    class: "issue"
}
  , tw = Vi( () => t("div", {
    class: "issuebg"
}, null, -1))
  , ew = {
    class: "font26"
}
  , iw = {
    class: "closure"
}
  , nw = {
    class: "closuretime"
}
  , aw = {
    class: "closurtimes"
}
  , ow = F({
    __name: "TimeLeft",
    props: {
        defaultcityname: {
            type: String,
            default: ""
        },
        defaultplayname: {
            type: String,
            default: ""
        },
        defaultexpiredate: {
            type: String,
            default: ""
        },
        issue: {
            type: String,
            default: ""
        },
        time: {
            type: String,
            default: ""
        },
        odds: {
            type: Number,
            default: 0
        },
        colorId: {
            type: Number,
            default: 0
        },
        areId: {
            type: Number,
            default: 0
        }
    },
    setup(s) {
        const i = s
          , o = st()
          , c = () => {
            o.push({
                name: "AllLotteryGames-Play",
                query: {
                    id: i.areId,
                    gVSs: 1
                }
            })
        }
        ;
        return (p, b) => (n(),
        a("div", PC, [t("div", DC, [t("div", OC, [t("div", qC, [jC, t("div", HC, e(s.defaultcityname), 1)]), t("div", WC, e(p.$t("code" + s.defaultplayname)), 1), s.colorId != 8 ? (n(),
        a("div", EC, [t("div", null, e(p.$t("odds")), 1), FC, t("div", VC, "1:" + e(s.odds), 1)])) : C("v-if", !0), s.colorId == 8 ? (n(),
        a("div", UC)) : C("v-if", !0), t("div", KC, [t("div", XC, e(p.$t("xosoTxt91")), 1), t("div", null, e(s.defaultexpiredate), 1)])]), t("div", QC, [t("div", {
            class: "playillustrate",
            onClick: c
        }, [ZC, t("div", YC, e(p.$t("lotteryManual")), 1)]), t("div", JC, [tw, t("div", ew, e(s.issue), 1)]), t("div", iw, [t("div", nw, e(p.$t("xosoTxt92")), 1), t("div", aw, [(n(!0),
        a(R, null, B(s.time.split(""), (l, r) => (n(),
        a("div", {
            class: G(l == ":" ? "red" : "redsqure"),
            key: r
        }, e(l), 3))), 128))])])])])]))
    }
});
const sw = V(ow, [["__scopeId", "data-v-35613996"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/Home/AllLotteryGames/NewVietnam/TimeLeft.vue"]])
  , Nn = s => (wt("data-v-9adf5430"),
s = s(),
Lt(),
s)
  , lw = {
    class: "TimeLeft__C"
}
  , cw = {
    class: "box"
}
  , rw = {
    class: "tit"
}
  , uw = {
    class: "citycon"
}
  , dw = Nn( () => t("div", {
    class: "citybg"
}, null, -1))
  , pw = {
    class: "font30"
}
  , gw = {
    key: 0,
    class: "playmethod"
}
  , mw = {
    class: "odd"
}
  , bw = {
    class: "odds"
}
  , _w = {
    class: "result"
}
  , vw = {
    class: "info"
}
  , kw = Nn( () => t("div", {
    class: "illustratebg"
}, null, -1))
  , hw = {
    class: "font24"
}
  , fw = {
    class: "issue"
}
  , yw = Nn( () => t("div", {
    class: "issuebg"
}, null, -1))
  , $w = {
    class: "font26"
}
  , Tw = {
    class: "closure isShowPreparing"
}
  , Cw = {
    class: "closure"
}
  , ww = {
    class: "closuretime"
}
  , Lw = {
    class: "closurtimes"
}
  , Nw = F({
    __name: "TimeLeftF",
    props: {
        defaultcityname: {
            type: String,
            default: ""
        },
        defaultplayname: {
            type: String,
            default: ""
        },
        issue: {
            type: String,
            default: ""
        },
        time: {
            type: String,
            default: ""
        },
        odds: {
            type: Number,
            default: 0
        },
        colorId: {
            type: Number,
            default: 0
        },
        areId: {
            type: Number,
            default: 0
        },
        resultList: {
            type: Object,
            default: {}
        },
        isShowPreparing: {
            type: Boolean,
            defauft: !1
        }
    },
    setup(s) {
        const i = s
          , o = st()
          , c = Q( () => {
            var l, r;
            let b = (l = i.resultList) != null && l.openingResult ? (r = i.resultList) == null ? void 0 : r.openingResult.find(g => g.resultType == 0).result : "";
            return Array.isArray(b) && (b = b[0]),
            b
        }
        )
          , p = () => {
            o.push({
                name: "AllLotteryGames-Play",
                query: {
                    id: i.areId,
                    gVSs: 2
                }
            })
        }
        ;
        return (b, l) => {
            var r;
            return n(),
            a("div", lw, [t("div", cw, [t("div", rw, [t("div", uw, [dw, t("div", pw, e(s.defaultcityname), 1)]), s.colorId != 8 ? (n(),
            a("div", gw, [t("div", null, "(" + e(b.$t("code" + s.defaultplayname)) + ")", 1), t("div", mw, "1:" + e(s.odds), 1)])) : C("v-if", !0), t("div", bw, [t("div", null, e(b.$t("betResult")), 1), t("div", null, e((r = s.resultList) == null ? void 0 : r.issueNumber), 1), t("div", _w, [(n(!0),
            a(R, null, B(c.value.split(""), (g, u) => (n(),
            a("span", {
                key: u
            }, e(g), 1))), 128))])])]), t("div", vw, [t("div", {
                class: "playillustrate",
                onClick: p
            }, [kw, t("div", hw, e(b.$t("lotteryManual")), 1)]), t("div", fw, [yw, t("div", $w, e(s.issue), 1)]), t("div", Tw, e(b.$t("preparing")), 1), t("div", Cw, [t("div", ww, e(b.$t("xosoTxt91")), 1), t("div", Lw, [(n(!0),
            a(R, null, B(s.time.split(""), (g, u) => (n(),
            a("div", {
                class: G(g == ":" ? "red" : "redsqure"),
                key: u
            }, e(g), 3))), 128))])])])])])
        }
    }
});
const zw = V(Nw, [["__scopeId", "data-v-9adf5430"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/Home/AllLotteryGames/NewVietnam/TimeLeftF.vue"]])
  , Iw = {
    class: "ColorsContainer"
}
  , xw = F({
    __name: "ColorsAndPlay",
    props: {
        gameCategoryList: {
            type: Array,
            default: () => []
        },
        colortab: {
            type: Number,
            default: 0
        },
        playtab: {
            type: Number,
            default: 0
        }
    },
    emits: ["colorupdate", "update"],
    setup(s, {emit: i}) {
        const o = s
          , c = v(o.colortab)
          , p = v(o.playtab)
          , b = Q( () => {
            var g;
            return ((g = o.gameCategoryList[c.value]) == null ? void 0 : g.gamePlayList) || []
        }
        );
        function l(g) {
            i("colorupdate", g.item.categoryId, g.index)
        }
        function r({item: g, index: u}) {
            i("update", g.playId, u, g.playNameCode, g.betType)
        }
        return Mt( () => o.playtab, () => {
            p.value = o.playtab
        }
        ),
        Mt( () => o.colortab, () => {
            c.value = o.colortab
        }
        ),
        (g, u) => (n(),
        a("div", Iw, [L(pi, {
            list: s.gameCategoryList,
            active: c.value,
            "onUpdate:active": u[0] || (u[0] = m => c.value = m),
            tabClassName: "ColorsMethod",
            onOnClickTab: l
        }, {
            default: P( ({item: m, index: _}) => [t("div", {
                class: G(["coloritem", {
                    active: _ === c.value
                }])
            }, e(g.$t("code" + m.categoryNameCode)), 3)]),
            _: 1
        }, 8, ["list", "active"]), L(pi, {
            list: b.value,
            active: p.value,
            "onUpdate:active": u[1] || (u[1] = m => p.value = m),
            tabClassName: "PlayMethod",
            onOnClickTab: r
        }, {
            default: P( ({item: m, index: _}) => [t("div", {
                class: G(["playitem", {
                    active: _ === p.value
                }])
            }, e(g.$t("code" + m.playNameCode)), 3)]),
            _: 1
        }, 8, ["list", "active"])]))
    }
});
const Sw = V(xw, [["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/Home/AllLotteryGames/NewVietnam/ColorsAndPlay.vue"]])
  , Ui = s => (wt("data-v-cca50955"),
s = s(),
Lt(),
s)
  , Rw = {
    class: "NumberSelectContainer"
}
  , Gw = {
    class: "NumberSelectContainer-mark"
}
  , Bw = {
    class: "NumberTabContent"
}
  , Mw = {
    key: 0,
    class: "selectcontainer"
}
  , Aw = {
    class: "selectbutton"
}
  , Pw = {
    class: "selectcontent"
}
  , Dw = {
    class: "selectheader"
}
  , Ow = {
    class: "selectball"
}
  , qw = ["onClick"]
  , jw = {
    key: 1,
    class: "selectcontainer"
}
  , Hw = {
    class: "selectbutton"
}
  , Ww = {
    class: "selectcontent"
}
  , Ew = {
    class: "selectheader"
}
  , Fw = {
    class: "selectball"
}
  , Vw = ["onClick"]
  , Uw = {
    key: 2,
    class: "selectcontainer"
}
  , Kw = {
    class: "selectbutton"
}
  , Xw = {
    class: "selectcontent"
}
  , Qw = {
    class: "selectheader"
}
  , Zw = {
    class: "selectball"
}
  , Yw = ["onClick"]
  , Jw = {
    key: 3,
    class: "selectcontainer"
}
  , t6 = {
    class: "selectbutton"
}
  , e6 = {
    class: "selectcontent"
}
  , i6 = {
    class: "selectheader"
}
  , n6 = {
    class: "selectball"
}
  , a6 = ["onClick"]
  , o6 = {
    class: "quickcontainer"
}
  , s6 = {
    key: 0,
    class: "intervalcontainer"
}
  , l6 = ["onClick"]
  , c6 = {
    key: 1,
    class: "randomcontainer"
}
  , r6 = {
    class: "randomheader"
}
  , u6 = Ui( () => t("div", {
    class: "redline"
}, null, -1))
  , d6 = {
    class: "font30"
}
  , p6 = {
    class: "randombutton"
}
  , g6 = ["onClick"]
  , m6 = {
    key: 2,
    class: "specialcontainer"
}
  , b6 = {
    class: "specialheader"
}
  , _6 = Ui( () => t("div", {
    class: "redline"
}, null, -1))
  , v6 = {
    class: "font30"
}
  , k6 = {
    class: "specialbutton"
}
  , h6 = {
    class: "Ntit"
}
  , f6 = Ui( () => t("br", null, null, -1))
  , y6 = Ui( () => t("br", null, null, -1))
  , $6 = {
    class: "list"
}
  , T6 = ["onClick"]
  , C6 = F({
    __name: "NumberSelect",
    props: {
        methodList: {
            type: String,
            default: ""
        },
        activeTab: {
            type: Number,
            default: 0
        },
        randomList: {
            type: Array,
            default: () => {}
        },
        randomtype: {
            type: Number,
            default: 0
        },
        specialtype: {
            type: Number,
            default: 0
        },
        isthreenumber: {
            type: Number,
            default: 0
        },
        speciaSelectNo: {
            type: String,
            default: ""
        },
        isShowMark: {
            type: Boolean,
            default: !1
        },
        hundred: {
            type: String,
            default: ""
        },
        betconfig: {
            type: String,
            default: ""
        },
        groupTab: {
            type: Number,
            default: 30
        },
        thousandnumList: {
            type: Array,
            default: []
        },
        hundrednumList: {
            type: Array,
            default: []
        },
        tennumList: {
            type: Array,
            default: []
        },
        indicualnumList: {
            type: Array,
            default: []
        },
        quicknumList: {
            type: Array,
            default: []
        },
        intervalnumber: {
            type: Array,
            default: []
        },
        intervalTab: {
            type: Number,
            default: 0
        }
    },
    emits: ["tabupdate", "selectgroup", "selectspecial", "betNum", "betQuickNum", "getselect", "getquick", "selectinterval"],
    setup(s, {expose: i, emit: o}) {
        const c = s
          , {t: p} = bt()
          , b = [{
            name: p("selectNo"),
            value: 1
        }, {
            name: p("xosoTxt81"),
            value: 3
        }, {
            name: p("xosoTxt80"),
            value: 2
        }]
          , l = Q( () => b.filter(I => {
            var w;
            return (w = c.methodList) == null ? void 0 : w.includes(I.value + "")
        }
        ))
          , r = v(0)
          , g = v("")
          , u = v(["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"])
          , m = ({item: I}) => {
            o("tabupdate", I.value)
        }
          , _ = (I, w, x) => {
            o("selectgroup", I, w, x)
        }
          , T = (I, w) => {
            o("betNum", I, w)
        }
          , f = (I, w, x) => {
            o("betQuickNum", I, w, x)
        }
          , N = (I, w, x, z) => {
            o("getselect", I, w, x, z)
        }
          , k = (I, w) => {
            o("getquick", I, w)
        }
          , y = (I, w) => {
            o("selectinterval", I, w)
        }
          , $ = I => {
            I.target.value != "" && o("inputblur", I.target.value)
        }
          , h = () => {
            g.value = ""
        }
        ;
        return Mt( () => c.activeTab, async () => {
            await ie();
            const I = l.value.findIndex(w => w.value == c.activeTab);
            I !== -1 && (r.value = I)
        }
        ),
        i({
            cleardata: h
        }),
        (I, w) => {
            var z, S, M, A;
            const x = H("van-field");
            return n(),
            a("div", Rw, [dt(t("div", Gw, [t("div", null, e(d(p)("nomorebet")), 1)], 512), [[Yt, s.isShowMark]]), l.value.length > 0 ? (n(),
            J(pi, {
                key: 0,
                list: l.value,
                active: r.value,
                "onUpdate:active": w[0] || (w[0] = D => r.value = D),
                tabClassName: "NumberTab",
                onOnClickTab: m
            }, {
                default: P( ({item: D, index: W}) => [t("div", {
                    class: G(["tabitem", {
                        active: D.value === s.activeTab
                    }])
                }, e(D.name), 3)]),
                _: 1
            }, 8, ["list", "active"])) : C("v-if", !0), t("div", Bw, [dt(t("div", null, [C("选择号码"), (z = s.betconfig) != null && z.includes("4") ? (n(),
            a("div", Mw, [t("div", Aw, [t("div", {
                class: "selectall",
                onClick: w[1] || (w[1] = D => N("Thousand", 0, 9, "all"))
            }, e(d(p)("all")), 1), t("div", {
                class: "selectbig",
                onClick: w[2] || (w[2] = D => N("Thousand", 0, 9, "big"))
            }, e(d(p)("big")), 1), t("div", {
                class: "selectsmall",
                onClick: w[3] || (w[3] = D => N("Thousand", 0, 9, "small"))
            }, e(d(p)("small")), 1), t("div", {
                class: "selectodd",
                onClick: w[4] || (w[4] = D => N("Thousand", 0, 9, "odd"))
            }, e(d(p)("xosoTxt71")), 1), t("div", {
                class: "selecteven",
                onClick: w[5] || (w[5] = D => N("Thousand", 0, 9, "even"))
            }, e(d(p)("xosoTxt70")), 1)]), t("div", Pw, [t("div", Dw, e(d(p)("xosoTxt87")), 1), t("div", Ow, [(n(!0),
            a(R, null, B(u.value, (D, W) => (n(),
            a("div", {
                key: W,
                onClick: X => T("Thousand", D)
            }, [t("div", {
                class: G(s.thousandnumList.includes(D) ? "ball action " : "ball")
            }, e(D), 3)], 8, qw))), 128))])])])) : C("v-if", !0), (S = s.betconfig) != null && S.includes("3") ? (n(),
            a("div", jw, [t("div", Hw, [t("div", {
                class: "selectall",
                onClick: w[6] || (w[6] = D => N("hundred", 0, 9, "all"))
            }, e(d(p)("all")), 1), t("div", {
                class: "selectbig",
                onClick: w[7] || (w[7] = D => N("hundred", 0, 9, "big"))
            }, e(d(p)("big")), 1), t("div", {
                class: "selectsmall",
                onClick: w[8] || (w[8] = D => N("hundred", 0, 9, "small"))
            }, e(d(p)("small")), 1), t("div", {
                class: "selectodd",
                onClick: w[9] || (w[9] = D => N("hundred", 0, 9, "odd"))
            }, e(d(p)("xosoTxt71")), 1), t("div", {
                class: "selecteven",
                onClick: w[10] || (w[10] = D => N("hundred", 0, 9, "even"))
            }, e(d(p)("xosoTxt70")), 1)]), t("div", Ww, [t("div", Ew, e(d(p)("xosoTxt88")), 1), t("div", Fw, [(n(!0),
            a(R, null, B(u.value, (D, W) => (n(),
            a("div", {
                key: W,
                onClick: X => T("Hundred", D)
            }, [t("div", {
                class: G(s.hundrednumList.includes(D) ? "action ball" : "ball")
            }, e(D), 3)], 8, Vw))), 128))])])])) : C("v-if", !0), (M = s.betconfig) != null && M.includes("2") ? (n(),
            a("div", Uw, [t("div", Kw, [t("div", {
                class: "selectall",
                onClick: w[11] || (w[11] = D => N("ten", 0, 9, "all"))
            }, e(d(p)("all")), 1), t("div", {
                class: "selectbig",
                onClick: w[12] || (w[12] = D => N("ten", 0, 9, "big"))
            }, e(d(p)("big")), 1), t("div", {
                class: "selectsmall",
                onClick: w[13] || (w[13] = D => N("ten", 0, 9, "small"))
            }, e(d(p)("small")), 1), t("div", {
                class: "selectodd",
                onClick: w[14] || (w[14] = D => N("ten", 0, 9, "odd"))
            }, e(d(p)("xosoTxt71")), 1), t("div", {
                class: "selecteven",
                onClick: w[15] || (w[15] = D => N("ten", 0, 9, "even"))
            }, e(d(p)("xosoTxt70")), 1)]), t("div", Xw, [t("div", Qw, e(d(p)("xosoTxt89")), 1), t("div", Zw, [(n(!0),
            a(R, null, B(u.value, (D, W) => (n(),
            a("div", {
                key: W,
                onClick: X => T("ten", D)
            }, [t("div", {
                class: G(s.tennumList.includes(D) ? "action ball" : "ball")
            }, e(D), 3)], 8, Yw))), 128))])])])) : C("v-if", !0), (A = s.betconfig) != null && A.includes("1") ? (n(),
            a("div", Jw, [t("div", t6, [t("div", {
                class: "selectall",
                onClick: w[16] || (w[16] = D => N("Indivual", 0, 9, "all"))
            }, e(d(p)("all")), 1), t("div", {
                class: "selectbig",
                onClick: w[17] || (w[17] = D => N("Indivual", 0, 9, "big"))
            }, e(d(p)("big")), 1), t("div", {
                class: "selectsmall",
                onClick: w[18] || (w[18] = D => N("Indivual", 0, 9, "small"))
            }, e(d(p)("small")), 1), t("div", {
                class: "selectodd",
                onClick: w[19] || (w[19] = D => N("Indivual", 0, 9, "odd"))
            }, e(d(p)("xosoTxt71")), 1), t("div", {
                class: "selecteven",
                onClick: w[20] || (w[20] = D => N("Indivual", 0, 9, "even"))
            }, e(d(p)("xosoTxt70")), 1)]), t("div", e6, [t("div", i6, e(d(p)("xosoTxt90")), 1), t("div", n6, [(n(!0),
            a(R, null, B(u.value, (D, W) => (n(),
            a("div", {
                key: W,
                onClick: X => T("Indivual", D)
            }, [t("div", {
                class: G(s.indicualnumList.includes(D) ? "ball action" : "ball")
            }, e(D), 3)], 8, a6))), 128))])])])) : C("v-if", !0)], 512), [[Yt, s.activeTab === 1]]), C("输入号码"), dt(t("div", null, [L(x, {
                class: "custom-field",
                modelValue: g.value,
                "onUpdate:modelValue": w[21] || (w[21] = D => g.value = D),
                rows: "4",
                autosize: "",
                type: "textarea",
                placeholder: d(p)("xosoTxt86"),
                onInput: $
            }, null, 8, ["modelValue", "placeholder"])], 512), [[Yt, s.activeTab === 2]]), C("快捷选号"), dt(t("div", null, [t("div", o6, [s.isthreenumber === 1 ? (n(),
            a("div", s6, [(n(!0),
            a(R, null, B(s.intervalnumber, (D, W) => (n(),
            a("div", {
                class: G(["intervalitem", [s.intervalTab === W ? "active" : ""]]),
                key: W,
                onClick: X => y(D, W)
            }, e(D), 11, l6))), 128))])) : C("v-if", !0), s.randomtype === 1 ? (n(),
            a("div", c6, [t("div", r6, [u6, t("div", d6, e(d(p)("xosoTxt83")), 1)]), t("div", p6, [(n(!0),
            a(R, null, B(s.randomList, (D, W) => (n(),
            a("div", {
                class: G([s.groupTab === W ? "active" : ""]),
                key: W,
                onClick: X => _(D, W, s.isthreenumber)
            }, e(D) + e(d(p)("xosoTxt84")), 11, g6))), 128))])])) : C("v-if", !0), s.specialtype === 1 ? (n(),
            a("div", m6, [t("div", b6, [_6, t("div", v6, e(d(p)("xosoTxt97")), 1)]), t("div", k6, [s.speciaSelectNo.includes("1") ? (n(),
            a("div", {
                key: 0,
                class: "specialsame",
                onClick: w[22] || (w[22] = D => k(s.isthreenumber, "same"))
            }, e(d(p)("xosoTxt85")), 1)) : C("v-if", !0), s.speciaSelectNo.includes("4") ? (n(),
            a("div", {
                key: 1,
                class: "specialbig",
                onClick: w[23] || (w[23] = D => k(s.isthreenumber, "big"))
            }, e(d(p)("big")), 1)) : C("v-if", !0), s.speciaSelectNo.includes("5") ? (n(),
            a("div", {
                key: 2,
                class: "specialsmall",
                onClick: w[24] || (w[24] = D => k(s.isthreenumber, "small"))
            }, e(d(p)("small")), 1)) : C("v-if", !0), s.speciaSelectNo.includes("2") ? (n(),
            a("div", {
                key: 3,
                class: "specialodd",
                onClick: w[25] || (w[25] = D => k(s.isthreenumber, "odd"))
            }, e(d(p)("xosoTxt71")), 1)) : C("v-if", !0), s.speciaSelectNo.includes("3") ? (n(),
            a("div", {
                key: 4,
                class: "specialeven",
                onClick: w[26] || (w[26] = D => k(s.isthreenumber, "even"))
            }, e(d(p)("xosoTxt70")), 1)) : C("v-if", !0)])])) : C("v-if", !0), s.activeTab === 3 ? (n(),
            a(R, {
                key: 3
            }, B(10, (D, W) => t("div", {
                class: "numbercontainer",
                key: D
            }, [t("div", h6, [t("div", null, [q(e(s.hundred) + e(W) + "0", 1), f6, q("/"), y6, q(e(s.hundred) + e(W) + "9", 1)])]), t("div", $6, [(n(),
            a(R, null, B(10, (X, rt) => t("div", {
                class: "item",
                key: X
            }, [t("div", {
                onClick: ht => f(s.hundred, W, rt)
            }, [t("div", {
                class: G(s.quicknumList.includes(s.hundred + "" + W + rt) ? "number action" : "number")
            }, e(s.hundred) + e(W) + e(rt), 3)], 8, T6)])), 64))])])), 64)) : C("v-if", !0)])], 512), [[Yt, s.activeTab === 3]])])])
        }
    }
});
const w6 = V(C6, [["__scopeId", "data-v-cca50955"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/Home/AllLotteryGames/NewVietnam/NumberSelect.vue"]])
  , L6 = {
    class: "TasteContainer"
}
  , N6 = {
    class: "TasteHeader"
}
  , z6 = {
    class: "NumberSelect"
}
  , I6 = {
    class: "NumberSelectCon"
}
  , x6 = ["onClick"]
  , S6 = F({
    __name: "TasteSelect",
    props: {
        funplaylist: {
            type: Array,
            default: []
        },
        numbercon: {
            type: String,
            default: "1000"
        }
    },
    emits: ["selectvalue"],
    setup(s, {emit: i}) {
        const o = (c, p) => {
            i("selectvalue", c, p)
        }
        ;
        return (c, p) => (n(),
        a("div", L6, [t("div", N6, e(c.$t("xosoTxt60")), 1), t("div", z6, [t("div", I6, [(n(!0),
        a(R, null, B(s.funplaylist, (b, l) => (n(),
        a("div", {
            class: G(["NumberCon", {
                action: b.oddTypeName === s.numbercon,
                more: l == 18
            }]),
            key: l,
            onClick: r => o(b, l)
        }, [t("div", {
            class: G(["number", {
                active: b.oddTypeName === s.numbercon
            }])
        }, e(c.$t("code" + b.oddTypeNameCode)), 3), t("div", {
            class: G(["odds", {
                active: b.oddTypeName === s.numbercon
            }])
        }, e(b.oddsOrAmount), 3)], 10, x6))), 128))])])]))
    }
});
const R6 = V(S6, [["__scopeId", "data-v-a08d1fa6"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/Home/AllLotteryGames/NewVietnam/TasteSelect.vue"]])
  , G6 = {
    class: "Footer__C"
}
  , B6 = {
    class: "nav c-row c-row-between"
}
  , M6 = {
    class: "c-row left c-row c-row-middle-center"
}
  , A6 = {
    class: "item"
}
  , P6 = {
    class: "txt"
}
  , D6 = {
    class: "num"
}
  , O6 = {
    class: "item"
}
  , q6 = {
    class: "txt"
}
  , j6 = {
    class: "num"
}
  , H6 = {
    class: ""
}
  , W6 = F({
    __name: "Footer",
    props: {
        betNumber: {
            type: null,
            required: !0,
            default: {
                type: Number,
                default: 0
            }
        },
        betSum: {
            type: null,
            required: !0,
            default: {
                type: Number,
                default: 0
            }
        }
    },
    emits: ["playBet"],
    setup(s, {emit: i}) {
        const o = () => {
            i("playBet")
        }
        ;
        return (c, p) => (n(),
        a("div", G6, [t("div", B6, [t("div", M6, [t("div", A6, [t("p", P6, e(c.$t("quantity")), 1), t("span", D6, e(c.betNumber || 0), 1)]), t("div", O6, [t("p", q6, e(c.$t("betAmount")), 1), t("span", j6, e(d(zt)(c.betSum || 0)), 1)])]), t("div", {
            class: G(["c-row c-row-middle-center", [c.betSum > 0 ? "bet-btn" : "disabled-btn"]]),
            onClick: p[0] || (p[0] = b => o())
        }, [t("span", H6, e(c.$t("betting")), 1)], 2)])]))
    }
});
const E6 = V(W6, [["__scopeId", "data-v-b37345b8"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/Home/AllLotteryGames/NewVietnam/Footer.vue"]])
  , F6 = {
    class: "RecordNav__C"
}
  , V6 = ["onClick"]
  , U6 = F({
    __name: "RecordNav",
    props: {
        record: {
            type: String,
            default: "GameRecord"
        }
    },
    setup(s) {
        const i = s
          , {t: o} = bt()
          , c = v([{
            name: o("gameRecords"),
            componentName: "GameRecord"
        }, {
            name: o("myGame"),
            componentName: "MyGameRecord"
        }]);
        return (p, b) => (n(),
        a("div", F6, [(n(!0),
        a(R, null, B(c.value, (l, r) => (n(),
        a("div", {
            key: r,
            onClick: g => p.$emit("changeC", l.componentName),
            class: G({
                active: i.record == l.componentName
            })
        }, e(l.name), 11, V6))), 128))]))
    }
});
const K6 = V(U6, [["__scopeId", "data-v-fdfc55f4"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/Home/AllLotteryGames/NewVietnam/RecordNav.vue"]])
  , X6 = {
    class: "GameRecord__C"
}
  , Q6 = {
    class: "GameRecord__C-head"
}
  , Z6 = {
    class: "GameRecord__C-body"
}
  , Y6 = {
    class: "c-tc goItem"
}
  , J6 = {
    class: "c-row"
}
  , t8 = {
    class: "c-row c-row-middle-center"
}
  , e8 = {
    class: "c-row c-row-middle-center time"
}
  , i8 = {
    key: 0
}
  , n8 = {
    key: 1
}
  , a8 = {
    key: 0,
    class: "details"
}
  , o8 = {
    key: 0,
    class: "detailLi"
}
  , s8 = {
    class: "prize-tit"
}
  , l8 = {
    key: 0
}
  , c8 = {
    class: "prize-box c-row c-flex-warp"
}
  , r8 = {
    class: "prize-box-item action"
}
  , u8 = {
    key: 1,
    class: "GameRecord__C-body-empty"
}
  , d8 = {
    key: 0,
    class: "GameRecord__C-foot"
}
  , p8 = {
    class: "GameRecord__C-foot-page"
}
  , g8 = F({
    __name: "GameRecord",
    props: {
        areId: {
            type: Number,
            required: !0
        },
        cityCode: {
            type: String,
            required: !0
        },
        gVSs: {
            type: String,
            required: !1
        }
    },
    setup(s, {expose: i}) {
        const o = s
          , {t: c} = bt()
          , p = v([])
          , b = v(4)
          , l = v(10)
          , r = v(1)
          , g = v(-1)
          , u = async (y=!1, $) => {
            var h, I, w;
            if (($ == null ? void 0 : $.list.length) > 0)
                p.value = ra($ == null ? void 0 : $.list) || [],
                b.value = $ == null ? void 0 : $.totalPage,
                r.value = $ == null ? void 0 : $.pageNo;
            else {
                if (o.cityCode === "")
                    return;
                let x;
                o.gVSs == "1" ? x = await nt(xs({
                    pageSize: l.value,
                    pageNo: r.value,
                    areId: o == null ? void 0 : o.areId,
                    cityCode: o == null ? void 0 : o.cityCode
                })) : o.gVSs == "2" && (x = await nt(Sa({
                    pageSize: l.value,
                    pageNo: r.value,
                    areId: o.areId,
                    typeId: Number(o.cityCode)
                }))),
                p.value = ((h = x.data) == null ? void 0 : h.list) || [],
                b.value = (I = x.data) == null ? void 0 : I.totalPage,
                r.value = (w = x.data) == null ? void 0 : w.pageNo
            }
        }
          , m = y => {
            for (var $ = [], h = 0; h < y.length; h++) {
                var I = $.findIndex(function(w) {
                    return w.resultType === y[h].resultType
                });
                I !== -1 ? $[I].result.push(y[h].result) : $.push({
                    resultType: y[h].resultType,
                    result: [y[h].result]
                })
            }
            return $
        }
        ;
        function _(y) {
            return y.join("-")
        }
        function T(y) {
            switch (y) {
            case 0:
                return c("GrandPrize");
            case 1:
                return c("firstprize");
            case 2:
                return c("secondprize");
            case 3:
                return c("thirdprize");
            case 4:
                return c("fourprize");
            case 5:
                return c("fiveprize");
            case 6:
                return c("sixprize");
            case 7:
                return c("sevenprize");
            case 8:
                return c("eightprize")
            }
        }
        const f = () => {
            r.value--,
            u()
        }
          , N = y => {
            g.value == y ? g.value = -1 : g.value = y
        }
          , k = () => {
            r.value++,
            u()
        }
        ;
        return i({
            getData: u
        }),
        ye( () => {
            g.value = -1
        }
        ),
        (y, $) => {
            var x, z;
            const h = H("van-col")
              , I = H("van-row")
              , w = H("van-icon");
            return n(),
            a("div", X6, [t("div", Q6, [L(I, null, {
                default: P( () => [L(h, {
                    span: "8"
                }, {
                    default: P( () => [q(e(y.$t("betSerial")), 1)]),
                    _: 1
                }), L(h, {
                    span: "10"
                }, {
                    default: P( () => [q(e(y.$t("result")), 1)]),
                    _: 1
                }), L(h, {
                    span: "6"
                }, {
                    default: P( () => [q(e(y.$t("time")), 1)]),
                    _: 1
                })]),
                _: 1
            })]), t("div", Z6, [(x = p.value) != null && x.length ? (n(!0),
            a(R, {
                key: 0
            }, B(p.value, (S, M) => (n(),
            J(I, {
                key: M,
                onClick: A => N(M)
            }, {
                default: P( () => [L(h, {
                    span: "8"
                }, {
                    default: P( () => [t("div", Y6, e(S.issueNumber), 1)]),
                    _: 2
                }, 1024), L(h, {
                    span: "10",
                    class: "c-row c-row-middle-center"
                }, {
                    default: P( () => [t("div", J6, [t("div", t8, [S.openingResult ? (n(!0),
                    a(R, {
                        key: 0
                    }, B(S.openingResult[0].result, (A, D) => (n(),
                    a("div", {
                        class: "li circle-black c-row c-row-middle-center c-tc",
                        key: D
                    }, [t("div", null, e(A), 1)]))), 128)) : C("v-if", !0)])])]),
                    _: 2
                }, 1024), L(h, {
                    span: "6"
                }, {
                    default: P( () => [t("div", e8, [y.gVSs == "1" ? (n(),
                    a("div", i8, e(S.openingTime.substr(0, 10)), 1)) : (n(),
                    a("div", n8, e(S.openingTime), 1))])]),
                    _: 2
                }, 1024), M == g.value ? (n(),
                a("div", a8, [S.openingResult ? (n(),
                a("div", o8, [(n(!0),
                a(R, null, B(m(S.openingResult), (A, D) => (n(),
                a("div", {
                    class: G([`selectItem${A.resultType}`, "prize"]),
                    key: D
                }, [t("div", s8, e(T(A.resultType)), 1), [0, 1, 2].includes(A.resultType) ? (n(),
                a("div", l8, "|")) : C("v-if", !0), t("div", c8, [t("span", r8, e(_(A.result)), 1)])], 2))), 128))])) : C("v-if", !0)])) : C("v-if", !0)]),
                _: 2
            }, 1032, ["onClick"]))), 128)) : (n(),
            a("div", u8, [L(ge)]))]), (z = p.value) != null && z.length ? (n(),
            a("div", d8, [t("div", {
                class: G(["GameRecord__C-foot-previous", {
                    disabled: r.value <= 1
                }]),
                onClick: f
            }, [L(w, {
                name: "arrow-left",
                class: "GameRecord__C-icon",
                size: "20"
            })], 2), t("div", p8, e(r.value) + "/" + e(b.value), 1), t("div", {
                class: G(["GameRecord__C-foot-next", {
                    disabled: r.value >= b.value
                }]),
                onClick: k
            }, [L(w, {
                name: "arrow",
                class: "GameRecord__C-icon",
                size: "20"
            })], 2)])) : C("v-if", !0)])
        }
    }
});
const m8 = V(g8, [["__scopeId", "data-v-68c3df62"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/Home/AllLotteryGames/NewVietnam/GameRecord.vue"]])
  , b8 = s => (wt("data-v-56cdb7a2"),
s = s(),
Lt(),
s)
  , _8 = {
    class: "MyGameRecordList__C"
}
  , v8 = ["onClick"]
  , k8 = {
    class: "box"
}
  , h8 = {
    class: "time"
}
  , f8 = {
    key: 0,
    class: "state state0"
}
  , y8 = {
    key: 1,
    class: "state state3"
}
  , $8 = {
    key: 2,
    class: "state state4"
}
  , T8 = {
    key: 3,
    class: "state state2"
}
  , C8 = {
    key: 4,
    class: "state state5"
}
  , w8 = {
    key: 5,
    class: "state state1"
}
  , L8 = {
    key: 0,
    class: "info"
}
  , N8 = {
    class: "order"
}
  , z8 = {
    key: 0,
    class: "li"
}
  , I8 = {
    class: "lab"
}
  , x8 = ["onClick"]
  , S8 = {
    key: 1,
    class: "li"
}
  , R8 = {
    class: "lab"
}
  , G8 = {
    class: "sub"
}
  , B8 = {
    class: "li"
}
  , M8 = {
    class: "lab"
}
  , A8 = {
    key: 0,
    class: "sub"
}
  , P8 = {
    key: 1,
    class: "sub"
}
  , D8 = {
    key: 2,
    class: "li"
}
  , O8 = {
    class: "lab"
}
  , q8 = {
    class: "sub"
}
  , j8 = {
    class: "li"
}
  , H8 = {
    class: "lab"
}
  , W8 = {
    class: "sub"
}
  , E8 = {
    class: "li"
}
  , F8 = {
    class: "lab"
}
  , V8 = {
    class: "sub"
}
  , U8 = {
    class: "li"
}
  , K8 = {
    class: "lab"
}
  , X8 = {
    class: "sub"
}
  , Q8 = {
    class: "li"
}
  , Z8 = {
    class: "lab"
}
  , Y8 = {
    class: "sub"
}
  , J8 = {
    class: "li"
}
  , t7 = {
    class: "lab"
}
  , e7 = {
    class: "sub"
}
  , i7 = b8( () => t("div", {
    class: "line"
}, [t("p")], -1))
  , n7 = {
    class: "bet"
}
  , a7 = {
    class: "li betNum"
}
  , o7 = {
    class: "lab"
}
  , s7 = {
    key: 0,
    class: "txt"
}
  , l7 = {
    key: 1,
    class: "txt"
}
  , c7 = {
    key: 2,
    class: "txt"
}
  , r7 = {
    key: 3,
    class: "betList select"
}
  , u7 = {
    key: 4,
    class: "betList select"
}
  , d7 = {
    class: "li"
}
  , p7 = {
    class: "lab"
}
  , g7 = {
    key: 0,
    class: "state state0"
}
  , m7 = {
    key: 1,
    class: "state state3"
}
  , b7 = {
    key: 2,
    class: "state state4"
}
  , _7 = {
    key: 3,
    class: "state state2"
}
  , v7 = {
    key: 4,
    class: "state state5"
}
  , k7 = {
    key: 5,
    class: "state state1"
}
  , h7 = {
    class: "li"
}
  , f7 = {
    class: "lab"
}
  , y7 = {
    key: 0,
    class: "sub success"
}
  , $7 = {
    key: 1,
    class: "sub fail"
}
  , T7 = {
    key: 2,
    class: "sub"
}
  , C7 = {
    key: 0,
    class: "li"
}
  , w7 = {
    class: "lab"
}
  , L7 = {
    class: "sub"
}
  , N7 = {
    key: 1,
    class: "li"
}
  , z7 = {
    class: "lab"
}
  , I7 = {
    class: "sub"
}
  , x7 = {
    key: 0
}
  , S7 = ["onClick"]
  , R7 = {
    key: 1,
    class: "result"
}
  , G7 = {
    key: 0,
    class: "txt"
}
  , B7 = {
    key: 1,
    class: "txt"
}
  , M7 = {
    key: 2,
    class: "txt"
}
  , A7 = {
    key: 3,
    class: "txt"
}
  , P7 = {
    key: 4,
    class: "txt"
}
  , D7 = {
    key: 5,
    class: "txt"
}
  , O7 = {
    key: 6,
    class: "txt"
}
  , q7 = {
    key: 7,
    class: "txt"
}
  , j7 = {
    key: 8,
    class: "txt"
}
  , H7 = {
    class: "num"
}
  , W7 = F({
    __name: "MyRecordList",
    props: {
        mayrecord: {
            type: Array,
            required: !1
        },
        gVSs: {
            type: String,
            required: !1
        }
    },
    emits: ["click-cance"],
    setup(s, {emit: i}) {
        const {t: o} = bt()
          , c = v(-1)
          , p = y => {
            c.value === y ? c.value = -1 : c.value = y
        }
          , b = v(!1)
          , l = v("")
          , r = async () => {
            await nt(Rs({
                orderId: l.value
            })) && (b.value = !1,
            _n(o("xosoTxt96")),
            i("click-cance"))
        }
          , g = y => {
            l.value = y,
            b.value = !0
        }
          , u = Ss(r, 1e3)
          , m = y => {
            for (var $ = [], h = 0; h < y.length; h++) {
                var I = $.findIndex(function(w) {
                    return w.resultType === y[h].resultType
                });
                I !== -1 ? $[I].result.push("-" + y[h].result) : $.push({
                    resultType: y[h].resultType,
                    result: [y[h].result]
                })
            }
            return $
        }
          , _ = y => {
            const $ = T(y);
            return f($)
        }
          , T = y => {
            let $ = [];
            if (y.includes(",")) {
                let h = y.split(",")
                  , I = {};
                for (let w = 0; h.length > w; w++)
                    I = h[w].split("|"),
                    $.push(I);
                return $
            }
            return y
        }
          , f = y => {
            let $ = y[0]
              , h = y[1]
              , I = [];
            for (let x = 0; $.length > x; x++)
                for (let z = 0; h.length > z; z++)
                    I.push($[x] + h[z]);
            let w = y.slice(2);
            return w.length > 0 ? f([I, ...w]) : I
        }
          , N = y => {
            if (y != null) {
                let $ = y.split(",");
                if ($.length > 0)
                    return $
            }
            return []
        }
          , k = y => {
            const $ = {
                大: o("big"),
                小: o("small"),
                单: o("odd"),
                双: o("xosoTxt70")
            };
            return $[y] ? $[y].replace(/\|/g, ",") : y.replace(/\|/g, ",")
        }
        ;
        return Tt( () => {}
        ),
        (y, $) => {
            const h = H("svg-icon");
            return n(),
            a("div", _8, [(n(!0),
            a(R, null, B(y.mayrecord, (I, w) => (n(),
            a("div", {
                class: G(c.value === w ? "item active" : "item"),
                key: I,
                onClick: x => p(w)
            }, [t("div", k8, [t("div", null, [t("h4", null, e(d(o)("code" + I.bettingParentTypeNameCode)), 1), t("span", h8, e(I.createTime), 1)]), I.status === 1 ? (n(),
            a("div", f8, [t("p", null, e(d(o)("bettingResultState1")), 1)])) : C("v-if", !0), I.status === 3 ? (n(),
            a("div", y8, [t("p", null, e(d(o)("hasWon")), 1), t("span", null, "+" + e(I.winningAmount), 1)])) : C("v-if", !0), I.status === 2 ? (n(),
            a("div", $8, [t("p", null, e(d(o)("bettingResultState3")), 1), t("span", null, "-" + e(I.realBettingAmount), 1)])) : C("v-if", !0), I.status === 4 ? (n(),
            a("div", T8, [t("p", null, e(d(o)("xosoTxt74")), 1)])) : C("v-if", !0), I.status === 5 ? (n(),
            a("div", C8, [t("p", null, e(d(o)("xosoTxt75")), 1)])) : C("v-if", !0), I.status === 6 ? (n(),
            a("div", w8, [t("p", null, e(d(o)("xosoTxt76")), 1)])) : C("v-if", !0)]), c.value === w ? (n(),
            a("div", L8, [t("div", N8, [I.orderNo ? (n(),
            a("div", z8, [t("div", I8, e(d(o)("orderNo")), 1), t("div", {
                class: "sub",
                onClick: Jt(x => d(Ve)(I.orderNo), ["stop"])
            }, [q(e(I.orderNo) + " ", 1), L(h, {
                name: "copy"
            })], 8, x8)])) : C("v-if", !0), I.issueNo ? (n(),
            a("div", S8, [t("div", R8, e(d(o)("betIssue")), 1), t("div", G8, e(I.issueNo), 1)])) : C("v-if", !0), t("div", B8, [t("div", M8, e(d(o)("area")), 1), y.gVSs == "1" ? (n(),
            a("div", A8, e(d(o)("code" + I.areNameCode)), 1)) : y.gVSs == "2" ? (n(),
            a("div", P8, e(d(o)("code" + I.typeCode)), 1)) : C("v-if", !0)]), y.gVSs == "1" ? (n(),
            a("div", D8, [t("div", O8, e(d(o)("xosoTxt77")), 1), t("div", q8, e(d(o)("code" + I.nameCode)), 1)])) : C("v-if", !0), t("div", j8, [t("div", H8, e(d(o)("gamePlay")), 1), t("div", W8, e(d(o)("code" + I.bettingParentTypeNameCode)), 1)]), t("div", E8, [t("div", F8, e(d(o)("xosoTxt78")), 1), t("div", V8, e(d(o)("code" + I.bettingTypeNameCode)), 1)]), t("div", U8, [t("div", K8, e(d(o)("amountMay")), 1), t("div", X8, e(I.amount), 1)]), t("div", Q8, [t("div", Z8, e(d(o)("multiple")), 1), t("div", Y8, e(I.bettingMultiple), 1)]), t("div", J8, [t("div", t7, e(d(o)("xosoTxt79")), 1), t("div", e7, e(I.totalBetting) + " " + e(d(o)("note")), 1)]), C(` <div class="li" v-if="item.realBettingAmount">
						<div class="lab">{{ $t('afterTaxAmount') }}</div>
						<div class="sub">{{ item.realBettingAmount }}</div>
					</div>
					<div class="li" v-if="item.serviceCharge">
						<div class="lab">{{ $t('tax') }}</div>
						<div class="sub">{{ item.serviceCharge }}</div>
					</div> `)]), i7, t("div", n7, [t("div", a7, [t("div", o7, [q(e(d(o)("bettingnumber")), 1), I.bettingFormat === 1 ? (n(),
            a("span", s7, "(" + e(d(o)("selectNo")) + ")", 1)) : C("v-if", !0), I.bettingFormat === 2 ? (n(),
            a("span", l7, "(" + e(d(o)("xosoTxt80")) + ")", 1)) : C("v-if", !0), I.bettingFormat === 3 ? (n(),
            a("span", c7, "(" + e(d(o)("xosoTxt81")) + ")", 1)) : C("v-if", !0), C(" 选择号码 "), I.bettingFormat == 1 ? (n(),
            a("div", r7, [(n(!0),
            a(R, null, B(_(I.bettingContent), (x, z) => (n(),
            a("span", {
                class: G({
                    active: N(I.winningNum).includes(x)
                }),
                key: z
            }, e(x), 3))), 128))])) : (n(),
            a("div", u7, [(n(!0),
            a(R, null, B(I.bettingContent.split(","), (x, z) => (n(),
            a("span", {
                class: G({
                    active: N(I.winningNum).includes(x)
                }),
                key: z
            }, e(k(x)), 3))), 128))]))])]), t("div", d7, [t("div", p7, e(d(o)("statusMay")), 1), I.status === 1 ? (n(),
            a("div", g7, [t("p", null, e(d(o)("bettingResultState1")), 1)])) : C("v-if", !0), I.status === 3 ? (n(),
            a("div", m7, [t("p", null, e(d(o)("hasWon")), 1)])) : C("v-if", !0), I.status === 2 ? (n(),
            a("div", b7, [t("p", null, e(d(o)("bettingResultState3")), 1)])) : C("v-if", !0), I.status === 4 ? (n(),
            a("div", _7, [t("p", null, e(d(o)("xosoTxt74")), 1)])) : C("v-if", !0), I.status === 5 ? (n(),
            a("div", v7, [t("p", null, e(d(o)("xosoTxt75")), 1)])) : C("v-if", !0), I.status === 6 ? (n(),
            a("div", k7, [t("p", null, e(d(o)("xosoTxt76")), 1)])) : C("v-if", !0)]), t("div", h7, [t("div", f7, e(d(o)("winOrLose")), 1), I.status === 3 ? (n(),
            a("div", y7, " +" + e(I.winningAmount), 1)) : I.status === 2 ? (n(),
            a("div", $7, " -" + e(I.realBettingAmount), 1)) : (n(),
            a("div", T7, "---"))]), I.createTime ? (n(),
            a("div", C7, [t("div", w7, e(d(o)("createTime")), 1), t("div", L7, e(I.createTime), 1)])) : C("v-if", !0), I.openingTime ? (n(),
            a("div", N7, [t("div", z7, e(d(o)("winTrxTime")), 1), t("div", I7, e(I.openingTime), 1)])) : C("v-if", !0)]), I.issueNoStatus === 1 && I.status === 1 && y.gVSs == "1" ? (n(),
            a("div", x7, [t("div", {
                class: "btn",
                onClick: Jt(x => g(I.id), ["stop"])
            }, e(d(o)("xosoTxt82")), 9, S7)])) : C("v-if", !0), C(" 开奖结果 "), I.openingResult ? (n(),
            a("div", R7, [(n(!0),
            a(R, null, B(m(I.openingResult), (x, z) => (n(),
            a("div", {
                class: G(z < 3 ? "result-item jusb" : "result-item"),
                key: z
            }, [x.resultType == 0 ? (n(),
            a("div", G7, e(d(o)("GrandPrize")), 1)) : C("v-if", !0), x.resultType == 1 ? (n(),
            a("div", B7, e(d(o)("firstprize")), 1)) : C("v-if", !0), x.resultType == 2 ? (n(),
            a("div", M7, e(d(o)("secondprize")), 1)) : C("v-if", !0), x.resultType == 3 ? (n(),
            a("div", A7, e(d(o)("thirdprize")), 1)) : C("v-if", !0), x.resultType == 4 ? (n(),
            a("div", P7, e(d(o)("fourprize")), 1)) : C("v-if", !0), x.resultType == 5 ? (n(),
            a("div", D7, e(d(o)("fiveprize")), 1)) : C("v-if", !0), x.resultType == 6 ? (n(),
            a("div", O7, e(d(o)("sixprize")), 1)) : C("v-if", !0), x.resultType == 7 ? (n(),
            a("div", q7, e(d(o)("sevenprize")), 1)) : C("v-if", !0), x.resultType == 8 ? (n(),
            a("div", j7, e(d(o)("eightprize")), 1)) : C("v-if", !0), t("div", H7, [(n(!0),
            a(R, null, B(x.result, (S, M) => (n(),
            a("span", {
                key: M
            }, e(S), 1))), 128))])], 2))), 128))])) : C("v-if", !0)])) : C("v-if", !0)], 10, v8))), 128)), L(Ge, {
                show: b.value,
                "onUpdate:show": $[0] || ($[0] = I => b.value = I),
                title: d(o)("xosoTxt99"),
                onConfirm: d(u)
            }, null, 8, ["show", "title", "onConfirm"])])
        }
    }
});
const E7 = V(W7, [["__scopeId", "data-v-56cdb7a2"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/Home/AllLotteryGames/NewVietnam/MyRecordList.vue"]])
  , F7 = {
    class: "MyGameRecord__C"
}
  , V7 = {
    class: "MyGameRecord__C-body"
}
  , U7 = {
    key: 0,
    class: "MyGameRecord__C-head"
}
  , K7 = {
    key: 2,
    class: "MyGameRecord__C-body-empty"
}
  , X7 = {
    key: 0,
    class: "MyGameRecord__C-foot"
}
  , Q7 = {
    class: "MyGameRecord__C-foot-page"
}
  , Z7 = F({
    __name: "MyGameRecord",
    props: {
        parmas: {
            type: Object,
            required: !1
        },
        ApiFun: {
            type: Function,
            required: !0
        },
        cityCode: {
            type: Array,
            required: !1
        },
        hasHead: {
            type: Boolean,
            required: !1,
            default: !0
        },
        gVSs: {
            type: String,
            required: !1
        },
        areId: {
            type: String,
            required: !1
        }
    },
    setup(s, {expose: i}) {
        const o = s
          , c = st()
          , p = v(0)
          , b = v(10)
          , l = v(1)
          , r = v([])
          , g = async () => {
            var $, h, I;
            const k = u(o.parmas);
            (o == null ? void 0 : o.gVSs) == "2" && (o != null && o.areId && (k.areId = o == null ? void 0 : o.areId),
            o != null && o.cityCode && (k.typeId = Number(o == null ? void 0 : o.cityCode)));
            const y = await nt(o.ApiFun({
                pageSize: b.value,
                pageNo: l.value,
                ...k
            }));
            y && (r.value = (($ = y.data) == null ? void 0 : $.list) || [],
            p.value = ((h = y.data) == null ? void 0 : h.totalPage) || 0,
            l.value = (I = y.data) == null ? void 0 : I.pageNo)
        }
        ;
        function u(k) {
            const y = {};
            for (const $ in k)
                k[$] !== "" && (y[$] = k[$]);
            return y
        }
        const m = () => {
            g()
        }
          , _ = Q( () => o.gVSs == "1" ? "AllLotteryGames-XoSoRecord" : o.gVSs == "2" ? "AllLotteryGames-XoSoRecordF" : "")
          , T = k => {
            c.push({
                name: k,
                query: {
                    areId: o.areId,
                    typeId: o.cityCode
                }
            })
        }
          , f = () => {
            l.value--,
            g()
        }
          , N = () => {
            l.value++,
            g()
        }
        ;
        return i({
            getData: g
        }),
        ye( () => {
            g()
        }
        ),
        (k, y) => {
            var h, I;
            const $ = H("van-icon");
            return n(),
            a("div", F7, [t("div", V7, [k.hasHead ? (n(),
            a("div", U7, [t("div", {
                class: "MyGameRecord__C-head-moreB",
                onClick: y[0] || (y[0] = w => T(_.value || ""))
            }, e(k.$t("more")), 1)])) : C("v-if", !0), (h = r.value) != null && h.length ? (n(),
            J(E7, {
                key: 1,
                mayrecord: r.value,
                onClickCance: m,
                gVSs: k.gVSs
            }, null, 8, ["mayrecord", "gVSs"])) : (n(),
            a("div", K7, [L(ge)]))]), (I = r.value) != null && I.length ? (n(),
            a("div", X7, [t("div", {
                class: G(["MyGameRecord__C-foot-previous", {
                    disabled: l.value <= 1
                }]),
                onClick: f
            }, [L($, {
                name: "arrow-left",
                class: "MyGameRecord__C-icon",
                size: "20"
            })], 2), t("div", Q7, e(l.value) + "/" + e(p.value), 1), t("div", {
                class: G(["MyGameRecord__C-foot-next", {
                    disabled: l.value >= p.value
                }]),
                onClick: N
            }, [L($, {
                name: "arrow",
                class: "MyGameRecord__C-icon",
                size: "20"
            })], 2)])) : C("v-if", !0)])
        }
    }
});
const zn = V(Z7, [["__scopeId", "data-v-44e97c4d"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/Home/AllLotteryGames/NewVietnam/MyGameRecord.vue"]])
  , Y7 = {
    key: 0,
    class: "WinningTip__C-body-l1 isL"
}
  , J7 = {
    key: 1,
    class: "WinningTip__C-body-l1"
}
  , t9 = {
    key: 2,
    class: "notwinning"
}
  , e9 = {
    key: 3,
    class: "WinningTip__C-body-l2"
}
  , i9 = {
    key: 4,
    class: "WinningTip__C-body-l5"
}
  , n9 = {
    class: "WinningTip__C-body-l5-content"
}
  , a9 = {
    class: "balltext"
}
  , o9 = {
    class: "WinningTip__C-body-l3"
}
  , s9 = {
    key: 0,
    class: "isLose"
}
  , l9 = {
    class: "head"
}
  , c9 = {
    class: "bonus"
}
  , r9 = {
    class: "gameDetail"
}
  , u9 = {
    class: "gameDetail"
}
  , d9 = {
    class: "WinningTip__C-body-l4"
}
  , p9 = ["onClick"]
  , g9 = F({
    __name: "WinningTips",
    setup(s, {expose: i}) {
        const o = Q( () => b.value[0] ? b.value[0].winningAmount == 0 : !1)
          , c = Q( () => b.value[0] || {})
          , p = v(!1)
          , b = v([]);
        let l = v();
        const r = () => {
            clearTimeout(l.value),
            b.value.shift(),
            p.value && b.value.length && (l.value = setTimeout( () => {
                r()
            }
            , 1e3 * 3))
        }
        ;
        Mt( () => b.value.length, _ => {
            _ ? document.body.style.overflow = "hidden" : document.body.style.overflow = ""
        }
        );
        const g = () => {
            p.value = !p.value,
            p.value ? l.value = setTimeout( () => {
                r()
            }
            , 1e3 * 3) : clearTimeout(l.value)
        }
          , u = _ => {
            b.value.push(_),
            p.value && (l.value = setTimeout( () => {
                r()
            }
            , 1e3 * 3))
        }
          , m = () => {
            b.value = []
        }
        ;
        return i({
            showMark: u
        }),
        (_, T) => dt((n(),
        a("div", {
            class: "WinningTip__C",
            onClick: r
        }, [t("div", {
            class: G(["WinningTip__C-body", {
                isL: o.value
            }])
        }, [o.value ? (n(),
        a("div", Y7, e(_.$t("k3WarningTip1")), 1)) : C("v-if", !0), o.value ? C("v-if", !0) : (n(),
        a("div", J7, e(_.$t("k3WarningTip2")), 1)), o.value ? (n(),
        a("div", t9)) : C("v-if", !0), o.value ? C("v-if", !0) : (n(),
        a("div", e9, e(_.$t("code" + c.value.bettingParentTypeNameCode)) + "/" + e(_.$t("code" + c.value.bettingTypeNameCode)), 1)), o.value ? C("v-if", !0) : (n(),
        a("div", i9, [t("div", n9, [(n(!0),
        a(R, null, B(c.value.openingResult, (f, N) => (n(),
        a("div", {
            class: "ball",
            key: N
        }, [t("div", a9, e(f), 1)]))), 128))])])), t("div", o9, [o.value ? (n(),
        a("div", s9, e(_.$t("winTips4")), 1)) : C("v-if", !0), o.value ? C("v-if", !0) : (n(),
        a(R, {
            key: 1
        }, [t("div", l9, e(_.$t("winTips5")), 1), t("div", c9, e(d(zt)(c.value.winningAmount)), 1)], 64)), t("div", r9, e(_.$t(`code${c.value.typeCode}`)), 1), t("div", u9, e(_.$t("winTips6")) + e(c.value.issueNo), 1)]), t("div", d9, [t("div", {
            class: G(["acitveBtn", {
                active: p.value
            }]),
            onClick: Jt(g, ["stop"])
        }, null, 10, p9), q(" " + e(_.$t("autoShutOff3s")), 1)]), t("div", {
            class: "closeBtn",
            onClick: m
        })], 2)], 512)), [[Yt, b.value.length]])
    }
});
const m9 = V(g9, [["__scopeId", "data-v-eb0f5940"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/Home/AllLotteryGames/NewVietnam/WinningTips.vue"]])
  , In = s => (wt("data-v-b1e14027"),
s = s(),
Lt(),
s)
  , b9 = {
    class: "NewVietnam__C"
}
  , _9 = In( () => t("div", {
    class: "bottombg"
}, null, -1))
  , v9 = {
    class: "box p-l-10 p-r-10 p-t-10 p-b-10"
}
  , k9 = ["src"]
  , h9 = {
    class: "title c-tc"
}
  , f9 = {
    key: 0,
    class: "titlebets c-tc border60"
}
  , y9 = {
    class: "box"
}
  , $9 = {
    class: "c-row"
}
  , T9 = {
    key: 2,
    class: G("c-row c-flex-warp compound")
}
  , C9 = {
    key: 0,
    class: "item"
}
  , w9 = {
    class: "title"
}
  , L9 = {
    class: "numcontainer"
}
  , N9 = {
    key: 1,
    class: "item"
}
  , z9 = {
    class: "title"
}
  , I9 = {
    class: "numcontainer"
}
  , x9 = {
    key: 2,
    class: "item"
}
  , S9 = {
    class: "title"
}
  , R9 = {
    class: "numcontainer"
}
  , G9 = {
    key: 3,
    class: "item"
}
  , B9 = {
    class: "title"
}
  , M9 = {
    class: "numcontainer"
}
  , A9 = {
    key: 4,
    class: "item"
}
  , P9 = {
    class: "numcontainer"
}
  , D9 = {
    class: "popup-info"
}
  , O9 = {
    class: "popup-info-item c-row c-row-between"
}
  , q9 = {
    class: "tit"
}
  , j9 = {
    class: "c-row c-row-between stepper-box"
}
  , H9 = {
    class: "popup-info-item c-row c-flew-end"
}
  , W9 = {
    class: "c-row multiple-box"
}
  , E9 = ["onClick"]
  , F9 = {
    class: "c-row c-row-between c-row-middle quantity"
}
  , V9 = {
    class: "c-row c-row-middle-center"
}
  , U9 = In( () => t("span", {
    class: "line"
}, "|", -1))
  , K9 = {
    class: "num"
}
  , X9 = {
    class: "c-row c-row-middle-center"
}
  , Q9 = In( () => t("span", {
    class: "line"
}, "|", -1))
  , Z9 = {
    class: "num"
}
  , Y9 = {
    class: "wallet c-row c-row-between c-row-middle"
}
  , J9 = {
    class: "txt c-row"
}
  , tL = {
    class: "num c-row c-row-middle"
}
  , eL = {
    class: "balance c-row c-row-middle"
}
  , iL = {
    class: "txt"
}
  , nL = {
    class: "num yellow"
}
  , aL = {
    key: 0,
    class: "wallet c-row c-row-between c-row-middle"
}
  , oL = {
    class: "txt c-row bg7172"
}
  , sL = ["src"]
  , lL = {
    class: "popup-info-item c-row c-row-middle"
}
  , cL = {
    class: "agree p-r-15"
}
  , rL = {
    class: "popup-btn c-row c-row-between"
}
  , uL = {
    class: "left"
}
  , dL = {
    class: "right"
}
  , pL = {
    class: ""
}
  , gL = {
    class: "areList"
}
  , mL = ["src"]
  , bL = {
    class: "itemsC"
}
  , _L = ["onClick"]
  , vL = {
    class: "PreSale"
}
  , kL = {
    class: "head"
}
  , hL = {
    class: "body"
}
  , fL = {
    class: "foot"
}
  , yL = ["src"]
  , $L = ["src"]
  , TL = {
    class: "font36"
}
  , CL = {
    class: "tipMsg"
}
  , wL = F({
    __name: "index",
    setup(s) {
        var qn, jn;
        const i = st()
          , o = Xe()
          , {t: c} = bt()
          , p = v(!1)
          , b = Q( () => {
            var j, E;
            return _.value ? (j = _.value) == null ? void 0 : j.type : (E = o.query) == null ? void 0 : E.type
        }
        )
          , l = v(i.currentRoute.value.query.nameCode)
          , r = v(Number((qn = o.query) == null ? void 0 : qn.areId) || 1)
          , g = Q( () => l.value ? c("code" + l.value) : "")
          , u = v((jn = o.query) == null ? void 0 : jn.code)
          , m = v()
          , _ = v()
          , T = qt({
            bettingParentType: "",
            areId: "",
            startDate: "",
            endDate: ""
        })
          , f = new Date
          , N = `${_e(f).format("YYYY-MM-DD")} 00:00:00`
          , k = `${_e(f).format("YYYY-MM-DD")} 23:59:59`;
        T.startDate = N,
        T.endDate = k;
        const y = v(!1)
          , $ = v([])
          , h = v([])
          , I = v({})
          , w = v(0)
          , x = v(1)
          , z = v(0)
          , S = v(1)
          , M = v(1)
          , A = v("")
          , D = v("")
          , W = v("00:00:00")
          , X = v(1.995)
          , rt = v(1)
          , ht = v([])
          , lt = v(0)
          , at = v("")
          , Y = v(1)
          , _t = v("")
          , Gt = v([])
          , jt = v(0)
          , gt = v(0)
          , Dt = v(0)
          , Vt = v(0)
          , yt = v("")
          , Ct = v()
          , Nt = v(1e3)
          , $t = v([])
          , ot = v([])
          , Z = v([])
          , tt = v([])
          , O = v([])
          , it = v([])
          , ft = v("1000")
          , Bt = v(1)
          , ke = v(!1)
          , oe = Q( () => !(Ae.value > ei.value || te.value <= 0))
          , Ie = v(["000/099", "100/199", "200/299", "300/399", "400/499", "500/599", "600/699", "700/799", "800/899", "900/999"])
          , vt = v("000/099")
          , xe = v(0)
          , Me = v(!1)
          , Se = v(1)
          , Fe = v(1)
          , xt = v(0)
          , Te = v(0)
          , ti = v(0)
          , Ce = v("GameRecord")
          , Xi = {
            GameRecord: m8,
            MyGameRecord: zn
        }
          , te = v(1)
          , wi = v()
          , Xt = v(!1)
          , ki = v(!0)
          , Ae = v(0)
          , ei = v(0)
          , qe = v(0)
          , ii = v(!1)
          , U = v()
          , et = v(!1)
          , pt = v("")
          , It = v("")
          , Wt = Q( () => {
            if (b.value == "1")
                return Ra;
            if (b.value == "2")
                return Ga
        }
        )
          , At = j => {
            const E = String(Math.floor(Ut.value % 3600 / 60)).padStart(2, "0")
              , K = String(Ut.value % 60).padStart(2, "0");
            return `${E}:${K}`
        }
          , Ut = v()
          , Ht = v(null)
          , ee = v("00:00")
          , re = v(!1)
          , je = () => {
            Ht.value = setInterval( () => {
                Ut.value <= 0 ? (ee.value = "00:00",
                setTimeout( () => {
                    re.value = !0
                }
                , 500),
                clearInterval(Ht.value),
                Pe(),
                setTimeout( () => {
                    ai(!0)
                }
                , 5e3)) : (re.value = !1,
                ee.value = At(Ut.value),
                Ut.value--)
            }
            , 1e3)
        }
          , pe = v(null)
          , hi = (j, E) => {
            clearInterval(qe.value),
            ke.value = !1,
            qe.value = (E - j) / 1e3,
            pe.value = setInterval( () => {
                if (qe.value <= 0)
                    clearInterval(pe.value),
                    W.value = "00:00:00",
                    ke.value = !0;
                else {
                    const K = String(Math.floor(qe.value / 3600)).padStart(2, "0")
                      , ut = String(Math.floor(qe.value % 3600 / 60)).padStart(2, "0")
                      , kt = String(qe.value % 60).padStart(2, "0");
                    W.value = K + ":" + ut + ":" + kt,
                    qe.value--
                }
            }
            , 1e3)
        }
        ;
        function ni() {
            _.value || (fe({
                message: c("xosoTip5"),
                wordBreak: "break-word"
            }),
            setTimeout(function() {
                On("AllLotteryGames-XoSo")
            }, 2e3))
        }
        const Pe = async () => {
            let j;
            if (b.value == "1") {
                const kt = _e(o.query.day).format("YYYY-MM-DD HH:mm:ss");
                j = await nt(Ba({
                    dateTime: kt
                }))
            } else
                b.value == "2" && (j = await nt(Ma({
                    are: r.value,
                    typeId: Number(u.value)
                })));
            j.data.length == 0 && ni();
            let E = j.data.find(kt => kt.day == o.query.day);
            D.value = E.day;
            let K = E.areInfos.find(kt => (kt == null ? void 0 : kt.areId) == r.value);
            const ut = K == null ? void 0 : K.serverTime;
            if (_.value = K.areIssueNos.find(kt => kt.code == u.value),
            _.value || ni(),
            b.value == "1") {
                const kt = K == null ? void 0 : K.closingTime;
                clearInterval(pe.value),
                hi(new Date(ut.replace(/-/g, "/")).getTime(), new Date(kt.replace(/-/g, "/")).getTime())
            } else
                b.value == "2" && (Ut.value = (new Date(_.value.endTime.replace(/-/g, "/")).getTime() - new Date(ut.replace(/-/g, "/")).getTime()) / 1e3,
                clearInterval(Ht.value),
                je())
        }
        ;
        let He = null;
        const Li = v("")
          , Sn = v()
          , ai = async (j=!1) => {
            var ut, kt, Kt, Qt, me, be, mt, St;
            if (p.value || b.value != "2")
                return;
            let E, K = !0;
            if (Ce.value === "GameRecord") {
                if (E = await nt(Sa({
                    pageSize: 10,
                    pageNo: 1,
                    areId: r.value,
                    typeId: Number(u.value)
                })),
                E) {
                    if (((kt = (ut = E.data) == null ? void 0 : ut.list) == null ? void 0 : kt.length) > 0 && (Li.value.trim().length == 0 || Li.value != ((Qt = (Kt = E.data) == null ? void 0 : Kt.list[0]) == null ? void 0 : Qt.issueNumber)) && (K = !1,
                    Li.value = (be = (me = E.data) == null ? void 0 : me.list[0]) == null ? void 0 : be.issueNumber),
                    K == !0 && j) {
                        clearTimeout(He),
                        He = setTimeout( () => {
                            ai(!0)
                        }
                        , 1e3);
                        return
                    }
                    I.value = (mt = E.data) == null ? void 0 : mt.list[0],
                    Sn.value = E.data,
                    ie( () => {
                        U.value.getData(!1, Sn.value)
                    }
                    )
                }
            } else if (Ce.value === "MyGameRecord" && (E = await nt(Gs({
                areId: r.value,
                typeId: Number(u.value)
            })),
            E && E.data && E.data.openingResult && E.data.openingResult.length > 0 && (K = !1,
            Li.value = (St = E.data) == null ? void 0 : St.issueNumber,
            I.value = E.data),
            K == !0 && j)) {
                clearTimeout(He),
                He = setTimeout( () => {
                    ai(!0)
                }
                , 1e3);
                return
            }
        }
        ;
        function oo() {
            let j = JSON.parse(sessionStorage.getItem("xosoList") || "")
              , E = [];
            for (let K = 0; K < j.areInfos.length; K++)
                E.push({
                    text: c("code" + j.areInfos[K].areNameCode),
                    value: j.areInfos[K].areId,
                    disabled: !0,
                    info: j.areInfos[K].areIssueNos
                });
            $.value = E
        }
        function so(j, E) {
            var K;
            if (u.value == j.code) {
                Me.value = !1;
                return
            }
            tn(),
            r.value = E,
            l.value = j.nameCode,
            u.value = j.code,
            w.value = 0,
            z.value = 0,
            x.value = h.value.length > 0 ? (K = h == null ? void 0 : h.value[0]) == null ? void 0 : K.categoryId : 1,
            Me.value = !1,
            lo(j, E),
            _.value = j,
            j.type == "2" && (ke.value = !1,
            ai()),
            Pe(),
            Rn(),
            ie( () => {
                Ce.value === "MyGameRecord" && U.value.getData(!0)
            }
            )
        }
        function lo(j, E) {
            const K = Qo("hash");
            K.code = j == null ? void 0 : j.code,
            K.nameCode = j == null ? void 0 : j.nameCode,
            K.type = j == null ? void 0 : j.type,
            K.areId = E
        }
        const Rn = async () => {
            var E, K, ut, kt, Kt, Qt, me, be;
            Gn(),
            se();
            let j;
            b.value == "1" ? j = await nt(Bs({
                areaId: r.value
            })) : b.value == "2" && (j = await nt(Ms({
                areaId: r.value,
                typeId: Number(u.value)
            }))),
            j && (h.value = (K = (E = j.data) == null ? void 0 : E.areaConfigList[0]) == null ? void 0 : K.gameCategoryList,
            localStorage.setItem("gameCategoryList", JSON.stringify((ut = j.data.areaConfigList[0]) == null ? void 0 : ut.gameCategoryList)),
            A.value = (Kt = (kt = h == null ? void 0 : h.value[0]) == null ? void 0 : kt.gamePlayList[0]) == null ? void 0 : Kt.playNameCode,
            S.value = (me = (Qt = h == null ? void 0 : h.value[0]) == null ? void 0 : Qt.gamePlayList[0]) == null ? void 0 : me.playId,
            x.value = (be = h == null ? void 0 : h.value[0]) == null ? void 0 : be.categoryId,
            Qi())
        }
          , co = (j, E) => {
            se(),
            w.value = E,
            x.value = j,
            z.value = 0,
            S.value = h == null ? void 0 : h.value[E].gamePlayList[0].playId,
            M.value = h.value[E].gamePlayList[0].betType,
            A.value = h.value[E].gamePlayList[0].playNameCode,
            xe.value = 0,
            Qi()
        }
          , ro = (j, E, K, ut) => {
            z.value = E,
            S.value = j,
            A.value = K,
            M.value = Number(ut),
            xe.value = 0,
            Qi(),
            se()
        }
          , Qi = async () => {
            var E, K, ut, kt, Kt, Qt, me, be, mt, St, le, Rt, en, Hn, Wn, En, Fn, Vn, Un, Kn, Xn;
            Gn();
            let j;
            b.value == "1" ? j = await nt(As({
                areaId: r.value,
                categoryId: x.value,
                playId: S.value
            })) : b.value == "2" && (j = await nt(Ps({
                areaId: r.value,
                categoryId: x.value,
                playId: S.value
            }))),
            at.value = (E = j.data) == null ? void 0 : E.betMethod,
            _t.value = (K = j.data) == null ? void 0 : K.betScopeConfig,
            jt.value = (ut = j.data) == null ? void 0 : ut.isThreeNumber,
            gt.value = (kt = j.data) == null ? void 0 : kt.betNumber,
            yt.value = (Kt = j.data) == null ? void 0 : Kt.fastSpeciaSelectNo,
            Dt.value = (Qt = j.data) == null ? void 0 : Qt.fastRandomType,
            Vt.value = (me = j.data) == null ? void 0 : me.fastSpeciaType,
            ti.value = (be = j.data) == null ? void 0 : be.playOddInfo.defaultOdds,
            X.value = (mt = j.data) == null ? void 0 : mt.playOddInfo.oddsOrAmount,
            xt.value = (St = j.data) == null ? void 0 : St.playOddInfo.bettingAmount,
            Gt.value = (Rt = (le = j.data) == null ? void 0 : le.fastRandomSelecNo) == null ? void 0 : Rt.split(",").map(Number),
            ht.value = (Hn = (en = j.data) == null ? void 0 : en.playOddInfo.bettingMultiple) == null ? void 0 : Hn.split(",").map(Number),
            te.value = (En = (Wn = j.data) == null ? void 0 : Wn.playOddInfo.bettingMultiple) == null ? void 0 : En.split(",")[0],
            Fe.value = (Fn = j.data) == null ? void 0 : Fn.perBetNumber,
            x.value == 8 && (it.value = (Vn = j.data) == null ? void 0 : Vn.funPlayOddList),
            uo((Un = j.data) == null ? void 0 : Un.betMethod),
            go((Kn = j.data) == null ? void 0 : Kn.betNumber),
            mo((Xn = j.data) == null ? void 0 : Xn.isThreeNumber)
        }
          , uo = j => {
            j != null && j.includes("1") ? Y.value = 1 : x.value === 4 || x.value === 8 ? Y.value == 1 : Y.value = 3
        }
          , po = (j, E) => {
            ft.value = j.oddTypeName,
            Bt.value = j.oddsOrAmount,
            O.value = [ft.value],
            Et(3, gt.value)
        }
          , go = j => {
            j == 10 ? Se.value = 1 : j == 8 ? Se.value = 2 : j == 4 ? Se.value = 3 : j == 3 ? Se.value = 4 : j == 2 ? Se.value = 5 : Se.value = 0
        }
          , mo = j => {
            j == 1 && (Ct.value = vt.value.split("/")[0][0].toString())
        }
          , Gn = () => {
            Y.value = 1,
            X.value = 0,
            xt.value = 0,
            ht.value = [],
            at.value = "",
            _t.value = "",
            Gt.value = [],
            jt.value = 0,
            gt.value = 0,
            yt.value = "",
            Dt.value = 0,
            Vt.value = 0,
            Nt.value = 1e3,
            Ct.value = ""
        }
          , se = () => {
            $t.value = [],
            ot.value = [],
            Z.value = [],
            tt.value = [],
            O.value = [],
            rt.value = 0,
            ft.value = "1000",
            Ae.value = 0,
            Te.value = 0,
            te.value = 1,
            It.value = "",
            Nt.value = 1e3,
            ie( () => {
                m.value && m.value.cleardata()
            }
            )
        }
          , bo = j => {
            It.value = j;
            let K = j.split(",").flatMap(ut => ut.split("|"));
            O.value = K.map(String),
            Et(Y.value, gt.value)
        }
          , _o = (j, E, K, ut) => {
            j == "Thousand" ? ut == "all" ? $t.value = Ni(E, K) : ut == "big" ? $t.value = we(E, K, "big", 0) : ut == "small" ? $t.value = we(E, K, "small", 0) : ut == "odd" ? $t.value = Le(E, K, "odd", 0) : $t.value = Le(E, K, "even", 0) : j == "hundred" ? ut == "all" ? ot.value = Ni(E, K) : ut == "big" ? ot.value = we(E, K, "big", 0) : ut == "small" ? ot.value = we(E, K, "small", 0) : ut == "odd" ? ot.value = Le(E, K, "odd", 0) : ot.value = Le(E, K, "even", 0) : j == "ten" ? ut == "all" ? Z.value = Ni(E, K) : ut == "big" ? Z.value = we(E, K, "big", 0) : ut == "small" ? Z.value = we(E, K, "small", 0) : ut == "odd" ? Z.value = Le(E, K, "odd", 0) : Z.value = Le(E, K, "even", 0) : ut == "all" ? tt.value = Ni(E, K) : ut == "big" ? tt.value = we(E, K, "big", 0) : ut == "small" ? tt.value = we(E, K, "small", 0) : ut == "odd" ? tt.value = Le(E, K, "odd", 0) : tt.value = Le(E, K, "even", 0),
            Et(Y.value, gt.value)
        }
          , vo = (j, E) => {
            if (j == 0)
                E == "even" ? (se(),
                O.value = Le(0, 99, "even", 2),
                Et(Y.value, gt.value)) : E == "big" ? (se(),
                O.value = we(0, 99, "big", 2),
                Et(Y.value, gt.value)) : E == "small" ? (se(),
                O.value = we(0, 99, "small", 2),
                Et(Y.value, gt.value)) : E == "odd" ? (se(),
                O.value = Le(0, 99, "odd", 2),
                Et(Y.value, gt.value)) : (se(),
                O.value = Qn(0, 99, 2),
                Et(Y.value, gt.value));
            else {
                let K = Number(vt.value.split("/")[0])
                  , ut = Number(vt.value.split("/")[1]);
                E == "even" ? (se(),
                O.value = Le(K, ut, "even", 3),
                Et(Y.value, gt.value)) : E == "big" ? (se(),
                O.value = we(K, ut, "big", 3),
                Et(Y.value, gt.value)) : E == "small" ? (se(),
                O.value = we(K, ut, "small", 3),
                Et(Y.value, gt.value)) : E == "odd" ? (se(),
                O.value = Le(K, ut, "odd", 3),
                Et(Y.value, gt.value)) : (se(),
                O.value = Qn(K, ut, 3),
                Et(Y.value, gt.value))
            }
        }
          , ko = (j, E, K) => {
            if (j == "") {
                let ut = E + "" + K;
                O.value.includes(ut) ? O.value = O.value.filter(function(kt) {
                    return kt != ut
                }) : O.value.push(ut)
            } else {
                let ut = j + "" + E + K;
                O.value.includes(ut) ? O.value = O.value.filter(function(kt) {
                    return kt != ut
                }) : O.value.push(ut)
            }
            Et(Y.value, gt.value)
        }
          , ho = (j, E) => {
            j == "Thousand" ? $t.value.includes(E) ? $t.value = $t.value.filter(function(K) {
                return K != E
            }) : $t.value.push(E) : j == "Hundred" ? ot.value.includes(E) ? ot.value = ot.value.filter(function(K) {
                return K != E
            }) : ot.value.push(E) : j == "ten" ? Z.value.includes(E) ? Z.value = Z.value.filter(function(K) {
                return K != E
            }) : Z.value.push(E) : tt.value.includes(E) ? tt.value = tt.value.filter(function(K) {
                return K != E
            }) : tt.value.push(E),
            Et(Y.value, gt.value)
        }
          , fo = (j, E) => {
            xe.value = E,
            vt.value = j,
            Nt.value = 1e3,
            Ct.value = vt.value.split("/")[0][0].toString(),
            se()
        }
          , yo = (j, E, K) => {
            if (Nt.value = E,
            K == 0)
                O.value = Zn(Number(j) * gt.value, 0, 99, K),
                Et(Y.value, gt.value);
            else {
                let ut = Number(vt.value.split("/")[0])
                  , kt = Number(vt.value.split("/")[1]);
                O.value = Zn(Number(j), ut, kt, K),
                Et(Y.value, gt.value)
            }
        }
          , $o = j => {
            Y.value = j,
            se()
        }
          , To = () => {
            Xt.value = !1,
            se()
        }
          , Co = j => {}
          , wo = () => {
            ii.value = !1,
            ki.value = !0
        }
          , Lo = () => {
            Xt.value = !1,
            te.value = 1,
            Et(Y.value, gt.value)
        }
          , Bn = () => {
            const j = h.value[w.value].gamePlayList[z.value].availableBetNumber
              , E = h.value[w.value].gamePlayList[z.value].eachIssueBetMaxWinningAmount;
            return Te.value > j ? Pt(c("xosoTip1", [j])) : Ae.value > E ? Pt(c("xosoTip2", [E])) : !0
        }
          , No = async () => {
            var E, K, ut, kt;
            if (Bn() === !0) {
                if (Te.value > 5e3)
                    return Pt(c("xosoTxt94"));
                if (Y.value == 1)
                    (E = _t.value) != null && E.includes("4") ? tt.value.length > 0 && Z.value.length > 0 && ot.value.length > 0 && $t.value.length > 0 ? Xt.value = !0 : Pt(c("xosoTxt95")) : (K = _t.value) != null && K.includes("3") ? tt.value.length > 0 && Z.value.length > 0 && ot.value.length > 0 ? Xt.value = !0 : Pt(c("xosoTxt95")) : (ut = _t.value) != null && ut.includes("2") ? tt.value.length > 0 && Z.value.length > 0 && x.value != 4 || Z.value.length > 0 && x.value == 4 ? Xt.value = !0 : Pt(c("xosoTxt95")) : (kt = _t.value) != null && kt.includes("1") ? tt.value.length > 0 ? Xt.value = !0 : Pt(c("xosoTxt95")) : O.value.length > 0 && x.value == 8 ? Xt.value = !0 : Pt(c("xosoTxt95"));
                else if (Y.value == 3)
                    Mn(gt.value, O.value);
                else if (Y.value == 2) {
                    if (!Js.inputrule.test(It.value))
                        return Pt({
                            message: c(tl.inputtip),
                            wordBreak: "break-word"
                        });
                    for (let Kt = 0; Kt < O.value.length; Kt++)
                        if (O.value[Kt].toString().length != Fe.value)
                            return Pt(c("xosoTxt95"));
                    if (Ds(O.value))
                        return Pt(c("xosoTxt98"));
                    Mn(gt.value, O.value)
                } else
                    x.value == 8 && O.value.length === 1 ? Xt.value = !0 : Pt(c("xosoTxt95"));
                Et(Y.value, gt.value)
            }
        }
          , Mn = (j, E) => {
            j == 1 ? E.length > 0 ? Xt.value = !0 : Pt(c("xosoTxt95")) : j == 2 ? E.length % 2 == 0 ? Xt.value = !0 : Pt(c("xosoTxt95")) : j == 3 ? E.length % 3 == 0 ? Xt.value = !0 : Pt(c("xosoTxt95")) : j == 4 ? E.length % 4 == 0 ? Xt.value = !0 : Pt(c("xosoTxt95")) : j == 8 ? E.length % 8 == 0 ? Xt.value = !0 : Pt(c("xosoTxt95")) : j == 10 && (E.length % 10 == 0 ? Xt.value = !0 : Pt(c("xosoTxt95")))
        }
          , Zi = v(null)
          , zo = async () => {
            Zi.value && clearTimeout(Zi.value),
            Zi.value = setTimeout(async () => {
                var Qt, me, be;
                if (re.value)
                    return fe({
                        message: c("xosoTip6"),
                        wordBreak: "break-word"
                    });
                if (!oe.value || Bn() !== !0)
                    return;
                let E = []
                  , K = "";
                if (Y.value == 1 ? _t.value.toString().includes("4") ? K = $t.value.join("|") + "," + ot.value.join("|") + "," + Z.value.join("|") + "," + tt.value.join("|") : _t.value.toString().includes("3") ? K = ot.value.join("|") + "," + Z.value.join("|") + "," + tt.value.join("|") : _t.value.toString().includes("2") ? x.value == 4 ? K = Z.value.join(",") : K = Z.value.join("|") + "," + tt.value.join("|") : x.value == 4 ? (K = tt.value.join(","),
                Y.value = 3) : x.value == 8 && (K = O.value[0]) : [2, 3].includes(Y.value) ? gt.value == 1 ? K = O.value.join(",") : gt.value == 2 ? K = O.value.reduce( (St, le, Rt) => (Rt % 2 === 0 && St.push(le + "|" + O.value[Rt + 1]),
                St), []).join(",") : gt.value == 3 ? K = O.value.reduce( (St, le, Rt) => (Rt % 3 === 0 && St.push(le + "|" + O.value[Rt + 1] + "|" + O.value[Rt + 2]),
                St), []).join(",") : gt.value == 4 ? K = O.value.reduce( (St, le, Rt) => (Rt % 4 === 0 && St.push(le + "|" + O.value[Rt + 1] + "|" + O.value[Rt + 2] + "|" + O.value[Rt + 3]),
                St), []).join(",") : gt.value == 8 ? K = O.value.reduce( (St, le, Rt) => (Rt % 8 === 0 && St.push(le + "|" + O.value[Rt + 1] + "|" + O.value[Rt + 2] + "|" + O.value[Rt + 3] + "|" + O.value[Rt + 4] + "|" + O.value[Rt + 5] + "|" + O.value[Rt + 6] + "|" + O.value[Rt + 7]),
                St), []).join(",") : K = O.value.reduce( (St, le, Rt) => (Rt % 10 === 0 && St.push(le + "|" + O.value[Rt + 1] + "|" + O.value[Rt + 2] + "|" + O.value[Rt + 3] + "|" + O.value[Rt + 4] + "|" + O.value[Rt + 5] + "|" + O.value[Rt + 6] + "|" + O.value[Rt + 7] + "|" + O.value[Rt + 8] + "|" + O.value[Rt + 9]),
                St), []).join(",") : x.value === 8 && gt.value == 1 && (K = O.value[0],
                Te.value = gt.value),
                [4, 8].includes(x.value) && (Y.value = 3),
                K.replace(",", "").trim().length == 0 || Te.value == 0)
                    return;
                E.push({
                    bettingParentType: x.value,
                    bettingType: M.value,
                    bettingFormat: Y.value,
                    bettingContent: K,
                    totalBetting: Te.value,
                    initialAmount: xt.value,
                    bettingMultiple: te.value,
                    defaultOdds: ti.value
                });
                let[ut,kt] = [null, null]
                  , Kt = ra((Qt = _.value) == null ? void 0 : Qt.issueNo);
                if (b.value == "1" ? [ut,kt] = await ne(Os({
                    areId: r.value,
                    issueNo: (me = _.value) == null ? void 0 : me.issueNo,
                    xosoBettingData: E
                })) : b.value == "2" && ([ut,kt] = await ne(qs({
                    areId: r.value,
                    typeId: Number(u.value),
                    issueNo: (be = _.value) == null ? void 0 : be.issueNo,
                    xosoBettingData: E
                }))),
                kt) {
                    x.value === 4 && (Y.value = 1),
                    Xt.value = !1;
                    const mt = An(kt == null ? void 0 : kt.msgCode, kt == null ? void 0 : kt.msg);
                    pt.value = mt,
                    xe.value = 0,
                    se(),
                    Ji(),
                    Ce.value === "MyGameRecord" && U.value.getData(),
                    setTimeout( () => {
                        Pn(Kt)
                    }
                    , Number(Ut.value * 1e3) + 5e3)
                } else {
                    Xt.value = !1;
                    const mt = An(kt == null ? void 0 : kt.msgCode, kt == null ? void 0 : kt.msg);
                    pt.value = mt
                }
            }
            , 500)
        }
          , Io = () => {
            setTimeout( () => {
                et.value && (et.value = !1)
            }
            , 1500)
        }
          , An = (j, E) => {
            let K = "";
            switch (j) {
            case 345:
                K = c("xosoTip2", [E]),
                y.value = !0;
                break;
            case 346:
                K = c("xosoTip3"),
                y.value = !0;
                break;
            case 347:
                K = c("xosoTip3"),
                y.value = !0;
                break;
            case 348:
                K = c("xosoTip1", [E]),
                y.value = !0;
                break;
            case 349:
                K = c("xosoTip4"),
                y.value = !0;
                break;
            default:
                K = "code" + j,
                et.value = !0,
                Io();
                break
            }
            return K
        }
          , xo = () => {
            y.value = !1
        }
        ;
        let Yi = null;
        async function Pn(j) {
            if (p.value || b.value != "2")
                return;
            const E = await nt(js({
                issueNo: j
            }));
            if (E) {
                if (E.data.status == 1) {
                    clearTimeout(Yi),
                    Yi = setTimeout( () => {
                        Pn(j)
                    }
                    , 1e3);
                    return
                }
                wi.value.showMark(E.data),
                Ce.value === "MyGameRecord" && U.value.getData()
            }
        }
        const So = j => {
            j <= 0 || (j >= 5e4 ? te.value = 5e4 : te.value = j),
            Et(Y.value, gt.value)
        }
          , Ro = (j, E) => {
            lt.value = E,
            te.value = j,
            Et(Y.value, gt.value)
        }
          , Dn = j => {
            switch (j) {
            case 1:
                te.value > 1 && (te.value--,
                Et(Y.value, gt.value));
                break;
            case 2:
                te.value++,
                Et(Y.value, gt.value);
                break
            }
        }
          , Et = (j, E) => {
            E != 0 && (Te.value = Go(j, E),
            Ae.value = Te.value * xt.value * te.value * ti.value,
            x.value === 8 ? rt.value = Bt.value : rt.value = X.value)
        }
          , Go = (j, E) => {
            let K = 0;
            if (j == 1) {
                let ut = $t.value.length
                  , kt = ot.value.length
                  , Kt = Z.value.length
                  , Qt = tt.value.length;
                return _t.value.toString().includes("4") ? K = ut * kt * Kt * Qt : _t.value.toString().includes("3") ? K = kt * Kt * Qt : _t.value.toString().includes("2") ? x.value === 4 ? K = Kt : K = Kt * Qt : _t.value.toString().includes("1") ? K = Qt : x.value === 8 && (K = 1),
                K
            } else {
                if (j == 3)
                    return K = Math.floor(O.value.length / E),
                    K;
                if (j == 2)
                    return O.value.length == 1 && O.value[0] == "1" ? K = 0 : K = Math.floor(O.value.length / E),
                    K
            }
            return K
        }
          , Bo = () => {
            i.go(-1)
        }
          , On = j => {
            var E;
            i.push({
                name: j,
                query: {
                    id: (E = o.query) == null ? void 0 : E.id
                }
            })
        }
          , Ji = async () => {
            const j = await nt(vn());
            j && (ei.value = (j == null ? void 0 : j.data.amount) || 0)
        }
        ;
        function Mo(j) {
            Ce.value = j,
            Ce.value == "GameRecord" && ie( () => {
                U.value.getData()
            }
            )
        }
        oo(),
        Pe(),
        b.value == "2" && ai(),
        Rn(),
        Ji();
        function tn() {
            clearInterval(pe.value),
            clearInterval(Ht.value),
            clearTimeout(He),
            clearTimeout(Yi)
        }
        Gi( () => {
            p.value = !0,
            tn()
        }
        );
        const Ao = Xo();
        return Mt(Ao, (j, E) => {
            j === "visible" && E === "hidden" ? (Pe(),
            b.value == "2" && ai(),
            Ji()) : tn()
        }
        ),
        (j, E) => {
            var me, be;
            const K = H("NavBar")
              , ut = H("van-field")
              , kt = H("van-checkbox")
              , Kt = H("van-button")
              , Qt = H("van-popup");
            return n(),
            a(R, null, [t("div", b9, [L(K, {
                "left-arrow": "",
                onClickLeft: Bo,
                class: "main"
            }, {
                center: P( () => [t("div", {
                    class: "centercity",
                    onClick: E[0] || (E[0] = mt => Me.value = !0)
                }, [q(e(g.value) + " ", 1), _9])]),
                _: 1
            }), C("彩种及玩法"), L(Sw, {
                gameCategoryList: h.value,
                colortab: w.value,
                playtab: z.value,
                onColorupdate: co,
                onUpdate: ro
            }, null, 8, ["gameCategoryList", "colortab", "playtab"]), C("玩法说明"), b.value == "1" ? (n(),
            J(sw, {
                key: 0,
                defaultcityname: g.value,
                defaultplayname: A.value,
                defaultexpiredate: D.value,
                colorId: x.value,
                issue: (me = _.value) == null ? void 0 : me.issueNo,
                time: W.value,
                odds: X.value,
                areId: r.value
            }, null, 8, ["defaultcityname", "defaultplayname", "defaultexpiredate", "colorId", "issue", "time", "odds", "areId"])) : b.value == "2" ? (n(),
            J(zw, {
                key: 1,
                defaultcityname: g.value,
                defaultplayname: A.value,
                colorId: x.value,
                issue: (be = _.value) == null ? void 0 : be.issueNo,
                time: ee.value,
                odds: X.value,
                areId: r.value,
                resultList: I.value,
                isShowPreparing: re.value
            }, null, 8, ["defaultcityname", "defaultplayname", "colorId", "issue", "time", "odds", "areId", "resultList", "isShowPreparing"])) : C("v-if", !0), C("趣味玩法"), x.value === 8 ? (n(),
            J(R6, {
                key: 2,
                funplaylist: it.value,
                numbercon: ft.value,
                onSelectvalue: po
            }, null, 8, ["funplaylist", "numbercon"])) : (n(),
            a(R, {
                key: 3
            }, [C("选择号码，输入号码，快捷选号"), L(w6, {
                ref_key: "numberselectRef",
                ref: m,
                methodList: at.value,
                activeTab: Y.value,
                randomList: Gt.value,
                randomtype: Dt.value,
                specialtype: Vt.value,
                isthreenumber: jt.value,
                speciaSelectNo: yt.value,
                isShowMark: ke.value,
                betconfig: _t.value,
                hundred: Ct.value,
                groupTab: Nt.value,
                thousandnumList: $t.value,
                hundrednumList: ot.value,
                tennumList: Z.value,
                indicualnumList: tt.value,
                quicknumList: O.value,
                intervalnumber: Ie.value,
                intervalTab: xe.value,
                onTabupdate: $o,
                onSelectgroup: yo,
                onSelectinterval: fo,
                onBetNum: ho,
                onBetQuickNum: ko,
                onGetselect: _o,
                onGetquick: vo,
                onInputblur: bo
            }, null, 8, ["methodList", "activeTab", "randomList", "randomtype", "specialtype", "isthreenumber", "speciaSelectNo", "isShowMark", "betconfig", "hundred", "groupTab", "thousandnumList", "hundrednumList", "tennumList", "indicualnumList", "quicknumList", "intervalnumber", "intervalTab"])], 2112)), C("投注记录和比赛结果"), L(K6, {
                record: Ce.value,
                onChangeC: Mo
            }, null, 8, ["record"]), C(" 动态展示对应的组件 "), (n(),
            J(Qe, null, [(n(),
            J(We(Xi[Ce.value]), {
                ref_key: "RecordComponent",
                ref: U,
                ApiFun: Wt.value,
                areId: r.value,
                cityCode: u.value,
                parmas: T,
                gVSs: b.value
            }, null, 8, ["ApiFun", "areId", "cityCode", "parmas", "gVSs"]))], 1024)), C("foot"), L(E6, {
                betNumber: Te.value,
                betSum: Ae.value,
                onPlayBet: No
            }, null, 8, ["betNumber", "betSum"]), C(" 中奖提示组件 "), L(m9, {
                ref_key: "WinningTipsRef",
                ref: wi
            }, null, 512)]), C("下注弹窗"), L(Qt, {
                show: Xt.value,
                "onUpdate:show": E[8] || (E[8] = mt => Xt.value = mt),
                "close-on-click-overlay": !1,
                class: "popup",
                position: "bottom"
            }, {
                default: P( () => [t("div", v9, [t("div", {
                    class: "close",
                    onClick: To
                }, [t("img", {
                    class: "img",
                    src: d(Ft)("main", "close")
                }, null, 8, k9)]), t("div", h9, e(j.$t("bettingnumber")), 1), x.value === 6 || r.value === 2 && x.value === 1 && S.value === 4 || r.value === 3 && x.value === 1 && S.value === 4 || r.value === 1 && x.value === 1 && S.value === 5 ? (n(),
                a("div", f9, e(j.$t("xosoTxt93")), 1)) : C("v-if", !0), Y.value == 2 || Y.value == 3 ? (n(),
                a("div", {
                    key: 1,
                    class: G("c-row c-flex-warp compound" + Y.value)
                }, [t("div", {
                    class: G("c-row item item" + Se.value + "-" + Fe.value)
                }, [t("div", y9, [t("div", $9, [(n(!0),
                a(R, null, B(O.value, (mt, St) => (n(),
                a("div", {
                    class: "num c-row c-row-middle-center",
                    key: St
                }, e(mt), 1))), 128))])])], 2)], 2)) : C("v-if", !0), Y.value == 1 ? (n(),
                a("div", T9, [$t.value.length > 0 ? (n(),
                a("div", C9, [t("div", w9, e(j.$t("xosoTxt87")), 1), t("div", L9, [(n(!0),
                a(R, null, B($t.value, (mt, St) => (n(),
                a("div", {
                    class: "num",
                    key: St
                }, e(mt), 1))), 128))])])) : C("v-if", !0), ot.value.length > 0 ? (n(),
                a("div", N9, [t("div", z9, e(j.$t("xosoTxt88")), 1), t("div", I9, [(n(!0),
                a(R, null, B(ot.value, (mt, St) => (n(),
                a("div", {
                    class: "num",
                    key: St
                }, e(mt), 1))), 128))])])) : C("v-if", !0), Z.value.length > 0 ? (n(),
                a("div", x9, [t("div", S9, e(j.$t("xosoTxt89")), 1), t("div", R9, [(n(!0),
                a(R, null, B(Z.value, (mt, St) => (n(),
                a("div", {
                    class: "num",
                    key: St
                }, e(mt), 1))), 128))])])) : C("v-if", !0), tt.value.length > 0 ? (n(),
                a("div", G9, [t("div", B9, e(j.$t("xosoTxt90")), 1), t("div", M9, [(n(!0),
                a(R, null, B(tt.value, (mt, St) => (n(),
                a("div", {
                    class: "num",
                    key: St
                }, e(mt), 1))), 128))])])) : C("v-if", !0), O.value.length > 0 ? (n(),
                a("div", A9, [t("div", P9, [(n(!0),
                a(R, null, B(O.value, (mt, St) => (n(),
                a("div", {
                    class: "num",
                    key: St
                }, e(mt), 1))), 128))])])) : C("v-if", !0)])) : C("v-if", !0), t("div", D9, [t("div", O9, [t("div", q9, e(j.$t("multiple")), 1), t("div", j9, [t("div", {
                    class: "li minus",
                    onClick: E[1] || (E[1] = mt => Dn(1))
                }, "-"), L(ut, {
                    class: "digit-box",
                    modelValue: te.value,
                    "onUpdate:modelValue": E[2] || (E[2] = mt => te.value = mt),
                    type: "digit",
                    maxlength: 5,
                    onInput: E[3] || (E[3] = mt => So(te.value))
                }, null, 8, ["modelValue"]), t("div", {
                    class: "li plus c-row c-row-middle-center",
                    onClick: E[4] || (E[4] = mt => Dn(2))
                }, "+")])]), t("div", H9, [t("div", W9, [(n(!0),
                a(R, null, B(ht.value, (mt, St) => (n(),
                a("div", {
                    class: G(te.value == mt ? "action li" : "li"),
                    onClick: le => Ro(mt, St)
                }, " X" + e(mt), 11, E9))), 256))])]), t("div", F9, [t("div", V9, [q(e(j.$t("quantity")) + " ", 1), U9, t("span", K9, e(Te.value || 0) + e(j.$t("note")), 1)]), t("div", X9, [q(e(j.$t("odds")), 1), Q9, q(), t("span", Z9, e(rt.value), 1)])]), t("div", Y9, [t("div", J9, [q(e(j.$t("walletBalance")) + " ", 1), t("span", tL, e(d(zt)(ei.value)), 1)])]), t("div", eL, [t("div", iL, [q(e(j.$t("betAmounts")), 1), t("span", nL, e(d(zt)(Ae.value)), 1)])]), Ae.value > ei.value ? (n(),
                a("div", aL, [t("div", oL, [t("img", {
                    src: d(Zt)("home/AllLotteryGames/NewVietnam", "tip")
                }, null, 8, sL), q(e(j.$t("insufficientWallet")), 1)]), t("div", {
                    class: "txt bg333",
                    onClick: E[5] || (E[5] = mt => On("Recharge"))
                }, e(j.$t("torecharge")) + " >>", 1)])) : C("v-if", !0), t("div", lL, [L(kt, {
                    modelValue: ki.value,
                    "onUpdate:modelValue": E[6] || (E[6] = mt => ki.value = mt),
                    shape: "square",
                    "checked-color": "#F4453E",
                    onChange: Co
                }, {
                    default: P( () => [t("div", cL, e(j.$t("agree")), 1)]),
                    _: 1
                }, 8, ["modelValue"]), t("span", {
                    class: "txt",
                    onClick: E[7] || (E[7] = mt => ii.value = !0)
                }, e(j.$t("presaleRules")), 1)])])]), t("div", rL, [t("div", uL, [L(Kt, {
                    class: "btn",
                    block: "",
                    onClick: Lo
                }, {
                    default: P( () => [t("span", null, e(j.$t("cancel")), 1)]),
                    _: 1
                })]), t("div", dL, [L(Kt, {
                    class: G(["btn", {
                        noActive: !oe.value
                    }]),
                    block: "",
                    onClick: zo
                }, {
                    default: P( () => [t("span", pL, e(j.$t("betting")), 1)]),
                    _: 1
                }, 8, ["class"])])])]),
                _: 1
            }, 8, ["show"]), C("顶部弹窗"), L(Qt, {
                class: "areBox",
                show: Me.value,
                "onUpdate:show": E[10] || (E[10] = mt => Me.value = mt),
                round: "",
                position: "bottom",
                style: {
                    overflow: "initial"
                }
            }, {
                default: P( () => [t("div", gL, [t("img", {
                    class: "close",
                    src: d(Ft)("main", "close"),
                    alt: "",
                    onClick: E[9] || (E[9] = () => Me.value = !1)
                }, null, 8, mL), (n(!0),
                a(R, null, B($.value, (mt, St) => (n(),
                a("div", {
                    class: "items",
                    key: St
                }, [t("h1", null, e(mt.text), 1), t("div", bL, [(n(!0),
                a(R, null, B(mt.info, (le, Rt) => (n(),
                a("div", {
                    key: Rt,
                    class: G({
                        isActive: u.value == le.code
                    }),
                    onClick: en => so(le, mt.value)
                }, e(j.$t("code" + le.nameCode)), 11, _L))), 128))])]))), 128))])]),
                _: 1
            }, 8, ["show"]), C("预售规则"), L(Qt, {
                show: ii.value,
                "onUpdate:show": E[11] || (E[11] = mt => ii.value = mt),
                class: "PreSaleRule",
                "close-on-click-overlay": !1,
                round: ""
            }, {
                default: P( () => [t("div", vL, [t("div", kL, e(d(c)("presaleRules")), 1), t("div", hL, e(j.$t("betPopTXT")), 1), t("div", fL, [t("div", {
                    class: "btn",
                    onClick: wo
                }, e(d(c)("iKonw")), 1)])])]),
                _: 1
            }, 8, ["show"]), C("提示"), L(Qt, {
                show: et.value,
                "onUpdate:show": E[12] || (E[12] = mt => et.value = mt),
                class: "Tips",
                "close-on-click-overlay": !0
            }, {
                default: P( () => [t("div", null, [pt.value == "code402" ? (n(),
                a("img", {
                    key: 0,
                    src: d(Ft)("home/AllLotteryGames/NewVietnam", "success")
                }, null, 8, yL)) : (n(),
                a("img", {
                    key: 1,
                    src: d(Ft)("home/AllLotteryGames/NewVietnam", "fail")
                }, null, 8, $L)), t("div", TL, e(j.$t(pt.value)), 1)])]),
                _: 1
            }, 8, ["show"]), L(Ge, {
                show: y.value,
                "onUpdate:show": E[13] || (E[13] = mt => y.value = mt),
                onConfirm: xo,
                confirmText: d(c)("confirm"),
                showCancelBtn: !1
            }, {
                content: P( () => [t("div", CL, e(pt.value ? j.$t(pt.value) : ""), 1)]),
                _: 1
            }, 8, ["show", "confirmText"])], 64)
        }
    }
});
const LL = V(wL, [["__scopeId", "data-v-b1e14027"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/views/home/AllLotteryGames/NewVietnam/index.vue"]])
  , jB = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: LL
}, Symbol.toStringTag, {
    value: "Module"
}))
  , NL = {
    class: "Play__C"
}
  , zL = {
    class: "title"
}
  , IL = ["src"]
  , xL = {
    class: "info"
}
  , SL = ["src"]
  , RL = {
    class: "sub"
}
  , GL = {
    class: "text"
}
  , BL = {
    class: "info_text"
}
  , ML = {
    class: "forexample"
}
  , AL = {
    key: 0,
    class: "betting"
}
  , PL = {
    class: "result"
}
  , DL = {
    key: 0,
    class: "info_item"
}
  , OL = ["src"]
  , qL = {
    class: "sub"
}
  , jL = {
    class: "text"
}
  , HL = {
    key: 1,
    class: "info_text"
}
  , WL = {
    class: "forexample"
}
  , EL = {
    class: "result"
}
  , FL = F({
    __name: "NorthPlay",
    setup(s) {
        const {t: i} = bt()
          , o = v(0)
          , c = qt([{
            title: i("xosoTab1"),
            subList: [{
                sub: i("xosoSub1"),
                num: "［45］",
                resultTip: i("xosoTxt3", ["27"]),
                txtList: [{
                    bet: i("betting"),
                    betTip: i("xosoTxt1")
                }, {
                    bet: i("winningconditions"),
                    betTip: i("xosoTxt2", ["27", "2"])
                }]
            }, {
                sub: i("xosoSub2"),
                num: "［45］",
                resultTip: i("xosoTxt5"),
                txtList: [{
                    bet: i("betting"),
                    betTip: i("xosoTxt1")
                }, {
                    bet: i("winningconditions"),
                    betTip: i("xosoTxt4")
                }]
            }, {
                sub: i("xosoSub3"),
                num: "［45］",
                resultTip: i("xosoTxt6", ["27"]),
                txtList: [{
                    bet: i("betting"),
                    betTip: i("xosoTxt1")
                }, {
                    bet: i("winningconditions"),
                    betTip: i("xosoTxt2", ["27", "2"])
                }]
            }, {
                sub: i("xosoSub4"),
                num: "［456］",
                resultTip: i("xosoTxt9", ["23"]),
                txtList: [{
                    bet: i("betting"),
                    betTip: i("xosoTxt8")
                }, {
                    bet: i("winningconditions"),
                    betTip: i("xosoTxt2", ["23", "3"])
                }]
            }, {
                sub: i("xosoSub5"),
                num: "［4567］",
                resultTip: i("xosoTxt11", ["20"]),
                txtList: [{
                    bet: i("betting"),
                    betTip: i("xosoTxt10")
                }, {
                    bet: i("winningconditions"),
                    betTip: i("xosoTxt2", ["20", "4"])
                }]
            }]
        }, {
            title: i("xosoTab2"),
            subList: [{
                sub: i("xosoSub6"),
                num: "［45/55］",
                resultTip: i("xosoTxt14", ["27"]),
                txtList: [{
                    bet: i("betting"),
                    betTip: i("xosoTxt12", ["2"])
                }, {
                    bet: i("winningconditions"),
                    betTip: i("xosoTxt13", ["27", "2", "2"])
                }]
            }, {
                sub: i("xosoSub7"),
                num: "［45/55/65］",
                resultTip: i("xosoTxt15", ["27"]),
                txtList: [{
                    bet: i("betting"),
                    betTip: i("xosoTxt12", ["3"])
                }, {
                    bet: i("winningconditions"),
                    betTip: i("xosoTxt13", ["27", "3", "2"])
                }]
            }, {
                sub: i("xosoSub8"),
                num: "［45/55/65/75］",
                resultTip: i("xosoTxt16", ["27"]),
                txtList: [{
                    bet: i("betting"),
                    betTip: i("xosoTxt12", ["4"])
                }, {
                    bet: i("winningconditions"),
                    betTip: i("xosoTxt13", ["27", "4", "2"])
                }]
            }]
        }, {
            title: i("xosoTab3"),
            subList: [{
                sub: i("xosoSub9"),
                num: "［45］",
                resultTip: i("xosoTxt19"),
                txtList: [{
                    bet: i("betting"),
                    betTip: i("xosoTxt1")
                }, {
                    bet: i("winningconditions"),
                    betTip: i("xosoTxt17")
                }]
            }, {
                sub: i("xosoSub18"),
                num: "［45］",
                resultTip: i("xosoTxt23"),
                txtList: [{
                    bet: i("betting"),
                    betTip: i("xosoTxt1")
                }, {
                    bet: i("winningconditions"),
                    betTip: i("xosoTxt21")
                }]
            }, {
                sub: i("xosoSub11"),
                num: "［45］",
                resultTip: i("xosoTxt27"),
                txtList: [{
                    bet: i("betting"),
                    betTip: i("xosoTxt1")
                }, {
                    bet: i("winningconditions"),
                    betTip: i("xosoTxt25")
                }]
            }, {
                sub: i("xosoSub12"),
                num: "［45］",
                resultTip: i("xosoTxt35"),
                txtList: [{
                    bet: i("betting"),
                    betTip: i("xosoTxt1")
                }, {
                    bet: i("winningconditions"),
                    betTip: i("xosoTxt34")
                }]
            }, {
                sub: i("xosoSub13"),
                num: "［45］",
                resultTip: i("xosoTxt37"),
                txtList: [{
                    bet: i("betting"),
                    betTip: i("xosoTxt1")
                }, {
                    bet: i("winningconditions"),
                    betTip: i("xosoTxt36")
                }]
            }]
        }, {
            title: i("xosoTab4"),
            subList: [{
                sub: i("xosoSub17"),
                num: "［4］",
                resultTip: i("xosoTxt31"),
                txtList: [{
                    bet: i("betting"),
                    betTip: i("xosoTxt29")
                }, {
                    bet: i("winningconditions"),
                    betTip: i("xosoTxt30")
                }]
            }, {
                sub: i("xosoTxt100"),
                num: "［4］",
                resultTip: i("xosoTxt33"),
                txtList: [{
                    bet: i("betting"),
                    betTip: i("xosoTxt101")
                }, {
                    bet: i("winningconditions"),
                    betTip: i("xosoTxt102")
                }]
            }]
        }, {
            title: i("xosoTab5"),
            subList: [{
                sub: i("xosoSub19"),
                num: "［456］",
                resultTip: i("xosoTxt41"),
                txtList: [{
                    bet: i("betting"),
                    betTip: i("xosoTxt38")
                }, {
                    bet: i("winningconditions"),
                    betTip: i("xosoTxt39")
                }]
            }, {
                sub: i("xosoSub20"),
                num: "［456］",
                resultTip: i("xosoTxt45"),
                txtList: [{
                    bet: i("betting"),
                    betTip: i("xosoTxt43")
                }, {
                    bet: i("winningconditions"),
                    betTip: i("xosoTxt44")
                }]
            }, {
                sub: i("xosoSub21"),
                num: "［456］",
                resultTip: i("xosoTxt49"),
                txtList: [{
                    bet: i("betting"),
                    betTip: i("xosoTxt43")
                }, {
                    bet: i("winningconditions"),
                    betTip: i("xosoTxt47")
                }]
            }, {
                sub: i("xosoSub22"),
                num: "［456］",
                resultTip: i("xosoTxt55"),
                txtList: [{
                    bet: i("betting"),
                    betTip: i("xosoTxt43")
                }, {
                    bet: i("winningconditions"),
                    betTip: i("xosoTxt54")
                }]
            }]
        }, {
            title: i("xosoTab6"),
            subList: [{
                sub: i("xosoSub25"),
                num: "［4567］",
                resultTip: i("xosoTxt53"),
                txtList: [{
                    bet: i("betting"),
                    betTip: i("xosoTxt51")
                }, {
                    bet: i("winningconditions"),
                    betTip: i("xosoTxt52")
                }]
            }]
        }, {
            title: i("xosoTab7"),
            subList: [{
                sub: i("xosoSub26"),
                num: "［45/55/66/77］",
                resultTip: i("xosoTxt57", ["27"]),
                txtList: [{
                    bet: i("betting"),
                    betTip: i("xosoTxt12", ["4"])
                }, {
                    bet: i("winningconditions"),
                    betTip: i("xosoTxt56", ["27"])
                }]
            }, {
                sub: i("xosoSub27"),
                num: "［45/55/66/77/88/99/11/22］",
                resultTip: i("xosoTxt58", ["27"]),
                txtList: [{
                    bet: i("betting"),
                    betTip: i("xosoTxt12", ["8"])
                }, {
                    bet: i("winningconditions"),
                    betTip: i("xosoTxt56", ["27"])
                }]
            }, {
                sub: i("xosoSub28"),
                num: "［45/55/66/77/88/99/11/22/33/44］",
                resultTip: i("xosoTxt59", ["27"]),
                txtList: [{
                    bet: i("betting"),
                    betTip: i("xosoTxt12", ["10"])
                }, {
                    bet: i("winningconditions"),
                    betTip: i("xosoTxt56", ["27"])
                }]
            }]
        }, {
            title: i("xosoTab8"),
            subList: [{
                sub: i("xosoTxt60"),
                num: "",
                resultTip: i("xosoTxt66"),
                txtList: [{
                    bet: i("xosoTxt60"),
                    betTip: i("xosoTxt61")
                }, {
                    bet: i("big"),
                    betTip: i("xosoTxt62")
                }, {
                    bet: i("small"),
                    betTip: i("xosoTxt63")
                }, {
                    bet: i("xosoTxt69"),
                    betTip: i("xosoTxt64")
                }, {
                    bet: i("xosoTxt70"),
                    betTip: i("xosoTxt65")
                }]
            }]
        }]);
        return (p, b) => {
            const l = H("van-tab")
              , r = H("van-tabs");
            return n(),
            a("div", NL, [L(r, {
                active: o.value,
                "onUpdate:active": b[0] || (b[0] = g => o.value = g),
                type: "card"
            }, {
                default: P( () => [(n(!0),
                a(R, null, B(c, (g, u) => (n(),
                J(l, {
                    title: g.title,
                    key: u
                }, {
                    default: P( () => [(n(!0),
                    a(R, null, B(g.subList, (m, _) => (n(),
                    a("div", {
                        class: "Play__C-Cotent",
                        key: _
                    }, [t("div", zL, [t("img", {
                        src: d(Ft)("home/AllLotteryGames/NewVietnam", "Star")
                    }, null, 8, IL), t("span", null, e(m.sub), 1)]), t("div", xL, [(n(!0),
                    a(R, null, B(m.txtList, (T, f) => (n(),
                    a("div", {
                        class: "info_item",
                        key: f
                    }, [t("img", {
                        src: d(Zt)("public", "Triangle")
                    }, null, 8, SL), t("span", RL, e(T.bet), 1), t("div", GL, e(T.betTip), 1)]))), 128)), t("div", BL, [t("div", ML, e(d(i)("forexample")), 1), m.num ? (n(),
                    a("div", AL, e(d(i)("betting")) + "：" + e(m.num), 1)) : C("v-if", !0), t("div", PL, e(d(i)("result")) + "：" + e(m.resultTip), 1)]), o.value === 7 ? (n(),
                    a("div", DL, [t("img", {
                        src: d(Zt)("public", "Triangle")
                    }, null, 8, OL), t("span", qL, e(d(i)("xosoTxt71")), 1), t("div", jL, e(d(i)("xosoTxt67")), 1)])) : C("v-if", !0), o.value === 7 ? (n(),
                    a("div", HL, [t("div", WL, e(d(i)("forexample")), 1), t("div", EL, e(d(i)("result")) + "： " + e(d(i)("xosoTxt68")), 1)])) : C("v-if", !0)])]))), 128))]),
                    _: 2
                }, 1032, ["title"]))), 128))]),
                _: 1
            }, 8, ["active"])])
        }
    }
});
const VL = V(FL, [["__scopeId", "data-v-b67ec5ce"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/Home/AllLotteryGames/NewVietnam/NorthPlay.vue"]])
  , Ci = s => (wt("data-v-33026085"),
s = s(),
Lt(),
s)
  , UL = {
    class: "NorthRule__C"
}
  , KL = {
    class: "NorthRule__C-title"
}
  , XL = {
    class: "NorthRule__C-tips"
}
  , QL = Ci( () => t("div", {
    class: "borderTopStyle"
}, [t("span"), t("span")], -1))
  , ZL = {
    class: "title"
}
  , YL = {
    class: "text"
}
  , JL = {
    class: "table"
}
  , tN = {
    class: "table-row header-time"
}
  , eN = {
    class: "table-time-1"
}
  , iN = Ci( () => t("div", {
    class: "table-time-1"
}, "18:15", -1))
  , nN = {
    class: "table-row header-week"
}
  , aN = {
    class: "table-week-1"
}
  , oN = {
    class: "table-week-1"
}
  , sN = {
    class: "table-cell-1"
}
  , lN = {
    class: "table-cell-1"
}
  , cN = Ci( () => t("div", {
    class: "borderTopStyle"
}, [t("span"), t("span")], -1))
  , rN = {
    class: "title"
}
  , uN = {
    class: "text"
}
  , dN = {
    key: 0,
    class: "text"
}
  , pN = {
    key: 1,
    class: "text"
}
  , gN = {
    class: "NorthRule__C-Rule"
}
  , mN = {
    class: "NorthRule__C-Struct"
}
  , bN = Ci( () => t("span", {
    class: "left"
}, null, -1))
  , _N = Ci( () => t("span", {
    class: "right"
}, null, -1))
  , vN = {
    class: "table-rule"
}
  , kN = {
    class: "table-header"
}
  , hN = {
    class: "table-header-cell"
}
  , fN = {
    class: "table-header-cell"
}
  , yN = {
    class: "table-header-cell"
}
  , $N = {
    class: "table-cell"
}
  , TN = {
    class: "table-cell"
}
  , CN = {
    class: "table-cell"
}
  , wN = {
    class: "table-rule"
}
  , LN = {
    class: "table-header"
}
  , NN = {
    class: "table-header-cell"
}
  , zN = {
    key: 0,
    class: "table-box-title"
}
  , IN = F({
    __name: "NorthRule",
    setup(s) {
        const {t: i} = bt()
          , o = qt([{
            title: "01",
            sub: i("resultsVielottery")
        }, {
            title: "02",
            sub: i("systemresult")
        }, {
            title: "03",
            sub: i("lotterytime")
        }])
          , c = qt([{
            title: "04",
            sub: i("oddsmiscalculated")
        }, {
            title: "05",
            sub: i("oddsbettingprincipal")
        }, {
            title: "06",
            sub: i("oddsfluctuate")
        }, {
            title: "07",
            sub: i("oncebetgenerated")
        }, {
            title: "08",
            sub: i("anyreasonCauses")
        }, {
            title: "09",
            sub: i("platformcancel"),
            sub1: i("drawdelayedtoolong"),
            sub2: i("resultsofthelotterybeenleaked")
        }])
          , p = qt([{
            week: i("Monday"),
            addressList: i("Hanoi")
        }, {
            week: i("Tuesday"),
            addressList: i("quangNinh")
        }, {
            week: i("Wednesday"),
            addressList: i("bacninh")
        }, {
            week: i("Thursday"),
            addressList: i("Hanoi")
        }, {
            week: i("Friday"),
            addressList: i("haiphong")
        }, {
            week: i("Saturday"),
            addressList: i("nanning")
        }, {
            week: i("Sunday"),
            addressList: i("taiping")
        }])
          , b = qt([{
            title: i("GrandPrize"),
            quantity: 1,
            number: i("fivedigits"),
            drawsNumber: ["29818"]
        }, {
            title: i("FirstPrize"),
            quantity: 1,
            number: i("fivedigits"),
            drawsNumber: ["69388"]
        }, {
            title: i("SecondPrize"),
            quantity: 2,
            number: i("fivedigits"),
            drawsNumber: ["66992", "95797"]
        }, {
            title: i("ThirdPrize"),
            quantity: 6,
            number: i("fivedigits"),
            drawsNumber: ["99095", "32620", "51685", "12345", "69548", "69874"]
        }, {
            title: i("FourPrize"),
            quantity: 4,
            number: i("fourdigits"),
            drawsNumber: ["6545", "5257", "7896", "3682"]
        }, {
            title: i("FivePrize"),
            quantity: 6,
            number: i("fourdigits"),
            drawsNumber: ["4567", "8533", "7632", "7632", "6673", "7855"]
        }, {
            title: i("SixPrize"),
            quantity: 3,
            number: i("fourdigits"),
            drawsNumber: ["567", "642", "934"]
        }, {
            title: i("SevenPrize"),
            quantity: 4,
            number: i("seconddigits"),
            drawsNumber: ["48", "64", "32", "51"]
        }, {
            title: i("intotal"),
            quantity: i("lotteryawards"),
            number: ""
        }]);
        return (l, r) => (n(),
        a("div", UL, [t("div", KL, e(d(i)("northVieLotteryGameRules")), 1), t("div", XL, e(d(i)("precautions")), 1), (n(!0),
        a(R, null, B(o, (g, u) => (n(),
        a("div", {
            class: "NorthRule__C-Content",
            key: u
        }, [QL, t("div", ZL, e(g.title), 1), t("div", YL, e(g.sub), 1)]))), 128)), t("div", JL, [t("div", tN, [t("div", eN, e(d(i)("winTrxTime")), 1), iN]), t("div", nN, [t("div", aN, e(d(i)("weeks")), 1), t("div", oN, e(d(i)("northLotteryCities")), 1)]), (n(!0),
        a(R, null, B(p, (g, u) => (n(),
        a("div", {
            class: "table-row",
            key: u
        }, [t("div", sN, e(g.week), 1), t("div", lN, e(g.addressList), 1)]))), 128))]), (n(!0),
        a(R, null, B(c, (g, u) => (n(),
        a("div", {
            class: "NorthRule__C-Content",
            key: u
        }, [cN, t("div", rN, e(g.title), 1), t("div", uN, e(g.sub), 1), g.sub1 ? (n(),
        a("div", dN, e(g.sub1), 1)) : C("v-if", !0), g.sub2 ? (n(),
        a("div", pN, e(g.sub2), 1)) : C("v-if", !0)]))), 128)), t("div", gN, e(d(i)("northernLotteryGameRules")), 1), t("div", mN, [bN, q(e(d(i)("colorstructure")), 1), _N]), t("div", vN, [t("div", kN, [t("div", hN, e(d(i)("Lottery")), 1), t("div", fN, e(d(i)("numberofPrizes")), 1), t("div", yN, e(d(i)("Number")), 1)]), (n(!0),
        a(R, null, B(b, (g, u) => (n(),
        a("div", {
            class: "table-row",
            key: u
        }, [t("div", $N, e(g.title), 1), t("div", TN, e(g.quantity), 1), t("div", CN, e(g.number), 1)]))), 128))]), t("div", wN, [t("div", LN, [t("div", NN, e(d(i)("sorthlotteryresult")), 1)]), (n(!0),
        a(R, null, B(b, (g, u) => (n(),
        a("div", {
            class: G(u == 8 ? "table-box none" : "table-box"),
            key: u
        }, [u != 8 ? (n(),
        a("div", zN, e(g.title), 1)) : C("v-if", !0), (n(!0),
        a(R, null, B(g.drawsNumber, (m, _) => (n(),
        a("div", {
            class: "table-box-number",
            key: _
        }, e(m), 1))), 128))], 2))), 128))])]))
    }
});
const xN = V(IN, [["__scopeId", "data-v-33026085"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/Home/AllLotteryGames/NewVietnam/NorthRule.vue"]])
  , SN = {
    class: "Play__C"
}
  , RN = {
    class: "title"
}
  , GN = ["src"]
  , BN = {
    class: "info"
}
  , MN = ["src"]
  , AN = {
    class: "sub"
}
  , PN = {
    class: "text"
}
  , DN = {
    class: "info_text"
}
  , ON = {
    class: "forexample"
}
  , qN = {
    key: 0,
    class: "betting"
}
  , jN = {
    class: "result"
}
  , HN = {
    key: 0,
    class: "info_item"
}
  , WN = ["src"]
  , EN = {
    class: "sub"
}
  , FN = {
    class: "text"
}
  , VN = {
    key: 1,
    class: "info_text"
}
  , UN = {
    class: "forexample"
}
  , KN = {
    class: "result"
}
  , XN = F({
    __name: "SorthPlay",
    setup(s) {
        const {t: i} = bt()
          , o = v(0)
          , c = qt([{
            title: i("xosoTab1"),
            subList: [{
                sub: i("xosoSub1"),
                num: "［45］",
                resultTip: i("xosoTxt3", ["18"]),
                txtList: [{
                    bet: i("betting"),
                    betTip: i("xosoTxt1")
                }, {
                    bet: i("winningconditions"),
                    betTip: i("xosoTxt2", ["18", "2"])
                }]
            }, {
                sub: i("xosoSub3"),
                num: "［45］",
                resultTip: i("xosoTxt6", ["18"]),
                txtList: [{
                    bet: i("betting"),
                    betTip: i("xosoTxt1")
                }, {
                    bet: i("winningconditions"),
                    betTip: i("xosoTxt2", ["18", "2"])
                }]
            }, {
                sub: i("xosoSub4"),
                num: "［456］",
                resultTip: i("xosoTxt9", ["17"]),
                txtList: [{
                    bet: i("betting"),
                    betTip: i("xosoTxt8")
                }, {
                    bet: i("winningconditions"),
                    betTip: i("xosoTxt2", ["17", "3"])
                }]
            }, {
                sub: i("xosoSub5"),
                num: "［4567］",
                resultTip: i("xosoTxt11", ["16"]),
                txtList: [{
                    bet: i("betting"),
                    betTip: i("xosoTxt10")
                }, {
                    bet: i("winningconditions"),
                    betTip: i("xosoTxt2", ["16", "4"])
                }]
            }]
        }, {
            title: i("xosoTab2"),
            subList: [{
                sub: i("xosoSub6"),
                num: "［45/55］",
                resultTip: i("xosoTxt14", ["18"]),
                txtList: [{
                    bet: i("betting"),
                    betTip: i("xosoTxt12", ["2"])
                }, {
                    bet: i("winningconditions"),
                    betTip: i("xosoTxt13", ["18", "2", "2"])
                }]
            }, {
                sub: i("xosoSub7"),
                num: "［45/55/65］",
                resultTip: i("xosoTxt15", ["18"]),
                txtList: [{
                    bet: i("betting"),
                    betTip: i("xosoTxt12", ["3"])
                }, {
                    bet: i("winningconditions"),
                    betTip: i("xosoTxt13", ["18", "3", "2"])
                }]
            }, {
                sub: i("xosoSub8"),
                num: "［45/55/65/75］",
                resultTip: i("xosoTxt16", ["18"]),
                txtList: [{
                    bet: i("betting"),
                    betTip: i("xosoTxt12", ["4"])
                }, {
                    bet: i("winningconditions"),
                    betTip: i("xosoTxt13", ["18", "4", "2"])
                }]
            }]
        }, {
            title: i("xosoTab3"),
            subList: [{
                sub: i("xosoSub14"),
                num: "［45］",
                resultTip: i("xosoTxt20"),
                txtList: [{
                    bet: i("betting"),
                    betTip: i("xosoTxt1")
                }, {
                    bet: i("winningconditions"),
                    betTip: i("xosoTxt18")
                }]
            }, {
                sub: i("xosoSub15"),
                num: "［45］",
                resultTip: i("xosoTxt24"),
                txtList: [{
                    bet: i("betting"),
                    betTip: i("xosoTxt1")
                }, {
                    bet: i("winningconditions"),
                    betTip: i("xosoTxt22")
                }]
            }, {
                sub: i("xosoSub16"),
                num: "［45］",
                resultTip: i("xosoTxt28"),
                txtList: [{
                    bet: i("betting"),
                    betTip: i("xosoTxt1")
                }, {
                    bet: i("winningconditions"),
                    betTip: i("xosoTxt26")
                }]
            }]
        }, {
            title: i("xosoTab4"),
            subList: [{
                sub: i("xosoSub17"),
                num: "［4］",
                resultTip: i("xosoTxt31"),
                txtList: [{
                    bet: i("betting"),
                    betTip: i("xosoTxt29")
                }, {
                    bet: i("winningconditions"),
                    betTip: i("xosoTxt30")
                }]
            }, {
                sub: i("xosoTxt100"),
                num: "［4］",
                resultTip: i("xosoTxt33"),
                txtList: [{
                    bet: i("betting"),
                    betTip: i("xosoTxt101")
                }, {
                    bet: i("winningconditions"),
                    betTip: i("xosoTxt102")
                }]
            }]
        }, {
            title: i("xosoTab5"),
            subList: [{
                sub: i("xosoSub23"),
                num: "［456］",
                resultTip: i("xosoTxt42"),
                txtList: [{
                    bet: i("betting"),
                    betTip: i("xosoTxt38")
                }, {
                    bet: i("winningconditions"),
                    betTip: i("xosoTxt40")
                }]
            }, {
                sub: i("xosoSub20"),
                num: "［456］",
                resultTip: i("xosoTxt45"),
                txtList: [{
                    bet: i("betting"),
                    betTip: i("xosoTxt43")
                }, {
                    bet: i("winningconditions"),
                    betTip: i("xosoTxt44")
                }]
            }, {
                sub: i("xosoSub24"),
                num: "［456］",
                resultTip: i("xosoTxt50"),
                txtList: [{
                    bet: i("betting"),
                    betTip: i("xosoTxt43")
                }, {
                    bet: i("winningconditions"),
                    betTip: i("xosoTxt48")
                }]
            }]
        }, {
            title: i("xosoTab6"),
            subList: [{
                sub: i("xosoSub25"),
                num: "［4567］",
                resultTip: i("xosoTxt53"),
                txtList: [{
                    bet: i("betting"),
                    betTip: i("xosoTxt51")
                }, {
                    bet: i("winningconditions"),
                    betTip: i("xosoTxt52")
                }]
            }]
        }, {
            title: i("xosoTab7"),
            subList: [{
                sub: i("xosoSub26"),
                num: "［45/55/66/77］",
                resultTip: i("xosoTxt57", ["18"]),
                txtList: [{
                    bet: i("betting"),
                    betTip: i("xosoTxt12", ["4"])
                }, {
                    bet: i("winningconditions"),
                    betTip: i("xosoTxt56", ["18"])
                }]
            }, {
                sub: i("xosoSub27"),
                num: "［45/55/66/77/88/99/11/22］",
                resultTip: i("xosoTxt58", ["18"]),
                txtList: [{
                    bet: i("betting"),
                    betTip: i("xosoTxt12", ["8"])
                }, {
                    bet: i("winningconditions"),
                    betTip: i("xosoTxt56", ["18"])
                }]
            }, {
                sub: i("xosoSub28"),
                num: "［45/55/66/77/88/99/11/22/33/44］",
                resultTip: i("xosoTxt59", ["18"]),
                txtList: [{
                    bet: i("betting"),
                    betTip: i("xosoTxt12", ["10"])
                }, {
                    bet: i("winningconditions"),
                    betTip: i("xosoTxt56", ["18"])
                }]
            }]
        }, {
            title: i("xosoTab8"),
            subList: [{
                sub: i("xosoTxt60"),
                num: "",
                resultTip: i("xosoTxt66"),
                txtList: [{
                    bet: i("xosoTxt60"),
                    betTip: i("xosoTxt61")
                }, {
                    bet: i("big"),
                    betTip: i("xosoTxt62")
                }, {
                    bet: i("small"),
                    betTip: i("xosoTxt63")
                }, {
                    bet: i("xosoTxt69"),
                    betTip: i("xosoTxt64")
                }, {
                    bet: i("xosoTxt70"),
                    betTip: i("xosoTxt65")
                }]
            }]
        }]);
        return (p, b) => {
            const l = H("van-tab")
              , r = H("van-tabs");
            return n(),
            a("div", SN, [L(r, {
                active: o.value,
                "onUpdate:active": b[0] || (b[0] = g => o.value = g),
                type: "card"
            }, {
                default: P( () => [(n(!0),
                a(R, null, B(c, (g, u) => (n(),
                J(l, {
                    title: g.title,
                    key: u
                }, {
                    default: P( () => [(n(!0),
                    a(R, null, B(g.subList, (m, _) => (n(),
                    a("div", {
                        class: "Play__C-Cotent",
                        key: _
                    }, [t("div", RN, [t("img", {
                        src: d(Ft)("home/AllLotteryGames/NewVietnam", "Star")
                    }, null, 8, GN), t("span", null, e(m.sub), 1)]), t("div", BN, [(n(!0),
                    a(R, null, B(m.txtList, (T, f) => (n(),
                    a("div", {
                        class: "info_item",
                        key: f
                    }, [t("img", {
                        src: d(Zt)("public", "Triangle")
                    }, null, 8, MN), t("span", AN, e(T.bet), 1), t("div", PN, e(T.betTip), 1)]))), 128)), t("div", DN, [t("div", ON, e(d(i)("forexample")), 1), m.num ? (n(),
                    a("div", qN, e(d(i)("betting")) + "：" + e(m.num), 1)) : C("v-if", !0), t("div", jN, e(d(i)("result")) + "：" + e(m.resultTip), 1)]), o.value === 7 ? (n(),
                    a("div", HN, [t("img", {
                        src: d(Zt)("public", "Triangle")
                    }, null, 8, WN), t("span", EN, e(d(i)("xosoTxt71")), 1), t("div", FN, e(d(i)("xosoTxt67")), 1)])) : C("v-if", !0), o.value === 7 ? (n(),
                    a("div", VN, [t("div", UN, e(d(i)("forexample")), 1), t("div", KN, e(d(i)("result")) + "： " + e(d(i)("xosoTxt68")), 1)])) : C("v-if", !0)])]))), 128))]),
                    _: 2
                }, 1032, ["title"]))), 128))]),
                _: 1
            }, 8, ["active"])])
        }
    }
});
const QN = V(XN, [["__scopeId", "data-v-19e150a9"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/Home/AllLotteryGames/NewVietnam/SorthPlay.vue"]])
  , vi = s => (wt("data-v-7bb580e6"),
s = s(),
Lt(),
s)
  , ZN = {
    class: "NorthRule__C"
}
  , YN = {
    class: "NorthRule__C-title"
}
  , JN = {
    class: "NorthRule__C-tips"
}
  , tz = vi( () => t("div", {
    class: "borderTopStyle"
}, [t("span"), t("span")], -1))
  , ez = {
    class: "title"
}
  , iz = {
    class: "text"
}
  , nz = {
    class: "table"
}
  , az = {
    class: "table-row header-time"
}
  , oz = {
    class: "table-time-1"
}
  , sz = vi( () => t("div", {
    class: "table-time-1"
}, "16:20(GMT+7)", -1))
  , lz = vi( () => t("div", {
    class: "table-time-1"
}, "17:15(GMT+7)", -1))
  , cz = {
    class: "table-row header-week"
}
  , rz = {
    class: "table-week-1"
}
  , uz = {
    class: "table-week-1"
}
  , dz = {
    class: "table-week-1"
}
  , pz = {
    class: "table-cell-1"
}
  , gz = {
    class: "table-cell-2"
}
  , mz = vi( () => t("div", {
    class: "borderTopStyle"
}, [t("span"), t("span")], -1))
  , bz = {
    class: "title"
}
  , _z = {
    class: "text"
}
  , vz = {
    key: 0,
    class: "text"
}
  , kz = {
    key: 1,
    class: "text"
}
  , hz = {
    class: "NorthRule__C-Rule"
}
  , fz = {
    class: "NorthRule__C-Struct"
}
  , yz = vi( () => t("span", {
    class: "left"
}, null, -1))
  , $z = vi( () => t("span", {
    class: "right"
}, null, -1))
  , Tz = {
    class: "table-rule"
}
  , Cz = {
    class: "table-header"
}
  , wz = {
    class: "table-header-cell"
}
  , Lz = {
    class: "table-header-cell"
}
  , Nz = {
    class: "table-header-cell"
}
  , zz = {
    class: "table-cell"
}
  , Iz = {
    class: "table-cell"
}
  , xz = {
    class: "table-cell"
}
  , Sz = {
    class: "table-rule"
}
  , Rz = {
    class: "table-header"
}
  , Gz = {
    class: "table-header-cell"
}
  , Bz = {
    key: 0,
    class: "table-box-title"
}
  , Mz = F({
    __name: "SorthRule",
    setup(s) {
        const {t: i} = bt()
          , o = qt([{
            title: "01",
            sub: i("resultsVielottery")
        }, {
            title: "02",
            sub: i("systemresult")
        }, {
            title: "03",
            sub: i("lotterytime1")
        }])
          , c = qt([{
            title: "04",
            sub: i("oddsmiscalculated")
        }, {
            title: "05",
            sub: i("oddsbettingprincipal")
        }, {
            title: "06",
            sub: i("oddsfluctuate")
        }, {
            title: "07",
            sub: i("oncebetgenerated")
        }, {
            title: "08",
            sub: i("anyreasonCauses")
        }, {
            title: "09",
            sub: i("platformcancel"),
            sub1: i("drawdelayedtoolong"),
            sub2: i("resultsofthelotterybeenleaked")
        }])
          , p = qt([{
            week: i("Monday"),
            addressList: [i("hochiminhcity"), i("sametower"), i("camua"), i("fuan"), i("hue")]
        }, {
            week: i("Tuesday"),
            addressList: [i("BenTre"), i("VungTau"), i("BacLieu"), i("Guangnan"), i("Dole")]
        }, {
            week: i("Wednesday"),
            addressList: [i("DongNai"), i("CanTho"), i("Shuozhuang"), i("danang"), i("Qinghe")]
        }, {
            week: i("Thursday"),
            addressList: [i("Xining"), i("Anjiang"), i("smooth"), i("putdown"), i("QuangBinh"), i("Koji")]
        }, {
            week: i("Friday"),
            addressList: [i("VinhLong"), i("BinhDuong"), i("ChaRong"), i("Carai"), i("NinhThun")]
        }, {
            week: i("Saturday"),
            addressList: [i("hochiminhcity"), i("LongAn"), i("Pingfu"), i("Houjiang"), i("danang"), i("Generalized"), i("Denon")]
        }, {
            week: i("Sunday"),
            addressList: [i("Qianjiang"), i("jianjiang"), i("DaLat"), i("Qinghe"), i("KonTum")]
        }])
          , b = qt([{
            title: i("GrandPrize"),
            quantity: 1,
            number: i("onedigits"),
            drawsNumber: ["575333"]
        }, {
            title: i("FirstPrize"),
            quantity: 1,
            number: i("onedigits"),
            drawsNumber: ["34521"]
        }, {
            title: i("SecondPrize"),
            quantity: 1,
            number: i("onedigits"),
            drawsNumber: ["34675"]
        }, {
            title: i("ThirdPrize"),
            quantity: 2,
            number: i("seconddigits"),
            drawsNumber: ["34575", "45732"]
        }, {
            title: i("FourPrize"),
            quantity: 7,
            number: i("sevendigits"),
            drawsNumber: ["43211", "23545", "78023", "46954", "32463", "23478", "34522"]
        }, {
            title: i("FivePrize"),
            quantity: 1,
            number: i("onedigits"),
            drawsNumber: ["6425"]
        }, {
            title: i("SixPrize"),
            quantity: 3,
            number: i("threedigits"),
            drawsNumber: ["66992", "95797", "4356"]
        }, {
            title: i("SevenPrize"),
            quantity: 1,
            number: i("onedigits"),
            drawsNumber: ["69388"]
        }, {
            title: i("EightPrize"),
            quantity: 1,
            number: i("onedigits"),
            drawsNumber: ["12"]
        }, {
            title: i("intotal"),
            quantity: i("eightlotteryawards"),
            number: ""
        }])
          , l = r => r.slice().reverse();
        return (r, g) => (n(),
        a("div", ZN, [t("div", YN, e(d(i)("sorthVieLotteryGameRules")), 1), t("div", JN, e(d(i)("precautions")), 1), (n(!0),
        a(R, null, B(o, (u, m) => (n(),
        a("div", {
            class: "NorthRule__C-Content",
            key: m
        }, [tz, t("div", ez, e(u.title), 1), t("div", iz, e(u.sub), 1)]))), 128)), t("div", nz, [t("div", az, [t("div", oz, e(d(i)("winTrxTime")), 1), sz, lz]), t("div", cz, [t("div", rz, e(d(i)("weeks")), 1), t("div", uz, e(d(i)("sorthLotteryCities")), 1), t("div", dz, e(d(i)("middleLotteryCities")), 1)]), (n(!0),
        a(R, null, B(p, (u, m) => (n(),
        a("div", {
            class: "table-row",
            key: m
        }, [t("div", pz, e(u.week), 1), t("div", gz, [(n(!0),
        a(R, null, B(u.addressList, (_, T) => (n(),
        a("div", {
            class: "table-column-1",
            key: T
        }, e(_), 1))), 128))])]))), 128))]), (n(!0),
        a(R, null, B(c, (u, m) => (n(),
        a("div", {
            class: "NorthRule__C-Content",
            key: m
        }, [mz, t("div", bz, e(u.title), 1), t("div", _z, e(u.sub), 1), u.sub1 ? (n(),
        a("div", vz, e(u.sub1), 1)) : C("v-if", !0), u.sub2 ? (n(),
        a("div", kz, e(u.sub2), 1)) : C("v-if", !0)]))), 128)), t("div", hz, e(d(i)("sorthernLotteryGameRules")), 1), t("div", fz, [yz, q(e(d(i)("colorstructure")), 1), $z]), t("div", Tz, [t("div", Cz, [t("div", wz, e(d(i)("Lottery")), 1), t("div", Lz, e(d(i)("numberofPrizes")), 1), t("div", Nz, e(d(i)("Number")), 1)]), (n(!0),
        a(R, null, B(b, (u, m) => (n(),
        a("div", {
            class: "table-row",
            key: m
        }, [t("div", zz, e(u.title), 1), t("div", Iz, e(u.quantity), 1), t("div", xz, e(u.number), 1)]))), 128))]), t("div", Sz, [t("div", Rz, [t("div", Gz, e(d(i)("sorthlotteryresult")), 1)]), (n(!0),
        a(R, null, B(l(b), (u, m) => (n(),
        a("div", {
            class: G(m == 0 ? "table-box none" : "table-box"),
            key: m
        }, [m != 0 ? (n(),
        a("div", Bz, e(u.title), 1)) : C("v-if", !0), (n(!0),
        a(R, null, B(u.drawsNumber, (_, T) => (n(),
        a("div", {
            class: "table-box-number",
            key: T
        }, e(_), 1))), 128))], 2))), 128))])]))
    }
});
const Az = V(Mz, [["__scopeId", "data-v-7bb580e6"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/Home/AllLotteryGames/NewVietnam/SorthRule.vue"]])
  , Pz = {
    class: "vietnamPlay__C"
}
  , Dz = {
    key: 0,
    class: "play"
}
  , Oz = {
    key: 1,
    class: "play"
}
  , qz = {
    key: 0,
    class: "northrule"
}
  , jz = {
    key: 1,
    class: "sorthrule"
}
  , Hz = F({
    __name: "index",
    setup(s) {
        var l, r;
        const i = st()
          , o = v(0)
          , c = i.currentRoute.value.query.id
          , p = ((r = (l = i.currentRoute.value.query) == null ? void 0 : l.gVSs) == null ? void 0 : r.toString()) || ""
          , b = () => {
            i.go(-1)
        }
        ;
        return (g, u) => {
            const m = H("NavBar")
              , _ = H("van-tab")
              , T = H("van-tabs");
            return n(),
            a("div", Pz, [L(m, {
                "left-arrow": "",
                title: g.$t("lotteryManual"),
                onClickLeft: b,
                "background-color": "linear-gradient(90deg, #F95959 0%, #FF9A8E 100%)"
            }, null, 8, ["title"]), L(T, {
                active: o.value,
                "onUpdate:active": u[0] || (u[0] = f => o.value = f),
                type: "card",
                class: G({
                    dis: d(p) == "2"
                })
            }, {
                default: P( () => [L(_, {
                    title: g.$t("gamePlay")
                }, {
                    default: P( () => [d(c) == "1" ? (n(),
                    a("div", Dz, [L(VL)])) : (n(),
                    a("div", Oz, [L(QN)]))]),
                    _: 1
                }, 8, ["title"]), d(p) != "2" ? (n(),
                J(_, {
                    key: 0,
                    title: g.$t("rule")
                }, {
                    default: P( () => [d(c) == "1" ? (n(),
                    a("div", qz, [L(xN)])) : (n(),
                    a("div", jz, [L(Az)]))]),
                    _: 1
                }, 8, ["title"])) : C("v-if", !0)]),
                _: 1
            }, 8, ["active", "class"])])
        }
    }
});
const Wz = V(Hz, [["__scopeId", "data-v-f14c68e9"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/views/home/AllLotteryGames/Play/index.vue"]])
  , HB = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: Wz
}, Symbol.toStringTag, {
    value: "Module"
}))
  , Ja = s => (wt("data-v-3e4c6499"),
s = s(),
Lt(),
s)
  , Ez = {
    class: "TimeLeft__C"
}
  , Fz = Ja( () => t("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: "36",
    height: "36",
    viewBox: "0 0 36 36",
    fill: "none"
}, [t("path", {
    d: "M23.67 3H12.33C6.66 3 5.25 4.515 5.25 10.56V27.45C5.25 31.44 7.44 32.385 10.095 29.535L10.11 29.52C11.34 28.215 13.215 28.32 14.28 29.745L15.795 31.77C17.01 33.375 18.975 33.375 20.19 31.77L21.705 29.745C22.785 28.305 24.66 28.2 25.89 29.52C28.56 32.37 30.735 31.425 30.735 27.435V10.56C30.75 4.515 29.34 3 23.67 3ZM11.67 18C10.845 18 10.17 17.325 10.17 16.5C10.17 15.675 10.845 15 11.67 15C12.495 15 13.17 15.675 13.17 16.5C13.17 17.325 12.495 18 11.67 18ZM11.67 12C10.845 12 10.17 11.325 10.17 10.5C10.17 9.675 10.845 9 11.67 9C12.495 9 13.17 9.675 13.17 10.5C13.17 11.325 12.495 12 11.67 12ZM24.345 17.625H16.095C15.48 17.625 14.97 17.115 14.97 16.5C14.97 15.885 15.48 15.375 16.095 15.375H24.345C24.96 15.375 25.47 15.885 25.47 16.5C25.47 17.115 24.96 17.625 24.345 17.625ZM24.345 11.625H16.095C15.48 11.625 14.97 11.115 14.97 10.5C14.97 9.885 15.48 9.375 16.095 9.375H24.345C24.96 9.375 25.47 9.885 25.47 10.5C25.47 11.115 24.96 11.625 24.345 11.625Z",
    fill: "currentColor"
})], -1))
  , Vz = {
    class: "TimeLeft__C-name"
}
  , Uz = {
    class: "TimeLeft__C-num"
}
  , Kz = {
    class: "TimeLeft__C-id"
}
  , Xz = {
    class: "TimeLeft__C-text"
}
  , Qz = {
    class: "TimeLeft__C-time"
}
  , Zz = Ja( () => t("div", null, ":", -1))
  , Yz = F({
    __name: "TimeLeft",
    props: {
        currentInfo: {
            type: Object,
            default: () => ({
                gameNo: "loading",
                currentTime: "",
                beginTime: "",
                passTime: 180,
                time1: 0,
                time2: 0,
                time3: 0,
                time4: 0
            })
        },
        winNum: {
            type: Array,
            default: [0, 0, 0, 0, 0]
        },
        gameName: {
            type: String,
            default: ""
        },
        currentGame: {
            type: Object,
            default: () => ({})
        }
    },
    setup(s) {
        const i = s
          , o = v(!1)
          , c = $e()
          , p = () => {
            o.value = !0,
            c.getWinGoRule(i.currentGame.typeID)
        }
        ;
        return (b, l) => (n(),
        a(R, null, [t("div", Ez, [t("div", {
            class: "TimeLeft__C-rule",
            onClick: p
        }, [Fz, q(e(b.$t("winTrxIndicate")), 1)]), t("div", Vz, e(i.gameName.replace("<br />", " ")), 1), t("div", Uz, [(n(!0),
        a(R, null, B(s.winNum, (r, g) => (n(),
        a("div", {
            key: g,
            class: G(["n" + r])
        }, null, 2))), 128))]), t("div", Kz, e(i.currentInfo.gameNo), 1), t("div", Xz, e(b.$t("timeLeftToBuy")), 1), t("div", Qz, [t("div", null, e(s.currentInfo.time1), 1), t("div", null, e(s.currentInfo.time2), 1), Zz, t("div", null, e(s.currentInfo.time3), 1), t("div", null, e(s.currentInfo.time4), 1)])]), C(" 规则弹层 begin"), L(qi, {
            howPlayShow: o.value,
            gamePresentation: s.currentGame.gamePresentation,
            onClose: l[0] || (l[0] = r => o.value = !1)
        }, null, 8, ["howPlayShow", "gamePresentation"])], 64))
    }
});
const Jz = V(Yz, [["__scopeId", "data-v-3e4c6499"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/Home/AllLotteryGames/WinGo/TimeLeft.vue"]])
  , tI = s => (wt("data-v-7f36fe93"),
s = s(),
Lt(),
s)
  , eI = {
    class: "Betting__Popup-head"
}
  , iI = {
    class: "Betting__Popup-head-title"
}
  , nI = {
    class: "Betting__Popup-head-selectName"
}
  , aI = {
    class: "Betting__Popup-body"
}
  , oI = {
    class: "Betting__Popup-body-line"
}
  , sI = {
    class: "Betting__Popup-body-line-list"
}
  , lI = ["onClick"]
  , cI = {
    class: "Betting__Popup-body-line"
}
  , rI = {
    class: "Betting__Popup-body-line-btnL"
}
  , uI = {
    class: "Betting__Popup-body-line"
}
  , dI = tI( () => t("div", null, null, -1))
  , pI = {
    class: "Betting__Popup-body-line-list"
}
  , gI = ["onClick"]
  , mI = {
    class: "Betting__Popup-body-line"
}
  , bI = {
    class: "Betting__Popup-foot"
}
  , _I = {
    class: "Betting__Popup-foot-s bgcolor"
}
  , vI = {
    class: "Betting__Popup-PreSale"
}
  , kI = {
    class: "Betting__Popup-PreSale-head"
}
  , hI = {
    class: "Betting__Popup-PreSale-body"
}
  , fI = {
    class: "Betting__Popup-PreSale-foot"
}
  , yI = F({
    __name: "BettingPopup",
    props: {
        currentGame: {
            type: Object,
            default: () => ({})
        },
        selectInfo: {
            type: Object,
            default: () => ({})
        },
        bettingPopupShow: {
            type: Boolean,
            default: v(!1)
        },
        betTypeList: {
            type: Array,
            default: []
        },
        multipleList: {
            type: Array,
            default: () => [1, 5, 10, 20, 50, 100]
        }
    },
    emits: ["update:bettingPopupShow", "update:selectInfo", "clearBetting", "submitBetting"],
    setup(s, {emit: i}) {
        const o = s
          , {t: c} = bt()
          , p = v(!1)
          , b = v(!0)
          , l = Q({
            get() {
                return o.bettingPopupShow || !1
            },
            set(y) {
                i("update:bettingPopupShow", y)
            }
        })
          , r = Q( () => {
            switch (o.selectInfo.selecttype) {
            case 13:
                return c("big");
            case 14:
                return c("small");
            case 10:
                return c("redColor");
            case 11:
                return c("greenColor");
            case 12:
                return c("purpleColor");
            default:
                return o.selectInfo.selecttype
            }
        }
        )
          , g = Q( () => o.currentGame.typeName)
          , u = y => {
            switch (y) {
            case 1:
                o.selectInfo.count > 1 && (o.selectInfo.count--,
                k());
                break;
            case 2:
                o.selectInfo.count++,
                k();
                break
            }
        }
          , m = y => {
            y > 0 && (o.selectInfo.count = parseInt(y),
            k())
        }
          , _ = y => {
            o.selectInfo.count = y,
            k()
        }
          , T = y => {
            o.selectInfo.coin = y,
            k()
        }
          , f = () => {
            p.value = !1,
            b.value = !0
        }
          , N = () => {
            if (o.selectInfo.count == 0)
                return Pt(c("bteNoCount"));
            b.value ? i("submitBetting") : fe(c("agreePresaleRules"))
        }
          , k = () => {
            o.selectInfo.allCoin = o.selectInfo.coin * o.selectInfo.count
        }
        ;
        return (y, $) => {
            const h = H("van-field")
              , I = H("van-popup")
              , w = Ot("throttle-click");
            return n(),
            a(R, null, [C(" 投注内容 begin "), L(I, {
                show: l.value,
                "onUpdate:show": $[6] || ($[6] = x => l.value = x),
                position: "bottom",
                round: !0,
                "close-on-click-overlay": !1
            }, {
                default: P( () => [t("div", {
                    class: G([`Betting__Popup-${s.selectInfo.selecttype}`])
                }, [t("div", eI, [t("div", iI, e(g.value.replace("<br />", " ")), 1), t("div", nI, [t("span", null, e(d(c)("choose")), 1), t("span", null, e(r.value), 1)])]), t("div", aI, [t("div", oI, [q(e(d(c)("amount")) + " ", 1), t("div", sI, [(n(!0),
                a(R, null, B(s.betTypeList, (x, z) => (n(),
                a("div", {
                    key: z,
                    class: G(["Betting__Popup-body-line-item", {
                        bgcolor: s.selectInfo.coin == x
                    }]),
                    onClick: S => T(x)
                }, e(x), 11, lI))), 128))])]), t("div", cI, [q(e(d(c)("numbers")) + " ", 1), t("div", rI, [t("div", {
                    class: G(["Betting__Popup-btn", {
                        bgcolor: s.selectInfo.count > 0
                    }]),
                    onClick: $[0] || ($[0] = x => u(1))
                }, "-", 2), L(h, {
                    class: "Betting__Popup-input",
                    modelValue: s.selectInfo.count,
                    "onUpdate:modelValue": $[1] || ($[1] = x => s.selectInfo.count = x),
                    modelModifiers: {
                        number: !0
                    },
                    type: "digit",
                    maxlength: 4,
                    onInput: m
                }, null, 8, ["modelValue"]), t("div", {
                    class: "Betting__Popup-btn bgcolor",
                    onClick: $[2] || ($[2] = x => u(2))
                }, "+")])]), t("div", uI, [dI, t("div", pI, [(n(!0),
                a(R, null, B(s.multipleList, (x, z) => (n(),
                a("div", {
                    key: z,
                    class: G(["Betting__Popup-body-line-item", {
                        bgcolor: s.selectInfo.count == x
                    }]),
                    onClick: S => _(x)
                }, " X" + e(x), 11, gI))), 128))])]), t("div", mI, [t("span", {
                    class: G(["Betting__Popup-agree", {
                        active: b.value
                    }]),
                    onClick: $[3] || ($[3] = x => b.value = !b.value)
                }, e(d(c)("agree")), 3), t("span", {
                    onClick: $[4] || ($[4] = x => p.value = !0),
                    class: "Betting__Popup-preSaleShow"
                }, e(d(c)("presaleRules")), 1)])]), t("div", bI, [t("div", {
                    class: "Betting__Popup-foot-c",
                    onClick: $[5] || ($[5] = x => i("clearBetting"))
                }, e(d(c)("cancel")), 1), dt((n(),
                a("div", _I, [q(e(d(c)("totalAmount")) + " " + e(d(zt)(s.selectInfo.count * s.selectInfo.coin || 0)), 1)])), [[w, {
                    handler: N,
                    wait: 2e3
                }]])])], 2)]),
                _: 1
            }, 8, ["show"]), C(" 规则弹层 begin"), L(I, {
                show: p.value,
                "onUpdate:show": $[7] || ($[7] = x => p.value = x),
                "close-on-click-overlay": !1,
                round: ""
            }, {
                default: P( () => [t("div", vI, [t("div", kI, e(d(c)("presaleRules")), 1), t("div", hI, e(y.$t("betPopTXT")), 1), t("div", fI, [t("div", {
                    class: "Betting__Popup-PreSale-foot-btn",
                    onClick: f
                }, e(d(c)("iKonw")), 1)])])]),
                _: 1
            }, 8, ["show"])], 64)
        }
    }
});
const $I = V(yI, [["__scopeId", "data-v-7f36fe93"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/common/BettingPopup.vue"]])
  , TI = {
    class: "Betting__C"
}
  , CI = {
    class: "Betting__C-mark"
}
  , wI = {
    class: "Betting__C-head"
}
  , LI = {
    class: "Betting__C-numC"
}
  , NI = ["onClick"]
  , zI = {
    class: "Betting__C-multiple"
}
  , II = ["onClick"]
  , xI = {
    class: "Betting__C-foot"
}
  , SI = F({
    __name: "Betting",
    props: {
        currentInfo: {
            type: Object,
            default: () => ({})
        },
        ProhibitBuyTime: {
            type: Number,
            default: 5
        },
        currentGame: {
            type: Object,
            default: () => ({})
        },
        bettingApiFun: {
            type: Function,
            required: !0
        }
    },
    emits: ["betting", "changeBettingP"],
    setup(s, {expose: i, emit: o}) {
        const c = s
          , p = Mi.global.t
          , b = Q( () => c.currentGame.betMultiple.split("|"))
          , l = v(!1)
          , r = v("")
          , g = v({
            coin: 0,
            count: b.value[0],
            allCoin: 0,
            gametype: 0,
            typeid: 1,
            issuenumber: "2020",
            selecttype: 1
        });
        Mt( () => b, () => {
            g.value.count = b.value[0]
        }
        , {
            deep: !0,
            immediate: !0
        });
        const u = v(null)
          , m = v(0)
          , _ = v(!1)
          , T = Q( () => (c.currentInfo.passTime < c.ProhibitBuyTime && I(),
        c.currentInfo.passTime < c.ProhibitBuyTime))
          , f = Q( () => c.currentGame.typeID)
          , N = Q( () => c.currentGame.scope ? c.currentGame.scope.split("|").map(x => Number(x)) : [])
          , k = x => {
            g.value.count = x,
            y()
        }
          , y = () => {
            g.value.allCoin = g.value.coin * g.value.count
        }
          , $ = (x, z, S) => {
            g.value.gametype = S,
            g.value.selecttype = x,
            g.value.issuenumber = c.currentInfo.gameNo,
            g.value.typeid = f.value,
            g.value.coin = N.value[0],
            r.value = x,
            l.value = !0
        }
          , h = () => {
            _.value || (_.value = !0,
            u.value || (u.value = setInterval(function() {
                m.value = Math.floor(Math.random() * 11)
            }, 50)),
            setTimeout(function() {
                m.value > 9 && (m.value = 9),
                clearInterval(u.value),
                _.value = !1,
                u.value = null,
                $(m.value, "color" + m.value, 1)
            }, 5e3))
        }
          , I = () => {
            l.value && (l.value = !1,
            g.value.coin = N.value[0],
            g.value.count = b.value[0],
            y(),
            o("changeBettingP", l.value))
        }
          , w = async () => {
            const x = await nt(c.bettingApiFun({
                typeId: g.value.typeid,
                issuenumber: g.value.issuenumber,
                amount: g.value.coin,
                betCount: Number(g.value.count),
                gameType: g.value.gametype,
                selectType: g.value.selecttype
            }));
            (x == null ? void 0 : x.code) === 0 && (fe(p("code" + x.msgCode)),
            o("betting", g.value.issuenumber),
            I())
        }
        ;
        return i({
            bettingPopupShow: l
        }),
        (x, z) => (n(),
        a("div", TI, [dt(t("div", CI, [t("div", null, e(c.currentInfo.time3 || "0"), 1), t("div", null, e(c.currentInfo.time4 || "0"), 1)], 512), [[Yt, T.value]]), t("div", wI, [t("div", {
            class: "Betting__C-head-g",
            onClick: z[0] || (z[0] = S => $(11, "#5CBA47", 0))
        }, e(x.$t("greenColor")), 1), t("div", {
            class: "Betting__C-head-p",
            onClick: z[1] || (z[1] = S => $(12, "#9831E9", 0))
        }, e(x.$t("purpleColor")), 1), t("div", {
            class: "Betting__C-head-r",
            onClick: z[2] || (z[2] = S => $(10, "#FB4E4E", 0))
        }, e(x.$t("redColor")), 1)]), t("div", LI, [(n(),
        a(R, null, B(10, (S, M) => t("div", {
            key: M,
            class: G([m.value == S ? "active" : "", "Betting__C-numC-item" + M]),
            onClick: A => $(M, "color" + M, 1)
        }, null, 10, NI)), 64))]), t("div", zI, [t("div", {
            class: "Betting__C-multiple-l",
            onClick: h
        }, e(x.$t("randomBet")), 1), (n(!0),
        a(R, null, B(b.value, (S, M) => (n(),
        a("div", {
            key: M,
            class: G(["Betting__C-multiple-r", {
                active: g.value.count == S
            }]),
            onClick: A => k(S)
        }, " X" + e(S), 11, II))), 128))]), t("div", xI, [t("div", {
            class: "Betting__C-foot-b",
            onClick: z[3] || (z[3] = S => $(13, "#ffc511", 2))
        }, e(x.$t("big")), 1), t("div", {
            class: "Betting__C-foot-s",
            onClick: z[4] || (z[4] = S => $(14, "#5CBA47", 2))
        }, e(x.$t("small")), 1)]), L($I, {
            currentGame: s.currentGame,
            selectInfo: g.value,
            bettingPopupShow: l.value,
            betTypeList: N.value,
            multipleList: b.value,
            onClearBetting: I,
            onSubmitBetting: w
        }, null, 8, ["currentGame", "selectInfo", "bettingPopupShow", "betTypeList", "multipleList"])]))
    }
});
const to = V(SI, [["__scopeId", "data-v-4aca9bd1"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/Home/AllLotteryGames/WinGo/Betting.vue"]])
  , Ki = s => (wt("data-v-481307ec"),
s = s(),
Lt(),
s)
  , RI = {
    class: "GameRecord__C"
}
  , GI = {
    class: "GameRecord__C-head"
}
  , BI = {
    class: "GameRecord__C-body"
}
  , MI = {
    key: 0
}
  , AI = {
    key: 1
}
  , PI = {
    class: "GameRecord__C-origin"
}
  , DI = Ki( () => t("div", {
    class: "GameRecord__C-origin-I red"
}, null, -1))
  , OI = Ki( () => t("div", {
    class: "GameRecord__C-origin-I violet"
}, null, -1))
  , qI = {
    key: 1,
    class: "GameRecord__C-origin-I green"
}
  , jI = {
    key: 2,
    class: "GameRecord__C-origin-I red"
}
  , HI = Ki( () => t("div", {
    class: "GameRecord__C-origin-I green"
}, null, -1))
  , WI = Ki( () => t("div", {
    class: "GameRecord__C-origin-I violet"
}, null, -1))
  , EI = {
    key: 1,
    class: "GameRecord__C-body-empty"
}
  , FI = {
    key: 0,
    class: "GameRecord__C-foot"
}
  , VI = {
    class: "GameRecord__C-foot-page"
}
  , UI = F({
    __name: "GameRecord",
    props: {
        typeid: {
            type: Number,
            required: !0
        }
    },
    emits: ["changefive"],
    setup(s, {expose: i, emit: o}) {
        const c = s
          , p = v([])
          , b = v(4)
          , l = v(10)
          , r = v(1)
          , g = () => {
            r.value--,
            m()
        }
          , u = () => {
            r.value++,
            m()
        }
          , m = async (f=!1) => {
            if (c.typeid == null)
                return;
            f && (r.value = 1);
            const [N,k] = await ne(Aa({
                pageSize: l.value,
                pageNo: r.value,
                typeId: c.typeid
            }));
            p.value = k.list || [],
            b.value = k.totalPage,
            f && o("changefive", k.list.slice(0, 5).map(y => y.number))
        }
          , _ = f => parseInt(f, 10) % 2 !== 0
          , T = f => {
            let N = "";
            switch (_(f) ? N = "greenColor" : N = "defaultColor",
            f) {
            case "0":
                N = "mixedColor0";
                break;
            case "5":
                N = "mixedColor5";
                break
            }
            return N
        }
        ;
        return i({
            getData: m
        }),
        ye( () => {
            m()
        }
        ),
        (f, N) => {
            const k = H("van-col")
              , y = H("van-row")
              , $ = H("van-icon");
            return n(),
            a("div", RI, [t("div", GI, [L(y, null, {
                default: P( () => [L(k, {
                    span: "9"
                }, {
                    default: P( () => [q(e(f.$t("betSerial")), 1)]),
                    _: 1
                }), L(k, {
                    span: "5"
                }, {
                    default: P( () => [q(e(f.$t("num")), 1)]),
                    _: 1
                }), L(k, {
                    span: "5"
                }, {
                    default: P( () => [q(e(f.$t("bigOrSmall")), 1)]),
                    _: 1
                }), L(k, {
                    span: "5"
                }, {
                    default: P( () => [q(e(f.$t("color")), 1)]),
                    _: 1
                })]),
                _: 1
            })]), t("div", BI, [p.value.length ? (n(!0),
            a(R, {
                key: 0
            }, B(p.value, (h, I) => (n(),
            J(y, {
                key: I
            }, {
                default: P( () => [L(k, {
                    span: "9"
                }, {
                    default: P( () => [q(e(h.issueNumber), 1)]),
                    _: 2
                }, 1024), L(k, {
                    span: "5",
                    class: "numcenter"
                }, {
                    default: P( () => [t("div", {
                        class: G(["GameRecord__C-body-num", T(h.number)])
                    }, e(h.number), 3)]),
                    _: 2
                }, 1024), L(k, {
                    span: "5"
                }, {
                    default: P( () => [Number(h.number) > 4 ? (n(),
                    a("span", MI, e(f.$t("big")), 1)) : (n(),
                    a("span", AI, e(f.$t("small")), 1))]),
                    _: 2
                }, 1024), L(k, {
                    span: "5"
                }, {
                    default: P( () => [t("div", PI, [h.number == "0" ? (n(),
                    a(R, {
                        key: 0
                    }, [DI, OI], 64)) : C("v-if", !0), h.number == "1" || h.number == "3" || h.number == "7" || h.number == "9" ? (n(),
                    a("div", qI)) : C("v-if", !0), h.number == "2" || h.number == "4" || h.number == "6" || h.number == "8" ? (n(),
                    a("div", jI)) : C("v-if", !0), h.number == "5" ? (n(),
                    a(R, {
                        key: 3
                    }, [HI, WI], 64)) : C("v-if", !0)])]),
                    _: 2
                }, 1024)]),
                _: 2
            }, 1024))), 128)) : (n(),
            a("div", EI, [L(ge)]))]), p.value.length ? (n(),
            a("div", FI, [t("div", {
                class: G(["GameRecord__C-foot-previous", {
                    disabled: r.value <= 1
                }]),
                onClick: g
            }, [L($, {
                name: "arrow-left",
                class: "GameRecord__C-icon",
                size: "20"
            })], 2), t("div", VI, e(r.value) + "/" + e(b.value), 1), t("div", {
                class: G(["GameRecord__C-foot-next", {
                    disabled: r.value >= b.value
                }]),
                onClick: u
            }, [L($, {
                name: "arrow",
                class: "GameRecord__C-icon",
                size: "20"
            })], 2)])) : C("v-if", !0)])
        }
    }
});
const KI = V(UI, [["__scopeId", "data-v-481307ec"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/Home/AllLotteryGames/WinGo/GameRecord.vue"]])
  , XI = {
    class: "Trend__C"
}
  , QI = {
    class: "Trend__C-head"
}
  , ZI = {
    class: "Trend__C-body1"
}
  , YI = {
    class: "Trend__C-body1-line"
}
  , JI = {
    class: "Trend__C-body1-line lottery"
}
  , tx = {
    key: 0,
    class: "Trend__C-body1-line-num"
}
  , ex = {
    key: 0,
    class: "Trend__C-body1-line"
}
  , ix = {
    class: "Trend__C-body1-line-num"
}
  , nx = {
    key: 1,
    class: "Trend__C-body1-line"
}
  , ax = {
    class: "Trend__C-body1-line-num"
}
  , ox = {
    key: 2,
    class: "Trend__C-body1-line"
}
  , sx = {
    class: "Trend__C-body1-line-num"
}
  , lx = {
    key: 3,
    class: "Trend__C-body1-line"
}
  , cx = {
    class: "Trend__C-body1-line-num"
}
  , rx = {
    class: "Trend__C-body2"
}
  , ux = ["IssueNumber", "Number", "Colour", "rowId"]
  , dx = {
    class: "Trend__C-body2-IssueNumber"
}
  , px = {
    class: "Trend__C-body2-Num"
}
  , gx = ["id"]
  , mx = {
    key: 1,
    class: "Trend__C-body2-empty"
}
  , bx = {
    key: 0,
    class: "Trend__C-foot"
}
  , _x = {
    class: "Trend__C-foot-page"
}
  , vx = F({
    __name: "Trend",
    props: {
        typeid: {
            type: Number,
            required: !0
        },
        listApi: {
            type: Function,
            required: !0
        },
        EmerdApi: {
            type: Function,
            required: !0
        }
    },
    emits: ["changefive"],
    setup(s, {expose: i, emit: o}) {
        const c = s
          , p = v([])
          , b = v([])
          , l = v()
          , r = v()
          , g = v()
          , u = v()
          , m = v()
          , _ = v(1)
          , T = v(4);
        function f() {
            ie( () => {
                for (let I = 0; I < b.value.length; I++)
                    b.value[I + 1] && N(b.value[I], b.value[I + 1])
            }
            )
        }
        function N(I, w) {
            let x = parseInt(I.number)
              , z = parseInt(w.number);
            var S = document.getElementById("myCanvas" + I.rowId);
            if (S && S.getContext) {
                var M = S.getContext("2d");
                M.clearRect(0, 0, S.width, S.height),
                M.beginPath(),
                M.moveTo(x == 0 ? 15 : x * 29 + 15, 0),
                M.lineTo(z == 0 ? 15 : z * 29 + 15, S.height),
                M.strokeStyle = "red",
                M.stroke(),
                M.closePath()
            }
        }
        const k = () => {
            _.value--,
            h()
        }
          , y = () => {
            _.value++,
            h()
        }
          , $ = async (I=!1) => {
            if (c.typeid == null)
                return;
            I && (_.value = 1,
            h(I));
            const [w,x] = await ne(c.EmerdApi({
                typeId: c.typeid
            }));
            if (x.length) {
                const z = Object.keys(x[0]).filter(S => S.startsWith("number_"));
                p.value = x.map(S => {
                    const M = {
                        list: []
                    };
                    return M.type = S.type,
                    M.list = [],
                    z.forEach(A => {
                        M.list.push(S[A])
                    }
                    ),
                    M
                }
                )
            }
            l.value = p.value[0],
            r.value = p.value[1],
            g.value = p.value[2],
            u.value = p.value[3],
            m.value = p.value[4]
        }
          , h = async (I=!1) => {
            var z;
            if (c.typeid == null)
                return;
            I && (_.value = 1);
            const [w,x] = await ne(c.listApi({
                pageSize: 10,
                pageNo: _.value,
                typeId: c.typeid
            }));
            if (x.list ? b.value = x.list.map( (S, M) => (S.rowId = M,
            S)) || [] : x.data.gameslist && (b.value = x.data.gameslist.map( (S, M) => (S.rowId = M,
            S)) || []),
            T.value = x.totalPage,
            I) {
                const S = ((z = x.data) == null ? void 0 : z.gameslist) || x.list || [];
                o("changefive", S.slice(0, 5).map(M => M.number))
            }
            f()
        }
        ;
        return i({
            getData: $
        }),
        ye( () => {
            $(),
            h()
        }
        ),
        (I, w) => {
            const x = H("van-col")
              , z = H("van-row")
              , S = H("van-icon");
            return n(),
            a("div", XI, [t("div", QI, [L(z, null, {
                default: P( () => [L(x, {
                    span: "8"
                }, {
                    default: P( () => [q(e(I.$t("betIssue")), 1)]),
                    _: 1
                }), L(x, {
                    span: "16"
                }, {
                    default: P( () => [q(e(I.$t("number")), 1)]),
                    _: 1
                })]),
                _: 1
            })]), t("div", ZI, [t("div", YI, e(I.$t("trendDesc1")), 1), t("div", JI, [t("div", null, e(I.$t("trendDesc2")), 1), l.value ? (n(),
            a("div", tx, [(n(),
            a(R, null, B(10, M => t("div", {
                key: M
            }, e(M - 1), 1)), 64))])) : C("v-if", !0)]), u.value && u.value.type == 2 ? (n(),
            a("div", ex, [t("div", null, e(I.$t("trendDesc3")), 1), t("div", ix, [(n(!0),
            a(R, null, B(u.value.list, (M, A) => (n(),
            a("div", {
                key: "4" + A
            }, e(M), 1))), 128))])])) : C("v-if", !0), r.value && r.value.type == 4 ? (n(),
            a("div", nx, [t("div", null, e(I.$t("trendDesc4")), 1), t("div", ax, [(n(!0),
            a(R, null, B(r.value.list, (M, A) => (n(),
            a("div", {
                key: "2" + A
            }, e(M), 1))), 128))])])) : C("v-if", !0), m.value && m.value.type == 1 ? (n(),
            a("div", ox, [t("div", null, e(I.$t("trendDesc5")), 1), t("div", sx, [(n(!0),
            a(R, null, B(m.value.list, (M, A) => (n(),
            a("div", {
                key: "5" + A
            }, e(M), 1))), 128))])])) : C("v-if", !0), g.value && g.value.type == 3 ? (n(),
            a("div", lx, [t("div", null, e(I.$t("trendDesc6")), 1), t("div", cx, [(n(!0),
            a(R, null, B(g.value.list, (M, A) => (n(),
            a("div", {
                key: "3" + A
            }, e(M), 1))), 128))])])) : C("v-if", !0)]), t("div", rx, [b.value.length ? (n(!0),
            a(R, {
                key: 0
            }, B(b.value, (M, A) => (n(),
            a("div", {
                key: A,
                IssueNumber: M.issueNumber,
                Number: M.number,
                Colour: M.colour,
                rowId: M.rowId
            }, [L(z, null, {
                default: P( () => [L(x, {
                    span: "9"
                }, {
                    default: P( () => [t("div", dx, e(M.issueNumber), 1)]),
                    _: 2
                }, 1024), L(x, {
                    span: "15"
                }, {
                    default: P( () => [t("div", px, [t("canvas", {
                        canvas: "",
                        id: "myCanvas" + M.rowId,
                        ref_for: !0,
                        ref: "canvas",
                        class: "line-canvas"
                    }, null, 8, gx), (n(),
                    a(R, null, B(10, D => t("div", {
                        class: G(["Trend__C-body2-Num-item", Number(M.number) == D - 1 ? "action" + (D - 1) : ""]),
                        key: D
                    }, e(D - 1), 3)), 64)), t("div", {
                        class: G(["Trend__C-body2-Num-BS", {
                            isB: Number(M.number) > 4
                        }])
                    }, e(Number(M.number) > 4 ? "B" : "S"), 3)])]),
                    _: 2
                }, 1024)]),
                _: 2
            }, 1024)], 8, ux))), 128)) : (n(),
            a("div", mx, [L(ge)]))]), b.value.length ? (n(),
            a("div", bx, [t("div", {
                class: G(["Trend__C-foot-previous", {
                    disabled: _.value <= 1
                }]),
                onClick: k
            }, [L(S, {
                name: "arrow-left",
                class: "Trend__C-icon",
                size: "20"
            })], 2), t("div", _x, e(_.value) + "/" + e(T.value), 1), t("div", {
                class: G(["Trend__C-foot-next", {
                    disabled: _.value >= T.value
                }]),
                onClick: y
            }, [L(S, {
                name: "arrow",
                class: "Trend__C-icon",
                size: "20"
            })], 2)])) : C("v-if", !0)])
        }
    }
});
const eo = V(vx, [["__scopeId", "data-v-d485a39d"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/Home/AllLotteryGames/WinGo/Trend.vue"]])
  , kx = {
    key: 1,
    class: "WinningTip__C-body-l1"
}
  , hx = {
    class: "WinningNum"
}
  , fx = {
    class: "WinningTip__C-body-l3"
}
  , yx = {
    key: 0,
    class: "isLose"
}
  , $x = {
    class: "head"
}
  , Tx = {
    class: "bonus"
}
  , Cx = {
    class: "gameDetail"
}
  , wx = {
    class: "WinningTip__C-body-l4"
}
  , Lx = ["onClick"]
  , Nx = F({
    __name: "WinningTips",
    setup(s, {expose: i}) {
        const {t: o} = bt()
          , c = Q( () => l.value[0] ? l.value[0].state == 0 : !1)
          , p = Q( () => l.value[0] || {})
          , b = v(!1)
          , l = v([])
          , r = v({
            red: o("winColor1"),
            green: o("winColor2"),
            "red,violet": o("winColor3"),
            "green,violet": o("winColor4"),
            violet: o("winColor5")
        });
        let g = v();
        const u = () => {
            clearTimeout(g.value),
            l.value.shift(),
            b.value && l.value.length && (g.value = setTimeout( () => {
                u()
            }
            , 1e3 * 3))
        }
        ;
        Mt( () => l.value.length, f => {
            f ? document.body.style.overflow = "hidden" : document.body.style.overflow = ""
        }
        );
        const m = () => {
            b.value = !b.value,
            b.value ? g.value = setTimeout( () => {
                u()
            }
            , 1e3 * 3) : clearTimeout(g.value)
        }
          , _ = f => {
            l.value.push(...f),
            b.value && (g.value = setTimeout( () => {
                u()
            }
            , 1e3 * 3))
        }
          , T = () => {
            l.value = []
        }
        ;
        return i({
            showMark: _
        }),
        (f, N) => {
            const k = H("van-icon");
            return dt((n(),
            a("div", {
                class: "WinningTip__C",
                onClick: u
            }, [t("div", {
                class: G(["WinningTip__C-body", {
                    isL: c.value
                }])
            }, [c.value ? (n(),
            a("div", {
                key: 0,
                class: G(["WinningTip__C-body-l1", {
                    isL: c.value
                }])
            }, e(f.$t("k3WarningTip1")), 3)) : (n(),
            a("div", kx, e(f.$t("k3WarningTip2")), 1)), t("div", {
                class: G(["WinningTip__C-body-l2", [`type${p.value.number}`]])
            }, [q(e(f.$t("winTips3")) + " ", 1), t("div", null, e(r.value[p.value.colour]), 1), t("div", hx, e(p.value.number), 1), t("div", null, e(p.value.number > 4 ? f.$t("big") : f.$t("small")), 1)], 2), t("div", fx, [c.value ? (n(),
            a("div", yx, e(f.$t("winTips4")), 1)) : (n(),
            a(R, {
                key: 1
            }, [t("div", $x, e(f.$t("winTips5")), 1), t("div", Tx, e(d(zt)(Number(p.value.winAmount))), 1)], 64)), t("div", Cx, e(f.$t("winTips6")) + e(p.value.typeName) + " " + e(p.value.issueNumber), 1)]), t("div", wx, [t("div", {
                class: G(["acitveBtn", {
                    active: b.value
                }]),
                onClick: Jt(m, ["stop"])
            }, null, 10, Lx), q(" " + e(f.$t("autoShutOff3s")), 1)]), t("div", {
                class: "closeBtn",
                onClick: T
            }), dt(L(k, {
                name: "arrow",
                color: "#fff",
                size: "30px",
                class: "arrowBtn",
                onClick: Jt(u, ["stop"])
            }, null, 8, ["onClick"]), [[Yt, l.value.length > 1]])], 2)], 512)), [[Yt, l.value.length]])
        }
    }
});
const io = V(Nx, [["__scopeId", "data-v-e44179e3"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/common/WinningTips.vue"]])
  , zx = {
    class: "WinGo__C"
}
  , Ix = {
    class: "WinGo__C-head-more"
}
  , xx = F({
    __name: "index",
    setup(s) {
        const o = Xe().query.typeId
          , c = () => {
            m.go(-1),
            sessionStorage.setItem("clickedGameType", "lottery")
        }
          , p = {
            GameRecord: KI,
            Trend: eo,
            MyGameRecord: Ln
        }
          , b = v()
          , l = v()
          , r = v()
          , g = v(!1)
          , u = v("GameRecord")
          , m = st()
          , _ = $e();
        let T = qt([]);
        const f = v(0)
          , N = v(localStorage.getItem("volumeShow") || "1")
          , k = v(!1)
          , y = v(null)
          , $ = v({
            gameNo: "loading",
            currentTime: "",
            beginTime: "",
            passTime: 180,
            time1: 0,
            time2: 0,
            time3: 0,
            time4: 0
        })
          , h = v(5)
          , I = v("")
          , w = v(!1)
          , x = v()
          , z = Q( () => _.wingo[f.value] || {})
          , S = v([0, 0, 0, 0, 0])
          , M = Be()
          , A = Q( () => M.getIsShowLotteryDragon);
        Tt( () => {
            X()
        }
        ),
        Ee( () => {
            clearInterval(y.value),
            Dt.value.forEach(ot => {
                clearInterval(ot)
            }
            ),
            Nt.value && clearTimeout(Nt.value)
        }
        ),
        Mt( () => ve().visibility, ot => {
            ot === 0 ? clearInterval(y.value) : X(f.value)
        }
        );
        const D = () => {
            N.value == "1" ? N.value = "2" : N.value = "1",
            localStorage.setItem("volumeShow", N.value)
        }
          , W = ot => {
            m.push({
                name: ot
            })
        }
          , X = async (ot=null) => {
            await _.getWinGoData(),
            T = _.getWingo;
            const Z = T.findIndex(tt => tt.typeID == o);
            x.value == null && !o ? rt(0) : rt(ot ?? Z)
        }
          , rt = ot => {
            _.getWinGoData(),
            f.value = ot,
            x.value = T[ot].typeID,
            ht(x.value),
            ie( () => {
                b.value.getData(x.value)
            }
            )
        }
          , ht = async ot => {
            u.value == "MyGameRecord" && lt(ot);
            const [Z,tt] = await ne(Hs({
                typeId: ot
            }));
            $.value.gameNo = tt.issueNumber,
            $.value.currentTime = tt.serviceTime.replace(/-/g, "/"),
            $.value.beginTime = tt.startTime.replace(/-/g, "/"),
            at()
        }
          , lt = async ot => {
            const Z = await nt(Ws({
                typeId: ot
            }));
            Z && (S.value = Z.data.number.split(","))
        }
          , at = () => {
            const ot = new Date($.value.currentTime).getTime()
              , Z = new Date($.value.beginTime).getTime();
            let tt = (ot - Z) / 1e3
              , O = T[f.value];
            if (tt > O.intervalM * 60 && (tt = O.intervalM * 60),
            $.value.passTime = O.intervalM * 60 - tt,
            $.value.passTime < 0) {
                I.value = "An error occurred, please contact customer service。The game time is " + O.intervalM + " minutes,start time is " + $.value.beginTime + ",current time is" + $.value.currentTime + "!",
                k.value = !0;
                return
            }
            Y()
        }
          , Y = () => {
            clearInterval(y.value),
            _t(!1),
            y.value = setInterval(function() {
                _t()
            }, 1e3)
        }
          , _t = (ot=!0) => {
            if ($.value.passTime <= h.value && (w.value = !1),
            N.value == "1" && ($.value.passTime <= h.value && $.value.passTime > 1 ? Gt(1) : $.value.passTime == 1 && Gt(2)),
            $.value.passTime > 0) {
                let Z = $.value.passTime;
                $.value.time2 = Math.floor(Z / 60),
                $.value.time3 = Math.floor(Z % 60 / 10),
                $.value.time4 = Math.floor(Z % 10),
                $.value.passTime--
            } else
                clearInterval(y.value),
                ot && jt()
        }
          , Gt = (ot=1) => {
            const Z = document.getElementById(`voice${ot}`);
            Z && Z.play()
        }
          , jt = () => {
            ht(x.value || 0),
            r.value.getWinsUserAmount(!1),
            b.value.getData(!0)
        }
          , gt = v({})
          , Dt = v([])
          , Vt = ot => {
            if (r.value.getWinsUserAmount(!1),
            b.value.getData(),
            gt.value[ot])
                return;
            gt.value[ot] = !0;
            const {time1: Z, time2: tt, time3: O, time4: it} = $.value
              , ft = (Z * 10 * 60 + tt * 60 + O * 10 + it) * 1e3 + Math.floor(Math.random() * 2e3) + 1e3;
            Dt.value[z.value.intervalM] = setTimeout( () => {
                $t(ot)
            }
            , ft)
        }
          , yt = ot => {
            g.value = ot
        }
          , Ct = ot => {
            S.value = ot
        }
          , Nt = v(null)
          , $t = async ot => {
            const [Z,tt] = await ne(Es({
                issueNumber: [ot]
            }));
            if (tt) {
                const O = tt.filter(it => it.state != 2);
                if (!O.length)
                    return;
                l.value.showMark(O),
                delete gt.value[ot]
            }
        }
        ;
        return (ot, Z) => {
            const tt = H("NavBar");
            return n(),
            a("div", zx, [L(tt, {
                "left-arrow": "",
                onClickLeft: c,
                class: "main",
                headLogo: !0
            }, {
                right: P( () => [t("div", Ix, [t("div", {
                    onClick: Z[0] || (Z[0] = O => W("CustomerService"))
                }), t("div", {
                    class: G({
                        disableVoice: N.value == "2"
                    }),
                    onClick: D
                }, null, 2)])]),
                _: 1
            }), C(" 钱包余额 "), L(Di, {
                ref_key: "WallteRef",
                ref: r
            }, null, 512), L(Pi, {
                key: "wingo",
                class: "lottery-notice"
            }), C(" 游戏类型 "), L(Oi, {
                gameList: d(T),
                currentGameIndex: f.value,
                onChangeGame: rt
            }, null, 8, ["gameList", "currentGameIndex"]), C(" 游戏开始时间倒计时 "), L(Jz, {
                currentInfo: $.value,
                winNum: S.value,
                gameName: z.value.typeName,
                currentGame: z.value
            }, null, 8, ["currentInfo", "winNum", "gameName", "currentGame"]), C(" 投注表 "), L(to, {
                currentInfo: $.value,
                currentGame: z.value,
                VoiceType: N.value,
                typeid: x.value,
                onBetting: Vt,
                onChangeBettingP: yt,
                "betting-api-fun": d(za)
            }, null, 8, ["currentInfo", "currentGame", "VoiceType", "typeid", "betting-api-fun"]), C(" 记录导航 "), L(ji, {
                record: u.value,
                onChangeC: Z[1] || (Z[1] = O => u.value = O)
            }, null, 8, ["record"]), C(" 动态展示对应的组件 "), (n(),
            J(Qe, null, [(n(),
            J(We(p[u.value]), {
                class: "game-record",
                ref_key: "RecordComponent",
                ref: b,
                typeid: x.value,
                ApiFun: d(kn),
                listApi: d(Aa),
                EmerdApi: d(wa),
                goPathName: "AllLotteryGames-BettingRecordWin",
                onChangefive: Ct
            }, null, 40, ["typeid", "ApiFun", "listApi", "EmerdApi"]))], 1024)), C(" 弹窗组件 "), L(Ge, {
                show: k.value,
                onConfirm: Z[2] || (Z[2] = O => W("/login"))
            }, {
                content: P( () => [t("div", null, e(I.value), 1)]),
                _: 1
            }, 8, ["show"]), C(" 中奖提示组件 "), L(io, {
                ref_key: "WinningTipsRef",
                ref: l
            }, null, 512), A.value ? (n(),
            J(Hi, {
                key: 0
            })) : C("v-if", !0), L(Wi)])
        }
    }
});
const Sx = V(xx, [["__scopeId", "data-v-5d71c3fd"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/views/home/AllLotteryGames/WinGo/index.vue"]])
  , WB = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: Sx
}, Symbol.toStringTag, {
    value: "Module"
}))
  , xn = s => (wt("data-v-3c1bee29"),
s = s(),
Lt(),
s)
  , Rx = {
    class: "TimeLeft__C"
}
  , Gx = {
    class: "TimeLeft__C-l1"
}
  , Bx = {
    class: "TimeLeft__C-l1-l"
}
  , Mx = {
    class: "TimeLeft__C-l1-no"
}
  , Ax = xn( () => t("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: "36",
    height: "36",
    viewBox: "0 0 36 36",
    fill: "none"
}, [t("path", {
    d: "M9.67074 29.1107L9.66322 29.1182L9.65598 29.126C9.02654 29.8017 8.45747 30.2157 7.98006 30.4218C7.50853 30.6254 7.16285 30.6135 6.91422 30.5064C6.6612 30.3975 6.39655 30.1416 6.18925 29.6333C5.98114 29.123 5.85 28.3992 5.85 27.45V10.56C5.85 7.52835 6.21824 5.86758 7.1019 4.92303C7.97224 3.99272 9.4962 3.6 12.33 3.6H23.67C26.5041 3.6 28.0275 3.99282 28.8959 4.92264C29.7774 5.86659 30.1425 7.52679 30.135 10.5585V10.56V27.435C30.135 28.3846 30.0047 29.1087 29.7975 29.6192C29.5911 30.1278 29.3276 30.383 29.076 30.4916C28.8287 30.5983 28.4837 30.6106 28.011 30.4067C27.5326 30.2004 26.9615 29.7861 26.3282 29.1102C25.6005 28.3296 24.6554 27.9468 23.7086 27.9984C22.7618 28.0499 21.8639 28.5332 21.225 29.385L21.2246 29.3856L19.7116 31.4079C19.7113 31.4083 19.711 31.4087 19.7107 31.4091C19.1996 32.0836 18.5725 32.3738 17.9925 32.3738C17.4125 32.3738 16.7854 32.0836 16.2743 31.4091C16.274 31.4087 16.2737 31.4083 16.2734 31.4079L14.7606 29.3858C14.7605 29.3857 14.7605 29.3856 14.7604 29.3856C13.4723 27.6623 11.1634 27.5349 9.67973 29.1017L9.67074 29.1107ZM9.57 16.5C9.57 17.6564 10.5136 18.6 11.67 18.6C12.8264 18.6 13.77 17.6564 13.77 16.5C13.77 15.3436 12.8264 14.4 11.67 14.4C10.5136 14.4 9.57 15.3436 9.57 16.5ZM9.57 10.5C9.57 11.6564 10.5136 12.6 11.67 12.6C12.8264 12.6 13.77 11.6564 13.77 10.5C13.77 9.34363 12.8264 8.4 11.67 8.4C10.5136 8.4 9.57 9.34363 9.57 10.5ZM16.095 18.225H24.345C25.2914 18.225 26.07 17.4464 26.07 16.5C26.07 15.5536 25.2914 14.775 24.345 14.775H16.095C15.1486 14.775 14.37 15.5536 14.37 16.5C14.37 17.4464 15.1486 18.225 16.095 18.225ZM16.095 12.225H24.345C25.2914 12.225 26.07 11.4464 26.07 10.5C26.07 9.55363 25.2914 8.775 24.345 8.775H16.095C15.1486 8.775 14.37 9.55363 14.37 10.5C14.37 11.4464 15.1486 12.225 16.095 12.225Z",
    stroke: "currentColor",
    "stroke-width": "1.2"
})], -1))
  , Px = xn( () => t("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: "36",
    height: "36",
    viewBox: "0 0 36 36",
    fill: "none"
}, [t("path", {
    d: "M22.3206 29.4914C20.713 30.1573 18.99 30.5 17.25 30.5C13.7359 30.5 10.3657 29.104 7.88084 26.6192C5.39598 24.1343 4 20.7641 4 17.25C4 13.7359 5.39598 10.3657 7.88083 7.88083C10.3657 5.39598 13.7359 4 17.25 4C18.99 4 20.713 4.34272 22.3206 5.0086C23.9281 5.67447 25.3888 6.65046 26.6192 7.88083C27.8495 9.11121 28.8255 10.5719 29.4914 12.1794C30.1573 13.787 30.5 15.51 30.5 17.25C30.5 18.99 30.1573 20.713 29.4914 22.3206C28.8255 23.9281 27.8495 25.3888 26.6192 26.6192C25.3888 27.8495 23.9281 28.8255 22.3206 29.4914ZM31.95 31.9985C31.9436 31.9985 31.9355 31.9971 31.9282 31.9941C31.9242 31.9925 31.922 31.9911 31.9214 31.9906L29.1369 29.2062C29.1268 29.1953 29.1211 29.1809 29.1211 29.166C29.1211 29.152 29.1261 29.1385 29.1351 29.1279C29.1381 29.1254 29.1407 29.124 29.1432 29.123C29.1472 29.1213 29.1535 29.1197 29.1619 29.1197C29.1774 29.1197 29.1952 29.1249 29.2127 29.1404L31.9929 31.9206C31.9948 31.9226 31.9963 31.9243 31.9975 31.926C31.9989 31.928 31.9998 31.9299 32.0005 31.9317C32.0022 31.9357 32.0037 31.942 32.0037 31.9504C32.0037 31.9608 32.0014 31.9723 31.9952 31.984C31.9756 31.9955 31.9587 31.9985 31.95 31.9985Z",
    stroke: "currentColor",
    "stroke-width": "2"
})], -1))
  , Dx = {
    class: "TimeLeft__C-l2"
}
  , Ox = {
    class: "TimeLeft__C-time"
}
  , qx = xn( () => t("div", {
    notime: ""
}, ":", -1))
  , jx = {
    class: "TimeLeft__C-l3"
}
  , Hx = F({
    __name: "TimeLeft",
    props: {
        currentInfo: {
            type: Object,
            default: () => ({
                gameNo: "loading",
                currentTime: "",
                beginTime: "",
                passTime: 180,
                time1: 0,
                time2: 0,
                time3: 0,
                time4: 0
            })
        },
        settled: {
            type: Object,
            default: () => ({})
        },
        gameName: {
            type: String,
            default: ""
        },
        currentGame: {
            type: Object,
            default: () => ({})
        }
    },
    setup(s) {
        const i = s
          , o = v(!1)
          , c = st()
          , p = Q( () => {
            const {blockID: u} = i.settled;
            if (!u)
                return [0, 0, 0, 0, 0];
            let m = u.substring(u.length - 5).toUpperCase();
            return /\d/.test(m) ? [...m] : [...u.substring(u.length - 5, u.length - 10).toUpperCase()]
        }
        )
          , b = Q( () => {
            var u;
            return (u = i.settled) == null ? void 0 : u.number
        }
        )
          , l = () => {
            let u = "https://tronscan.org";
            c.push({
                name: "AllLotteryGames-WinTrxIframe",
                query: {
                    url: u
                }
            })
        }
          , r = $e()
          , g = () => {
            o.value = !0,
            r.getTrxRule(i.currentGame.typeID)
        }
        ;
        return (u, m) => (n(),
        a("div", Rx, [t("div", Gx, [t("div", Bx, [t("div", Mx, e(u.$t("winTrxNum")), 1), t("div", {
            class: "TimeLeft__C-l1-tip",
            onClick: g
        }, [Ax, q(e(u.$t("winTrxIndicate")), 1)])]), t("div", {
            class: "TimeLeft__C-l1-r",
            onClick: l
        }, [Px, q(e(u.$t("winTrxPub")), 1)])]), t("div", Dx, [t("div", null, e(i.currentInfo.gameNo), 1), t("div", Ox, [t("span", null, e(u.$t("winTrxTime")), 1), t("div", null, e(s.currentInfo.time1), 1), t("div", null, e(s.currentInfo.time2), 1), qx, t("div", null, e(s.currentInfo.time3), 1), t("div", null, e(s.currentInfo.time4), 1)])]), t("div", jx, [(n(!0),
        a(R, null, B(p.value, (_, T) => (n(),
        a(R, {
            key: T
        }, [b.value == _ ? (n(),
        a("p", {
            key: 0,
            class: G(["num" + _, b.value == _ && "prize" + _])
        }, null, 2)) : (n(),
        a("div", {
            key: 1,
            class: G(["num" + _, b.value == _ && "prize" + _])
        }, null, 2))], 64))), 128))]), C(" 规则弹层 begin"), L(qi, {
            howPlayShow: o.value,
            gamePresentation: s.currentGame.gamePresentation,
            onClose: m[0] || (m[0] = _ => o.value = !1)
        }, null, 8, ["howPlayShow", "gamePresentation"])]))
    }
});
const Wx = V(Hx, [["__scopeId", "data-v-3c1bee29"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/Home/AllLotteryGames/WinTrx/TimeLeft.vue"]])
  , Ex = {
    class: "GameRecord__C"
}
  , Fx = {
    class: "GameRecord__C-head"
}
  , Vx = {
    class: "GameRecord__C-body"
}
  , Ux = {
    class: "numberC"
}
  , Kx = {
    key: 1,
    class: "GameRecord__C-body-empty"
}
  , Xx = {
    key: 0,
    class: "GameRecord__C-foot"
}
  , Qx = {
    class: "GameRecord__C-foot-page"
}
  , Zx = F({
    __name: "GameRecord",
    props: {
        typeid: {
            type: Number,
            required: !0
        }
    },
    setup(s, {expose: i}) {
        const o = s
          , c = v([])
          , p = v(4)
          , b = v(10)
          , l = v(1)
          , r = st()
          , g = () => {
            l.value--,
            m()
        }
          , u = () => {
            l.value++,
            m()
        }
          , m = async (T=!1) => {
            if (o.typeid == null)
                return;
            T && (l.value = 1);
            const [f,N] = await ne(Pa({
                pageSize: b.value,
                pageNo: l.value,
                typeId: o.typeid
            }));
            if (!N)
                return;
            let k = N == null ? void 0 : N.data.date.serviceTime;
            c.value = N.data.gameslist.map(y => {
                if (y.blockID) {
                    var $ = y.blockID.length
                      , h = y.blockID.substring($ - 4, $);
                    y.blockName = "**" + h
                }
                if (y.issueNumber) {
                    var I = y.issueNumber.substring(0, 3)
                      , w = y.issueNumber.length
                      , x = y.issueNumber.substring(w - 4, w);
                    y.issue = I + "**" + x
                }
                if (y.blockTime) {
                    let z = k.split(" ")
                      , S = y.blockTime.split(" ");
                    y.day = z[0].substring(8, 10) == S[0].substring(8, 10),
                    y.time = S[1]
                }
                return y
            }
            ),
            p.value = N.totalPage
        }
          , _ = T => {
            let f = `https://tronscan.org/#/block/${T}`;
            r.push({
                name: "AllLotteryGames-WinTrxIframe",
                query: {
                    url: f
                }
            })
        }
        ;
        return i({
            getData: m
        }),
        ye( () => {
            m()
        }
        ),
        (T, f) => {
            const N = H("van-col")
              , k = H("van-row")
              , y = H("svg-icon")
              , $ = H("van-icon");
            return n(),
            a("div", Ex, [t("div", Fx, [L(k, null, {
                default: P( () => [L(N, {
                    span: "4"
                }, {
                    default: P( () => [q(e(T.$t("betSerial")), 1)]),
                    _: 1
                }), L(N, {
                    span: "6"
                }, {
                    default: P( () => [q(e(T.$t("winTrxDesc1")), 1)]),
                    _: 1
                }), L(N, {
                    span: "5"
                }, {
                    default: P( () => [q(e(T.$t("winTrxDesc2")), 1)]),
                    _: 1
                }), L(N, {
                    span: "5"
                }, {
                    default: P( () => [q(e(T.$t("winTrxDesc3")), 1)]),
                    _: 1
                }), L(N, {
                    span: "4"
                }, {
                    default: P( () => [q(e(T.$t("winTrxDesc4")), 1)]),
                    _: 1
                })]),
                _: 1
            })]), t("div", Vx, [c.value.length ? (n(!0),
            a(R, {
                key: 0
            }, B(c.value, (h, I) => (n(),
            J(k, {
                key: I
            }, {
                default: P( () => [L(N, {
                    span: "6"
                }, {
                    default: P( () => [q(e(h.issue), 1)]),
                    _: 2
                }, 1024), L(N, {
                    span: "4",
                    onClick: w => _(h.blockNumber)
                }, {
                    default: P( () => [q(e(h.blockNumber) + " ", 1), h.day ? (n(),
                    J(y, {
                        key: 0,
                        name: "trxquestion",
                        class: "Binquire"
                    })) : C("v-if", !0)]),
                    _: 2
                }, 1032, ["onClick"]), L(N, {
                    span: "5"
                }, {
                    default: P( () => [q(e(h.time), 1)]),
                    _: 2
                }, 1024), L(N, {
                    span: "4"
                }, {
                    default: P( () => [q(e(h.blockName), 1)]),
                    _: 2
                }, 1024), L(N, {
                    span: "5"
                }, {
                    default: P( () => [t("div", Ux, [t("div", {
                        class: G(["number", ["num" + h.number]])
                    }, e(h.number), 3), t("div", {
                        class: G([Number(h.number) > 4 ? "big" : "small"])
                    }, e(Number(h.number) > 4 ? "B" : "S"), 3)])]),
                    _: 2
                }, 1024)]),
                _: 2
            }, 1024))), 128)) : (n(),
            a("div", Kx, [L(ge)]))]), c.value.length ? (n(),
            a("div", Xx, [t("div", {
                class: G(["GameRecord__C-foot-previous", {
                    disabled: l.value <= 1
                }]),
                onClick: g
            }, [L($, {
                name: "arrow-left",
                class: "GameRecord__C-icon",
                size: "20"
            })], 2), t("div", Qx, e(l.value) + "/" + e(p.value), 1), t("div", {
                class: G(["GameRecord__C-foot-next", {
                    disabled: l.value >= p.value
                }]),
                onClick: u
            }, [L($, {
                name: "arrow",
                class: "GameRecord__C-icon",
                size: "20"
            })], 2)])) : C("v-if", !0)])
        }
    }
});
const Yx = V(Zx, [["__scopeId", "data-v-7a795a91"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/Home/AllLotteryGames/WinTrx/GameRecord.vue"]])
  , Jx = {
    class: "WinTrx__C"
}
  , tS = {
    class: "WinTrx__C-head-more"
}
  , eS = F({
    __name: "index",
    setup(s) {
        const i = () => {
            g.go(-1),
            sessionStorage.setItem("clickedGameType", "lottery")
        }
          , o = {
            GameRecord: Yx,
            Trend: eo,
            MyGameRecord: Ln
        }
          , c = v()
          , p = v()
          , b = v()
          , l = v(!1)
          , r = v("GameRecord")
          , g = st()
          , u = $e();
        let m = qt([]);
        const _ = v(0)
          , T = v(localStorage.getItem("volumeShow") || "1")
          , f = v(!1)
          , N = v(null)
          , k = v()
          , y = v({
            gameNo: "loading",
            currentTime: "",
            beginTime: "",
            passTime: 180,
            time1: 0,
            time2: 0,
            time3: 0,
            time4: 0
        })
          , $ = v(10)
          , h = v("")
          , I = v(!1)
          , w = v(null)
          , x = Q( () => u.trx[_.value] || {})
          , S = Xe().query.typeId;
        Tt( () => {
            D()
        }
        ),
        Ee( () => {
            clearInterval(N.value),
            Gt.value.forEach(yt => {
                clearInterval(yt)
            }
            ),
            Dt.value && clearTimeout(Dt.value)
        }
        ),
        Mt( () => ve().visibility, yt => {
            yt === 0 ? clearInterval(N.value) : D(_.value)
        }
        );
        const M = () => {
            T.value == "1" ? T.value = "2" : T.value = "1",
            localStorage.setItem("volumeShow", T.value)
        }
          , A = yt => {
            g.push({
                name: yt
            })
        }
          , D = async (yt=null) => {
            await u.getTrxData(),
            m = u.trx;
            const Ct = m.findIndex(Nt => Nt.typeID == S);
            w.value == null && !S ? W(0) : W(yt ?? Ct)
        }
          , W = yt => {
            u.getTrxData(),
            _.value = yt,
            w.value = m[yt].typeID,
            X(w.value),
            ie( () => {
                c.value.getData(w.value)
            }
            )
        }
          , X = async yt => {
            const [Ct,Nt] = await ne(Fs({
                typeId: yt
            }));
            y.value.gameNo = Nt.predraw.issueNumber,
            y.value.currentTime = Nt.predraw.serviceTime.replace(/-/g, "/"),
            y.value.beginTime = Nt.predraw.startTime.replace(/-/g, "/"),
            k.value = Nt.settled,
            rt()
        }
          , rt = () => {
            if (!m.length)
                return;
            var yt = new Date(y.value.currentTime).getTime()
              , Ct = new Date(y.value.beginTime).getTime();
            let Nt = (yt - Ct) / 1e3
              , $t = m[_.value];
            if (Nt > $t.intervalM * 60 && (Nt = $t.intervalM * 60),
            y.value.passTime = $t.intervalM * 60 - Nt,
            y.value.passTime < 0) {
                h.value = "An error occurred, please contact customer service。The game time is " + $t.intervalM + " minutes,start time is " + y.value.beginTime + ",current time is" + y.value.currentTime + "!",
                f.value = !0;
                return
            }
            ht()
        }
          , ht = () => {
            clearInterval(N.value),
            lt(!1),
            N.value = setInterval(function() {
                lt()
            }, 1e3)
        }
          , lt = (yt=!0) => {
            if (y.value.passTime <= $.value && (I.value = !1),
            T.value == "1" && (y.value.passTime <= $.value && y.value.passTime > 1 ? at(1) : y.value.passTime == 1 && at(2)),
            y.value.passTime > 0) {
                let Ct = y.value.passTime;
                y.value.time2 = Math.floor(Ct / 60),
                y.value.time3 = Math.floor(Ct % 60 / 10),
                y.value.time4 = Math.floor(Ct % 10),
                y.value.passTime--
            } else
                clearInterval(N.value),
                yt && Y()
        }
          , at = (yt=1) => {
            const Ct = document.getElementById(`voice${yt}`);
            Ct && Ct.play()
        }
          , Y = () => {
            X(w.value),
            b.value.getWinsUserAmount(!1),
            c.value.getData(!0)
        }
          , _t = v({})
          , Gt = v([])
          , jt = yt => {
            if (b.value.getWinsUserAmount(!1),
            c.value.getData(),
            _t.value[yt])
                return;
            _t.value[yt] = !0;
            const {time1: Ct, time2: Nt, time3: $t, time4: ot} = y.value
              , Z = (Ct * 10 * 60 + Nt * 60 + $t * 10 + ot) * 1e3;
            Gt.value[x.value.intervalM] = setTimeout( () => {
                Vt(yt)
            }
            , Z)
        }
          , gt = yt => {
            l.value = yt
        }
          , Dt = v(null)
          , Vt = async yt => {
            const Ct = await nt(Vs({
                issueNumber: [yt]
            }));
            if (Ct) {
                const Nt = Ct.data.filter($t => $t.state != 2);
                if (!Nt.length) {
                    Dt.value = setTimeout( () => {
                        Vt(yt)
                    }
                    , 2e3);
                    return
                }
                p.value.showMark(Nt),
                delete _t.value[yt]
            }
        }
        ;
        return (yt, Ct) => {
            const Nt = H("NavBar");
            return n(),
            a("div", Jx, [L(Nt, {
                "left-arrow": "",
                onClickLeft: i,
                class: "main",
                headLogo: !0
            }, {
                right: P( () => [t("div", tS, [t("div", {
                    onClick: Ct[0] || (Ct[0] = $t => A("CustomerService"))
                }), t("div", {
                    class: G({
                        disableVoice: T.value == "2"
                    }),
                    onClick: M
                }, null, 2)])]),
                _: 1
            }), C(" 钱包余额 "), L(Di, {
                ref_key: "WallteRef",
                ref: b
            }, null, 512), L(Pi, {
                key: "winx"
            }), C(" 游戏类型 "), L(Oi, {
                gameList: d(m),
                currentGameIndex: _.value,
                onChangeGame: W
            }, null, 8, ["gameList", "currentGameIndex"]), C(" 游戏开始时间倒计时 "), L(Wx, {
                currentInfo: y.value,
                gameName: x.value.typeName,
                currentGame: x.value,
                settled: k.value
            }, null, 8, ["currentInfo", "gameName", "currentGame", "settled"]), C(" 投注表 "), L(to, {
                currentInfo: y.value,
                ProhibitBuyTime: $.value,
                currentGame: x.value,
                VoiceType: T.value,
                typeid: w.value,
                onBetting: jt,
                onChangeBettingP: gt,
                "betting-api-fun": d(Us)
            }, null, 8, ["currentInfo", "ProhibitBuyTime", "currentGame", "VoiceType", "typeid", "betting-api-fun"]), C(" 记录导航 "), L(ji, {
                record: r.value,
                onChangeC: Ct[1] || (Ct[1] = $t => r.value = $t)
            }, null, 8, ["record"]), C(" 动态展示对应的组件 "), (n(),
            J(Qe, null, [(n(),
            J(We(o[r.value]), {
                ref_key: "RecordComponent",
                ref: c,
                typeid: w.value,
                ApiFun: d(hn),
                listApi: d(Pa),
                EmerdApi: d(xa),
                goPathName: "AllLotteryGames-BettingRecordWinTrx"
            }, null, 8, ["typeid", "ApiFun", "listApi", "EmerdApi"]))], 1024)), C(" 弹窗组件 "), L(Ge, {
                show: f.value,
                onConfirm: Ct[2] || (Ct[2] = $t => A("/login"))
            }, {
                content: P( () => [t("div", null, e(h.value), 1)]),
                _: 1
            }, 8, ["show"]), C(" 中奖提示组件 "), L(io, {
                ref_key: "WinningTipsRef",
                ref: p
            }, null, 512), L(Wi)])
        }
    }
});
const iS = V(eS, [["__scopeId", "data-v-ac90c264"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/views/home/AllLotteryGames/WinTrx/index.vue"]])
  , EB = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: iS
}, Symbol.toStringTag, {
    value: "Module"
}))
  , nS = {
    class: "WinTrxIfram__C"
}
  , aS = ["src"]
  , oS = F({
    __name: "index",
    setup(s) {
        const i = st()
          , o = Q( () => String(i.currentRoute.value.query.url))
          , c = () => {
            i.go(-1)
        }
        ;
        return (p, b) => {
            const l = H("NavBar");
            return n(),
            a("div", nS, [L(l, {
                "left-arrow": "",
                onClickLeft: c,
                backgroundColor: "linear-gradient(90deg,#cd0103,#f64841)",
                title: "TRX"
            }), t("iframe", {
                class: "iframe",
                sandbox: "allow-same-origin allow-popups allow-scripts",
                frameborder: "0",
                marginwidth: "0",
                marginheight: "0",
                vspace: "0",
                hspace: "0",
                allowtransparency: "true",
                allowfullscreen: !0,
                ref: "iframe",
                src: o.value
            }, null, 8, aS)])
        }
    }
});
const sS = V(oS, [["__scopeId", "data-v-5930c2be"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/views/home/AllLotteryGames/WinTrxIframe/index.vue"]])
  , FB = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: sS
}, Symbol.toStringTag, {
    value: "Module"
}))
  , lS = {
    class: "Xoso"
}
  , cS = {
    style: {
        "background-color": "#f7f8ff"
    }
}
  , rS = {
    key: 1,
    class: "Xoso-page"
}
  , uS = {
    class: "title"
}
  , dS = {
    class: "list"
}
  , pS = ["onClick"]
  , gS = {
    key: 0
}
  , mS = ["src"]
  , bS = {
    key: 1,
    class: "info"
}
  , _S = {
    class: "issue"
}
  , vS = ["src"]
  , kS = {
    class: "time"
}
  , hS = F({
    __name: "index",
    setup(s) {
        const {t: i} = bt()
          , o = st();
        let c = o.currentRoute.value.query.id;
        const p = Q( () => c == "5" ? "XOSO" : c == "6" ? i("fXosoTitle") : "XOSO")
          , {setLoading: b} = Bi()
          , l = () => {
            o.go(-1)
        }
          , r = (f, N, k, y) => {
            N.day = k,
            N.id = c,
            N.areId = y,
            o.push({
                name: f,
                query: N
            })
        }
          , g = v(null)
          , u = v(0)
          , m = f => {
            sessionStorage.setItem("xosoList", JSON.stringify(_.value[f.index]))
        }
          , _ = v([]);
        return (async () => {
            b(!0);
            let f;
            c == "5" ? f = await nt(Ba()) : c == "6" && (f = await nt(Ma())),
            f && (_.value = f.data,
            sessionStorage.setItem("xosoList", JSON.stringify(f.data[0]))),
            b(!1)
        }
        )(),
        (f, N) => {
            const k = H("NavBar")
              , y = H("van-sticky");
            return n(),
            a("div", lS, [L(k, {
                class: "main",
                "left-arrow": "",
                onClickLeft: l,
                "background-color": "linear-gradient(90deg, #F95959 0%, #FF9A8E 100%)",
                title: p.value
            }, {
                default: P( () => [C(` <template #right>
				<div class="WinGo__C-head-more">
					<div @click="goPath('AllLotteryGames-XoSoRecord')">投注记录</div>
				</div>
			</template> `)]),
                _: 1
            }, 8, ["title"]), d(c) == "5" ? (n(),
            J(y, {
                key: 0,
                "offset-top": 46,
                container: g.value,
                class: "bet-container-sticky"
            }, {
                default: P( () => [t("div", cS, [L(pi, {
                    list: _.value,
                    active: u.value,
                    "onUpdate:active": N[0] || (N[0] = $ => u.value = $),
                    tabClassName: "tabs",
                    onOnClickTab: m,
                    activeClassName: "tab_active",
                    ref: "tabRefs",
                    tabItemClassName: "funtab_item"
                }, {
                    default: P( ({item: $, index: h}) => [t("div", {
                        class: G(["tab_item", {
                            tab_active: h === u.value
                        }])
                    }, [t("span", null, e(f.$t($.week)), 1), t("p", null, e($.day), 1)], 2)]),
                    _: 1
                }, 8, ["list", "active"])])]),
                _: 1
            }, 8, ["container"])) : C("v-if", !0), _.value[u.value] ? (n(),
            a("div", rS, [(n(!0),
            a(R, null, B(_.value[u.value].areInfos, ($, h) => (n(),
            a("div", {
                class: "Xoso-page-box",
                key: h
            }, [t("div", uS, e(f.$t("code" + $.areNameCode)), 1), t("div", dS, [(n(!0),
            a(R, null, B($.areIssueNos, (I, w) => (n(),
            a("div", {
                class: "item",
                key: w,
                onClick: x => r("AllLotteryGames-NewVietnam", I, _.value[u.value].day, $.areId)
            }, [I.status == 1 || I.status == 2 || I.status == 3 ? (n(),
            a("h4", gS, [q(e(f.$t("code" + I.nameCode)) + " ", 1), t("img", {
                class: "img",
                src: d(Zt)("public", "xosoCity"),
                alt: ""
            }, null, 8, mS)])) : C("v-if", !0), I.status == 1 || I.status == 2 || I.status == 3 ? (n(),
            a("div", bS, [t("div", _S, [t("img", {
                class: "img",
                src: d(Zt)("public", "ticketstar"),
                alt: ""
            }, null, 8, vS), q(e(I.issueNo), 1)]), t("p", null, e(f.$t("xosoTxt72")), 1), t("div", kS, [(n(!0),
            a(R, null, B(_.value[u.value].day.split("-"), (x, z) => (n(),
            a("div", {
                key: z
            }, e(x), 1))), 128))])])) : C("v-if", !0)], 8, pS))), 128))])]))), 128))])) : C("v-if", !0)])
        }
    }
});
const fS = V(hS, [["__scopeId", "data-v-d965c53a"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/views/home/AllLotteryGames/XoSo/index.vue"]])
  , VB = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: fS
}, Symbol.toStringTag, {
    value: "Module"
}))
  , yS = {
    class: "TeamReport__C"
}
  , $S = {
    class: "TeamReport__C-head"
}
  , TS = {
    class: "TeamReport__C-head-fixed"
}
  , CS = {
    class: "TeamReport__C-head-line1"
}
  , wS = {
    key: 0,
    class: "default"
}
  , LS = {
    key: 1,
    class: "default"
}
  , NS = {
    class: "TeamReport__C-head-line2"
}
  , zS = {
    key: 0,
    class: "default"
}
  , IS = {
    key: 1,
    class: "default"
}
  , xS = {
    class: "TeamReport__C-list"
}
  , SS = F({
    __name: "index",
    setup(s) {
        const {t: i} = bt()
          , o = st()
          , c = Xe()
          , p = () => {
            o.go(-1)
        }
          , b = v([])
          , l = v([])
          , r = {
            text: "nameCode",
            value: "value"
        }
          , g = v()
          , u = v(!1)
          , m = v(!1)
          , _ = qt({
            bettingParentType: "",
            areId: "",
            startDate: "",
            endDate: ""
        })
          , T = v()
          , f = v()
          , N = ({selectedOptions: w}) => {
            _.bettingParentType = Number(w[0].value),
            f.value = w[0].nameCode,
            T.value.getData(),
            u.value = !1
        }
          , k = v()
          , y = ({selectedOptions: w}) => {
            _.areId = Number(w[0].value),
            k.value = w[0].nameCode,
            T.value.getData(),
            m.value = !1
        }
        ;
        async function $() {
            let w = g.value.endDateValue !== "" ? `${g.value.endDateValue} 23:59:59` : "";
            _.startDate = `${_e(g.value.startDateValue).format("YYYY-MM-DD")} 23:59:59`,
            _.endDate = `${_e(w).format("YYYY-MM-DD")} 23:59:59`,
            T.value.getData()
        }
        const h = async () => {
            const w = Number(c.query.areId) | 0
              , x = await nt(Ks({
                areId: w
            }));
            l.value = I(x.data.categorys),
            l.value.unshift({
                value: "",
                nameCode: i("all")
            }),
            b.value = I(x.data.ares),
            b.value.unshift({
                value: "",
                nameCode: i("all")
            })
        }
          , I = w => w.map(z => {
            let S = {
                value: "",
                nameCode: ""
            };
            return S.value = z.value,
            S.nameCode = i("code" + z.nameCode),
            S
        }
        );
        return h(),
        (w, x) => {
            const z = H("NavBar")
              , S = H("van-icon")
              , M = H("van-picker")
              , A = H("van-popup");
            return n(),
            a("div", yS, [L(z, {
                "left-arrow": "",
                onClickLeft: p,
                "background-color": "linear-gradient(90deg, #F95959 0%, #FF9A8E 100%)",
                title: w.$t("xosoTxt73")
            }, null, 8, ["title"]), t("div", $S, [t("div", TS, [t("div", CS, [t("div", {
                onClick: x[0] || (x[0] = D => m.value = !0)
            }, [k.value ? (n(),
            a("span", wS, e(k.value), 1)) : (n(),
            a("span", LS, e(d(i)("all")), 1)), L(S, {
                name: "arrow-down"
            })])]), t("div", NS, [t("div", {
                onClick: x[1] || (x[1] = D => u.value = !0)
            }, [f.value ? (n(),
            a("span", zS, e(f.value), 1)) : (n(),
            a("span", IS, e(d(i)("all")), 1)), L(S, {
                name: "arrow-down"
            })]), C("日期选择组件"), t("div", null, [L(Pd, {
                ref_key: "calendar",
                ref: g,
                onConfirm: $
            }, null, 512)])])])]), C(" list "), t("div", xS, [(n(),
            J(Qe, null, [L(zn, {
                ref_key: "RecordComponent",
                ref: T,
                parmas: _,
                ApiFun: d(Ra),
                hasHead: !1,
                gVSs: "1"
            }, null, 8, ["parmas", "ApiFun"])], 1024))]), L(A, {
                show: u.value,
                "onUpdate:show": x[3] || (x[3] = D => u.value = D),
                round: "",
                position: "bottom"
            }, {
                default: P( () => [L(M, {
                    "columns-field-names": r,
                    columns: l.value,
                    onCancel: x[2] || (x[2] = D => u.value = !1),
                    onConfirm: N
                }, null, 8, ["columns"])]),
                _: 1
            }, 8, ["show"]), L(A, {
                show: m.value,
                "onUpdate:show": x[5] || (x[5] = D => m.value = D),
                round: "",
                position: "bottom"
            }, {
                default: P( () => [L(M, {
                    "columns-field-names": r,
                    columns: b.value,
                    onCancel: x[4] || (x[4] = D => m.value = !1),
                    onConfirm: y
                }, null, 8, ["columns"])]),
                _: 1
            }, 8, ["show"])])
        }
    }
});
const RS = V(SS, [["__scopeId", "data-v-b328b529"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/views/home/AllLotteryGames/XoSoRecord/index.vue"]])
  , UB = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: RS
}, Symbol.toStringTag, {
    value: "Module"
}))
  , GS = {
    class: "TeamReport__C"
}
  , BS = {
    style: {
        "background-color": "#f7f8ff"
    }
}
  , MS = {
    class: "TeamReport__C-list"
}
  , AS = F({
    __name: "index",
    setup(s) {
        const i = st()
          , o = () => {
            i.go(-1)
        }
          , c = v(0)
          , p = v([])
          , b = v();
        let l = i.currentRoute.value.query.areId
          , r = i.currentRoute.value.query.typeId;
        const g = qt({
            bettingParentType: "",
            startDate: "",
            endDate: "",
            areId: "",
            typeId: ""
        })
          , u = _ => {
            g.areId = _.item.areId,
            g.typeId = _.item.typeId,
            b.value.getData()
        }
        ;
        async function m() {
            let _ = JSON.parse(sessionStorage.getItem("xosoList") || "")
              , T = [];
            for (let f = 0; f < _.areInfos.length; f++)
                for (let N = 0; N < _.areInfos[f].areIssueNos.length; N++)
                    _.areInfos[f].areIssueNos[N].type == 2 && T.push({
                        areId: _.areInfos[f].areId,
                        typeId: _.areInfos[f].areIssueNos[N].code,
                        nameCode: _.areInfos[f].areIssueNos[N].nameCode
                    });
            p.value = T,
            p.value.length > 0 && (c.value = p.value.findIndex(f => f.areId == l && f.typeId == r))
        }
        return m(),
        (_, T) => {
            const f = H("NavBar")
              , N = H("van-sticky");
            return n(),
            a("div", GS, [L(f, {
                "left-arrow": "",
                onClickLeft: o,
                "background-color": "linear-gradient(90deg, #F95959 0%, #FF9A8E 100%)",
                title: _.$t("fXosoTitle")
            }, null, 8, ["title"]), L(N, {
                "offset-top": 46,
                class: "bet-container-sticky"
            }, {
                default: P( () => [t("div", BS, [L(pi, {
                    list: p.value,
                    active: c.value,
                    "onUpdate:active": T[0] || (T[0] = k => c.value = k),
                    tabClassName: "tabs",
                    activeClassName: "tab_active",
                    ref: "tabRefs",
                    tabItemClassName: "funtab_item",
                    onOnClickTab: u
                }, {
                    default: P( ({item: k, index: y}) => [t("div", {
                        class: G(["tab_item", {
                            tab_active: y === c.value
                        }])
                    }, [t("p", null, e(_.$t(`code${k.nameCode}`)), 1)], 2)]),
                    _: 1
                }, 8, ["list", "active"])])]),
                _: 1
            }), C(" list "), t("div", MS, [(n(),
            J(Qe, null, [L(zn, {
                ref_key: "RecordComponent",
                ref: b,
                parmas: g,
                ApiFun: d(Ga),
                hasHead: !1,
                gVSs: "2"
            }, null, 8, ["parmas", "ApiFun"])], 1024))])])
        }
    }
});
const PS = V(AS, [["__scopeId", "data-v-24e1bb6f"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/views/home/AllLotteryGames/XoSoRecordF/index.vue"]])
  , KB = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: PS
}, Symbol.toStringTag, {
    value: "Module"
}))
  , DS = {
    class: "header"
}
  , OS = {
    class: "l1"
}
  , qS = {
    class: "header_title"
}
  , jS = {
    key: 0,
    class: "l2"
}
  , HS = {
    class: "inputDom"
}
  , WS = ["v-model"]
  , ES = F({
    __name: "index",
    setup(s) {
        const i = st()
          , o = v(!1)
          , c = v("")
          , p = () => {
            i.push({
                name: "Casino"
            })
        }
          , b = () => {
            c.value = "",
            o.value = !1
        }
        ;
        return (l, r) => (n(),
        a("div", DS, [t("div", OS, [t("div", {
            class: "backSvg",
            onClick: p
        }), t("div", qS, e(l.$t("live")), 1), t("div", {
            class: "searchIcon",
            onClick: r[0] || (r[0] = g => o.value = !0)
        })]), o.value ? (n(),
        a("div", jS, [t("div", HS, [t("input", {
            type: "text",
            "v-model": c.value,
            placeholder: "Search games……"
        }, null, 8, WS)]), t("div", {
            class: "close",
            onClick: b
        }, "Close")])) : C("v-if", !0)]))
    }
});
const FS = V(ES, [["__scopeId", "data-v-1aca5679"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/views/home/Casino/Detail/index.vue"]])
  , XB = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: FS
}, Symbol.toStringTag, {
    value: "Module"
}))
  , VS = {
    class: "header"
}
  , US = {
    class: "l1"
}
  , KS = {
    class: "header_title"
}
  , XS = {
    key: 0,
    class: "l2"
}
  , QS = {
    class: "inputDom"
}
  , ZS = ["v-model"]
  , YS = F({
    __name: "index",
    setup(s) {
        const i = st()
          , o = v(!1)
          , c = v("")
          , p = () => {
            i.push({
                name: "Chess"
            })
        }
          , b = () => {
            c.value = "",
            o.value = !1
        }
        ;
        return (l, r) => (n(),
        a("div", VS, [t("div", US, [t("div", {
            class: "backSvg",
            onClick: p
        }), t("div", KS, e(l.$t("ChessandCards")), 1), t("div", {
            class: "searchIcon",
            onClick: r[0] || (r[0] = g => o.value = !0)
        })]), o.value ? (n(),
        a("div", XS, [t("div", QS, [t("input", {
            type: "text",
            "v-model": c.value,
            placeholder: "Search games……"
        }, null, 8, ZS)]), t("div", {
            class: "close",
            onClick: b
        }, "Close")])) : C("v-if", !0)]))
    }
});
const JS = V(YS, [["__scopeId", "data-v-5df4fc2f"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/views/home/Chess/Detail/index.vue"]])
  , QB = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: JS
}, Symbol.toStringTag, {
    value: "Module"
}))
  , tR = {
    class: "messageDetail__container content"
}
  , eR = {
    class: "messageDetail__container-wrapper"
}
  , iR = {
    class: "messageDetail__container-title"
}
  , nR = {
    class: "messageDetail__container-content"
}
  , aR = F({
    __name: "index",
    setup(s) {
        const {t: i} = bt()
          , o = Xs()
          , c = st()
          , p = v({})
          , b = ui( () => di( () => import("./messageIconNoDot-c18ddda8.js"), ["assets/js/messageIconNoDot-c18ddda8.js", "assets/js/common.modules-0de98d5d.js", "assets/js/chunk.lottie-f373a777.js", "assets/css/common-8abe0886.css", "assets/js/page-activity-546f464f.js", "assets/js/native/index-f5346cc8.js", "assets/js/en-10ed1b2c.js", "assets/css/page-activity-5e32215d.css"]))
          , l = ui( () => di( () => import("./messageGarbage-86c53f2e.js"), ["assets/js/messageGarbage-86c53f2e.js", "assets/js/common.modules-0de98d5d.js", "assets/js/chunk.lottie-f373a777.js", "assets/css/common-8abe0886.css", "assets/js/page-activity-546f464f.js", "assets/js/native/index-f5346cc8.js", "assets/js/en-10ed1b2c.js", "assets/css/page-activity-5e32215d.css"]));
        function r() {
            c.back()
        }
        function g() {
            la({
                title: i("warning"),
                message: i("warningTxt1")
            }).then( () => {
                bn({
                    messageID: p.value.messageID,
                    state: 2
                }),
                c.back()
            }
            )
        }
        return Tt(async () => {
            p.value = o.getMessagesDetail,
            p.value.state !== 1 && (await bn({
                messageID: p.value.messageID,
                state: 1
            }),
            o.setMessageDetail({
                ...p.value,
                state: 1
            }))
        }
        ),
        (u, m) => {
            const _ = H("NavBar");
            return n(),
            a("div", tR, [L(_, {
                "left-arrow": "",
                onClickLeft: r,
                title: d(i)("notificationDetails")
            }, null, 8, ["title"]), t("div", eR, [t("div", iR, [t("div", null, [t("div", null, [(n(),
            J(We(d(b)))), t("span", null, e(p.value.title), 1)]), t("span", null, e(p.value.addTime), 1)]), (n(),
            J(We(d(l)), {
                onClick: g
            }))]), t("div", nR, e(p.value.messages), 1)])])
        }
    }
});
const oR = V(aR, [["__scopeId", "data-v-e5380132"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/views/home/Messages/MessageDetail/index.vue"]])
  , ZB = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: oR
}, Symbol.toStringTag, {
    value: "Module"
}))
  , sR = {
    class: "dialog__container",
    role: "dialog",
    tabindex: "0"
}
  , lR = {
    class: "dialog__container-img"
}
  , cR = {
    alt: ""
}
  , rR = {
    class: "dialog__container-title"
}
  , uR = {
    class: "dialog__container-content"
}
  , dR = {
    class: "dialog__container-footer"
}
  , pR = F({
    __name: "HomeDialog",
    props: {
        show: {
            type: Boolean,
            default: !1
        },
        title: {
            type: String,
            default: ""
        },
        confirmText: {
            type: String,
            default: "comfirm"
        },
        showCancelBtn: {
            type: Boolean,
            default: !0
        },
        cancelText: {
            type: String,
            default: "cancel"
        },
        clickOutSide: {
            type: Boolean,
            default: !1
        },
        pathname: {
            type: String,
            default: "public"
        },
        picname: {
            type: String,
            default: "superjackpotHome"
        }
    },
    emits: ["update:show", "confirm"],
    setup(s, {emit: i}) {
        const o = s
          , {t: c} = bt();
        Mt( () => o.show, l => {
            l ? window.addEventListener("touchmove", b, {
                passive: !1
            }) : window.removeEventListener("touchmove", b)
        }
        );
        function p(l) {
            o.clickOutSide && i("update:show", !1)
        }
        const b = l => {
            o.show && l.preventDefault()
        }
        ;
        return (l, r) => {
            const g = Ot("lazy");
            return n(),
            a("div", {
                class: G(["dialog", {
                    active: s.show,
                    inactive: !s.show
                }])
            }, [t("div", sR, [t("div", lR, [he(l.$slots, "header", {}, () => [dt(t("img", cR, null, 512), [[g, d(Zt)(s.pathname, s.picname)]])], !0)]), t("div", rR, [he(l.$slots, "title", {}, () => [t("h1", null, e(d(c)(s.title)), 1)], !0)]), t("div", uR, [he(l.$slots, "content", {}, void 0, !0)]), t("div", dR, [he(l.$slots, "footer", {}, () => [s.showCancelBtn ? (n(),
            a("button", {
                key: 0,
                onClick: r[0] || (r[0] = () => {
                    i("update:show", !1)
                }
                )
            }, e(l.$t(s.cancelText)), 1)) : C("v-if", !0), t("button", {
                onClick: r[1] || (r[1] = () => {
                    i("confirm")
                }
                )
            }, e(l.$t(s.confirmText)), 1)], !0)])]), t("div", {
                class: "dialog__outside",
                onClick: p
            })], 2)
        }
    }
});
const gR = V(pR, [["__scopeId", "data-v-c0caae78"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/common/HomeDialog.vue"]]);
const mR = {}
  , bR = {
    class: "point point-flicker"
};
function _R(s, i) {
    return n(),
    a("div", bR)
}
const vR = V(mR, [["render", _R], ["__scopeId", "data-v-c10b67fb"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/common/Point.vue"]])
  , kR = s => (wt("data-v-254f4c39"),
s = s(),
Lt(),
s)
  , hR = {
    class: "dailyProfitRank"
}
  , fR = {
    class: "title"
}
  , yR = kR( () => t("div", {
    class: "driver"
}, null, -1))
  , $R = {
    class: "rank_list"
}
  , TR = {
    class: "left"
}
  , CR = ["data-img"]
  , wR = ["data-img"]
  , LR = {
    class: "info"
}
  , NR = {
    class: "tit"
}
  , zR = {
    class: "amount"
}
  , IR = F({
    __name: "index",
    setup(s) {
        const {homeState: i, getWinInfoDetail: o} = ae()
          , c = Q( () => i.rankList);
        return Tt(async () => {
            await o()
        }
        ),
        (p, b) => {
            const l = Ot("lazy");
            return n(),
            a("div", hR, [t("div", fR, e(p.$t("earningsRankingToday")), 1), yR, t("div", $R, [(n(!0),
            a(R, null, B(c.value, (r, g) => (n(),
            a("div", {
                class: "daily_item",
                key: r.nickName
            }, [t("div", TR, [t("div", {
                class: G(["avatar_img", g < 3 ? `avatar_img${g + 1}` : ""])
            }, [r.userPhoto.length > 2 ? dt((n(),
            a("img", {
                key: 0,
                "data-img": d(Zt)("home", "avatar")
            }, null, 8, CR)), [[l, r.userPhoto]]) : dt((n(),
            a("img", {
                key: 1,
                "data-img": d(Zt)("home", "avatar")
            }, null, 8, wR)), [[l, d(Ft)("main/Avatar", r.userPhoto)]])], 2), t("div", LR, [t("div", NR, e(d(xi)(r.nickName)), 1), t("div", {
                class: G(["ranking", g < 3 ? `ranking${g + 1}` : ""])
            }, "NO." + e(g + 1), 3)])]), t("div", zR, e(d(zt)(r.price)), 1)]))), 128))])])
        }
    }
});
const xR = V(IR, [["__scopeId", "data-v-254f4c39"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/Home/WhiteGoldHome/DailyProfitRank/index.vue"]])
  , SR = s => (wt("data-v-84514e8e"),
s = s(),
Lt(),
s)
  , RR = {
    class: "dailyProfitRank"
}
  , GR = {
    class: "title"
}
  , BR = SR( () => t("b", null, null, -1))
  , MR = {
    class: "dailyProfitRank__content"
}
  , AR = {
    class: "dailyProfitRank__content-topThree"
}
  , PR = ["data-img"]
  , DR = ["data-img"]
  , OR = {
    class: "dailyProfitRank__content-list"
}
  , qR = {
    class: "left-rank"
}
  , jR = ["data-img"]
  , HR = ["data-img"]
  , WR = {
    class: "middle-name"
}
  , ER = {
    class: "right-box"
}
  , FR = F({
    __name: "index",
    setup(s) {
        const {t: i} = bt()
          , {homeState: o} = ae()
          , c = {
            nickName: i("noData"),
            userPhoto: "",
            price: 0,
            time: "",
            typeName: ""
        };
        Mt( () => o.rankList, l => {
            p.value.splice(0, l.length, ...l.sort( (r, g) => g.price - r.price).slice(0, 3)),
            b.value.splice(0, l.length, ...l.sort( (r, g) => g.price - r.price).slice(3, 10))
        }
        );
        const p = v([c, c, c])
          , b = v([]);
        return (l, r) => {
            const g = Ot("lazy");
            return n(),
            a("div", RR, [t("div", GR, [BR, q(e(l.$t("earningsRankingToday")), 1)]), t("div", MR, [t("div", AR, [(n(!0),
            a(R, null, B(p.value, (u, m) => (n(),
            a("div", {
                class: "dailyProfitRank__content-topThree__item",
                key: m,
                style: ce({
                    order: m === 0 ? 2 : m === 2 ? 3 : 1,
                    top: m === 0 ? "-45px" : "-30px"
                })
            }, [t("div", {
                style: ce({
                    background: `url(${d(Ft)("images/DailyProfitRank", `border${m + 1}`)}) no-repeat center center / 100% 100%`
                })
            }, [u.userPhoto.length > 2 ? dt((n(),
            a("img", {
                key: 0,
                "data-img": d(Ft)("home", "avatar")
            }, null, 8, PR)), [[g, u.userPhoto]]) : dt((n(),
            a("img", {
                key: 1,
                "data-img": d(Ft)("home", "avatar")
            }, null, 8, DR)), [[g, d(Ft)("main/Avatar", u.userPhoto)]])], 4), t("div", null, [dt(t("img", null, null, 512), [[g, d(Ft)("images/DailyProfitRank", `crown${m + 1}`)]]), dt(t("img", null, null, 512), [[g, d(Ft)("images/DailyProfitRank", `place${m + 1}`)]])]), t("span", null, e(d(xi)(u.nickName)), 1), t("span", null, e(d(zt)(u.price)), 1)], 4))), 128))]), t("div", OR, [(n(!0),
            a(R, null, B(b.value, (u, m) => (n(),
            a("div", {
                class: "dailyProfitRank__content-list__item",
                key: m
            }, [t("span", qR, e(m + 4), 1), u.userPhoto.length > 2 ? dt((n(),
            a("img", {
                key: 0,
                "data-img": d(Ft)("home", "avatar")
            }, null, 8, jR)), [[g, u.userPhoto]]) : dt((n(),
            a("img", {
                key: 1,
                "data-img": d(Ft)("home", "avatar")
            }, null, 8, HR)), [[g, d(Ft)("main/Avatar", u.userPhoto)]]), t("span", WR, e(d(xi)(u.nickName)), 1), C(' <span class="middle-name">{{ formatString(item.nickName, 10) }}</span> '), t("span", ER, e(d(zt)(u.price)), 1)]))), 128))])])])
        }
    }
});
const VR = V(FR, [["__scopeId", "data-v-84514e8e"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/Home/DailyProfitRank/index.vue"]])
  , UR = s => (wt("data-v-b9ec896b"),
s = s(),
Lt(),
s)
  , KR = {
    class: "noticeBar__container",
    id: "noticeBar"
}
  , XR = UR( () => t("span", {
    class: "notify"
}, null, -1))
  , QR = {
    class: "noticeBar__container-body"
}
  , ZR = {
    key: 0,
    class: "noticeBar__container-body-text"
}
  , YR = F({
    __name: "index",
    setup(s) {
        const i = st()
          , o = ve()
          , c = v(null);
        ui( () => di( () => import("./noticeBarSpeaker-3c9f7167.js"), ["assets/js/noticeBarSpeaker-3c9f7167.js", "assets/js/common.modules-0de98d5d.js", "assets/js/chunk.lottie-f373a777.js", "assets/css/common-8abe0886.css", "assets/js/page-activity-546f464f.js", "assets/js/native/index-f5346cc8.js", "assets/js/en-10ed1b2c.js", "assets/css/page-activity-5e32215d.css"]));
        const p = v(o.messageList)
          , b = async () => {
            const l = await nt(ha({
                pageNo: 1,
                pageSize: 5
            }));
            if (l) {
                if (o.setMessage(l.data.list),
                p.value = l.data.list,
                !p.value.length)
                    return;
                c.value && clearInterval(c.value),
                c.value = setInterval( () => {
                    p.value.push(p.value.shift())
                }
                , 7e3)
            }
        }
        ;
        return Tt( () => {
            p.value || setTimeout( () => {
                b()
            }
            , 1e3)
        }
        ),
        (l, r) => {
            var g;
            return n(),
            a("div", KR, [XR, t("div", QR, [p.value && p.value[0] && p.value[0].siteMessage ? (n(),
            a("div", ZR, e((g = p.value[0]) == null ? void 0 : g.siteMessage), 1)) : C("v-if", !0)]), t("button", {
                onClick: r[0] || (r[0] = u => d(i).push({
                    name: "Notification"
                }))
            }, e(l.$t("more")), 1)])
        }
    }
});
const JR = V(YR, [["__scopeId", "data-v-b9ec896b"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/Home/WhiteGoldHome/NoticeBar/index.vue"]])
  , tG = {
    class: "swiper_box"
}
  , eG = ["onClick"]
  , iG = {
    key: 0,
    class: "swiper-button"
}
  , nG = F({
    __name: "index",
    props: {
        isShowButton: {
            type: Boolean,
            default: !1
        }
    },
    setup(s) {
        const {getBannerApi: i, getBanner: o} = ae()
          , c = v(0)
          , p = [Jo]
          , b = r => {
            r.activeIndex >= o.value.length ? c.value = r.activeIndex - o.value.length : c.value = r.activeIndex
        }
          , l = r => {
            r && (window.location.href = r)
        }
        ;
        return Tt(async () => {
            await i()
        }
        ),
        (r, g) => {
            const u = Ot("lazy");
            return n(),
            a("div", tG, [L(d(Yo), {
                class: "my-swipe",
                "slides-per-view": 1,
                "space-between": 20,
                onSlideChange: b,
                autoplay: {
                    delay: 5e3,
                    disableOnInteraction: !1
                },
                modules: p,
                loop: !0
            }, {
                default: P( () => [(n(!0),
                a(R, null, B(d(o), (m, _) => (n(),
                J(d(Zo), {
                    key: _
                }, {
                    default: P( () => [dt(t("img", {
                        onClick: T => l(m.url)
                    }, null, 8, eG), [[u, m.bannerUrl]])]),
                    _: 2
                }, 1024))), 128))]),
                _: 1
            }), d(o).length > 1 && s.isShowButton ? (n(),
            a("div", iG, [(n(!0),
            a(R, null, B(d(o).length, m => (n(),
            a("span", {
                key: m,
                class: G({
                    active: c.value === m - 1
                })
            }, null, 2))), 128))])) : C("v-if", !0)])
        }
    }
});
const aG = V(nG, [["__scopeId", "data-v-3ad7aed7"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/Home/Swiper/index.vue"]])
  , oG = F({
    __name: "Turntable",
    setup(s) {
        const i = st()
          , o = v()
          , c = Be()
          , p = Q( () => {
            const {getTelegramExternalLink: g, getBigTurntableLink: u} = c;
            return !g && !u ? null : g ? u ? "lottery-bottom" : "lottery-bottom2" : {
                "lottery-bottom2": u
            }
        }
        )
          , b = Q( () => ({
            "lottery-bottom2": c.getTelegramExternalLink
        }));
        function l() {
            c.getBigTurntableLink && window.open(c.getBigTurntableLink)
        }
        const r = () => {
            c.getTelegramExternalLink && window.open(c.getTelegramExternalLink)
        }
        ;
        return (g, u) => (n(),
        a(R, null, [C(" 抽奖转盘组件 "), d(c).getOpenTurntable ? (n(),
        a("div", {
            key: 0,
            class: G(["turntable-lottery trntableIcon2", p.value]),
            onClick: u[0] || (u[0] = m => d(i).push({
                name: "Turntable"
            }))
        }, null, 2)) : C("v-if", !0), C(" 大转盘组件 "), d(c).getBigTurntableLink ? (n(),
        a("div", {
            key: 1,
            ref_key: "turntableId",
            ref: o,
            class: G(["turntable turntableIcon1", b.value]),
            onClick: l
        }, null, 2)) : C("v-if", !0), C(" Telegram组件 "), d(c).getTelegramExternalLink ? (n(),
        a("div", {
            key: 2,
            class: "turntable-telegram",
            onClick: r
        })) : C("v-if", !0)], 64))
    }
});
const sG = V(oG, [["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/common/Turntable.vue"]])
  , lG = s => (wt("data-v-b3bd7e49"),
s = s(),
Lt(),
s)
  , cG = lG( () => t("svg", {
    class: "line",
    width: "1",
    height: "60",
    viewBox: "0 0 1 60",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
}, [t("line", {
    x1: "0.5",
    x2: "0.5",
    y2: "60",
    stroke: "white"
})], -1))
  , rG = ["src"]
  , uG = {
    class: "text"
}
  , dG = F({
    __name: "DownloadPWA",
    setup(s) {
        const i = ts("show-pwa-download", !0)
          , {t: o} = bt()
          , c = Be()
          , {onDown: p} = ae()
          , {isShowDwa: b} = Qs();
        return (l, r) => {
            const g = H("van-icon");
            return d(b) ? (n(),
            a("div", {
                key: 0,
                class: "btn pwa-btn",
                onClick: r[1] || (r[1] = (...u) => d(p) && d(p)(...u))
            }, [cG, L(g, {
                class: "close",
                name: "close",
                onClick: r[0] || (r[0] = Jt(u => i.value = !1, ["stop"]))
            }), t("img", {
                class: "icon",
                src: d(c).getWebIco
            }, null, 8, rG), t("div", uG, e(d(o)("addToDesktop")), 1)])) : C("v-if", !0)
        }
    }
});
const pG = V(dG, [["__scopeId", "data-v-b3bd7e49"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/common/DownloadPWA.vue"]])
  , gG = {
    class: "game_menu"
}
  , mG = {
    class: "slidebar_ske"
}
  , bG = {
    class: "game_menu_list"
}
  , _G = ["onClick"]
  , vG = F({
    __name: "index",
    setup(s) {
        const i = ve()
          , o = Ri()
          , {t: c} = bt()
          , p = v([])
          , b = v(!1)
          , l = Q( () => o.currentMenu)
          , r = Q( () => !i.getToken)
          , {getGameType: g, homeState: u} = ae()
          , m = async () => {
            b.value = !0,
            await g(),
            u.gameTypeList.forEach(f => {
                f.categoryCode === "BigAward" || f.state !== 1 || p.value.push({
                    isShow: f.state === 1,
                    title: c("code" + f.typeNameCode),
                    img: f.categoryImg,
                    key: f.categoryCode.toLocaleLowerCase()
                })
            }
            ),
            sessionStorage.setItem("gameMenu", JSON.stringify(p.value)),
            b.value = !1
        }
          , _ = f => {
            let N = r.value ? 0 : 100;
            T(400 - N),
            sessionStorage.setItem("clickedGameType", f.key),
            o.setCurrentMenu(f.key),
            o.setCurrentTitle(f.title)
        }
        ;
        function T(f) {
            window.scrollTo({
                top: f,
                behavior: "smooth"
            })
        }
        return Tt(async () => {
            var N;
            await m();
            let f = sessionStorage.getItem("clickedGameType");
            f ? (o.setCurrentMenu(f),
            o.setCurrentTitle((N = p.value.find(k => k.key === f)) == null ? void 0 : N.title)) : l.value || (o.setCurrentMenu(p.value[0].key),
            o.setCurrentTitle(p.value[0].title),
            b.value = !1)
        }
        ),
        (f, N) => {
            const k = H("van-skeleton");
            return n(),
            a("div", gG, [L(k, {
                loading: b.value
            }, {
                template: P( () => [t("div", mG, [(n(),
                a(R, null, B(8, () => t("div")), 64))])]),
                default: P( () => [t("div", bG, [(n(!0),
                a(R, null, B(p.value, y => (n(),
                a("div", {
                    class: G(["gamen_item", {
                        active: l.value === y.key
                    }]),
                    style: ce({
                        backgroundImage: `url(${y.img})`
                    }),
                    onClick: $ => _(y)
                }, [t("span", null, e(y.title), 1)], 14, _G))), 256))])]),
                _: 1
            }, 8, ["loading"])])
        }
    }
});
const kG = V(vG, [["__scopeId", "data-v-c0149d4b"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/Home/WhiteGoldHome/GameMenu/index.vue"]])
  , hG = {
    class: "other_box"
}
  , fG = ["onClick"]
  , yG = F({
    __name: "OtherGameItem",
    props: {
        gameType: {
            type: String,
            required: !0
        },
        gameList: {
            type: Array,
            required: !0
        }
    },
    emits: ["onItemClick"],
    setup(s, {emit: i}) {
        const o = s
          , c = p => {
            i("onItemClick", {
                item: p,
                key: o.gameType
            })
        }
        ;
        return (p, b) => {
            const l = Ot("lazy");
            return n(),
            a("div", hG, [(n(!0),
            a(R, null, B(p.gameList, r => (n(),
            a("div", {
                class: "other_item",
                key: r.slotsTypeID
            }, [dt(t("img", {
                onClick: g => c(r)
            }, null, 8, fG), [[l, r.vendorImg]])]))), 128))])
        }
    }
});
const $G = V(yG, [["__scopeId", "data-v-c2791131"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/Home/WhiteGoldHome/GameList/OtherGameItem.vue"]])
  , TG = {
    class: "hot_container"
}
  , CG = {
    class: "hot_container-item"
}
  , wG = ["onClick"]
  , LG = {
    key: 0,
    class: "win-odds"
}
  , NG = F({
    __name: "HotGameItem",
    props: {
        gameList: {
            type: Array,
            required: !0
        },
        gameType: {
            type: String,
            required: !0
        }
    },
    emits: ["onItemClick"],
    setup(s, {emit: i}) {
        const o = s
          , c = Be()
          , p = b => {
            i("onItemClick", {
                item: b,
                gameType: o.gameType
            })
        }
        ;
        return (b, l) => {
            const r = Ot("lazy");
            return n(),
            a("div", TG, [(n(!0),
            a(R, null, B(b.gameList, g => (n(),
            a("div", CG, [dt(t("img", {
                onClick: u => p(g)
            }, null, 8, wG), [[r, g.imgUrl || g.img]]), ["popular"].includes(b.gameType) && d(c).isShowHotGameWinOdds ? (n(),
            a("div", LG, [t("span", null, e(b.$t("winOdds")), 1), t("span", null, e(g.winOdds) + "%", 1), t("div", {
                class: "win-p",
                style: ce({
                    width: `${Math.min(g.winOdds || 0, 100)}%`
                })
            }, null, 4)])) : C("v-if", !0)]))), 256))])
        }
    }
});
const zG = V(NG, [["__scopeId", "data-v-a28fe468"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/Home/WhiteGoldHome/GameList/HotGameItem.vue"]])
  , IG = {
    class: "lottery_container"
}
  , xG = ["onClick"]
  , SG = ["src"]
  , RG = F({
    __name: "LotterySlotItem",
    props: {
        currentLottery: {
            type: String,
            required: !0
        }
    },
    setup(s) {
        const i = st()
          , {isAlowGame: o, isSassLotteryGame: c, openThirdGame: p} = ae();
        function b(u) {
            return u.reduce( (m, _) => Array.isArray(_) ? m.concat(b(_)) : m.concat(_), [])
        }
        let l = qt({
            All: [],
            XOSO: [],
            "Win Go": [{
                typeId: 30,
                class: "wingo",
                title: "Win Go 30s",
                path: "WinGo"
            }, {
                typeId: 1,
                class: "wingo",
                title: "Win Go 1Min",
                path: "WinGo"
            }, {
                typeId: 2,
                class: "wingo",
                title: "Win Go 3Min",
                path: "WinGo"
            }, {
                typeId: 3,
                class: "wingo",
                title: "Win Go 5Min",
                path: "WinGo"
            }, {
                typeId: 4,
                class: "wingo",
                title: "Win Go 10Min",
                path: "WinGo"
            }],
            "5D": [{
                typeId: 5,
                class: "d5",
                title: "5D 1Min",
                path: "5D"
            }, {
                typeId: 6,
                class: "d5",
                title: "5D 3Min",
                path: "5D"
            }, {
                typeId: 7,
                class: "d5",
                title: "5D 5Min",
                path: "5D"
            }, {
                typeId: 8,
                class: "d5",
                title: "5D 10Min",
                path: "5D"
            }],
            K3: [{
                typeId: 9,
                class: "k3",
                title: "K3 1Min",
                path: "K3"
            }, {
                typeId: 10,
                class: "k3",
                title: "K3 3Min",
                path: "K3"
            }, {
                typeId: 11,
                class: "k3",
                title: "K3 5Min",
                path: "K3"
            }, {
                typeId: 12,
                class: "k3",
                title: "K3 10Min",
                path: "K3"
            }],
            "Trx Win Go": [{
                typeId: 13,
                class: "trx",
                title: "Trx Win Go 1Min",
                path: "WinTrx"
            }, {
                typeId: 14,
                class: "trx",
                title: "Trx Win Go 3Min",
                path: "WinTrx"
            }, {
                typeId: 15,
                class: "trx",
                title: "Trx Win Go 5Min",
                path: "WinTrx"
            }, {
                typeId: 16,
                class: "trx",
                title: "Trx Win Go 10Min",
                path: "WinTrx"
            }]
        });
        const r = u => {
            if (c(u))
                return p({
                    ...u,
                    vendorCode: "ARLottery"
                });
            i.push({
                name: "AllLotteryGames-" + u.path,
                query: {
                    typeId: u.typeId,
                    id: u.id
                }
            })
        }
          , g = async () => {
            const u = await nt(Zs());
            let m = u.data.winGo || []
              , _ = u.data.k3 || []
              , T = u.data.trxWinGo || []
              , f = u.data.fiveD || [];
            for (let k = l["Win Go"].length - 1; k >= 0; k--) {
                let y = l["Win Go"][k]
                  , $ = m.find(h => y.typeId === h.typeID);
                $ ? Object.assign(y, $) : l["Win Go"].splice(k, 1)
            }
            for (let k = l.K3.length - 1; k >= 0; k--) {
                let y = l.K3[k]
                  , $ = _.find(h => y.typeId === h.typeID);
                $ ? Object.assign(y, $) : l.K3.splice(k, 1)
            }
            for (let k = l["Trx Win Go"].length - 1; k >= 0; k--) {
                let y = l["Trx Win Go"][k]
                  , $ = T.find(h => y.typeId === h.typeID);
                $ ? Object.assign(y, $) : l["Trx Win Go"].splice(k, 1)
            }
            for (let k = l["5D"].length - 1; k >= 0; k--) {
                let y = l["5D"][k]
                  , $ = f.find(h => y.typeId === h.typeID);
                $ ? Object.assign(y, $) : l["5D"].splice(k, 1)
            }
            const N = b(Object.values(l));
            l.All = N
        }
        ;
        return Tt(async () => {
            await g()
        }
        ),
        (u, m) => (n(),
        a("div", IG, [(n(!0),
        a(R, null, B(d(l)[u.currentLottery], _ => (n(),
        a("div", {
            class: G(["lotterySlotItem", _.class]),
            key: _.typeId,
            onClick: T => d(o)(_, r)
        }, [t("img", {
            src: d(Ft)("home/lottery", `${_.class}${_.typeId}`),
            alt: ""
        }, null, 8, SG), t("div", null, e(_.title), 1)], 10, xG))), 128))]))
    }
});
const GG = V(RG, [["__scopeId", "data-v-13364130"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/Home/WhiteGoldHome/GameList/LotterySlotItem.vue"]])
  , BG = {
    alt: ""
}
  , MG = F({
    __name: "ElectronicWinRate",
    setup(s) {
        const i = Be()
          , o = Q( () => i.winRate.electronicWinRateImgUrl || "")
          , c = Q( () => !!(i.winRate.isShowElectronicWinRateExternalLink && o.value))
          , p = () => {
            i.winRate.electronicWinRateExternalLink && window.open(i.winRate.electronicWinRateExternalLink)
        }
        ;
        return (b, l) => {
            const r = Ot("lazy");
            return c.value ? (n(),
            a("div", {
                key: 0,
                class: "WinRate",
                onClick: p
            }, [dt(t("img", BG, null, 512), [[r, o.value]])])) : C("v-if", !0)
        }
    }
});
const AG = V(MG, [["__scopeId", "data-v-dcf8cd53"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/Home/WhiteGoldHome/GameList/ElectronicWinRate.vue"]])
  , no = s => (wt("data-v-f52c66fe"),
s = s(),
Lt(),
s)
  , PG = {
    class: "game_container"
}
  , DG = no( () => t("div", {
    class: "slidebar_title"
}, [t("div")], -1))
  , OG = {
    class: "game_title"
}
  , qG = no( () => t("div", {
    class: "driver"
}, null, -1))
  , jG = {
    class: "slidebar_other"
}
  , HG = {
    class: "slidebar_hot"
}
  , WG = {
    class: "slidebar_lottery"
}
  , EG = F({
    __name: "index",
    setup(s) {
        const {t: i} = bt()
          , {isAlowGame: o} = ae()
          , c = Ri()
          , p = v(!1)
          , b = Q( () => c.getCurrentTitle)
          , l = Q( () => c.getCurrentMenu)
          , r = qt({})
          , g = st()
          , u = v(0)
          , {start: m, end: _, flag: T} = va()
          , f = Q( () => ["popular", "flash", "fish"].includes(l.value) ? 1 : ["sport", "chess", "video", "slot"].includes(l.value) ? 2 : l.value === "lottery" ? 3 : -1)
          , N = async () => {
            p.value = !0;
            const $ = await nt(yi())
              , h = ["slot", "video", "chess", "sport", "lottery"];
            if ($) {
                const I = Na($.data);
                for (const [w,x] of Object.entries(I)) {
                    let z = w.toLocaleLowerCase();
                    h.includes(z) ? r[z] = x.filter(S => S.state === 1) : z === "popular" ? r[z] = [...I[z].platformList, ...I[z].clicksTopList] : r[z] = x
                }
                r.lottery.unshift({
                    categoryCode: "All"
                }),
                sessionStorage.setItem("gameData", JSON.stringify(r))
            }
            p.value = !1
        }
          , k = $ => {
            o($, y)
        }
          , y = $ => {
            if (!ve().token) {
                g.push({
                    name: "login"
                });
                return
            }
            let {item: I, key: w} = $;
            ["chess", "slot"].includes(w) ? (sessionStorage.setItem("slotGamesList", JSON.stringify(r[w])),
            sessionStorage.setItem("gameType", JSON.stringify(l.value)),
            sessionStorage.setItem("clickedItem", JSON.stringify(I)),
            g.push({
                name: "AllOnlineGames"
            })) : gn({
                title: i("tips"),
                message: i("tipsPlayGame"),
                cancelButtonText: i("cancel"),
                showCancelButton: !0
            }).then(async () => {
                var M;
                m( () => {
                    gn({
                        title: "",
                        message: i("gameLoadTimeOut")
                    }).then( () => {
                        g.push({
                            path: "/"
                        })
                    }
                    )
                }
                );
                let z = {
                    gameCode: I.gameCode || I.gameID,
                    returnUrl: location.origin,
                    vendorCode: I.hasOwnProperty("vendorCode") && I.vendorCode ? I.vendorCode : Number(I.vendorId) || Number(I.slotsTypeID)
                };
                I.hasOwnProperty("vendorCode") ? z.deviceType = Si(!1) : z.phonetype = Si();
                const S = await nt(da({
                    ...z
                }));
                if (await !T.value && _(!0),
                S && !T.value)
                    if (pa())
                        ga("game", {
                            ...(S == null ? void 0 : S.data) || {},
                            gameName: $.item.slotsName || $.item.gameNameEn || ""
                        });
                    else
                        return ma || ["Wickets9", "CMD", "IM", "SaBa", "ARLottery"].includes(z.vendorCode) ? ba(S == null ? void 0 : S.data, 1) : g.push({
                            name: "game",
                            query: {
                                url: _a((M = S == null ? void 0 : S.data) == null ? void 0 : M.url),
                                vendorCode: z.vendorCode
                            }
                        });
                else
                    return
            }
            )
        }
        ;
        return N(),
        ($, h) => {
            const I = H("van-skeleton")
              , w = H("van-tab")
              , x = H("van-tabs");
            return n(),
            a("div", PG, [L(I, {
                loading: p.value
            }, {
                template: P( () => [DG]),
                default: P( () => [t("div", OG, e(b.value), 1)]),
                _: 1
            }, 8, ["loading"]), f.value === 3 ? (n(),
            J(x, {
                key: 0,
                "swipe-threshold": 4,
                class: "lottery_tabbar",
                active: u.value,
                "onUpdate:active": h[0] || (h[0] = z => u.value = z),
                type: "card",
                background: "transparent",
                ref: "tabsRef"
            }, {
                default: P( () => [(n(!0),
                a(R, null, B(r.lottery, (z, S) => (n(),
                J(w, {
                    key: S
                }, {
                    title: P( () => [t("span", null, e(z.categoryCode), 1)]),
                    _: 2
                }, 1024))), 128))]),
                _: 1
            }, 8, ["active"])) : C("v-if", !0), qG, f.value === 2 ? (n(),
            J(I, {
                key: 1,
                loading: p.value
            }, {
                template: P( () => [t("div", jG, [(n(),
                a(R, null, B(4, () => t("div")), 64))])]),
                default: P( () => [["slot"].includes(l.value) ? (n(),
                J(AG, {
                    key: 0
                })) : C("v-if", !0), L($G, {
                    gameList: r[l.value],
                    "game-type": l.value,
                    onOnItemClick: k
                }, null, 8, ["gameList", "game-type"])]),
                _: 1
            }, 8, ["loading"])) : C("v-if", !0), f.value === 1 ? (n(),
            J(I, {
                key: 2,
                loading: p.value
            }, {
                template: P( () => [t("div", HG, [(n(),
                a(R, null, B(9, () => t("div")), 64))])]),
                default: P( () => [L(zG, {
                    gameList: r[l.value],
                    "game-type": l.value,
                    onOnItemClick: k
                }, null, 8, ["gameList", "game-type"])]),
                _: 1
            }, 8, ["loading"])) : C("v-if", !0), f.value === 3 ? (n(),
            J(I, {
                key: 3,
                loading: p.value
            }, {
                template: P( () => [t("div", WG, [(n(),
                a(R, null, B(6, () => t("div")), 64))])]),
                default: P( () => [L(GG, {
                    "current-lottery": r[l.value][u.value].categoryCode,
                    onOnItemClick: k
                }, null, 8, ["current-lottery"])]),
                _: 1
            }, 8, ["loading"])) : C("v-if", !0), C(' <OtherGameItem :gameList="gameList[currentMenu]" :game-type="currentMenu" v-if="getType === 2" /> ')])
        }
    }
});
const FG = V(EG, [["__scopeId", "data-v-f52c66fe"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/Home/WhiteGoldHome/GameContainer/index.vue"]])
  , VG = {
    class: "login_tip"
}
  , UG = {
    class: "tip"
}
  , KG = {
    class: "btn_box"
}
  , XG = F({
    __name: "index",
    setup(s) {
        const i = st()
          , o = Be()
          , c = () => {
            i.push("/login")
        }
          , p = () => {
            i.push("/register")
        }
        ;
        return (b, l) => (n(),
        a("div", VG, [t("div", UG, [t("div", null, e(b.$t("homeLoginTxt1", [d(o).getProjectName])), 1), t("div", null, e(b.$t("homeLoginTxt2")), 1)]), t("div", KG, [t("div", {
            class: "login",
            onClick: c
        }, e(b.$t("login")), 1), t("div", {
            class: "register",
            onClick: p
        }, e(b.$t("register")), 1)])]))
    }
});
const QG = V(XG, [["__scopeId", "data-v-cbf8511f"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/Home/WhiteGoldHome/LoginTip/index.vue"]])
  , ao = s => (wt("data-v-64e4206b"),
s = s(),
Lt(),
s)
  , ZG = {
    class: "content"
}
  , YG = ["src"]
  , JG = {
    class: "content__right"
}
  , tB = ao( () => t("div", {
    class: "whiteGLing"
}, null, -1))
  , eB = ao( () => t("div", {
    class: "whiteGLing mb"
}, null, -1))
  , iB = {
    class: "box1"
}
  , nB = {
    class: "promptHeader"
}
  , aB = ["innerHTML"]
  , oB = {
    class: "Laundry-Con"
}
  , sB = {
    class: "Laundry-Con_tip"
}
  , lB = {
    class: "Landty-Con-tips"
}
  , cB = F({
    __name: "whiteGold2Home",
    setup(s) {
        const {onDown: i, isAppDownload: o, isAppDownloadIcon: c, showChanglong: p, projectIcon: b, isRead: l, getMessagesData: r, showPWA: g} = ae()
          , u = ve()
          , {t: m} = bt()
          , _ = st()
          , {setLoading: T} = Bi()
          , {closeLaundry: f, closePrompt: N, store: k, promptContent: y} = Ys();
        function $() {
            _.push({
                name: "Messages"
            })
        }
        const h = Q( () => !u.getToken);
        T(!1);
        const I = () => {
            f(),
            _.push({
                name: "SuperJackpot"
            })
        }
        ;
        return Tt( () => {
            r(),
            T(!1)
        }
        ),
        (w, x) => {
            const z = H("svg-icon")
              , S = H("NavBar")
              , M = H("van-dialog");
            return n(),
            a("div", ZG, [L(S, {
                backgroundColor: "#fff"
            }, {
                left: P( () => [t("img", {
                    src: d(b),
                    alt: ""
                }, null, 8, YG)]),
                right: P( () => [t("div", JG, [t("div", {
                    class: "message",
                    onClick: $
                }, [L(z, {
                    name: "notification"
                }), dt(L(vR, {
                    class: "point"
                }, null, 512), [[Yt, !d(l)]])]), d(o) ? (n(),
                J(z, {
                    key: 0,
                    onClick: Jt(d(i), ["stop"]),
                    name: "down",
                    class: "down"
                }, null, 8, ["onClick"])) : C("v-if", !0)])]),
                _: 1
            }), h.value ? (n(),
            J(QG, {
                key: 0
            })) : C("v-if", !0), C(" 头部轮播图 "), L(aG), tB, C(" 滚动通知栏 "), L(JR, {
                key: "home"
            }), eB, t("div", iB, [C(" 游戏菜单 "), L(kG), L(FG), C(" 中奖信息 "), L(VR), C(" 今日盈利排行榜 "), L(xR)]), C(" 长龙"), d(p) ? (n(),
            J(Hi, {
                key: 1
            })) : C("v-if", !0), C("下载PWA应用"), d(g) && d(c) ? (n(),
            J(pG, {
                key: 2
            })) : C("v-if", !0), L(sG), L(M, {
                show: d(k).prompt,
                "onUpdate:show": x[1] || (x[1] = A => d(k).prompt = A),
                showConfirmButton: !1
            }, {
                default: P( () => [t("div", nB, e(d(y).title), 1), t("div", {
                    class: "promptContent",
                    innerHTML: d(y).siteMessage
                }, null, 8, aB), t("div", {
                    class: "promptBtn",
                    onClick: x[0] || (x[0] = (...A) => d(N) && d(N)(...A))
                }, e(d(m)("confirm")), 1)]),
                _: 1
            }, 8, ["show"]), L(gR, {
                show: d(k).laundry,
                "onUpdate:show": x[2] || (x[2] = A => d(k).laundry = A),
                onConfirm: I,
                "show-cancel-btn": !1,
                confirmText: "OK",
                title: d(m)("congratulations")
            }, {
                content: P( () => [t("div", oB, [t("div", sB, e(d(m)("getSuper")), 1), t("div", lB, e(d(m)("getRewards")), 1)])]),
                _: 1
            }, 8, ["show", "title"])])
        }
    }
});
const rB = V(cB, [["__scopeId", "data-v-64e4206b"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/views/home/other/whiteGold2Home.vue"]])
  , YB = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: rB
}, Symbol.toStringTag, {
    value: "Module"
}));
export {GB as A, BB as B, Pd as C, gR as D, MB as E, _d as F, AB as G, PB as H, DB as I, OB as J, vd as K, qB as L, jB as M, pi as N, HB as O, WB as P, EB as Q, FB as R, VB as S, UB as T, KB as U, XB as V, QB as W, ZB as X, YB as Y, tl as a, gB as b, mB as c, bB as d, _B as e, vB as f, kB as g, hB as h, pB as i, fB as j, yB as k, $B as l, TB as m, Pi as n, CB as o, wB as p, LB as q, NB as r, zB as s, IB as t, Je as u, Js as v, bd as w, xB as x, SB as y, RB as z};
//# sourceMappingURL=page-home-82cc60cd.js.map
