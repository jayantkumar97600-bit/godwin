import {M as Q, m as a, n as t, aw as Lo, o as n, R as V, J as u, X as N, W as e, aa as y, U as S, V as B, a9 as ue, ae as R, ao as ui, C as Ct, ab as Dt, af as gt, N as vt, Y as ut, T as W, ad as q, r as v, aj as J, ac as D, ak as It, al as xt, ax as No, ay as oa, F as xi, ah as ke, I as Mt, D as ie, a7 as zo, P as Ee, ap as Zt, E as fe, az as Io, aA as xo, aB as So, ar as rn, K as Ht, aC as Go, p as fi, a0 as Ro, a2 as sa, Z as Qe, aD as Bo, aE as Ji, aF as Yt, v as _e, aG as Mo, aH as Ao, ag as la, H as re, t as Pt, Q as gn, av as he, aI as We, aJ as Ze, au as Po, aK as Do, aL as Oo, aM as ca, aN as qo, aO as jo, aP as Ho, aQ as Wo, aR as Eo, a6 as Fo} from "./common.modules-c6c5f727.js";
import {_ as F, h as de, S as Pe, i as Ft, j as di, g as Jt, A as st, k as ra, l as Si, m as Vo, n as un, o as Lt, p as Uo, q as yi, r as dn, s as Un, t as Ko, v as Xo, w as Qo, x as Zo, y as Yo, z as Jo, B as ts, a as Gi, G as De, C as Kn, L as ua, E as es, F as is, H as ns, I as pn, J as as, K as os, M as tn, O as ss, P as ls, Q as Le, R as Ne, T as Ri, U as cs, V as da, W as pa, X as mn, Y as rs, Z as us, $ as ds, a0 as ps, a1 as gs, a2 as ms, a3 as bs, a4 as _s, a5 as vs, D as Ge, a6 as Ve, a7 as ge, a8 as ye, a9 as ne, aa as ks, ab as ga, ac as ma, ad as hs, ae as ba, af as fs, ag as ys, ah as $s, ai as _a, aj as va, ak as bn, al as _n, am as Ts, an as ka, ao as Cs, ap as ha, aq as fa, ar as ws, as as vn, at as Ls, au as Ns, av as zs, aw as ya, ax as Is, ay as $a, az as xs, aA as Ss, aB as Ta, aC as Ca, aD as wa, aE as La, aF as Gs, aG as Rs, aH as Bs, aI as Ms, aJ as As, aK as Ni, aL as Ce, aM as we, aN as Xn, aO as Qn, aP as Ps, aQ as Ds, aR as Os, aS as qs, aT as Na, aU as js, aV as Hs, aW as Ws, aX as za, aY as Es, aZ as Fs, a_ as Vs, a$ as Us, u as Ks, b0 as Xs, b1 as Qs, b2 as Zs, b3 as Ys} from "./page-activity-fc618f11.js";
window.getBuildInfo = function() {
    return {
        buildTime: "2/27/2025, 7:46:43 PM",
        branch: " commitId:833835e132241b764ac1a21b6d8d710c9861a259"
    }
}
;
const Js = ["xlink:href"]
  , tl = {
    __name: "svgIcons",
    props: {
        name: {
            type: String,
            required: !0
        },
        color: {
            type: String,
            default: ""
        }
    },
    setup(s) {
        const i = s
          , o = Q( () => `#icon-${i.name}`)
          , r = Q( () => i.name ? `svg-icon icon-${i.name}` : "svg-icon");
        return (p, b) => (n(),
        a("svg", Lo({
            class: r.value
        }, p.$attrs, {
            style: {
                color: s.color
            }
        }), [t("use", {
            "xlink:href": o.value
        }, null, 8, Js)], 16))
    }
}
  , el = F(tl, [["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/common/svgIcons.vue"]])
  , il = {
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
  , nl = {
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
  , al = {
    class: "hot_container"
}
  , ol = {
    key: 0,
    class: "platform"
}
  , sl = {
    key: 0,
    class: "title"
}
  , ll = {
    class: "list"
}
  , cl = ["onClick"]
  , rl = {
    class: "item"
}
  , ul = ["src", "data-img"]
  , dl = {
    key: 0,
    class: "win-odds"
}
  , pl = {
    key: 0,
    class: "title"
}
  , gl = {
    class: "list"
}
  , ml = ["onClick"]
  , bl = {
    class: "item"
}
  , _l = ["src", "data-img"]
  , vl = {
    key: 0,
    class: "win-odds"
}
  , kl = V({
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
        const {platformList: o, clicksTopList: r} = s
          , {homeState: p} = de()
          , b = Q( () => JSON.parse(JSON.stringify(p.allGameList)))
          , l = ui( () => di( () => import("./gameHot-c80d3a6b.js"), ["assets/js/gameHot-c80d3a6b.js", "assets/js/common.modules-c6c5f727.js", "assets/js/chunk.lottie-fad989cc.js", "assets/css/common-8abe0886.css", "assets/js/page-activity-fc618f11.js", "assets/js/native/index-ece25e7a.js", "assets/js/en-c7ece975.js", "assets/css/page-activity-11e65f6d.css"]))
          , c = ui( () => di( () => import("./gameRec-45fde406.js"), ["assets/js/gameRec-45fde406.js", "assets/js/common.modules-c6c5f727.js", "assets/js/chunk.lottie-fad989cc.js", "assets/css/common-8abe0886.css", "assets/js/page-activity-fc618f11.js", "assets/js/native/index-ece25e7a.js", "assets/js/en-c7ece975.js", "assets/css/page-activity-11e65f6d.css"]))
          , g = ui( () => di( () => import("./noticeBarHot-c4e4d778.js"), ["assets/js/noticeBarHot-c4e4d778.js", "assets/js/common.modules-c6c5f727.js", "assets/js/chunk.lottie-fad989cc.js", "assets/css/common-8abe0886.css", "assets/js/page-activity-fc618f11.js", "assets/js/native/index-ece25e7a.js", "assets/js/en-c7ece975.js", "assets/css/page-activity-11e65f6d.css"]));
        let d = o
          , m = r;
        o || (d = b.value.popular.platformList,
        m = b.value.popular.clicksTopList);
        const _ = Pe()
          , k = $ => {
            i("onItemClick", $)
        }
        ;
        return ($, L) => {
            var f, T;
            return n(),
            a("div", al, [((f = u(d)) == null ? void 0 : f.length) > 0 && !$.isAll ? (n(),
            a("div", ol, [$.isAll ? y("v-if", !0) : (n(),
            a("div", sl, [N(u(c), {
                class: "gameRec"
            }), t("span", null, e($.$t("platRecom")), 1)])), t("div", ll, [(n(!0),
            a(S, null, B(u(d), C => (n(),
            a("div", {
                key: C.vendorId,
                onClick: h => k(C)
            }, [t("div", rl, [N(u(l), {
                class: "hot_bage"
            }), t("img", {
                src: C.imgUrl,
                alt: "",
                "data-img": u(Ft)("images", "avatar")
            }, null, 8, ul)]), u(_).isShowHotGameWinOdds ? (n(),
            a("div", dl, [t("span", null, e($.$t("winOdds")), 1), t("span", null, e(C.winOdds) + "%", 1), t("div", {
                class: "win-p",
                style: ue({
                    width: `${Math.min(C.winOdds, 100)}%`
                })
            }, null, 4)])) : y("v-if", !0)], 8, cl))), 128))])])) : y("v-if", !0), ((T = u(d)) == null ? void 0 : T.length) > 0 ? (n(),
            a("div", {
                key: 1,
                class: R(["popular", {
                    pupularAll: $.isAll
                }])
            }, [$.isAll ? y("v-if", !0) : (n(),
            a("div", pl, [N(u(g), {
                class: "hotGames"
            }), t("span", null, e($.$t("hot")), 1)])), t("div", gl, [(n(!0),
            a(S, null, B(u(m), C => (n(),
            a("div", {
                key: C.vendorId,
                onClick: h => k(C)
            }, [t("div", bl, [t("img", {
                src: C.imgUrl,
                alt: "",
                "data-img": u(Ft)("images", "avatar")
            }, null, 8, _l)]), u(_).isShowHotGameWinOdds ? (n(),
            a("div", vl, [t("span", null, e($.$t("winOdds")), 1), t("span", null, e(C.winOdds) + "%", 1), t("div", {
                class: "win-p",
                style: ue({
                    width: `${Math.min(C.winOdds, 100)}%`
                })
            }, null, 4)])) : y("v-if", !0)], 8, ml))), 128))])], 2)) : y("v-if", !0)])
        }
    }
});
const hl = F(kl, [["__scopeId", "data-v-d06787cb"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/Home/RedHome/GameList/HotGameItem.vue"]])
  , fl = ["onClick"]
  , yl = V({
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
          , r = Q( () => o.isAll ? o.gameData : o.gameData.length > 8 ? o.gameData.slice(0, 8) : o.gameData)
          , p = b => {
            i("onItemClick", b)
        }
        ;
        return Ct( () => {}
        ),
        (b, l) => {
            const c = Dt("lazy");
            return n(),
            a("div", {
                class: R(["mselimdem_goagame_container", {
                    all_game: b.isAll
                }])
            }, [(n(!0),
            a(S, null, B(r.value, g => (n(),
            a("div", {
                class: R(["onlineGamesItem", b.gameType]),
                key: g.gameID,
                onClick: d => p(g)
            }, [gt((n(),
            a("img", {
                class: R(b.gameType === "fish" ? "fish_img" : "min_game_img"),
                key: g.gameID
            }, null, 2)), [[c, g.img]])], 10, fl))), 128))], 2)
        }
    }
});
const $l = F(yl, [["__scopeId", "data-v-860d7030"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/Home/RedHome/GameList/OnlineGamesItem.vue"]])
  , Tl = {
    class: "lottery_container"
}
  , Cl = ["onClick"]
  , wl = V({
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
        const {isAlowGame: i, openThirdGame: o, isSassLotteryGame: r} = de()
          , {t: p} = vt()
          , b = ut()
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
          , c = m => {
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
          , d = m => {
            if (r(m))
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
            const k = Dt("lazy");
            return n(),
            a("div", Tl, [(n(!0),
            a(S, null, B(m.gameData, $ => (n(),
            a("div", {
                class: "lotterySlotItem",
                key: $.id,
                onClick: L => u(i)($, d)
            }, [gt(t("img", null, null, 512), [[k, $.categoryImg]]), t("span", null, e(l($.categoryCode)), 1), t("h4", null, [t("div", null, e(c($.categoryCode)[0]), 1), t("div", null, e(c($.categoryCode)[1]), 1)])], 8, Cl))), 128))])
        }
    }
});
const Ll = F(wl, [["__scopeId", "data-v-acaadf81"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/Home/RedHome/GameList/LotterySlotItem.vue"]])
  , Nl = {
    class: "lotterySlotItem__container"
}
  , zl = {
    class: "title"
}
  , Il = {
    class: "tit"
}
  , xl = {
    class: "game_img"
}
  , Sl = V({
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
        const {t: i} = vt()
          , o = {
            sport: i("sport"),
            video: i("live"),
            chess: i("chess")
        };
        return (r, p) => {
            const b = Dt("lazy");
            return n(),
            a("div", Nl, [t("div", zl, [t("div", Il, e(o[r.gameType]), 1), y(' <div class="desc">{{ getArrayKey(rootConfig.gameAllName, info.slotsTypeID) }}</div> ')]), gt(t("img", xl, null, 512), [[b, r.info.vendorImg]])])
        }
    }
});
const Gl = F(Sl, [["__scopeId", "data-v-1153e4fd"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/Home/RedHome/GameList/OtherGameItem.vue"]])
  , Rl = ["onClick"]
  , Bl = {
    class: "gameImg"
}
  , Ml = V({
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
          , r = Q( () => o.isAll ? o.gameData : o.gameData.slice(0, 6))
          , p = b => {
            i("handleOpenGame", b, "slot")
        }
        ;
        return Ct( () => {}
        ),
        (b, l) => {
            const c = Dt("lazy");
            return n(),
            a("div", {
                class: R(["onlineGamesItem__container", {
                    allGame: s.isAll
                }])
            }, [(n(!0),
            a(S, null, B(r.value, g => (n(),
            a("div", {
                key: g.slotsTypeID,
                class: "item",
                onClick: d => p(g)
            }, [gt(t("img", Bl, null, 512), [[c, g.vendorImg]]), y(' <van-image :src="getIcons(`home/dianzi/onlineSlot`, item.slotsName)" class="slot_img">\n				<template v-slot:error>加载失败</template>\n			</van-image> ')], 8, Rl))), 128))], 2)
        }
    }
});
const Al = F(Ml, [["__scopeId", "data-v-54337c48"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/Home/RedHome/GameList/ElectronicItem.vue"]])
  , Pl = {
    alt: ""
}
  , Dl = V({
    __name: "ElectronicWinRate",
    setup(s) {
        const i = Pe()
          , o = Q( () => i.winRate.electronicWinRateImgUrl || "")
          , r = Q( () => !!(i.winRate.isShowElectronicWinRateExternalLink && o.value))
          , p = () => {
            i.winRate.electronicWinRateExternalLink && window.open(i.winRate.electronicWinRateExternalLink)
        }
        ;
        return (b, l) => {
            const c = Dt("lazy");
            return r.value ? (n(),
            a("div", {
                key: 0,
                class: "WinRate",
                onClick: p
            }, [gt(t("img", Pl, null, 512), [[c, o.value]])])) : y("v-if", !0)
        }
    }
});
const Ia = F(Dl, [["__scopeId", "data-v-0d36c546"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/Home/RedHome/GameList/ElectronicWinRate.vue"]])
  , Ol = {
    class: "slot_list"
}
  , ql = {
    class: "slot_title"
}
  , jl = {
    class: "slot_img_box"
}
  , Hl = ["onClick"]
  , Wl = ["onClick"]
  , El = V({
    __name: "index",
    setup(s) {
        const i = ut()
          , {getSlotList: o, homeState: r, onItemClick: p} = de()
          , b = c => c.indexOf("_") === -1 ? c : c.split("_")[0]
          , l = c => {
            const g = r.allGameList.slot.find(d => d.slotsName === c.vendorCode);
            sessionStorage.setItem("slotGamesList", JSON.stringify(r.allGameList.slot)),
            sessionStorage.setItem("gameType", JSON.stringify("slot")),
            sessionStorage.setItem("clickedItem", JSON.stringify(g)),
            i.push({
                name: "AllOnlineGames"
            })
        }
        ;
        return o(),
        (c, g) => {
            const d = W("svg-icon")
              , m = Dt("lazy");
            return n(),
            a("div", Ol, [N(Ia), (n(!0),
            a(S, null, B(u(r).slotsGame, _ => (n(),
            a("div", {
                class: "slot_item",
                key: _.vendorCode
            }, [t("div", ql, [y(`				<img :src="getIcons('home/slots', item.vendorCode)" alt="" />`), N(d, {
                name: _.vendorCode
            }, null, 8, ["name"]), q(" " + e(b(_.vendorCode).replace("G9", "9G")) + e(c.$t("electric")), 1)]), t("div", jl, [(n(!0),
            a(S, null, B(_.childList.slice(0, 6), k => gt((n(),
            a("img", {
                key: k.gameID + _.vendorCode,
                onClick: $ => u(p)(k)
            }, null, 8, Hl)), [[m, k.img]])), 128))]), t("div", {
                class: "all_slot",
                onClick: () => l(_)
            }, e(c.$t("allGame")), 9, Wl)]))), 128))])
        }
    }
});
const Fl = F(El, [["__scopeId", "data-v-1b7d97f8"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/Home/Electronic/Slot/index.vue"]])
  , $i = s => (It("data-v-df3cc798"),
s = s(),
xt(),
s)
  , Vl = $i( () => t("div", {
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
  , Ul = $i( () => t("div", {
    class: "skeleton_other"
}, [t("div"), t("div"), t("div"), t("div")], -1))
  , Kl = {
    class: "otherGame"
}
  , Xl = $i( () => t("div", {
    class: "skeleton_slot"
}, [t("div"), t("div"), t("div"), t("div"), t("div"), t("div")], -1))
  , Ql = $i( () => t("div", {
    class: "skeleton_other"
}, [t("div"), t("div"), t("div"), t("div")], -1))
  , Zl = $i( () => t("div", {
    class: "skeleton_flash"
}, [t("div"), t("div"), t("div"), t("div"), t("div"), t("div"), t("div"), t("div")], -1))
  , Yl = ["src"]
  , Jl = V({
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
          , o = ut()
          , r = v(!0)
          , p = Q( () => o.currentRoute.value.name !== "AllGames")
          , {onItemClick: b, getAllGame: l, homeState: c} = de()
          , g = Q( () => JSON.parse(JSON.stringify(c.allGameList)))
          , d = Q( () => i.currentGame === "popular" ? 1 : ["sport", "chess", "video"].includes(i.currentGame) ? 2 : i.currentGame === "lottery" ? 3 : i.currentGame === "slot" ? 4 : i.currentGame === "flash" || i.currentGame === "fish" ? 5 : -1)
          , m = async () => {
            var f, T;
            await l(),
            g.value.popular = [(f = c.allGameList) == null ? void 0 : f.popular.platformList, (T = c.allGameList) == null ? void 0 : T.popular.clicksTopList],
            r.value = !1
        }
          , _ = () => {
            o.push({
                name: "AllGames",
                query: {
                    type: i.currentGame
                }
            })
        }
          , k = Q( () => g.value[i.currentGame].length < 1 ? [] : g.value[i.currentGame][0] || [])
          , $ = Q( () => g.value[i.currentGame].length < 1 ? [] : i.isAll ? g.value[i.currentGame][1] || [] : g.value[i.currentGame][1].slice(0, 9) || [])
          , L = async (f, T) => {
            ["chess", "slot"].includes(T) ? (sessionStorage.setItem("slotGamesList", JSON.stringify(g.value[i.currentGame])),
            sessionStorage.setItem("gameType", JSON.stringify(i.currentGame)),
            sessionStorage.setItem("clickedItem", JSON.stringify(f)),
            o.push({
                name: "AllOnlineGames"
            })) : b(f)
        }
        ;
        return m(),
        (f, T) => {
            const C = W("van-skeleton");
            return n(),
            a("div", {
                class: R(["gameListGrid__container", {
                    all_container: s.isAll
                }])
            }, [s.currentGame === "popular" ? (n(),
            J(C, {
                key: 0,
                loading: r.value
            }, {
                template: D( () => [Vl]),
                default: D( () => [N(hl, {
                    platformList: k.value,
                    clicksTopList: $.value,
                    onOnItemClick: u(b),
                    isAll: s.isAll
                }, null, 8, ["platformList", "clicksTopList", "onOnItemClick", "isAll"])]),
                _: 1
            }, 8, ["loading"])) : y("v-if", !0), d.value === 2 ? (n(),
            J(C, {
                key: 1,
                loading: r.value
            }, {
                template: D( () => [Ul]),
                default: D( () => [t("div", Kl, [(n(!0),
                a(S, null, B(g.value[s.currentGame], (h, I) => (n(),
                J(Gl, {
                    key: I,
                    info: h,
                    gameType: s.currentGame,
                    isAll: s.isAll,
                    onClick: w => L(h, s.currentGame)
                }, null, 8, ["info", "gameType", "isAll", "onClick"]))), 128))])]),
                _: 1
            }, 8, ["loading"])) : y("v-if", !0), d.value === 4 ? (n(),
            J(C, {
                key: 2,
                loading: r.value
            }, {
                template: D( () => [Xl]),
                default: D( () => [s.isAll ? y("v-if", !0) : (n(),
                J(Ia, {
                    key: 0
                })), p.value ? (n(),
                J(Al, {
                    key: 1,
                    gameData: g.value[s.currentGame],
                    isAll: s.isAll,
                    onHandleOpenGame: L
                }, null, 8, ["gameData", "isAll"])) : (n(),
                J(Fl, {
                    key: 2
                }))]),
                _: 1
            }, 8, ["loading"])) : y("v-if", !0), d.value === 3 ? (n(),
            J(C, {
                key: 3,
                loading: r.value
            }, {
                template: D( () => [Ql]),
                default: D( () => [N(Ll, {
                    gameData: g.value[s.currentGame],
                    isAll: s.isAll
                }, null, 8, ["gameData", "isAll"])]),
                _: 1
            }, 8, ["loading"])) : y("v-if", !0), y(" 小游戏、捕鱼 "), d.value === 5 ? (n(),
            J(C, {
                key: 4,
                loading: r.value
            }, {
                template: D( () => [Zl]),
                default: D( () => [N($l, {
                    gameData: g.value[s.currentGame],
                    gameType: s.currentGame,
                    isAll: s.isAll,
                    onOnItemClick: u(b)
                }, null, 8, ["gameData", "gameType", "isAll", "onOnItemClick"])]),
                _: 1
            }, 8, ["loading"])) : y("v-if", !0), s.isAll ? y("v-if", !0) : (n(),
            a("button", {
                key: 5,
                onClick: _,
                class: "look_all"
            }, [t("img", {
                src: u(Jt)("home", "all"),
                alt: ""
            }, null, 8, Yl), q(" " + e(f.$t("viewAll")), 1)]))], 2)
        }
    }
});
const tc = F(Jl, [["__scopeId", "data-v-df3cc798"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/Home/RedHome/GameList/GameListGrid.vue"]])
  , ec = {
    class: "gamesList__container"
}
  , ic = {
    class: "gamesList__container-title"
}
  , nc = V({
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
        a("div", ec, [t("div", ic, e(i.title), 1), N(tc, {
            currentGame: i.gameType,
            isAll: !0
        }, null, 8, ["currentGame"])]))
    }
});
const ac = F(nc, [["__scopeId", "data-v-e4c17073"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/Home/RedHome/AllGames/GameList.vue"]])
  , xa = Symbol();
var Sa = (s, i) => {
    const o = s.__vccOpts || s;
    for (const [r,p] of i)
        o[r] = p;
    return o
}
;
const oc = V({
    name: "FunTabItem",
    props: {
        title: String,
        name: [String, Number],
        badge: [String, Number]
    },
    setup(s) {
        const i = No(xa)
          , o = v()
          , r = Q( () => (i == null ? void 0 : i.activeValue.value) === s.name ? {
            color: i == null ? void 0 : i.activeColor.value
        } : {})
          , p = () => {
            i == null || i.setActiveValue(s.name)
        }
          , b = {
            name: oa(s, "name"),
            el: o
        };
        return Ct( () => {
            var l;
            (l = i.addItem) == null || l.call(i, b)
        }
        ),
        xi( () => {
            var l;
            (l = i.removeItem) == null || l.call(i, b)
        }
        ),
        {
            el: o,
            style: r,
            handleClick: p
        }
    }
})
  , sc = {
    class: "fun-tab-item__wrap"
}
  , lc = {
    class: "fun-tab-item__label"
}
  , cc = {
    key: 0,
    class: "fun-tab-item__badge"
};
function rc(s, i, o, r, p, b) {
    return n(),
    a("div", {
        ref: "el",
        style: ue(s.style),
        class: "fun-tab-item",
        onClick: i[0] || (i[0] = (...l) => s.handleClick && s.handleClick(...l))
    }, [t("div", sc, [ke(s.$slots, "icon"), t("div", lc, [ke(s.$slots, "default", {}, () => [q(e(s.title), 1)])]), s.badge ? (n(),
    a("div", cc, e(s.badge), 1)) : y("v-if", !0)])], 4)
}
var Ga = Sa(oc, [["render", rc], ["__file", "/Users/scoutyin/Documents/ScoutYin/fun-tab/src/tab-item.vue"]]);
const en = window;
function uc() {
    let s = 0;
    const i = ["webkit", "moz"];
    for (let o = 0; o < i.length && !window.requestAnimationFrame; ++o)
        window.requestAnimationFrame = en[i[o] + "RequestAnimationFrame"],
        window.cancelAnimationFrame = en[i[o] + "CancelAnimationFrame"] || en[i[o] + "CancelRequestAnimationFrame"];
    window.requestAnimationFrame || (window.requestAnimationFrame = function(o) {
        const r = Date.now()
          , p = r - s
          , b = Math.max(0, 16.7 - p)
          , l = window.setTimeout(function() {
            o(p)
        }, b);
        return s = r + b,
        l
    }
    ),
    window.cancelAnimationFrame || (window.cancelAnimationFrame = function(o) {
        clearTimeout(o)
    }
    )
}
const dc = V({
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
        let r = null;
        const p = []
          , b = v()
          , l = v()
          , c = v(s.modelValue)
          , g = v(0)
          , d = v(0)
          , m = v(0)
          , _ = v(0)
          , k = v(0)
          , $ = v(!1)
          , L = v(!1)
          , f = v(0)
          , T = v(0)
          , C = v(0)
          , h = v(0)
          , I = v(0)
          , w = v(0)
          , x = v(16.7)
          , z = v(0)
          , G = v(0)
          , M = v(0)
          , A = v(.001)
          , P = v(.001)
          , H = Q( () => {
            const O = L.value && !$.value ? s.reBoundingDuration : 0;
            return {
                transitionTimingFunction: L.value ? "cubic-bezier(0.25, 0.46, 0.45, 0.94)" : "cubic-bezier(0.1, 0.57, 0.1, 1)",
                transitionDuration: `${O}ms`,
                transform: `translate3d(${f.value}px, 0px, 0px)`
            }
        }
        )
          , X = Q( () => ({
            transition: "all 300ms",
            width: `${d.value}px`,
            height: `${s.lineHeight}px`,
            transform: `translate3d(${g.value}px, 0, 0)`,
            backgroundColor: s.activeColor
        }))
          , at = Q( () => h.value <= T.value);
        Mt( () => s.modelValue, O => {
            c.value = O,
            ct()
        }
        );
        const ct = () => {
            r || (r = new Promise(O => {
                ie( () => {
                    Rt(),
                    O(),
                    r = null
                }
                )
            }
            ))
        }
          , it = O => {
            c.value = O,
            i("update:modelValue", O),
            i("change", O)
        }
          , ot = O => {
            p.push(O),
            ct()
        }
          , Y = O => {
            const nt = p.findIndex(ft => ft.name === O.name);
            nt !== -1 && (p.splice(nt, 1),
            ct())
        }
          , dt = {
            activeValue: c,
            activeColor: oa(s, "activeColor"),
            addItem: ot,
            removeItem: Y,
            setActiveValue: it
        };
        zo(xa, dt);
        const Rt = () => {
            var O, nt;
            m.value = ((O = b.value) == null ? void 0 : O.offsetWidth) || 0,
            _.value = ((nt = l.value) == null ? void 0 : nt.offsetWidth) - m.value,
            Tt(),
            yt()
        }
          , Ot = () => (L.value = !1,
        f.value > 0 ? (L.value = !0,
        f.value = 0) : f.value < -_.value && (L.value = !0,
        f.value = -_.value),
        L.value)
          , bt = () => {
            at.value ? f.value <= 0 && f.value + _.value > 0 || f.value > 0 ? f.value += h.value - C.value : f.value + _.value <= 0 && (f.value += s.additionalX * (h.value - C.value) / (m.value + Math.abs(f.value + _.value))) : f.value >= 0 ? f.value += s.additionalX * (h.value - C.value) / (m.value + f.value) : (f.value <= 0 && f.value + _.value >= 0 || f.value + _.value <= 0) && (f.value += h.value - C.value),
            C.value = h.value
        }
          , qt = () => {
            if (G.value = Date.now(),
            x.value = G.value - z.value,
            at.value ? f.value <= -_.value ? (P.value *= (s.reBoundExponent + Math.abs(f.value + _.value)) / s.reBoundExponent,
            k.value = Math.min(k.value - P.value, 0)) : k.value = Math.min(k.value - P.value * x.value, 0) : f.value >= 0 ? (P.value *= (s.reBoundExponent + f.value) / s.reBoundExponent,
            k.value = Math.max(k.value - P.value, 0)) : k.value = Math.max(k.value - P.value * x.value, 0),
            f.value += k.value * x.value / 2,
            Math.abs(k.value) <= A.value) {
                Ot();
                return
            }
            z.value = G.value,
            M.value = requestAnimationFrame(qt)
        }
          , Vt = () => {
            if (!p.length)
                return;
            const O = p.find(nt => nt.name.value === c.value);
            return O && O.el.value
        }
          , yt = () => {
            const O = Vt();
            if (!O)
                return;
            const nt = O.offsetWidth
              , ft = O.offsetLeft
              , {lineWidth: Bt} = s;
            Bt === "auto" ? d.value = nt : Bt < 1 ? d.value = nt * Bt : d.value = Bt,
            g.value = ft + (nt - d.value) / 2
        }
          , Tt = () => {
            const O = Vt();
            if (!O)
                return;
            const nt = O.offsetLeft
              , ft = (m.value - O.offsetWidth) / 2;
            let Bt = 0;
            const ve = Math.abs(f.value);
            nt <= ve + ft ? Bt = ft - (nt + f.value) : Bt = -(nt - ve - ft);
            let ae = Bt + f.value;
            ae > 0 && (ae = 0),
            ae < -_.value && (ae = -_.value),
            L.value = !0,
            f.value = ae
        }
          , wt = O => {
            O.stopPropagation(),
            cancelAnimationFrame(M.value),
            C.value = O.touches[0].clientX
        }
          , $t = O => {
            _.value <= 0 || (O.preventDefault(),
            O.stopPropagation(),
            $.value = !0,
            I.value = w.value,
            T.value = C.value,
            h.value = O.touches[0].clientX,
            bt(),
            w.value = O.timeStamp)
        }
          , lt = O => {
            if ($.value = !1,
            Ot())
                cancelAnimationFrame(M.value);
            else {
                let nt = O.timeStamp - w.value
                  , ft = w.value - I.value;
                if (ft = ft > 0 ? ft : 8,
                nt > 100)
                    return;
                k.value = (C.value - T.value) / ft,
                P.value = k.value / s.inertialDuration,
                z.value = Date.now(),
                M.value = requestAnimationFrame(qt)
            }
        }
          , Z = () => {
            const O = b.value;
            O.addEventListener("touchstart", wt, !1),
            O.addEventListener("touchmove", $t, !1),
            O.addEventListener("touchend", lt, !1)
        }
          , tt = () => {
            const O = b.value;
            O.removeEventListener("touchstart", wt),
            O.removeEventListener("touchmove", $t),
            O.removeEventListener("touchend", lt)
        }
        ;
        return Ct( () => {
            uc(),
            Z(),
            ct()
        }
        ),
        Ee( () => {
            tt()
        }
        ),
        o({
            resize: Rt
        }),
        {
            viewAreaRef: b,
            listRef: l,
            activeValue: c,
            lineOffset: g,
            activeLineWidth: d,
            viewAreaWidth: m,
            offsetX: _,
            speed: k,
            touching: $,
            reBounding: L,
            translateX: f,
            startX: T,
            lastX: C,
            currentX: h,
            startMoveTime: I,
            endMoveTime: w,
            frameTime: x,
            frameStartTime: z,
            frameEndTime: G,
            inertiaFrame: M,
            zeroSpeed: A,
            acceleration: P,
            listStyle: H,
            activeBarStyle: X,
            isMoveLeft: at
        }
    }
})
  , pc = {
    ref: "viewAreaRef",
    class: "fun-tabs"
};
function gc(s, i, o, r, p, b) {
    return n(),
    a("div", pc, [t("div", {
        ref: "listRef",
        style: ue(s.listStyle),
        class: "fun-tabs__tab-list"
    }, [ke(s.$slots, "default"), t("div", {
        style: ue(s.activeBarStyle),
        class: "fun-tabs__active-line"
    }, null, 4)], 4)], 512)
}
var Ra = Sa(dc, [["render", gc], ["__file", "/Users/scoutyin/Documents/ScoutYin/fun-tab/src/tabs.vue"]]);
const mc = V({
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
        const r = s
          , p = v()
          , b = v(0)
          , l = (c, g) => {
            o("update:active", b.value),
            o("onClickTab", {
                item: c,
                index: g
            })
        }
        ;
        return Mt( () => r.active, c => {
            b.value = c
        }
        ),
        i({
            funtabRef: p
        }),
        (c, g) => (n(),
        J(u(Ra), {
            modelValue: b.value,
            "onUpdate:modelValue": g[0] || (g[0] = d => b.value = d),
            class: R(c.tabClassName),
            lineWidth: "0",
            ref_key: "funtabRef",
            ref: p
        }, {
            default: D( () => [(n(!0),
            a(S, null, B(c.list, (d, m) => gt((n(),
            J(u(Ga), {
                name: m,
                key: m,
                class: R([c.tabItemClassName, {
                    activeClassName: c.active === m
                }]),
                onClick: _ => l(d, m)
            }, {
                default: D( () => [ke(c.$slots, "default", {
                    item: d,
                    index: m
                })]),
                _: 2
            }, 1032, ["name", "class", "onClick"])), [[Zt, d.isShow !== void 0 ? d.isShow : !0]])), 128))]),
            _: 3
        }, 8, ["modelValue", "class"]))
    }
})
  , pi = F(mc, [["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/FunTab/NavBar.vue"]])
  , bc = {
    class: "allGames__container"
}
  , _c = V({
    __name: "index",
    setup(s) {
        const {homeState: i, getGameType: o, getAllGame: r} = de()
          , p = v(0)
          , b = v(null)
          , l = v()
          , c = ut()
          , {t: g} = vt()
          , d = v([])
          , m = v({});
        function _() {
            c.go(-1)
        }
        const k = Q( () => d.value[p.value]);
        Ct( () => {
            $()
        }
        ),
        fe( () => {
            $()
        }
        );
        const $ = async () => {
            var f, T;
            !i.gameTypeList.length && await o(),
            !i.allGameList && await r(),
            d.value = [],
            i.gameTypeList.forEach(C => {
                C.categoryCode === "BigAward" || C.state !== 1 || d.value.push({
                    isShow: C.state === 1,
                    title: g("code" + C.typeNameCode),
                    img: C.categoryImg,
                    key: C.categoryCode.toLocaleLowerCase()
                })
            }
            ),
            m.value = i.allGameList || {},
            m.value.popular = [(f = m.value) == null ? void 0 : f.popular.platformList, (T = m.value) == null ? void 0 : T.popular.clicksTopList];
            const L = c.currentRoute.value.query.type || "";
            p.value = d.value.findIndex(C => C.key + "" === L) || 0
        }
        ;
        return (L, f) => {
            const T = W("NavBar")
              , C = W("van-sticky")
              , h = Dt("lazy");
            return n(),
            a("div", bc, [N(T, {
                title: L.$t("all"),
                "left-arrow": "",
                onClickLeft: _
            }, null, 8, ["title"]), N(C, {
                class: "alGames__container-sticky"
            }, {
                default: D( () => [N(pi, {
                    list: d.value,
                    active: p.value,
                    "onUpdate:active": f[0] || (f[0] = I => p.value = I),
                    tabClassName: "tabs",
                    activeClassName: "tab_active",
                    ref_key: "tabRefs",
                    ref: l
                }, {
                    default: D( ({item: I, index: w}) => [I.isShow ? (n(),
                    a("div", {
                        key: 0,
                        class: R(["tab_item", {
                            tab_active: w === p.value
                        }])
                    }, [gt(t("img", null, null, 512), [[h, I.img]]), t("span", null, e(I.title), 1)], 2)) : y("v-if", !0)]),
                    _: 1
                }, 8, ["list", "active"])]),
                _: 1
            }), t("div", {
                class: "allGames__container-list",
                ref_key: "allGamesContainer",
                ref: b
            }, [d.value.length > 0 ? (n(),
            J(ac, {
                key: 0,
                gameType: k.value.key,
                title: k.value.title,
                gameData: m.value[k.value.key]
            }, null, 8, ["gameType", "title", "gameData"])) : y("v-if", !0)], 512)])
        }
    }
});
const vc = F(_c, [["__scopeId", "data-v-0a9bf0c5"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/views/home/AllGames/index.vue"]])
  , rB = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: vc
}, Symbol.toStringTag, {
    value: "Module"
}))
  , kc = {
    class: "lotteryGamesList__container"
}
  , hc = {
    alt: ""
}
  , fc = {
    class: "lotteryGamesList__container-item__time"
}
  , yc = V({
    __name: "index",
    props: {
        gamesList: {
            type: Object,
            default: () => {}
        }
    },
    setup(s) {
        const i = ut();
        function o() {
            i.push({
                name: "AllLotteryGames-VietnamLottery"
            })
        }
        return (r, p) => {
            const b = Dt("lazy");
            return n(),
            a("div", kc, [t("div", {
                class: "lotteryGamesList__container-item",
                onClick: o
            }, [gt(t("img", hc, null, 512), [[b, u(Jt)("home/AllLotteryGames", "cover")]]), t("span", fc, e(s.gamesList.title), 1)])])
        }
    }
});
const $c = F(yc, [["__scopeId", "data-v-22e2ba37"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/Home/AllLotteryGames/index.vue"]])
  , Tc = {
    class: "lotteryGames__container"
}
  , nn = 46 + 90 + 35 + 16
  , Zn = 16 + 28
  , Cc = V({
    __name: "index",
    setup(s) {
        const {t: i} = vt()
          , o = ut()
          , r = v(0)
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
          , c = [{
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
        function d(L) {
            return L === r.value ? r.value : -1
        }
        const {direction: m} = Io(b, {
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
            const L = document.getElementById(`gamesList-${r.value}`);
            if (L) {
                const {top: f, bottom: T} = L.getBoundingClientRect();
                T - nn - Zn < 0 ? m.value === "UP" && (r.value = r.value + 1) : f - nn - Zn > 0 && m.value === "DOWN" && (r.value = r.value - 1)
            }
        }
        function k() {
            $()
        }
        function $() {
            const L = document.getElementById(`gamesList-${r.value}`);
            L && b.value.scrollTo({
                top: L.offsetTop - nn,
                behavior: "smooth"
            })
        }
        return (L, f) => {
            const T = W("NavBar")
              , C = W("van-tab")
              , h = W("van-tabs");
            return n(),
            a("div", Tc, [N(T, {
                "left-arrow": "",
                title: L.$t("lottery"),
                onClickLeft: g
            }, null, 8, ["title"]), N(h, {
                class: "lotteryGames__container-tabBar mgt10",
                active: r.value,
                "onUpdate:active": f[0] || (f[0] = I => r.value = I),
                onClickTab: k,
                type: "card",
                color: "transparent",
                background: "transparent"
            }, {
                default: D( () => [(n(),
                a(S, null, B(l, (I, w) => N(C, {
                    name: w,
                    key: w,
                    title: I.title
                }, null, 8, ["name", "title"])), 64))]),
                _: 1
            }, 8, ["active"]), N(h, {
                class: "lotteryGames__container-timeTab",
                active: p.value,
                "onUpdate:active": f[1] || (f[1] = I => p.value = I),
                color: "#ff7172",
                background: "#fff"
            }, {
                default: D( () => [(n(),
                a(S, null, B(c, (I, w) => N(C, {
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
            a(S, null, B(c, (I, w) => N($c, {
                "games-list": I,
                active: d(w),
                key: w,
                id: `gamesList-${w}`
            }, null, 8, ["games-list", "active", "id"])), 64))], 512)])
        }
    }
});
const wc = F(Cc, [["__scopeId", "data-v-147ae92c"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/views/home/AllLotteryGames/index.vue"]])
  , uB = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: wc
}, Symbol.toStringTag, {
    value: "Module"
}))
  , Lc = {
    class: "onlineGames__container"
}
  , Nc = ["placeholder"]
  , zc = {
    class: "onlineGames__container-list"
}
  , Ic = ["onClick"]
  , xc = {
    key: 1
}
  , Sc = {
    class: "onlineGames__container-list miniGames"
}
  , Gc = ["onClick"]
  , Rc = V({
    __name: "index",
    setup(s) {
        const {onItemClick: i} = de()
          , o = v()
          , r = v(0)
          , p = v([])
          , b = v(0);
        Mt(r, h => {
            const I = m.value[h];
            _.value = [],
            b.value = 0,
            C(I.slotsTypeID)
        }
        );
        const l = v(!1);
        Mt(l, h => {
            h ? setTimeout( () => {
                g.value.focus()
            }
            , 0) : c.value = ""
        }
        );
        const c = v("");
        xo(c, h => {
            if (d.value)
                if (d.value.key === "fish" || d.value.key === "flash")
                    m.value = m.value.filter(I => I.gameNameEn.toLowerCase().includes(h)),
                    h.length === 0 && (m.value = sessionStorage.getItem("slotGamesList") ? JSON.parse(sessionStorage.getItem("slotGamesList")) : null);
                else {
                    const I = m.value[r.value];
                    C(I.slotsTypeID, h)
                }
        }
        , {
            debounce: 300
        });
        const g = v(null)
          , d = v()
          , m = v([])
          , _ = v([])
          , k = ut()
          , $ = So(_, h => l.value ? h.gameNameEn.toLowerCase().includes(c.value.toLowerCase()) : h.customGameType === b.value);
        function L(h) {
            return h ? h.split(/(?=[A-Z])/).join(" ") : ""
        }
        function f() {
            k.go(-1)
        }
        function T(h) {
            l.value = h
        }
        async function C(h, I="") {
            const w = await st(ra({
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
        return Ct( () => {
            d.value = sessionStorage.getItem("gameType") ? JSON.parse(sessionStorage.getItem("gameType")) : null,
            m.value = sessionStorage.getItem("slotGamesList") ? JSON.parse(sessionStorage.getItem("slotGamesList")) : null;
            const h = JSON.parse(sessionStorage.getItem("clickedItem"));
            h && (r.value = m.value.findIndex(w => w.slotsTypeID === h.slotsTypeID)),
            o.value && o.value.scrollTo(r.value);
            const I = m.value[r.value];
            C(I.slotsTypeID)
        }
        ),
        (h, I) => {
            var A, P;
            const w = W("svg-icon")
              , x = W("NavBar")
              , z = W("van-tab")
              , G = W("van-tabs")
              , M = Dt("lazy");
            return n(),
            a("div", Lc, [N(x, {
                class: "white",
                "left-arrow": "",
                onClickLeft: f
            }, {
                center: D( () => {
                    var H;
                    return [t("span", {
                        class: R({
                            active: l.value
                        })
                    }, e((H = d.value) == null ? void 0 : H.title) + e(h.$t("game")), 3), gt(t("input", {
                        type: "text",
                        placeholder: h.$t("searchGame"),
                        class: R({
                            active: l.value
                        }),
                        "onUpdate:modelValue": I[0] || (I[0] = X => c.value = X),
                        ref_key: "searchBarRef",
                        ref: g
                    }, null, 10, Nc), [[rn, c.value]])]
                }
                ),
                right: D( () => [N(w, {
                    name: "SearchTrx",
                    onClick: I[1] || (I[1] = H => T(!0)),
                    class: R({
                        active: l.value
                    })
                }, null, 8, ["class"]), t("span", {
                    class: R({
                        active: l.value
                    }),
                    onClick: I[2] || (I[2] = H => T(!1))
                }, e(h.$t("cancel")), 3)]),
                _: 1
            }), ((A = d.value) == null ? void 0 : A.key) !== "fish" && ((P = d.value) == null ? void 0 : P.key) !== "flash" ? (n(),
            J(G, {
                key: 0,
                class: "onlineGames__container-tabBar",
                active: r.value,
                "onUpdate:active": I[4] || (I[4] = H => r.value = H),
                type: "card",
                sticky: !0,
                "offset-top": 46,
                ref_key: "tabsRef",
                ref: o
            }, {
                default: D( () => [(n(!0),
                a(S, null, B(m.value, (H, X) => (n(),
                J(z, {
                    key: X
                }, {
                    title: D( () => [N(w, {
                        name: H.slotsName,
                        class: "gameIcon"
                    }, null, 8, ["name"]), t("span", null, e(H.slotsName.replace("G9", "9G")), 1)]),
                    _: 2
                }, 1024))), 128)), !l.value || p.value.length === 0 ? (n(),
                J(u(Ra), {
                    key: 0,
                    modelValue: b.value,
                    "onUpdate:modelValue": I[3] || (I[3] = H => b.value = H),
                    lineWidth: 0
                }, {
                    default: D( () => [(n(!0),
                    a(S, null, B(p.value, (H, X) => (n(),
                    J(u(Ga), {
                        name: X,
                        key: X,
                        class: R([{
                            activeClassName: b.value === H.customGameType
                        }]),
                        onClick: at => b.value = H.customGameType
                    }, {
                        default: D( () => [t("span", null, e(H.customGameTypeName), 1)]),
                        _: 2
                    }, 1032, ["name", "class", "onClick"]))), 128))]),
                    _: 1
                }, 8, ["modelValue"])) : y("v-if", !0), t("div", zc, [(n(!0),
                a(S, null, B(u($), (H, X) => (n(),
                a("div", {
                    class: "onlineGames__container-list__item",
                    key: X,
                    onClick: at => u(i)(H)
                }, [gt(t("img", null, null, 512), [[M, H.img]]), t("div", null, [t("span", null, e(L(H.gameNameEn)), 1)])], 8, Ic))), 128))])]),
                _: 1
            }, 8, ["active"])) : (n(),
            a("div", xc, [t("div", Sc, [(n(!0),
            a(S, null, B(m.value, (H, X) => (n(),
            a("div", {
                class: "onlineGames__container-list__item",
                key: X,
                onClick: at => u(i)(H)
            }, [gt(t("img", null, null, 512), [[M, H.img]]), t("div", null, [t("span", null, e(H.gameNameEn), 1)])], 8, Gc))), 128))])]))])
        }
    }
});
const Bc = F(Rc, [["__scopeId", "data-v-0ffc3892"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/views/home/AllOnlineGames/index.vue"]])
  , dB = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: Bc
}, Symbol.toStringTag, {
    value: "Module"
}));
function gi() {
    const s = Ht({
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
            const {data: p} = await st(Si());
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
      , r = async () => {
        const p = await st(Vo());
        p && (i.value = p.data)
    }
    ;
    return Ct( () => {
        o(),
        r()
    }
    ),
    {
        gameData: s,
        gameTypeList: i
    }
}
const Mc = {
    class: "luckyWinners__container"
}
  , Ac = {
    class: "luckyWinners__container-wrapper"
}
  , Pc = {
    class: "luckyWinners__container-wrapper__item-img"
}
  , Dc = {
    class: "luckyWinners__container-wrapper__item-info"
}
  , Oc = {
    class: "luckyWinners__container-wrapper__item-winType"
}
  , qc = {
    class: "luckyWinners__container-wrapper__item-winAmount"
}
  , jc = V({
    __name: "index",
    setup(s) {
        const {homeState: i, getWinInfoDetail: o, getWinInfo: r} = de()
          , p = v(null)
          , b = v(null);
        return Ct(async () => {
            await o(),
            Go(b.value),
            i.winInfoList.length > 0 && (p.value = setInterval(async () => {
                i.winInfoList.unshift(i.winInfoList.pop())
            }
            , 3e3))
        }
        ),
        xi( () => {
            clearInterval(p.value)
        }
        ),
        (l, c) => {
            const g = Dt("lazy");
            return n(),
            a("div", Mc, [t("h1", null, e(l.$t("winningDetal")), 1), t("div", Ac, [t("div", {
                ref_key: "wrapperRef",
                ref: b
            }, [(n(!0),
            a(S, null, B(u(r).slice(0, 6), d => (n(),
            a("div", {
                class: "luckyWinners__container-wrapper__item",
                key: d
            }, [t("div", Pc, [gt(t("img", null, null, 512), [[g, u(Ft)("main/Avatar", d.userPhoto) || u(Ft)("home", "avatar")]])]), t("div", Dc, [t("h1", null, e(u(un)(d.nickName)), 1)]), t("div", Oc, [gt(t("img", null, null, 512), [[g, d.imgUrl]])]), t("div", qc, [t("h1", null, e(l.$t("titleGot")) + " " + e(u(Lt)(d.amount || 0)), 1), t("span", null, e(l.$t("winningAmount")), 1)])]))), 128))], 512)])])
        }
    }
});
const Ue = F(jc, [["__scopeId", "data-v-ffb14677"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/Home/LuckyWinners/index.vue"]])
  , Hc = "/assets/png/First-1a9152b9.png"
  , Wc = "/assets/png/Second-b37e1d4b.png"
  , Ec = "/assets/png/Third-82965e16.png"
  , kn = s => (It("data-v-74b37c48"),
s = s(),
xt(),
s)
  , Fc = {
    class: "mainContainer"
}
  , Vc = {
    key: 0,
    class: "mainContainer_profitContainer_medal"
}
  , Uc = kn( () => t("span", null, [t("img", {
    src: Hc
})], -1))
  , Kc = [Uc]
  , Xc = kn( () => t("div", {
    class: "mainContainer_profitContainer_medal"
}, [t("span", null, [t("img", {
    src: Wc
})])], -1))
  , Qc = kn( () => t("div", {
    class: "mainContainer_profitContainer_medal"
}, [t("span", null, [t("img", {
    src: Ec
})])], -1))
  , Zc = {
    class: "mainContainer_profitContainer_medal"
}
  , Yc = {
    class: "numberMedal"
}
  , Jc = {
    class: "mainContainer_profitContainer_img"
}
  , tr = {
    class: "mainContainer_profitContainer_title"
}
  , er = {
    class: "mainContainer_profitContainer_amount"
}
  , ir = fi('<div class="mainContainer_profitContainer_bg" data-v-74b37c48><svg xmlns="http://www.w3.org/2000/svg" width="219" height="121" viewBox="0 0 219 121" fill="none" data-v-74b37c48><g filter="url(#filter0_b_2662_26708)" data-v-74b37c48><path d="M45.5192 0.460938H203.298C211.73 0.460938 218.565 7.29628 218.565 15.7281V105.423C218.565 113.855 211.73 120.69 203.298 120.69H0.0534668L23.1907 60.5754L45.5192 0.460938Z" data-v-74b37c48></path></g><defs data-v-74b37c48><filter id="filter0_b_2662_26708" x="-7.58012" y="-7.17265" width="233.779" height="135.494" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB" data-v-74b37c48><feFlood flood-opacity="0" result="BackgroundImageFix" data-v-74b37c48></feFlood><feGaussianBlur in="BackgroundImageFix" stdDeviation="3.81679" data-v-74b37c48></feGaussianBlur><feComposite in2="SourceAlpha" operator="in" result="effect1_backgroundBlur_2662_26708" data-v-74b37c48></feComposite><feBlend mode="normal" in="SourceGraphic" in2="effect1_backgroundBlur_2662_26708" result="shape" data-v-74b37c48></feBlend></filter></defs></svg></div>', 1)
  , nr = V({
    __name: "ProfitRanking",
    setup(s) {
        const {homeState: i} = de()
          , {desensitizeString: o} = Uo();
        return (r, p) => {
            const b = Dt("lazy");
            return n(),
            a("div", Fc, [(n(!0),
            a(S, null, B(u(i).rankList.slice(0, 9), (l, c) => (n(),
            a("div", {
                class: "mainContainer_profitContainer",
                key: l
            }, [y(" Rank 1 "), c == 0 ? (n(),
            a("div", Vc, Kc)) : c == 1 ? (n(),
            a(S, {
                key: 1
            }, [y(" Rank 2 "), Xc], 2112)) : c == 2 ? (n(),
            a(S, {
                key: 2
            }, [y(" Rank 3 "), Qc], 2112)) : (n(),
            a(S, {
                key: 3
            }, [y(" Rank All "), t("div", Zc, [t("span", Yc, e(c + 1), 1)])], 2112)), t("div", Jc, [gt(t("img", null, null, 512), [[b, u(Ft)("main/Avatar", l.userPhoto)]])]), t("div", tr, e(u(o)(l.nickName)), 1), t("div", er, e(u(Lt)(l.amount || 0)), 1), ir]))), 128))])
        }
    }
});
const Ye = F(nr, [["__scopeId", "data-v-74b37c48"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/Home/goGame/ProfitRanking.vue"]])
  , ar = {
    class: "originalmainContainer"
}
  , or = {
    class: "originalmainContainer_title"
}
  , sr = {
    class: "GameContainer"
}
  , lr = {
    class: "GameContainer_games"
}
  , cr = ["src", "onClick"]
  , rr = {
    class: "WinningContainer"
}
  , ur = {
    class: "Winningdata"
}
  , dr = {
    class: "profitRanking"
}
  , pr = V({
    __name: "index",
    setup(s) {
        const {goGame: i} = yi()
          , {gameData: o} = gi()
          , r = Q( () => o.Casino)
          , p = ut()
          , b = () => {
            p.push("/")
        }
        ;
        return (l, c) => (n(),
        a(S, null, [t("div", ar, [t("div", {
            class: "backSvg",
            onClick: b
        }), t("div", or, e(l.$t("live")), 1)]), y(" Games images containers starts from here "), t("div", sr, [t("div", lr, [(n(!0),
        a(S, null, B(r.value, (g, d) => (n(),
        a("img", {
            key: d,
            src: g.vendorImg,
            onClick: m => u(i)(g)
        }, null, 8, cr))), 128))]), N(Ue)]), y(" Today's Profit Ranking "), t("div", rr, e(l.$t("homename1")), 1), t("div", ur, [t("div", dr, [N(Ye)])])], 64))
    }
});
const gr = F(pr, [["__scopeId", "data-v-e152b4a0"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/views/home/Casino/index.vue"]])
  , pB = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: gr
}, Symbol.toStringTag, {
    value: "Module"
}))
  , mr = {
    class: "originalmainContainer"
}
  , br = {
    class: "originalmainContainer_title"
}
  , _r = {
    class: "GameContainer"
}
  , vr = {
    class: "GameContainer_games"
}
  , kr = ["src", "onClick"]
  , hr = {
    class: "WinningContainer"
}
  , fr = {
    class: "Winningdata"
}
  , yr = {
    class: "profitRanking"
}
  , $r = V({
    __name: "index",
    setup(s) {
        const {gameData: i} = gi()
          , o = Q( () => i.Chess)
          , r = ut()
          , p = () => {
            r.push("/")
        }
          , b = l => {
            sessionStorage.setItem("slotGamesList", JSON.stringify(o.value)),
            sessionStorage.setItem("gameType", JSON.stringify("chess")),
            sessionStorage.setItem("clickedItem", JSON.stringify(l)),
            r.push({
                name: "AllOnlineGames",
                query: {
                    game: "chess",
                    currentId: l.slotsName
                }
            })
        }
        ;
        return (l, c) => (n(),
        a(S, null, [t("div", mr, [t("div", {
            class: "backSvg",
            onClick: p
        }), t("div", br, e(l.$t("ChessandCards")), 1)]), y(" Games images containers starts from here "), t("div", _r, [t("div", vr, [(n(!0),
        a(S, null, B(o.value, (g, d) => (n(),
        a("img", {
            key: d,
            src: g.vendorImg,
            onClick: m => b(g)
        }, null, 8, kr))), 128))]), N(Ue)]), y(" Today's Profit Ranking "), t("div", hr, e(l.$t("homename1")), 1), t("div", fr, [t("div", yr, [N(Ye)])])], 64))
    }
});
const Tr = F($r, [["__scopeId", "data-v-9d069a04"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/views/home/Chess/index.vue"]])
  , gB = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: Tr
}, Symbol.toStringTag, {
    value: "Module"
}))
  , Cr = {
    class: "fish_game"
}
  , wr = {
    class: "fish_list"
}
  , Lr = ["onClick"]
  , Nr = V({
    __name: "index",
    setup(s) {
        const i = Ht([])
          , {t: o} = vt()
          , r = () => {
            dn.back()
        }
          , p = async () => {
            const l = await st(ra({
                type: 11
            }));
            l && i.push(...l.data.gameLists)
        }
          , b = l => {
            Ro({
                title: o("tips"),
                message: o("tipsPlayGame"),
                cancelButtonText: o("cancel"),
                showCancelButton: !0
            }).then(async () => {
                var d;
                let c = {
                    gameCode: l.gameCode || l.gameID,
                    vendorCode: l.hasOwnProperty("vendorCode") && l.vendorCode ? l.vendorCode : Number(l.vendorId) || Number(l.slotsTypeID)
                };
                l.hasOwnProperty("vendorCode") ? c.deviceType = Un(!1) : c.phonetype = Un();
                const g = await st(Ko({
                    ...c
                }));
                if (g)
                    if (Xo())
                        Qo("game", {
                            ...(g == null ? void 0 : g.data) || {},
                            gameName: l.slotsName || l.gameNameEn || ""
                        });
                    else
                        return Zo || ["Wickets9", "CMD", "IM", "SaBa", "ARLottery"].includes(c.vendorCode) ? Yo(g == null ? void 0 : g.data, 1) : dn.push({
                            name: "game",
                            query: {
                                url: Jo((d = g == null ? void 0 : g.data) == null ? void 0 : d.url),
                                vendorCode: c.vendorCode
                            }
                        })
            }
            )
        }
        ;
        return p(),
        (l, c) => {
            const g = W("NavBar")
              , d = Dt("lazy");
            return n(),
            a("div", Cr, [N(g, {
                title: l.$t("fishing"),
                backgroundColor: "linear-gradient(90deg, #CF0305 0%, #F23F3A 100%)",
                placeholder: !1,
                "left-arrow": "",
                onClickLeft: r
            }, null, 8, ["title"]), t("div", wr, [(n(!0),
            a(S, null, B(i, m => gt((n(),
            a("img", {
                class: "gameImg",
                key: m.vendorId,
                onClick: _ => b(m)
            }, null, 8, Lr)), [[d, m.img]])), 128))])])
        }
    }
});
const zr = F(Nr, [["__scopeId", "data-v-50e7ebdb"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/views/home/FishGames/index.vue"]])
  , mB = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: zr
}, Symbol.toStringTag, {
    value: "Module"
}))
  , Ir = {
    class: "originalmainContainer"
}
  , xr = {
    class: "originalmainContainer_title"
}
  , Sr = {
    class: "GameContainer"
}
  , Gr = {
    class: "GameContainer_games"
}
  , Rr = ["src", "onClick"]
  , Br = {
    class: "WinningContainer"
}
  , Mr = {
    class: "Winningdata"
}
  , Ar = {
    class: "profitRanking"
}
  , Pr = V({
    __name: "index",
    setup(s) {
        const {goGame: i} = yi()
          , {gameData: o} = gi()
          , r = Q( () => o.Fish)
          , p = ut()
          , b = () => {
            p.push("/")
        }
        ;
        return (l, c) => (n(),
        a(S, null, [t("div", Ir, [t("div", {
            class: "backSvg",
            onClick: b
        }), t("div", xr, e(l.$t("code9303Fish")), 1)]), y(" Games images containers starts from here "), t("div", Sr, [t("div", Gr, [(n(!0),
        a(S, null, B(r.value, (g, d) => (n(),
        a("img", {
            key: d,
            src: g.img,
            onClick: m => u(i)(g)
        }, null, 8, Rr))), 128))]), N(Ue)]), y(" Today's Profit Ranking "), t("div", Br, e(l.$t("homename1")), 1), t("div", Mr, [t("div", Ar, [N(Ye)])])], 64))
    }
});
const Dr = F(Pr, [["__scopeId", "data-v-3490866d"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/views/home/Fishing/index.vue"]])
  , bB = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: Dr
}, Symbol.toStringTag, {
    value: "Module"
}))
  , Or = s => (It("data-v-127acf74"),
s = s(),
xt(),
s)
  , qr = Or( () => t("div", {
    class: "originalmainContainer_title"
}, "HotGames", -1))
  , jr = {
    class: "GameContainer"
}
  , Hr = {
    class: "GameContainer_games"
}
  , Wr = ["src", "onClick"]
  , Er = V({
    __name: "index",
    setup(s) {
        const {goGame: i} = yi();
        vt();
        const o = ut();
        ts();
        const r = v([])
          , p = async () => {
            const l = await st(Si());
            if (l) {
                const {clicksVideoTopList: c, clicksTopList: g, platformList: d} = l.data.popular;
                r.value = [...d, ...g, ...c]
            }
        }
          , b = () => {
            o.push("/")
        }
        ;
        return Ct( () => {
            p()
        }
        ),
        (l, c) => (n(),
        a(S, null, [t("div", {
            class: "originalmainContainer"
        }, [t("div", {
            class: "backSvg",
            onClick: b
        }), qr]), y(" Games images containers starts from here "), t("div", jr, [t("div", Hr, [(n(!0),
        a(S, null, B(r.value, (g, d) => (n(),
        a("img", {
            key: d,
            src: g.imgUrl,
            onClick: m => u(i)(g)
        }, null, 8, Wr))), 128))])])], 64))
    }
});
const Fr = F(Er, [["__scopeId", "data-v-127acf74"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/views/home/HotGames/index.vue"]])
  , _B = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: Fr
}, Symbol.toStringTag, {
    value: "Module"
}))
  , Bi = s => (It("data-v-b8ad632c"),
s = s(),
xt(),
s)
  , Vr = {
    class: "topContainer"
}
  , Ur = {
    class: "title"
}
  , Kr = {
    class: "lotteryBanner"
}
  , Xr = {
    class: "banner"
}
  , Qr = {
    class: "insideBanner"
}
  , Zr = {
    class: "Firstbanner"
}
  , Yr = Bi( () => t("span", {
    class: "line"
}, null, -1))
  , Jr = {
    class: "insideFirstbanner"
}
  , tu = Bi( () => t("br", null, null, -1))
  , eu = {
    class: "Lastbanner"
}
  , iu = ["onClick"]
  , nu = {
    class: "insideMainContainer"
}
  , au = ["src"]
  , ou = {
    class: "Typo"
}
  , su = Bi( () => t("br", null, null, -1))
  , lu = Bi( () => t("br", null, null, -1))
  , cu = fi('<div class="GoBtn" data-v-b8ad632c><svg width="43" height="28" viewBox="0 0 43 28" fill="none" xmlns="http://www.w3.org/2000/svg" data-v-b8ad632c><circle cx="33.751" cy="33.1044" r="33" transform="rotate(-90 33.751 33.1044)" fill-opacity="0.2" fill="#304452" data-v-b8ad632c></circle><path d="M19.0063 13.0597C18.9751 12.8295 18.9182 12.6236 18.8358 12.4418C18.7535 12.2571 18.6427 12.1009 18.5035 11.973C18.3643 11.8423 18.1952 11.7429 17.9964 11.6747C17.7975 11.6065 17.566 11.5724 17.3018 11.5724C16.833 11.5724 16.3884 11.6903 15.968 11.9261C15.5475 12.1619 15.1881 12.5085 14.8898 12.9659C14.5915 13.4205 14.3884 13.9744 14.2805 14.6278C14.1725 15.2869 14.1782 15.8452 14.2975 16.3026C14.4168 16.7599 14.6356 17.108 14.9537 17.3466C15.2748 17.5824 15.6782 17.7003 16.164 17.7003C16.61 17.7003 17.0148 17.6151 17.3785 17.4446C17.7421 17.2741 18.0432 17.0327 18.2819 16.7202C18.5233 16.4048 18.6768 16.0355 18.7421 15.6122L19.0915 15.6676H16.718L16.931 14.4318H20.4722L20.2932 15.4801C20.1711 16.2301 19.9055 16.8778 19.4964 17.4233C19.0901 17.9659 18.583 18.3849 17.9751 18.6804C17.3699 18.973 16.7066 19.1193 15.985 19.1193C15.1839 19.1193 14.5091 18.9389 13.9608 18.5781C13.4154 18.2145 13.029 17.6989 12.8018 17.0312C12.5745 16.3608 12.5376 15.5653 12.691 14.6449C12.8046 13.9403 13.0063 13.3111 13.2961 12.7571C13.5887 12.2031 13.9466 11.733 14.3699 11.3466C14.7961 10.9574 15.2691 10.6619 15.789 10.4602C16.3089 10.2557 16.8543 10.1534 17.4253 10.1534C17.9055 10.1534 18.343 10.2244 18.7378 10.3665C19.1327 10.5057 19.4708 10.7045 19.752 10.9631C20.0361 11.2216 20.2535 11.5284 20.404 11.8835C20.5546 12.2386 20.6256 12.6307 20.6171 13.0597H19.0063ZM24.0422 19.1278C23.3973 19.1278 22.8604 18.9858 22.4314 18.7017C22.0052 18.4176 21.7055 18.0185 21.5322 17.5043C21.3589 16.9901 21.3277 16.3935 21.4385 15.7145C21.5493 15.044 21.7709 14.4574 22.1032 13.9545C22.4385 13.4517 22.8604 13.0625 23.3689 12.7869C23.8802 12.5085 24.4527 12.3693 25.0862 12.3693C25.7311 12.3693 26.2666 12.5128 26.6927 12.7997C27.1189 13.0838 27.4186 13.483 27.5919 13.9972C27.768 14.5114 27.8007 15.1108 27.6899 15.7955C27.5819 16.4631 27.3589 17.0469 27.0209 17.5469C26.6856 18.0469 26.2638 18.4361 25.7552 18.7145C25.2467 18.9901 24.6757 19.1278 24.0422 19.1278ZM24.17 17.892C24.528 17.892 24.8419 17.7955 25.1118 17.6023C25.3845 17.4062 25.6075 17.1435 25.7808 16.8139C25.9569 16.4815 26.0791 16.1122 26.1473 15.706C26.2098 15.3139 26.2112 14.9588 26.1515 14.6406C26.0919 14.3196 25.964 14.0653 25.768 13.8778C25.5748 13.6875 25.3064 13.5923 24.9626 13.5923C24.6047 13.5923 24.2879 13.6918 24.0123 13.8906C23.7396 14.0866 23.5166 14.3509 23.3433 14.6832C23.17 15.0128 23.0507 15.3807 22.9854 15.7869C22.92 16.179 22.9172 16.5341 22.9768 16.8523C23.0365 17.1705 23.1643 17.4233 23.3604 17.6108C23.5564 17.7983 23.8263 17.892 24.17 17.892Z" data-v-b8ad632c></path><path d="M31.2926 12.4784L30.5439 13.2271L32.8169 15.5001L30.5439 17.7731L31.2926 18.5217L34.3142 15.5001L31.2926 12.4784Z" data-v-b8ad632c></path><path d="M35.0629 12.4784L34.3143 13.2271L36.5873 15.5001L34.3143 17.7731L35.0629 18.5217L38.0846 15.5001L35.0629 12.4784Z" data-v-b8ad632c></path></svg></div>', 1)
  , ru = {
    class: "Winningdata"
}
  , uu = {
    class: "WinningContainer"
}
  , du = {
    class: "Winningdata"
}
  , pu = {
    class: "profitRanking"
}
  , gu = V({
    __name: "index",
    setup(s) {
        const {t: i} = vt()
          , o = ut()
          , {gameData: r} = gi()
          , {isSassLotteryGame: p, openThirdGame: b} = de()
          , l = Q( () => r.Lottery)
          , c = {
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
            const k = l.value.find(L => _ == L.id);
            if (p(k))
                return b({
                    ...k,
                    vendorCode: "ARLottery"
                });
            let $;
            (_ == 6 || _ == 5) && ($ = {
                id: _
            }),
            o.push({
                name: c[_].RouterName,
                query: $
            })
        }
          , d = _ => {
            o.push({
                name: _
            })
        }
          , m = () => {
            o.push("/")
        }
        ;
        return (_, k) => (n(),
        a(S, null, [t("div", Vr, [t("div", {
            class: "backSvg",
            onClick: m
        }), t("div", Ur, e(_.$t("code9301")), 1)]), y(" Top Container finish here  "), t("div", Kr, [t("div", Xr, [t("div", Qr, [t("div", Zr, [Yr, t("div", Jr, [q(e(_.$t("wingoLng")), 1), tu, t("span", null, e(_.$t("lotteryResultFive")), 1)])]), t("div", eu, [t("div", {
            class: "btnLottery",
            onClick: k[0] || (k[0] = $ => d("AllLotteryGames-ChangLong"))
        }, e(_.$t("dragonEntry")) + " >>", 1)])])])]), y(" Third container starts from here  "), (n(!0),
        a(S, null, B(l.value.slice(0, 4), ($, L) => {
            var f, T;
            return n(),
            a("div", {
                class: "MainContainer",
                key: L,
                onClick: C => g($.id)
            }, [t("div", nu, [t("img", {
                src: $.categoryImg,
                alt: ""
            }, null, 8, au), t("div", ou, [t("span", null, e($.categoryCode), 1), su, t("pre", null, e((f = c[$.id]) == null ? void 0 : f.title), 1), t("span", null, [lu, q(e((T = c[$.id]) == null ? void 0 : T.describe), 1)])]), cu])], 8, iu)
        }
        ), 128)), t("div", ru, [N(Ue)]), y(" Today's Profit Ranking "), t("div", uu, e(_.$t("homename1")), 1), t("div", du, [t("div", pu, [N(Ye)])])], 64))
    }
});
const mu = F(gu, [["__scopeId", "data-v-b8ad632c"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/views/home/Lottery/index.vue"]])
  , vB = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: mu
}, Symbol.toStringTag, {
    value: "Module"
}))
  , bu = {
    class: "sysMessage__container"
}
  , _u = {
    class: "sysMessage__container-msgWrapper__item-title"
}
  , vu = {
    class: "sysMessage__container-msgWrapper__item-time"
}
  , ku = {
    class: "sysMessage__container-msgWrapper__item-content"
}
  , hu = V({
    __name: "index",
    setup(s) {
        const {t: i} = vt()
          , {setLoading: o} = Gi()
          , r = v()
          , p = De()
          , b = ut()
          , l = v(!1)
          , c = v([])
          , g = Kn()
          , d = v({
            pageSize: 25
        });
        function m() {
            b.back()
        }
        async function _() {
            const L = Kn();
            await es({
                state: 1
            }).then(f => {
                f && L.setReadState(!0)
            }
            ).catch(f => {}
            )
        }
        function k(L) {
            sa({
                title: i("warning"),
                message: i("warningTxt1")
            }).then(async () => {
                if (await st(pn({
                    messageID: L.messageID,
                    state: 2
                }))) {
                    let T = c.value;
                    c.value = T.filter(C => C.messageID !== L.messageID)
                }
            }
            )
        }
        const $ = p.getUserInfo;
        return Ct(async () => {
            o(!0),
            await _(),
            o(!1),
            r.value.resetRefresh(),
            $.unRead = 0,
            p.setUserInfo({
                ...$
            }),
            g.setReadState(!0)
        }
        ),
        (L, f) => {
            const T = W("NavBar")
              , C = W("svg-icon");
            return n(),
            a("div", bu, [N(T, {
                title: u(i)("notifications"),
                backgroundColor: "#f7f8ff",
                "left-arrow": "",
                onClickLeft: m
            }, null, 8, ["title"]), N(ua, {
                ref_key: "msgWrapperRef",
                ref: r,
                list: c.value,
                "onUpdate:list": f[0] || (f[0] = h => c.value = h),
                "page-query": d.value,
                "onUpdate:pageQuery": f[1] || (f[1] = h => d.value = h),
                api: u(ns),
                distance: 100,
                isAutoLoad: l.value
            }, {
                content: D( () => [(n(!0),
                a(S, null, B(c.value, h => (n(),
                a("div", {
                    class: "sysMessage__container-msgWrapper__item",
                    key: h.messageID
                }, [t("div", _u, [y(' <component :is="item.state === 0 ? icons.messageIconRed : icons.messageIconIsRead" /> '), t("div", null, [N(C, {
                    class: "svg",
                    name: h.state === 0 ? "messageIconRed" : "notification"
                }, null, 8, ["name"]), t("span", null, e(u(is)(h.title, 20)), 1)]), N(C, {
                    class: "svg",
                    name: "messageGarbage",
                    onClick: I => k(h)
                }, null, 8, ["onClick"]), y(` <component
							:is="icons.messageGarbage"
							@click="($event: Event) => { $event.stopPropagation(); onDeleteClick(item) }"
						/> `)]), t("div", vu, e(h.addTime), 1), t("div", ku, e(h.messages), 1)]))), 128))]),
                _: 1
            }, 8, ["list", "page-query", "api", "isAutoLoad"])])
        }
    }
});
const fu = F(hu, [["__scopeId", "data-v-8084bf25"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/views/home/Messages/index.vue"]])
  , kB = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: fu
}, Symbol.toStringTag, {
    value: "Module"
}))
  , yu = {
    class: "originalmainContainer"
}
  , $u = {
    class: "originalmainContainer_title"
}
  , Tu = {
    class: "GameContainer"
}
  , Cu = {
    class: "GameContainer_games"
}
  , wu = ["src", "onClick"]
  , Lu = {
    class: "WinningContainer"
}
  , Nu = {
    class: "Winningdata"
}
  , zu = {
    class: "profitRanking"
}
  , Iu = V({
    __name: "index",
    setup(s) {
        const {goGame: i} = yi()
          , o = ut()
          , r = v([])
          , p = async () => {
            const l = await st(Si());
            l && (r.value = l.data.flash)
        }
          , b = () => {
            o.push("/")
        }
        ;
        return Ct( () => {
            p()
        }
        ),
        (l, c) => (n(),
        a(S, null, [t("div", yu, [t("div", {
            class: "backSvg",
            onClick: b
        }), t("div", $u, e(l.$t("code9308Flash")), 1)]), y(" Games images containers starts from here "), t("div", Tu, [t("div", Cu, [(n(!0),
        a(S, null, B(r.value, (g, d) => (n(),
        a("img", {
            key: d,
            src: g.img,
            onClick: m => u(i)(g)
        }, null, 8, wu))), 128))]), N(Ue)]), y(" Today's Profit Ranking "), t("div", Lu, e(l.$t("homename1")), 1), t("div", Nu, [t("div", zu, [N(Ye)])])], 64))
    }
});
const xu = F(Iu, [["__scopeId", "data-v-c9357f63"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/views/home/Original/index.vue"]])
  , hB = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: xu
}, Symbol.toStringTag, {
    value: "Module"
}))
  , Ba = s => (It("data-v-dbfeadbc"),
s = s(),
xt(),
s)
  , Su = {
    class: "topContainer"
}
  , Gu = {
    class: "title"
}
  , Ru = {
    class: "slot_list"
}
  , Bu = {
    class: "awardbox"
}
  , Mu = {
    class: "title"
}
  , Au = ["src"]
  , Pu = {
    class: "award_tip"
}
  , Du = Ba( () => t("br", null, null, -1))
  , Ou = {
    class: "amount"
}
  , qu = {
    class: "list"
}
  , ju = {
    class: "big_prize"
}
  , Hu = {
    class: "info"
}
  , Wu = {
    class: "text"
}
  , Eu = {
    class: "tit"
}
  , Fu = {
    class: "multiple"
}
  , Vu = {
    class: "award"
}
  , Uu = Ba( () => t("div", {
    class: "Slot_game"
}, "Slot Game", -1))
  , Ku = {
    class: "GameContainer"
}
  , Xu = {
    class: "GameContainer_games"
}
  , Qu = ["src", "onClick"]
  , Zu = {
    class: "WinningContainer"
}
  , Yu = {
    class: "Winningdata"
}
  , Ju = {
    class: "profitRanking"
}
  , td = V({
    __name: "index",
    setup(s) {
        const {gameData: i} = gi()
          , o = Q( () => i.Slot)
          , r = Pe()
          , p = Q( () => r.getJackportMaxReswadAmount)
          , b = v([])
          , l = v([])
          , c = ut()
          , g = async () => {
            const k = await st(as());
            k && (l.value = k.data)
        }
          , d = k => {
            sessionStorage.setItem("slotGamesList", JSON.stringify(o.value)),
            sessionStorage.setItem("gameType", JSON.stringify("slot")),
            sessionStorage.setItem("clickedItem", JSON.stringify(k)),
            c.push({
                name: "AllOnlineGames",
                query: {
                    game: "slot",
                    currentId: k.slotsName
                }
            })
        }
          , m = async () => {
            const k = await st(Si());
            b.value = k.data.awardRecordList || {}
        }
          , _ = () => {
            c.push({
                path: "/main/SuperJackpot"
            })
        }
        ;
        return g(),
        m(),
        (k, $) => (n(),
        a(S, null, [t("div", Su, [t("div", {
            class: "backSvg",
            onClick: $[0] || ($[0] = L => u(c).back())
        }), t("div", Gu, e(k.$t("code9304Slot")), 1)]), t("div", Ru, [y(" big jiang "), t("div", Bu, [t("div", Mu, [t("img", {
            src: u(Ft)("home", "award"),
            alt: ""
        }, null, 8, Au), q(" " + e(k.$t("code9309")), 1)]), t("div", Pu, [q(e(k.$t("awarDesc1")), 1), Du, q(" " + e(k.$t("awarDesc2")) + " ", 1), t("span", Ou, e(u(Lt)(p.value)), 1)]), t("div", qu, [(n(!0),
        a(S, null, B(b.value.slice(0, 3), L => (n(),
        a("div", ju, [t("div", {
            class: "bg",
            style: ue({
                backgroundImage: `url(${L.imgUrl})`
            })
        }, null, 4), t("div", Hu, [t("div", Wu, [t("div", Eu, e(L == null ? void 0 : L.gameName), 1), t("div", Fu, e(L == null ? void 0 : L.multiple) + "X", 1)]), t("div", Vu, e(u(Lt)(L == null ? void 0 : L.bonusAmount)), 1)])]))), 256))]), t("div", {
            class: "look_more",
            onClick: _
        }, e(k.$t("lookBigAward")) + " >>", 1)]), Uu, y(" Games images containers starts from here "), t("div", Ku, [t("div", Xu, [(n(!0),
        a(S, null, B(o.value, (L, f) => (n(),
        a("img", {
            key: f,
            src: L.vendorImg,
            onClick: T => d(L)
        }, null, 8, Qu))), 128))]), N(Ue)]), y(" Today's Profit Ranking "), t("div", Zu, e(k.$t("homename1")), 1), t("div", Yu, [t("div", Ju, [N(Ye)])])])], 64))
    }
});
const ed = F(td, [["__scopeId", "data-v-dbfeadbc"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/views/home/Slots/index.vue"]])
  , fB = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: ed
}, Symbol.toStringTag, {
    value: "Module"
}))
  , id = {
    class: "originalmainContainer"
}
  , nd = {
    class: "originalmainContainer_title"
}
  , ad = {
    class: "GameContainer"
}
  , od = {
    class: "GameContainer_games"
}
  , sd = ["src", "onClick"]
  , ld = {
    class: "WinningContainer"
}
  , cd = {
    class: "Winningdata"
}
  , rd = {
    class: "profitRanking"
}
  , ud = V({
    __name: "index",
    setup(s) {
        const {goGame: i} = yi()
          , {gameData: o} = gi()
          , r = Q( () => o.Sport)
          , p = ut()
          , b = () => {
            p.push("/")
        }
        ;
        return (l, c) => (n(),
        a(S, null, [t("div", id, [t("div", {
            class: "backSvg",
            onClick: b
        }), t("div", nd, e(l.$t("PhysicalEducation")), 1)]), y(" Games images containers starts from here "), t("div", ad, [t("div", od, [(n(!0),
        a(S, null, B(r.value, (g, d) => (n(),
        a("img", {
            key: d,
            src: g.vendorImg,
            onClick: m => u(i)(g)
        }, null, 8, sd))), 128))]), N(Ue)]), y(" Today's Profit Ranking "), t("div", ld, e(l.$t("homename1")), 1), t("div", cd, [t("div", rd, [N(Ye)])])], 64))
    }
});
const dd = F(ud, [["__scopeId", "data-v-f8ca9d4e"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/views/home/eSports/index.vue"]])
  , yB = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: dd
}, Symbol.toStringTag, {
    value: "Module"
}));
function pd(s, i, o={
    immediate: !1
}) {
    const r = v(!1);
    let p = null;
    const b = () => {
        const d = `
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
          , m = new Blob([d],{
            type: "application/javascript"
        });
        return new Worker(URL.createObjectURL(m))
    }
      , l = () => {
        p && (r.value = !0,
        p.postMessage({
            command: "start",
            interval: i
        }))
    }
      , c = () => {
        p && (r.value = !1,
        p.postMessage({
            command: "pause"
        }))
    }
      , g = () => {
        r.value || l()
    }
    ;
    return Ct( () => {
        p = b(),
        p.onmessage = d => {
            d.data === "tick" && s()
        }
        ,
        o.immediate && l()
    }
    ),
    xi( () => {
        c(),
        p == null || p.terminate(),
        p = null
    }
    ),
    {
        start: l,
        pause: c,
        resume: g,
        isActive: r
    }
}
const gd = {
    class: "game-right"
}
  , md = {
    class: "game-text"
}
  , bd = ["src"]
  , _d = V({
    __name: "index",
    setup(s) {
        const i = Qe()
          , o = v(null)
          , r = v(!1)
          , p = ut()
          , {css: b, load: l, unload: c} = Bo("")
          , {getSelfCustomerServiceLink: g} = os({
            ServerType: 2
        })
          , d = v(0)
          , m = Q( () => {
            if (!tn)
                return {};
            if (!r)
                return {
                    height: `${window.innerHeight}px`
                }
        }
        )
          , _ = Q( () => {
            const x = i.query.url;
            if (!x)
                return "";
            const z = ss(x || "");
            return z.startsWith("https:") ? z : `data:text/html;charset=utf-8,${encodeURIComponent(z)}`
        }
        )
          , k = Q( () => {
            const x = i.query.vendorCode;
            return x || ""
        }
        )
          , $ = Q( () => !tn && !["PG"].includes(k.value));
        Q( () => r.value ? !1 : !["ARLottery"].includes(k.value));
        function L() {
            tn && setTimeout( () => {
                window.matchMedia("(orientation: landscape)").matches ? (b.value = `
            	    body #app { width: 100%; }
            	`,
                r.value = !0,
                document.documentElement.classList.add("landscape")) : (b.value = "",
                r.value = !1,
                document.documentElement.classList.remove("landscape"))
            }
            , 10)
        }
        Ji(window, "resize", L),
        Ji(window, "orientationchange", L),
        Ji(window, "message", x => {
            x.data === "game" && p.go(-1)
        }
        );
        const f = v(null)
          , T = () => {
            C()
        }
          , C = () => {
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
                const x = await ls();
                x.code === 0 && (d.value = x.data.balance)
            } catch {}
        }
        const {pause: w} = pd( () => {
            I()
        }
        , 1e3 * 12, {
            immediate: !0
        });
        return Ct(async () => {
            L(),
            l(),
            C(),
            window.addEventListener("resize", C),
            setTimeout( () => {
                I()
            }
            , 2e3)
        }
        ),
        Ee( () => {
            c(),
            w(),
            window.removeEventListener("resize", C),
            document.documentElement.classList.remove("landscape"),
            f.value && (f.value.src = "about:blank",
            f.value.remove(),
            f.value = null)
        }
        ),
        (x, z) => {
            const G = W("svg-icon")
              , M = W("NavBar");
            return $.value ? y("v-if", !0) : (n(),
            a("div", {
                key: 0,
                class: "game-iframe",
                ref_key: "fullscreenElement",
                ref: o,
                style: ue({
                    height: m.value
                })
            }, [["ARLottery"].includes(k.value) ? y("v-if", !0) : (n(),
            J(M, {
                key: 0,
                class: R({
                    "landscape-nav": r.value
                }),
                "left-arrow": "",
                onClickLeft: z[2] || (z[2] = A => u(p).push({
                    name: "home"
                }))
            }, {
                right: D( () => [t("div", gd, [t("span", md, [N(G, {
                    name: "game_moneyb"
                }), q(" " + e(u(Lt)(d.value)), 1)]), t("span", {
                    class: "game-icon",
                    onClick: z[0] || (z[0] = Yt(A => h(), ["stop"]))
                }, [N(G, {
                    name: "icon_addwallet"
                })]), t("span", {
                    class: "game-icon",
                    onClick: z[1] || (z[1] = Yt(A => u(g)(), ["stop"]))
                }, [N(G, {
                    name: "icon_customer3"
                })])])]),
                _: 1
            }, 8, ["class"])), _.value ? (n(),
            a("iframe", {
                key: 1,
                class: R({
                    lotteryfull: ["ARLottery"].includes(k.value),
                    landscape: r.value
                }),
                sandbox: "allow-forms allow-orientation-lock allow-scripts allow-same-origin allow-top-navigation allow-popups",
                allowfullscreen: "true",
                ref_key: "iframeRef",
                ref: f,
                src: _.value,
                onLoad: T
            }, null, 42, bd)) : y("v-if", !0)], 4))
        }
    }
});
const vd = F(_d, [["__scopeId", "data-v-bc67dde2"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/views/home/game/index.vue"]])
  , $B = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: vd
}, Symbol.toStringTag, {
    value: "Module"
}))
  , kd = [{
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
  , hd = [{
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
  , fd = [{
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
  , yd = s => Le(Ne.GetMyBingo18HistoryBetting, s)
  , $d = () => Le(Ne.GetBinguoGameConfig)
  , Td = () => Le(Ne.GetBingo18OddsList)
  , Cd = () => Le(Ne.GetGameBingo18Issue)
  , wd = () => Le(Ne.GetBingo18LastGameResult)
  , Ld = s => Le(Ne.GetBingo18BetAmount, s)
  , Nd = s => Le(Ne.Bingo18Betting, s)
  , Ma = () => Le(Ne.GetBingo18Last50Result)
  , zd = () => Le(Ne.GetTrendstatistics)
  , Id = () => Le(Ne.GetLotteryRankList)
  , xd = () => Le(Ne.GetLotteryResult7Day)
  , Sd = s => Le(Ne.GetUserRankList, {
    uid: s
})
  , ce = Ht({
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
  , {t: ri} = Ri.global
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
        let k = []
          , $ = [];
        for (let L = 0; L < ce.last50List.length; L++)
            $.length < 5 || (k.push($),
            $ = []),
            $.push(ce.last50List[L].resultSum),
            L === ce.last50List.length - 1 && k.push($);
        return k
    }
    )
      , o = Q( () => {
        let k = ce.last50List.map(L => L.resultSum)
          , $ = m(k).slice(0, 10).reverse();
        return $.forEach(L => {
            if (L.length < 5) {
                let f = 5 - L.length;
                for (let T = 0; T < f; T++)
                    L.push("")
            }
        }
        ),
        $
    }
    )
      , r = Q( () => ce.last50List.map(k => {
        const $ = k.result.split("")
          , L = {};
        for (let f = 1; f <= 6; f++)
            L["num" + f] = $.filter(T => T === f.toString()).length;
        return {
            issueNo: k.issueNo,
            sum: k.resultSum,
            ...L
        }
    }
    ))
      , p = async () => {
        const k = await st(xd());
        if (k != null && k.data) {
            zi.value = [{
                title: ri("time"),
                key: "issueEndTime",
                isLockColumn: !0,
                isSlot: !0,
                width: "50px",
                cusTdClass: "column_time"
            }];
            let $ = k.data.reverse();
            [...new Set(k.data.map(C => C.startDate))].slice(0, 7).reverse().forEach( (C, h) => {
                zi.value.push({
                    key: "time_index_" + h,
                    title: C,
                    isSlot: !0
                })
            }
            );
            let f = b($, "issueEndTime")
              , T = [];
            Object.entries(f).forEach( ([C,h]) => {
                let I = {};
                h.forEach( (w, x) => {
                    var G;
                    let z = (G = zi.value.find(M => M.title === w.startDate)) == null ? void 0 : G.key;
                    I[`${z}`] = w
                }
                ),
                T.push({
                    issueEndTime: C,
                    ...I
                })
            }
            ),
            ce.last7Day = T.sort( (C, h) => {
                const I = C.issueEndTime.split(":")
                  , w = h.issueEndTime.split(":")
                  , x = parseInt(I[0])
                  , z = parseInt(I[1])
                  , G = parseInt(w[0])
                  , M = parseInt(w[1]);
                return x === G ? z - M : x - G
            }
            )
        }
    }
    ;
    function b(k, $) {
        const L = {};
        return k.forEach(f => {
            const T = f[$];
            L[T] || (L[T] = []),
            L[T].push(f)
        }
        ),
        L
    }
    const l = async () => {
        const k = await st(Id());
        k != null && k.data && (ce.trendList = k.data);
        const L = De().getUserInfo
          , f = await st(Sd(L.userId));
        f != null && f.data && (f.data < 100 && (ce.isTrend = !0),
        ce.userRank = f.data)
    }
      , c = async () => {
        const k = await st(Ma());
        k != null && k.data && (ce.last50List = k.data)
    }
      , g = async () => {
        const k = await st(zd());
        k && (ce.resultSumTrend = k.data.resultSumTrend,
        ce.smallAndBigTrend = k.data.smallAndBigTrend,
        ce.threeSameTrend = k.data.threeSameTrend,
        ce.twoSameTrend = k.data.twoSameTrend)
    }
      , d = (k, $) => {
        let L = ""
          , f = "";
        return k === 1 ? (Number($) ? L = _(Number($)) : L = s[1][$].class,
        f = s[1].player) : k === 2 ? (L = s[2].class,
        f = s[2].player) : k === 3 ? (Number($) < 5 ? L = "small" : Number($) === 5 ? L = "sum" : L = "big",
        f = s[3].player) : k === 4 && ($.includes("*") ? L = "big" : /[123]/.test($) ? L = "small" : L = "big",
        f = s[4].player),
        {
            className: L,
            playerName: f
        }
    }
    ;
    function m(k) {
        const $ = []
          , L = [];
        let f = "";
        const T = h => h < 10 ? "small" : h > 11 ? "big" : "sum"
          , C = (h, I) => {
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
        for (let h = 0; h < k.length; h++) {
            const I = k[h]
              , w = T(I);
            if ($.length === 0 || w !== f) {
                $.push([I]),
                f = w,
                L.push(f);
                continue
            }
            if ($[$.length - 1].length < 5)
                $[$.length - 1].push(I);
            else {
                let x = C(w, L)
                  , z = $[$.length - x].length;
                z === 5 ? ($.splice($.length - x, 0, [I]),
                L.push(w)) : (z > 5,
                $[$.length - x].unshift(I))
            }
            f = w
        }
        return $
    }
    const _ = k => Number(k) < 10 ? "small" : Number(k) > 11 ? "big" : "sum";
    return {
        store: ce,
        last50Result: i,
        last50Record: o,
        last50RecordResult: r,
        columnOptions: zi,
        filterStyle: _,
        filterGameType: d,
        getTrendstatistics: g,
        getLotteryRankList: l,
        getLotteryResult7Day: p,
        getBingo18Last50Result: c
    }
}
  , Gd = {
    class: "noticeBar__container"
}
  , Rd = {
    class: "noticeBar__container-body"
}
  , Bd = {
    key: 0,
    class: "noticeBar__container-body-text"
}
  , Md = V({
    __name: "index",
    props: {
        color: {
            type: String,
            required: !0,
            default: "red"
        }
    },
    setup(s) {
        const i = ut()
          , o = De()
          , r = v(null)
          , p = v(o.messageList)
          , b = async () => {
            const l = await st(cs({
                pageNo: 1,
                pageSize: 5
            }));
            if (l) {
                if (o.setMessage(l.data.list),
                p.value = l.data.list,
                !p.value.length)
                    return;
                r.value && clearInterval(r.value),
                r.value = setInterval( () => {
                    p.value.push(p.value.shift())
                }
                , 7e3)
            }
        }
        ;
        return Ct( () => {
            p.value || setTimeout( () => {
                b()
            }
            , 1e3)
        }
        ),
        (l, c) => {
            var d;
            const g = W("svg-icon");
            return n(),
            a("div", Gd, [N(g, {
                name: "noticeBarSpeaker"
            }), t("div", Rd, [p.value && p.value[0] && p.value[0].siteMessage ? (n(),
            a("div", Bd, e((d = p.value[0]) == null ? void 0 : d.siteMessage), 1)) : y("v-if", !0)]), t("button", {
                onClick: c[0] || (c[0] = m => u(i).push({
                    name: "Notification"
                })),
                class: "hotIcon"
            }, e(l.$t("more")), 1)])
        }
    }
})
  , Ti = F(Md, [["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/Home/NoticeBar/index.vue"]])
  , Ad = {
    class: "ar-searchbar__selector"
}
  , Pd = {
    key: 0,
    class: "noSelect"
}
  , Dd = {
    key: 1,
    class: "ar-searchbar__selector-default"
}
  , Od = V({
    __name: "Calendar",
    emits: ["confirm"],
    setup(s, {expose: i, emit: o}) {
        const {minDate: r, maxDate: p} = da()
          , b = v("")
          , l = v("")
          , c = v(!1)
          , g = _ => `${_.getFullYear()}-${_.getMonth() + 1}-${_.getDate()}`
          , d = async _ => {
            c.value = !1;
            const [k,$] = _;
            b.value = g(k),
            l.value = g($),
            o("confirm")
        }
        ;
        function m() {
            c.value = !0
        }
        return i({
            startDateValue: b,
            endDateValue: l
        }),
        (_, k) => {
            const $ = W("van-icon")
              , L = W("van-calendar");
            return n(),
            a(S, null, [t("div", Ad, [t("div", {
                onClick: m
            }, [b.value === "" || l.value === "" ? (n(),
            a("span", Pd, e(_.$t("datePick")), 1)) : (n(),
            a("span", Dd, e(b.value) + "/" + e(l.value), 1)), N($, {
                name: "arrow-down"
            })])]), y(`<ArSelect @click-select="onClickSelectT" :selectName="$t('datePick')|| (startDateValue / endDateValue )"></ArSelect>`), y(' <van-popup v-model:show="showDataPick" round position="bottom"> '), N(L, {
                show: c.value,
                "onUpdate:show": k[0] || (k[0] = f => c.value = f),
                type: "range",
                onConfirm: d,
                "min-date": u(r),
                "max-date": u(p),
                teleport: "body"
            }, null, 8, ["show", "min-date", "max-date"]), y(" </van-popup> ")], 64)
        }
    }
})
  , qd = F(Od, [["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/common/Calendar.vue"]])
  , jd = s => (It("data-v-1115ff02"),
s = s(),
xt(),
s)
  , Hd = {
    class: "x-4d-head"
}
  , Wd = {
    class: "menu"
}
  , Ed = ["onClick"]
  , Fd = {
    class: "main"
}
  , Vd = {
    class: "item"
}
  , Ud = jd( () => t("div", {
    class: "box"
}, [t("div")], -1))
  , Kd = [Ud]
  , Xd = {
    class: "mask"
}
  , Qd = ["onClick"]
  , Zd = {
    class: "img"
}
  , Yd = V({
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
        const r = Mo(s, "modelValue", i)
          , p = (m, _) => {
            i("onLotteryTab", m, _)
        }
          , b = (m, _) => {
            i("onTime", m, _)
        }
          , l = () => {
            r.value = !0
        }
          , c = () => {
            r.value = !1
        }
          , g = () => {
            r.value ? c() : l()
        }
          , d = v(null);
        return Ao(d, m => {
            r.value = !1
        }
        ),
        (m, _) => {
            var L;
            const k = W("van-skeleton")
              , $ = Dt("lazy");
            return n(),
            a("div", Hd, [t("div", {
                class: "time",
                ref_key: "target",
                ref: d
            }, [t("div", {
                class: "box",
                onClick: g
            }, e(m.timeVal.replace(/-/g, "/")) + " " + e(m.timeWeek(m.timeVal)), 1), gt(t("div", Wd, [t("h3", {
                onClick: c
            }, e(m.$t("Drawdate")), 1), t("ul", null, [(n(!0),
            a(S, null, B(m.lotteryTab, (f, T) => (n(),
            a("li", {
                class: R([m.timeVal == f.date ? "active" : ""]),
                key: T,
                onClick: C => b(f, T)
            }, e(f.date.replace(/-/g, "/")) + " " + e(m.timeWeek(f.date)), 11, Ed))), 128))])], 512), [[Zt, u(r)]])], 512), t("div", Fd, [N(k, {
                loading: !((L = m.lotteryTab[m.timeIndex]) != null && L.games),
                class: "flex"
            }, {
                template: D( () => [(n(),
                a(S, null, B(10, () => t("div", Vd, Kd)), 64))]),
                default: D( () => {
                    var f;
                    return [gt(t("div", Xd, null, 512), [[Zt, u(r)]]), (n(!0),
                    a(S, null, B((f = m.lotteryTab[m.timeIndex]) == null ? void 0 : f.games, (T, C) => (n(),
                    a("div", {
                        class: "item",
                        key: C,
                        onClick: h => p(T, C)
                    }, [t("div", {
                        class: R(["box", [m.lotteryList.includes(T.type) ? "active" : ""]])
                    }, [gt(t("img", Zd, null, 512), [[$, T.typeImg]])], 2)], 8, Qd))), 128))]
                }
                ),
                _: 1
            }, 8, ["loading"])])])
        }
    }
});
const Jd = F(Yd, [["__scopeId", "data-v-1115ff02"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/views/home/AllLotteryGames/4D/components/lotterylist.vue"]])
  , tp = {
    class: "betType"
}
  , ep = {
    class: "title"
}
  , ip = {
    class: "betType-list"
}
  , np = {
    class: "item action"
}
  , ap = ["onClick"]
  , op = V({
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
        const o = r => {
            i("onBetType", r)
        }
        ;
        return (r, p) => {
            const b = W("van-skeleton");
            return n(),
            a(S, null, [y(" 投注类型 "), t("div", tp, [t("h4", ep, e(r.$t("xosoTxt78")), 1), t("ul", ip, [N(b, {
                loading: !r.betTypeList,
                class: "flex"
            }, {
                template: D( () => [(n(),
                a(S, null, B(7, () => t("li", np)), 64))]),
                default: D( () => [(n(!0),
                a(S, null, B(r.betTypeList, (l, c) => (n(),
                a("li", {
                    class: R([r.betType.includes(l) ? "item action" : "item"]),
                    onClick: g => o(l),
                    key: c
                }, e(r.$t("d4gameType" + l)), 11, ap))), 128))]),
                _: 1
            }, 8, ["loading"])])])], 2112)
        }
    }
});
const sp = F(op, [["__scopeId", "data-v-40039812"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/views/home/AllLotteryGames/4D/components/bettype.vue"]])
  , lp = {
    class: "howPay"
}
  , cp = {
    class: "title"
}
  , rp = {
    class: "howPay-list"
}
  , up = {
    class: "item"
}
  , dp = {
    key: 0,
    class: "icon"
}
  , pp = V({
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
          , r = l => l.includes(5) ? l.slice(0, -1) : l
          , p = l => {
            let c = !1
              , g = (l === 2 || l === 3) && o.banBetPay === 1 || o.rollNum > 0
              , d = o.duplex ? (l === 2 || l === 3 || l === 4) && o.banBetPay === 1 : l === 2 && (l === 2 || l === 3) && o.banBetPay === 1;
            return (g || d) && (c = !0),
            c
        }
          , b = l => {
            i("onBetpay", l)
        }
        ;
        return (l, c) => {
            const g = W("van-icon")
              , d = W("van-button")
              , m = W("van-skeleton");
            return n(),
            a(S, null, [y(" 玩法 "), t("div", lp, [t("h4", cp, e(l.$t("gamePlay")), 1), t("ul", rp, [N(m, {
                loading: !r(l.betPayList),
                class: "flex"
            }, {
                template: D( () => [(n(),
                a(S, null, B(4, () => t("li", up)), 64))]),
                default: D( () => [(n(!0),
                a(S, null, B(r(l.betPayList), (_, k) => (n(),
                J(d, {
                    plain: "",
                    disabled: p(_),
                    class: R([_ == l.betPayId ? "item action" : "item"]),
                    onClick: $ => b(_),
                    key: k
                }, {
                    default: D( () => [q(e(l.$t("d4gamePay" + _)) + " ", 1), _ == l.betPayId ? (n(),
                    a("i", dp, [N(g, {
                        name: "success"
                    })])) : y("v-if", !0)]),
                    _: 2
                }, 1032, ["disabled", "class", "onClick"]))), 128))]),
                _: 1
            }, 8, ["loading"])])])], 2112)
        }
    }
});
const gp = F(pp, [["__scopeId", "data-v-42192c16"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/views/home/AllLotteryGames/4D/components/betpay.vue"]])
  , mp = {
    class: "betAmount"
}
  , bp = {
    class: "title"
}
  , _p = {
    class: "betAmount-list"
}
  , vp = ["onClick"]
  , kp = V({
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
        const o = r => {
            i("onAmount", r)
        }
        ;
        return (r, p) => (n(),
        a("div", mp, [t("h4", bp, e(r.$t("betAmounts")), 1), t("ul", _p, [(n(!0),
        a(S, null, B(r.list, (b, l) => (n(),
        a("li", {
            class: R([b == r.count ? "item active" : "item"]),
            onClick: c => o(b),
            key: l
        }, e(b), 11, vp))), 128))])]))
    }
});
const hp = F(kp, [["__scopeId", "data-v-1c2e9816"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/views/home/AllLotteryGames/4D/components/betamount.vue"]])
  , fp = s => (It("data-v-f88540df"),
s = s(),
xt(),
s)
  , yp = {
    class: "select"
}
  , $p = {
    class: "tab"
}
  , Tp = ["onClick"]
  , Cp = fp( () => t("span", null, "ALL", -1))
  , wp = {
    class: "numList"
}
  , Lp = ["onClick"]
  , Np = V({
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
          , r = (p, b) => {
            i("addNumber", p, b)
        }
        ;
        return (p, b) => (n(),
        a("div", yp, [t("ul", $p, [(n(!0),
        a(S, null, B(p.tabList, (l, c) => (n(),
        a("li", {
            onClick: g => o(l.type),
            class: R(p.allActive.includes(l.type) ? "active" : ""),
            key: c
        }, [q(e(l.name) + " ", 1), Cp], 10, Tp))), 128))]), t("div", wp, [(n(!0),
        a(S, null, B(p.numList, (l, c) => (n(),
        a("ul", {
            key: c
        }, [(n(),
        a(S, null, B(10, (g, d) => t("li", {
            class: R([l != null && l.list.includes(d) ? "action" : ""]),
            key: g,
            onClick: m => r(c, d)
        }, e(d), 11, Lp)), 64))]))), 128))])]))
    }
});
const zp = F(Np, [["__scopeId", "data-v-f88540df"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/views/home/AllLotteryGames/4D/components/duplexbet.vue"]])
  , Ip = {
    class: "foot"
}
  , xp = {
    class: "item"
}
  , Sp = {
    class: "marks"
}
  , Gp = {
    class: "item"
}
  , Rp = {
    class: "marks"
}
  , Bp = V({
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
          , r = () => {
            o.totalAmount > 0 && i("onBet")
        }
        ;
        return (p, b) => (n(),
        a("div", Ip, [t("div", xp, [t("p", null, e(p.$t("quantity")), 1), t("span", Sp, e(s.betQuantity), 1)]), y('				<div class="bar" />'), t("div", Gp, [t("p", null, e(p.$t("betAmounts")), 1), t("span", Rp, e(u(pa)(s.totalAmount)), 1)]), t("div", {
            class: R(["item bet", [s.totalAmount > 0 ? "active" : ""]]),
            onClick: r
        }, e(p.$t("betting")), 3)]))
    }
});
const Mp = F(Bp, [["__scopeId", "data-v-fd9536f0"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/views/home/AllLotteryGames/4D/components/navfoot.vue"]])
  , Ap = {
    class: "x-bet"
}
  , Pp = {
    class: "x-bet-sub"
}
  , Dp = {
    class: "x-bet-lottery"
}
  , Op = {
    class: "x-bet-title"
}
  , qp = {
    class: "box"
}
  , jp = {
    class: "img"
}
  , Hp = {
    class: "x-bet-type"
}
  , Wp = {
    class: "x-bet-title"
}
  , Ep = {
    class: "box"
}
  , Fp = {
    class: "x-bet-multiple"
}
  , Vp = {
    class: "tit"
}
  , Up = {
    class: "box"
}
  , Kp = {
    class: "multiple-list"
}
  , Xp = {
    class: "box"
}
  , Qp = ["onClick"]
  , Zp = {
    class: "x-bet-list"
}
  , Yp = {
    class: "item"
}
  , Jp = {
    class: "lab"
}
  , tg = {
    class: "number"
}
  , eg = {
    class: "item"
}
  , ig = {
    class: "lab"
}
  , ng = {
    class: "balance"
}
  , ag = {
    class: "item"
}
  , og = {
    class: "lab"
}
  , sg = {
    class: "amount"
}
  , lg = {
    key: 0,
    class: "x-bet-wallet"
}
  , cg = {
    class: "tip"
}
  , rg = {
    class: "x-bet-agree"
}
  , ug = {
    class: "agree"
}
  , dg = {
    class: "x-bet-foot"
}
  , pg = V({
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
          , r = ut()
          , p = T => {
            i("getClear", T)
        }
          , b = T => {
            i("onStepper", T)
        }
          , l = T => {
            i("changeStep", T)
        }
          , c = T => {
            i("onMltiple", T)
        }
          , g = T => {
            i("checkboxChange", T)
        }
          , d = () => {
            i("onCancel")
        }
          , m = () => {
            i("onBet")
        }
          , _ = T => {
            const {lotteryTab: C, timeIndex: h} = o;
            let I = C[h].games.find(w => w.type == T);
            return I == null ? void 0 : I.typeImg
        }
          , {checked: k, betShow: $, countVal: L, preSaleRule: f} = la(o, i);
        return (T, C) => {
            const h = W("van-icon")
              , I = W("van-field")
              , w = W("van-checkbox")
              , x = W("van-popup")
              , z = Dt("lazy");
            return n(),
            J(x, {
                show: u($),
                "onUpdate:show": C[7] || (C[7] = G => re($) ? $.value = G : null),
                position: "bottom",
                "close-on-click-overlay": !1,
                style: {
                    borderRadius: "15px 15px 0 0"
                }
            }, {
                default: D( () => [t("div", Ap, [t("div", Pp, [q(e(T.$t("betting")) + " ", 1), t("div", {
                    class: "clear",
                    onClick: C[0] || (C[0] = G => p(1))
                }, [N(h, {
                    class: "icon",
                    name: "delete-o"
                }), q(e(T.$t("Clear")), 1)])]), y("  "), y(` <div class="x-bet-maxbet" v-if="tipShow"><span class="tip"> {{ $t('d4BetTip',[7000]) }}</span></div> `), t("div", Dp, [t("h5", Op, e(T.$t("ColorSpecies")), 1), t("ul", qp, [(n(!0),
                a(S, null, B(T.lotteryList, (G, M) => (n(),
                a("li", {
                    class: "item",
                    key: M
                }, [gt(t("img", jp, null, 512), [[z, _(G)]])]))), 128))])]), t("div", Hp, [t("h5", Wp, e(T.$t("xosoTxt78")), 1), t("ul", Ep, [(n(!0),
                a(S, null, B(T.betType, (G, M) => (n(),
                a("li", {
                    class: "item",
                    key: M
                }, e(T.$t("d4gameType" + G)), 1))), 128))])]), y(" 投注 "), ke(T.$slots, "default", {}, void 0, !0), t("div", Fp, [t("div", Vp, e(T.$t("multiple")), 1), t("div", Up, [t("div", {
                    class: "li minus",
                    onClick: C[1] || (C[1] = G => b(1))
                }, [N(h, {
                    name: "minus"
                })]), N(I, {
                    class: "digit",
                    modelValue: u(L),
                    "onUpdate:modelValue": C[2] || (C[2] = G => re(L) ? L.value = G : null),
                    type: "digit",
                    maxlength: 5,
                    onInput: l
                }, null, 8, ["modelValue"]), t("div", {
                    class: "li plus",
                    onClick: C[3] || (C[3] = G => b(2))
                }, [N(h, {
                    name: "plus"
                })])])]), t("div", Kp, [t("div", Xp, [(n(!0),
                a(S, null, B(T.multipleList, (G, M) => (n(),
                a("div", {
                    key: M,
                    class: R(u(L) == G ? "active item" : "item"),
                    onClick: A => c(G)
                }, " X" + e(G), 11, Qp))), 128))])]), t("div", Zp, [t("div", Yp, [t("div", Jp, e(T.$t("quantity")), 1), t("div", tg, e(T.betQuantity) + e(T.$t("note")), 1)]), t("div", eg, [t("div", ig, e(T.$t("walletBalance")), 1), t("div", ng, e(u(Lt)(T.balance)), 1)]), t("div", ag, [t("div", og, e(T.$t("betAmounts")), 1), t("div", sg, e(u(pa)(T.totalAmount)), 1), y("K")])]), T.totalAmount > T.balance ? (n(),
                a("div", lg, [t("div", cg, [N(h, {
                    name: "warning-o",
                    color: "var(--norm_red-color)",
                    size: "17"
                }), q(" " + e(T.$t("insufficientWallet")), 1)]), t("div", {
                    class: "txt",
                    onClick: C[4] || (C[4] = G => u(r).push({
                        name: "Recharge"
                    }))
                }, e(T.$t("torecharge")) + " >>", 1)])) : y("v-if", !0), t("div", rg, [N(w, {
                    modelValue: u(k),
                    "onUpdate:modelValue": C[5] || (C[5] = G => re(k) ? k.value = G : null),
                    "checked-color": "var(--main-color)",
                    onChange: g
                }, {
                    default: D( () => [t("div", ug, e(T.$t("agree")), 1)]),
                    _: 1
                }, 8, ["modelValue"]), t("span", {
                    class: "txt",
                    onClick: C[6] || (C[6] = G => f.value = !0)
                }, e(T.$t("presaleRules")), 1)])]), t("div", dg, [t("div", {
                    class: "cancel",
                    onClick: d
                }, e(T.$t("cancel")), 1), t("div", {
                    class: "bet",
                    onClick: m
                }, e(T.$t("betting")), 1)])]),
                _: 3
            }, 8, ["show"])
        }
    }
});
const gg = F(pg, [["__scopeId", "data-v-3557dd80"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/views/home/AllLotteryGames/4D/components/betpopup.vue"]])
  , mg = {
    class: "x-bet"
}
  , bg = {
    key: 0,
    class: "x-bet-box"
}
  , _g = {
    class: "item"
}
  , vg = {
    class: "pay"
}
  , kg = {
    class: "txt"
}
  , hg = {
    class: "item"
}
  , fg = {
    class: "num"
}
  , yg = {
    class: "txt"
}
  , $g = {
    key: 1,
    class: "x-bet-pay"
}
  , Tg = {
    class: "x-bet-title"
}
  , Cg = {
    class: "name"
}
  , wg = {
    key: 2,
    class: "x-bet-dupleList"
}
  , Lg = {
    class: "digits"
}
  , Ng = {
    class: "sub"
}
  , zg = {
    class: "list"
}
  , Ig = {
    class: "item"
}
  , xg = V({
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
        a("div", mg, [y(" 输入投注 "), i.tabId === 1 ? (n(),
        a("div", bg, [t("div", _g, [t("span", vg, e(i.$t("d4gamePay" + i.betPay)), 1), t("p", kg, e(i.$t("gamePlay")), 1)]), t("div", hg, [t("span", fg, e(i.num), 1), t("p", yg, e(i.$t("bettingnumber")), 1)])])) : y("v-if", !0), y(" 选择投注 "), i.tabId === 2 ? (n(),
        a("div", $g, [t("h5", Tg, e(i.$t("gamePlay")), 1), t("div", Cg, e(i.$t("d4gamePay" + i.betPay)), 1)])) : y("v-if", !0), i.tabId === 2 ? (n(),
        a("div", wg, [(n(!0),
        a(S, null, B(i.dupleList, (r, p) => (n(),
        a("div", {
            class: "box",
            key: p
        }, [t("div", Lg, [t("div", Ng, e(i.tabList[p].name), 1), t("div", zg, [(n(!0),
        a(S, null, B(r.list, (b, l) => (n(),
        a("div", {
            class: "num",
            key: l
        }, [t("div", Ig, e(b), 1)]))), 128))])])]))), 128))])) : y("v-if", !0)]))
    }
});
const Sg = F(xg, [["__scopeId", "data-v-d0caa9aa"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/views/home/AllLotteryGames/4D/components/betcontent.vue"]])
  , Yn = v(!1)
  , an = v(!1)
  , Jn = v(0)
  , Ii = v()
  , ta = v();
function mi() {
    const s = Ht({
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
      , {t: i} = vt()
      , {setLoading: o} = Gi()
      , r = v("")
      , p = v(1)
      , b = v(!0)
      , l = v(!1)
      , c = v(!1)
      , g = v([{}])
      , d = v()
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
      , k = Q( () => s.timeVal)
      , $ = Q( () => s.timeIndex)
      , L = Q( () => s.lotteryList)
      , f = Q( () => s.lotteryTab)
      , T = Q( () => s.tabId)
      , C = Q( () => s.rollNum)
      , h = Q( () => s.betType)
      , I = Q( () => s.betTypeList)
      , w = Q( () => s.betPay)
      , x = Q( () => s.betPayList)
      , z = Q( () => s.betAmount)
      , G = Q( () => s.totalAmount)
      , M = Q( () => s.betQuantity)
      , A = Q( () => s.banbetpay)
      , P = Q( () => s.dupleList)
      , H = Q( () => s.allActive)
      , X = Q( () => s.multipleList)
      , at = Q( () => s.betAmountList)
      , ct = Q( () => s.duplex)
      , it = Q( () => s.balance)
      , ot = U => {
        const et = [i("Sunday"), i("Monday"), i("Tuesday"), i("Wednesday"), i("Thursday"), i("Friday"), i("Saturday")]
          , mt = new Date(U);
        return et[mt.getDay()]
    }
      , Y = (U, et) => {
        s.timeIndex = et,
        s.timeVal = U.date,
        Ot(1),
        Yn.value = !1
    }
      , dt = (U, et) => {
        if (s.lotteryList.includes(U.type)) {
            let mt = s.lotteryList.indexOf(U.type);
            s.lotteryList.splice(mt, 1)
        } else
            s.lotteryList.push(U.type);
        tt(s.betType.length, s.betAmount, s.betPay)
    }
      , Rt = U => {
        s.tabId = U,
        Ot(0)
    }
      , Ot = U => {
        r.value = "",
        s.betPay = 1,
        s.rollNum = 0,
        s.betType.length = 0,
        s.betAmount = s.betAmountList[0],
        s.dupleList.forEach(et => et.list = []),
        s.allActive.length = 0,
        p.value = 1,
        bt(),
        c.value = !1,
        U == 1 && (s.lotteryList.length = 0)
    }
      , bt = () => {
        s.totalAmount = 0,
        s.betQuantity = 0,
        s.banbetpay = 0
    }
      , qt = () => {
        if (s.rollNum >= 2 || r.value.length >= 4)
            return Pt(i("EnterTip"));
        s.betPay = 5,
        r.value += "R",
        s.rollNum = wt(r.value.split("")),
        tt(s.betType.length, s.betAmount, s.betPay)
    }
      , Vt = U => {
        r.value = U.target.value,
        r.value == "" && (s.betPay = 1),
        r.value.length !== 4 ? bt() : Tt(U.target.value) ? (tt(s.betType.length, s.betAmount, s.betPay),
        s.banbetpay = ft(r.value),
        s.banbetpay === 1 && (s.betPay = 1)) : (r.value = "",
        s.betPay = 1,
        Pt(i("FormatTip1"))),
        s.rollNum = wt(r.value.split(""))
    }
      , yt = U => {
        if (U.target.value == "" || U.target.value.length !== 4)
            return;
        Tt(U.target.value) || (r.value = "",
        s.betPay = 1,
        Pt(i("FormatTip1")))
    }
      , Tt = U => /^[0-9]{4}|\R[0-9]{3}|[0-9]{1}\R[0-9]{2}|[0-9]{2}\R[0-9]{1}|\R[0-9]{2}\R|[0-9]{2}\R{2}|\R{2}[0-9]{2}|[0-9]{3}\R|[0-9]\R{2}[0-9]|[0-9]\R[0-9]\R|\R[0-9]\R[0-9]$/.test(U)
      , wt = U => {
        let et = U.indexOf("R")
          , mt = 0;
        for (; et !== -1; )
            mt++,
            et = U.indexOf("R", et + 1);
        return mt
    }
      , $t = U => {
        const {betType: et, betAmount: mt, betPay: Nt} = s;
        if (et.includes(U)) {
            let Wt = et.indexOf(U);
            et.splice(Wt, 1)
        } else
            et.push(U);
        tt(et.length, mt, Nt)
    }
      , lt = U => {
        s.betPay = U,
        tt(s.betType.length, s.betAmount, U)
    }
      , Z = U => {
        s.betAmount = U,
        tt(s.betType.length, U, s.betPay)
    }
      , tt = (U, et, mt) => {
        let {tabId: Nt, dupleList: Wt, lotteryList: At} = s;
        if (Nt === 1) {
            if (r.value.length !== 4)
                return !1;
            O(U, et, r.value, mt)
        } else if (ze(Wt))
            s.betQuantity = kt(Wt) * At.length * s.betType.length,
            s.totalAmount = s.betQuantity * et * At.length * p.value;
        else {
            const Ut = Wt.map(jt => jt.list[0]).join("");
            if (Ut.length !== 4)
                return;
            s.banbetpay = ft(Ut),
            O(U, et, Ut, mt)
        }
    }
      , O = (U, et, mt, Nt) => {
        let {rollNum: Wt, lotteryList: At} = s
          , Ut = U * et * At.length * p.value
          , jt = U * At.length
          , ee = 0
          , le = 0;
        if (Nt === 1 || Nt === 2)
            ee = Ut,
            le = jt;
        else if (Nt === 3) {
            const je = ft(mt);
            ee = Ut * je,
            le = jt * je
        } else if (Nt === 4) {
            const je = nt(mt);
            ee = Ut * (je ? 1 : 2),
            le = jt * (je ? 1 : 2)
        } else
            Nt === 5 && (ee = Ut * (Wt > 0 ? Wt == 1 ? 10 : 10 * 10 : 0),
            le = jt * (Wt > 0 ? Wt == 1 ? 10 : 10 * 10 : 0));
        s.totalAmount = ee,
        s.betQuantity = le
    }
      , nt = U => U === U.split("").reverse().join("");
    function ft(U) {
        function et(jt) {
            return jt <= 1 ? 1 : jt * et(jt - 1)
        }
        let mt = U.split("").map(Number)
          , Nt = [...new Set(mt)]
          , Wt = et(mt.length)
          , At = 1;
        for (const jt of Nt) {
            const ee = mt.filter(le => le === jt).length;
            At *= et(ee)
        }
        return Wt / At
    }
    const Bt = U => {
        const {dupleList: et, allActive: mt, betType: Nt, betAmount: Wt} = s;
        if (et[U].list = [],
        mt.includes(U)) {
            let At = mt.indexOf(U);
            mt.splice(At, 1)
        } else {
            mt.push(U);
            for (let At = 0; At < 10; At++)
                et[U].list.push(At)
        }
        ae(),
        tt(Nt.length, Wt)
    }
      , ve = (U, et) => {
        const {dupleList: mt, allActive: Nt, betType: Wt, betAmount: At, betPay: Ut} = s
          , jt = mt[U].list;
        if (jt.includes(et)) {
            let ee = jt.indexOf(et);
            jt.splice(ee, 1)
        } else
            jt.push(et);
        if (jt.length === 10)
            Nt.push(U);
        else if (Nt.includes(U)) {
            let ee = Nt.indexOf(U);
            Nt.splice(ee, 1)
        }
        if (ae(),
        kt(mt) > 0) {
            if (tt(Wt.length, At, Ut),
            kt(mt) === 1) {
                const ee = mt.map(le => le.list[0]).join("");
                s.banbetpay = ft(ee)
            }
            s.banbetpay === 1 && (s.betPay = 1)
        } else
            ze(mt) ? s.banbetpay = ze(mt) ? 1 : 0 : bt()
    }
      , ae = () => {
        const {dupleList: U} = s;
        s.duplex = ze(U),
        s.banbetpay = ze(U) ? 1 : 0,
        ze(U) && (s.betPay = 1)
    }
    ;
    function ze(U) {
        for (let et = 0; et < U.length; et++) {
            const mt = U[et].list;
            if (Array.isArray(mt) && mt.length > 1)
                return !0
        }
        return !1
    }
    function kt(U) {
        let et = 1;
        return U.forEach( (mt, Nt) => {
            et *= mt.list.length
        }
        ),
        et
    }
    const Ie = () => {
        c.value = !0
    }
      , Re = U => {
        const {betType: et, betAmount: mt, betPay: Nt} = s;
        switch (U) {
        case 1:
            p.value > 1 && p.value--;
            break;
        case 2:
            p.value++;
            break
        }
        tt(et.length, mt, Nt)
    }
      , xe = U => {
        const {betType: et, betAmount: mt, betPay: Nt} = s;
        p.value = U.target.value,
        tt(et.length, mt, Nt)
    }
      , Fe = U => {
        const {betType: et, betAmount: mt, betPay: Nt} = s;
        p.value = U,
        tt(et.length, mt, Nt)
    }
      , zt = U => {
        b.value = U
    }
      , $e = () => {
        const {lotteryList: U, lotteryTab: et, timeIndex: mt, tabId: Nt, betPay: Wt, betType: At, betQuantity: Ut, betAmount: jt, dupleList: ee, totalAmount: le, balance: je} = s;
        if (le > je)
            return Pt(i("wfDesc3"));
        if (Ut / U.length > 7e3)
            return Pt(i("d4BetTip", [7e3]));
        if (!b.value)
            return Pt(i("agreePresaleRules"));
        let pe = {};
        pe.type = U,
        pe.gameType = Wt;
        let hi = "";
        Nt === 1 ? hi = r.value : hi = ee.map(ni => ni.list.sort( (Me, He) => Me - He).join(",")).join("|"),
        pe.betContent = hi,
        pe.betType = At,
        pe.betMethod = Nt,
        pe.betNumber = Ut,
        pe.multiple = Number(p.value),
        pe.amount = jt,
        pe.issueNumber = U.map(ni => {
            const Me = et[mt].games.find(He => He.type === ni);
            return Me == null ? void 0 : Me.issueNumber
        }
        ),
        c.value = !1,
        wi(pe),
        ti()
    }
      , ti = () => {
        setTimeout( () => {
            an.value = !1
        }
        , 1500)
    }
      , Te = async () => {
        const U = await st(mn());
        U != null && U.data && (s.balance = (U == null ? void 0 : U.data.amount) || 0)
    }
      , Vi = async () => {
        const U = await st(rs());
        U != null && U.data && (s.multipleList = (U == null ? void 0 : U.data.betMultiplier) || [],
        s.betAmountList = (U == null ? void 0 : U.data.betAmount) || [],
        s.betTypeList = (U == null ? void 0 : U.data.betType) || [],
        s.betPayList = (U == null ? void 0 : U.data.gameType) || [],
        s.betAmount = (U == null ? void 0 : U.data.betAmount[0]) || 0)
    }
      , te = async () => {
        o(!0);
        const U = await st(us());
        U != null && U.data && (s.timeVal = U.data[s.timeIndex].date,
        s.lotteryTab = (U == null ? void 0 : U.data) || []),
        o(!1)
    }
      , wi = async U => {
        const et = await st(ds(U));
        (et == null ? void 0 : et.code) === 0 ? (an.value = !0,
        Te(),
        Jn.value === 1 && Be({
            pageSize: 10,
            pageNo: 1,
            type: 0,
            date: _e(new Date).format("YYYY-MM-DD") + " 00:00:00"
        }),
        ti()) : te(),
        Ot(1)
    }
      , Xt = async () => {
        o(!0),
        g.value.length = 0;
        const U = await st(ps());
        U != null && U.data && (U == null || U.data.forEach(et => {
            let mt = []
              , Nt = []
              , Wt = [];
            et.items.forEach(At => {
                At.playId.split("_").length == 1 ? Wt.push({
                    ...At,
                    code: At.playId
                }) : (At.playId.split("_")[0] == "1" && mt.push({
                    ...At,
                    code: At.playId.split("_")[1]
                }),
                At.playId.split("_")[0] == "2" && Nt.push({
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
                    list: mt
                }, {
                    type: 2,
                    list: Nt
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
        const U = await st(gs());
        U != null && U.data && (Ii.value = U.data.map(et => (et.typeName = i(`d4LType${et.typeId}`),
        et)),
        Ii.value.unshift({
            typeId: 0,
            typeName: i("all")
        })),
        o(!1)
    }
      , Be = async U => {
        o(!0);
        const et = await st(ms(U));
        et != null && et.data && (ta.value = (et == null ? void 0 : et.data) || {}),
        o(!1)
    }
      , ei = async () => {
        o(!0);
        const U = await st(bs());
        U != null && U.data && (d.value = (U == null ? void 0 : U.data) || []),
        o(!1)
    }
      , qe = async U => {
        o(!0);
        const et = await st(_s(U));
        et && (m.value = (et == null ? void 0 : et.data) || {}),
        o(!1)
    }
      , ii = async U => {
        const et = await st(vs(U));
        return new Promise(async (mt, Nt) => {
            et ? mt(et) : Nt(et)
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
        getTimeWeek: ot,
        onTime: Y,
        lotterTab: dt,
        onTab: Rt,
        getClear: Ot,
        onRoll: qt,
        getInput: Vt,
        getBlur: yt,
        onBetType: $t,
        onBetpay: lt,
        onAmount: Z,
        onClickBet: Ie,
        addNumber: ve,
        allAddnum: Bt,
        onStepper: Re,
        changeStep: xe,
        onMltiple: Fe,
        checkboxChange: zt,
        onBet: $e,
        getWinsUserAmount: Te,
        getGameConfig: Vi,
        getGameIssue: te,
        getOddsList: Xt,
        getTypeList: ki,
        getMy4DHistory: Be,
        get4DResult: ei,
        gameResultByType: qe,
        gameCancelOrder: ii,
        gameListIndex: Jn,
        timeVal: k,
        lotteryTab: f,
        timeIndex: $,
        lotteryList: L,
        timeShow: Yn,
        betShow: c,
        tabId: T,
        rollNum: C,
        banbetpay: A,
        num: r,
        betType: h,
        betTypeList: I,
        betPay: w,
        betPayList: x,
        count: z,
        totalAmount: G,
        betQuantity: M,
        allActive: H,
        dupleList: P,
        countVal: p,
        checked: b,
        preSaleRule: l,
        multipleList: X,
        betAmountList: at,
        duplex: ct,
        balance: it,
        promptShow: an,
        oddsList: g,
        typeList: Ii,
        myHistory: ta,
        newGameResult: d,
        gameResultByTypeO: m
    }
}
const Gg = {
    key: 0,
    class: "resultBox"
}
  , Rg = {
    class: "r123"
}
  , Bg = {
    class: "r"
}
  , Mg = {
    class: "num"
}
  , Ag = {
    class: "r"
}
  , Pg = {
    class: "num"
}
  , Dg = {
    class: "r"
}
  , Og = {
    class: "num"
}
  , qg = {
    class: "title"
}
  , jg = {
    class: "rOther"
}
  , Hg = {
    class: "title"
}
  , Wg = {
    class: "rOther"
}
  , Eg = V({
    __name: "showResult",
    props: {
        data: {
            type: null,
            required: !1
        }
    },
    setup(s) {
        return (i, o) => {
            var r, p, b, l, c;
            return i.data ? (n(),
            a("div", Gg, [t("div", Rg, [t("div", Bg, [t("div", Mg, [(n(!0),
            a(S, null, B((r = i.data) == null ? void 0 : r.firstPrize.split(""), (g, d) => (n(),
            a("span", {
                key: d
            }, e(g), 1))), 128))]), t("p", null, e(i.$t("d4gameType3")), 1)]), t("div", Ag, [t("div", Pg, [(n(!0),
            a(S, null, B((p = i.data) == null ? void 0 : p.secondPrize.split(""), (g, d) => (n(),
            a("span", {
                key: d
            }, e(g), 1))), 128))]), t("p", null, e(i.$t("d4gameType4")), 1)]), t("div", Dg, [t("div", Og, [(n(!0),
            a(S, null, B((b = i.data) == null ? void 0 : b.thirdPrize.split(""), (g, d) => (n(),
            a("span", {
                key: d
            }, e(g), 1))), 128))]), t("p", null, e(i.$t("d4gameType5")), 1)])]), t("div", qg, e(i.$t("d4gameType6")), 1), t("div", jg, [(n(!0),
            a(S, null, B((l = i.data) == null ? void 0 : l.specialPrize.split(","), (g, d) => (n(),
            a("span", {
                key: d
            }, e(g), 1))), 128))]), t("div", Hg, e(i.$t("d4gameType7")), 1), t("div", Wg, [(n(!0),
            a(S, null, B((c = i.data) == null ? void 0 : c.consolationPrize.split(","), (g, d) => (n(),
            a("span", {
                key: d
            }, e(g), 1))), 128))])])) : y("v-if", !0)
        }
    }
});
const hn = F(Eg, [["__scopeId", "data-v-fd6be9e5"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/Home/AllLotteryGames/4D/showResult.vue"]])
  , Oe = s => (It("data-v-aec2245d"),
s = s(),
xt(),
s)
  , Fg = {
    key: 0,
    class: "gameBox"
}
  , Vg = {
    class: "items"
}
  , Ug = ["onClick"]
  , Kg = {
    class: "left"
}
  , Xg = {
    class: "time"
}
  , Qg = {
    class: "right"
}
  , Zg = {
    key: 0,
    class: "info"
}
  , Yg = {
    class: "order"
}
  , Jg = ["onClick"]
  , tm = {
    class: "copy"
}
  , em = Oe( () => t("div", {
    class: "line"
}, null, -1))
  , im = ["onClick"]
  , nm = {
    class: "copy"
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
    class: "otherTip"
}
  , hm = Oe( () => t("div", {
    class: "line"
}, null, -1))
  , fm = {
    class: "li"
}
  , ym = {
    class: "type"
}
  , $m = Oe( () => t("div", {
    class: "line1"
}, [t("p")], -1))
  , Tm = {
    class: "order"
}
  , Cm = {
    class: "li"
}
  , wm = {
    class: "numTit"
}
  , Lm = {
    class: "num type"
}
  , Nm = {
    class: "li"
}
  , zm = {
    class: "numTit"
}
  , Im = {
    class: "num select"
}
  , xm = {
    class: "n"
}
  , Sm = {
    class: "li"
}
  , Gm = Oe( () => t("div", {
    class: "line"
}, null, -1))
  , Rm = {
    class: "li"
}
  , Bm = {
    key: 1,
    class: "otherTip"
}
  , Mm = Oe( () => t("div", {
    class: "line"
}, null, -1))
  , Am = {
    class: "li"
}
  , Pm = {
    class: "otherTip"
}
  , Dm = {
    class: "reTitle"
}
  , Om = ["onClick"]
  , qm = {
    class: "foot"
}
  , jm = {
    class: "page"
}
  , Hm = V({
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
          , {pageQuery: r} = la(o, i)
          , {gameCancelOrder: p, myHistory: b, tabList: l, getMy4DHistory: c} = mi()
          , {t: g} = vt()
          , d = v(!1)
          , m = v("")
          , _ = v(-1);
        function k(h) {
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
        const $ = () => {
            r.value.pageNo--,
            _.value = -1,
            c(r.value)
        }
          , L = () => {
            r.value.pageNo++,
            _.value = -1,
            c(r.value)
        }
          , f = h => {
            _.value === h ? _.value = -1 : _.value = h
        }
        ;
        function T(h) {
            d.value = !0,
            m.value = h
        }
        function C() {
            d.value = !1,
            p({
                orderNumber: m.value
            }).then(h => {
                h && (gn(g("xosoTxt96")),
                c(r.value))
            }
            ).catch(h => {}
            )
        }
        return (h, I) => {
            var z, G, M;
            const w = W("svg-icon")
              , x = W("van-icon");
            return n(),
            a(S, null, [((z = u(b)) == null ? void 0 : z.list.length) > 0 ? (n(),
            a("div", Fg, [t("div", Vg, [(n(!0),
            a(S, null, B(u(b).list, (A, P) => (n(),
            a("div", {
                class: R(["itemBox", {
                    active: _.value === P
                }])
            }, [t("div", {
                class: "item",
                onClick: H => f(P)
            }, [t("div", Kg, [t("div", {
                class: R(["name", {
                    bold: _.value === P
                }])
            }, e(h.$t(`d4LType${A.type}`)), 3), t("div", Xg, e(A.createTime), 1)]), t("div", Qg, [t("div", {
                class: R(["state", `state${A.state}`])
            }, e(k(A.state)), 3), [2, 3].includes(A.state) ? (n(),
            a("div", {
                key: 0,
                class: R(["amount", A.state == 3 ? "green" : "red"])
            }, e(A.profitAmount), 3)) : y("v-if", !0)])], 8, Ug), _.value === P ? (n(),
            a("div", Zg, [t("div", Yg, [t("div", {
                class: "li",
                onClick: H => u(Ve)(A.orderNumber)
            }, [t("span", null, [N(w, {
                name: "Circle1",
                class: "svg1"
            }), q(" " + e(h.$t("orderNo")), 1)]), t("h6", tm, [q(e(A.orderNumber) + " ", 1), t("i", null, [N(w, {
                name: "copy",
                class: "svg2"
            })])])], 8, Jg), em, t("div", {
                class: "li",
                onClick: H => u(Ve)(A.issueNumber)
            }, [t("span", null, [N(w, {
                name: "Circle2",
                class: "svg"
            }), q(" " + e(h.$t("betNumber")), 1)]), t("h6", nm, [q(e(A.issueNumber) + " ", 1), N(w, {
                name: "copy",
                class: "svg2"
            })])], 8, im), am, t("div", om, [t("span", null, [N(w, {
                name: "Circle2",
                class: "svg"
            }), q(" " + e(h.$t("ColorSpecies")), 1)]), t("h6", sm, e(h.$t(`d4LType${A.type}`)), 1)]), lm, t("div", cm, [t("span", null, [N(w, {
                name: "Circle2",
                class: "svg"
            }), q(" " + e(h.$t("gamePlay")), 1)]), t("h6", rm, e(h.$t(`d4gamePay${A.gameType}`)), 1)]), um, t("div", dm, [t("span", null, [N(w, {
                name: "Circle2",
                class: "svg"
            }), q(" " + e(h.$t("betAmounts")), 1)]), t("h6", pm, e(u(Lt)(A.amount)), 1)]), gm, t("div", mm, [t("span", null, [N(w, {
                name: "Circle2",
                class: "svg"
            }), q(" " + e(h.$t("xosoTxt79")), 1)]), t("h6", bm, e(A.betNumber) + " " + e(h.$t("note")), 1)]), _m, t("div", vm, [t("span", null, [N(w, {
                name: "Circle2",
                class: "svg"
            }), q(e(h.$t("multiple")), 1)]), t("h6", km, e(A.multiple), 1)]), hm, t("div", fm, [t("span", null, [N(w, {
                name: "Circle2",
                class: "svg"
            }), q(e(h.$t("xosoTxt78")), 1)])]), t("div", ym, [(n(!0),
            a(S, null, B(A.betType.split(","), H => (n(),
            a("span", null, e(h.$t(`d4gameType${H}`)), 1))), 256))]), $m]), t("div", Tm, [A.betMethod == 1 ? (n(),
            a(S, {
                key: 0
            }, [t("div", Cm, [t("span", wm, [N(w, {
                name: "Circle1",
                class: "svg1"
            }), q(e(h.$t("bettingnumber")) + " (" + e(h.$t("EnterBet")) + ") ", 1)])]), t("div", Lm, [t("span", null, e(A.betContent), 1)])], 64)) : y("v-if", !0), A.betMethod == 2 ? (n(),
            a(S, {
                key: 1
            }, [t("div", Nm, [t("span", zm, [N(w, {
                name: "Circle1",
                class: "svg1"
            }), q(e(h.$t("bettingnumber")) + " (" + e(h.$t("SelectBet")) + ")", 1)])]), t("div", Im, [(n(!0),
            a(S, null, B(A.betContent.split("|"), (H, X) => (n(),
            a("div", {
                key: X
            }, [t("h6", null, e(u(l)[X].name), 1), t("div", xm, [(n(!0),
            a(S, null, B(H.split(","), (at, ct) => (n(),
            a("span", {
                key: ct
            }, e(at), 1))), 128))])]))), 128))])], 64)) : y("v-if", !0), t("div", Sm, [t("span", null, [N(w, {
                name: "Circle2",
                class: "svg"
            }), q(e(h.$t("statusMay")), 1)]), t("h6", {
                class: R(["stateInfo", `state${A.state}`])
            }, e(k(A.state)), 3)]), Gm, t("div", Rm, [t("span", null, [N(w, {
                name: "Circle2",
                class: "svg"
            }), q(e(h.$t("winOrLose")), 1)]), [2, 3].includes(A.state) ? (n(),
            a("h6", {
                key: 0,
                class: R(["amountInfo", A.state == 3 ? "green" : "red"])
            }, e(A.profitAmount), 3)) : (n(),
            a("h6", Bm, "--"))]), Mm, t("div", Am, [t("span", null, [N(w, {
                name: "Circle2",
                class: "svg"
            }), q(e(h.$t("createTime")), 1)]), t("h6", Pm, e(A.createTime), 1)])]), [2, 3].includes(A.state) ? (n(),
            a(S, {
                key: 0
            }, [t("div", Dm, e(h.$t("betResult")), 1), N(hn, {
                data: A
            }, null, 8, ["data"])], 64)) : y("v-if", !0), A.state == 1 ? (n(),
            a("div", {
                key: 1,
                class: "btn",
                onClick: H => T(A.orderNumber)
            }, e(h.$t("xosoTxt82")), 9, Om)) : y("v-if", !0)])) : y("v-if", !0)], 2))), 256))]), t("div", qm, [t("div", {
                class: R(["previous", {
                    disabled: u(b).pageNo <= 1
                }]),
                onClick: $
            }, [N(x, {
                name: "arrow-left",
                size: "20"
            })], 2), t("div", jm, e(u(b).pageNo) + "/" + e((G = u(b)) == null ? void 0 : G.totalPage), 1), t("div", {
                class: R(["next", {
                    disabled: u(b).pageNo >= ((M = u(b)) == null ? void 0 : M.totalPage)
                }]),
                onClick: L
            }, [N(x, {
                name: "arrow",
                size: "20"
            })], 2)])])) : (n(),
            J(ge, {
                key: 1
            })), N(Ge, {
                show: d.value,
                "onUpdate:show": I[0] || (I[0] = A => d.value = A),
                title: h.$t("xosoTxt99"),
                onConfirm: I[1] || (I[1] = A => C())
            }, null, 8, ["show", "title"])], 64)
        }
    }
});
const Aa = F(Hm, [["__scopeId", "data-v-aec2245d"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/Home/AllLotteryGames/4D/showGame.vue"]])
  , Wm = {
    class: "gamelist"
}
  , Em = {
    class: "tab"
}
  , Fm = {
    class: "con"
}
  , Vm = {
    class: "head"
}
  , Um = ["src"]
  , Km = V({
    __name: "gameList",
    setup(s) {
        const i = ut()
          , {gameListIndex: o, newGameResult: r, get4DResult: p, getMy4DHistory: b} = mi();
        function l(m) {
            o.value = m,
            d()
        }
        function c() {
            o.value == 0 ? i.push({
                name: "AllLotteryGames-4DLotteryResults"
            }) : o.value == 1 && i.push({
                name: "AllLotteryGames-4DmyGame"
            })
        }
        const g = Ht({
            type: 0,
            date: _e(new Date).format("YYYY-MM-DD 00:00:00"),
            pageSize: 10,
            pageNo: 1
        });
        function d() {
            o.value == 0 ? p() : b(g)
        }
        return Ct( () => {
            d()
        }
        ),
        (m, _) => {
            var $;
            const k = W("svg-icon");
            return n(),
            a("div", Wm, [t("div", Em, [t("div", {
                class: R({
                    active: u(o) == 0
                }),
                onClick: _[0] || (_[0] = L => l(0))
            }, e(m.$t("d4Tip1")), 3), t("div", {
                class: R({
                    active: u(o) == 1
                }),
                onClick: _[1] || (_[1] = L => l(1))
            }, e(m.$t("myGame")), 3)]), t("div", Fm, [t("div", {
                class: "more",
                onClick: c
            }, [q(e(m.$t("more")), 1), N(k, {
                name: "more"
            })]), u(o) == 0 ? (n(),
            a(S, {
                key: 0
            }, [(n(!0),
            a(S, null, B(u(r), L => (n(),
            a("div", {
                class: "items",
                key: L.issueNumber
            }, [t("div", Vm, [t("img", {
                src: L.typeImg,
                alt: ""
            }, null, 8, Um), t("h1", null, e(m.$t(`d4LType${L.type}`)), 1), t("p", null, e(L.openDate) + " " + e(m.$t(`${u(_e)(L.openDate).format("dddd")}`)), 1)]), N(hn, {
                data: L
            }, null, 8, ["data"])]))), 128)), (($ = u(r)) == null ? void 0 : $.length) == 0 ? (n(),
            J(ge, {
                key: 0
            })) : y("v-if", !0)], 64)) : y("v-if", !0), u(o) == 1 ? (n(),
            J(Aa, {
                key: 1,
                pageQuery: g,
                "onUpdate:pageQuery": _[2] || (_[2] = L => g = L)
            }, null, 8, ["pageQuery"])) : y("v-if", !0)])])
        }
    }
});
const Xm = F(Km, [["__scopeId", "data-v-e3178c7d"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/views/home/AllLotteryGames/4D/components/gameList.vue"]])
  , Qm = {
    class: "x-4d"
}
  , Zm = {
    class: "x-4d-more"
}
  , Ym = {
    class: "x-4d-body"
}
  , Jm = {
    class: "x-4d-tab"
}
  , tb = {
    class: "x-4d-content"
}
  , eb = {
    key: 0,
    class: "enter"
}
  , ib = ["placeholder"]
  , nb = ["placeholder"]
  , ab = {
    class: "box"
}
  , ob = {
    class: "PreSale"
}
  , sb = {
    class: "head"
}
  , lb = {
    class: "body"
}
  , cb = {
    class: "foot"
}
  , rb = V({
    __name: "index",
    setup(s) {
        const {t: i} = vt()
          , o = ut()
          , {getTimeWeek: r, onTime: p, lotterTab: b, onTab: l, getClear: c, onRoll: g, getInput: d, getBlur: m, onBetType: _, onBetpay: k, onAmount: $, onClickBet: L, addNumber: f, allAddnum: T, onStepper: C, changeStep: h, onMltiple: I, checkboxChange: w, onBet: x, getWinsUserAmount: z, getGameConfig: G, getGameIssue: M, tabList: A, timeVal: P, lotteryTab: H, timeIndex: X, lotteryList: at, timeShow: ct, betShow: it, tabId: ot, num: Y, rollNum: dt, banbetpay: Rt, betType: Ot, betTypeList: bt, betPay: qt, betPayList: Vt, count: yt, totalAmount: Tt, betQuantity: wt, dupleList: $t, allActive: lt, countVal: Z, checked: tt, preSaleRule: O, multipleList: nt, betAmountList: ft, duplex: Bt, balance: ve, promptShow: ae} = mi();
        return Ct( () => {
            z(),
            G(),
            M()
        }
        ),
        (ze, kt) => {
            const Ie = W("svg-icon")
              , Re = W("NavBar")
              , xe = W("van-button")
              , Fe = W("van-popup");
            return n(),
            a("div", Qm, [N(Re, {
                "left-arrow": "",
                onClickLeft: kt[2] || (kt[2] = zt => u(o).go(-1)),
                class: "main",
                title: "4D"
            }, {
                right: D( () => [t("div", Zm, [N(Ie, {
                    name: "howpay",
                    class: "svg",
                    onClick: kt[0] || (kt[0] = () => u(o).push({
                        name: "AllLotteryGames-4DPlay"
                    }))
                }), N(Ie, {
                    name: "odds",
                    class: "svg",
                    onClick: kt[1] || (kt[1] = () => u(o).push({
                        name: "AllLotteryGames-4DOdds"
                    }))
                })])]),
                _: 1
            }), y(" 头部彩种 "), N(Jd, {
                onOnTime: u(p),
                "lottery-tab": u(H),
                "time-index": u(X),
                onOnLotteryTab: u(b),
                "time-week": u(r),
                "lottery-list": u(at),
                modelValue: u(ct),
                "onUpdate:modelValue": kt[3] || (kt[3] = zt => re(ct) ? ct.value = zt : null),
                "time-val": u(P)
            }, null, 8, ["onOnTime", "lottery-tab", "time-index", "onOnLotteryTab", "time-week", "lottery-list", "modelValue", "time-val"]), t("div", Ym, [t("div", Jm, [t("div", {
                onClick: kt[4] || (kt[4] = zt => u(l)(1)),
                class: R([u(ot) == 1 ? "active" : ""])
            }, e(u(i)("EnterBet")), 3), t("div", {
                onClick: kt[5] || (kt[5] = zt => u(l)(2)),
                class: R([u(ot) == 2 ? "active" : ""])
            }, e(u(i)("SelectBet")), 3)]), t("div", tb, [u(ot) === 1 ? (n(),
            a("div", eb, [u(qt) != 5 ? gt((n(),
            a("input", {
                key: 0,
                class: R(u(Y).length > 0 ? "input fz24" : "input"),
                oninput: "value=value.replace(/\\D/g,'')",
                "onUpdate:modelValue": kt[6] || (kt[6] = zt => re(Y) ? Y.value = zt : null),
                type: "text",
                placeholder: u(i)("PenterNumber"),
                maxlength: "4",
                onInput: kt[7] || (kt[7] = (...zt) => u(d) && u(d)(...zt)),
                onBlur: kt[8] || (kt[8] = (...zt) => u(m) && u(m)(...zt))
            }, null, 42, ib)), [[rn, u(Y)]]) : gt((n(),
            a("input", {
                key: 1,
                class: R(u(Y).length > 0 ? "input fz24" : "input"),
                oninput: "value=value.replace(/[^A-Z0-9]/g,'').toUpperCase()",
                "onUpdate:modelValue": kt[9] || (kt[9] = zt => re(Y) ? Y.value = zt : null),
                type: "text",
                placeholder: u(i)("PenterNumber"),
                maxlength: "4",
                onInput: kt[10] || (kt[10] = (...zt) => u(d) && u(d)(...zt)),
                onBlur: kt[11] || (kt[11] = (...zt) => u(m) && u(m)(...zt))
            }, null, 42, nb)), [[rn, u(Y)]]), gt(N(xe, {
                class: "btn",
                onClick: u(g)
            }, {
                default: D( () => [q("ROll")]),
                _: 1
            }, 8, ["onClick"]), [[Zt, u(Vt).includes(5)]])])) : y("v-if", !0), y(" 投注类型 "), N(sp, {
                class: "mb30",
                "bet-type": u(Ot),
                "bet-type-list": u(bt),
                onOnBetType: u(_)
            }, null, 8, ["bet-type", "bet-type-list", "onOnBetType"]), y(" 选择投注 下注盘 "), u(ot) === 2 ? (n(),
            J(zp, {
                key: 1,
                "tab-list": u(A),
                "all-active": u(lt),
                "num-list": u($t),
                onAddNumber: u(f),
                onAllAddnum: u(T)
            }, null, 8, ["tab-list", "all-active", "num-list", "onAddNumber", "onAllAddnum"])) : y("v-if", !0), y(" 玩法 "), N(gp, {
                class: "mb30",
                "roll-num": u(dt),
                "ban-bet-pay": u(Rt),
                "bet-pay-list": u(Vt),
                "bet-pay-id": u(qt),
                duplex: u(Bt),
                onOnBetpay: u(k)
            }, null, 8, ["roll-num", "ban-bet-pay", "bet-pay-list", "bet-pay-id", "duplex", "onOnBetpay"]), y(" 投注金额 "), N(hp, {
                count: u(yt),
                list: u(ft),
                onOnAmount: u($)
            }, null, 8, ["count", "list", "onOnAmount"])])]), y(" 开奖记录 && 我的比赛记录 "), N(Xm), N(Mp, {
                "total-amount": u(Tt),
                "bet-quantity": u(wt),
                onOnBet: u(L)
            }, null, 8, ["total-amount", "bet-quantity", "onOnBet"]), y(" 投注弹窗 "), N(gg, {
                betShow: u(it),
                "onUpdate:betShow": kt[12] || (kt[12] = zt => re(it) ? it.value = zt : null),
                "bet-quantity": u(wt),
                "lottery-tab": u(H),
                "time-index": u(X),
                "total-amount": u(Tt),
                balance: u(ve),
                "lottery-list": u(at),
                "bet-type": u(Ot),
                "multiple-list": u(nt),
                "count-val": u(Z),
                "onUpdate:countVal": kt[13] || (kt[13] = zt => re(Z) ? Z.value = zt : null),
                checked: u(tt),
                "onUpdate:checked": kt[14] || (kt[14] = zt => re(tt) ? tt.value = zt : null),
                "pre-sale-rule": u(O),
                "onUpdate:preSaleRule": kt[15] || (kt[15] = zt => re(O) ? O.value = zt : null),
                onCheckboxChange: u(w),
                onOnCancel: kt[16] || (kt[16] = zt => it.value = !1),
                onGetClear: u(c),
                onOnStepper: u(C),
                onOnMltiple: u(I),
                onChangeStep: u(h),
                onOnBet: u(x)
            }, {
                default: D( () => [N(Sg, {
                    num: u(Y),
                    "tab-id": u(ot),
                    "bet-pay": u(qt),
                    "duple-list": u($t),
                    "tab-list": u(A)
                }, null, 8, ["num", "tab-id", "bet-pay", "duple-list", "tab-list"])]),
                _: 1
            }, 8, ["betShow", "bet-quantity", "lottery-tab", "time-index", "total-amount", "balance", "lottery-list", "bet-type", "multiple-list", "count-val", "checked", "pre-sale-rule", "onCheckboxChange", "onGetClear", "onOnStepper", "onOnMltiple", "onChangeStep", "onOnBet"]), y(" 投注成功提示 "), N(Fe, {
                show: u(ae),
                "onUpdate:show": kt[17] || (kt[17] = zt => re(ae) ? ae.value = zt : null),
                position: "center",
                class: "x-4d-prompt",
                style: {
                    borderRadius: "10px",
                    width: "8rem",
                    height: "80px"
                }
            }, {
                default: D( () => [t("div", ab, [N(Ie, {
                    name: "success",
                    class: "svg"
                }), q(" " + e(ze.$t("code402")), 1)])]),
                _: 1
            }, 8, ["show"]), y(" 预售规则 "), N(Fe, {
                show: u(O),
                "onUpdate:show": kt[19] || (kt[19] = zt => re(O) ? O.value = zt : null),
                class: "PreSaleRule",
                "close-on-click-overlay": !1,
                round: ""
            }, {
                default: D( () => [t("div", ob, [t("div", sb, e(u(i)("presaleRules")), 1), t("div", lb, e(ze.$t("betPopTXT")), 1), t("div", cb, [t("div", {
                    class: "btn",
                    onClick: kt[18] || (kt[18] = zt => O.value = !1)
                }, e(u(i)("iKonw")), 1)])])]),
                _: 1
            }, 8, ["show"]), y(` <van-popup v-model:show="preSaleRule" position="center" class="x-4d-prompt" :style="{ borderRadius: '10px',width:'8rem',height:'80px' }">
            <div class="box">
                
                预售规则
            </div>
        </van-popup> `)])
        }
    }
});
const ub = F(rb, [["__scopeId", "data-v-c4174cb0"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/views/home/AllLotteryGames/4D/index.vue"]])
  , TB = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: ub
}, Symbol.toStringTag, {
    value: "Module"
}))
  , db = {
    class: "LR"
}
  , pb = {
    class: "lotterys"
}
  , gb = ["onClick"]
  , mb = {
    alt: ""
}
  , bb = {
    class: "date"
}
  , _b = {
    class: "dateBox"
}
  , vb = {
    class: "result"
}
  , kb = V({
    __name: "index",
    setup(s) {
        const {typeList: i, getTypeList: o, gameResultByType: r, gameResultByTypeO: p} = mi();
        o();
        const {t: b} = vt()
          , l = ut()
          , c = v(0)
          , g = Q( () => i.value ? i.value.slice(1) : [])
          , {minDate: d, maxDate: m} = da(0)
          , _ = _e(m).startOf("day")
          , k = v(!1)
          , $ = Ht({
            type: 0,
            date: _.format("YYYY-MM-DD")
        });
        Mt( () => g, () => {
            g.value.length > 0 && ($.type = g.value[0].typeId,
            r($))
        }
        , {
            deep: !0,
            immediate: !0
        });
        const L = Q( () => _e($.date).format("YYYY-MM-DD") + " " + b(`${_e($.date).format("dddd")}`))
          , f = C => {
            k.value = !1,
            $.date = _e(C).format("YYYY-MM-DD"),
            r($)
        }
        ;
        function T(C, h) {
            c.value = h,
            $.type = C.typeId,
            r($)
        }
        return (C, h) => {
            const I = W("NavBar")
              , w = W("svg-icon")
              , x = W("ArSelect")
              , z = W("van-calendar")
              , G = Dt("lazy");
            return n(),
            a("div", db, [N(I, {
                "left-arrow": "",
                onClickLeft: h[0] || (h[0] = () => u(l).back()),
                title: C.$t("d4Tip2")
            }, null, 8, ["title"]), t("div", pb, [(n(!0),
            a(S, null, B(g.value, (M, A) => (n(),
            a("div", {
                class: R(["main", {
                    active: c.value === A
                }]),
                onClick: P => T(M, A),
                key: A
            }, [gt(t("img", mb, null, 512), [[G, M.typeImg]])], 10, gb))), 128))]), t("div", bb, [t("div", _b, [N(w, {
                name: "arrLeft"
            }), N(x, {
                onClickSelect: h[1] || (h[1] = M => k.value = !0),
                selectName: L.value
            }, null, 8, ["selectName"]), N(w, {
                name: "arrLeft"
            })])]), t("div", vb, [t("h1", null, e(C.$t("betResult")), 1), JSON.stringify(u(p)) !== "{}" ? (n(),
            J(hn, {
                key: 0,
                data: u(p)
            }, null, 8, ["data"])) : (n(),
            J(ge, {
                key: 1
            }))]), N(z, {
                show: k.value,
                "onUpdate:show": h[2] || (h[2] = M => k.value = M),
                onCancel: h[3] || (h[3] = () => k.value = !1),
                onConfirm: f,
                "min-date": u(d),
                "max-date": u(m)
            }, null, 8, ["show", "min-date", "max-date"])])
        }
    }
});
const hb = F(kb, [["__scopeId", "data-v-d1d6b410"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/views/home/AllLotteryGames/4DLotteryResults/index.vue"]])
  , CB = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: hb
}, Symbol.toStringTag, {
    value: "Module"
}))
  , bi = s => (It("data-v-789ad0bd"),
s = s(),
xt(),
s)
  , fb = {
    class: "oddsBox"
}
  , yb = {
    class: "title"
}
  , $b = {
    class: "words"
}
  , Tb = {
    class: "tabHead"
}
  , Cb = {
    class: "tabCon1"
}
  , wb = {
    class: "item"
}
  , Lb = bi( () => t("div", null, null, -1))
  , Nb = bi( () => t("div", null, null, -1))
  , zb = [Lb, Nb]
  , Ib = {
    class: "tabHead h2"
}
  , xb = {
    class: "tabCon2"
}
  , Sb = {
    class: "tabHead h2"
}
  , Gb = {
    key: 0
}
  , Rb = {
    key: 1
}
  , Bb = {
    key: 2
}
  , Mb = bi( () => t("br", null, null, -1))
  , Ab = bi( () => t("br", null, null, -1))
  , Pb = bi( () => t("br", null, null, -1))
  , Db = bi( () => t("br", null, null, -1))
  , Ob = {
    class: "tabCon1 c2"
}
  , qb = V({
    __name: "index",
    setup(s) {
        const {t: i} = vt()
          , o = ut()
          , {getOddsList: r, oddsList: p} = mi();
        return Ct( () => {
            r()
        }
        ),
        (b, l) => {
            const c = W("NavBar")
              , g = W("svg-icon");
            return n(),
            a("div", fb, [N(c, {
                "left-arrow": "",
                title: u(i)("odds"),
                onClickLeft: l[0] || (l[0] = () => u(o).back())
            }, null, 8, ["title"]), (n(!0),
            a(S, null, B(u(p), d => {
                var m, _, k, $, L;
                return n(),
                a("div", {
                    class: "items",
                    key: d.playTypeId
                }, [t("div", yb, [t("div", $b, e(u(i)(`d4gamePay${d.playTypeId}`)), 1), N(g, {
                    name: "oddBg",
                    class: "odd"
                })]), d.playTypeId != 2 ? (n(),
                a(S, {
                    key: 0
                }, [t("div", Tb, [t("span", null, e(u(i)("d4gameType1")), 1), t("span", null, e(u(i)("d4gameType2")), 1)]), t("div", Cb, [(n(!0),
                a(S, null, B((m = d.lists) == null ? void 0 : m.filter(f => [1, 2].includes(f.type)), f => (n(),
                a("div", {
                    key: f.type
                }, [(n(!0),
                a(S, null, B(f.list, T => (n(),
                a("div", {
                    class: "item",
                    key: T.playId
                }, [t("div", null, e(u(i)(`d4gameType${T.code}`)), 1), t("div", null, e(T.odds > 0 ? T.odds : T.oddsDefault), 1)]))), 128)), f.list.length < 5 ? (n(),
                a(S, {
                    key: 0
                }, B(2, T => t("div", wb, zb)), 64)) : y("v-if", !0)]))), 128))]), t("div", Ib, [(n(!0),
                a(S, null, B((k = (_ = d.lists) == null ? void 0 : _.filter(f => [3].includes(f.type))[0]) == null ? void 0 : k.list, f => (n(),
                a("span", {
                    key: f.playId
                }, e(u(i)(`d4gameType${f.playId}`)), 1))), 128))]), t("div", xb, [(n(!0),
                a(S, null, B((L = ($ = d.lists) == null ? void 0 : $.filter(f => [3].includes(f.type))[0]) == null ? void 0 : L.list, f => (n(),
                a("div", {
                    key: f.playId
                }, e(f.odds > 0 ? f.odds : f.oddsDefault), 1))), 128))])], 64)) : (n(!0),
                a(S, {
                    key: 1
                }, B(d.lists, f => (n(),
                a(S, null, [t("div", Sb, [f.type == 1 ? (n(),
                a("span", Gb, e(u(i)("d4gameType1")), 1)) : y("v-if", !0), f.type == 2 ? (n(),
                a("span", Rb, e(u(i)("d4gameType2")), 1)) : y("v-if", !0), f.type == 3 ? (n(),
                a("span", Bb, e(u(i)("d4Tip3")), 1)) : y("v-if", !0), t("span", null, [q(e(u(i)("d4Tip4")), 1), Mb, q("24")]), t("span", null, [q(e(u(i)("d4Tip4")), 1), Ab, q("12")]), t("span", null, [q(e(u(i)("d4Tip4")), 1), Pb, q("6")]), t("span", null, [q(e(u(i)("d4Tip4")), 1), Db, q("4")])]), t("div", Ob, [(n(!0),
                a(S, null, B(f.list, T => (n(),
                a("div", {
                    class: "itemR item",
                    key: T.playId
                }, [t("div", null, e(u(i)(`d4gameType${T.code}`)), 1), t("div", null, e(T.odds24 > 0 ? T.odds24 : T.oddsDefault24), 1), t("div", null, e(T.odds12 > 0 ? T.odds12 : T.oddsDefault12), 1), t("div", null, e(T.odds6 > 0 ? T.odds6 : T.oddsDefault6), 1), t("div", null, e(T.odds4 > 0 ? T.odds4 : T.oddsDefault4), 1)]))), 128))])], 64))), 256))])
            }
            ), 128))])
        }
    }
});
const jb = F(qb, [["__scopeId", "data-v-789ad0bd"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/views/home/AllLotteryGames/4DOdds/index.vue"]])
  , wB = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: jb
}, Symbol.toStringTag, {
    value: "Module"
}))
  , Hb = {
    class: "playBox"
}
  , Wb = {
    class: "con"
}
  , Eb = {
    class: "tip"
}
  , Fb = {
    class: "tip"
}
  , Vb = ["innerHTML"]
  , Ub = {
    class: "txt"
}
  , Kb = {
    key: 0,
    class: "num"
}
  , Xb = ["innerHTML"]
  , Qb = V({
    __name: "index",
    setup(s) {
        const {t: i} = vt()
          , o = ut()
          , r = v(0)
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
            const c = W("NavBar")
              , g = W("van-icon")
              , d = W("van-tab")
              , m = W("van-tabs");
            return n(),
            a("div", Hb, [N(c, {
                "left-arrow": "",
                title: u(i)("lotteryManual"),
                onClickLeft: l[0] || (l[0] = () => u(o).back())
            }, null, 8, ["title"]), N(m, {
                active: r.value,
                "onUpdate:active": l[1] || (l[1] = _ => r.value = _),
                type: "card",
                "swipe-threshold": 3
            }, {
                default: D( () => [(n(!0),
                a(S, null, B(p.value, (_, k) => (n(),
                J(d, {
                    title: _.title,
                    key: k
                }, {
                    default: D( () => [t("div", Wb, [t("h1", null, [N(g, {
                        name: "play",
                        class: "icon",
                        size: "20"
                    }), q(e(u(i)("betting")), 1)]), t("div", Eb, e(_.tip1), 1), t("h1", null, [N(g, {
                        name: "play",
                        class: "icon",
                        size: "20"
                    }), q(e(u(i)("winningconditions")), 1)]), t("div", Fb, [t("span", {
                        innerHTML: _.tip2
                    }, null, 8, Vb)]), t("div", Ub, [t("div", null, e(u(i)("example")), 1), t("div", null, e(u(i)("betting")) + ":   " + e(_.txt.tip1), 1), t("div", null, e(_.txt.tip2), 1), _.txt.tip3.length > 0 ? (n(),
                    a("div", Kb, [(n(!0),
                    a(S, null, B(_.txt.tip3, ($, L) => (n(),
                    a("span", {
                        key: L
                    }, e($), 1))), 128))])) : y("v-if", !0), t("div", null, [q(e(u(i)("result")) + ":   ", 1), t("span", {
                        innerHTML: _.txt.tip4
                    }, null, 8, Xb)])])])]),
                    _: 2
                }, 1032, ["title"]))), 128))]),
                _: 1
            }, 8, ["active"])])
        }
    }
});
const Zb = F(Qb, [["__scopeId", "data-v-fa33b84e"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/views/home/AllLotteryGames/4DPlay/index.vue"]])
  , LB = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: Zb
}, Symbol.toStringTag, {
    value: "Module"
}))
  , Yb = {
    class: "MG"
}
  , Jb = V({
    __name: "index",
    setup(s) {
        const {getTypeList: i, typeList: o, getMy4DHistory: r} = mi();
        i();
        const {t: p} = vt()
          , b = ut()
          , l = v(!1)
          , c = v(p("all"))
          , g = Ht({
            type: 0,
            date: "",
            pageSize: 20,
            pageNo: 1
        });
        r(g);
        const d = async ({selectedOptions: m}) => {
            l.value = !1,
            g.type = m[0].typeId,
            g.pageNo = 1,
            c.value = m[0].typeName,
            r(g)
        }
        ;
        return (m, _) => {
            const k = W("NavBar")
              , $ = W("ArSelect")
              , L = W("van-picker")
              , f = W("van-popup");
            return n(),
            a("div", Yb, [N(k, {
                "left-arrow": "",
                onClickLeft: _[0] || (_[0] = () => u(b).back()),
                title: m.$t("xosoTxt73")
            }, null, 8, ["title"]), N($, {
                onClickSelect: _[1] || (_[1] = T => l.value = !0),
                selectName: c.value
            }, null, 8, ["selectName"]), N(Aa, {
                pageQuery: g,
                "onUpdate:pageQuery": _[2] || (_[2] = T => g = T)
            }, null, 8, ["pageQuery"]), N(f, {
                show: l.value,
                "onUpdate:show": _[4] || (_[4] = T => l.value = T),
                round: "",
                position: "bottom"
            }, {
                default: D( () => [N(L, {
                    "columns-field-names": {
                        text: "typeName",
                        value: "typeId"
                    },
                    columns: u(o),
                    onCancel: _[3] || (_[3] = T => l.value = !1),
                    onConfirm: d
                }, null, 8, ["columns"])]),
                _: 1
            }, 8, ["show"])])
        }
    }
});
const t_ = F(Jb, [["__scopeId", "data-v-34a342e1"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/views/home/AllLotteryGames/4DmyGame/index.vue"]])
  , NB = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: t_
}, Symbol.toStringTag, {
    value: "Module"
}))
  , e_ = {
    class: "Wallet__C"
}
  , i_ = {
    class: "Wallet__C-balance"
}
  , n_ = {
    class: "Wallet__C-balance-l1"
}
  , a_ = {
    class: "Wallet__C-balance-l2"
}
  , o_ = {
    class: "Wallet__C-balance-l3"
}
  , s_ = V({
    __name: "Wallet",
    setup(s, {expose: i}) {
        const {t: o} = vt()
          , r = v(0)
          , p = async (c=!0) => {
            const g = await st(mn());
            g && (r.value = (g == null ? void 0 : g.data.amount) || 0,
            c && he(o("refreshSuccess")))
        }
          , b = ut()
          , l = c => {
            b.push({
                name: c
            })
        }
        ;
        return Ct( () => {
            p(!1)
        }
        ),
        i({
            getWinsUserAmount: p
        }),
        (c, g) => {
            const d = W("svg-icon")
              , m = Dt("throttle-click");
            return n(),
            a("div", e_, [t("div", i_, [t("div", n_, [gt((n(),
            a("div", null, [q(e(u(Lt)(r.value)), 1)])), [[m, {
                handler: p,
                wait: 2e3
            }]])]), t("div", a_, [N(d, {
                name: "lottyWallet"
            }), t("div", null, e(c.$t("walletBalance")), 1)]), t("div", o_, [t("div", {
                onClick: g[0] || (g[0] = _ => l("Withdraw"))
            }, e(c.$t("withdraw")), 1), t("div", {
                onClick: g[1] || (g[1] = _ => l("Recharge"))
            }, e(c.$t("recharge")), 1)])])])
        }
    }
});
const Mi = F(s_, [["__scopeId", "data-v-7dd1adab"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/Home/AllLotteryGames/WinGo/Wallet.vue"]])
  , l_ = {
    class: "GameList__C"
}
  , c_ = ["onClick"]
  , r_ = ["innerHTML"]
  , u_ = V({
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
        return (o, r) => (n(),
        a("div", l_, [(n(!0),
        a(S, null, B(i.gameList, (p, b) => (n(),
        a("div", {
            key: b,
            class: R(["GameList__C-item", {
                active: o.currentGameIndex == b
            }]),
            onClick: l => o.$emit("changeGame", b)
        }, [t("div", {
            innerHTML: p.typeName
        }, null, 8, r_)], 10, c_))), 128))]))
    }
});
const Ai = F(u_, [["__scopeId", "data-v-17d56002"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/Home/AllLotteryGames/WinGo/GameList.vue"]])
  , d_ = {
    class: "TimeLeft__C-PreSale"
}
  , p_ = {
    class: "TimeLeft__C-PreSale-head"
}
  , g_ = {
    class: "TimeLeft__C-PreSale-body"
}
  , m_ = ["innerHTML"]
  , b_ = {
    class: "TimeLeft__C-PreSale-foot"
}
  , __ = V({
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
          , r = Q({
            get() {
                return o.howPlayShow || !1
            },
            set(p) {
                p || i("close")
            }
        });
        return (p, b) => {
            const l = W("van-popup");
            return n(),
            a(S, null, [y(" 规则弹层 begin"), N(l, {
                show: r.value,
                "onUpdate:show": b[1] || (b[1] = c => r.value = c),
                "close-on-click-overlay": !1,
                round: ""
            }, {
                default: D( () => [t("div", d_, [t("div", p_, e(p.$t("winTrxIndicate")), 1), t("div", g_, [t("div", {
                    innerHTML: s.gamePresentation
                }, null, 8, m_)]), t("div", b_, [t("div", {
                    class: "TimeLeft__C-PreSale-foot-btn",
                    onClick: b[0] || (b[0] = c => i("close"))
                }, e(p.$t("winTrxClose")), 1)])])]),
                _: 1
            }, 8, ["show"])], 2112)
        }
    }
});
const Pi = F(__, [["__scopeId", "data-v-0bba67ea"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/Home/AllLotteryGames/WinGo/rule.vue"]])
  , Pa = s => (It("data-v-69f351dd"),
s = s(),
xt(),
s)
  , v_ = {
    class: "FDTL__C"
}
  , k_ = {
    class: "FDTL__C-l1"
}
  , h_ = {
    class: "left"
}
  , f_ = Pa( () => t("svg", {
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
  , y_ = {
    class: "FDTL__C-l2"
}
  , $_ = {
    class: "FDTL__C-time"
}
  , T_ = Pa( () => t("div", {
    notime: ""
}, ":", -1))
  , C_ = {
    class: "FDTL__C-l3"
}
  , w_ = {
    class: "box"
}
  , L_ = ["num"]
  , N_ = fi('<div class="slot-num" data-v-69f351dd>1</div><div class="slot-num" data-v-69f351dd>2</div><div class="slot-num" data-v-69f351dd>0</div><div class="slot-num" data-v-69f351dd>1</div><div class="slot-num" data-v-69f351dd>2</div><div class="slot-num" data-v-69f351dd>3</div><div class="slot-num" data-v-69f351dd>4</div><div class="slot-num" data-v-69f351dd>5</div><div class="slot-num" data-v-69f351dd>6</div><div class="slot-num" data-v-69f351dd>7</div><div class="slot-num" data-v-69f351dd>8</div><div class="slot-num" data-v-69f351dd>9</div><div class="slot-num" data-v-69f351dd>0</div><div class="slot-num" data-v-69f351dd>1</div><div class="slot-num" data-v-69f351dd>2</div><div class="slot-num" data-v-69f351dd>3</div><div class="slot-num" data-v-69f351dd>4</div><div class="slot-num" data-v-69f351dd>5</div><div class="slot-num" data-v-69f351dd>6</div><div class="slot-num" data-v-69f351dd>7</div><div class="slot-num" data-v-69f351dd>8</div><div class="slot-num" data-v-69f351dd>9</div><div class="slot-num" data-v-69f351dd>0</div><div class="slot-num" data-v-69f351dd>1</div><div class="slot-num" data-v-69f351dd>2</div><div class="slot-num" data-v-69f351dd>3</div><div class="slot-num" data-v-69f351dd>4</div><div class="slot-num" data-v-69f351dd>5</div><div class="slot-num" data-v-69f351dd>6</div><div class="slot-num" data-v-69f351dd>7</div><div class="slot-num" data-v-69f351dd>8</div><div class="slot-num" data-v-69f351dd>9</div>', 32)
  , z_ = ["num"]
  , I_ = V({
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
          , r = v(0)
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
            for (let $ = 0; $ < m.length; $++) {
                let L = m[$];
                var k = [];
                switch (L) {
                case 9:
                    k.push(L - 8, L - 9, L);
                    break;
                case 0:
                    k.push(L + 8, L + 9, L);
                    break;
                default:
                    k.push(L - 2, L - 1, L)
                }
                _.push({
                    arr: k
                })
            }
            return _
        }
          , l = () => {
            r.value = 1,
            setTimeout( () => {
                r.value = 0
            }
            , 3e3)
        }
          , c = v(!1)
          , g = ye()
          , d = () => {
            c.value = !0,
            g.get5DRule(o.currentGame.typeID)
        }
        ;
        return i({
            animationShow: l
        }),
        (m, _) => (n(),
        a(S, null, [t("div", v_, [t("div", k_, [t("div", h_, [t("div", null, e(m.$t("betIssue")), 1), t("div", {
            class: "FDTL__C-rule",
            onClick: d
        }, [f_, q(e(m.$t("winTrxIndicate")), 1)])]), t("div", null, e(m.$t("k3TimeLeftToBuy")), 1)]), t("div", y_, [t("div", null, e(o.currentInfo.gameNo), 1), t("div", $_, [t("div", null, e(m.currentInfo.time1), 1), t("div", null, e(m.currentInfo.time2), 1), T_, t("div", null, e(m.currentInfo.time3), 1), t("div", null, e(m.currentInfo.time4), 1)])]), t("div", C_, [t("div", w_, [(n(!0),
        a(S, null, B(p.value, (k, $) => (n(),
        a("div", {
            key: $,
            class: "slot-column"
        }, [t("div", {
            class: R(["slot-transform", "transform" + $, r.value == 1 && "slot-scroll"])
        }, [(n(!0),
        a(S, null, B(k.arr, (L, f) => (n(),
        a("div", {
            class: "slot-num",
            num: k,
            key: "2" + f
        }, e(L), 9, L_))), 128)), N_, (n(!0),
        a(S, null, B(k.arr, (L, f) => (n(),
        a("div", {
            class: "slot-num",
            num: k,
            key: "2" + f
        }, e(L), 9, z_))), 128))], 2)]))), 128))])])]), y(" 规则弹层 begin"), N(Pi, {
            howPlayShow: c.value,
            gamePresentation: m.currentGame.gamePresentation,
            onClose: _[0] || (_[0] = k => c.value = !1)
        }, null, 8, ["howPlayShow", "gamePresentation"])], 64))
    }
});
const x_ = F(I_, [["__scopeId", "data-v-69f351dd"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/Home/AllLotteryGames/FD/TimeLeft.vue"]])
  , S_ = {
    class: "FDB__C-nav"
}
  , G_ = ["onClick"]
  , R_ = {
    class: "FDB__C-H"
}
  , B_ = ["onClick"]
  , M_ = {
    class: "FDB__C-Num"
}
  , A_ = ["txt", "onClick"]
  , P_ = {
    class: "round"
}
  , D_ = {
    class: "rate"
}
  , O_ = V({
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
        return (o, r) => (n(),
        a(S, null, [t("div", S_, [(n(!0),
        a(S, null, B(o.betTypeNameMap, (p, b) => (n(),
        a("div", {
            key: b,
            class: R({
                active: o.betType == b
            }),
            onClick: l => i("changeType", b)
        }, e(p), 11, G_))), 128))]), t("div", R_, [(n(!0),
        a(S, null, B(o.BettingH, (p, b) => (n(),
        a("div", {
            key: b,
            class: R({
                active: o.onTabID == p.id
            }),
            onClick: l => i("onTab", p.id)
        }, [t("span", null, e(p.name), 1), t("span", null, e(p.rate), 1)], 10, B_))), 128))]), t("div", M_, [o.betType != 5 ? (n(),
        a(S, {
            key: 0
        }, B(10, (p, b) => t("div", {
            key: b,
            txt: b,
            class: R({
                active: o.numberChack[b]
            }),
            onClick: l => i("numberTab", b)
        }, [t("div", P_, e(b), 1), t("div", D_, e(o.OddsList[0].playRate ? o.OddsList[0].playRate : o.OddsList[0].playRate_Original), 1)], 10, A_)), 64)) : y("v-if", !0)])], 64))
    }
});
const ea = F(O_, [["__scopeId", "data-v-baf77bdf"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/Home/AllLotteryGames/FD/BetCom.vue"]])
  , q_ = s => (It("data-v-7181abf7"),
s = s(),
xt(),
s)
  , j_ = {
    class: "Betting__Popup-body"
}
  , H_ = {
    class: "Betting__Popup-body-line"
}
  , W_ = {
    class: "Betting__Popup-body-line-list"
}
  , E_ = ["onClick"]
  , F_ = {
    class: "Betting__Popup-body-line"
}
  , V_ = {
    class: "Betting__Popup-body-line-btnL"
}
  , U_ = {
    class: "Betting__Popup-body-line"
}
  , K_ = q_( () => t("div", null, null, -1))
  , X_ = {
    class: "Betting__Popup-body-line-list"
}
  , Q_ = ["onClick"]
  , Z_ = {
    class: "Betting__Popup-body-line"
}
  , Y_ = {
    class: "Betting__Popup-foot"
}
  , J_ = {
    class: "Betting__Popup-foot-s bgcolor"
}
  , tv = {
    class: "Betting__Popup-PreSale"
}
  , ev = {
    class: "Betting__Popup-PreSale-head"
}
  , iv = {
    class: "Betting__Popup-PreSale-body"
}
  , nv = {
    class: "Betting__Popup-PreSale-foot"
}
  , av = V({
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
          , {t: r} = vt()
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
        let c = Q({
            get() {
                return o.bettingPopupShow || !1
            },
            set(L) {
                i("update:bettingPopupShow", L)
            }
        });
        const g = L => {
            switch (L) {
            case 1:
                o.selectInfo.count > 1 && o.selectInfo.count--;
                break;
            case 2:
                o.selectInfo.count++;
                break
            }
            i("computedCoin")
        }
          , d = L => {
            L > 0 && (o.selectInfo.count = Math.floor(L)),
            i("computedCoin")
        }
          , m = L => {
            o.selectInfo.count = L,
            i("computedCoin")
        }
          , _ = L => {
            o.selectInfo.coin = L,
            i("computedCoin")
        }
          , k = () => {
            p.value = !1,
            b.value = !0
        }
          , $ = async () => {
            if (!b.value) {
                he(r("agreePresaleRules"));
                return
            }
            i("submitBetting")
        }
        ;
        return (L, f) => {
            const T = W("van-field")
              , C = W("van-popup")
              , h = Dt("throttle-click");
            return n(),
            a(S, null, [y(" 投注内容 begin "), N(C, {
                show: u(c),
                "onUpdate:show": f[6] || (f[6] = I => re(c) ? c.value = I : c = I),
                position: "bottom",
                style: {
                    "box-shadow": "0px -18px 40px rgba(37, 37, 60, 0.26)"
                },
                round: !0,
                "close-on-click-overlay": !1
            }, {
                default: D( () => [t("div", j_, [ke(L.$slots, "default", {}, void 0, !0), t("div", H_, [q(e(u(r)("amount")) + " ", 1), t("div", W_, [(n(!0),
                a(S, null, B(L.betTypeList, (I, w) => (n(),
                a("div", {
                    key: w,
                    class: R(["Betting__Popup-body-line-item", {
                        bgcolor: o.selectInfo.coin == I
                    }]),
                    onClick: x => _(I)
                }, e(I), 11, E_))), 128))])]), t("div", F_, [q(e(u(r)("numbers")) + " ", 1), t("div", V_, [t("div", {
                    class: R(["Betting__Popup-btn", {
                        bgcolor: o.selectInfo.count > 0
                    }]),
                    onClick: f[0] || (f[0] = I => g(1))
                }, "-", 2), N(T, {
                    class: "Betting__Popup-input",
                    modelValue: o.selectInfo.count,
                    "onUpdate:modelValue": f[1] || (f[1] = I => o.selectInfo.count = I),
                    modelModifiers: {
                        number: !0
                    },
                    type: "digit",
                    maxlength: 4,
                    onInput: d
                }, null, 8, ["modelValue"]), t("div", {
                    class: "Betting__Popup-btn bgcolor",
                    onClick: f[2] || (f[2] = I => g(2))
                }, "+")])]), t("div", U_, [K_, t("div", X_, [(n(!0),
                a(S, null, B(l.value, (I, w) => (n(),
                a("div", {
                    key: w,
                    class: R(["Betting__Popup-body-line-item setBorder", {
                        bgcolor: o.selectInfo.count == I
                    }]),
                    onClick: x => m(I)
                }, " X" + e(I), 11, Q_))), 128))])]), t("div", Z_, [t("span", {
                    class: R(["Betting__Popup-agree", {
                        active: b.value
                    }]),
                    onClick: f[3] || (f[3] = I => b.value = !b.value)
                }, e(u(r)("agree")), 3), t("span", {
                    onClick: f[4] || (f[4] = I => p.value = !0),
                    class: "Betting__Popup-preSaleShow"
                }, e(u(r)("presaleRules")), 1)])]), t("div", Y_, [t("div", {
                    class: "Betting__Popup-foot-c",
                    onClick: f[5] || (f[5] = I => i("clearBetting"))
                }, e(u(r)("cancel")), 1), gt((n(),
                a("div", J_, [q(e(u(r)("totalAmount")) + e(u(Lt)(o.selectInfo.allCoin || 0)), 1)])), [[h, {
                    handler: $,
                    wait: 2e3
                }]])])]),
                _: 3
            }, 8, ["show"]), y(" 规则弹层 begin"), N(C, {
                show: p.value,
                "onUpdate:show": f[7] || (f[7] = I => p.value = I),
                "close-on-click-overlay": !1,
                round: ""
            }, {
                default: D( () => [t("div", tv, [t("div", ev, e(u(r)("presaleRules")), 1), t("div", iv, e(L.$t("betPopTXT")), 1), t("div", nv, [t("div", {
                    class: "Betting__Popup-PreSale-foot-btn",
                    onClick: k
                }, e(u(r)("iKonw")), 1)])])]),
                _: 1
            }, 8, ["show"])], 64)
        }
    }
});
const ov = F(av, [["__scopeId", "data-v-7181abf7"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/Home/AllLotteryGames/FD/BettingPopup.vue"]])
  , sv = {
    class: "FDB__C"
}
  , lv = {
    class: "FDB__C-mark"
}
  , cv = V({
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
        const r = s
          , {t: p} = vt();
        v();
        const b = v(!1);
        Mt( () => b.value, A => {
            A && ($.value.coin = f.value[0])
        }
        );
        const l = v(0)
          , c = v(["A", "B", "C", "D", "E", "SUM"])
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
          , d = v(0)
          , m = v([])
          , _ = v([!1, !1, !1, !1, !1, !1, !1, !1])
          , k = Q( () => [{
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
          , $ = v({
            coin: 0,
            count: 1,
            allCoin: 0,
            gametype: 0,
            typeid: 1,
            issuenumber: "2020",
            selecttype: ""
        })
          , L = Q( () => (r.currentInfo.passTime < r.ProhibitBuyTime && z(),
        r.currentInfo.passTime < r.ProhibitBuyTime))
          , f = Q( () => r.currentGame.scope ? r.currentGame.scope.split("|").map(A => Number(A)) : [])
          , T = A => {
            l.value = A,
            A == 5 && x()
        }
          , C = async () => {
            const [A,P] = await ne(ks());
            P && (g.value = P)
        }
          , h = A => {
            x(),
            d.value == A ? (d.value = 0,
            b.value = !0) : (d.value = A,
            b.value = !0),
            w()
        }
          , I = A => {
            if (d.value = 0,
            _.value[A]) {
                _.value[A] = !1;
                const P = m.value.indexOf(A);
                P > -1 && m.value.splice(P, 1),
                b.value = !0
            } else
                m.value.push(A),
                _.value[A] = !0,
                b.value = !0;
            w()
        }
          , w = () => {
            ie( () => {
                m.value.length > 0 ? $.value.allCoin = $.value.coin * $.value.count * m.value.length : d.value ? $.value.allCoin = $.value.coin * $.value.count : $.value.allCoin = 0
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
            $.value.count = ((A = r.currentGame.betMultiple) == null ? void 0 : A.split("|")[0]) || 1,
            b.value = !1,
            G()
        }
          , G = () => {
            m.value = [],
            _.value = [!1, !1, !1, !1, !1, !1, !1, !1],
            d.value = 0
        }
          , M = async () => {
            if ($.value.count == 0)
                return Pt(p("bteNoCount"));
            let A;
            if (m.value.length > 0)
                A = m.value.join("|");
            else
                switch (d.value) {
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
            const P = {
                issuenumber: r.currentInfo.gameNo,
                typeId: r.currentGame.typeID,
                amount: $.value.coin,
                betCount: Number($.value.count),
                gameType: l.value + 1,
                selectType: A
            }
              , H = await st(ga(P));
            (H == null ? void 0 : H.code) === 0 && (he(p("code" + (H == null ? void 0 : H.msgCode))),
            b.value = !1,
            G(),
            o("betting", r.currentInfo.gameNo))
        }
        ;
        return Ct( () => {
            C()
        }
        ),
        i({
            bettingPopupShow: b
        }),
        (A, P) => (n(),
        a("div", sv, [gt(t("div", lv, [t("div", null, e(r.currentInfo.time3 || "0"), 1), t("div", null, e(r.currentInfo.time4 || "0"), 1)], 512), [[Zt, L.value]]), N(ea, {
            betTypeNameMap: c.value,
            betType: l.value,
            BettingH: k.value,
            onTabID: d.value,
            OddsList: g.value,
            numberChack: _.value,
            onChangeType: T,
            onNumberTab: I,
            onOnTab: h
        }, null, 8, ["betTypeNameMap", "betType", "BettingH", "onTabID", "OddsList", "numberChack"]), N(ov, {
            currentInfo: s.currentInfo,
            currentGame: s.currentGame,
            bettingPopupShow: b.value,
            betTypeList: f.value,
            selectInfo: $.value,
            onComputedCoin: w,
            onClearBetting: z,
            onSubmitBetting: M
        }, {
            default: D( () => [N(ea, {
                betTypeNameMap: c.value,
                betType: l.value,
                BettingH: k.value,
                onTabID: d.value,
                OddsList: g.value,
                numberChack: _.value,
                onChangeType: T,
                onNumberTab: I,
                onOnTab: h
            }, null, 8, ["betTypeNameMap", "betType", "BettingH", "onTabID", "OddsList", "numberChack"])]),
            _: 1
        }, 8, ["currentInfo", "currentGame", "bettingPopupShow", "betTypeList", "selectInfo"])]))
    }
});
const rv = F(cv, [["__scopeId", "data-v-28e57f6a"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/Home/AllLotteryGames/FD/Betting.vue"]])
  , uv = {
    class: "RecordNav__C"
}
  , dv = ["onClick"]
  , pv = V({
    __name: "RecordNav",
    props: {
        record: {
            type: String,
            default: "GameRecord"
        }
    },
    setup(s) {
        const i = s
          , {t: o} = vt()
          , r = v([{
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
        a("div", uv, [(n(!0),
        a(S, null, B(r.value, (l, c) => (n(),
        a("div", {
            key: c,
            onClick: g => p.$emit("changeC", l.componentName),
            class: R({
                active: i.record == l.componentName
            })
        }, e(l.name), 11, dv))), 128))]))
    }
});
const Di = F(pv, [["__scopeId", "data-v-72f81e71"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/Home/AllLotteryGames/WinGo/RecordNav.vue"]])
  , gv = {
    class: "GameRecord__C"
}
  , mv = {
    class: "GameRecord__C-head"
}
  , bv = {
    class: "GameRecord__C-body"
}
  , _v = {
    class: "numList"
}
  , vv = {
    class: "numItem"
}
  , kv = {
    class: "redNumItem"
}
  , hv = {
    key: 1,
    class: "GameRecord__C-body-empty"
}
  , fv = {
    key: 0,
    class: "GameRecord__C-foot"
}
  , yv = {
    class: "GameRecord__C-foot-page"
}
  , $v = V({
    __name: "GameRecord",
    props: {
        typeid: {
            type: Number,
            required: !0
        }
    },
    setup(s, {expose: i}) {
        const o = s
          , r = v([])
          , p = v(4)
          , b = v(10)
          , l = v(1)
          , c = () => {
            l.value--,
            d()
        }
          , g = () => {
            l.value++,
            d()
        }
          , d = async (m=!1) => {
            if (o.typeid == null)
                return;
            m && (l.value = 1);
            const _ = await st(ma({
                pageSize: b.value,
                pageNo: l.value,
                typeId: o.typeid
            }));
            r.value = (_ == null ? void 0 : _.data.list) || [],
            p.value = (_ == null ? void 0 : _.data.totalPage) || 0
        }
        ;
        return i({
            getData: d
        }),
        fe( () => {
            d()
        }
        ),
        (m, _) => {
            const k = W("van-col")
              , $ = W("van-row")
              , L = W("van-icon");
            return n(),
            a("div", gv, [t("div", mv, [N($, null, {
                default: D( () => [N(k, {
                    span: "10"
                }, {
                    default: D( () => [q(e(m.$t("FDNumber")), 1)]),
                    _: 1
                }), N(k, {
                    span: "10"
                }, {
                    default: D( () => [q(e(m.$t("FDResult")), 1)]),
                    _: 1
                }), N(k, {
                    span: "4"
                }, {
                    default: D( () => [q(e(m.$t("FDTotal")), 1)]),
                    _: 1
                })]),
                _: 1
            })]), t("div", bv, [r.value.length ? (n(!0),
            a(S, {
                key: 0
            }, B(r.value, (f, T) => (n(),
            J($, {
                key: T
            }, {
                default: D( () => [N(k, {
                    span: "10"
                }, {
                    default: D( () => [q(e(f.issueNumber), 1)]),
                    _: 2
                }, 1024), N(k, {
                    span: "10"
                }, {
                    default: D( () => [t("div", _v, [(n(!0),
                    a(S, null, B([...f.premium], (C, h) => (n(),
                    a("div", vv, e(C), 1))), 256))])]),
                    _: 2
                }, 1024), N(k, {
                    span: "4"
                }, {
                    default: D( () => [t("span", kv, e(f.sumCount), 1)]),
                    _: 2
                }, 1024)]),
                _: 2
            }, 1024))), 128)) : (n(),
            a("div", hv, [N(ge)]))]), r.value.length ? (n(),
            a("div", fv, [t("div", {
                class: R(["GameRecord__C-foot-previous", {
                    disabled: l.value <= 1
                }]),
                onClick: c
            }, [N(L, {
                name: "arrow-left",
                class: "GameRecord__C-icon",
                size: "20"
            })], 2), t("div", yv, e(l.value) + "/" + e(p.value), 1), t("div", {
                class: R(["GameRecord__C-foot-next", {
                    disabled: l.value >= p.value
                }]),
                onClick: g
            }, [N(L, {
                name: "arrow",
                class: "GameRecord__C-icon",
                size: "20"
            })], 2)])) : y("v-if", !0)])
        }
    }
});
const Tv = F($v, [["__scopeId", "data-v-9215aba8"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/Home/AllLotteryGames/FD/GameRecord.vue"]])
  , Cv = {
    class: "Trend__C"
}
  , wv = {
    class: "Trend__C-body1"
}
  , Lv = {
    class: "Trend__C-nav"
}
  , Nv = ["onClick"]
  , zv = {
    class: "Trend__C-body1-line"
}
  , Iv = {
    key: 0,
    class: "Trend__C-body1-line"
}
  , xv = {
    class: "Trend__C-body1-line-num"
}
  , Sv = {
    key: 1,
    class: "Trend__C-body1-line"
}
  , Gv = {
    class: "Trend__C-body1-line-num"
}
  , Rv = {
    key: 2,
    class: "Trend__C-body1-line"
}
  , Bv = {
    class: "Trend__C-body1-line-num"
}
  , Mv = {
    key: 3,
    class: "Trend__C-body1-line"
}
  , Av = {
    class: "Trend__C-body1-line-num"
}
  , Pv = {
    class: "Trend__C-head"
}
  , Dv = {
    class: "Trend__C-body2"
}
  , Ov = ["IssueNumber", "Number", "Colour", "rowId"]
  , qv = {
    class: "Trend__C-body2-IssueNumber"
}
  , jv = {
    class: "Trend__C-body2-Num"
}
  , Hv = ["id"]
  , Wv = {
    key: 1,
    class: "Trend__C-body2-empty"
}
  , Ev = {
    key: 0,
    class: "Trend__C-foot"
}
  , Fv = {
    class: "Trend__C-foot-page"
}
  , Vv = V({
    __name: "Trend",
    props: {
        typeid: {
            type: Number,
            required: !0
        }
    },
    setup(s, {expose: i}) {
        const o = s
          , r = v([])
          , p = v([])
          , b = v()
          , l = v()
          , c = v()
          , g = v()
          , d = v()
          , m = v(["A", "B", "C", "D", "E"])
          , _ = v(0)
          , k = v(1)
          , $ = v(4);
        function L() {
            ie( () => {
                for (let x = 0; x < p.value.length; x++)
                    p.value[x + 1] && T(p.value[x], p.value[x + 1])
            }
            )
        }
        const f = x => {
            _.value = x,
            I(!0)
        }
        ;
        function T(x, z) {
            let G = parseInt(x.number)
              , M = parseInt(z.number);
            var A = document.getElementById("myCanvas" + x.rowId);
            if (A && A.getContext) {
                var P = A.getContext("2d");
                P.clearRect(0, 0, A.width, A.height),
                P.beginPath(),
                P.moveTo(G == 0 ? 14 : G * 27 + 14, 0),
                P.lineTo(M == 0 ? 14 : M * 27 + 14, A.height),
                P.strokeStyle = "red",
                P.stroke(),
                P.closePath()
            }
        }
        const C = () => {
            k.value--,
            w()
        }
          , h = () => {
            k.value++,
            w()
        }
          , I = async (x=!1) => {
            if (o.typeid == null)
                return;
            w(),
            x && (k.value = 1);
            const z = await st(hs({
                typeId: o.typeid,
                typeNumber: _.value + 1
            }));
            if (z) {
                const G = Object.keys(z.data[0]).filter(M => M.startsWith("number_"));
                r.value = z.data.filter(M => M.type_Number == _.value + 1).map(M => {
                    const A = {
                        list: [],
                        type: 0
                    };
                    return A.type = M.type,
                    A.list = [],
                    G.forEach(P => {
                        A.list.push(M[P])
                    }
                    ),
                    A
                }
                )
            }
            b.value = r.value.find(G => G.type == 1),
            l.value = r.value.find(G => G.type == 2),
            c.value = r.value.find(G => G.type == 3),
            g.value = r.value.find(G => G.type == 4),
            d.value = r.value.find(G => G.type == 5)
        }
          , w = async (x=!1) => {
            if (o.typeid == null)
                return;
            x && (k.value = 1);
            const z = await st(ma({
                pageSize: 10,
                pageNo: k.value,
                typeId: o.typeid
            }));
            z && (p.value = z.data.list.map( (G, M) => (G.rowId = M,
            G.number = G.premium[_.value],
            G)) || []),
            $.value = (z == null ? void 0 : z.data.totalPage) || 0,
            L()
        }
        ;
        return i({
            getData: I
        }),
        fe( () => {
            I()
        }
        ),
        (x, z) => {
            const G = W("van-col")
              , M = W("van-row")
              , A = W("van-icon");
            return n(),
            a("div", Cv, [t("div", wv, [t("div", Lv, [(n(!0),
            a(S, null, B(m.value, (P, H) => (n(),
            a("div", {
                key: H,
                class: R({
                    active: _.value == H
                }),
                onClick: X => f(H)
            }, e(P), 11, Nv))), 128))]), t("div", zv, e(x.$t("trendDesc1")), 1), l.value ? (n(),
            a("div", Iv, [t("div", null, e(x.$t("trendDesc3")), 1), t("div", xv, [(n(!0),
            a(S, null, B(l.value.list, (P, H) => (n(),
            a("div", {
                key: "2" + H
            }, e(P), 1))), 128))])])) : y("v-if", !0), g.value ? (n(),
            a("div", Sv, [t("div", null, e(x.$t("trendDesc4")), 1), t("div", Gv, [(n(!0),
            a(S, null, B(g.value.list, (P, H) => (n(),
            a("div", {
                key: "4" + H
            }, e(P), 1))), 128))])])) : y("v-if", !0), b.value ? (n(),
            a("div", Rv, [t("div", null, e(x.$t("trendDesc5")), 1), t("div", Bv, [(n(!0),
            a(S, null, B(b.value.list, (P, H) => (n(),
            a("div", {
                key: "5" + H
            }, e(P), 1))), 128))])])) : y("v-if", !0), c.value ? (n(),
            a("div", Mv, [t("div", null, e(x.$t("trendDesc6")), 1), t("div", Av, [(n(!0),
            a(S, null, B(c.value.list, (P, H) => (n(),
            a("div", {
                key: "3" + H
            }, e(P), 1))), 128))])])) : y("v-if", !0)]), t("div", Pv, [N(M, null, {
                default: D( () => [N(G, {
                    span: "9"
                }, {
                    default: D( () => [q(e(x.$t("betIssue")), 1)]),
                    _: 1
                }), N(G, {
                    span: "15"
                }, {
                    default: D( () => [q(e(x.$t("number")), 1)]),
                    _: 1
                })]),
                _: 1
            })]), t("div", Dv, [p.value.length ? (n(!0),
            a(S, {
                key: 0
            }, B(p.value, (P, H) => (n(),
            a("div", {
                key: H,
                IssueNumber: P.issueNumber,
                Number: P.number,
                Colour: P.colour,
                rowId: P.rowId
            }, [N(M, null, {
                default: D( () => [N(G, {
                    span: "9"
                }, {
                    default: D( () => [t("div", qv, e(P.issueNumber), 1)]),
                    _: 2
                }, 1024), N(G, {
                    span: "15"
                }, {
                    default: D( () => [t("div", jv, [t("canvas", {
                        canvas: "",
                        id: "myCanvas" + P.rowId,
                        ref_for: !0,
                        ref: "canvas",
                        class: "line-canvas"
                    }, null, 8, Hv), (n(),
                    a(S, null, B(10, X => t("div", {
                        class: R(["Trend__C-body2-Num-item", {
                            action: Number(P.number) == X - 1
                        }]),
                        key: X
                    }, e(X - 1), 3)), 64)), t("div", {
                        class: R(["Trend__C-body2-Num-BS", {
                            isB: Number(P.number) > 4
                        }])
                    }, e(Number(P.number) > 4 ? "H" : "L"), 3), t("div", {
                        class: R(["Trend__C-body2-Num-OE", {
                            isE: Number(P.number) % 2
                        }])
                    }, e(Number(P.number) % 2 ? "O" : "E"), 3)])]),
                    _: 2
                }, 1024)]),
                _: 2
            }, 1024)], 8, Ov))), 128)) : (n(),
            a("div", Wv, [N(ge)]))]), p.value.length ? (n(),
            a("div", Ev, [t("div", {
                class: R(["Trend__C-foot-previous", {
                    disabled: k.value <= 1
                }]),
                onClick: C
            }, [N(A, {
                name: "arrow-left",
                class: "Trend__C-icon",
                size: "20"
            })], 2), t("div", Fv, e(k.value) + "/" + e($.value), 1), t("div", {
                class: R(["Trend__C-foot-next", {
                    disabled: k.value >= $.value
                }]),
                onClick: h
            }, [N(A, {
                name: "arrow",
                class: "Trend__C-icon",
                size: "20"
            })], 2)])) : y("v-if", !0)])
        }
    }
});
const Uv = F(Vv, [["__scopeId", "data-v-9d93d892"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/Home/AllLotteryGames/FD/Trend.vue"]])
  , Kv = {
    class: "MyGameRecordList__C"
}
  , Xv = ["onClick"]
  , Qv = {
    class: "MyGameRecordList__C-item-m"
}
  , Zv = {
    class: "MyGameRecordList__C-item-m-top"
}
  , Yv = {
    class: "MyGameRecordList__C-item-m-bottom"
}
  , Jv = {
    key: 0,
    class: "MyGameRecordList__C-detail"
}
  , t1 = {
    class: "MyGameRecordList__C-detail-text"
}
  , e1 = {
    key: 0,
    class: "MyGameRecordList__C-detail-line"
}
  , i1 = ["onClick"]
  , n1 = {
    class: "MyGameRecordList__C-detail-line"
}
  , a1 = {
    class: "MyGameRecordList__C-detail-line"
}
  , o1 = {
    class: "MyGameRecordList__C-detail-line"
}
  , s1 = {
    class: "MyGameRecordList__C-detail-line"
}
  , l1 = {
    class: "red"
}
  , c1 = {
    class: "MyGameRecordList__C-detail-line"
}
  , r1 = {
    class: "MyGameRecordList__C-detail-line"
}
  , u1 = {
    key: 0,
    class: "numList"
}
  , d1 = {
    key: 1
}
  , p1 = {
    class: "MyGameRecordList__C-detail-line"
}
  , g1 = {
    class: "line1"
}
  , m1 = {
    class: "MyGameRecordList__C-detail-line"
}
  , b1 = {
    key: 1
}
  , _1 = {
    class: "MyGameRecordList__C-detail-line"
}
  , v1 = {
    key: 1
}
  , k1 = {
    class: "MyGameRecordList__C-detail-line"
}
  , h1 = V({
    __name: "MayrecordList",
    props: {
        mayrecord: {
            type: Array,
            required: !0
        }
    },
    setup(s) {
        const {t: i} = vt()
          , o = v(-1)
          , r = c => ["", "A", "B", "C", "D", "E"][c]
          , p = c => {
            switch (c) {
            case "L":
                return i("k3Small");
            case "O":
                return i("k3Odd");
            case "E":
                return i("k3Even");
            case "H":
                return i("k3Big");
            default:
                return c
            }
        }
          , b = c => {
            o.value == c ? o.value = -1 : o.value = c
        }
          , l = c => {
            switch (c) {
            case "E":
                return "Even";
            case "O":
                return "Odd";
            case "H":
                return "Big";
            case "L":
                return "Small";
            default:
                return c
            }
        }
        ;
        return (c, g) => {
            const d = W("svg-icon");
            return n(),
            a("div", Kv, [(n(!0),
            a(S, null, B(c.mayrecord, (m, _) => (n(),
            a(S, {
                key: _
            }, [t("div", {
                class: "MyGameRecordList__C-item",
                onClick: Yt(k => b(_), ["stop", "prevent"])
            }, [t("div", {
                class: R(["MyGameRecordList__C-item-l", ["MyGameRecordList__C-item-l-" + m.selectType]])
            }, e(l(m.selectType)), 3), t("div", Qv, [t("div", Zv, e(m.issueNumber), 1), t("div", Yv, e(m.addTime), 1)]), m.profitAmount ? (n(),
            a("div", {
                key: 0,
                class: R(["MyGameRecordList__C-item-r", {
                    success: m.state
                }])
            }, [m.profitAmount ? (n(),
            a("div", {
                key: 0,
                class: R({
                    success: m.state
                })
            }, e(m.state ? c.$t("success") : c.$t("fail")), 3)) : y("v-if", !0), t("span", null, e(`${m.state ? "+" : "-"}${u(Lt)(m.profitAmount)}`), 1)], 2)) : y("v-if", !0)], 8, Xv), _ == o.value ? (n(),
            a("div", Jv, [t("div", t1, e(c.$t("detailMay")), 1), m.orderNumber ? (n(),
            a("div", e1, [q(e(c.$t("orderNoMay")) + " ", 1), t("div", {
                onClick: k => u(Ve)(m.orderNumber)
            }, [q(e(m.orderNumber) + " ", 1), N(d, {
                name: "copy"
            })], 8, i1)])) : y("v-if", !0), t("div", n1, [q(e(c.$t("issueMay")) + " ", 1), t("div", null, e(m.issueNumber), 1)]), t("div", a1, [q(e(c.$t("amountMay")) + " ", 1), t("div", null, e(u(Lt)(m.amount)), 1)]), t("div", o1, [q(e(c.$t("numMay")) + " ", 1), t("div", null, e(m.betCount), 1)]), t("div", s1, [q(e(c.$t("afterTaxAmount")) + " ", 1), t("div", l1, e(u(Lt)(m.realAmount)), 1)]), t("div", c1, [q(e(c.$t("tax")) + " ", 1), t("div", null, e(u(Lt)(m.fee)), 1)]), t("div", r1, [q(e(c.$t("resultMay")) + " ", 1), m.premium ? (n(),
            a("div", u1, [(n(!0),
            a(S, null, B(m.premium, (k, $) => (n(),
            a("div", {
                key: $
            }, e(k), 1))), 128))])) : (n(),
            a("div", d1, "--"))]), t("div", p1, [q(e(c.$t("selectMay")) + " ", 1), t("div", g1, [t("div", null, e(r(m.gameType)), 1), (n(!0),
            a(S, null, B(m.selectType.split("|"), (k, $) => (n(),
            a("div", {
                class: "num",
                key: $
            }, e(p(k)), 1))), 128))])]), t("div", m1, [q(e(c.$t("statusMay")) + " ", 1), m.state != 2 ? (n(),
            a("div", {
                key: 0,
                class: R([m.state ? "green" : "red"])
            }, e(m.state ? c.$t("success") : c.$t("fail")), 3)) : (n(),
            a("div", b1, e(c.$t("unsettled")), 1))]), t("div", _1, [q(e(c.$t("winOrLose")) + " ", 1), m.state != 2 ? (n(),
            a("div", {
                key: 0,
                class: R([m.state ? "green" : "red"])
            }, e(`${m.state ? "+" : "-"} ${u(Lt)(m.profitAmount)}`), 3)) : (n(),
            a("div", v1, "--"))]), t("div", k1, [q(e(c.$t("createTime")) + " ", 1), t("div", null, e(m.addTime), 1)])])) : y("v-if", !0)], 64))), 128))])
        }
    }
});
const Da = F(h1, [["__scopeId", "data-v-8bb41fd5"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/Home/AllLotteryGames/FD/MayrecordList.vue"]])
  , f1 = {
    class: "MyGameRecord__C"
}
  , y1 = {
    key: 0,
    class: "MyGameRecord__C-head"
}
  , $1 = {
    class: "MyGameRecord__C-body"
}
  , T1 = {
    key: 1,
    class: "MyGameRecord__C-body-empty"
}
  , C1 = {
    key: 1,
    class: "MyGameRecord__C-foot"
}
  , w1 = {
    class: "MyGameRecord__C-foot-page"
}
  , L1 = V({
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
          , r = ut()
          , p = v(4)
          , b = v(20)
          , l = v(1)
          , c = v([])
          , g = k => {
            r.push({
                name: k
            })
        }
          , d = () => {
            l.value--,
            _()
        }
          , m = () => {
            l.value++,
            _()
        }
          , _ = async (k=!1) => {
            if (o.typeid == null)
                return;
            k && (l.value = 1);
            const $ = await st(ba({
                pageSize: b.value,
                pageNo: l.value,
                typeId: o.typeid
            }));
            c.value = ($ == null ? void 0 : $.data.list) || [],
            p.value = ($ == null ? void 0 : $.data.totalPage) || 0
        }
        ;
        return i({
            getData: _
        }),
        fe( () => {
            _()
        }
        ),
        (k, $) => {
            const L = W("svg-icon")
              , f = W("van-icon");
            return n(),
            a("div", f1, [k.hasHead ? (n(),
            a("div", y1, [t("div", {
                class: "MyGameRecord__C-head-moreB",
                onClick: $[0] || ($[0] = T => g(k.goPathName))
            }, [q(e(k.$t("more")) + " ", 1), N(L, {
                name: "rightCircle"
            })])])) : y("v-if", !0), t("div", $1, [c.value.length ? (n(),
            J(Da, {
                key: 0,
                mayrecord: c.value
            }, null, 8, ["mayrecord"])) : (n(),
            a("div", T1, [N(ge)]))]), c.value.length ? (n(),
            a("div", C1, [t("div", {
                class: R(["MyGameRecord__C-foot-previous", {
                    disabled: l.value <= 1
                }]),
                onClick: d
            }, [N(f, {
                name: "arrow-left",
                class: "MyGameRecord__C-icon",
                size: "20"
            })], 2), t("div", w1, e(l.value) + "/" + e(p.value), 1), t("div", {
                class: R(["MyGameRecord__C-foot-next", {
                    disabled: l.value >= p.value
                }]),
                onClick: m
            }, [N(f, {
                name: "arrow",
                class: "MyGameRecord__C-icon",
                size: "20"
            })], 2)])) : y("v-if", !0)])
        }
    }
});
const Oa = F(L1, [["__scopeId", "data-v-36ddca8e"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/Home/AllLotteryGames/FD/MyGameRecord.vue"]])
  , N1 = s => (It("data-v-f388b770"),
s = s(),
xt(),
s)
  , z1 = {
    class: "FDP__C"
}
  , I1 = {
    class: "FDP__C-text"
}
  , x1 = {
    class: "FDP__C-list"
}
  , S1 = {
    class: "num"
}
  , G1 = {
    class: "letter"
}
  , R1 = N1( () => t("div", {
    class: "FDP__C-symbol"
}, "=", -1))
  , B1 = {
    class: "FDP__C-sum"
}
  , M1 = V({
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
          , r = v(["A", "B", "C", "D", "E"]);
        return (p, b) => (n(),
        a("div", z1, [t("div", I1, e(p.$t("betResult")), 1), t("div", x1, [(n(!0),
        a(S, null, B(o.value, (l, c) => (n(),
        a("div", {
            key: c
        }, [t("div", S1, e(l), 1), t("div", G1, e(r.value[c]), 1)]))), 128))]), R1, t("div", B1, e(s.sumCount), 1)]))
    }
});
const A1 = F(M1, [["__scopeId", "data-v-f388b770"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/Home/AllLotteryGames/FD/premium.vue"]])
  , P1 = s => (It("data-v-e05c7c66"),
s = s(),
xt(),
s)
  , D1 = {
    key: 1,
    class: "WinningTip__C-body-l1"
}
  , O1 = {
    class: "WinningTip__C-body-l2"
}
  , q1 = {
    class: "line1"
}
  , j1 = {
    class: "title"
}
  , H1 = {
    class: "num"
}
  , W1 = P1( () => t("div", {
    class: "title sum"
}, "SUM", -1))
  , E1 = {
    class: "num"
}
  , F1 = {
    class: "WinningTip__C-body-l3"
}
  , V1 = {
    key: 0,
    class: "isLose"
}
  , U1 = {
    class: "head"
}
  , K1 = {
    class: "bonus"
}
  , X1 = {
    class: "gameDetail"
}
  , Q1 = {
    class: "WinningTip__C-body-l4"
}
  , Z1 = ["onClick"]
  , Y1 = V({
    __name: "WinningTips",
    setup(s, {expose: i}) {
        const o = Q( () => b.value[0] ? b.value[0].state == 0 : !1)
          , r = Q( () => b.value[0] || {})
          , p = v(!1)
          , b = v([])
          , l = v(["A", "B", "C", "D", "E", "SUM"]);
        let c = v();
        const g = () => {
            clearTimeout(c.value),
            b.value.shift(),
            p.value && b.value.length && (c.value = setTimeout( () => {
                g()
            }
            , 1e3 * 3))
        }
          , d = () => {
            p.value = !p.value,
            p.value ? c.value = setTimeout( () => {
                g()
            }
            , 1e3 * 3) : clearTimeout(c.value)
        }
          , m = k => {
            k.list = k.premium.split(""),
            k.sum = k.sumCount,
            b.value.push(k),
            p.value && (c.value = setTimeout( () => {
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
        (k, $) => {
            const L = W("van-icon");
            return gt((n(),
            a("div", {
                class: "WinningTip__C",
                onClick: g
            }, [t("div", {
                class: R(["WinningTip__C-body", {
                    isL: o.value
                }])
            }, [o.value ? (n(),
            a("div", {
                key: 0,
                class: R(["WinningTip__C-body-l1", {
                    isL: o.value
                }])
            }, e(k.$t("k3WarningTip1")), 3)) : (n(),
            a("div", D1, e(k.$t("k3WarningTip2")), 1)), t("div", O1, [q(e(k.$t("betResult")) + " ", 1), t("div", q1, [(n(!0),
            a(S, null, B(r.value.list, (f, T) => (n(),
            a("div", {
                key: T
            }, [t("div", j1, e(l.value[T]), 1), t("div", H1, e(f), 1)]))), 128)), t("div", null, [W1, t("div", E1, e(r.value.sum), 1)])])]), t("div", F1, [o.value ? (n(),
            a("div", V1, e(k.$t("k3WarningTip3")), 1)) : (n(),
            a(S, {
                key: 1
            }, [t("div", U1, e(k.$t("k3WarningTip4")), 1), t("div", K1, e(u(Lt)(Number(r.value.winAmount))), 1)], 64)), t("div", X1, e(k.$t("k3WarningTip5")) + e(r.value.typeName) + " " + e(r.value.issueNumber), 1)]), t("div", Q1, [t("div", {
                class: R(["acitveBtn", {
                    active: p.value
                }]),
                onClick: Yt(d, ["stop"])
            }, null, 10, Z1), q(" " + e(k.$t("autoShutOff3s")), 1)]), t("div", {
                class: "closeBtn",
                onClick: _
            }), gt(N(L, {
                name: "arrow",
                color: "#fff",
                size: "30px",
                class: "arrowBtn",
                onClick: Yt(g, ["stop"])
            }, null, 8, ["onClick"]), [[Zt, b.value.length > 1]])], 2)], 512)), [[Zt, b.value.length]])
        }
    }
});
const J1 = F(Y1, [["__scopeId", "data-v-e05c7c66"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/Home/AllLotteryGames/FD/WinningTips.vue"]])
  , tk = V({
    __name: "ChangLong",
    setup(s) {
        const i = ut()
          , {isAlowGame: o} = de()
          , r = async () => {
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
            onClick: r
        }))
    }
});
const Oi = F(tk, [["__scopeId", "data-v-0ac3de13"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/common/ChangLong.vue"]])
  , ek = "/assets/mp3/di1-0f3d86cb.mp3"
  , ik = "/assets/mp3/di2-ad9aa8fb.mp3"
  , nk = ["muted"]
  , ak = t("source", {
    src: ek,
    type: "audio/mpeg"
}, null, -1)
  , ok = [ak]
  , sk = ["muted"]
  , lk = t("source", {
    src: ik,
    type: "audio/mpeg"
}, null, -1)
  , ck = [lk]
  , rk = V({
    __name: "audio",
    setup(s) {
        const i = v(!1);
        Mt( () => De().visibility, r => {
            r === 0 ? i.value = !0 : setTimeout( () => {
                i.value = !1
            }
            , 500)
        }
        );
        const o = () => {
            i.value = !0,
            ie( () => {
                const r = document.getElementById("voice1")
                  , p = document.getElementById("voice2");
                r.play(),
                p.play(),
                r.pause(),
                p.pause(),
                i.value = !1,
                document.removeEventListener("touchstart", o)
            }
            )
        }
        ;
        return Ct( () => {
            document.addEventListener("touchstart", o)
        }
        ),
        (r, p) => (n(),
        a(S, null, [t("audio", {
            id: "voice1",
            muted: i.value
        }, ok, 8, nk), t("audio", {
            id: "voice2",
            muted: i.value
        }, ck, 8, sk)], 64))
    }
})
  , qi = F(rk, [["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/Home/AllLotteryGames/WinGo/audio.vue"]])
  , uk = {
    class: "FD__C"
}
  , dk = {
    class: "FD__C-head-more"
}
  , pk = V({
    __name: "index",
    setup(s) {
        const i = {
            GameRecord: Tv,
            Trend: Uv,
            MyGameRecord: Oa
        }
          , o = v()
          , r = v()
          , p = v()
          , b = v()
          , l = v(!1)
          , c = v("GameRecord")
          , g = ut()
          , d = ye();
        let m = Ht([]);
        const _ = v(0)
          , k = v(localStorage.getItem("volumeShow") || "1")
          , $ = v(!1)
          , L = v(null)
          , f = v({
            gameNo: "loading",
            currentTime: "",
            beginTime: "",
            passTime: 180,
            time1: 0,
            time2: 0,
            time3: 0,
            time4: 0
        })
          , T = v(5)
          , C = v("")
          , h = v(!1)
          , I = v(null)
          , w = v("00000")
          , x = v(0)
          , z = Q( () => d.fiveD[_.value] || {})
          , G = Pe()
          , M = Q( () => G.getIsShowLotteryDragon)
          , P = Qe().query.typeId;
        Ct( () => {
            ct()
        }
        ),
        Ee( () => {
            clearInterval(L.value),
            yt.value.forEach(Z => {
                clearInterval(Z)
            }
            ),
            $t.value && clearTimeout($t.value)
        }
        ),
        Mt( () => De().visibility, Z => {
            Z === 0 ? clearInterval(L.value) : ct(_.value)
        }
        );
        const H = () => {
            g.go(-1),
            sessionStorage.setItem("clickedGameType", "lottery")
        }
          , X = () => {
            k.value == "1" ? k.value = "2" : k.value = "1",
            localStorage.setItem("volumeShow", k.value)
        }
          , at = Z => {
            g.push({
                name: Z
            })
        }
          , ct = async (Z=null) => {
            await d.get5DData(),
            m = d.get5D;
            const tt = m.findIndex(O => O.typeID == P);
            I.value == null && !P ? ot(0) : ot(Z ?? tt)
        }
          , it = async (Z, tt=!1) => {
            const [O,nt] = await ne(ys({
                typeId: Z
            }));
            w.value = nt.premium,
            x.value = nt.sumCount,
            tt && b.value.animationShow()
        }
          , ot = Z => {
            d.get5DData(),
            _.value = Z,
            I.value = m[Z].typeID,
            Y(I.value),
            ie( () => {
                o.value.getData(I.value)
            }
            )
        }
          , Y = async (Z, tt=!1) => {
            it(Z, tt);
            const [O,nt] = await ne(fs({
                typeId: Z
            }));
            f.value.gameNo = nt.issueNumber,
            f.value.currentTime = nt.serviceTime.replace(/-/g, "/"),
            f.value.beginTime = nt.startTime.replace(/-/g, "/"),
            dt()
        }
          , dt = () => {
            if (!m.length)
                return;
            var Z = new Date(f.value.currentTime).getTime()
              , tt = new Date(f.value.beginTime).getTime();
            let O = (Z - tt) / 1e3
              , nt = m[_.value];
            if (O > nt.intervalM * 60 && (O = nt.intervalM * 60),
            f.value.passTime = nt.intervalM * 60 - O,
            f.value.passTime < 0) {
                C.value = "An error occurred, please contact customer service。The game time is " + nt.intervalM + " minutes,start time is " + f.value.beginTime + ",current time is" + f.value.currentTime + "!",
                $.value = !0;
                return
            }
            Rt()
        }
          , Rt = () => {
            clearInterval(L.value),
            Ot(!1),
            L.value = setInterval(function() {
                Ot()
            }, 1e3)
        }
          , Ot = (Z=!0) => {
            if (f.value.passTime <= T.value && (h.value = !1),
            k.value == "1" && (f.value.passTime <= T.value && f.value.passTime > 1 ? bt(1) : f.value.passTime == 1 && bt(2)),
            f.value.passTime > 0) {
                let tt = f.value.passTime;
                f.value.time2 = Math.floor(tt / 60),
                f.value.time3 = Math.floor(tt % 60 / 10),
                f.value.time4 = Math.floor(tt % 10),
                f.value.passTime--
            } else
                clearInterval(L.value),
                Z && qt()
        }
          , bt = (Z=1) => {
            const tt = document.getElementById(`voice${Z}`);
            tt && (tt.currentTime = 0,
            tt.play())
        }
          , qt = () => {
            Y(I.value, !0),
            p.value.getWinsUserAmount(!1),
            o.value.getData(!0)
        }
          , Vt = v({})
          , yt = v([])
          , Tt = Z => {
            if (p.value.getWinsUserAmount(!1),
            o.value.getData(),
            Vt.value[Z])
                return;
            Vt.value[Z] = !0;
            const {time1: tt, time2: O, time3: nt, time4: ft} = f.value
              , Bt = (tt * 10 * 60 + O * 60 + nt * 10 + ft) * 1e3;
            yt.value[z.value.intervalM] = setTimeout( () => {
                lt(Z)
            }
            , Bt)
        }
          , wt = Z => {
            l.value = Z
        }
          , $t = v(null)
          , lt = async Z => {
            const [tt,O] = await ne($s({
                issueNumber: Z
            }));
            if (O.data)
                if (O.data.state != 2)
                    r.value.showMark(O.data),
                    delete Vt.value[Z];
                else {
                    $t.value = setTimeout( () => {
                        lt(Z)
                    }
                    , 2e3);
                    return
                }
        }
        ;
        return (Z, tt) => {
            const O = W("NavBar");
            return n(),
            a("div", uk, [N(O, {
                "left-arrow": "",
                onClickLeft: H,
                class: "main",
                headLogo: !0
            }, {
                right: D( () => [t("div", dk, [t("div", {
                    onClick: tt[0] || (tt[0] = nt => at("CustomerService"))
                }), t("div", {
                    class: R({
                        disableVoice: k.value == "2"
                    }),
                    onClick: X
                }, null, 2)])]),
                _: 1
            }), y(" 钱包余额 "), N(Mi, {
                ref_key: "WallteRef",
                ref: p
            }, null, 512), N(Ti, {
                key: "5d"
            }), y(" 游戏类型 "), N(Ai, {
                gameList: u(m),
                currentGameIndex: _.value,
                onChangeGame: ot
            }, null, 8, ["gameList", "currentGameIndex"]), N(A1, {
                premium: w.value,
                sumCount: x.value
            }, null, 8, ["premium", "sumCount"]), y(" 游戏开始时间倒计时 "), N(x_, {
                ref_key: "tiemLeftRef",
                ref: b,
                currentInfo: f.value,
                premium: w.value,
                currentGame: z.value
            }, null, 8, ["currentInfo", "premium", "currentGame"]), y(" 投注表 "), N(rv, {
                currentInfo: f.value,
                currentGame: z.value,
                VoiceType: k.value,
                typeid: I.value,
                onBetting: Tt,
                onChangeBettingP: wt
            }, null, 8, ["currentInfo", "currentGame", "VoiceType", "typeid"]), y(" 记录导航 "), N(Di, {
                record: c.value,
                onChangeC: tt[1] || (tt[1] = nt => c.value = nt)
            }, null, 8, ["record"]), y(" 动态展示对应的组件 "), (n(),
            J(Ze, null, [(n(),
            J(We(i[c.value]), {
                ref_key: "RecordComponent",
                ref: o,
                typeid: I.value,
                EmerdApi: u(_a),
                goPathName: "AllLotteryGames-BettingRecord5D"
            }, null, 8, ["typeid", "EmerdApi"]))], 1024)), y(" 弹窗组件 "), N(Ge, {
                show: $.value,
                onConfirm: tt[2] || (tt[2] = nt => at("/login"))
            }, {
                content: D( () => [t("div", null, e(C.value), 1)]),
                _: 1
            }, 8, ["show"]), y(" 中奖提示组件 "), N(J1, {
                ref_key: "WinningTipsRef",
                ref: r
            }, null, 512), M.value ? (n(),
            J(Oi, {
                key: 0
            })) : y("v-if", !0), N(qi)])
        }
    }
});
const gk = F(pk, [["__scopeId", "data-v-4f526022"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/views/home/AllLotteryGames/5D/index.vue"]])
  , zB = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: gk
}, Symbol.toStringTag, {
    value: "Module"
}))
  , mk = {
    class: "BettingRecord5D__C"
}
  , bk = {
    class: "BettingRecord5D__C-head"
}
  , _k = {
    class: "BettingRecord5D__C-nav"
}
  , vk = ["innerHTML"]
  , kk = {
    class: "BettingRecord5D__C-list"
}
  , hk = {
    key: 0,
    class: "BettingRecord5D__C-foot"
}
  , fk = {
    class: "BettingRecord5D__C-foot-page"
}
  , yk = V({
    __name: "index",
    setup(s) {
        const i = ut()
          , o = ye()
          , r = v(hd)
          , p = v([])
          , b = v(0)
          , l = v(1)
          , c = v(4)
          , g = f => {
            d.value = f.name,
            l.value = 1,
            m()
        }
          , d = v(0)
          , m = async () => {
            const f = await st(ba({
                pageSize: 20,
                pageNo: l.value,
                typeId: d.value
            }));
            p.value = (f == null ? void 0 : f.data.list) || [],
            c.value = (f == null ? void 0 : f.data.totalPage) || 0
        }
          , _ = async () => {
            await o.get5DData(),
            r.value = o.get5D,
            d.value = r.value[0].typeID,
            await m()
        }
        ;
        function k() {
            i.go(-1)
        }
        const $ = () => {
            l.value--,
            m()
        }
          , L = () => {
            l.value++,
            m()
        }
        ;
        return Ct( () => {
            _()
        }
        ),
        (f, T) => {
            const C = W("NavBar")
              , h = W("van-tab")
              , I = W("van-tabs")
              , w = W("van-icon");
            return n(),
            a("div", mk, [t("div", bk, [N(C, {
                "left-arrow": "",
                onClickLeft: k,
                class: "main",
                title: "5D Lotre"
            })]), t("div", _k, [N(I, {
                active: b.value,
                "onUpdate:active": T[0] || (T[0] = x => b.value = x),
                onClickTab: g
            }, {
                default: D( () => [(n(!0),
                a(S, null, B(r.value, (x, z) => (n(),
                J(h, {
                    key: z,
                    name: x.typeID
                }, {
                    title: D( () => [t("div", {
                        innerHTML: x.typeName.replace(/<br ?\/?>/, "")
                    }, null, 8, vk)]),
                    _: 2
                }, 1032, ["name"]))), 128))]),
                _: 1
            }, 8, ["active"])]), t("div", kk, [N(Da, {
                mayrecord: p.value
            }, null, 8, ["mayrecord"])]), p.value.length ? (n(),
            a("div", hk, [t("div", {
                class: R(["BettingRecord5D__C-foot-previous", {
                    disabled: l.value <= 1
                }]),
                onClick: $
            }, [N(w, {
                name: "arrow-left",
                class: "BettingRecord5D__C-icon",
                size: "20"
            })], 2), t("div", fk, e(l.value) + "/" + e(c.value), 1), t("div", {
                class: R(["BettingRecord5D__C-foot-next", {
                    disabled: l.value >= c.value
                }]),
                onClick: L
            }, [N(w, {
                name: "arrow",
                class: "BettingRecord5D__C-icon",
                size: "20"
            })], 2)])) : y("v-if", !0)])
        }
    }
});
const $k = F(yk, [["__scopeId", "data-v-8ab0e403"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/views/home/AllLotteryGames/BettingRecord5D/index.vue"]])
  , IB = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: $k
}, Symbol.toStringTag, {
    value: "Module"
}))
  , Tk = {
    class: "MyGameRecordList__C"
}
  , Ck = ["onClick"]
  , wk = {
    class: "MyGameRecordList__C-item-m"
}
  , Lk = {
    class: "MyGameRecordList__C-item-m-top"
}
  , Nk = {
    class: "MyGameRecordList__C-item-m-bottom"
}
  , zk = {
    key: 0,
    class: "MyGameRecordList__C-detail"
}
  , Ik = {
    class: "MyGameRecordList__C-detail-text"
}
  , xk = {
    key: 0,
    class: "MyGameRecordList__C-detail-line"
}
  , Sk = ["onClick"]
  , Gk = {
    class: "MyGameRecordList__C-detail-line"
}
  , Rk = {
    class: "MyGameRecordList__C-detail-line"
}
  , Bk = {
    class: "MyGameRecordList__C-detail-line"
}
  , Mk = {
    class: "MyGameRecordList__C-detail-line"
}
  , Ak = {
    class: "red"
}
  , Pk = {
    class: "MyGameRecordList__C-detail-line"
}
  , Dk = {
    class: "MyGameRecordList__C-detail-line"
}
  , Ok = {
    key: 0,
    class: "numList"
}
  , qk = {
    key: 1
}
  , jk = {
    class: "MyGameRecordList__C-detail-line noLine"
}
  , Hk = {
    key: 0,
    class: "line1"
}
  , Wk = {
    key: 1,
    class: "line1"
}
  , Ek = {
    class: ""
}
  , Fk = {
    class: ""
}
  , Vk = {
    key: 2,
    class: "line1"
}
  , Uk = {
    class: ""
}
  , Kk = {
    key: 1,
    class: "btn actionBtn"
}
  , Xk = {
    key: 3,
    class: "line1"
}
  , Qk = {
    class: ""
}
  , Zk = {
    key: 1,
    class: "actionBtn"
}
  , Yk = {
    class: ""
}
  , Jk = {
    class: "MyGameRecordList__C-detail-line"
}
  , th = {
    key: 1
}
  , eh = {
    class: "MyGameRecordList__C-detail-line"
}
  , ih = {
    key: 1
}
  , nh = {
    class: "MyGameRecordList__C-detail-line"
}
  , ah = V({
    __name: "MayrecordList",
    props: {
        mayrecord: {
            type: Array,
            required: !0
        }
    },
    setup(s) {
        const {t: i} = vt()
          , o = v(-1)
          , r = c => {
            switch (c) {
            case "H":
                return i("k3Big");
            case "L":
                return i("k3Small");
            case "O":
                return i("k3Odd");
            case "E":
                return i("k3Even");
            default:
                return c
            }
        }
          , p = c => {
            o.value == c ? o.value = -1 : o.value = c
        }
          , b = c => {
            var g, d, m;
            if (c.gameType == "3") {
                if (c.selectType == "|AAA|")
                    return "3=";
                if (c.oneList.length)
                    return c.oneList[0]
            }
            if (c.gameType == "4")
                return c.selectType == "|ABC|" ? "3≠" : c.threeList.length ? `${c.threeList.join("")}` : `${c.oneList.join("")}`;
            if ((g = c.towList) != null && g.length)
                return c.towList[0];
            if ((d = c.towListArr) != null && d.length)
                return c.towListArr[0];
            if ((m = c.oneList) != null && m.length)
                switch (c.oneList[0]) {
                case "H":
                    return "Big";
                case "L":
                    return "Small";
                case "O":
                    return "Odd";
                case "E":
                    return "Even";
                default:
                    return c.oneList[0]
                }
        }
          , l = c => {
            var g, d;
            if ((g = c.towList) != null && g.length)
                return "num";
            if ((d = c.oneList) != null && d.length)
                return c.oneList[0].length > 2 ? "num" : c.oneList[0]
        }
        ;
        return (c, g) => {
            const d = W("svg-icon");
            return n(),
            a("div", Tk, [(n(!0),
            a(S, null, B(c.mayrecord, (m, _) => (n(),
            a(S, {
                key: _
            }, [t("div", {
                class: "MyGameRecordList__C-item",
                onClick: Yt(k => p(_), ["stop", "prevent"])
            }, [t("div", {
                class: R(["MyGameRecordList__C-item-l", ["MyGameRecordList__C-item-l-" + l(m)]])
            }, e(b(m)), 3), t("div", wk, [t("div", Lk, e(m.issueNumber), 1), t("div", Nk, e(m.addTime), 1)]), m.profitAmount ? (n(),
            a("div", {
                key: 0,
                class: R(["MyGameRecordList__C-item-r", {
                    success: m.state
                }])
            }, [m.profitAmount ? (n(),
            a("div", {
                key: 0,
                class: R({
                    success: m.state
                })
            }, e(m.state ? c.$t("success") : c.$t("fail")), 3)) : y("v-if", !0), t("span", null, e(`${m.state ? "+" : "-"}${u(Lt)(m.profitAmount)}`), 1)], 2)) : y("v-if", !0)], 8, Ck), _ == o.value ? (n(),
            a("div", zk, [t("div", Ik, e(c.$t("detailMay")), 1), m.orderNumber ? (n(),
            a("div", xk, [q(e(c.$t("orderNoMay")) + " ", 1), t("div", {
                onClick: k => u(Ve)(m.orderNumber)
            }, [q(e(m.orderNumber) + " ", 1), N(d, {
                name: "copy"
            })], 8, Sk)])) : y("v-if", !0), t("div", Gk, [q(e(c.$t("issueMay")) + " ", 1), t("div", null, e(m.issueNumber), 1)]), t("div", Rk, [q(e(c.$t("amountMay")) + " ", 1), t("div", null, e(u(Lt)(m.amount)), 1)]), t("div", Bk, [q(e(c.$t("numMay")) + " ", 1), t("div", null, e(m.betCount), 1)]), t("div", Mk, [q(e(c.$t("afterTaxAmount")) + " ", 1), t("div", Ak, e(u(Lt)(m.realAmount)), 1)]), t("div", Pk, [q(e(c.$t("tax")) + " ", 1), t("div", null, e(u(Lt)(m.fee)), 1)]), t("div", Dk, [q(e(c.$t("resultMay")) + " ", 1), m.premium ? (n(),
            a("div", Ok, [(n(!0),
            a(S, null, B(m.premium, (k, $) => (n(),
            a("div", {
                key: $,
                class: R(["n" + k])
            }, null, 2))), 128))])) : (n(),
            a("div", qk, "--"))]), t("div", jk, [q(e(c.$t("selectMay")) + " ", 1), m.gameType == 1 ? (n(),
            a("div", Hk, [m.oneList.length > 0 ? (n(),
            a(S, {
                key: 0
            }, [t("span", null, e(c.$t("k3RecordDesc1")), 1), (n(!0),
            a(S, null, B(m.oneList, (k, $) => (n(),
            a("span", {
                key: $ + "1",
                class: "btn"
            }, e(r(k)), 1))), 128))], 64)) : y("v-if", !0)])) : y("v-if", !0), y(" 2个相同的数字 "), m.gameType == 2 ? (n(),
            a("div", Wk, [m.oneList.length > 0 ? (n(),
            a(S, {
                key: 0
            }, [t("span", Ek, e(c.$t("k3RecordDesc2")), 1), (n(!0),
            a(S, null, B(m.oneList, (k, $) => (n(),
            a("span", {
                class: "btn actionViolet",
                key: $ + "1"
            }, e(k), 1))), 128))], 64)) : y("v-if", !0), m.towList.length > 0 ? (n(),
            a(S, {
                key: 1
            }, [t("span", Fk, e(c.$t("k3RecordDesc3")), 1), (n(!0),
            a(S, null, B(m.towList, (k, $) => (n(),
            a("span", {
                class: "btn actionRedGreen",
                key: $ + "1"
            }, e(k), 1))), 128))], 64)) : y("v-if", !0)])) : y("v-if", !0), m.gameType == 3 ? (n(),
            a("div", Vk, [m.oneList.length > 0 ? (n(),
            a(S, {
                key: 0
            }, [t("span", Uk, e(c.$t("k3RecordDesc4")), 1), (n(!0),
            a(S, null, B(m.oneList, (k, $) => (n(),
            a("span", {
                class: "btn actionViolet",
                key: $ + "1"
            }, e(k), 1))), 128))], 64)) : y("v-if", !0), m.towList ? (n(),
            a("div", Kk, e(c.$t("k3RecordDesc5")), 1)) : y("v-if", !0)])) : y("v-if", !0), y(" 不同的号码 "), m.gameType == 4 ? (n(),
            a("div", Xk, [m.oneList.length > 0 ? (n(),
            a(S, {
                key: 0
            }, [t("span", Qk, e(c.$t("k3RecordDesc6")), 1), (n(!0),
            a(S, null, B(m.oneList, (k, $) => (n(),
            a("span", {
                class: "actionViolet",
                key: $ + "1"
            }, e(k), 1))), 128))], 64)) : y("v-if", !0), m.towList ? (n(),
            a("div", Zk, e(c.$t("k3RecordDesc7")), 1)) : y("v-if", !0), m.threeList.length > 0 ? (n(),
            a(S, {
                key: 2
            }, [t("span", Yk, e(c.$t("k3RecordDesc8")), 1), (n(!0),
            a(S, null, B(m.threeList, (k, $) => (n(),
            a("span", {
                class: "actionViolet",
                key: $ + "1"
            }, e(k), 1))), 128))], 64)) : y("v-if", !0)])) : y("v-if", !0)]), t("div", Jk, [q(e(c.$t("statusMay")) + " ", 1), m.state != 2 ? (n(),
            a("div", {
                key: 0,
                class: R([m.state ? "green" : "red"])
            }, e(m.state ? c.$t("success") : c.$t("fail")), 3)) : (n(),
            a("div", th, e(c.$t("k3RecordDesc9")), 1))]), t("div", eh, [q(e(c.$t("winOrLose")) + " ", 1), m.state != 2 ? (n(),
            a("div", {
                key: 0,
                class: R([m.state ? "green" : "red"])
            }, e(`${m.state ? "+" : "-"} ${u(Lt)(m.profitAmount)}`), 3)) : (n(),
            a("div", ih, "--"))]), t("div", nh, [q(e(c.$t("createTime")) + " ", 1), t("div", null, e(m.addTime), 1)])])) : y("v-if", !0)], 64))), 128))])
        }
    }
});
const qa = F(ah, [["__scopeId", "data-v-a5ef3154"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/Home/AllLotteryGames/K3/MayrecordList.vue"]])
  , oh = {
    class: "BettingRecordK3__C"
}
  , sh = {
    class: "BettingRecordK3__C-head"
}
  , lh = {
    class: "BettingRecordK3__C-nav"
}
  , ch = ["innerHTML"]
  , rh = {
    class: "BettingRecordK3__C-list"
}
  , uh = {
    key: 0,
    class: "BettingRecordK3__C-foot"
}
  , dh = {
    class: "BettingRecordK3__C-foot-page"
}
  , ph = V({
    __name: "index",
    setup(s) {
        const i = ut()
          , o = ye()
          , r = v(fd)
          , p = v([])
          , b = v(0)
          , l = v(1)
          , c = v(4)
          , g = T => {
            d.value = T.name,
            l.value = 1,
            m()
        }
          , d = v(0)
          , m = async () => {
            const T = await st(va({
                pageSize: 20,
                pageNo: l.value,
                typeId: d.value
            }))
              , C = (T == null ? void 0 : T.data.list) || [];
            for (let h = 0; C.length > h; h++) {
                let I = C[h].gameType.split(",")
                  , w = C[h].selectType.split(",");
                for (let x = 0; I.length > x; x++)
                    if (I[x] == "1" || I[x] == "2" || I[x] == "3")
                        C[h].gameType = "1",
                        C[h].oneList = w;
                    else if (I[x] == "5" || I[x] == "6") {
                        let z = []
                          , G = []
                          , M = [];
                        for (let A = 0; w.length > A; A++) {
                            if (w[A] == "|11|" || w[A] == "|22|" || w[A] == "|33|" || w[A] == "|44|" || w[A] == "|55|" || w[A] == "|66|") {
                                let P = w[A].split("|");
                                P.pop(),
                                P.shift(),
                                z.push(P.join())
                            }
                            if (w[A] == ":11:" || w[A] == ":22:" || w[A] == ":33:" || w[A] == ":44:" || w[A] == ":55:" || w[A] == ":66:") {
                                let P = w[A].split(":");
                                P.pop(),
                                P.shift(),
                                G.push(P.join())
                            }
                            if (w[A] == ":1:" || w[A] == ":2:" || w[A] == ":3:" || w[A] == ":4:" || w[A] == ":5:" || w[A] == ":6:") {
                                let P = w[A].split(":");
                                P.pop(),
                                P.shift(),
                                M.push(P.join())
                            }
                        }
                        C[h].gameType = "2",
                        C[h].oneList = z,
                        C[h].towList = !!_(G, M),
                        C[h].towListArr = _(G, M)
                    } else if (I[x] == "7" || I[x] == "8") {
                        let z = []
                          , G = !1;
                        for (let M = 0; w.length > M; M++) {
                            if (w[M] == "|111|" || w[M] == "|222|" || w[M] == "|333|" || w[M] == "|444|" || w[M] == "|555|" || w[M] == "|666|") {
                                let A = w[M].split("|");
                                A.pop(),
                                A.shift(),
                                z.push(A.join())
                            }
                            w[M] == "|AAA|" && (G = !0),
                            C[h].oneList = z,
                            C[h].towList = G,
                            C[h].gameType = "3"
                        }
                    } else if (I[x] == "9" || I[x] == "10" || I[x] == "4") {
                        let z = []
                          , G = !1
                          , M = [];
                        for (let A = 0; w.length > A; A++) {
                            if (w[A] == "|1|" || w[A] == "|2|" || w[A] == "|3|" || w[A] == "|4|" || w[A] == "|5|" || w[A] == "|6|") {
                                let P = w[A].split("|");
                                P.pop(),
                                P.shift(),
                                z.push(P.join())
                            }
                            if (w[A] == "|ABC|" && (G = !0),
                            w[A] == ".1." || w[A] == ".2." || w[A] == ".3." || w[A] == ".4." || w[A] == ".5." || w[A] == ".6.") {
                                let P = w[A].split(".");
                                P.pop(),
                                P.shift(),
                                M.push(P.join())
                            }
                        }
                        C[h].oneList = z,
                        C[h].towList = G,
                        C[h].threeList = M,
                        C[h].gameType = "4"
                    }
            }
            p.value = C || [],
            c.value = (T == null ? void 0 : T.data.totalPage) || 0
        }
          , _ = (T, C) => {
            let h = [];
            for (var I = 0; T.length > I; I++) {
                let x = T[I]
                  , z = [];
                for (var w = 0; C.length > w; w++)
                    z.push(C[w]);
                if (z.length > 0) {
                    let G = z.sort().join(",");
                    h.push(x + "|" + G)
                }
            }
            return h.sort()
        }
          , k = async () => {
            await o.getK3Data(),
            r.value = o.getK3,
            d.value = r.value[0].typeID,
            await m()
        }
        ;
        function $() {
            i.go(-1)
        }
        const L = () => {
            l.value--,
            m()
        }
          , f = () => {
            l.value++,
            m()
        }
        ;
        return Ct( () => {
            k()
        }
        ),
        (T, C) => {
            const h = W("NavBar")
              , I = W("van-tab")
              , w = W("van-tabs")
              , x = W("van-icon");
            return n(),
            a("div", oh, [t("div", sh, [N(h, {
                "left-arrow": "",
                onClickLeft: $,
                class: "main",
                title: "K3 Lotre"
            })]), t("div", lh, [N(w, {
                active: b.value,
                "onUpdate:active": C[0] || (C[0] = z => b.value = z),
                onClickTab: g
            }, {
                default: D( () => [(n(!0),
                a(S, null, B(r.value, (z, G) => (n(),
                J(I, {
                    key: G,
                    name: z.typeID
                }, {
                    title: D( () => [t("div", {
                        innerHTML: z.typeName.replace(/<br ?\/?>/, "")
                    }, null, 8, ch)]),
                    _: 2
                }, 1032, ["name"]))), 128))]),
                _: 1
            }, 8, ["active"])]), t("div", rh, [N(qa, {
                mayrecord: p.value
            }, null, 8, ["mayrecord"])]), p.value.length ? (n(),
            a("div", uh, [t("div", {
                class: R(["BettingRecordK3__C-foot-previous", {
                    disabled: l.value <= 1
                }]),
                onClick: L
            }, [N(x, {
                name: "arrow-left",
                class: "BettingRecordK3__C-icon",
                size: "20"
            })], 2), t("div", dh, e(l.value) + "/" + e(c.value), 1), t("div", {
                class: R(["BettingRecordK3__C-foot-next", {
                    disabled: l.value >= c.value
                }]),
                onClick: f
            }, [N(x, {
                name: "arrow",
                class: "BettingRecordK3__C-icon",
                size: "20"
            })], 2)])) : y("v-if", !0)])
        }
    }
});
const gh = F(ph, [["__scopeId", "data-v-c228f246"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/views/home/AllLotteryGames/BettingRecordK3/index.vue"]])
  , xB = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: gh
}, Symbol.toStringTag, {
    value: "Module"
}))
  , mh = {
    class: "MyGameRecordList__C"
}
  , bh = ["onClick"]
  , _h = {
    class: "MyGameRecordList__C-item-m"
}
  , vh = {
    class: "MyGameRecordList__C-item-m-top"
}
  , kh = {
    class: "MyGameRecordList__C-item-m-bottom"
}
  , hh = {
    key: 0,
    class: "MyGameRecordList__C-detail"
}
  , fh = {
    class: "MyGameRecordList__C-detail-text"
}
  , yh = {
    key: 0,
    class: "MyGameRecordList__C-detail-line"
}
  , $h = ["onClick"]
  , Th = {
    class: "MyGameRecordList__C-detail-line"
}
  , Ch = {
    class: "MyGameRecordList__C-detail-line"
}
  , wh = {
    class: "MyGameRecordList__C-detail-line"
}
  , Lh = {
    class: "MyGameRecordList__C-detail-line"
}
  , Nh = {
    class: "red"
}
  , zh = {
    class: "MyGameRecordList__C-detail-line"
}
  , Ih = {
    class: "MyGameRecordList__C-detail-line"
}
  , xh = {
    key: 0
}
  , Sh = {
    class: "MyGameRecordList__C-inlineB"
}
  , Gh = {
    key: 0,
    class: "MyGameRecordList__C-inlineB purpleColor"
}
  , Rh = {
    key: 1
}
  , Bh = {
    class: "MyGameRecordList__C-detail-line"
}
  , Mh = {
    class: "MyGameRecordList__C-detail-line"
}
  , Ah = {
    key: 1
}
  , Ph = {
    class: "MyGameRecordList__C-detail-line"
}
  , Dh = {
    key: 1
}
  , Oh = {
    class: "MyGameRecordList__C-detail-line"
}
  , qh = V({
    __name: "MayrecordList",
    props: {
        mayrecord: {
            type: Array,
            required: !0
        }
    },
    setup(s) {
        const {t: i} = vt()
          , o = v(-1)
          , r = g => {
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
          , c = g => {
            o.value == g ? o.value = -1 : o.value = g
        }
        ;
        return (g, d) => {
            const m = W("svg-icon");
            return n(),
            a("div", mh, [(n(!0),
            a(S, null, B(g.mayrecord, (_, k) => (n(),
            a(S, {
                key: k
            }, [t("div", {
                class: "MyGameRecordList__C-item",
                onClick: Yt($ => c(k), ["stop", "prevent"])
            }, [t("div", {
                class: R(["MyGameRecordList__C-item-l", ["MyGameRecordList__C-item-l-" + _.selectType]])
            }, e(r(_.selectType)), 3), t("div", _h, [t("div", vh, e(_.issueNumber), 1), t("div", kh, e(_.addTime), 1)]), _.profitAmount ? (n(),
            a("div", {
                key: 0,
                class: R(["MyGameRecordList__C-item-r", {
                    success: _.state
                }])
            }, [_.profitAmount ? (n(),
            a("div", {
                key: 0,
                class: R({
                    success: _.state
                })
            }, e(_.state ? g.$t("success") : g.$t("fail")), 3)) : y("v-if", !0), t("span", null, e(`${_.state ? "+" : "-"}${u(Lt)(_.profitAmount)}`), 1)], 2)) : y("v-if", !0)], 8, bh), k == o.value ? (n(),
            a("div", hh, [t("div", fh, e(g.$t("detailMay")), 1), _.orderNumber ? (n(),
            a("div", yh, [t("span", null, e(g.$t("orderNoMay")), 1), t("div", {
                onClick: $ => u(Ve)(_.orderNumber)
            }, [q(e(_.orderNumber) + " ", 1), N(m, {
                name: "copy"
            })], 8, $h)])) : y("v-if", !0), t("div", Th, [t("span", null, e(g.$t("issueMay")), 1), t("div", null, e(_.issueNumber), 1)]), t("div", Ch, [t("span", null, e(g.$t("amountMay")), 1), t("div", null, e(u(Lt)(_.amount)), 1)]), t("div", wh, [t("span", null, e(g.$t("numMay")), 1), t("div", null, e(_.betCount), 1)]), t("div", Lh, [t("span", null, e(g.$t("afterTaxAmount")), 1), t("div", Nh, e(u(Lt)(_.realAmount)), 1)]), t("div", zh, [t("span", null, e(g.$t("tax")), 1), t("div", null, e(u(Lt)(_.fee)), 1)]), t("div", Ih, [t("span", null, e(g.$t("resultMay")), 1), _.number ? (n(),
            a("div", xh, [t("div", Sh, e(_.number), 1), t("div", {
                class: R(["MyGameRecordList__C-inlineB", [b(Number(_.number))]])
            }, e(p(Number(_.number))), 3), _.number == 0 || _.number == 5 ? (n(),
            a("div", Gh, e(g.$t("purpleColor")), 1)) : y("v-if", !0), t("div", {
                class: R(["MyGameRecordList__C-inlineB", [Number(_.number) > 4 ? "big" : "small"]])
            }, e(Number(_.number) > 4 ? g.$t("big") : g.$t("small")), 3)])) : (n(),
            a("div", Rh, "--"))]), t("div", Bh, [t("span", null, e(g.$t("selectMay")), 1), t("div", null, e(l(_.selectType)), 1)]), t("div", Mh, [t("span", null, e(g.$t("statusMay")), 1), _.state != 2 ? (n(),
            a("div", {
                key: 0,
                class: R([_.state ? "green" : "red"])
            }, e(_.state ? g.$t("success") : g.$t("fail")), 3)) : (n(),
            a("div", Ah, e(g.$t("k3RecordDesc9")), 1))]), t("div", Ph, [t("span", null, e(g.$t("winOrLose")), 1), _.state != 2 ? (n(),
            a("div", {
                key: 0,
                class: R([_.state ? "green" : "red"])
            }, e(`${_.state ? "+" : "-"} ${u(Lt)(_.profitAmount)}`), 3)) : (n(),
            a("div", Dh, "--"))]), t("div", Oh, [t("span", null, e(g.$t("createTime")), 1), t("div", null, e(_.addTime), 1)])])) : y("v-if", !0)], 64))), 128))])
        }
    }
});
const fn = F(qh, [["__scopeId", "data-v-2faec5cb"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/Home/AllLotteryGames/WinGo/MayrecordList.vue"]])
  , jh = {
    class: "BettingRecordWin__C"
}
  , Hh = {
    class: "BettingRecordWin__C-head"
}
  , Wh = {
    class: "BettingRecordWin__C-nav"
}
  , Eh = ["innerHTML"]
  , Fh = {
    class: "BettingRecordWin__C-list"
}
  , Vh = {
    key: 0,
    class: "BettingRecordWin__C-foot"
}
  , Uh = {
    class: "BettingRecordWin__C-foot-page"
}
  , Kh = V({
    __name: "index",
    setup(s) {
        const i = ut()
          , o = ye();
        let r = v([]);
        const p = v([])
          , b = v(0)
          , l = v(1)
          , c = v(4)
          , g = f => {
            d.value = f.name,
            l.value = 1,
            m()
        }
          , d = v(0)
          , m = async () => {
            const [f,T] = await ne(bn({
                pageSize: 20,
                pageNo: l.value,
                typeId: d.value
            }));
            p.value = T.list || [],
            c.value = T.totalPage
        }
          , _ = async () => {
            await o.getWinGoData(),
            r.value = o.getWingo,
            d.value = r.value[0].typeID,
            m()
        }
        ;
        function k() {
            i.go(-1)
        }
        const $ = () => {
            l.value--,
            m()
        }
          , L = () => {
            l.value++,
            m()
        }
        ;
        return Ct( () => {
            _()
        }
        ),
        (f, T) => {
            const C = W("NavBar")
              , h = W("van-tab")
              , I = W("van-tabs")
              , w = W("van-icon");
            return n(),
            a("div", jh, [t("div", Hh, [N(C, {
                "left-arrow": "",
                onClickLeft: k,
                class: "main",
                title: "Win Go"
            })]), t("div", Wh, [N(I, {
                active: b.value,
                "onUpdate:active": T[0] || (T[0] = x => b.value = x),
                onClickTab: g
            }, {
                default: D( () => [(n(!0),
                a(S, null, B(u(r), (x, z) => (n(),
                J(h, {
                    key: z,
                    name: x.typeID
                }, {
                    title: D( () => [t("div", {
                        innerHTML: x.typeName.replace(/<br ?\/?>/, "")
                    }, null, 8, Eh)]),
                    _: 2
                }, 1032, ["name"]))), 128))]),
                _: 1
            }, 8, ["active"])]), t("div", Fh, [N(fn, {
                mayrecord: p.value
            }, null, 8, ["mayrecord"])]), p.value.length ? (n(),
            a("div", Vh, [t("div", {
                class: R(["BettingRecordWin__C-foot-previous", {
                    disabled: l.value <= 1
                }]),
                onClick: $
            }, [N(w, {
                name: "arrow-left",
                class: "BettingRecordWin__C-icon",
                size: "20"
            })], 2), t("div", Uh, e(l.value) + "/" + e(c.value), 1), t("div", {
                class: R(["BettingRecordWin__C-foot-next", {
                    disabled: l.value >= c.value
                }]),
                onClick: L
            }, [N(w, {
                name: "arrow",
                class: "BettingRecordWin__C-icon",
                size: "20"
            })], 2)])) : y("v-if", !0)])
        }
    }
});
const Xh = F(Kh, [["__scopeId", "data-v-6d173501"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/views/home/AllLotteryGames/BettingRecordWin/index.vue"]])
  , SB = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: Xh
}, Symbol.toStringTag, {
    value: "Module"
}))
  , Qh = {
    class: "BettingRecordWinTrx__C"
}
  , Zh = {
    class: "BettingRecordWinTrx__C-head"
}
  , Yh = {
    class: "BettingRecordWinTrx__C-nav"
}
  , Jh = ["innerHTML"]
  , tf = {
    class: "BettingRecordWinTrx__C-list"
}
  , ef = {
    key: 0,
    class: "BettingRecordWinTrx__C-foot"
}
  , nf = {
    class: "BettingRecordWinTrx__C-foot-page"
}
  , af = V({
    __name: "index",
    setup(s) {
        const i = ut()
          , o = ye()
          , r = v(kd)
          , p = v([])
          , b = v(0)
          , l = v(1)
          , c = v(0)
          , g = v(4)
          , d = f => {
            c.value = f.name,
            l.value = 1,
            m()
        }
          , m = async () => {
            const [f,T] = await ne(_n({
                pageSize: 20,
                pageNo: l.value,
                typeId: c.value
            }));
            p.value = T.list || [],
            g.value = T.totalPage
        }
          , _ = async () => {
            await o.getTrxData(),
            r.value = o.getTrx,
            c.value = r.value[0].typeID,
            m()
        }
        ;
        function k() {
            i.go(-1)
        }
        const $ = () => {
            l.value--,
            m()
        }
          , L = () => {
            l.value++,
            m()
        }
        ;
        return Ct( () => {
            _()
        }
        ),
        (f, T) => {
            const C = W("NavBar")
              , h = W("van-tab")
              , I = W("van-tabs")
              , w = W("van-icon");
            return n(),
            a("div", Qh, [t("div", Zh, [N(C, {
                "left-arrow": "",
                onClickLeft: k,
                class: "main",
                title: "Trx Win Go"
            })]), t("div", Yh, [N(I, {
                active: b.value,
                "onUpdate:active": T[0] || (T[0] = x => b.value = x),
                onClickTab: d
            }, {
                default: D( () => [(n(!0),
                a(S, null, B(r.value, (x, z) => (n(),
                J(h, {
                    key: z,
                    name: x.typeID
                }, {
                    title: D( () => [t("div", {
                        innerHTML: x.typeName.replace(/<br ?\/?>/, "")
                    }, null, 8, Jh)]),
                    _: 2
                }, 1032, ["name"]))), 128))]),
                _: 1
            }, 8, ["active"])]), t("div", tf, [N(fn, {
                mayrecord: p.value
            }, null, 8, ["mayrecord"])]), p.value.length ? (n(),
            a("div", ef, [t("div", {
                class: R(["BettingRecordWinTrx__C-foot-previous", {
                    disabled: l.value <= 1
                }]),
                onClick: $
            }, [N(w, {
                name: "arrow-left",
                class: "BettingRecordWinTrx__C-icon",
                size: "20"
            })], 2), t("div", nf, e(l.value) + "/" + e(g.value), 1), t("div", {
                class: R(["BettingRecordWinTrx__C-foot-next", {
                    disabled: l.value >= g.value
                }]),
                onClick: L
            }, [N(w, {
                name: "arrow",
                class: "BettingRecordWinTrx__C-icon",
                size: "20"
            })], 2)])) : y("v-if", !0)])
        }
    }
});
const of = F(af, [["__scopeId", "data-v-7bbbf1c1"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/views/home/AllLotteryGames/BettingRecordWinTrx/index.vue"]])
  , GB = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: of
}, Symbol.toStringTag, {
    value: "Module"
}))
  , rt = v({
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
  , on = v(!1)
  , si = v(!1)
  , ia = v(!0)
  , na = v(!1)
  , sf = v(!1)
  , sn = v("00:00")
  , lf = v(!1)
  , ln = v(!0)
  , {t: cn} = Ri.global
  , li = v([])
  , Ke = v([{
    value: cn("small"),
    type: 1,
    range: "3-9",
    beishu: "2.0",
    bet_amount: 0,
    key: "Small",
    groupId: 1,
    playId: 0,
    hot: !1
}, {
    value: cn("binguoHe"),
    type: 2,
    range: "10-11",
    beishu: "3.0",
    bet_amount: 0,
    key: "Drawn",
    groupId: 1,
    playId: 0,
    hot: !1
}, {
    value: cn("k3Big"),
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
  , Se = v({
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
  , Ae = v([{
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
  , ji = () => {
    const {t: s} = vt()
      , i = v()
      , o = Q( () => [Jt("home/AllLotteryGames/binguo", "dice_" + rt.value.award_result.toString()[0]), Jt("home/AllLotteryGames/binguo", "dice_" + rt.value.award_result.toString()[1]), Jt("home/AllLotteryGames/binguo", "dice_" + rt.value.award_result.toString()[2])])
      , r = Q( () => rt.value.currentBetType === 1 ? "small" : rt.value.currentBetType === 2 ? "and" : "big")
      , p = async () => {
        const z = await st($d());
        z != null && z.data && (rt.value.money_list = z.data.betAmount,
        rt.value.beishuList = z.data.betMultiplier,
        rt.value.bet_money = z.data.betAmount[0])
    }
      , b = async () => {
        const z = await st(Td());
        if (z != null && z.data) {
            li.value = z == null ? void 0 : z.data;
            let G = z == null ? void 0 : z.data;
            G.filter(P => P.groupId === 1).forEach(P => {
                Number(P.betType) ? ci.value.forEach(H => {
                    P.betType === H.value + "" && (H.beishu = P.odds,
                    H.playId = P.playId)
                }
                ) : Ke.value.forEach(H => {
                    H.key === P.betType && (H.beishu = P.odds,
                    H.playId = P.playId)
                }
                )
            }
            ),
            G.filter(P => P.groupId !== 1).forEach(P => {
                P.groupId === 4 && (P.betType === "1" ? Se.value.third.amount1 = P.odds : Se.value.third.amount2 = P.odds),
                P.groupId === 3 && (Se.value.two = P.odds),
                P.groupId === 2 && (P.betType === "1" ? Se.value.one.amount1 = P.odds : P.betType === "2" ? Se.value.one.amount2 = P.odds : Se.value.one.amount3 = P.odds)
            }
            )
        }
    }
      , l = async () => {
        const z = await st(Ld({
            issueNumber: rt.value.currentNumber
        }));
        z != null && z.data && (z.data.forEach(G => {
            switch (Ke.value.forEach(M => {
                G.playId === M.playId && (M.bet_amount = G.amount)
            }
            ),
            ci.value.forEach(M => {
                G.playId === M.playId && (M.bet_amount = G.amount)
            }
            ),
            G.playId) {
            case 28:
                Ae.value[Number(G.selectType[0]) - 1].amount1 = G.amount;
                break;
            case 29:
                Ae.value[6].amount1 = G.amount;
                break;
            case 27:
                Ae.value[Number(G.selectType[0]) - 1].amount2 = G.amount;
                break;
            case 24:
                Ae.value[Number(G.selectType[0]) - 1].amount3 = G.amount;
                break
            }
        }
        ),
        await c(0),
        ie( () => {
            z.data.sort( (A, P) => P.amount - A.amount).slice(0, 3).forEach(A => {
                let P = Ke.value.findIndex(X => A.playId === X.playId);
                P > -1 && (Ke.value[P].hot = !0);
                let H = ci.value.findIndex(X => A.playId === X.playId);
                switch (H > -1 && (ci.value[H].hot = !0),
                A.playId) {
                case 28:
                    Ae.value[Number(A.selectType[0]) - 1].hot1 = !0;
                    break;
                case 29:
                    Ae.value[6].hot1 = !0;
                    break;
                case 27:
                    Ae.value[Number(A.selectType[0]) - 1].hot2 = !0;
                    break;
                case 24:
                    Ae.value[Number(A.selectType[0]) - 1].hot3 = !0;
                    break
                }
            }
            )
        }
        ))
    }
      , c = async z => {
        Ae.value.forEach(G => {
            G.hot1 = !1,
            G.hot2 = !1,
            G.hot3 = !1,
            z === 1 && (G.amount1 = 0,
            G.amount2 = 0,
            G.amount3 = 0)
        }
        ),
        Ke.value.forEach(G => {
            z === 1 && (G.bet_amount = 0),
            G.hot = !1
        }
        ),
        ci.value.forEach(G => {
            z === 1 && (G.bet_amount = 0),
            G.hot = !1
        }
        )
    }
      , g = async () => {
        const z = await st(Cd());
        z && (z.data ? z.data.startTime && z.data.endTime && (rt.value.currentNumber = z == null ? void 0 : z.data.issueNumber,
        T(z.data.serviceTime, z.data.endTime, async () => {
            sn.value = "10:00",
            await g(),
            clearInterval(i.value),
            setTimeout( () => {
                d()
            }
            , 60 * 1e3),
            c(1)
        }
        )) : ln.value = !1,
        await l())
    }
      , d = async () => {
        let z = 1;
        i.value = setInterval(async () => {
            z === 10 ? clearInterval(i.value) : (await m(),
            await _(),
            z++)
        }
        , 1e4)
    }
      , m = async () => {
        const z = await st(wd());
        z && (rt.value.award_result = z == null ? void 0 : z.data.result,
        rt.value.drawIssnum = z == null ? void 0 : z.data.issueNo)
    }
      , _ = async () => {
        const z = await st(Ma());
        z && (rt.value.trend_result = z == null ? void 0 : z.data.map(G => G.resultSum + "").slice(0, 13).reverse(),
        rt.value.trend_result2 = z == null ? void 0 : z.data.map(G => G.result + "").slice(0, 4).reverse())
    }
      , k = z => {
        si.value = !0,
        rt.value.bet_number = z.value + "",
        rt.value.currentBetType = z.type,
        rt.value.currentPlayId = z.playId,
        rt.value.currentOdds = z.beishu + ""
    }
      , $ = (z, G) => {
        var M, A, P, H;
        G === 1 ? (rt.value.bet_number = z,
        rt.value.currentBetType = G,
        rt.value.currentPlayId = (M = li.value.find(X => X.betType === "1" && X.groupId === 2)) == null ? void 0 : M.playId,
        rt.value.currentOdds = Se.value.one.amount1 + "") : G === 2 ? (rt.value.bet_number = z + "," + z,
        z.includes("6") ? rt.value.currentBetType = 3 : z.includes("5") ? rt.value.currentBetType = 2 : rt.value.currentBetType = 1,
        rt.value.currentOdds = Se.value.two + "",
        rt.value.currentPlayId = (A = li.value.find(X => X.betType === "2" && X.groupId === 3)) == null ? void 0 : A.playId) : G === 3 && (rt.value.bet_number = z + "," + z + "," + z,
        /[123]/.test(z) ? rt.value.currentBetType = 1 : rt.value.currentBetType = 3,
        z.includes("*") ? (rt.value.currentOdds = Se.value.third.amount2 + "",
        rt.value.currentPlayId = (P = li.value.find(X => X.betType === "2" && X.groupId === 4)) == null ? void 0 : P.playId) : (rt.value.currentOdds = Se.value.third.amount1 + "",
        rt.value.currentPlayId = (H = li.value.find(X => X.betType === "1" && X.groupId === 4)) == null ? void 0 : H.playId)),
        si.value = !0
    }
      , L = async () => {
        var P;
        if (!ln.value) {
            si.value = !1,
            na.value = !0;
            return
        }
        if (!ia.value)
            return;
        let z = li.value.find(H => H.playId === rt.value.currentPlayId)
          , G = "";
        (z == null ? void 0 : z.groupId) === 2 || (z == null ? void 0 : z.groupId) === 3 ? G = rt.value.bet_number.split(",")[0] : (z == null ? void 0 : z.groupId) === 4 ? G = rt.value.bet_number.includes("*") ? "***" : rt.value.bet_number.split(",").join("") : G = Number(rt.value.bet_number) ? rt.value.bet_number : (P = Ke.value.find(H => H.value === rt.value.bet_number)) == null ? void 0 : P.key;
        let M = {
            issueNumber: rt.value.currentNumber,
            amount: rt.value.bet_money * rt.value.beishu,
            figure: Number(rt.value.beishu),
            gameType: (z == null ? void 0 : z.groupId) + "",
            selectType: G,
            playId: rt.value.currentPlayId
        };
        (await st(Nd(M))).data && (gn(s("code402")),
        si.value = !1,
        l())
    }
      , f = (z, G) => {
        let M = new Date(z.replace(/-/g, "/"));
        return new Date(G.replace(/-/g, "/")).getTime() - M.getTime()
    }
      , T = (z, G, M) => {
        clearInterval(oi.value),
        oi.value = void 0;
        let A = f(z, G);
        if (A <= 1e3)
            throw new Error("时间不正确");
        oi.value = setInterval( () => {
            if (A -= 1e3,
            A <= 1e3) {
                clearInterval(oi.value),
                M();
                return
            }
            sn.value = Ts(A, "mm:ss")
        }
        , 1e3)
    }
      , C = () => on.value = !on.value
      , h = z => {
        z === "add" ? rt.value.beishu = Number(rt.value.beishu) + 1 : rt.value.beishu = Number(rt.value.beishu) - 1
    }
      , I = () => {
        si.value = !1,
        rt.value.currentBeishuIndex = 0,
        rt.value.currentMoneyIndex = 0
    }
      , w = () => dn.back()
      , x = z => z >= 1e6 ? (z / 1e6).toFixed(1).replace(/\.0$/, "") + "M" : z >= 1e3 ? (z / 1e3).toFixed(1).replace(/\.0$/, "") + "K" : z + "";
    return Mt( () => rt.value.currentMoneyIndex, z => {
        rt.value.bet_money = Number(rt.value.money_list[z])
    }
    , {
        immediate: !0
    }),
    Mt( () => rt.value.bet_number, () => {
        rt.value.currentMoneyIndex = 0,
        rt.value.currentBeishuIndex = 0
    }
    , {
        immediate: !0
    }),
    Mt( () => rt.value.currentBeishuIndex, z => {
        rt.value.beishu = Number(rt.value.beishuList[z])
    }
    , {
        immediate: !0
    }),
    Ee( () => {
        clearInterval(oi.value)
    }
    ),
    {
        store: rt,
        timer: oi,
        isShowBetMoney: on,
        filterNumberSize: r,
        handleToggleShwoMoney: C,
        handleBet: k,
        goBack: w,
        handleStep: h,
        handleCancel: I,
        isSell: ln,
        handleAlike: $,
        getBinguoConfig: p,
        getBinguoOddsList: b,
        getGameBingo18Issue: g,
        countdownTimeFun: T,
        getBingo18LastGameResult: m,
        getBingo18BetAmount: l,
        handleBetSubmit: L,
        getBingo18Last50Result: _,
        formatNum: x,
        checkRule: ia,
        resultImgList: o,
        betSizeList: Ke,
        betNumberList: ci,
        betSheetVisible: si,
        overVisble: na,
        alikeList: Ae,
        timeText: sn,
        oddObject: Se,
        playerRuleVisble: sf,
        betPopTXT: lf
    }
}
  , ja = s => (It("data-v-5ba4aae3"),
s = s(),
xt(),
s)
  , cf = {
    class: "binguo_info"
}
  , rf = {
    class: "binguo_award"
}
  , uf = {
    key: 0,
    class: "main"
}
  , df = {
    class: "current_award"
}
  , pf = {
    class: "tit"
}
  , gf = {
    class: "current_number"
}
  , mf = {
    class: "award_time"
}
  , bf = {
    class: "award_result"
}
  , _f = {
    class: "tit"
}
  , vf = {
    class: "award_type"
}
  , kf = {
    key: 1,
    class: "over_tip"
}
  , hf = {
    class: "trend"
}
  , ff = {
    key: 0,
    class: "trend_result1"
}
  , yf = {
    class: "text"
}
  , $f = {
    class: "result_list"
}
  , Tf = ja( () => t("span", {
    class: "tag animation_tag"
}, "-", -1))
  , Cf = {
    key: 1,
    class: "trend_result2"
}
  , wf = {
    class: "result_list2"
}
  , Lf = {
    class: "result_list2"
}
  , Nf = {
    class: "animation_tag"
}
  , zf = ja( () => t("div", {
    id: "time"
}, null, -1))
  , If = V({
    __name: "BinguoInfo",
    setup(s) {
        const {store: i, resultImgList: o, isSell: r, timeText: p, getGameBingo18Issue: b, getBingo18LastGameResult: l, getBingo18Last50Result: c} = ji()
          , g = ut();
        function d(_) {
            let k = 0;
            return i.value.binguoType === 1 ? k = Number(_) : (k = 0,
            _.split("").forEach($ => {
                k += Number($)
            }
            )),
            k < 10 ? "small" : k === 11 || k === 10 ? "sum" : "big"
        }
        const m = () => {
            g.push({
                path: "/home/AllLotteryGames/BinguoCount"
            })
        }
        ;
        return b(),
        l(),
        c(),
        (_, k) => {
            const $ = W("van-icon");
            return n(),
            a(S, null, [t("div", cf, [t("div", rf, [u(r) ? (n(),
            a("div", uf, [t("div", df, [t("div", pf, e(_.$t("currentIssNumber")), 1), t("div", gf, e(u(i).currentNumber), 1)]), t("div", mf, e(u(p)), 1), t("div", bf, [t("div", _f, e(u(i).drawIssnum), 1), t("div", vf, [t("div", {
                style: ue({
                    backgroundImage: `url(${u(o)[0]}) `
                })
            }, null, 4), u(i).binguoType !== 2 ? (n(),
            J($, {
                key: 0,
                name: u(Jt)("home/AllLotteryGames/binguo", "add")
            }, null, 8, ["name"])) : y("v-if", !0), t("div", {
                style: ue({
                    backgroundImage: `url(${u(o)[1]}) `
                })
            }, null, 4), u(i).binguoType !== 2 ? (n(),
            J($, {
                key: 1,
                name: u(Jt)("home/AllLotteryGames/binguo", "add")
            }, null, 8, ["name"])) : y("v-if", !0), t("div", {
                style: ue({
                    backgroundImage: `url(${u(o)[2]})`
                })
            }, null, 4)])])])) : (n(),
            a("div", kf, e(_.$t("playerEnd")), 1))]), t("div", hf, [u(i).binguoType === 1 ? (n(),
            a("div", ff, [t("div", yf, e(_.$t("result")), 1), t("div", $f, [(n(!0),
            a(S, null, B(u(i).trend_result, L => (n(),
            a("span", {
                class: R(["tag", `${d(L)}_tag`])
            }, e(L), 3))), 256)), Tf])])) : (n(),
            a("div", Cf, [(n(!0),
            a(S, null, B(u(i).trend_result2, L => (n(),
            a("div", wf, [(n(!0),
            a(S, null, B(L, f => (n(),
            a("span", {
                class: R(`${d(L)}_tag`)
            }, e(f), 3))), 256))]))), 256)), t("div", Lf, [(n(),
            a(S, null, B(3, () => t("span", Nf)), 64))])])), t("div", {
                class: "trend_img",
                onClick: k[0] || (k[0] = L => m())
            })])]), zf], 64)
        }
    }
});
const xf = F(If, [["__scopeId", "data-v-5ba4aae3"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/views/home/AllLotteryGames/Binguo/components/BinguoInfo.vue"]])
  , Sf = s => (It("data-v-88d327d7"),
s = s(),
xt(),
s)
  , Gf = {
    class: "main_desk"
}
  , Rf = {
    key: 0,
    class: "rule_tip"
}
  , Bf = {
    class: "bet_size"
}
  , Mf = ["onClick"]
  , Af = {
    class: "head"
}
  , Pf = {
    class: "range"
}
  , Df = {
    key: 0,
    class: "hot"
}
  , Of = ["onClick"]
  , qf = {
    key: 1,
    class: "alike_box"
}
  , jf = {
    class: "rule_tip"
}
  , Hf = {
    class: "alike"
}
  , Wf = ["onClick"]
  , Ef = {
    class: "amount"
}
  , Ff = {
    class: "third_list"
}
  , Vf = {
    class: "ball"
}
  , Uf = {
    class: "ball2"
}
  , Kf = {
    key: 0,
    class: "ball_hot2"
}
  , Xf = {
    class: "rule_tip"
}
  , Qf = {
    class: "alike two_alike"
}
  , Zf = ["onClick"]
  , Yf = {
    class: "amount"
}
  , Jf = {
    class: "third_list"
}
  , ty = {
    class: "ball"
}
  , ey = {
    class: "ball2"
}
  , iy = {
    key: 0,
    class: "ball_hot2"
}
  , ny = {
    class: "rule_tip"
}
  , ay = {
    class: "alike one_alike"
}
  , oy = ["onClick"]
  , sy = {
    class: "amount"
}
  , ly = Sf( () => t("div", {
    class: "ball_hot"
}, null, -1))
  , cy = {
    class: "third_list"
}
  , ry = {
    class: "ball"
}
  , uy = {
    class: "ball2"
}
  , dy = {
    key: 0,
    class: "ball_hot2"
}
  , py = {
    class: "rule_tip_header"
}
  , gy = ["src"]
  , my = {
    class: "rule_tip_dialog"
}
  , by = {
    class: "rule_tip_tit"
}
  , _y = {
    class: "rule_tip_text"
}
  , vy = V({
    __name: "BinguoMainDesk",
    setup(s) {
        const {t: i} = vt()
          , {betSizeList: o, betNumberList: r, isShowBetMoney: p, handleBet: b, store: l, alikeList: c, handleAlike: g, oddObject: d, formatNum: m} = ji()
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
          , k = v(!1)
          , $ = v()
          , L = () => {
            const f = document.querySelectorAll(".rule_tip");
            for (let T = 0; T < f.length; T++)
                f[T].addEventListener("click", () => {
                    k.value = !0,
                    T === 0 && ($.value = _.sum),
                    T === 1 && ($.value = _.third),
                    T === 2 && ($.value = _.two),
                    T === 3 && ($.value = _.one)
                }
                )
        }
        ;
        return Mt( () => l.value.binguoType, f => {
            f === 2 && ie( () => {
                L()
            }
            )
        }
        , {
            deep: !0,
            immediate: !0
        }),
        (f, T) => (n(),
        a("div", Gf, [u(l).binguoType === 2 ? (n(),
        a("div", Rf, e(f.$t("xosoTxt60")), 1)) : y("v-if", !0), t("div", Bf, [(n(!0),
        a(S, null, B(u(o), C => (n(),
        a("div", {
            class: "size_item",
            onClick: Yt(h => u(b)(C), ["stop"])
        }, [t("div", Af, [t("span", null, e(u(p) && C.bet_amount ? u(m)(C.bet_amount) : ""), 1), t("span", null, e(C.beishu + "x" || ""), 1)]), t("div", {
            class: R(`value value_${C.type}`)
        }, e(C.value), 3), t("div", Pf, e(C.range), 1), C.hot && u(p) ? (n(),
        a("div", Df)) : y("v-if", !0)], 8, Mf))), 256))]), t("div", {
            class: R(["bet_number", {
                betAll: u(l).binguoType === 2
            }])
        }, [(n(!0),
        a(S, null, B(u(r), C => (n(),
        a("div", {
            key: C.value,
            class: "item",
            onClick: h => u(b)(C)
        }, [t("div", null, e(u(p) && C.bet_amount ? u(m)(C.bet_amount) : ""), 1), t("div", null, e(C.value), 1), t("div", null, e(C.beishu) + "X", 1), C.hot && u(p) ? (n(),
        a("div", {
            key: 0,
            class: R(["hot", {
                hot2: u(l).binguoType === 2
            }])
        }, null, 2)) : y("v-if", !0)], 8, Of))), 128))], 2), u(l).binguoType === 2 ? (n(),
        a("div", qf, [t("div", jf, e(f.$t("trendTXT4")) + " " + e(f.$t("odds")) + e(u(d).third.amount1) + "x " + e(f.$t("k3bet3Desc4")) + " " + e(f.$t("odds")) + e(u(d).third.amount2) + "x ", 1), t("div", Hf, [(n(!0),
        a(S, null, B(u(c), C => (n(),
        a("div", {
            class: "alike_item",
            onClick: h => u(g)(C.value, 3)
        }, [t("div", Ef, e(u(p) && C.amount1 ? u(m)(C.amount1) : ""), 1), t("div", Ff, [(n(),
        a(S, null, B(3, () => t("div", Vf, [t("span", Uf, e(C.value), 1), C.hot1 ? (n(),
        a("span", Kf)) : y("v-if", !0)])), 64))])], 8, Wf))), 256))]), t("div", Xf, e(f.$t("trendTXT3") + f.$t("odds")) + " " + e(u(d).two) + "x", 1), t("div", Qf, [(n(!0),
        a(S, null, B(u(c).slice(0, 6), C => (n(),
        a("div", {
            class: "alike_item",
            onClick: h => u(g)(C.value, 2)
        }, [t("div", Yf, e(u(p) && C.amount2 ? u(m)(C.amount2) : ""), 1), t("div", Jf, [(n(),
        a(S, null, B(2, () => t("div", ty, [t("span", ey, e(C.value), 1), C.hot2 ? (n(),
        a("span", iy)) : y("v-if", !0)])), 64))])], 8, Zf))), 256))]), t("div", ny, e(f.$t("binguoRuleTip1")) + e(u(d).one.amount1) + "x " + e(f.$t("binguoRuleTip2")) + e(u(d).one.amount2) + "x " + e(f.$t("binguoRuleTip3")) + " " + e(u(d).one.amount3) + "x ", 1), t("div", ay, [(n(!0),
        a(S, null, B(u(c).slice(0, 6), C => (n(),
        a("div", {
            class: "alike_item",
            onClick: h => u(g)(C.value, 1)
        }, [t("div", sy, e(u(p) && C.amount3 ? u(m)(C.amount3) : ""), 1), ly, t("div", cy, [t("span", ry, [t("span", uy, e(C.value), 1), C.hot3 ? (n(),
        a("span", dy)) : y("v-if", !0)])])], 8, oy))), 256))])])) : y("v-if", !0), N(Ge, {
            show: k.value,
            "onUpdate:show": T[0] || (T[0] = C => k.value = C),
            showCloseIcon: !0,
            clickOutSide: !0,
            "show-cancel-btn": !1,
            showFooter: !1,
            isShowHeader: !1
        }, {
            title: D( () => {
                var C;
                return [t("div", py, [(n(!0),
                a(S, null, B((C = $.value) == null ? void 0 : C.dice.split(","), h => (n(),
                a("img", {
                    src: u(Jt)("home/AllLotteryGames/binguo", `rule_dice_${h}`),
                    alt: ""
                }, null, 8, gy))), 256))])]
            }
            ),
            content: D( () => {
                var C, h;
                return [t("div", my, [t("div", by, e((C = $.value) == null ? void 0 : C.tip1), 1), t("div", _y, e((h = $.value) == null ? void 0 : h.tip2), 1)])]
            }
            ),
            footer: D( () => []),
            _: 1
        }, 8, ["show"])]))
    }
});
const ky = F(vy, [["__scopeId", "data-v-88d327d7"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/views/home/AllLotteryGames/Binguo/components/BinguoMainDesk.vue"]])
  , hy = {
    class: "bet_content"
}
  , fy = {
    class: "bet_tit"
}
  , yy = {
    class: "bet_cnt"
}
  , $y = {
    class: "bet_item"
}
  , Ty = {
    class: "bet_item_tit"
}
  , Cy = {
    class: "bet_money_list"
}
  , wy = ["onClick"]
  , Ly = {
    class: "bet_item"
}
  , Ny = {
    class: "bet_item_tit"
}
  , zy = {
    class: "bet_step"
}
  , Iy = {
    class: "bet_money_list bet_beishu"
}
  , xy = ["onClick"]
  , Sy = {
    class: "bet_info"
}
  , Gy = {
    class: "tit"
}
  , Ry = {
    class: "pl",
    style: {
        color: "#fff"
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
        color: "#cee98c"
    }
}
  , Py = {
    class: "bet_info"
}
  , Dy = {
    class: "tit"
}
  , Oy = {
    class: "pl",
    style: {
        color: "#f9bc36"
    }
}
  , qy = {
    key: 0,
    class: "recharge_tip"
}
  , jy = {
    class: "apply"
}
  , Hy = {
    class: "bet_btn_group"
}
  , Wy = V({
    __name: "BinguoBetSheet",
    setup(s) {
        const {betSheetVisible: i, store: o, betPopTXT: r, filterNumberSize: p, handleStep: b, checkRule: l, handleCancel: c, handleBetSubmit: g} = ji()
          , m = De().getUserInfo
          , _ = ut()
          , k = () => {
            _.push("/wallet/recharge")
        }
        ;
        return ($, L) => {
            const f = W("van-field")
              , T = W("van-icon")
              , C = W("van-checkbox")
              , h = W("van-action-sheet");
            return n(),
            J(h, {
                show: u(i),
                "onUpdate:show": L[8] || (L[8] = I => re(i) ? i.value = I : null),
                closeable: !1
            }, {
                default: D( () => [t("div", hy, [t("div", fy, e($.$t("betting")), 1), t("div", yy, [(n(!0),
                a(S, null, B(u(o).bet_number.split(","), I => (n(),
                a("span", {
                    class: R(`${u(p)}`)
                }, e(I), 3))), 256))]), t("div", $y, [t("div", Ty, e($.$t("amount")), 1), t("div", Cy, [(n(!0),
                a(S, null, B(u(o).money_list, (I, w) => (n(),
                a("div", {
                    class: R(["money_item", {
                        monyActive: u(o).currentMoneyIndex === w
                    }]),
                    onClick: x => u(o).currentMoneyIndex = w
                }, e(I), 11, wy))), 256))])]), t("div", Ly, [t("div", Ny, [t("span", null, e($.$t("multiple")), 1), t("div", zy, [t("span", {
                    onClick: L[0] || (L[0] = I => u(b)("sub"))
                }, "-"), N(f, {
                    modelValue: u(o).beishu,
                    "onUpdate:modelValue": L[1] || (L[1] = I => u(o).beishu = I),
                    "input-align": "center",
                    onInput: L[2] || (L[2] = I => {
                        if (9999 < Number(I.target.value)) {
                            u(o).beishu = 9999;
                            return
                        }
                        if (Number(I.target.value) < 1) {
                            u(o).beishu = 0;
                            return
                        }
                        u(o).beishu = Number(I.target.value)
                    }
                    ),
                    type: "digit",
                    class: "bet_beishu_input"
                }, null, 8, ["modelValue"]), t("span", {
                    onClick: L[3] || (L[3] = I => u(b)("add"))
                }, "+")])]), t("div", Iy, [(n(!0),
                a(S, null, B(u(o).beishuList, (I, w) => (n(),
                a("div", {
                    class: R(["money_item", {
                        monyActive: u(o).currentBeishuIndex === w
                    }]),
                    onClick: x => u(o).currentBeishuIndex = w
                }, " X" + e(I), 11, xy))), 256))])]), t("div", Sy, [t("div", Gy, e($.$t("odds")), 1), t("div", Ry, e(u(o).currentOdds), 1)]), t("div", By, [t("div", My, e($.$t("walletBalance")), 1), t("div", Ay, e(u(m).amount), 1)]), t("div", Py, [t("div", Dy, e($.$t("betAmounts")), 1), t("div", Oy, e(u(o).bet_money * u(o).beishu), 1)]), u(m).amount < u(o).bet_money * u(o).beishu ? (n(),
                a("div", qy, [t("div", null, [N(T, {
                    name: "warning-o",
                    size: "18"
                }), q(" " + e($.$t("walletTip")), 1)]), t("span", {
                    onClick: k
                }, e($.$t("goRecharge")) + " >>", 1)])) : y("v-if", !0), N(C, {
                    modelValue: u(l),
                    "onUpdate:modelValue": L[5] || (L[5] = I => re(l) ? l.value = I : null),
                    "checked-color": "#CEE98C",
                    "label-disabled": "",
                    "icon-size": "24px"
                }, {
                    default: D( () => [t("span", jy, e($.$t("agree")), 1), t("span", {
                        class: "rule",
                        onClick: L[4] || (L[4] = () => {
                            i.value = !1,
                            r.value = !0
                        }
                        )
                    }, e($.$t("presaleRules")), 1)]),
                    _: 1
                }, 8, ["modelValue"]), t("div", Hy, [t("div", {
                    class: "cancel_btn",
                    onClick: L[6] || (L[6] = (...I) => u(c) && u(c)(...I))
                }, e($.$t("cancel")), 1), t("div", {
                    class: R(["bet_btn", {
                        inconformity: u(m).amount < u(o).bet_money * u(o).beishu || !u(l) || u(o).bet_money * u(o).beishu === 0
                    }]),
                    onClick: L[7] || (L[7] = (...I) => u(g) && u(g)(...I))
                }, e($.$t("betting")), 3)])])]),
                _: 1
            }, 8, ["show"])
        }
    }
});
const Ey = F(Wy, [["__scopeId", "data-v-e3548ddc"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/views/home/AllLotteryGames/Binguo/components/BinguoBetSheet.vue"]]);
const Fy = {}
  , yn = s => (It("data-v-a175919f"),
s = s(),
xt(),
s)
  , Vy = {
    class: "container"
}
  , Uy = {
    class: "first-paragraph"
}
  , Ky = {
    class: "first-statement"
}
  , Xy = {
    class: "paragraph-two"
}
  , Qy = {
    class: "paragraph-two-statement"
}
  , Zy = {
    class: "paragraph-three"
}
  , Yy = {
    class: "paragraph-three-statement"
}
  , Jy = {
    class: "svg-container"
}
  , t0 = fi('<div class="first-vector" data-v-a175919f><svg xmlns="http://www.w3.org/2000/svg" width="132" height="14" viewBox="0 0 132 14" fill="none" data-v-a175919f><path fill-rule="evenodd" clip-rule="evenodd" d="M0 6.99997C-2.41411e-08 6.72383 0.223857 6.49997 0.499999 6.49997L119.5 6.49996C119.776 6.49996 120 6.72382 120 6.99996C120 7.27611 119.776 7.49996 119.5 7.49996L0.5 7.49997C0.223858 7.49997 2.41411e-08 7.27612 0 6.99997Z" fill="url(#paint0_linear_22_2052)" data-v-a175919f></path><path d="M119.515 8.41418C118.734 7.63313 118.734 6.3668 119.515 5.58575L123.757 1.34311C124.538 0.562062 125.805 0.562062 126.586 1.34311L130.828 5.58575C131.609 6.3668 131.609 7.63313 130.828 8.41418L126.586 12.6568C125.805 13.4379 124.538 13.4379 123.757 12.6568L119.515 8.41418Z" fill="url(#paint1_linear_22_2052)" data-v-a175919f></path><defs data-v-a175919f><linearGradient id="paint0_linear_22_2052" x1="126" y1="7.00003" x2="-4.8188e-08" y2="7.00003" gradientUnits="userSpaceOnUse" data-v-a175919f><stop stop-color="#5DBA47" data-v-a175919f></stop><stop offset="1" stop-color="#5DBA47" stop-opacity="0" data-v-a175919f></stop></linearGradient><linearGradient id="paint1_linear_22_2052" x1="126" y1="7.00003" x2="-4.8188e-08" y2="7.00003" gradientUnits="userSpaceOnUse" data-v-a175919f><stop stop-color="#5DBA47" data-v-a175919f></stop><stop offset="1" stop-color="#5DBA47" stop-opacity="0" data-v-a175919f></stop></linearGradient></defs></svg></div>', 1)
  , e0 = {
    class: "vector-heading"
}
  , i0 = fi('<div class="vector-two" data-v-a175919f><svg xmlns="http://www.w3.org/2000/svg" width="132" height="14" viewBox="0 0 132 14" fill="none" data-v-a175919f><path fill-rule="evenodd" clip-rule="evenodd" d="M132 6.99997C132 6.72383 131.776 6.49997 131.5 6.49997L12.5 6.49996C12.2239 6.49996 12 6.72382 12 6.99996C12 7.27611 12.2239 7.49996 12.5 7.49996L131.5 7.49997C131.776 7.49997 132 7.27612 132 6.99997Z" fill="url(#paint0_linear_22_2053)" data-v-a175919f></path><path d="M12.4853 8.41418C13.2664 7.63313 13.2664 6.3668 12.4853 5.58575L8.24268 1.34311C7.46163 0.562062 6.1953 0.562062 5.41425 1.34311L1.17162 5.58575C0.390564 6.3668 0.390564 7.63313 1.17162 8.41418L5.41425 12.6568C6.1953 13.4379 7.46163 13.4379 8.24268 12.6568L12.4853 8.41418Z" fill="url(#paint1_linear_22_2053)" data-v-a175919f></path><defs data-v-a175919f><linearGradient id="paint0_linear_22_2053" x1="6.00001" y1="7.00003" x2="132" y2="7.00003" gradientUnits="userSpaceOnUse" data-v-a175919f><stop stop-color="#5DBA47" data-v-a175919f></stop><stop offset="1" stop-color="#5DBA47" stop-opacity="0" data-v-a175919f></stop></linearGradient><linearGradient id="paint1_linear_22_2053" x1="6.00001" y1="7.00003" x2="132" y2="7.00003" gradientUnits="userSpaceOnUse" data-v-a175919f><stop stop-color="#5DBA47" data-v-a175919f></stop><stop offset="1" stop-color="#5DBA47" stop-opacity="0" data-v-a175919f></stop></linearGradient></defs></svg></div>', 1)
  , n0 = {
    class: "details-container-one"
}
  , a0 = {
    class: "details-container-items"
}
  , o0 = {
    class: "first-heading"
}
  , s0 = {
    class: "fontBold"
}
  , l0 = {
    class: "paragraph-inside-container"
}
  , c0 = {
    class: "paragraph-title"
}
  , r0 = {
    class: "paragraph-inside-container"
}
  , u0 = {
    class: "paragraph-title"
}
  , d0 = {
    class: "paragraph-inside-container"
}
  , p0 = {
    class: "paragraph-title"
}
  , g0 = {
    class: "paragraph-inside-container"
}
  , m0 = {
    class: "paragraph-title"
}
  , b0 = {
    class: "details-container-one"
}
  , _0 = {
    class: "details-container-items"
}
  , v0 = {
    class: "first-heading"
}
  , k0 = yn( () => t("span", {
    class: "fontBold"
}, "1,2,3,4,5,6", -1))
  , h0 = {
    class: "paragraph-inside-container"
}
  , f0 = {
    class: "paragraph-title"
}
  , y0 = {
    class: "details-container-one"
}
  , $0 = {
    class: "details-container-items"
}
  , T0 = {
    class: "first-heading"
}
  , C0 = yn( () => t("span", {
    class: "fontBold"
}, "11,22...66", -1))
  , w0 = {
    class: "paragraph-inside-container"
}
  , L0 = {
    class: "paragraph-title"
}
  , N0 = {
    class: "details-container-one"
}
  , z0 = {
    class: "details-container-items"
}
  , I0 = {
    class: "first-heading"
}
  , x0 = yn( () => t("span", {
    class: "fontBold"
}, "111,222...666,***", -1))
  , S0 = {
    class: "paragraph-inside-container"
}
  , G0 = {
    class: "paragraph-title"
}
  , R0 = {
    class: "paragraph-inside-container"
}
  , B0 = {
    class: "paragraph-title"
};
function M0(s, i) {
    return n(),
    a("div", Vy, [t("div", Uy, [t("p", Ky, e(s.$t("binguoRuleText1")), 1)]), y(" ------------------------- First paragraph ends here--------------------------- "), t("div", Xy, [t("p", Qy, e(s.$t("binguoRuleText2")), 1)]), y(" ------------------------- Paragraph two ends here--------------------------- "), t("div", Zy, [t("p", Yy, e(s.$t("binguoRuleText3")), 1)]), y(" ------------------------- Paragraph three ends here--------------------------- "), t("div", Jy, [t0, t("div", e0, e(s.$t("gamePlay")), 1), y(" ------------------------- vector heading ends here--------------------------- "), i0]), y(" ------------------------- vector two ends here--------------------------- "), y(" ///////////////////////////////////////////////////// First container div starts from here   ///////////////////////////////////////////////////////////////////// "), t("div", n0, [t("div", a0, e(s.$t("xosoTxt60")), 1), y(" ------------------------- svg right ends here--------------------------- "), y(" ------------------------- details container heading ends here--------------------------- "), t("div", o0, [q(e(s.$t("binguoRuleText4")) + " ", 1), t("span", s0, e(s.$t("binguoRuleText5")), 1), q(e(s.$t("binguoRuleText6")), 1)]), y(" ------------------------- first-heading ends here--------------------------- "), t("div", l0, [t("div", c0, [t("span", null, e(s.$t("binguoRuleText7")) + ":", 1), q(e(s.$t("binguoRuleText8")), 1)])]), t("div", r0, [t("div", u0, [t("span", null, e(s.$t("binguoRuleText9")) + ":", 1), q(e(s.$t("binguoRuleText10")), 1)])]), t("div", d0, [t("div", p0, [t("span", null, e(s.$t("binguoRuleText17")) + ":", 1), q(e(s.$t("binguoRuleText18")), 1)])]), t("div", g0, [t("div", m0, [t("span", null, e(s.$t("binguoRuleText11")) + ",", 1), q(e(s.$t("binguoRuleText12")), 1)])])]), y(" First container ends here  "), y(" ///////////////////////////////////////////////////// 2nd container div starts from here   ///////////////////////////////////////////////////////////////////// "), t("div", b0, [t("div", _0, e(s.$t("same")), 1), y(" ------------------------- svg right ends here--------------------------- "), y(" ------------------------- details container heading ends here--------------------------- "), t("div", v0, [q(e(s.$t("binguoRuleText4")) + " ", 1), k0]), y(" ------------------------- first-heading ends here--------------------------- "), t("div", h0, [t("div", f0, e(s.$t("binguoRuleText13")), 1)])]), y(" ///////////////////////////////////////////////////// 3rd container div starts from here   ///////////////////////////////////////////////////////////////////// "), t("div", y0, [t("div", $0, e(s.$t("sameNum")), 1), y(" ------------------------- svg right ends here--------------------------- "), y(" ------------------------- details container heading ends here--------------------------- "), t("div", T0, [q(e(s.$t("binguoRuleText4")), 1), C0]), y(" ------------------------- first-heading ends here--------------------------- "), t("div", w0, [t("div", L0, e(s.$t("binguoRuleText14")), 1)])]), y(" ///////////////////////////////////////////////////// 4th container div starts from here   ///////////////////////////////////////////////////////////////////// "), t("div", N0, [t("div", z0, e(s.$t("numbersMatch")), 1), y(" ------------------------- svg right ends here--------------------------- "), y(" ------------------------- details container heading ends here--------------------------- "), t("div", I0, [q(e(s.$t("binguoRuleText4")), 1), x0]), y(" ------------------------- first-heading ends here--------------------------- "), t("div", S0, [t("div", G0, e(s.$t("binguoRuleText15")), 1)]), t("div", R0, [t("div", B0, e(s.$t("binguoRuleText16")), 1)])])])
}
const A0 = F(Fy, [["render", M0], ["__scopeId", "data-v-a175919f"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/Home/AllLotteryGames/Bingo/Rule.vue"]])
  , P0 = s => (It("data-v-278561a4"),
s = s(),
xt(),
s)
  , D0 = {
    class: "binguo_container"
}
  , O0 = P0( () => t("span", {
    class: "nav_title"
}, "BINGO18", -1))
  , q0 = {
    class: "nav_right"
}
  , j0 = {
    class: "binguo_btn_group"
}
  , H0 = ["src"]
  , W0 = {
    class: "over_dialog_tip"
}
  , E0 = {
    class: "playerRule"
}
  , F0 = {
    class: "playerRule"
}
  , V0 = {
    style: {
        color: "#fff"
    }
}
  , U0 = V({
    __name: "index",
    setup(s) {
        const {goBack: i, betPopTXT: o, isShowBetMoney: r, handleToggleShwoMoney: p, store: b, overVisble: l, getBinguoConfig: c, getBinguoOddsList: g, playerRuleVisble: d} = ji()
          , m = ut()
          , _ = () => {
            m.push({
                path: "/home/AllLotteryGames/BinguoRecord"
            })
        }
        ;
        return Ct( () => {
            c(),
            g()
        }
        ),
        (k, $) => {
            const L = W("van-icon")
              , f = W("NavBar");
            return n(),
            a("div", D0, [N(f, {
                "left-arrow": "",
                onClickLeft: u(i),
                backgroundColor: "#0a4529"
            }, {
                left: D( () => [N(L, {
                    name: "arrow-left",
                    size: 24
                }), O0]),
                right: D( () => [t("div", q0, [t("div", {
                    onClick: $[0] || ($[0] = Yt( () => d.value = !0, ["stop"])),
                    class: "binguo_explain"
                }), t("div", {
                    class: R(["binguo_money", u(r) ? "binguo_money_look" : "binguo_money_hidden"]),
                    onClick: $[1] || ($[1] = Yt( () => u(p)(), ["stop"]))
                }, null, 2), t("div", {
                    onClick: $[2] || ($[2] = Yt( () => _(), ["stop"])),
                    class: "binguo_count1"
                })])]),
                _: 1
            }, 8, ["onClickLeft"]), t("div", j0, [t("div", {
                class: R(["btn_1", {
                    active_btn: u(b).binguoType === 1
                }]),
                onClick: $[3] || ($[3] = T => u(b).binguoType = 1)
            }, e(k.$t("binguoDesk1")), 3), t("div", {
                class: R(["btn_2", {
                    active_btn: u(b).binguoType === 2
                }]),
                onClick: $[4] || ($[4] = T => u(b).binguoType = 2)
            }, e(k.$t("binguoDesk2")), 3)]), N(xf), N(ky), N(Ey), N(Ge, {
                show: u(l),
                onConfirm: $[5] || ($[5] = T => l.value = !1),
                "show-cancel-btn": !1,
                confirmText: k.$t("confirm")
            }, {
                header: D( () => [t("img", {
                    src: u(Jt)("home/AllLotteryGames/binguo", "binguo_tip"),
                    alt: "",
                    class: "binguo_tip"
                }, null, 8, H0)]),
                content: D( () => [t("div", W0, e(k.$t("over_dialog_tip")), 1)]),
                _: 1
            }, 8, ["show", "confirmText"]), N(Ge, {
                class: "rule_dialog",
                show: u(d),
                onConfirm: $[6] || ($[6] = T => d.value = !1),
                "show-cancel-btn": !1,
                isShowHeader: !1,
                confirmText: k.$t("iKonw")
            }, {
                title: D( () => [t("div", null, e(k.$t("binguo_playerRule")), 1)]),
                content: D( () => [t("div", E0, [N(A0)])]),
                _: 1
            }, 8, ["show", "confirmText"]), N(Ge, {
                class: "rule_dialog",
                show: u(o),
                onConfirm: $[7] || ($[7] = T => o.value = !1),
                "show-cancel-btn": !1,
                isShowHeader: !1,
                confirmText: k.$t("iKonw")
            }, {
                title: D( () => [t("div", null, e(k.$t("presaleRules")), 1)]),
                content: D( () => [t("div", F0, [t("div", V0, e(k.$t("betPopTXT")), 1)])]),
                _: 1
            }, 8, ["show", "confirmText"])])
        }
    }
});
const K0 = F(U0, [["__scopeId", "data-v-278561a4"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/views/home/AllLotteryGames/Binguo/index.vue"]])
  , RB = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: K0
}, Symbol.toStringTag, {
    value: "Module"
}))
  , X0 = {
    class: "binguo_count_tab"
}
  , Q0 = ["onClick"]
  , Z0 = V({
    __name: "BinguoTab",
    setup(s) {
        const {store: i} = Je()
          , {t: o} = vt()
          , r = [{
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
        a("div", X0, [(n(),
        a(S, null, B(r, (l, c) => t("div", {
            class: R(["item", {
                active: u(i).currentTabIndex === c
            }]),
            key: l.value,
            onClick: g => u(i).currentTabIndex = c
        }, e(l.lable), 11, Q0)), 64))]))
    }
});
const Y0 = F(Z0, [["__scopeId", "data-v-44316bfe"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/views/home/AllLotteryGames/BinguoCount/components/BinguoTab.vue"]])
  , J0 = s => (It("data-v-ca8cfc1e"),
s = s(),
xt(),
s)
  , t2 = {
    class: "t-table_border"
}
  , e2 = {
    class: "t-table_th_round"
}
  , i2 = {
    class: "tab_header"
}
  , n2 = {
    key: 0,
    class: "tab_default_cell"
}
  , a2 = {
    class: "tab_default_cell"
}
  , o2 = {
    key: 0
}
  , s2 = {
    key: 0
}
  , l2 = ["colspan"]
  , c2 = J0( () => t("div", {
    style: {
        color: "#666",
        "font-size": "14px",
        padding: "6px",
        "text-align": "center"
    }
}, "暂无数据", -1))
  , r2 = V({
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
        Po(d => ({
            "ca8cfc1e-tabWidth": d.tabWidth,
            "ca8cfc1e-tabHeight": d.tabHeight,
            "ca8cfc1e-rowHeight": u(l),
            "ca8cfc1e-align": u(p),
            "ca8cfc1e-rowBgColor": u(r),
            "ca8cfc1e-hColor": d.hColor,
            "ca8cfc1e-hBgColor": u(b)
        }));
        const o = v([])
          , {rowBgColor: r, align: p, hBgColor: b, rowHeight: l} = i
          , c = () => {
            o.value = JSON.parse(JSON.stringify(i.dataSource))
        }
          , g = () => {
            i.columnOptions.forEach( (d, m) => {
                if (d.isLockColumn) {
                    let _ = document.querySelector(`.th_${d.key}_${m}`)
                      , k = document.querySelectorAll(`.td_${d.key}`);
                    _.style.position = "sticky",
                    _.style.top = "-2px",
                    _.style.left = "0",
                    _.style.zIndex = "11",
                    k.forEach($ => {
                        $.style.position = "sticky",
                        $.style.left = "0",
                        $.style.zIndex = "10"
                    }
                    )
                }
            }
            )
        }
        ;
        return Ct( () => {
            g()
        }
        ),
        Mt( () => i.dataSource, (d, m) => {
            d !== m && (c(),
            g())
        }
        , {
            deep: !0
        }),
        (d, m) => (n(),
        a("div", {
            class: "cuTable",
            style: ue({
                ...d.scroll && {
                    overflowX: "auto"
                },
                ...!d.scroll && {
                    overflow: "hidden"
                }
            })
        }, [t("div", t2, [t("table", e2, [t("tr", i2, [(n(!0),
        a(S, null, B(d.columnOptions, (_, k) => (n(),
        a("th", {
            style: ue({
                width: _.width || 100 / d.columnOptions.length + "%"
            }),
            key: k + "p",
            class: R(`th_${_.key}_${k} default_header_cell ${d.border ? "" : "noBorder"}`)
        }, [_.isSlotHeader ? ke(d.$slots, _.key + "_head", {
            key: 1,
            item: _
        }, void 0, !0) : (n(),
        a("div", n2, e(_.title), 1))], 6))), 128))]), (n(!0),
        a(S, null, B(d.dataSource, (_, k) => gt((n(),
        a("tr", {
            class: "tab_body",
            key: k + "p1"
        }, [(n(!0),
        a(S, null, B(d.columnOptions, ($, L) => (n(),
        a("td", {
            key: L + "p2",
            class: R(`td_${$.key} default_cell ${$.cusTdClass || ""} ${d.border ? "" : "noBorder"}`),
            style: ue({
                width: $.width
            })
        }, [t("div", a2, [$.isSlot ? y("v-if", !0) : (n(),
        a("span", o2, e(_[$.key]), 1)), ke(d.$slots, $.key, {
            item: _
        }, void 0, !0)])], 6))), 128))])), [[Zt, d.dataSource && d.dataSource.length > 0]])), 128)), d.dataSource.length === 0 ? (n(),
        a("tr", s2, [t("td", {
            colspan: d.columnOptions.length
        }, [ke(d.$slots, "empty", {}, () => [c2], !0)], 8, l2)])) : y("v-if", !0)])])], 4))
    }
});
const Xe = F(r2, [["__scopeId", "data-v-ca8cfc1e"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/table/index.vue"]])
  , u2 = {
    class: "binguo_bet_count"
}
  , d2 = {
    class: "bingtip_count_title"
}
  , p2 = {
    class: "lately"
}
  , g2 = {
    class: "average_column"
}
  , m2 = {
    class: "noaverage_column"
}
  , b2 = {
    class: "average_column"
}
  , _2 = {
    class: "noaverage_column"
}
  , v2 = {
    class: "progress_box"
}
  , k2 = {
    class: "progress"
}
  , h2 = {
    class: "tit"
}
  , f2 = {
    class: "progress"
}
  , y2 = {
    class: "tit"
}
  , $2 = {
    class: "progress"
}
  , T2 = {
    class: "tit"
}
  , C2 = {
    class: "bingtip_count_title"
}
  , w2 = {
    class: "alike_column"
}
  , L2 = {
    class: "big"
}
  , N2 = {
    class: "bingtip_count_title two_title"
}
  , z2 = {
    class: "alike_column"
}
  , I2 = {
    class: "big"
}
  , x2 = V({
    __name: "BinguoBetCount",
    setup(s) {
        const {store: i, filterStyle: o} = Je()
          , {t: r} = vt()
          , p = Q( () => {
            var g, d, m, _;
            return (g = i.smallAndBigTrend) != null && g.bigCount ? ((d = i.smallAndBigTrend) == null ? void 0 : d.bigCount) + ((m = i.smallAndBigTrend) == null ? void 0 : m.smallCount) + ((_ = i.smallAndBigTrend) == null ? void 0 : _.equalCount) : 0
        }
        )
          , b = v([{
            title: r("xosoTxt60"),
            key: "number",
            isSlot: !0,
            cusTdClass: "sum_column"
        }, {
            title: r("binguoAvgCount"),
            key: "avgCount",
            isSlot: !0
        }, {
            title: r("binguoNotOpenCount"),
            key: "notOpenCount",
            isSlot: !0
        }])
          , l = v([{
            title: r("numbersMatch"),
            key: "number",
            isSlot: !0,
            cusTdClass: "sum_column"
        }, {
            title: r("binguoOpenCount"),
            key: "openCount",
            isSlot: !1
        }, {
            title: r("binguoAvgCount"),
            key: "avgCount",
            isSlot: !1
        }, {
            title: r("binguoNotOpenCount"),
            key: "notOpenCount",
            isSlot: !1
        }])
          , c = Q( () => {
            let g = ka(l.value);
            return g[0].title = r("sameNum"),
            g
        }
        );
        return (g, d) => {
            var _, k, $, L, f, T;
            const m = W("van-progress");
            return n(),
            a("div", u2, [t("div", d2, e(g.$t("binguoLastIssue")), 1), t("div", p2, [N(Xe, {
                "column-options": b.value,
                "data-source": u(i).resultSumTrend.slice(0, 8),
                rowHeight: "40px",
                tabWidth: "49.6%",
                tabHeight: "100%",
                border: !1
            }, {
                number: D( ({item: C}) => [t("div", {
                    class: R(`sum_column ${u(o)(C.number)}`)
                }, e(C.number), 3)]),
                avgCount: D( ({item: C}) => [t("div", g2, e(C.avgCount), 1)]),
                notOpenCount: D( ({item: C}) => [t("div", m2, e(C.notOpenCount), 1)]),
                _: 1
            }, 8, ["column-options", "data-source"]), N(Xe, {
                "column-options": b.value,
                "data-source": u(i).resultSumTrend.slice(8, 16),
                rowHeight: "40px",
                tabWidth: "49.6%",
                tabHeight: "100%",
                border: !1
            }, {
                number: D( ({item: C}) => [t("div", {
                    class: R(`sum_column ${u(o)(C.number)}`)
                }, e(C.number), 3)]),
                avgCount: D( ({item: C}) => [t("div", b2, e(C.avgCount), 1)]),
                notOpenCount: D( ({item: C}) => [t("div", _2, e(C.notOpenCount), 1)]),
                _: 1
            }, 8, ["column-options", "data-source"])]), y(" 进度条 "), t("div", v2, [t("div", k2, [t("div", h2, [t("span", null, e(g.$t("small")), 1), t("div", null, [q(e(g.$t("binguoAppeared")), 1), t("span", null, e((_ = u(i).smallAndBigTrend) == null ? void 0 : _.smallCount), 1)])]), N(m, {
                percentage: ((k = u(i).smallAndBigTrend) == null ? void 0 : k.smallCount) / p.value * 100,
                "stroke-width": "10",
                "track-color": "#0A603E",
                color: "#5DBA47"
            }, null, 8, ["percentage"])]), t("div", f2, [t("div", y2, [t("span", null, e(g.$t("binguoHe")), 1), t("div", null, [q(e(g.$t("binguoAppeared")), 1), t("span", null, e(($ = u(i).smallAndBigTrend) == null ? void 0 : $.equalCount), 1)])]), N(m, {
                percentage: ((L = u(i).smallAndBigTrend) == null ? void 0 : L.equalCount) / p.value * 100,
                "stroke-width": "10",
                "track-color": "#0A603E",
                color: "#F9BC36"
            }, null, 8, ["percentage"])]), t("div", $2, [t("div", T2, [t("span", null, e(g.$t("k3Big")), 1), t("div", null, [q(e(g.$t("binguoAppeared")), 1), t("span", null, e((f = u(i).smallAndBigTrend) == null ? void 0 : f.bigCount), 1)])]), N(m, {
                percentage: ((T = u(i).smallAndBigTrend) == null ? void 0 : T.bigCount) / p.value * 100,
                "stroke-width": "10",
                "track-color": "#0A603E",
                color: "#5DBA47"
            }, null, 8, ["percentage"])])]), t("div", C2, e(g.$t("binguoThirdAlike")), 1), N(Xe, {
                "column-options": l.value,
                "data-source": u(i).threeSameTrend,
                rowHeight: "40px",
                tabWidth: "100%",
                tabHeight: "100%",
                border: !1,
                class: "binguoCountTable"
            }, {
                number: D( ({item: C}) => [t("div", w2, [(n(!0),
                a(S, null, B((C.number + "").split(""), h => (n(),
                a("div", L2, e(h), 1))), 256))])]),
                _: 1
            }, 8, ["column-options", "data-source"]), t("div", N2, e(g.$t("binguoTwoAlike")), 1), N(Xe, {
                "column-options": c.value,
                "data-source": u(i).twoSameTrend,
                rowHeight: "40px",
                tabWidth: "100%",
                tabHeight: "100%",
                border: !1,
                class: "binguoCountTable"
            }, {
                number: D( ({item: C}) => [t("div", z2, [(n(!0),
                a(S, null, B((C.number + "").split(""), h => (n(),
                a("div", I2, e(h), 1))), 256))])]),
                _: 1
            }, 8, ["column-options", "data-source"])])
        }
    }
});
const S2 = F(x2, [["__scopeId", "data-v-cd38c622"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/views/home/AllLotteryGames/BinguoCount/components/BinguoBetCount.vue"]])
  , _i = s => (It("data-v-f03aed68"),
s = s(),
xt(),
s)
  , G2 = {
    class: "binguo_detail"
}
  , R2 = {
    class: "bingtip_count_title"
}
  , B2 = {
    class: "result1"
}
  , M2 = {
    class: "column_list"
}
  , A2 = {
    class: "bingtip_count_title"
}
  , P2 = {
    class: "record_list"
}
  , D2 = {
    class: "record_item"
}
  , O2 = {
    class: "item"
}
  , q2 = {
    key: 1
}
  , j2 = {
    class: "bingtip_count_title"
}
  , H2 = {
    class: "issueNo_head"
}
  , W2 = {
    class: "issue_text"
}
  , E2 = {
    class: "issue_number"
}
  , F2 = _i( () => t("div", {
    class: "ball"
}, "1", -1))
  , V2 = _i( () => t("div", {
    class: "ball"
}, "2", -1))
  , U2 = _i( () => t("div", {
    class: "ball"
}, "3", -1))
  , K2 = _i( () => t("div", {
    class: "ball"
}, "4", -1))
  , X2 = _i( () => t("div", {
    class: "ball"
}, "5", -1))
  , Q2 = _i( () => t("div", {
    class: "ball"
}, "6", -1))
  , Z2 = {
    class: "issueNo_column"
}
  , Y2 = V({
    __name: "BinguoDetail",
    setup(s) {
        const {t: i} = vt()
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
          , {filterStyle: r, last50Result: p, last50Record: b, last50RecordResult: l} = Je();
        return (c, g) => (n(),
        a("div", G2, [t("div", R2, e(c.$t("binguoLast50")), 1), t("div", B2, [(n(!0),
        a(S, null, B(u(p), d => (n(),
        a("div", M2, [(n(!0),
        a(S, null, B(d, m => (n(),
        a("div", {
            class: R(`item ${u(r)(m)}`)
        }, e(m), 3))), 256))]))), 256))]), t("div", A2, e(c.$t("binguoLast50Record")), 1), t("div", P2, [(n(!0),
        a(S, null, B(u(b), d => (n(),
        a("div", D2, [(n(!0),
        a(S, null, B(d, m => (n(),
        a("div", O2, [m ? (n(),
        a("div", {
            key: 0,
            class: R(`${u(r)(m)}`)
        }, e(m), 3)) : (n(),
        a("div", q2))]))), 256))]))), 256))]), t("div", j2, e(c.$t("binguoRecordResult")), 1), N(Xe, {
            "column-options": o.value,
            "data-source": u(l),
            rowHeight: "30px",
            tabWidth: "100%",
            hBgColor: "linear-gradient(180deg, #0A603E 0%, #168055 100%)",
            tabHeight: "100%",
            border: !0,
            hColor: "#FFF880"
        }, {
            issueNo_head: D( () => [t("div", H2, [t("span", W2, e(c.$t("betNumber")), 1), t("span", E2, e(c.$t("binguoNumber")), 1)])]),
            num1_head: D( () => [F2]),
            num2_head: D( () => [V2]),
            num3_head: D( () => [U2]),
            num4_head: D( () => [K2]),
            num5_head: D( () => [X2]),
            num6_head: D( () => [Q2]),
            issueNo: D( ({item: d}) => [t("div", Z2, e(d.issueNo), 1)]),
            sum: D( ({item: d}) => [t("div", {
                class: R(`sum_column ${u(r)(d.sum)}`)
            }, e(d.sum), 3)]),
            num1: D( ({item: d}) => [t("div", {
                class: R(`num_column num_column${d.num1}`)
            }, [(n(!0),
            a(S, null, B(d.num1, () => (n(),
            a("div"))), 256))], 2)]),
            num2: D( ({item: d}) => [t("div", {
                class: R(`num_column num_column${d.num2}`)
            }, [(n(!0),
            a(S, null, B(d.num2, () => (n(),
            a("div"))), 256))], 2)]),
            num3: D( ({item: d}) => [t("div", {
                class: R(`num_column num_column${d.num3}`)
            }, [(n(!0),
            a(S, null, B(d.num3, () => (n(),
            a("div"))), 256))], 2)]),
            num4: D( ({item: d}) => [t("div", {
                class: R(`num_column num_column${d.num4}`)
            }, [(n(!0),
            a(S, null, B(d.num4, () => (n(),
            a("div"))), 256))], 2)]),
            num5: D( ({item: d}) => [t("div", {
                class: R(`num_column num_column${d.num5}`)
            }, [(n(!0),
            a(S, null, B(d.num5, () => (n(),
            a("div"))), 256))], 2)]),
            num6: D( ({item: d}) => [t("div", {
                class: R(`num_column num_column${d.num6}`)
            }, [(n(!0),
            a(S, null, B(d.num6, () => (n(),
            a("div"))), 256))], 2)]),
            _: 1
        }, 8, ["column-options", "data-source"])]))
    }
});
const J2 = F(Y2, [["__scopeId", "data-v-f03aed68"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/views/home/AllLotteryGames/BinguoCount/components/BinguoDetail.vue"]])
  , $n = s => (It("data-v-ec5b8d89"),
s = s(),
xt(),
s)
  , t$ = {
    class: "trend_container"
}
  , e$ = {
    class: "trend_header"
}
  , i$ = {
    class: "trend_header_title"
}
  , n$ = $n( () => t("span", null, "7", -1))
  , a$ = $n( () => t("br", null, null, -1))
  , o$ = $n( () => t("span", null, "100", -1))
  , s$ = ["src"]
  , l$ = ["src"]
  , c$ = {
    class: "trend_table"
}
  , r$ = {
    class: "trend_tip"
}
  , u$ = {
    class: "tip_text"
}
  , d$ = {
    key: 0
}
  , p$ = {
    key: 0
}
  , g$ = {
    class: "custom_column"
}
  , m$ = {
    class: "custom_column winmount_column"
}
  , b$ = V({
    __name: "BinguoTrend",
    setup(s) {
        const {store: i} = Je()
          , {t: o} = vt()
          , r = v([{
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
          , p = ut()
          , b = () => {
            i.isTrend || p.back()
        }
        ;
        return (l, c) => (n(),
        a("div", t$, [t("div", e$, [t("div", i$, [q(e(l.$t("binguoLately")), 1), n$, q(e(l.$t("days")), 1), a$, q(" " + e(l.$t("binguoQian")), 1), o$, q(e(l.$t("binguoMin") + l.$t("binguoPaimin")), 1)]), t("img", {
            src: u(Jt)("home/AllLotteryGames/binguo", "trend1"),
            class: "trend1",
            alt: ""
        }, null, 8, s$), t("img", {
            src: u(Jt)("home/AllLotteryGames/binguo", "trend2"),
            class: "trend2",
            alt: ""
        }, null, 8, l$)]), t("div", c$, [t("div", r$, [t("div", u$, [q(e(u(i).isTrend ? l.$t("binguoMyLead") : l.$t("binguoNotBoard")) + " ", 1), u(i).isTrend ? y("v-if", !0) : (n(),
        a("br", d$)), q(" " + e(u(i).isTrend ? "" : l.$t("binguoGoPlay")), 1)]), t("div", {
            class: "trend_go",
            onClick: b
        }, [q(e(u(i).isTrend ? u(i).userRank : "GO") + " ", 1), u(i).isTrend ? (n(),
        a("span", p$, e(l.$t("binguoMin")), 1)) : y("v-if", !0)])]), N(Xe, {
            "column-options": r.value,
            "data-source": u(i).trendList,
            rowHeight: "50px",
            tabWidth: "100%",
            hBgColor: "linear-gradient(180deg, #13AB62 0%, #0F6946 100%)",
            tabHeight: "100%",
            border: !1,
            hColor: "#FFF880"
        }, {
            rankID: D( ({item: g}) => [t("div", {
                class: R(["rankID_column", `${g.rankID < 4 ? "top_" + g.rankID : "rank_text"}`])
            }, e(g.rankID > 3 ? g.rankID : ""), 3)]),
            userName: D( ({item: g}) => [t("div", g$, e(g.userName), 1)]),
            winAmount: D( ({item: g}) => [t("div", m$, e(u(Lt)(g.winAmount)), 1)]),
            _: 1
        }, 8, ["column-options", "data-source"])])]))
    }
});
const _$ = F(b$, [["__scopeId", "data-v-ec5b8d89"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/views/home/AllLotteryGames/BinguoCount/components/BinguoTrend.vue"]])
  , v$ = {
    class: "last7Day_container"
}
  , k$ = {
    class: "bingtip_count_title"
}
  , h$ = {
    class: "column_time"
}
  , f$ = {
    key: 0,
    class: "result"
}
  , y$ = {
    class: "quan"
}
  , $$ = {
    key: 0,
    class: "result"
}
  , T$ = {
    class: "quan"
}
  , C$ = {
    key: 0,
    class: "result"
}
  , w$ = {
    class: "quan"
}
  , L$ = {
    key: 0,
    class: "result"
}
  , N$ = {
    class: "quan"
}
  , z$ = {
    key: 0,
    class: "result"
}
  , I$ = {
    class: "quan"
}
  , x$ = {
    key: 0,
    class: "result"
}
  , S$ = {
    class: "quan"
}
  , G$ = {
    key: 0,
    class: "result"
}
  , R$ = {
    class: "quan"
}
  , B$ = V({
    __name: "BinguoLast7Day",
    setup(s) {
        const {store: i, columnOptions: o, filterStyle: r} = Je();
        return (p, b) => (n(),
        a("div", v$, [t("div", k$, e(p.$t("binguoLast7Result")), 1), N(Xe, {
            "column-options": u(o),
            "data-source": u(i).last7Day,
            rowHeight: "40px",
            "tab-height": "1200px"
        }, {
            issueEndTime: D( ({item: l}) => [t("div", h$, e(l.issueEndTime), 1)]),
            time_index_0: D( ({item: l}) => {
                var c, g, d;
                return [l.time_index_0 ? (n(),
                a("div", f$, [t("div", y$, [(n(!0),
                a(S, null, B((c = l.time_index_0) == null ? void 0 : c.result.split(""), m => (n(),
                a("div", null, e(m), 1))), 256))]), t("div", {
                    class: R(["result_sum", u(r)((g = l.time_index_0) == null ? void 0 : g.resultSum)])
                }, e((d = l.time_index_0) == null ? void 0 : d.resultSum), 3)])) : y("v-if", !0)]
            }
            ),
            time_index_1: D( ({item: l}) => {
                var c, g, d;
                return [l.time_index_1 ? (n(),
                a("div", $$, [t("div", T$, [(n(!0),
                a(S, null, B((c = l.time_index_1) == null ? void 0 : c.result.split(""), m => (n(),
                a("div", null, e(m), 1))), 256))]), t("div", {
                    class: R(["result_sum", u(r)((g = l.time_index_1) == null ? void 0 : g.resultSum)])
                }, e((d = l.time_index_1) == null ? void 0 : d.resultSum), 3)])) : y("v-if", !0)]
            }
            ),
            time_index_2: D( ({item: l}) => {
                var c, g, d;
                return [l.time_index_2 ? (n(),
                a("div", C$, [t("div", w$, [(n(!0),
                a(S, null, B((c = l.time_index_2) == null ? void 0 : c.result.split(""), m => (n(),
                a("div", null, e(m), 1))), 256))]), t("div", {
                    class: R(["result_sum", u(r)((g = l.time_index_2) == null ? void 0 : g.resultSum)])
                }, e((d = l.time_index_2) == null ? void 0 : d.resultSum), 3)])) : y("v-if", !0)]
            }
            ),
            time_index_3: D( ({item: l}) => {
                var c, g, d;
                return [l.time_index_3 ? (n(),
                a("div", L$, [t("div", N$, [(n(!0),
                a(S, null, B((c = l.time_index_3) == null ? void 0 : c.result.split(""), m => (n(),
                a("div", null, e(m), 1))), 256))]), t("div", {
                    class: R(["result_sum", u(r)((g = l.time_index_3) == null ? void 0 : g.resultSum)])
                }, e((d = l.time_index_3) == null ? void 0 : d.resultSum), 3)])) : y("v-if", !0)]
            }
            ),
            time_index_4: D( ({item: l}) => {
                var c, g, d;
                return [l.time_index_4 ? (n(),
                a("div", z$, [t("div", I$, [(n(!0),
                a(S, null, B((c = l.time_index_4) == null ? void 0 : c.result.split(""), m => (n(),
                a("div", null, e(m), 1))), 256))]), t("div", {
                    class: R(["result_sum", u(r)((g = l.time_index_4) == null ? void 0 : g.resultSum)])
                }, e((d = l.time_index_4) == null ? void 0 : d.resultSum), 3)])) : y("v-if", !0)]
            }
            ),
            time_index_5: D( ({item: l}) => {
                var c, g, d;
                return [l.time_index_5 ? (n(),
                a("div", x$, [t("div", S$, [(n(!0),
                a(S, null, B((c = l.time_index_5) == null ? void 0 : c.result.split(""), m => (n(),
                a("div", null, e(m), 1))), 256))]), t("div", {
                    class: R(["result_sum", u(r)((g = l.time_index_5) == null ? void 0 : g.resultSum)])
                }, e((d = l.time_index_5) == null ? void 0 : d.resultSum), 3)])) : y("v-if", !0)]
            }
            ),
            time_index_6: D( ({item: l}) => {
                var c, g, d;
                return [l.time_index_6 ? (n(),
                a("div", G$, [t("div", R$, [(n(!0),
                a(S, null, B((c = l.time_index_6) == null ? void 0 : c.result.split(""), m => (n(),
                a("div", null, e(m), 1))), 256))]), t("div", {
                    class: R(["result_sum", u(r)((g = l.time_index_6) == null ? void 0 : g.resultSum)])
                }, e((d = l.time_index_6) == null ? void 0 : d.resultSum), 3)])) : y("v-if", !0)]
            }
            ),
            _: 1
        }, 8, ["column-options", "data-source"])]))
    }
});
const M$ = F(B$, [["__scopeId", "data-v-177bff59"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/views/home/AllLotteryGames/BinguoCount/components/BinguoLast7Day.vue"]])
  , A$ = {
    class: "binguo_count"
}
  , P$ = V({
    __name: "index",
    setup(s) {
        const {store: i, getTrendstatistics: o, getLotteryRankList: r, getLotteryResult7Day: p, getBingo18Last50Result: b} = Je()
          , l = ut()
          , c = () => {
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
                r();
                break
            }
        }
        , {
            immediate: !0
        }),
        (g, d) => {
            const m = W("NavBar");
            return n(),
            a("div", A$, [N(m, {
                "left-arrow": "",
                onClickLeft: c,
                backgroundColor: "#0a4529",
                title: `${g.$t("binguoCount")}`
            }, null, 8, ["title"]), N(Y0), u(i).currentTabIndex === 0 ? (n(),
            J(S2, {
                key: 0
            })) : y("v-if", !0), u(i).currentTabIndex === 1 ? (n(),
            J(J2, {
                key: 1
            })) : y("v-if", !0), u(i).currentTabIndex === 2 ? (n(),
            J(M$, {
                key: 2
            })) : y("v-if", !0), u(i).currentTabIndex === 3 ? (n(),
            J(_$, {
                key: 3
            })) : y("v-if", !0)])
        }
    }
});
const D$ = F(P$, [["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/views/home/AllLotteryGames/BinguoCount/index.vue"]])
  , BB = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: D$
}, Symbol.toStringTag, {
    value: "Module"
}))
  , Hi = s => (It("data-v-8073d5d0"),
s = s(),
xt(),
s)
  , O$ = {
    class: "body-container"
}
  , q$ = {
    class: "MyGameRecordList__C"
}
  , j$ = ["onClick"]
  , H$ = {
    class: "MyGameRecordList__C_left"
}
  , W$ = {
    class: "MyGameRecordList__C-item-m"
}
  , E$ = {
    class: "MyGameRecordList__C-item-m-top"
}
  , F$ = {
    class: "MyGameRecordList__C-item-m-bottom"
}
  , V$ = {
    key: 0
}
  , U$ = {
    key: 0,
    class: "MyGameRecordList__C-detail"
}
  , K$ = {
    class: "detail_title"
}
  , X$ = {
    class: "detail_item"
}
  , Q$ = {
    class: "item_title"
}
  , Z$ = {
    class: "item_result"
}
  , Y$ = ["onClick"]
  , J$ = Hi( () => t("path", {
    d: "M6.5 6.2158V3.90625C6.5 3.1296 7.1296 2.5 7.90625 2.5H20.0938C20.8704 2.5 21.5 3.1296 21.5 3.90625V16.0938C21.5 16.8704 20.8704 17.5 20.0938 17.5H17.7582",
    stroke: "#87C7AF",
    "stroke-width": "2",
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
}, null, -1))
  , t3 = Hi( () => t("path", {
    d: "M16.0938 6.5H3.90625C3.1296 6.5 2.5 7.1296 2.5 7.90625V20.0938C2.5 20.8704 3.1296 21.5 3.90625 21.5H16.0938C16.8704 21.5 17.5 20.8704 17.5 20.0938V7.90625C17.5 7.1296 16.8704 6.5 16.0938 6.5Z",
    fill: "#87C7AF",
    stroke: "#87C7AF",
    "stroke-width": "2",
    "stroke-linejoin": "round"
}, null, -1))
  , e3 = [J$, t3]
  , i3 = {
    class: "detail_item"
}
  , n3 = {
    class: "item_title"
}
  , a3 = {
    class: "item_result"
}
  , o3 = ["onClick"]
  , s3 = Hi( () => t("path", {
    d: "M6.5 6.2158V3.90625C6.5 3.1296 7.1296 2.5 7.90625 2.5H20.0938C20.8704 2.5 21.5 3.1296 21.5 3.90625V16.0938C21.5 16.8704 20.8704 17.5 20.0938 17.5H17.7582",
    stroke: "#87C7AF",
    "stroke-width": "2",
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
}, null, -1))
  , l3 = Hi( () => t("path", {
    d: "M16.0938 6.5H3.90625C3.1296 6.5 2.5 7.1296 2.5 7.90625V20.0938C2.5 20.8704 3.1296 21.5 3.90625 21.5H16.0938C16.8704 21.5 17.5 20.8704 17.5 20.0938V7.90625C17.5 7.1296 16.8704 6.5 16.0938 6.5Z",
    fill: "#87C7AF",
    stroke: "#87C7AF",
    "stroke-width": "2",
    "stroke-linejoin": "round"
}, null, -1))
  , c3 = [s3, l3]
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
    class: "detail_item"
}
  , w3 = {
    class: "item_title"
}
  , L3 = {
    class: "item_result"
}
  , N3 = {
    class: "draw_result"
}
  , z3 = {
    class: "detail_item"
}
  , I3 = {
    class: "item_title"
}
  , x3 = {
    key: 1,
    class: "item_result"
}
  , S3 = {
    class: "detail_item"
}
  , G3 = {
    class: "item_title"
}
  , R3 = {
    class: "detail_item"
}
  , B3 = {
    class: "item_title"
}
  , M3 = {
    class: "item_result"
}
  , A3 = {
    class: "detail_item"
}
  , P3 = {
    class: "item_title"
}
  , D3 = {
    class: "item_result"
}
  , O3 = V({
    __name: "RecordList",
    props: {
        mayrecord: {
            type: Array,
            required: !0
        }
    },
    setup(s) {
        const {t: i} = vt()
          , {filterGameType: o} = Je()
          , r = v(-1)
          , p = c => {
            r.value == c ? r.value = -1 : r.value = c
        }
          , b = (c, g) => {
            if (g == 1)
                switch (c) {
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
                switch (c) {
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
          , l = c => {
            switch (c) {
            case "Big":
                return i("big");
            case "Drawn":
                return i("binguoHe");
            case "Small":
                return i("small");
            default:
                return c
            }
        }
        ;
        return (c, g) => (n(),
        a("div", O$, [t("div", q$, [(n(!0),
        a(S, null, B(c.mayrecord, (d, m) => (n(),
        a(S, {
            key: m
        }, [t("div", {
            class: "MyGameRecordList__C-item",
            onClick: _ => p(m)
        }, [t("div", {
            class: R(["MyGameRecordList__C-item-l", u(o)(Number(d.gameType), d.selectType).className])
        }, e(l(d.selectType)), 3), t("div", H$, [t("div", W$, [t("div", E$, e(d.issueNumber), 1), t("div", F$, e(d.addTime), 1)]), t("div", {
            class: R(["MyGameRecordList__C-item-r", b(d.state, 2)])
        }, [t("div", {
            class: R(b(d.state, 2))
        }, e(b(d.state, 1)), 3), d.premium ? (n(),
        a("span", V$, e(u(Lt)(d.profitAmount)), 1)) : y("v-if", !0)], 2)])], 8, j$), m == r.value ? (n(),
        a("div", U$, [t("div", K$, e(c.$t("details")), 1), t("div", X$, [t("div", Q$, e(c.$t("orderNoMay")), 1), t("div", Z$, [q(e(d.orderNumber) + " ", 1), (n(),
        a("svg", {
            onClick: _ => u(Ve)(d.orderNumber),
            xmlns: "http://www.w3.org/2000/svg",
            width: "24",
            height: "24",
            viewBox: "0 0 24 24",
            fill: "none"
        }, e3, 8, Y$))])]), t("div", i3, [t("div", n3, e(c.$t("issueMay")), 1), t("div", a3, [q(e(d.issueNumber) + " ", 1), (n(),
        a("svg", {
            onClick: _ => u(Ve)(d.issueNumber),
            xmlns: "http://www.w3.org/2000/svg",
            width: "24",
            height: "24",
            viewBox: "0 0 24 24",
            fill: "none"
        }, c3, 8, o3))])]), t("div", r3, [t("div", u3, e(c.$t("gamePlay")), 1), t("div", d3, e(u(o)(Number(d.gameType), d.selectType).playerName), 1)]), t("div", p3, [t("div", g3, e(c.$t("amountMay")), 1), t("div", m3, e(d.amount), 1)]), t("div", b3, [t("div", _3, e(c.$t("multiple")), 1), t("div", v3, e(d.figure), 1)]), t("div", k3, [t("div", h3, e(c.$t("afterTaxAmount")), 1), t("div", f3, e(d.realAmount), 1)]), t("div", y3, [t("div", $3, e(c.$t("tax")), 1), t("div", T3, e(d.serviceCharge || "-"), 1)]), t("div", C3, [t("div", w3, e(c.$t("winTips3")), 1), t("div", L3, [t("div", {
            class: R(["draw_num", `${d.sumCount ? u(o)(Number(d.gameType), d.selectType).className : ""}`])
        }, e(d.sumCount || "-"), 3), d.premium ? (n(!0),
        a(S, {
            key: 0
        }, B(d.premium.split(""), _ => (n(),
        a("div", N3, e(_), 1))), 256)) : y("v-if", !0)])]), t("div", z3, [t("div", I3, e(c.$t("betting")), 1), d.gameType === "2" || d.gameType === "1" ? (n(),
        a("div", {
            key: 0,
            class: R(["item_result item_bet", `${u(o)(Number(d.gameType), d.selectType).className}`])
        }, e(d.selectType), 3)) : (n(),
        a("div", x3, [(n(!0),
        a(S, null, B(d.selectType.split(""), _ => (n(),
        a("div", {
            class: R(["item_result item_bet item_alike", `${u(o)(Number(d.gameType), d.selectType).className}`])
        }, e(_), 3))), 256))]))]), t("div", S3, [t("div", G3, e(c.$t("statusMay")), 1), t("div", {
            class: R(["item_result", b(d.state, 2)])
        }, e(b(d.state, 1)), 3)]), t("div", R3, [t("div", B3, e(c.$t("winOrLose")), 1), t("div", M3, e(d.profitAmount ? u(Lt)(d.profitAmount) : "-"), 1)]), t("div", A3, [t("div", P3, e(c.$t("createTime")), 1), t("div", D3, e(d.addTime), 1)])])) : y("v-if", !0)], 64))), 128))])]))
    }
});
const q3 = F(O3, [["__scopeId", "data-v-8073d5d0"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/Home/AllLotteryGames/Bingo/RecordList.vue"]])
  , j3 = {
    class: "record-container"
}
  , H3 = {
    class: "WinTrx__C-head-more"
}
  , W3 = V({
    __name: "index",
    setup(s) {
        const i = ut()
          , o = () => {
            i.back()
        }
          , r = v([])
          , p = v({
            pageSize: 20
        })
          , b = () => {}
          , l = () => {}
          , c = v("");
        return (g, d) => {
            const m = W("NavBar");
            return n(),
            a("div", j3, [N(m, {
                "left-arrow": "",
                onClickLeft: o,
                "background-color": "#0a4529",
                title: g.$t("xosoTxt73")
            }, {
                right: D( () => [t("div", H3, [t("div", {
                    onClick: d[0] || (d[0] = _ => b())
                }), t("div", {
                    class: R({
                        disableVoice: c.value == "2"
                    }),
                    onClick: l
                }, null, 2)])]),
                _: 1
            }, 8, ["title"]), N(ua, {
                list: r.value,
                "onUpdate:list": d[1] || (d[1] = _ => r.value = _),
                pageQuery: p.value,
                "onUpdate:pageQuery": d[2] || (d[2] = _ => p.value = _),
                api: u(yd),
                distance: 100,
                ref: "listRef",
                isAutoLoad: !0
            }, {
                content: D( () => [N(q3, {
                    mayrecord: r.value
                }, null, 8, ["mayrecord"])]),
                _: 1
            }, 8, ["list", "pageQuery", "api"])])
        }
    }
});
const E3 = F(W3, [["__scopeId", "data-v-5e0daa42"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/views/home/AllLotteryGames/BinguoRecord/index.vue"]])
  , MB = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: E3
}, Symbol.toStringTag, {
    value: "Module"
}))
  , F3 = s => (It("data-v-6c7a1db6"),
s = s(),
xt(),
s)
  , V3 = {
    class: "Betting__Popup"
}
  , U3 = {
    class: "Betting__Popup-head"
}
  , K3 = {
    class: "Betting__Popup-head-title"
}
  , X3 = {
    class: "Betting__Popup-head-selectName"
}
  , Q3 = {
    class: "Betting__Popup-body"
}
  , Z3 = {
    class: "Betting__Popup-body-line"
}
  , Y3 = {
    class: "Betting__Popup-body-line-list"
}
  , J3 = ["onClick"]
  , t5 = {
    class: "Betting__Popup-body-line"
}
  , e5 = {
    class: "Betting__Popup-body-line-btnL"
}
  , i5 = {
    class: "Betting__Popup-body-line"
}
  , n5 = F3( () => t("div", null, null, -1))
  , a5 = {
    class: "Betting__Popup-body-line-list"
}
  , o5 = ["onClick"]
  , s5 = {
    class: "Betting__Popup-body-line"
}
  , l5 = {
    class: "Betting__Popup-foot"
}
  , c5 = {
    class: "Betting__Popup-foot-s bgcolor"
}
  , r5 = {
    class: "Betting__Popup-PreSale"
}
  , u5 = {
    class: "Betting__Popup-PreSale-head"
}
  , d5 = {
    class: "Betting__Popup-PreSale-body"
}
  , p5 = {
    class: "Betting__Popup-PreSale-foot"
}
  , g5 = V({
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
          , {t: r} = vt()
          , p = v(!1)
          , b = v(!0)
          , l = Q( () => o.actionItem.scopeList || [])
          , c = v([1, 5, 10, 20, 50, 100])
          , g = Q({
            get() {
                return o.bettingPopupShow || !1
            },
            set(T) {
                i("update:bettingPopupShow", T)
            }
        })
          , d = T => {
            switch (T) {
            case 1:
                o.selectInfo.count > 1 && (o.selectInfo.count--,
                f());
                break;
            case 2:
                o.selectInfo.count++,
                f();
                break
            }
        }
          , m = T => {
            T > 0 && (o.selectInfo.count = parseInt(T),
            f())
        }
          , _ = T => {
            o.selectInfo.count = T,
            f()
        }
          , k = T => {
            o.selectInfo.coin = T,
            f()
        }
          , $ = () => {
            p.value = !1,
            b.value = !0
        }
          , L = () => {
            b.value ? i("submitBetting") : he(r("agreePresaleRules"))
        }
          , f = () => {
            o.selectInfo.allCoin = o.selectInfo.coin * o.selectInfo.count
        }
        ;
        return (T, C) => {
            const h = W("van-field")
              , I = W("van-popup")
              , w = Dt("throttle-click");
            return n(),
            a(S, null, [y(" 投注内容 begin "), N(I, {
                show: g.value,
                "onUpdate:show": C[6] || (C[6] = x => g.value = x),
                position: "bottom",
                round: !0,
                "close-on-click-overlay": !1
            }, {
                default: D( () => [t("div", V3, [t("div", U3, [t("div", K3, e(s.actionItem.lotteryName), 1), t("div", X3, [t("span", null, e(u(r)("choose")), 1), t("span", null, e(s.selectInfo.selectCon), 1)])]), t("div", Q3, [t("div", Z3, [q(e(u(r)("amount")) + " ", 1), t("div", Y3, [(n(!0),
                a(S, null, B(l.value, (x, z) => (n(),
                a("div", {
                    key: z,
                    class: R(["Betting__Popup-body-line-item", {
                        bgcolor: s.selectInfo.coin == x
                    }]),
                    onClick: G => k(x)
                }, e(x), 11, J3))), 128))])]), t("div", t5, [q(e(u(r)("numbers")) + " ", 1), t("div", e5, [t("div", {
                    class: R(["Betting__Popup-btn", {
                        bgcolor: s.selectInfo.count > 0
                    }]),
                    onClick: C[0] || (C[0] = x => d(1))
                }, "-", 2), N(h, {
                    class: "Betting__Popup-input",
                    modelValue: s.selectInfo.count,
                    "onUpdate:modelValue": C[1] || (C[1] = x => s.selectInfo.count = x),
                    type: "digit",
                    maxlength: 4,
                    onInput: m
                }, null, 8, ["modelValue"]), t("div", {
                    class: "Betting__Popup-btn bgcolor",
                    onClick: C[2] || (C[2] = x => d(2))
                }, "+")])]), t("div", i5, [n5, t("div", a5, [(n(!0),
                a(S, null, B(c.value, (x, z) => (n(),
                a("div", {
                    key: z,
                    class: R(["Betting__Popup-body-line-item", {
                        bgcolor: s.selectInfo.count == x
                    }]),
                    onClick: G => _(x)
                }, " X" + e(x), 11, o5))), 128))])]), t("div", s5, [t("span", {
                    class: R(["Betting__Popup-agree", {
                        active: b.value
                    }]),
                    onClick: C[3] || (C[3] = x => b.value = !b.value)
                }, e(u(r)("agree")), 3), t("span", {
                    onClick: C[4] || (C[4] = x => p.value = !0),
                    class: "Betting__Popup-preSaleShow"
                }, e(u(r)("presaleRules")), 1)])]), t("div", l5, [t("div", {
                    class: "Betting__Popup-foot-c",
                    onClick: C[5] || (C[5] = x => i("clearBetting"))
                }, e(u(r)("cancel")), 1), gt((n(),
                a("div", c5, [q(e(u(r)("totalAmount")) + " " + e(u(Lt)(s.selectInfo.count * s.selectInfo.coin || 0)), 1)])), [[w, {
                    handler: L,
                    wait: 2e3
                }]])])])]),
                _: 1
            }, 8, ["show"]), y(" 规则弹层 begin"), N(I, {
                show: p.value,
                "onUpdate:show": C[7] || (C[7] = x => p.value = x),
                "close-on-click-overlay": !1,
                round: ""
            }, {
                default: D( () => [t("div", r5, [t("div", u5, e(u(r)("presaleRules")), 1), t("div", d5, e(T.$t("betPopTXT")), 1), t("div", p5, [t("div", {
                    class: "Betting__Popup-PreSale-foot-btn",
                    onClick: $
                }, e(u(r)("iKonw")), 1)])])]),
                _: 1
            }, 8, ["show"])], 64)
        }
    }
});
const m5 = F(g5, [["__scopeId", "data-v-6c7a1db6"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/Home/AllLotteryGames/ChangLong/BettingPopup.vue"]])
  , b5 = {
    class: "changLong__C"
}
  , _5 = {
    class: "changLong__C-bet"
}
  , v5 = {
    class: "changLong__C-bet-l"
}
  , k5 = {
    class: "num"
}
  , h5 = {
    class: "time"
}
  , f5 = {
    class: "other"
}
  , y5 = {
    class: "remark"
}
  , $5 = {
    class: "issue"
}
  , T5 = ["onClick"]
  , C5 = ["onClick"]
  , w5 = ["onClick"]
  , L5 = ["onClick"]
  , N5 = ["onClick"]
  , z5 = ["onClick"]
  , I5 = ["onClick"]
  , x5 = ["onClick"]
  , S5 = ["onClick"]
  , G5 = ["onClick"]
  , R5 = ["onClick"]
  , aa = 5
  , B5 = V({
    __name: "Bet",
    setup(s) {
        const i = Ri.global.t
          , o = v(!1)
          , r = v({})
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
          , b = Do([]);
        let l = null;
        const c = (h, I, w, x, z) => {
            if (b.value[I].action = w,
            r.value = h,
            p.value.selectCon = x,
            p.value.coin = h.scopeList[0],
            p.value.typeid = h.type,
            p.value.gametype = h.bettingGameType,
            h.type > 4 && h.type != 30)
                z == "big" ? p.value.selecttype = "H" : z == "small" ? p.value.selecttype = "L" : p.value.selecttype = z;
            else {
                const G = {
                    red: 10,
                    green: 11,
                    violet: 12,
                    big: 13,
                    small: 14
                };
                p.value.selecttype = G[z]
            }
            p.value.issuenumber = h.issueNumber,
            o.value = !0
        }
          , g = v(!1)
          , d = async () => {
            if (l && clearInterval(l),
            g.value)
                return;
            g.value = !0;
            const h = await st(Cs({
                gameType: -1
            }));
            if (g.value = !1,
            !h)
                return;
            const I = h.data.serviceTime;
            b.value = h.data.list.map(w => {
                let x = new Date(I).getTime()
                  , z = new Date(w.startTime).getTime()
                  , G = (x - z) / 1e3;
                return G > w.intervalM * 60 && (G = w.intervalM * 60),
                w.scopeList = w.scope.split("|").map(M => Number(M)),
                w.passTime = Math.floor(w.intervalM * 60 - G),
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
                if (x.passTime < aa && x.issueNumber == r.value.issueNumber && _(),
                x.passTime > 0)
                    x.time2 = Math.floor(x.passTime / 60),
                    x.time3 = Math.floor(x.passTime % 60 / 10),
                    x.time4 = Math.floor(x.passTime % 10),
                    x.passTime--;
                else {
                    I = !1,
                    clearInterval(l),
                    d();
                    break
                }
                I = x.time3 + x.time4 == 0
            }
            Oo(b),
            I && (clearInterval(l),
            d())
        }
          , _ = () => {
            o.value = !1;
            let h = b.value.findIndex(I => JSON.stringify(I) == JSON.stringify(r.value));
            h != -1 && (b.value[h].action = 0),
            p.value.coin = r.value.scopeList ? r.value.scopeList[0] : 0,
            p.value.count = 1,
            r.value = {}
        }
          , k = () => {
            const {typeid: h=0} = p.value;
            h && (h < 5 || h == 30 ? L() : h < 9 ? T() : f())
        }
          , $ = h => h < 5 || h == 30 ? "winGo" : h < 9 ? "Fd" : "k3"
          , L = async () => {
            const h = await st(ha({
                typeId: p.value.typeid,
                issuenumber: p.value.issuenumber,
                amount: p.value.coin,
                betCount: Number(p.value.count),
                gameType: p.value.gametype,
                selectType: p.value.selecttype
            }));
            (h == null ? void 0 : h.code) === 0 && (he(i("code" + h.msgCode)),
            _())
        }
          , f = async () => {
            let {coin: h, count: I, issuenumber: w, gametype: x, selecttype: z, typeid: G} = p.value;
            const M = await st(fa({
                amount: h,
                betCount: Number(I),
                gameType: x.toString(),
                selectType: z,
                typeId: G,
                issuenumber: w
            }));
            (M == null ? void 0 : M.code) === 0 && (he(i("code" + M.msgCode)),
            _())
        }
          , T = async () => {
            let {coin: h, count: I, issuenumber: w, gametype: x, selecttype: z, typeid: G} = p.value;
            const M = {
                issuenumber: w,
                typeId: G,
                amount: h,
                betCount: Number(I),
                gameType: x,
                selectType: z
            }
              , A = await st(ga(M));
            (A == null ? void 0 : A.code) === 0 && (he(i("code" + A.msgCode)),
            _())
        }
          , C = h => h == "H" ? "B" : h.trim() == "L" ? "S" : h;
        return Ct( () => {
            d()
        }
        ),
        Ee( () => {
            clearInterval(l)
        }
        ),
        Mt( () => De().visibility, h => {
            d()
        }
        ),
        (h, I) => (n(),
        a(S, null, [t("div", b5, [(n(!0),
        a(S, null, B(b.value, (w, x) => (n(),
        a("div", _5, [t("div", v5, [t("div", {
            class: R(["titel", [$(w.type)]])
        }, e(w.lotteryName), 3), t("div", k5, [q(e(w.issueNumber) + " ", 1), t("span", h5, e(`${w.time1}${w.time2}:${w.time3}${w.time4}`), 1)]), t("div", f5, [t("div", y5, e(w.remark), 1), t("div", {
            class: R(["gameResult", "bg-" + w.gameResult])
        }, e(C(w.gameResult)), 3), t("div", $5, e(w.issue) + e(h.$t("betIssues")), 1)])]), t("div", {
            class: R(["changLong__C-bet-r", {
                disable: w.passTime < aa
            }])
        }, [w.gameType == 0 ? (n(),
        a(S, {
            key: 0
        }, [t("div", {
            class: R({
                active: w.action == 1
            }),
            onClick: z => c(w, x, 1, h.$t("betBig"), "big")
        }, e(h.$t("betBig")), 11, T5), t("div", {
            class: R({
                active: w.action == 2
            }),
            onClick: z => c(w, x, 2, h.$t("betSmall"), "small")
        }, e(h.$t("betSmall")), 11, C5)], 64)) : y("v-if", !0), w.gameType == 1 ? (n(),
        a(S, {
            key: 1
        }, [t("div", {
            class: R({
                active: w.action == 1
            }),
            onClick: z => c(w, x, 1, h.$t("betRed"), "red")
        }, e(h.$t("betRed")), 11, w5), t("div", {
            class: R({
                active: w.action == 2
            }),
            onClick: z => c(w, x, 2, h.$t("betGreen"), "green")
        }, e(h.$t("betGreen")), 11, L5), t("div", {
            class: R({
                active: w.action == 3
            }),
            onClick: z => c(w, x, 3, h.$t("betPurple"), "violet")
        }, e(h.$t("betPurple")), 11, N5)], 64)) : y("v-if", !0), w.gameType == 2 ? (n(),
        a(S, {
            key: 2
        }, [t("div", {
            class: R({
                active: w.action == 1
            }),
            onClick: z => c(w, x, 1, h.$t("betOdd"), "O")
        }, e(h.$t("betOdd")), 11, z5), t("div", {
            class: R({
                active: w.action == 2
            }),
            onClick: z => c(w, x, 2, h.$t("betEven"), "E")
        }, e(h.$t("betEven")), 11, I5)], 64)) : y("v-if", !0), w.gameType == 3 ? (n(),
        a(S, {
            key: 3
        }, [t("div", {
            class: R({
                active: w.action == 1
            }),
            onClick: z => c(w, x, 1, h.$t("betWithSingle"), "O")
        }, e(h.$t("betWithSingle")), 11, x5), t("div", {
            class: R({
                active: w.action == 2
            }),
            onClick: z => c(w, x, 2, h.$t("betWithDouble"), "E")
        }, e(h.$t("betWithDouble")), 11, S5)], 64)) : y("v-if", !0), w.gameType == 4 ? (n(),
        a(S, {
            key: 4
        }, [t("div", {
            class: R({
                active: w.action == 1
            }),
            onClick: z => c(w, x, 1, h.$t("betWithBig"), "H")
        }, e(h.$t("betWithBig")), 11, G5), t("div", {
            class: R({
                active: w.action == 2
            }),
            onClick: z => c(w, x, 2, h.$t("betWithSmall"), "L")
        }, e(h.$t("betWithSmall")), 11, R5)], 64)) : y("v-if", !0)], 2)]))), 256))]), N(m5, {
            bettingPopupShow: o.value,
            selectInfo: p.value,
            actionItem: r.value,
            onClearBetting: _,
            onSubmitBetting: k
        }, null, 8, ["bettingPopupShow", "selectInfo", "actionItem"])], 64))
    }
});
const M5 = F(B5, [["__scopeId", "data-v-91d808d9"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/Home/AllLotteryGames/ChangLong/Bet.vue"]])
  , A5 = {
    class: "MyGameRecord__C"
}
  , P5 = {
    key: 0,
    class: "MyGameRecord__C-head"
}
  , D5 = {
    class: "MyGameRecord__C-body"
}
  , O5 = {
    key: 1,
    class: "MyGameRecord__C-body-empty"
}
  , q5 = {
    key: 1,
    class: "MyGameRecord__C-foot"
}
  , j5 = {
    class: "MyGameRecord__C-foot-page"
}
  , H5 = V({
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
          , r = ut()
          , p = v(4)
          , b = v(20)
          , l = v(1)
          , c = v([])
          , g = k => {
            r.push({
                name: k
            })
        }
          , d = () => {
            l.value--,
            _()
        }
          , m = () => {
            l.value++,
            _()
        }
          , _ = async (k=!1) => {
            if (o.typeid == null)
                return;
            k && (l.value = 1);
            const [$,L] = await ne(o.ApiFun({
                pageSize: b.value,
                pageNo: l.value,
                typeId: o.typeid
            }));
            L && (c.value = (L == null ? void 0 : L.list) || [],
            p.value = (L == null ? void 0 : L.totalPage) || 0)
        }
        ;
        return i({
            getData: _
        }),
        fe( () => {
            _()
        }
        ),
        (k, $) => {
            const L = W("svg-icon")
              , f = W("van-icon");
            return n(),
            a("div", A5, [k.hasHead ? (n(),
            a("div", P5, [t("div", {
                class: "MyGameRecord__C-head-moreB",
                onClick: $[0] || ($[0] = T => g(k.goPathName))
            }, [q(e(k.$t("more")) + " ", 1), N(L, {
                name: "rightCircle"
            })])])) : y("v-if", !0), t("div", D5, [c.value.length ? (n(),
            J(fn, {
                key: 0,
                mayrecord: c.value
            }, null, 8, ["mayrecord"])) : (n(),
            a("div", O5, [N(ge)]))]), c.value.length ? (n(),
            a("div", q5, [t("div", {
                class: R(["MyGameRecord__C-foot-previous", {
                    disabled: l.value <= 1
                }]),
                onClick: d
            }, [N(f, {
                name: "arrow-left",
                class: "MyGameRecord__C-icon",
                size: "20"
            })], 2), t("div", j5, e(l.value) + "/" + e(p.value), 1), t("div", {
                class: R(["MyGameRecord__C-foot-next", {
                    disabled: l.value >= p.value
                }]),
                onClick: m
            }, [N(f, {
                name: "arrow",
                class: "MyGameRecord__C-icon",
                size: "20"
            })], 2)])) : y("v-if", !0)])
        }
    }
});
const Tn = F(H5, [["__scopeId", "data-v-4b21e13b"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/Home/AllLotteryGames/WinGo/MyGameRecord.vue"]])
  , W5 = {
    class: "MyGameRecord__C"
}
  , E5 = {
    key: 0,
    class: "MyGameRecord__C-head"
}
  , F5 = {
    class: "MyGameRecord__C-body"
}
  , V5 = {
    key: 1,
    class: "MyGameRecord__C-body-empty"
}
  , U5 = {
    key: 1,
    class: "MyGameRecord__C-foot"
}
  , K5 = {
    class: "MyGameRecord__C-foot-page"
}
  , X5 = V({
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
          , r = ut()
          , p = v(4)
          , b = v(20)
          , l = v(1)
          , c = v([])
          , g = $ => {
            r.push({
                name: $
            })
        }
          , d = () => {
            l.value--,
            _()
        }
          , m = () => {
            l.value++,
            _()
        }
          , _ = async ($=!1) => {
            if (o.typeid == null)
                return;
            $ && (l.value = 1);
            const L = await st(va({
                pageSize: b.value,
                pageNo: l.value,
                typeId: o.typeid
            }))
              , f = (L == null ? void 0 : L.data.list) || [];
            for (let T = 0; f.length > T; T++) {
                let C = f[T].gameType.split(",")
                  , h = f[T].selectType.split(",");
                for (let I = 0; C.length > I; I++)
                    if (C[I] == "1" || C[I] == "2" || C[I] == "3")
                        f[T].gameType = "1",
                        f[T].oneList = h;
                    else if (C[I] == "5" || C[I] == "6") {
                        let w = []
                          , x = []
                          , z = [];
                        for (let G = 0; h.length > G; G++) {
                            if (h[G] == "|11|" || h[G] == "|22|" || h[G] == "|33|" || h[G] == "|44|" || h[G] == "|55|" || h[G] == "|66|") {
                                let M = h[G].split("|");
                                M.pop(),
                                M.shift(),
                                w.push(M.join())
                            }
                            if (h[G] == ":11:" || h[G] == ":22:" || h[G] == ":33:" || h[G] == ":44:" || h[G] == ":55:" || h[G] == ":66:") {
                                let M = h[G].split(":");
                                M.pop(),
                                M.shift(),
                                x.push(M.join())
                            }
                            if (h[G] == ":1:" || h[G] == ":2:" || h[G] == ":3:" || h[G] == ":4:" || h[G] == ":5:" || h[G] == ":6:") {
                                let M = h[G].split(":");
                                M.pop(),
                                M.shift(),
                                z.push(M.join())
                            }
                        }
                        f[T].gameType = "2",
                        f[T].oneList = w,
                        f[T].towList = k(x, z)
                    } else if (C[I] == "7" || C[I] == "8") {
                        let w = []
                          , x = !1;
                        for (let z = 0; h.length > z; z++) {
                            if (h[z] == "|111|" || h[z] == "|222|" || h[z] == "|333|" || h[z] == "|444|" || h[z] == "|555|" || h[z] == "|666|") {
                                let G = h[z].split("|");
                                G.pop(),
                                G.shift(),
                                w.push(G.join())
                            }
                            h[z] == "|AAA|" && (x = !0),
                            f[T].oneList = w,
                            f[T].towList = x,
                            f[T].gameType = "3"
                        }
                    } else if (C[I] == "9" || C[I] == "10" || C[I] == "4") {
                        let w = []
                          , x = !1
                          , z = [];
                        for (let G = 0; h.length > G; G++) {
                            if (h[G] == "|1|" || h[G] == "|2|" || h[G] == "|3|" || h[G] == "|4|" || h[G] == "|5|" || h[G] == "|6|") {
                                let M = h[G].split("|");
                                M.pop(),
                                M.shift(),
                                w.push(M.join())
                            }
                            if (h[G] == "|ABC|" && (x = !0),
                            h[G] == ".1." || h[G] == ".2." || h[G] == ".3." || h[G] == ".4." || h[G] == ".5." || h[G] == ".6.") {
                                let M = h[G].split(".");
                                M.pop(),
                                M.shift(),
                                z.push(M.join())
                            }
                        }
                        f[T].oneList = w,
                        f[T].towList = x,
                        f[T].threeList = z,
                        f[T].gameType = "4"
                    }
            }
            c.value = f || [],
            p.value = (L == null ? void 0 : L.data.totalPage) || 0
        }
          , k = ($, L) => {
            let f = [];
            for (var T = 0; $.length > T; T++) {
                let h = $[T]
                  , I = [];
                for (var C = 0; L.length > C; C++)
                    I.push(L[C]);
                if (I.length > 0) {
                    let w = I.sort().join(",");
                    f.push(h + "|" + w)
                }
            }
            return f.sort()
        }
        ;
        return i({
            getData: _
        }),
        fe( () => {
            _()
        }
        ),
        ($, L) => {
            const f = W("svg-icon")
              , T = W("van-icon");
            return n(),
            a("div", W5, [$.hasHead ? (n(),
            a("div", E5, [t("div", {
                class: "MyGameRecord__C-head-moreB",
                onClick: L[0] || (L[0] = C => g($.goPathName))
            }, [q(e($.$t("more")) + " ", 1), N(f, {
                name: "rightCircle"
            })])])) : y("v-if", !0), t("div", F5, [c.value.length ? (n(),
            J(qa, {
                key: 0,
                mayrecord: c.value
            }, null, 8, ["mayrecord"])) : (n(),
            a("div", V5, [N(ge)]))]), c.value.length ? (n(),
            a("div", U5, [t("div", {
                class: R(["MyGameRecord__C-foot-previous", {
                    disabled: l.value <= 1
                }]),
                onClick: d
            }, [N(T, {
                name: "arrow-left",
                class: "MyGameRecord__C-icon",
                size: "20"
            })], 2), t("div", K5, e(l.value) + "/" + e(p.value), 1), t("div", {
                class: R(["MyGameRecord__C-foot-next", {
                    disabled: l.value >= p.value
                }]),
                onClick: m
            }, [N(T, {
                name: "arrow",
                class: "MyGameRecord__C-icon",
                size: "20"
            })], 2)])) : y("v-if", !0)])
        }
    }
});
const Ha = F(X5, [["__scopeId", "data-v-cffd8c9f"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/Home/AllLotteryGames/K3/MyGameRecord.vue"]])
  , Q5 = {
    class: "BetRecord__C"
}
  , Z5 = ["innerHTML"]
  , Y5 = V({
    __name: "BetRecord",
    setup(s) {
        const i = {
            Win: Tn,
            FD: Oa,
            K3: Ha
        }
          , o = ye()
          , r = v()
          , p = v(0)
          , b = v(0)
          , l = v("wingo")
          , c = Q( () => o[`${l.value}`])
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
          , d = v(1)
          , m = async () => {
            p.value === 0 ? (await o.getWinGoData(),
            l.value = "wingo") : p.value === 1 ? (await o.get5DData(),
            l.value = "fiveD") : (await o.getK3Data(),
            l.value = "k3"),
            d.value = c.value[b.value].typeID,
            ie( () => {
                r.value && r.value.getData()
            }
            )
        }
        ;
        return Ct(async () => {
            m()
        }
        ),
        (_, k) => {
            const $ = W("van-tab")
              , L = W("van-tabs");
            return n(),
            a("div", Q5, [N(L, {
                class: "BetRecord__C-gameTab",
                active: p.value,
                "onUpdate:active": k[1] || (k[1] = f => p.value = f),
                onClick: m
            }, {
                default: D( () => [(n(!0),
                a(S, null, B(g.value, (f, T) => (n(),
                J($, {
                    key: T,
                    title: f.name
                }, {
                    default: D( () => [N(L, {
                        class: "BetRecord__C-timeTab",
                        active: b.value,
                        "onUpdate:active": k[0] || (k[0] = C => b.value = C)
                    }, {
                        default: D( () => [t("template", null, [(n(!0),
                        a(S, null, B(c.value, (C, h) => (n(),
                        J($, {
                            key: h
                        }, {
                            title: D( () => [t("div", {
                                innerHTML: C.typeName.replace(/<br ?\/?>/, "")
                            }, null, 8, Z5)]),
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
                ref: r,
                typeid: d.value,
                "has-head": !1,
                ApiFun: u(bn),
                "go-path-name": "0"
            }, null, 8, ["typeid", "ApiFun"]))])
        }
    }
});
const J5 = F(Y5, [["__scopeId", "data-v-7c263a55"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/Home/AllLotteryGames/ChangLong/BetRecord.vue"]])
  , tT = {
    class: "changLong__C"
}
  , eT = V({
    __name: "index",
    setup(s) {
        const i = ut()
          , o = v(0);
        function r() {
            i.go(-1)
        }
        return Ct( () => {}
        ),
        (p, b) => {
            const l = W("NavBar")
              , c = W("van-tab")
              , g = W("van-tabs");
            return n(),
            a("div", tT, [N(l, {
                "left-arrow": "",
                title: p.$t("loongAssistant"),
                class: "main",
                onClickLeft: r
            }, null, 8, ["title"]), N(g, {
                class: "changLong__C-tab",
                active: o.value,
                "onUpdate:active": b[0] || (b[0] = d => o.value = d)
            }, {
                default: D( () => [N(c, {
                    title: p.$t("latestLoong")
                }, null, 8, ["title"]), N(c, {
                    title: p.$t("myBet")
                }, null, 8, ["title"])]),
                _: 1
            }, 8, ["active"]), o.value == 0 ? (n(),
            J(M5, {
                key: 0
            })) : (n(),
            J(J5, {
                key: 1
            }))])
        }
    }
});
const iT = F(eT, [["__scopeId", "data-v-6aad721b"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/views/home/AllLotteryGames/ChangLong/index.vue"]])
  , AB = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: iT
}, Symbol.toStringTag, {
    value: "Module"
}))
  , Wa = s => (It("data-v-75b35bf5"),
s = s(),
xt(),
s)
  , nT = {
    class: "K3TL__C"
}
  , aT = {
    class: "K3TL__C-l1"
}
  , oT = {
    class: "left"
}
  , sT = Wa( () => t("svg", {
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
  , lT = {
    class: "K3TL__C-l2"
}
  , cT = {
    class: "K3TL__C-time"
}
  , rT = Wa( () => t("div", {
    notime: ""
}, ":", -1))
  , uT = {
    class: "K3TL__C-l3"
}
  , dT = {
    class: "box"
}
  , pT = V({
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
          , r = v(!1)
          , p = ye()
          , b = () => {
            r.value = !0,
            p.getK3Rule(i.currentGame.typeID)
        }
        ;
        return (l, c) => (n(),
        a(S, null, [t("div", nT, [t("div", aT, [t("div", oT, [t("div", null, e(l.$t("k3Number")), 1), t("div", {
            class: "K3TL__C-rule",
            onClick: b
        }, [sT, q(" " + e(l.$t("winTrxIndicate")), 1)])]), t("div", null, e(l.$t("k3TimeLeftToBuy")), 1)]), t("div", lT, [t("div", null, e(i.currentInfo.gameNo), 1), t("div", cT, [t("div", null, e(s.currentInfo.time1), 1), t("div", null, e(s.currentInfo.time2), 1), rT, t("div", null, e(s.currentInfo.time3), 1), t("div", null, e(s.currentInfo.time4), 1)])]), t("div", uT, [t("div", dT, [(n(!0),
        a(S, null, B(o.value, (g, d) => (n(),
        a("div", {
            key: d,
            class: R(["num" + g])
        }, null, 2))), 128))])])]), y(" 规则弹层 begin"), N(Pi, {
            howPlayShow: r.value,
            gamePresentation: s.currentGame.gamePresentation,
            onClose: c[0] || (c[0] = g => r.value = !1)
        }, null, 8, ["howPlayShow", "gamePresentation"])], 64))
    }
});
const gT = F(pT, [["__scopeId", "data-v-75b35bf5"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/Home/AllLotteryGames/K3/TimeLeft.vue"]])
  , mT = {
    class: "K3B__C-bettingList"
}
  , bT = ["onClick"]
  , _T = {
    key: 1,
    class: ""
}
  , vT = {
    key: 2,
    class: "K3B__C-odds-rate"
}
  , kT = {
    key: 3,
    class: "K3B__C-odds-rate"
}
  , hT = {
    key: 4,
    class: "K3B__C-odds-rate"
}
  , fT = V({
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
        const r = s
          , {t: p} = vt()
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
          , l = k => {
            switch (k) {
            case "A":
                return p("k3Big");
            case "B":
                return p("k3Small");
            case "C":
                return p("k3Odd");
            case "D":
                return p("k3Even");
            default:
                return k
            }
        }
          , c = (k, $) => {
            $ < 16 ? b.value[$].chack ? m(k, $) : (r.betnumList.push(k.num),
            b.value[$].chack = !0) : g(k, $),
            r.betnumList.length > 0 ? o("showP", !0) : o("showP", !1),
            o("upAll")
        }
          , g = (k, $) => {
            switch ($) {
            case 16:
                d(k, $, 17);
                break;
            case 17:
                d(k, $, 16);
                break;
            case 18:
                d(k, $, 19);
                break;
            case 19:
                d(k, $, 18);
                break
            }
        }
          , d = (k, $, L) => {
            b.value[L].chack && m(b.value[L], L),
            b.value[$].chack ? m(k, $) : (r.betnumList.push(k.num),
            b.value[$].chack = !0)
        }
          , m = (k, $) => {
            b.value[$].chack = !1;
            let L = r.betnumList.indexOf(k.num);
            L > -1 && r.betnumList.splice(L, 1)
        }
        ;
        return i({
            clearList: () => {
                b.value = b.value.map(k => (k.chack = !1,
                k))
            }
        }),
        (k, $) => (n(),
        a("div", mT, [(n(!0),
        a(S, null, B(b.value, (L, f) => (n(),
        a("div", {
            class: R("num num" + L.num),
            key: f,
            onClick: T => c(L, f)
        }, [f < 16 ? (n(),
        a("div", {
            key: 0,
            class: R(f % 2 == 0 ? "ball rball" : "ball gball")
        }, [t("div", {
            class: R("K3B__C-odds-bet num" + L.num)
        }, e(l(L.num)), 3)], 2)) : (n(),
        a("div", _T, e(l(L.num)), 1)), f < 16 ? (n(),
        a("div", vT, e(r.OddsList[f] && (r.OddsList[f].playRate || r.OddsList[f].playRate_Original)) + "X ", 1)) : f < 18 ? (n(),
        a("div", kT, e(r.OddsList[16] && (r.OddsList[16].playRate || r.OddsList[16].playRate_Original)) + "X ", 1)) : (n(),
        a("div", hT, e(r.OddsList[17] && (r.OddsList[17].playRate || r.OddsList[17].playRate_Original)) + "X ", 1))], 10, bT))), 128))]))
    }
});
const yT = F(fT, [["__scopeId", "data-v-ed0c8e79"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/Home/AllLotteryGames/K3/Betting1.vue"]])
  , $T = {
    class: "K3B__C-betting2"
}
  , TT = {
    class: "K3B__C-betting2-tip1"
}
  , CT = {
    key: 0
}
  , wT = {
    class: "K3B__C-betting2-line1 mb30"
}
  , LT = ["onClick"]
  , NT = {
    class: "K3B__C-betting2-tip1"
}
  , zT = {
    key: 0
}
  , IT = {
    class: "K3B__C-betting2-line2"
}
  , xT = ["onClick"]
  , ST = {
    class: ""
}
  , GT = {
    class: "K3B__C-betting2-line3"
}
  , RT = ["onClick"]
  , BT = {
    class: ""
}
  , MT = V({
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
          , r = (l, c, g) => {
            let d = l.num
              , m = l.num + "" + l.num;
            if (g == 1)
                if (o.numList[c].chackOne) {
                    o.numList[c].chackOne = !1;
                    let _ = o.numTow.indexOf(m);
                    _ > -1 && o.numTow.splice(_, 1)
                } else {
                    o.numList[c].chackOne = !0,
                    o.numList[c].chackTow = !1;
                    let _ = o.numOne.indexOf(d);
                    _ > -1 && o.numOne.splice(_, 1),
                    o.numTow.push(m)
                }
            else if (o.numList[c].chackTow) {
                o.numList[c].chackTow = !1;
                let _ = o.numOne.indexOf(d);
                _ > -1 && o.numOne.splice(_, 1)
            } else {
                o.numList[c].chackTow = !0,
                o.numList[c].chackOne = !1;
                let _ = o.numTow.indexOf(m);
                _ > -1 && o.numTow.splice(_, 1),
                o.numOne.push(d)
            }
            i("selectNum"),
            o.numTow.length > 0 && o.numOne.length > 0 || o.betnumList.length > 0 ? i("showP", !0) : i("showP", !1)
        }
          , p = (l, c) => {
            let g = l.num + "" + l.num;
            if (o.numList[c].chack) {
                o.numList[c].chack = !1;
                let d = o.betnumList.indexOf(g);
                d > -1 && o.betnumList.splice(d, 1)
            } else
                o.betnumList.push(g),
                o.betnumList.sort(),
                o.numList[c].chack = !0;
            o.numChack || o.betnumList.length > 0 || o.numTow.length > 0 && o.numOne.length > 0 ? i("showP", !0) : i("showP", !1)
        }
          , b = (l, c) => {
            i("onQuestion", l, c)
        }
        ;
        return Ct( () => {}
        ),
        (l, c) => {
            const g = W("van-icon");
            return n(),
            a("div", $T, [t("div", TT, [q(e(l.$t("k3bet2Desc1")), 1), l.OddsList[20] ? (n(),
            a("span", CT, "(" + e(l.OddsList[20].playRate ? l.OddsList[20].playRate : l.OddsList[20].playRate_Original) + ")", 1)) : y("v-if", !0), N(g, {
                onClick: c[0] || (c[0] = d => b(l.$t("k3bet2Desc2"), [5, 5])),
                class: "icon",
                color: "#FA574A",
                size: "16",
                name: "question"
            })]), t("div", wT, [(n(!0),
            a(S, null, B(l.numList, (d, m) => (n(),
            a("div", {
                class: R({
                    active: d.chack
                }),
                key: m,
                onClick: _ => p(d, m)
            }, [t("div", null, e(d.num) + e(d.num), 1)], 10, LT))), 128))]), t("div", NT, [q(e(l.$t("k3bet2Desc3")), 1), l.OddsList[19] ? (n(),
            a("span", zT, "(" + e(l.OddsList[19].playRate ? l.OddsList[19].playRate : l.OddsList[19].playRate_Original) + ")", 1)) : y("v-if", !0), N(g, {
                onClick: c[1] || (c[1] = d => b(l.$t("k3bet2Desc4"), [6, 1, 6])),
                class: "icon",
                color: "#FA574A",
                size: "16",
                name: "question"
            })]), t("div", IT, [(n(!0),
            a(S, null, B(l.numList, (d, m) => (n(),
            a("div", {
                class: R({
                    active: d.chackOne
                }),
                key: m,
                onClick: _ => r(d, m, 1)
            }, [t("div", ST, e(d.num) + e(d.num), 1)], 10, xT))), 128))]), t("div", GT, [(n(!0),
            a(S, null, B(l.numList, (d, m) => (n(),
            a("div", {
                class: R({
                    active: d.chackTow
                }),
                key: m,
                onClick: _ => r(d, m, 2)
            }, [t("div", BT, e(d.num), 1)], 10, RT))), 128))])])
        }
    }
});
const AT = F(MT, [["__scopeId", "data-v-5c28a69e"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/Home/AllLotteryGames/K3/Betting2.vue"]])
  , PT = {
    class: "K3B__C-betting3"
}
  , DT = {
    class: "K3B__C-betting3-tip1"
}
  , OT = {
    key: 0
}
  , qT = {
    class: "K3B__C-betting3-line1 mb30"
}
  , jT = ["onClick"]
  , HT = {
    class: "K3B__C-betting3-tip1"
}
  , WT = {
    key: 0
}
  , ET = V({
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
          , r = (l, c) => {
            let g = l.num + "" + l.num + l.num;
            if (o.numList[c].chack) {
                o.numList[c].chack = !1;
                let d = o.betnumList.indexOf(g);
                d > -1 && o.betnumList.splice(d, 1)
            } else
                o.betnumList.push(g),
                o.betnumList.sort(),
                o.numList[c].chack = !0;
            o.numChack || o.betnumList.length > 0 || o.numTow.length > 0 && o.numOne.length > 0 ? i("showP", !0) : i("showP", !1)
        }
          , p = () => {
            i("cNumChack"),
            ie( () => {
                o.numChack || o.betnumList.length > 0 || o.numTow.length > 1 || o.numOne.length > 2 ? i("showP", !0) : i("showP", !1)
            }
            )
        }
          , b = (l, c) => {
            i("onQuestion", l, c)
        }
        ;
        return Ct( () => {}
        ),
        (l, c) => {
            const g = W("van-icon");
            return n(),
            a("div", PT, [t("div", DT, [q(e(l.$t("k3bet3Desc1")) + " ", 1), l.OddsList[21] ? (n(),
            a("span", OT, "(" + e(l.OddsList[21].playRate ? l.OddsList[21].playRate : l.OddsList[21].playRate_Original) + ")", 1)) : y("v-if", !0), N(g, {
                onClick: c[0] || (c[0] = d => b(l.$t("k3bet3Desc2"), [6, 6, 6])),
                class: "icon",
                color: "#FA574A",
                size: "16",
                name: "question"
            })]), t("div", qT, [(n(!0),
            a(S, null, B(l.numList, (d, m) => (n(),
            a("div", {
                class: R({
                    active: d.chack
                }),
                key: m,
                onClick: _ => r(d, m)
            }, [t("div", null, e(d.num) + e(d.num) + e(d.num), 1)], 10, jT))), 128))]), t("div", HT, [q(e(l.$t("k3bet3Desc3")) + " ", 1), l.OddsList[22] ? (n(),
            a("span", WT, "(" + e(l.OddsList[22].playRate ? l.OddsList[22].playRate : l.OddsList[22].playRate_Original) + ")", 1)) : y("v-if", !0), N(g, {
                onClick: c[1] || (c[1] = d => b(l.$t("k3bet3Desc5"), [7, 7, 7])),
                class: "icon",
                color: "#FA574A",
                size: "16",
                name: "question"
            })]), t("div", {
                class: R(["K3B__C-betting3-btn", {
                    active: o.numChack
                }]),
                onClick: p
            }, e(l.$t("k3bet3Desc4")), 3)])
        }
    }
});
const FT = F(ET, [["__scopeId", "data-v-3deb049d"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/Home/AllLotteryGames/K3/Betting3.vue"]])
  , VT = {
    class: "K3B__C-betting4"
}
  , UT = {
    class: "K3B__C-betting4-tip1"
}
  , KT = {
    key: 0
}
  , XT = {
    class: "K3B__C-betting4-line1 mb30"
}
  , QT = ["onClick"]
  , ZT = {
    class: "K3B__C-betting4-tip1"
}
  , YT = {
    key: 0
}
  , JT = {
    class: "K3B__C-betting4-tip1"
}
  , t4 = {
    key: 0
}
  , e4 = {
    class: "K3B__C-betting4-line1"
}
  , i4 = ["onClick"]
  , n4 = V({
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
          , r = (l, c, g) => {
            if (g == 1)
                if (o.numList[c].chackOne) {
                    o.numList[c].chackOne = !1;
                    var d = o.numOne.indexOf(l.num);
                    d > -1 && o.numOne.splice(d, 1)
                } else
                    o.numList[c].chackOne = !0,
                    o.numOne.push(l.num),
                    o.numOne.sort();
            else if (o.numList[c].chackTow) {
                o.numList[c].chackTow = !1;
                var c = o.numTow.indexOf(l.num);
                c > -1 && o.numTow.splice(c, 1)
            } else
                o.numList[c].chackTow = !0,
                o.numTow.push(l.num),
                o.numTow.sort();
            o.numChack || o.numTow.length > 1 || o.numOne.length > 2 ? i("showP", !0) : i("showP", !1)
        }
          , p = (l, c) => {
            i("onQuestion", l, c)
        }
          , b = () => {
            i("cNumChack"),
            ie( () => {
                o.numChack || o.betnumList.length > 0 || o.numTow.length > 1 || o.numOne.length > 2 ? i("showP", !0) : i("showP", !1)
            }
            )
        }
        ;
        return Ct( () => {}
        ),
        (l, c) => {
            const g = W("van-icon");
            return n(),
            a("div", VT, [t("div", UT, [q(e(l.$t("k3bet4Desc1")) + " ", 1), l.OddsList[23] ? (n(),
            a("span", KT, "(" + e(l.OddsList[23].playRate ? l.OddsList[23].playRate : l.OddsList[23].playRate_Original) + ")", 1)) : y("v-if", !0), N(g, {
                onClick: c[0] || (c[0] = d => p(l.$t("k3bet4Desc2"), [1, 2, 4])),
                class: "icon",
                color: "#FA574A",
                size: "16",
                name: "question"
            })]), t("div", XT, [(n(!0),
            a(S, null, B(l.numList, (d, m) => (n(),
            a("div", {
                class: R({
                    active: d.chackOne
                }),
                key: m,
                onClick: _ => r(d, m, 1)
            }, [t("div", null, e(d.num), 1)], 10, QT))), 128))]), t("div", ZT, [q(e(l.$t("k3bet4Desc3")) + " ", 1), l.OddsList[24] ? (n(),
            a("span", YT, "(" + e(l.OddsList[24].playRate ? l.OddsList[24].playRate : l.OddsList[24].playRate_Original) + ")", 1)) : y("v-if", !0), N(g, {
                onClick: c[1] || (c[1] = d => p(l.$t("k3bet4Desc4"), [1, 2, 3])),
                class: "icon",
                color: "#FA574A",
                size: "16",
                name: "question"
            })]), t("div", {
                class: R(["K3B__C-betting4-btn", {
                    active: l.numChack
                }]),
                onClick: b
            }, e(l.$t("betPopDesc7")), 3), t("div", JT, [q(e(l.$t("k3bet4Desc5")) + " ", 1), l.OddsList[18] ? (n(),
            a("span", t4, "(" + e(l.OddsList[18].playRate ? l.OddsList[18].playRate : l.OddsList[18].playRate_Original) + ")", 1)) : y("v-if", !0), N(g, {
                onClick: c[2] || (c[2] = d => p(l.$t("k3bet4Desc6"), [1, 2])),
                class: "icon",
                color: "#FA574A",
                size: "16",
                name: "question"
            })]), t("div", e4, [(n(!0),
            a(S, null, B(l.numList, (d, m) => (n(),
            a("div", {
                class: R({
                    active: d.chackTow
                }),
                key: m,
                onClick: _ => r(d, m, 2)
            }, [t("div", null, e(d.num), 1)], 10, i4))), 128))])])
        }
    }
});
const a4 = F(n4, [["__scopeId", "data-v-bcf2c3f9"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/Home/AllLotteryGames/K3/Betting4.vue"]])
  , o4 = s => (It("data-v-5f002ad4"),
s = s(),
xt(),
s)
  , s4 = {
    class: "Betting__Popup-body"
}
  , l4 = {
    key: 0,
    class: "Betting__Popup-type1"
}
  , c4 = {
    class: "title"
}
  , r4 = {
    class: "list"
}
  , u4 = {
    key: 0,
    class: "Betting__Popup-type2"
}
  , d4 = {
    class: "title"
}
  , p4 = {
    class: "list"
}
  , g4 = {
    key: 1,
    class: "Betting__Popup-type2"
}
  , m4 = {
    class: "title"
}
  , b4 = {
    class: "list"
}
  , _4 = ["innerHTML"]
  , v4 = {
    key: 0,
    class: "Betting__Popup-type2"
}
  , k4 = {
    class: "title"
}
  , h4 = {
    class: "list"
}
  , f4 = {
    key: 1,
    class: "title"
}
  , y4 = {
    key: 2,
    class: "Betting__Popup-type2-r"
}
  , $4 = {
    key: 0,
    class: "Betting__Popup-type2"
}
  , T4 = {
    class: "title"
}
  , C4 = {
    class: "list"
}
  , w4 = {
    key: 1,
    class: "title"
}
  , L4 = {
    key: 2,
    class: "Betting__Popup-type2-r"
}
  , N4 = {
    key: 3,
    class: "Betting__Popup-type2"
}
  , z4 = {
    class: "title"
}
  , I4 = {
    class: "list"
}
  , x4 = {
    class: "Betting__Popup-body-line"
}
  , S4 = {
    class: "Betting__Popup-body-line-list"
}
  , G4 = ["onClick"]
  , R4 = {
    class: "Betting__Popup-body-line"
}
  , B4 = {
    class: "Betting__Popup-body-line-btnL"
}
  , M4 = {
    class: "Betting__Popup-body-line"
}
  , A4 = o4( () => t("div", null, null, -1))
  , P4 = {
    class: "Betting__Popup-body-line-list"
}
  , D4 = ["onClick"]
  , O4 = {
    class: "Betting__Popup-body-line"
}
  , q4 = {
    class: "Betting__Popup-foot"
}
  , j4 = {
    class: "Betting__Popup-foot-s bgcolor"
}
  , H4 = {
    class: "Betting__Popup-PreSale"
}
  , W4 = {
    class: "Betting__Popup-PreSale-head"
}
  , E4 = {
    class: "Betting__Popup-PreSale-body"
}
  , F4 = {
    class: "Betting__Popup-PreSale-foot"
}
  , V4 = V({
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
        const r = s
          , {t: p} = vt()
          , b = v(!1)
          , l = v(!0)
          , c = Q( () => r.currentGame.betMultiple.split("|"));
        Mt( () => r.bettingPopupShow, () => {
            g.value.coin = Number(r.betTypeList[0]),
            g.value.count = c.value[0]
        }
        );
        const g = v({
            coin: 0,
            count: c.value[0],
            allCoin: 0,
            gametype: 0,
            typeid: 1,
            issuenumber: "",
            selecttype: "1"
        });
        Mt( () => c, () => {
            g.value.count = c.value[0]
        }
        , {
            deep: !0,
            immediate: !0
        });
        let d = Q({
            get() {
                return C(),
                r.bettingPopupShow || !1
            },
            set(z) {
                o("update:bettingPopupShow", z)
            }
        });
        const m = z => {
            switch (z) {
            case 1:
                g.value.count > 1 && (g.value.count--,
                C());
                break;
            case 2:
                g.value.count++,
                C();
                break
            }
        }
          , _ = z => {
            z > 0 && (g.value.count = parseInt(z),
            C())
        }
          , k = z => {
            g.value.count = z,
            C()
        }
          , $ = z => {
            g.value.coin = z,
            C()
        }
          , L = () => {
            b.value = !1,
            l.value = !0
        }
          , f = async () => {
            if (!l.value) {
                he(p("agreePresaleRules"));
                return
            }
            let {coin: z, count: G, selecttype: M} = g.value;
            if (G == 0)
                return Pt(p("bteNoCount"));
            let A = null
              , P = r.betnumList;
            if (r.actNav === 0 && r.betnumList.length) {
                A = T(r.betnumList),
                P.sort();
                for (let X = 0; P.length > X; X++)
                    P[X] == "A" && (P[X] = "H"),
                    P[X] == "B" && (P[X] = "L"),
                    P[X] == "C" && (P[X] = "O"),
                    P[X] == "D" && (P[X] = "E");
                M = P.join(",")
            } else if (r.actNav == 1) {
                let X = []
                  , at = ""
                  , ct = "";
                if (P.length > 0) {
                    let it = [];
                    for (let ot = 0; P.length > ot; ot++) {
                        let Y = "|" + P[ot] + "|";
                        it.push(Y)
                    }
                    ct = it.join(","),
                    X.push(6)
                }
                if (r.numTowList.length > 0) {
                    let it = []
                      , ot = [];
                    for (let Y = 0; r.numOne.length > Y; Y++) {
                        let dt = ":" + r.numOne[Y] + ":";
                        it.push(dt),
                        it = it.sort()
                    }
                    for (let Y = 0; r.numTow.length > Y; Y++) {
                        let dt = ":" + r.numTow[Y] + ":";
                        ot.push(dt),
                        ot = ot.sort()
                    }
                    at = ot.join(",") + "," + it.join(","),
                    X.push(5)
                }
                X = X.sort( (it, ot) => it - ot),
                A = X.join(","),
                at && (M = at),
                ct && (M = ct),
                at && ct && (M = at + "," + ct)
            } else if (r.actNav == 2) {
                let X = []
                  , at = ""
                  , ct = "";
                if (P.length > 0) {
                    let it = [];
                    for (let ot = 0; P.length > ot; ot++) {
                        let Y = "|" + P[ot] + "|";
                        it.push(Y),
                        it = it.sort()
                    }
                    at = it.join(","),
                    X.push(7)
                }
                r.numChack && (ct = "|AAA|",
                X.push(8)),
                X = X.sort( (it, ot) => it - ot),
                A = X.join(","),
                at && (M = at),
                ct && (M = ct),
                at && ct && (M = at + "," + ct)
            } else if (r.actNav == 3) {
                let X = []
                  , at = ""
                  , ct = ""
                  , it = "";
                if (r.numOne.length > 2) {
                    let ot = [];
                    for (let Y = 0; r.numOne.length > Y; Y++) {
                        let dt = "|" + r.numOne[Y] + "|";
                        ot.push(dt),
                        ot = ot.sort()
                    }
                    at = ot.join(","),
                    X.push(9)
                }
                if (r.numChack && (ct = "|ABC|",
                X.push(10)),
                r.numTow.length > 1) {
                    let ot = [];
                    for (let Y = 0; r.numTow.length > Y; Y++) {
                        let dt = "." + r.numTow[Y] + ".";
                        ot.push(dt),
                        ot = ot.sort()
                    }
                    it = ot.join(","),
                    X.push(4)
                }
                X = X.sort( (ot, Y) => ot - Y),
                A = X.join(","),
                it && (M = it),
                at && (M = at),
                ct && (M = ct),
                at && ct && (M = at + "," + ct),
                it && at && (M = it + "," + at),
                it && ct && (M = it + "," + ct),
                it && at && ct && (M = it + "," + at + "," + ct)
            }
            const H = await st(fa({
                amount: z,
                betCount: Number(G),
                gameType: A,
                selectType: M,
                typeId: r.currentGame.typeID,
                issuenumber: r.currentInfo.gameNo
            }));
            (H == null ? void 0 : H.code) === 0 ? (he(p("code" + (H == null ? void 0 : H.msgCode))),
            o("submitBetting", r.currentInfo.gameNo)) : o("clearBetting")
        }
          , T = z => {
            let G = [];
            for (let M = 0; z.length > M; M++) {
                if (z[M] == "3" || z[M] == "4" || z[M] == "5" || z[M] == "6" || z[M] == "7" || z[M] == "8" || z[M] == "9" || z[M] == "10" || z[M] == "11" || z[M] == "12" || z[M] == "13" || z[M] == "14" || z[M] == "15" || z[M] == "16" || z[M] == "17" || z[M] == "18") {
                    G.push(1);
                    continue
                }
                if (z[M] == "A" || z[M] == "B") {
                    G.push(2);
                    continue
                }
                if (z[M] == "C" || z[M] == "D") {
                    G.push(3);
                    continue
                }
            }
            return G = G.sort(function(M, A) {
                return M - A
            }),
            [...new Set(G)].join(",")
        }
          , C = () => {
            const z = r.betnumList.length + h() + (r.numChack ? 1 : 0) + I(r.numOne, 3) + I(r.numTow);
            g.value.allCoin = g.value.coin * g.value.count * z
        }
          , h = () => {
            const z = r.numTowList.length;
            return z && r.numTowList[0].split("|")[1].split(",").length * z
        }
          , I = (z, G=2) => {
            if (r.actNav != 3)
                return 0;
            function M(P) {
                let H = 1;
                for (let X = 2; X <= P; X++)
                    H *= X;
                return H
            }
            const A = z.length;
            return A < G ? 0 : M(A) / (M(G) * M(A - G))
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
            let G = z.split("|")
              , M = "";
            return G.forEach(A => {
                M += `<div>${A}</div>`
            }
            ),
            M
        }
        ;
        return i({
            setAllCoin: C
        }),
        (z, G) => {
            const M = W("van-field")
              , A = W("van-popup")
              , P = Dt("throttle-click");
            return n(),
            a(S, null, [y(" 投注内容 begin "), N(A, {
                show: u(d),
                "onUpdate:show": G[6] || (G[6] = H => re(d) ? d.value = H : d = H),
                position: "bottom",
                style: {
                    "box-shadow": "0px -18px 40px rgba(37, 37, 60, 0.26)"
                },
                round: !0,
                overlay: !1,
                "close-on-click-overlay": !1,
                "lock-scroll": !1
            }, {
                default: D( () => [t("div", s4, [z.actNav === 0 && z.betnumList.length ? (n(),
                a("div", l4, [t("p", c4, e(z.$t("betPopDesc1")), 1), t("div", r4, [(n(!0),
                a(S, null, B(z.betnumList, (H, X) => (n(),
                a("div", {
                    class: R(H % 2 === 0 ? "green" : "red num" + H),
                    key: X
                }, e(w(H)), 3))), 128))])])) : y("v-if", !0), z.actNav === 1 ? (n(),
                a(S, {
                    key: 1
                }, [z.betnumList.length ? (n(),
                a("div", u4, [t("p", d4, e(z.$t("betPopDesc2")), 1), t("div", p4, [(n(!0),
                a(S, null, B(z.betnumList, (H, X) => (n(),
                a("div", {
                    key: X,
                    class: "Betting__Popup-type2-d"
                }, e(w(H)), 1))), 128))])])) : y("v-if", !0), z.numTowList.length ? (n(),
                a("div", g4, [t("p", m4, e(z.$t("betPopDesc3")), 1), t("div", b4, [(n(!0),
                a(S, null, B(z.numTowList, (H, X) => (n(),
                a("div", {
                    key: X,
                    class: "Betting__Popup-type2-o",
                    innerHTML: x(H)
                }, null, 8, _4))), 128))])])) : y("v-if", !0)], 64)) : y("v-if", !0), z.actNav === 2 ? (n(),
                a(S, {
                    key: 2
                }, [z.betnumList.length ? (n(),
                a("div", v4, [t("p", k4, e(z.$t("betPopDesc4")), 1), t("div", h4, [(n(!0),
                a(S, null, B(z.betnumList, (H, X) => (n(),
                a("div", {
                    key: X,
                    class: "Betting__Popup-type2-d"
                }, e(w(H)), 1))), 128))])])) : y("v-if", !0), z.numChack ? (n(),
                a("p", f4, e(z.$t("betPopDesc5")), 1)) : y("v-if", !0), z.numChack ? (n(),
                a("div", y4, e(z.$t("k3bet3Desc4")), 1)) : y("v-if", !0)], 64)) : y("v-if", !0), z.actNav === 3 ? (n(),
                a(S, {
                    key: 3
                }, [z.numOne.length > 2 ? (n(),
                a("div", $4, [t("p", T4, e(z.$t("betPopDesc6")), 1), t("div", C4, [(n(!0),
                a(S, null, B(z.numOne, (H, X) => (n(),
                a("div", {
                    key: X,
                    class: "Betting__Popup-type2-d"
                }, e(w(H)), 1))), 128))])])) : y("v-if", !0), z.numChack ? (n(),
                a("p", w4, e(z.$t("betPopDesc7")), 1)) : y("v-if", !0), z.numChack ? (n(),
                a("div", L4, e(z.$t("betPopDesc7")), 1)) : y("v-if", !0), z.numTow.length > 1 ? (n(),
                a("div", N4, [t("p", z4, e(z.$t("betPopDesc8")), 1), t("div", I4, [(n(!0),
                a(S, null, B(z.numTow, (H, X) => (n(),
                a("div", {
                    key: X,
                    class: "Betting__Popup-type2-d"
                }, e(w(H)), 1))), 128))])])) : y("v-if", !0)], 64)) : y("v-if", !0), t("div", x4, [q(e(u(p)("amount")) + " ", 1), t("div", S4, [(n(!0),
                a(S, null, B(z.betTypeList, (H, X) => (n(),
                a("div", {
                    key: X,
                    class: R(["Betting__Popup-body-line-item", {
                        bgcolor: g.value.coin == H
                    }]),
                    onClick: at => $(H)
                }, e(H), 11, G4))), 128))])]), t("div", R4, [q(e(u(p)("numbers")) + " ", 1), t("div", B4, [t("div", {
                    class: R(["Betting__Popup-btn", {
                        bgcolor: g.value.count > 0
                    }]),
                    onClick: G[0] || (G[0] = H => m(1))
                }, "-", 2), N(M, {
                    class: "Betting__Popup-input",
                    modelValue: g.value.count,
                    "onUpdate:modelValue": G[1] || (G[1] = H => g.value.count = H),
                    type: "digit",
                    maxlength: 4,
                    onInput: _
                }, null, 8, ["modelValue"]), t("div", {
                    class: "Betting__Popup-btn bgcolor",
                    onClick: G[2] || (G[2] = H => m(2))
                }, "+")])]), t("div", M4, [A4, t("div", P4, [(n(!0),
                a(S, null, B(c.value, (H, X) => (n(),
                a("div", {
                    key: X,
                    class: R(["Betting__Popup-body-line-item", {
                        bgcolor: g.value.count == H
                    }]),
                    onClick: at => k(H)
                }, " X" + e(H), 11, D4))), 128))])]), t("div", O4, [t("span", {
                    class: R(["Betting__Popup-agree", {
                        active: l.value
                    }]),
                    onClick: G[3] || (G[3] = H => l.value = !l.value)
                }, e(u(p)("agree")), 3), t("span", {
                    onClick: G[4] || (G[4] = H => b.value = !0),
                    class: "Betting__Popup-preSaleShow"
                }, e(u(p)("presaleRules")), 1)])]), t("div", q4, [t("div", {
                    class: "Betting__Popup-foot-c",
                    onClick: G[5] || (G[5] = H => o("clearBetting"))
                }, e(u(p)("cancel")), 1), gt((n(),
                a("div", j4, [q(e(u(p)("totalAmount")) + " " + e(u(Lt)(g.value.allCoin || 0)), 1)])), [[P, {
                    handler: f,
                    wait: 2e3
                }]])])]),
                _: 1
            }, 8, ["show"]), y(" 规则弹层 begin"), N(A, {
                show: b.value,
                "onUpdate:show": G[7] || (G[7] = H => b.value = H),
                "close-on-click-overlay": !1,
                round: ""
            }, {
                default: D( () => [t("div", H4, [t("div", W4, e(u(p)("presaleRules")), 1), t("div", E4, e(z.$t("betPopTXT")), 1), t("div", F4, [t("div", {
                    class: "Betting__Popup-PreSale-foot-btn",
                    onClick: L
                }, e(u(p)("iKonw")), 1)])])]),
                _: 1
            }, 8, ["show"])], 64)
        }
    }
});
const U4 = F(V4, [["__scopeId", "data-v-5f002ad4"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/Home/AllLotteryGames/K3/BettingPopup.vue"]])
  , K4 = {
    class: "K3B__C"
}
  , X4 = {
    class: "K3B__C-mark"
}
  , Q4 = {
    class: "K3B__C-nav"
}
  , Z4 = ["onClick"]
  , Y4 = {
    class: "qpopup-box"
}
  , J4 = {
    class: "qpopup-box-list"
}
  , tC = {
    class: "qpopup-box-txt"
}
  , eC = V({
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
        const r = s
          , {t: p} = vt()
          , b = {
            bt1: yT,
            bt2: AT,
            bt3: FT,
            bt4: a4
        }
          , l = v()
          , c = v()
          , g = v([])
          , d = v(0)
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
          , k = v([])
          , $ = v([])
          , L = v([])
          , f = v(!1)
          , T = v([])
          , C = v(!1)
          , h = Q( () => (r.currentInfo.passTime < r.ProhibitBuyTime && w(),
        r.currentInfo.passTime < r.ProhibitBuyTime))
          , I = Q( () => r.currentGame.scope ? r.currentGame.scope.split("|").map(it => Number(it)) : [])
          , w = () => {
            C.value = !1,
            x()
        }
          , x = () => {
            c.value.clearList && c.value.clearList(),
            k.value = [],
            $.value = [],
            L.value = [],
            f.value = !1,
            T.value = [],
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
            const it = await st(ws());
            g.value = (it == null ? void 0 : it.data) || []
        }
          , G = () => {
            l.value.setAllCoin()
        }
          , M = it => {
            d.value = it,
            C.value = !1,
            x()
        }
          , A = () => {
            let it = [];
            for (let ot = 0; $.value.length > ot; ot++) {
                let Y = $.value[ot]
                  , dt = [];
                for (let Rt = 0; L.value.length > Rt; Rt++)
                    dt.push(L.value[Rt]);
                if (dt.length > 0) {
                    let Rt = dt.sort().join(",");
                    it.push(Y + "|" + Rt)
                }
            }
            T.value = it.sort()
        }
          , P = async it => {
            o("betting", it),
            C.value = !1,
            x()
        }
          , H = v(!1)
          , X = v([])
          , at = v("")
          , ct = (it, ot) => {
            at.value = it,
            X.value = ot,
            H.value = !0
        }
        ;
        return Ct( () => {
            z()
        }
        ),
        i({
            bettingPopupShow: C
        }),
        (it, ot) => {
            const Y = W("van-popup");
            return n(),
            a("div", K4, [gt(t("div", X4, [t("div", null, e(r.currentInfo.time3 || "0"), 1), t("div", null, e(r.currentInfo.time4 || "0"), 1)], 512), [[Zt, h.value]]), t("div", Q4, [(n(!0),
            a(S, null, B(m.value, (dt, Rt) => (n(),
            a("div", {
                key: Rt,
                class: R({
                    active: d.value == Rt
                }),
                onClick: Ot => M(Rt)
            }, e(dt.name), 11, Z4))), 128))]), (n(),
            J(We(b[m.value[d.value].comp]), {
                ref_key: "BetRef",
                ref: c,
                OddsList: g.value,
                numList: _.value,
                numTow: $.value,
                numOne: L.value,
                numChack: f.value,
                betnumList: k.value,
                onSelectNum: A,
                onShowP: ot[0] || (ot[0] = dt => C.value = dt),
                onUpAll: G,
                onCNumChack: ot[1] || (ot[1] = dt => f.value = !f.value),
                onOnQuestion: ct
            }, null, 40, ["OddsList", "numList", "numTow", "numOne", "numChack", "betnumList"])), N(U4, {
                ref_key: "betPopupRef",
                ref: l,
                currentInfo: r.currentInfo,
                bettingPopupShow: C.value,
                numTow: $.value,
                numOne: L.value,
                betTypeList: I.value,
                numTowList: T.value,
                currentGame: s.currentGame,
                actNav: d.value,
                betnumList: k.value,
                numChack: f.value,
                onClearBetting: w,
                onSubmitBetting: P
            }, null, 8, ["currentInfo", "bettingPopupShow", "numTow", "numOne", "betTypeList", "numTowList", "currentGame", "actNav", "betnumList", "numChack"]), y(" 玩法提示 "), N(Y, {
                class: "qpopup",
                show: H.value,
                "onUpdate:show": ot[2] || (ot[2] = dt => H.value = dt),
                "close-on-click-overlay": !1,
                closeable: "",
                "close-icon": "close",
                "close-icon-position": "bottom-left",
                round: ""
            }, {
                default: D( () => [t("div", Y4, [t("div", J4, [(n(!0),
                a(S, null, B(X.value, (dt, Rt) => (n(),
                a("div", {
                    class: R("num num" + dt),
                    key: Rt
                }, null, 2))), 128))]), t("div", tC, e(at.value), 1)])]),
                _: 1
            }, 8, ["show"])])
        }
    }
});
const iC = F(eC, [["__scopeId", "data-v-8a4509d7"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/Home/AllLotteryGames/K3/Betting.vue"]])
  , nC = {
    class: "GameRecord__C"
}
  , aC = {
    class: "GameRecord__C-head"
}
  , oC = {
    class: "GameRecord__C-body"
}
  , sC = {
    class: "GameRecord__C-body-premium"
}
  , lC = {
    key: 1,
    class: "GameRecord__C-body-empty"
}
  , cC = {
    key: 0,
    class: "GameRecord__C-foot"
}
  , rC = {
    class: "GameRecord__C-foot-page"
}
  , uC = V({
    __name: "GameRecord",
    props: {
        typeid: {
            type: Number,
            required: !0
        }
    },
    setup(s, {expose: i}) {
        const o = s
          , r = v([])
          , p = v(4)
          , b = v(10)
          , l = v(1)
          , c = () => {
            l.value--,
            d()
        }
          , g = () => {
            l.value++,
            d()
        }
          , d = async (m=!1) => {
            if (o.typeid == null)
                return;
            m && (l.value = 1);
            const [_,k] = await ne(vn({
                pageSize: b.value,
                pageNo: l.value,
                typeId: o.typeid
            }));
            r.value = k.list || [],
            p.value = k.totalPage
        }
        ;
        return i({
            getData: d
        }),
        fe( () => {
            d()
        }
        ),
        (m, _) => {
            const k = W("van-col")
              , $ = W("van-row")
              , L = W("van-icon");
            return n(),
            a("div", nC, [t("div", aC, [N($, null, {
                default: D( () => [N(k, {
                    span: "10"
                }, {
                    default: D( () => [q(e(m.$t("gameRecordNum")), 1)]),
                    _: 1
                }), N(k, {
                    span: "4"
                }, {
                    default: D( () => [q(e(m.$t("gameRecordTotal")), 1)]),
                    _: 1
                }), N(k, {
                    span: "10"
                }, {
                    default: D( () => [q(e(m.$t("gameRecordResult")), 1)]),
                    _: 1
                })]),
                _: 1
            })]), t("div", oC, [r.value.length ? (n(!0),
            a(S, {
                key: 0
            }, B(r.value, (f, T) => (n(),
            J($, {
                key: T
            }, {
                default: D( () => [N(k, {
                    span: "10"
                }, {
                    default: D( () => [q(e(f.issueNumber), 1)]),
                    _: 2
                }, 1024), N(k, {
                    span: "1"
                }, {
                    default: D( () => [t("span", null, e(f.sumCount), 1)]),
                    _: 2
                }, 1024), N(k, {
                    span: "3"
                }, {
                    default: D( () => [t("span", null, e(f.sumCount > 10 ? m.$t("big") : m.$t("small")), 1)]),
                    _: 2
                }, 1024), N(k, {
                    span: "3"
                }, {
                    default: D( () => [t("span", null, e(f.sumCount % 2 ? m.$t("k3Odd") : m.$t("k3Even")), 1)]),
                    _: 2
                }, 1024), N(k, {
                    span: "6"
                }, {
                    default: D( () => [t("div", sC, [(n(!0),
                    a(S, null, B(f.premium, (C, h) => (n(),
                    a("div", {
                        key: h,
                        class: R("n" + C)
                    }, null, 2))), 128))])]),
                    _: 2
                }, 1024)]),
                _: 2
            }, 1024))), 128)) : (n(),
            a("div", lC, [N(ge)]))]), r.value.length ? (n(),
            a("div", cC, [t("div", {
                class: R(["GameRecord__C-foot-previous", {
                    disabled: l.value <= 1
                }]),
                onClick: c
            }, [N(L, {
                name: "arrow-left",
                class: "GameRecord__C-icon",
                size: "20"
            })], 2), t("div", rC, e(l.value) + "/" + e(p.value), 1), t("div", {
                class: R(["GameRecord__C-foot-next", {
                    disabled: l.value >= p.value
                }]),
                onClick: g
            }, [N(L, {
                name: "arrow",
                class: "GameRecord__C-icon",
                size: "20"
            })], 2)])) : y("v-if", !0)])
        }
    }
});
const dC = F(uC, [["__scopeId", "data-v-4e09079f"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/Home/AllLotteryGames/K3/GameRecord.vue"]])
  , pC = {
    class: "Trend__C"
}
  , gC = {
    class: "Trend__C-head"
}
  , mC = {
    class: "Trend__C-body"
}
  , bC = {
    class: "Trend__C-body-premium"
}
  , _C = {
    class: "Trend__C-body-gameText"
}
  , vC = {
    key: 1,
    class: "Trend__C-body-empty"
}
  , kC = {
    key: 0,
    class: "Trend__C-foot"
}
  , hC = {
    class: "Trend__C-foot-page"
}
  , fC = V({
    __name: "Trend",
    props: {
        typeid: {
            type: Number,
            required: !0
        }
    },
    setup(s, {expose: i}) {
        const o = s
          , {t: r} = vt()
          , p = v([])
          , b = v(4)
          , l = v(10)
          , c = v(1)
          , g = () => {
            c.value--,
            m()
        }
          , d = () => {
            c.value++,
            m()
        }
          , m = async ($=!1) => {
            if (o.typeid == null)
                return;
            $ && (c.value = 1);
            const [L,f] = await ne(vn({
                pageSize: l.value,
                pageNo: c.value,
                typeId: o.typeid
            }));
            p.value = f.list.map(T => {
                let C = [0, 0, 0, 0, 0, 0]
                  , h = T.premium.split("").map(Number)
                  , I = T.premium.split("").map(Number);
                for (let w = 0; C.length > w; w++)
                    C[h[w] - 1] = h[w];
                return T.Premiums = C,
                T.AllEqual = k(I),
                T
            }
            ) || [],
            b.value = f.totalPage
        }
          , _ = v([r("trendTXT1"), r("trendTXT2"), r("trendTXT3"), r("trendTXT4")])
          , k = $ => {
            let L = [0, 0, 0, 0, 0, 0]
              , f = $.sort()
              , T = 2;
            for (let C = 0; C < f.length - 1; C++)
                f[C] == f[C + 1] && (L[f[C] - 1] = T++);
            return L
        }
        ;
        return i({
            getData: m
        }),
        fe( () => {
            m()
        }
        ),
        ($, L) => {
            const f = W("van-col")
              , T = W("van-row")
              , C = W("van-icon");
            return n(),
            a("div", pC, [t("div", gC, [N(T, null, {
                default: D( () => [N(f, {
                    span: "9"
                }, {
                    default: D( () => [q(e($.$t("trendNumber")), 1)]),
                    _: 1
                }), N(f, {
                    span: "5"
                }, {
                    default: D( () => [q(e($.$t("trendResult")), 1)]),
                    _: 1
                }), N(f, {
                    span: "10"
                }, {
                    default: D( () => [q(e($.$t("trendNum")), 1)]),
                    _: 1
                })]),
                _: 1
            })]), t("div", mC, [p.value.length ? (n(!0),
            a(S, {
                key: 0
            }, B(p.value, (h, I) => (n(),
            J(T, {
                key: I
            }, {
                default: D( () => [N(f, {
                    span: "9"
                }, {
                    default: D( () => [q(e(h.issueNumber), 1)]),
                    _: 2
                }, 1024), N(f, {
                    span: "5"
                }, {
                    default: D( () => [t("div", bC, [(n(!0),
                    a(S, null, B(h.premium, (w, x) => (n(),
                    a("div", {
                        key: x,
                        class: R("n" + w)
                    }, null, 2))), 128))])]),
                    _: 2
                }, 1024), N(f, {
                    span: "10"
                }, {
                    default: D( () => [t("div", _C, [t("span", null, e(_.value[h.gameType]), 1)])]),
                    _: 2
                }, 1024)]),
                _: 2
            }, 1024))), 128)) : (n(),
            a("div", vC, [N(ge)]))]), p.value.length ? (n(),
            a("div", kC, [t("div", {
                class: R(["Trend__C-foot-previous", {
                    disabled: c.value <= 1
                }]),
                onClick: g
            }, [N(C, {
                name: "arrow-left",
                class: "Trend__C-icon",
                size: "20"
            })], 2), t("div", hC, e(c.value) + "/" + e(b.value), 1), t("div", {
                class: R(["Trend__C-foot-next", {
                    disabled: c.value >= b.value
                }]),
                onClick: d
            }, [N(C, {
                name: "arrow",
                class: "Trend__C-icon",
                size: "20"
            })], 2)])) : y("v-if", !0)])
        }
    }
});
const yC = F(fC, [["__scopeId", "data-v-4159c83a"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/Home/AllLotteryGames/K3/Trend.vue"]])
  , $C = {
    key: 1,
    class: "WinningTip__C-body-l1"
}
  , TC = {
    class: "WinningTip__C-body-l2"
}
  , CC = {
    class: "line1"
}
  , wC = {
    class: "line2"
}
  , LC = {
    class: "yuan"
}
  , NC = {
    class: "WinningTip__C-body-l3"
}
  , zC = {
    key: 0,
    class: "isLose"
}
  , IC = {
    class: "head"
}
  , xC = {
    class: "bonus"
}
  , SC = {
    class: "gameDetail"
}
  , GC = {
    class: "WinningTip__C-body-l4"
}
  , RC = ["onClick"]
  , BC = V({
    __name: "WinningTips",
    setup(s, {expose: i}) {
        const o = Q( () => b.value[0] ? b.value[0].state == 0 : !1)
          , r = Q( () => b.value[0] || {})
          , p = v(!1)
          , b = v([]);
        let l = v();
        const c = () => {
            clearTimeout(l.value),
            b.value.shift(),
            p.value && b.value.length && (l.value = setTimeout( () => {
                c()
            }
            , 1e3 * 3))
        }
          , g = () => {
            p.value = !p.value,
            p.value ? l.value = setTimeout( () => {
                c()
            }
            , 1e3 * 3) : clearTimeout(l.value)
        }
          , d = _ => {
            _.list = _.premium.split(""),
            _.sum = Number(_.list[0]) + Number(_.list[1]) + Number(_.list[2]),
            b.value.push(_),
            p.value && (l.value = setTimeout( () => {
                c()
            }
            , 1e3 * 3))
        }
          , m = () => {
            b.value = []
        }
        ;
        return i({
            showMark: d
        }),
        (_, k) => {
            const $ = W("van-icon");
            return gt((n(),
            a("div", {
                class: "WinningTip__C",
                onClick: c
            }, [t("div", {
                class: R(["WinningTip__C-body", {
                    isL: o.value
                }])
            }, [o.value ? (n(),
            a("div", {
                key: 0,
                class: R(["WinningTip__C-body-l1", {
                    isL: o.value
                }])
            }, e(_.$t("k3WarningTip1")), 3)) : (n(),
            a("div", $C, e(_.$t("k3WarningTip2")), 1)), t("div", TC, [t("div", CC, [(n(!0),
            a(S, null, B(r.value.list, (L, f) => (n(),
            a("div", {
                class: R(["n" + L])
            }, null, 2))), 256))]), t("div", wC, [t("div", null, e(r.value.premium), 1), t("div", LC, e(r.value.sum > 10 ? _.$t("big") : _.$t("small")), 1), t("div", null, e(r.value.sum % 2 ? _.$t("k3Odd") : _.$t("k3Even")), 1)])]), t("div", NC, [o.value ? (n(),
            a("div", zC, e(_.$t("k3WarningTip3")), 1)) : (n(),
            a(S, {
                key: 1
            }, [t("div", IC, e(_.$t("k3WarningTip4")), 1), t("div", xC, e(u(Lt)(Number(r.value.winAmount))), 1)], 64)), t("div", SC, e(_.$t("k3WarningTip5")) + e(r.value.typeName) + " " + e(r.value.issueNumber), 1)]), t("div", GC, [t("div", {
                class: R(["acitveBtn", {
                    active: p.value
                }]),
                onClick: Yt(g, ["stop"])
            }, null, 10, RC), q(" " + e(_.$t("autoShutOff3s")), 1)]), t("div", {
                class: "closeBtn",
                onClick: m
            }), gt(N($, {
                name: "arrow",
                color: "#fff",
                size: "30px",
                class: "arrowBtn",
                onClick: Yt(c, ["stop"])
            }, null, 8, ["onClick"]), [[Zt, b.value.length > 1]])], 2)], 512)), [[Zt, b.value.length]])
        }
    }
});
const MC = F(BC, [["__scopeId", "data-v-2d418cc5"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/Home/AllLotteryGames/K3/WinningTips.vue"]])
  , AC = {
    class: "K3__C"
}
  , PC = {
    class: "K3__C-head-more"
}
  , DC = V({
    __name: "index",
    setup(s) {
        const i = {
            GameRecord: dC,
            Trend: yC,
            MyGameRecord: Ha
        }
          , o = v()
          , r = v()
          , p = v()
          , b = v(!1)
          , l = v("GameRecord")
          , c = ut()
          , g = ye();
        let d = Ht([]);
        const m = v(0)
          , _ = v(localStorage.getItem("volumeShow") || "1")
          , k = v(!1)
          , $ = v([])
          , L = v(null)
          , f = v({
            gameNo: "loading",
            currentTime: "",
            beginTime: "",
            passTime: 180,
            time1: 0,
            time2: 0,
            time3: 0,
            time4: 0
        })
          , T = v("666")
          , C = v(5)
          , h = v("")
          , I = v(!1)
          , w = v(null)
          , x = Q( () => g.k3[m.value] || {})
          , z = Pe()
          , G = Q( () => z.getIsShowLotteryDragon)
          , A = Qe().query.typeId;
        Ct( () => {
            at()
        }
        ),
        Ee( () => {
            clearInterval(L.value),
            clearInterval(qt.value),
            wt.value.forEach(O => {
                clearInterval(O)
            }
            ),
            Z.value && clearTimeout(Z.value)
        }
        ),
        Mt( () => De().visibility, O => {
            O === 0 ? clearInterval(L.value) : at(m.value)
        }
        );
        const P = () => {
            c.go(-1),
            sessionStorage.setItem("clickedGameType", "lottery")
        }
          , H = () => {
            _.value == "1" ? _.value = "2" : _.value = "1",
            localStorage.setItem("volumeShow", _.value)
        }
          , X = O => {
            c.push({
                name: O
            })
        }
          , at = async (O=null) => {
            await g.getK3Data(),
            d = g.getK3;
            const nt = d.findIndex(ft => ft.typeID == A);
            w.value == null && !A ? it(0) : it(O ?? nt)
        }
          , ct = async (O, nt=!1) => {
            const ft = await st(Ns({
                typeId: O
            }));
            ft && (T.value = ft.data.premium,
            nt && yt(T.value))
        }
          , it = O => {
            g.getK3Data(),
            m.value = O,
            w.value = d[O].typeID,
            ot(w.value),
            ie( () => {
                o.value.getData(w.value)
            }
            )
        }
          , ot = async (O, nt=!1) => {
            ct(O, nt);
            const [ft,Bt] = await ne(Ls({
                typeId: O
            }));
            f.value.gameNo = Bt.issueNumber,
            f.value.currentTime = Bt.serviceTime.replace(/-/g, "/"),
            f.value.beginTime = Bt.startTime.replace(/-/g, "/"),
            Y()
        }
          , Y = () => {
            if (!d.length)
                return;
            var O = new Date(f.value.currentTime).getTime()
              , nt = new Date(f.value.beginTime).getTime();
            let ft = (O - nt) / 1e3
              , Bt = d[m.value];
            if (ft > Bt.intervalM * 60 && (ft = Bt.intervalM * 60),
            f.value.passTime = Bt.intervalM * 60 - ft,
            f.value.passTime < 0) {
                h.value = "An error occurred, please contact customer service。The game time is " + Bt.intervalM + " minutes,start time is " + f.value.beginTime + ",current time is" + f.value.currentTime + "!",
                k.value = !0;
                return
            }
            dt()
        }
          , dt = () => {
            clearInterval(L.value),
            Rt(!1),
            L.value = setInterval(function() {
                Rt()
            }, 1e3)
        }
          , Rt = (O=!0) => {
            if (f.value.passTime <= C.value && (I.value = !1),
            _.value == "1" && (f.value.passTime <= C.value && f.value.passTime > 1 ? Ot(1) : f.value.passTime == 1 && Ot(2)),
            f.value.passTime > 0) {
                let nt = f.value.passTime;
                f.value.time2 = Math.floor(nt / 60),
                f.value.time3 = Math.floor(nt % 60 / 10),
                f.value.time4 = Math.floor(nt % 10),
                f.value.passTime--
            } else
                clearInterval(L.value),
                O && bt()
        }
          , Ot = (O=1) => {
            const nt = document.getElementById(`voice${O}`);
            nt && nt.play()
        }
          , bt = () => {
            ot(w.value, !0),
            p.value.getWinsUserAmount(!1),
            o.value.getData(!0)
        }
          , qt = v(null)
          , Vt = (O, nt) => {
            if (O >= 0 && nt > 0 && nt >= O) {
                let ft = nt - O + 1;
                return Math.floor(Math.random() * ft + O)
            } else
                return 0
        }
          , yt = O => {
            qt.value || (qt.value = setInterval(function() {
                for (var nt = [], ft = 0; 3 > ft; ft++)
                    nt.push(Vt(1, 6));
                T.value = nt.join("")
            }, 50)),
            setTimeout(function() {
                clearInterval(qt.value),
                T.value = O,
                qt.value = null
            }, 2e3)
        }
          , Tt = v({})
          , wt = v([])
          , $t = O => {
            if (p.value.getWinsUserAmount(!1),
            o.value.getData(),
            Tt.value[O])
                return;
            Tt.value[O] = !0;
            const {time1: nt, time2: ft, time3: Bt, time4: ve} = f.value
              , ae = (nt * 10 * 60 + ft * 60 + Bt * 10 + ve) * 1e3;
            wt.value[x.value.intervalM] = setTimeout( () => {
                tt(O)
            }
            , ae)
        }
          , lt = O => {
            b.value = O
        }
          , Z = v(null)
          , tt = async O => {
            const nt = await st(zs({
                issueNumber: O
            }));
            if (nt) {
                if (!(nt.data.state != 2)) {
                    Z.value = setTimeout( () => {
                        tt(O)
                    }
                    , 2e3);
                    return
                }
                r.value.showMark(nt.data),
                delete Tt.value[O]
            }
        }
        ;
        return (O, nt) => {
            const ft = W("NavBar");
            return n(),
            a("div", AC, [N(ft, {
                "left-arrow": "",
                onClickLeft: P,
                class: "main",
                headLogo: !0
            }, {
                right: D( () => [t("div", PC, [t("div", {
                    onClick: nt[0] || (nt[0] = Bt => X("CustomerService"))
                }), t("div", {
                    class: R({
                        disableVoice: _.value == "2"
                    }),
                    onClick: H
                }, null, 2)])]),
                _: 1
            }), y(" 钱包余额 "), N(Mi, {
                ref_key: "WallteRef",
                ref: p
            }, null, 512), N(Ti, {
                siteMsg: $.value,
                key: "k3"
            }, null, 8, ["siteMsg"]), y(" 游戏类型 "), N(Ai, {
                gameList: u(d),
                currentGameIndex: m.value,
                onChangeGame: it
            }, null, 8, ["gameList", "currentGameIndex"]), y(" 游戏开始时间倒计时 "), N(gT, {
                currentInfo: f.value,
                premium: T.value,
                currentGame: x.value
            }, null, 8, ["currentInfo", "premium", "currentGame"]), y(" 投注表 "), N(iC, {
                currentInfo: f.value,
                currentGame: x.value,
                VoiceType: _.value,
                typeid: w.value,
                onBetting: $t,
                onChangeBettingP: lt
            }, null, 8, ["currentInfo", "currentGame", "VoiceType", "typeid"]), y(" 记录导航 "), N(Di, {
                record: l.value,
                onChangeC: nt[1] || (nt[1] = Bt => l.value = Bt)
            }, null, 8, ["record"]), y(" 动态展示对应的组件 "), (n(),
            J(Ze, null, [(n(),
            J(We(i[l.value]), {
                ref_key: "RecordComponent",
                ref: o,
                typeid: w.value,
                ApiFun: u(_n),
                listApi: u(vn),
                EmerdApi: u(ya),
                goPathName: "AllLotteryGames-BettingRecordK3"
            }, null, 8, ["typeid", "ApiFun", "listApi", "EmerdApi"]))], 1024)), y(" 弹窗组件 "), N(Ge, {
                show: k.value,
                onConfirm: nt[2] || (nt[2] = Bt => X("/login"))
            }, {
                content: D( () => [t("div", null, e(h.value), 1)]),
                _: 1
            }, 8, ["show"]), y(" 中奖提示组件 "), N(MC, {
                ref_key: "WinningTipsRef",
                ref: r
            }, null, 512), G.value ? (n(),
            J(Oi, {
                key: 0
            })) : y("v-if", !0), N(qi)])
        }
    }
});
const OC = F(DC, [["__scopeId", "data-v-d024c659"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/views/home/AllLotteryGames/K3/index.vue"]])
  , PB = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: OC
}, Symbol.toStringTag, {
    value: "Module"
}))
  , Wi = s => (It("data-v-35613996"),
s = s(),
xt(),
s)
  , qC = {
    class: "TimeLeft__C"
}
  , jC = {
    class: "box"
}
  , HC = {
    class: "tit"
}
  , WC = {
    class: "citycon"
}
  , EC = Wi( () => t("div", {
    class: "citybg"
}, null, -1))
  , FC = {
    class: "font30"
}
  , VC = {
    class: "playmethod"
}
  , UC = {
    key: 0,
    class: "odds"
}
  , KC = Wi( () => t("div", {
    class: "line"
}, "|", -1))
  , XC = {
    class: "odd"
}
  , QC = {
    key: 1,
    class: "color8"
}
  , ZC = {
    class: "bettingcut"
}
  , YC = {
    class: "font22"
}
  , JC = {
    class: "info"
}
  , tw = Wi( () => t("div", {
    class: "illustratebg"
}, null, -1))
  , ew = {
    class: "font24"
}
  , iw = {
    class: "issue"
}
  , nw = Wi( () => t("div", {
    class: "issuebg"
}, null, -1))
  , aw = {
    class: "font26"
}
  , ow = {
    class: "closure"
}
  , sw = {
    class: "closuretime"
}
  , lw = {
    class: "closurtimes"
}
  , cw = V({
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
          , o = ut()
          , r = () => {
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
        a("div", qC, [t("div", jC, [t("div", HC, [t("div", WC, [EC, t("div", FC, e(s.defaultcityname), 1)]), t("div", VC, e(p.$t("code" + s.defaultplayname)), 1), s.colorId != 8 ? (n(),
        a("div", UC, [t("div", null, e(p.$t("odds")), 1), KC, t("div", XC, "1:" + e(s.odds), 1)])) : y("v-if", !0), s.colorId == 8 ? (n(),
        a("div", QC)) : y("v-if", !0), t("div", ZC, [t("div", YC, e(p.$t("xosoTxt91")), 1), t("div", null, e(s.defaultexpiredate), 1)])]), t("div", JC, [t("div", {
            class: "playillustrate",
            onClick: r
        }, [tw, t("div", ew, e(p.$t("lotteryManual")), 1)]), t("div", iw, [nw, t("div", aw, e(s.issue), 1)]), t("div", ow, [t("div", sw, e(p.$t("xosoTxt92")), 1), t("div", lw, [(n(!0),
        a(S, null, B(s.time.split(""), (l, c) => (n(),
        a("div", {
            class: R(l == ":" ? "red" : "redsqure"),
            key: c
        }, e(l), 3))), 128))])])])])]))
    }
});
const rw = F(cw, [["__scopeId", "data-v-35613996"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/Home/AllLotteryGames/NewVietnam/TimeLeft.vue"]])
  , Cn = s => (It("data-v-9adf5430"),
s = s(),
xt(),
s)
  , uw = {
    class: "TimeLeft__C"
}
  , dw = {
    class: "box"
}
  , pw = {
    class: "tit"
}
  , gw = {
    class: "citycon"
}
  , mw = Cn( () => t("div", {
    class: "citybg"
}, null, -1))
  , bw = {
    class: "font30"
}
  , _w = {
    key: 0,
    class: "playmethod"
}
  , vw = {
    class: "odd"
}
  , kw = {
    class: "odds"
}
  , hw = {
    class: "result"
}
  , fw = {
    class: "info"
}
  , yw = Cn( () => t("div", {
    class: "illustratebg"
}, null, -1))
  , $w = {
    class: "font24"
}
  , Tw = {
    class: "issue"
}
  , Cw = Cn( () => t("div", {
    class: "issuebg"
}, null, -1))
  , ww = {
    class: "font26"
}
  , Lw = {
    class: "closure isShowPreparing"
}
  , Nw = {
    class: "closure"
}
  , zw = {
    class: "closuretime"
}
  , Iw = {
    class: "closurtimes"
}
  , xw = V({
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
          , o = ut()
          , r = Q( () => {
            var l, c;
            let b = (l = i.resultList) != null && l.openingResult ? (c = i.resultList) == null ? void 0 : c.openingResult.find(g => g.resultType == 0).result : "";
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
            var c;
            return n(),
            a("div", uw, [t("div", dw, [t("div", pw, [t("div", gw, [mw, t("div", bw, e(s.defaultcityname), 1)]), s.colorId != 8 ? (n(),
            a("div", _w, [t("div", null, "(" + e(b.$t("code" + s.defaultplayname)) + ")", 1), t("div", vw, "1:" + e(s.odds), 1)])) : y("v-if", !0), t("div", kw, [t("div", null, e(b.$t("betResult")), 1), t("div", null, e((c = s.resultList) == null ? void 0 : c.issueNumber), 1), t("div", hw, [(n(!0),
            a(S, null, B(r.value.split(""), (g, d) => (n(),
            a("span", {
                key: d
            }, e(g), 1))), 128))])])]), t("div", fw, [t("div", {
                class: "playillustrate",
                onClick: p
            }, [yw, t("div", $w, e(b.$t("lotteryManual")), 1)]), t("div", Tw, [Cw, t("div", ww, e(s.issue), 1)]), t("div", Lw, e(b.$t("preparing")), 1), t("div", Nw, [t("div", zw, e(b.$t("xosoTxt91")), 1), t("div", Iw, [(n(!0),
            a(S, null, B(s.time.split(""), (g, d) => (n(),
            a("div", {
                class: R(g == ":" ? "red" : "redsqure"),
                key: d
            }, e(g), 3))), 128))])])])])])
        }
    }
});
const Sw = F(xw, [["__scopeId", "data-v-9adf5430"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/Home/AllLotteryGames/NewVietnam/TimeLeftF.vue"]])
  , Gw = {
    class: "ColorsContainer"
}
  , Rw = V({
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
          , r = v(o.colortab)
          , p = v(o.playtab)
          , b = Q( () => {
            var g;
            return ((g = o.gameCategoryList[r.value]) == null ? void 0 : g.gamePlayList) || []
        }
        );
        function l(g) {
            i("colorupdate", g.item.categoryId, g.index)
        }
        function c({item: g, index: d}) {
            i("update", g.playId, d, g.playNameCode, g.betType)
        }
        return Mt( () => o.playtab, () => {
            p.value = o.playtab
        }
        ),
        Mt( () => o.colortab, () => {
            r.value = o.colortab
        }
        ),
        (g, d) => (n(),
        a("div", Gw, [N(pi, {
            list: s.gameCategoryList,
            active: r.value,
            "onUpdate:active": d[0] || (d[0] = m => r.value = m),
            tabClassName: "ColorsMethod",
            onOnClickTab: l
        }, {
            default: D( ({item: m, index: _}) => [t("div", {
                class: R(["coloritem", {
                    active: _ === r.value
                }])
            }, e(g.$t("code" + m.categoryNameCode)), 3)]),
            _: 1
        }, 8, ["list", "active"]), N(pi, {
            list: b.value,
            active: p.value,
            "onUpdate:active": d[1] || (d[1] = m => p.value = m),
            tabClassName: "PlayMethod",
            onOnClickTab: c
        }, {
            default: D( ({item: m, index: _}) => [t("div", {
                class: R(["playitem", {
                    active: _ === p.value
                }])
            }, e(g.$t("code" + m.playNameCode)), 3)]),
            _: 1
        }, 8, ["list", "active"])]))
    }
});
const Bw = F(Rw, [["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/Home/AllLotteryGames/NewVietnam/ColorsAndPlay.vue"]])
  , Ei = s => (It("data-v-cca50955"),
s = s(),
xt(),
s)
  , Mw = {
    class: "NumberSelectContainer"
}
  , Aw = {
    class: "NumberSelectContainer-mark"
}
  , Pw = {
    class: "NumberTabContent"
}
  , Dw = {
    key: 0,
    class: "selectcontainer"
}
  , Ow = {
    class: "selectbutton"
}
  , qw = {
    class: "selectcontent"
}
  , jw = {
    class: "selectheader"
}
  , Hw = {
    class: "selectball"
}
  , Ww = ["onClick"]
  , Ew = {
    key: 1,
    class: "selectcontainer"
}
  , Fw = {
    class: "selectbutton"
}
  , Vw = {
    class: "selectcontent"
}
  , Uw = {
    class: "selectheader"
}
  , Kw = {
    class: "selectball"
}
  , Xw = ["onClick"]
  , Qw = {
    key: 2,
    class: "selectcontainer"
}
  , Zw = {
    class: "selectbutton"
}
  , Yw = {
    class: "selectcontent"
}
  , Jw = {
    class: "selectheader"
}
  , t6 = {
    class: "selectball"
}
  , e6 = ["onClick"]
  , i6 = {
    key: 3,
    class: "selectcontainer"
}
  , n6 = {
    class: "selectbutton"
}
  , a6 = {
    class: "selectcontent"
}
  , o6 = {
    class: "selectheader"
}
  , s6 = {
    class: "selectball"
}
  , l6 = ["onClick"]
  , c6 = {
    class: "quickcontainer"
}
  , r6 = {
    key: 0,
    class: "intervalcontainer"
}
  , u6 = ["onClick"]
  , d6 = {
    key: 1,
    class: "randomcontainer"
}
  , p6 = {
    class: "randomheader"
}
  , g6 = Ei( () => t("div", {
    class: "redline"
}, null, -1))
  , m6 = {
    class: "font30"
}
  , b6 = {
    class: "randombutton"
}
  , _6 = ["onClick"]
  , v6 = {
    key: 2,
    class: "specialcontainer"
}
  , k6 = {
    class: "specialheader"
}
  , h6 = Ei( () => t("div", {
    class: "redline"
}, null, -1))
  , f6 = {
    class: "font30"
}
  , y6 = {
    class: "specialbutton"
}
  , $6 = {
    class: "Ntit"
}
  , T6 = Ei( () => t("br", null, null, -1))
  , C6 = Ei( () => t("br", null, null, -1))
  , w6 = {
    class: "list"
}
  , L6 = ["onClick"]
  , N6 = V({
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
        const r = s
          , {t: p} = vt()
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
            return (w = r.methodList) == null ? void 0 : w.includes(I.value + "")
        }
        ))
          , c = v(0)
          , g = v("")
          , d = v(["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"])
          , m = ({item: I}) => {
            o("tabupdate", I.value)
        }
          , _ = (I, w, x) => {
            o("selectgroup", I, w, x)
        }
          , k = (I, w) => {
            o("betNum", I, w)
        }
          , $ = (I, w, x) => {
            o("betQuickNum", I, w, x)
        }
          , L = (I, w, x, z) => {
            o("getselect", I, w, x, z)
        }
          , f = (I, w) => {
            o("getquick", I, w)
        }
          , T = (I, w) => {
            o("selectinterval", I, w)
        }
          , C = I => {
            I.target.value != "" && o("inputblur", I.target.value)
        }
          , h = () => {
            g.value = ""
        }
        ;
        return Mt( () => r.activeTab, async () => {
            await ie();
            const I = l.value.findIndex(w => w.value == r.activeTab);
            I !== -1 && (c.value = I)
        }
        ),
        i({
            cleardata: h
        }),
        (I, w) => {
            var z, G, M, A;
            const x = W("van-field");
            return n(),
            a("div", Mw, [gt(t("div", Aw, [t("div", null, e(u(p)("nomorebet")), 1)], 512), [[Zt, s.isShowMark]]), l.value.length > 0 ? (n(),
            J(pi, {
                key: 0,
                list: l.value,
                active: c.value,
                "onUpdate:active": w[0] || (w[0] = P => c.value = P),
                tabClassName: "NumberTab",
                onOnClickTab: m
            }, {
                default: D( ({item: P, index: H}) => [t("div", {
                    class: R(["tabitem", {
                        active: P.value === s.activeTab
                    }])
                }, e(P.name), 3)]),
                _: 1
            }, 8, ["list", "active"])) : y("v-if", !0), t("div", Pw, [gt(t("div", null, [y("选择号码"), (z = s.betconfig) != null && z.includes("4") ? (n(),
            a("div", Dw, [t("div", Ow, [t("div", {
                class: "selectall",
                onClick: w[1] || (w[1] = P => L("Thousand", 0, 9, "all"))
            }, e(u(p)("all")), 1), t("div", {
                class: "selectbig",
                onClick: w[2] || (w[2] = P => L("Thousand", 0, 9, "big"))
            }, e(u(p)("big")), 1), t("div", {
                class: "selectsmall",
                onClick: w[3] || (w[3] = P => L("Thousand", 0, 9, "small"))
            }, e(u(p)("small")), 1), t("div", {
                class: "selectodd",
                onClick: w[4] || (w[4] = P => L("Thousand", 0, 9, "odd"))
            }, e(u(p)("xosoTxt71")), 1), t("div", {
                class: "selecteven",
                onClick: w[5] || (w[5] = P => L("Thousand", 0, 9, "even"))
            }, e(u(p)("xosoTxt70")), 1)]), t("div", qw, [t("div", jw, e(u(p)("xosoTxt87")), 1), t("div", Hw, [(n(!0),
            a(S, null, B(d.value, (P, H) => (n(),
            a("div", {
                key: H,
                onClick: X => k("Thousand", P)
            }, [t("div", {
                class: R(s.thousandnumList.includes(P) ? "ball action " : "ball")
            }, e(P), 3)], 8, Ww))), 128))])])])) : y("v-if", !0), (G = s.betconfig) != null && G.includes("3") ? (n(),
            a("div", Ew, [t("div", Fw, [t("div", {
                class: "selectall",
                onClick: w[6] || (w[6] = P => L("hundred", 0, 9, "all"))
            }, e(u(p)("all")), 1), t("div", {
                class: "selectbig",
                onClick: w[7] || (w[7] = P => L("hundred", 0, 9, "big"))
            }, e(u(p)("big")), 1), t("div", {
                class: "selectsmall",
                onClick: w[8] || (w[8] = P => L("hundred", 0, 9, "small"))
            }, e(u(p)("small")), 1), t("div", {
                class: "selectodd",
                onClick: w[9] || (w[9] = P => L("hundred", 0, 9, "odd"))
            }, e(u(p)("xosoTxt71")), 1), t("div", {
                class: "selecteven",
                onClick: w[10] || (w[10] = P => L("hundred", 0, 9, "even"))
            }, e(u(p)("xosoTxt70")), 1)]), t("div", Vw, [t("div", Uw, e(u(p)("xosoTxt88")), 1), t("div", Kw, [(n(!0),
            a(S, null, B(d.value, (P, H) => (n(),
            a("div", {
                key: H,
                onClick: X => k("Hundred", P)
            }, [t("div", {
                class: R(s.hundrednumList.includes(P) ? "action ball" : "ball")
            }, e(P), 3)], 8, Xw))), 128))])])])) : y("v-if", !0), (M = s.betconfig) != null && M.includes("2") ? (n(),
            a("div", Qw, [t("div", Zw, [t("div", {
                class: "selectall",
                onClick: w[11] || (w[11] = P => L("ten", 0, 9, "all"))
            }, e(u(p)("all")), 1), t("div", {
                class: "selectbig",
                onClick: w[12] || (w[12] = P => L("ten", 0, 9, "big"))
            }, e(u(p)("big")), 1), t("div", {
                class: "selectsmall",
                onClick: w[13] || (w[13] = P => L("ten", 0, 9, "small"))
            }, e(u(p)("small")), 1), t("div", {
                class: "selectodd",
                onClick: w[14] || (w[14] = P => L("ten", 0, 9, "odd"))
            }, e(u(p)("xosoTxt71")), 1), t("div", {
                class: "selecteven",
                onClick: w[15] || (w[15] = P => L("ten", 0, 9, "even"))
            }, e(u(p)("xosoTxt70")), 1)]), t("div", Yw, [t("div", Jw, e(u(p)("xosoTxt89")), 1), t("div", t6, [(n(!0),
            a(S, null, B(d.value, (P, H) => (n(),
            a("div", {
                key: H,
                onClick: X => k("ten", P)
            }, [t("div", {
                class: R(s.tennumList.includes(P) ? "action ball" : "ball")
            }, e(P), 3)], 8, e6))), 128))])])])) : y("v-if", !0), (A = s.betconfig) != null && A.includes("1") ? (n(),
            a("div", i6, [t("div", n6, [t("div", {
                class: "selectall",
                onClick: w[16] || (w[16] = P => L("Indivual", 0, 9, "all"))
            }, e(u(p)("all")), 1), t("div", {
                class: "selectbig",
                onClick: w[17] || (w[17] = P => L("Indivual", 0, 9, "big"))
            }, e(u(p)("big")), 1), t("div", {
                class: "selectsmall",
                onClick: w[18] || (w[18] = P => L("Indivual", 0, 9, "small"))
            }, e(u(p)("small")), 1), t("div", {
                class: "selectodd",
                onClick: w[19] || (w[19] = P => L("Indivual", 0, 9, "odd"))
            }, e(u(p)("xosoTxt71")), 1), t("div", {
                class: "selecteven",
                onClick: w[20] || (w[20] = P => L("Indivual", 0, 9, "even"))
            }, e(u(p)("xosoTxt70")), 1)]), t("div", a6, [t("div", o6, e(u(p)("xosoTxt90")), 1), t("div", s6, [(n(!0),
            a(S, null, B(d.value, (P, H) => (n(),
            a("div", {
                key: H,
                onClick: X => k("Indivual", P)
            }, [t("div", {
                class: R(s.indicualnumList.includes(P) ? "ball action" : "ball")
            }, e(P), 3)], 8, l6))), 128))])])])) : y("v-if", !0)], 512), [[Zt, s.activeTab === 1]]), y("输入号码"), gt(t("div", null, [N(x, {
                class: "custom-field",
                modelValue: g.value,
                "onUpdate:modelValue": w[21] || (w[21] = P => g.value = P),
                rows: "4",
                autosize: "",
                type: "textarea",
                placeholder: u(p)("xosoTxt86"),
                onInput: C
            }, null, 8, ["modelValue", "placeholder"])], 512), [[Zt, s.activeTab === 2]]), y("快捷选号"), gt(t("div", null, [t("div", c6, [s.isthreenumber === 1 ? (n(),
            a("div", r6, [(n(!0),
            a(S, null, B(s.intervalnumber, (P, H) => (n(),
            a("div", {
                class: R(["intervalitem", [s.intervalTab === H ? "active" : ""]]),
                key: H,
                onClick: X => T(P, H)
            }, e(P), 11, u6))), 128))])) : y("v-if", !0), s.randomtype === 1 ? (n(),
            a("div", d6, [t("div", p6, [g6, t("div", m6, e(u(p)("xosoTxt83")), 1)]), t("div", b6, [(n(!0),
            a(S, null, B(s.randomList, (P, H) => (n(),
            a("div", {
                class: R([s.groupTab === H ? "active" : ""]),
                key: H,
                onClick: X => _(P, H, s.isthreenumber)
            }, e(P) + e(u(p)("xosoTxt84")), 11, _6))), 128))])])) : y("v-if", !0), s.specialtype === 1 ? (n(),
            a("div", v6, [t("div", k6, [h6, t("div", f6, e(u(p)("xosoTxt97")), 1)]), t("div", y6, [s.speciaSelectNo.includes("1") ? (n(),
            a("div", {
                key: 0,
                class: "specialsame",
                onClick: w[22] || (w[22] = P => f(s.isthreenumber, "same"))
            }, e(u(p)("xosoTxt85")), 1)) : y("v-if", !0), s.speciaSelectNo.includes("4") ? (n(),
            a("div", {
                key: 1,
                class: "specialbig",
                onClick: w[23] || (w[23] = P => f(s.isthreenumber, "big"))
            }, e(u(p)("big")), 1)) : y("v-if", !0), s.speciaSelectNo.includes("5") ? (n(),
            a("div", {
                key: 2,
                class: "specialsmall",
                onClick: w[24] || (w[24] = P => f(s.isthreenumber, "small"))
            }, e(u(p)("small")), 1)) : y("v-if", !0), s.speciaSelectNo.includes("2") ? (n(),
            a("div", {
                key: 3,
                class: "specialodd",
                onClick: w[25] || (w[25] = P => f(s.isthreenumber, "odd"))
            }, e(u(p)("xosoTxt71")), 1)) : y("v-if", !0), s.speciaSelectNo.includes("3") ? (n(),
            a("div", {
                key: 4,
                class: "specialeven",
                onClick: w[26] || (w[26] = P => f(s.isthreenumber, "even"))
            }, e(u(p)("xosoTxt70")), 1)) : y("v-if", !0)])])) : y("v-if", !0), s.activeTab === 3 ? (n(),
            a(S, {
                key: 3
            }, B(10, (P, H) => t("div", {
                class: "numbercontainer",
                key: P
            }, [t("div", $6, [t("div", null, [q(e(s.hundred) + e(H) + "0", 1), T6, q("/"), C6, q(e(s.hundred) + e(H) + "9", 1)])]), t("div", w6, [(n(),
            a(S, null, B(10, (X, at) => t("div", {
                class: "item",
                key: X
            }, [t("div", {
                onClick: ct => $(s.hundred, H, at)
            }, [t("div", {
                class: R(s.quicknumList.includes(s.hundred + "" + H + at) ? "number action" : "number")
            }, e(s.hundred) + e(H) + e(at), 3)], 8, L6)])), 64))])])), 64)) : y("v-if", !0)])], 512), [[Zt, s.activeTab === 3]])])])
        }
    }
});
const z6 = F(N6, [["__scopeId", "data-v-cca50955"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/Home/AllLotteryGames/NewVietnam/NumberSelect.vue"]])
  , I6 = {
    class: "TasteContainer"
}
  , x6 = {
    class: "TasteHeader"
}
  , S6 = {
    class: "NumberSelect"
}
  , G6 = {
    class: "NumberSelectCon"
}
  , R6 = ["onClick"]
  , B6 = V({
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
        const o = (r, p) => {
            i("selectvalue", r, p)
        }
        ;
        return (r, p) => (n(),
        a("div", I6, [t("div", x6, e(r.$t("xosoTxt60")), 1), t("div", S6, [t("div", G6, [(n(!0),
        a(S, null, B(s.funplaylist, (b, l) => (n(),
        a("div", {
            class: R(["NumberCon", {
                action: b.oddTypeName === s.numbercon,
                more: l == 18
            }]),
            key: l,
            onClick: c => o(b, l)
        }, [t("div", {
            class: R(["number", {
                active: b.oddTypeName === s.numbercon
            }])
        }, e(r.$t("code" + b.oddTypeNameCode)), 3), t("div", {
            class: R(["odds", {
                active: b.oddTypeName === s.numbercon
            }])
        }, e(b.oddsOrAmount), 3)], 10, R6))), 128))])])]))
    }
});
const M6 = F(B6, [["__scopeId", "data-v-a08d1fa6"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/Home/AllLotteryGames/NewVietnam/TasteSelect.vue"]])
  , A6 = {
    class: "Footer__C"
}
  , P6 = {
    class: "nav c-row c-row-between"
}
  , D6 = {
    class: "c-row left c-row c-row-middle-center"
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
    class: "item"
}
  , W6 = {
    class: "txt"
}
  , E6 = {
    class: "num"
}
  , F6 = {
    class: ""
}
  , V6 = V({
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
        return (r, p) => (n(),
        a("div", A6, [t("div", P6, [t("div", D6, [t("div", O6, [t("p", q6, e(r.$t("quantity")), 1), t("span", j6, e(r.betNumber || 0), 1)]), t("div", H6, [t("p", W6, e(r.$t("betAmount")), 1), t("span", E6, e(u(Lt)(r.betSum || 0)), 1)])]), t("div", {
            class: R(["c-row c-row-middle-center", [r.betSum > 0 ? "bet-btn" : "disabled-btn"]]),
            onClick: p[0] || (p[0] = b => o())
        }, [t("span", F6, e(r.$t("betting")), 1)], 2)])]))
    }
});
const U6 = F(V6, [["__scopeId", "data-v-b37345b8"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/Home/AllLotteryGames/NewVietnam/Footer.vue"]])
  , K6 = {
    class: "RecordNav__C"
}
  , X6 = ["onClick"]
  , Q6 = V({
    __name: "RecordNav",
    props: {
        record: {
            type: String,
            default: "GameRecord"
        }
    },
    setup(s) {
        const i = s
          , {t: o} = vt()
          , r = v([{
            name: o("gameRecords"),
            componentName: "GameRecord"
        }, {
            name: o("myGame"),
            componentName: "MyGameRecord"
        }]);
        return (p, b) => (n(),
        a("div", K6, [(n(!0),
        a(S, null, B(r.value, (l, c) => (n(),
        a("div", {
            key: c,
            onClick: g => p.$emit("changeC", l.componentName),
            class: R({
                active: i.record == l.componentName
            })
        }, e(l.name), 11, X6))), 128))]))
    }
});
const Z6 = F(Q6, [["__scopeId", "data-v-fdfc55f4"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/Home/AllLotteryGames/NewVietnam/RecordNav.vue"]])
  , Y6 = {
    class: "GameRecord__C"
}
  , J6 = {
    class: "GameRecord__C-head"
}
  , t8 = {
    class: "GameRecord__C-body"
}
  , e8 = {
    class: "c-tc goItem"
}
  , i8 = {
    class: "c-row"
}
  , n8 = {
    class: "c-row c-row-middle-center"
}
  , a8 = {
    class: "c-row c-row-middle-center time"
}
  , o8 = {
    key: 0
}
  , s8 = {
    key: 1
}
  , l8 = {
    key: 0,
    class: "details"
}
  , c8 = {
    key: 0,
    class: "detailLi"
}
  , r8 = {
    class: "prize-tit"
}
  , u8 = {
    key: 0
}
  , d8 = {
    class: "prize-box c-row c-flex-warp"
}
  , p8 = {
    class: "prize-box-item action"
}
  , g8 = {
    key: 1,
    class: "GameRecord__C-body-empty"
}
  , m8 = {
    key: 0,
    class: "GameRecord__C-foot"
}
  , b8 = {
    class: "GameRecord__C-foot-page"
}
  , _8 = V({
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
          , {t: r} = vt()
          , p = v([])
          , b = v(4)
          , l = v(10)
          , c = v(1)
          , g = v(-1)
          , d = async (T=!1, C) => {
            var h, I, w;
            if ((C == null ? void 0 : C.list.length) > 0)
                p.value = ca(C == null ? void 0 : C.list) || [],
                b.value = C == null ? void 0 : C.totalPage,
                c.value = C == null ? void 0 : C.pageNo;
            else {
                if (o.cityCode === "")
                    return;
                let x;
                o.gVSs == "1" ? x = await st(Is({
                    pageSize: l.value,
                    pageNo: c.value,
                    areId: o == null ? void 0 : o.areId,
                    cityCode: o == null ? void 0 : o.cityCode
                })) : o.gVSs == "2" && (x = await st($a({
                    pageSize: l.value,
                    pageNo: c.value,
                    areId: o.areId,
                    typeId: Number(o.cityCode)
                }))),
                p.value = ((h = x.data) == null ? void 0 : h.list) || [],
                b.value = (I = x.data) == null ? void 0 : I.totalPage,
                c.value = (w = x.data) == null ? void 0 : w.pageNo
            }
        }
          , m = T => {
            for (var C = [], h = 0; h < T.length; h++) {
                var I = C.findIndex(function(w) {
                    return w.resultType === T[h].resultType
                });
                I !== -1 ? C[I].result.push(T[h].result) : C.push({
                    resultType: T[h].resultType,
                    result: [T[h].result]
                })
            }
            return C
        }
        ;
        function _(T) {
            return T.join("-")
        }
        function k(T) {
            switch (T) {
            case 0:
                return r("GrandPrize");
            case 1:
                return r("firstprize");
            case 2:
                return r("secondprize");
            case 3:
                return r("thirdprize");
            case 4:
                return r("fourprize");
            case 5:
                return r("fiveprize");
            case 6:
                return r("sixprize");
            case 7:
                return r("sevenprize");
            case 8:
                return r("eightprize")
            }
        }
        const $ = () => {
            c.value--,
            d()
        }
          , L = T => {
            g.value == T ? g.value = -1 : g.value = T
        }
          , f = () => {
            c.value++,
            d()
        }
        ;
        return i({
            getData: d
        }),
        fe( () => {
            g.value = -1
        }
        ),
        (T, C) => {
            var x, z;
            const h = W("van-col")
              , I = W("van-row")
              , w = W("van-icon");
            return n(),
            a("div", Y6, [t("div", J6, [N(I, null, {
                default: D( () => [N(h, {
                    span: "8"
                }, {
                    default: D( () => [q(e(T.$t("betSerial")), 1)]),
                    _: 1
                }), N(h, {
                    span: "10"
                }, {
                    default: D( () => [q(e(T.$t("result")), 1)]),
                    _: 1
                }), N(h, {
                    span: "6"
                }, {
                    default: D( () => [q(e(T.$t("time")), 1)]),
                    _: 1
                })]),
                _: 1
            })]), t("div", t8, [(x = p.value) != null && x.length ? (n(!0),
            a(S, {
                key: 0
            }, B(p.value, (G, M) => (n(),
            J(I, {
                key: M,
                onClick: A => L(M)
            }, {
                default: D( () => [N(h, {
                    span: "8"
                }, {
                    default: D( () => [t("div", e8, e(G.issueNumber), 1)]),
                    _: 2
                }, 1024), N(h, {
                    span: "10",
                    class: "c-row c-row-middle-center"
                }, {
                    default: D( () => [t("div", i8, [t("div", n8, [G.openingResult ? (n(!0),
                    a(S, {
                        key: 0
                    }, B(G.openingResult[0].result, (A, P) => (n(),
                    a("div", {
                        class: "li circle-black c-row c-row-middle-center c-tc",
                        key: P
                    }, [t("div", null, e(A), 1)]))), 128)) : y("v-if", !0)])])]),
                    _: 2
                }, 1024), N(h, {
                    span: "6"
                }, {
                    default: D( () => [t("div", a8, [T.gVSs == "1" ? (n(),
                    a("div", o8, e(G.openingTime.substr(0, 10)), 1)) : (n(),
                    a("div", s8, e(G.openingTime), 1))])]),
                    _: 2
                }, 1024), M == g.value ? (n(),
                a("div", l8, [G.openingResult ? (n(),
                a("div", c8, [(n(!0),
                a(S, null, B(m(G.openingResult), (A, P) => (n(),
                a("div", {
                    class: R([`selectItem${A.resultType}`, "prize"]),
                    key: P
                }, [t("div", r8, e(k(A.resultType)), 1), [0, 1, 2].includes(A.resultType) ? (n(),
                a("div", u8, "|")) : y("v-if", !0), t("div", d8, [t("span", p8, e(_(A.result)), 1)])], 2))), 128))])) : y("v-if", !0)])) : y("v-if", !0)]),
                _: 2
            }, 1032, ["onClick"]))), 128)) : (n(),
            a("div", g8, [N(ge)]))]), (z = p.value) != null && z.length ? (n(),
            a("div", m8, [t("div", {
                class: R(["GameRecord__C-foot-previous", {
                    disabled: c.value <= 1
                }]),
                onClick: $
            }, [N(w, {
                name: "arrow-left",
                class: "GameRecord__C-icon",
                size: "20"
            })], 2), t("div", b8, e(c.value) + "/" + e(b.value), 1), t("div", {
                class: R(["GameRecord__C-foot-next", {
                    disabled: c.value >= b.value
                }]),
                onClick: f
            }, [N(w, {
                name: "arrow",
                class: "GameRecord__C-icon",
                size: "20"
            })], 2)])) : y("v-if", !0)])
        }
    }
});
const v8 = F(_8, [["__scopeId", "data-v-68c3df62"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/Home/AllLotteryGames/NewVietnam/GameRecord.vue"]])
  , k8 = s => (It("data-v-56cdb7a2"),
s = s(),
xt(),
s)
  , h8 = {
    class: "MyGameRecordList__C"
}
  , f8 = ["onClick"]
  , y8 = {
    class: "box"
}
  , $8 = {
    class: "time"
}
  , T8 = {
    key: 0,
    class: "state state0"
}
  , C8 = {
    key: 1,
    class: "state state3"
}
  , w8 = {
    key: 2,
    class: "state state4"
}
  , L8 = {
    key: 3,
    class: "state state2"
}
  , N8 = {
    key: 4,
    class: "state state5"
}
  , z8 = {
    key: 5,
    class: "state state1"
}
  , I8 = {
    key: 0,
    class: "info"
}
  , x8 = {
    class: "order"
}
  , S8 = {
    key: 0,
    class: "li"
}
  , G8 = {
    class: "lab"
}
  , R8 = ["onClick"]
  , B8 = {
    key: 1,
    class: "li"
}
  , M8 = {
    class: "lab"
}
  , A8 = {
    class: "sub"
}
  , P8 = {
    class: "li"
}
  , D8 = {
    class: "lab"
}
  , O8 = {
    key: 0,
    class: "sub"
}
  , q8 = {
    key: 1,
    class: "sub"
}
  , j8 = {
    key: 2,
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
  , i7 = {
    class: "li"
}
  , n7 = {
    class: "lab"
}
  , a7 = {
    class: "sub"
}
  , o7 = k8( () => t("div", {
    class: "line"
}, [t("p")], -1))
  , s7 = {
    class: "bet"
}
  , l7 = {
    class: "li betNum"
}
  , c7 = {
    class: "lab"
}
  , r7 = {
    key: 0,
    class: "txt"
}
  , u7 = {
    key: 1,
    class: "txt"
}
  , d7 = {
    key: 2,
    class: "txt"
}
  , p7 = {
    key: 3,
    class: "betList select"
}
  , g7 = {
    key: 4,
    class: "betList select"
}
  , m7 = {
    class: "li"
}
  , b7 = {
    class: "lab"
}
  , _7 = {
    key: 0,
    class: "state state0"
}
  , v7 = {
    key: 1,
    class: "state state3"
}
  , k7 = {
    key: 2,
    class: "state state4"
}
  , h7 = {
    key: 3,
    class: "state state2"
}
  , f7 = {
    key: 4,
    class: "state state5"
}
  , y7 = {
    key: 5,
    class: "state state1"
}
  , $7 = {
    class: "li"
}
  , T7 = {
    class: "lab"
}
  , C7 = {
    key: 0,
    class: "sub success"
}
  , w7 = {
    key: 1,
    class: "sub fail"
}
  , L7 = {
    key: 2,
    class: "sub"
}
  , N7 = {
    key: 0,
    class: "li"
}
  , z7 = {
    class: "lab"
}
  , I7 = {
    class: "sub"
}
  , x7 = {
    key: 1,
    class: "li"
}
  , S7 = {
    class: "lab"
}
  , G7 = {
    class: "sub"
}
  , R7 = {
    key: 0
}
  , B7 = ["onClick"]
  , M7 = {
    key: 1,
    class: "result"
}
  , A7 = {
    key: 0,
    class: "txt"
}
  , P7 = {
    key: 1,
    class: "txt"
}
  , D7 = {
    key: 2,
    class: "txt"
}
  , O7 = {
    key: 3,
    class: "txt"
}
  , q7 = {
    key: 4,
    class: "txt"
}
  , j7 = {
    key: 5,
    class: "txt"
}
  , H7 = {
    key: 6,
    class: "txt"
}
  , W7 = {
    key: 7,
    class: "txt"
}
  , E7 = {
    key: 8,
    class: "txt"
}
  , F7 = {
    class: "num"
}
  , V7 = V({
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
        const {t: o} = vt()
          , r = v(-1)
          , p = T => {
            r.value === T ? r.value = -1 : r.value = T
        }
          , b = v(!1)
          , l = v("")
          , c = async () => {
            await st(Ss({
                orderId: l.value
            })) && (b.value = !1,
            gn(o("xosoTxt96")),
            i("click-cance"))
        }
          , g = T => {
            l.value = T,
            b.value = !0
        }
          , d = xs(c, 1e3)
          , m = T => {
            for (var C = [], h = 0; h < T.length; h++) {
                var I = C.findIndex(function(w) {
                    return w.resultType === T[h].resultType
                });
                I !== -1 ? C[I].result.push("-" + T[h].result) : C.push({
                    resultType: T[h].resultType,
                    result: [T[h].result]
                })
            }
            return C
        }
          , _ = T => {
            const C = k(T);
            return $(C)
        }
          , k = T => {
            let C = [];
            if (T.includes(",")) {
                let h = T.split(",")
                  , I = {};
                for (let w = 0; h.length > w; w++)
                    I = h[w].split("|"),
                    C.push(I);
                return C
            }
            return T
        }
          , $ = T => {
            let C = T[0]
              , h = T[1]
              , I = [];
            for (let x = 0; C.length > x; x++)
                for (let z = 0; h.length > z; z++)
                    I.push(C[x] + h[z]);
            let w = T.slice(2);
            return w.length > 0 ? $([I, ...w]) : I
        }
          , L = T => {
            if (T != null) {
                let C = T.split(",");
                if (C.length > 0)
                    return C
            }
            return []
        }
          , f = T => {
            const C = {
                大: o("big"),
                小: o("small"),
                单: o("odd"),
                双: o("xosoTxt70")
            };
            return C[T] ? C[T].replace(/\|/g, ",") : T.replace(/\|/g, ",")
        }
        ;
        return Ct( () => {}
        ),
        (T, C) => {
            const h = W("svg-icon");
            return n(),
            a("div", h8, [(n(!0),
            a(S, null, B(T.mayrecord, (I, w) => (n(),
            a("div", {
                class: R(r.value === w ? "item active" : "item"),
                key: I,
                onClick: x => p(w)
            }, [t("div", y8, [t("div", null, [t("h4", null, e(u(o)("code" + I.bettingParentTypeNameCode)), 1), t("span", $8, e(I.createTime), 1)]), I.status === 1 ? (n(),
            a("div", T8, [t("p", null, e(u(o)("bettingResultState1")), 1)])) : y("v-if", !0), I.status === 3 ? (n(),
            a("div", C8, [t("p", null, e(u(o)("hasWon")), 1), t("span", null, "+" + e(I.winningAmount), 1)])) : y("v-if", !0), I.status === 2 ? (n(),
            a("div", w8, [t("p", null, e(u(o)("bettingResultState3")), 1), t("span", null, "-" + e(I.realBettingAmount), 1)])) : y("v-if", !0), I.status === 4 ? (n(),
            a("div", L8, [t("p", null, e(u(o)("xosoTxt74")), 1)])) : y("v-if", !0), I.status === 5 ? (n(),
            a("div", N8, [t("p", null, e(u(o)("xosoTxt75")), 1)])) : y("v-if", !0), I.status === 6 ? (n(),
            a("div", z8, [t("p", null, e(u(o)("xosoTxt76")), 1)])) : y("v-if", !0)]), r.value === w ? (n(),
            a("div", I8, [t("div", x8, [I.orderNo ? (n(),
            a("div", S8, [t("div", G8, e(u(o)("orderNo")), 1), t("div", {
                class: "sub",
                onClick: Yt(x => u(Ve)(I.orderNo), ["stop"])
            }, [q(e(I.orderNo) + " ", 1), N(h, {
                name: "copy"
            })], 8, R8)])) : y("v-if", !0), I.issueNo ? (n(),
            a("div", B8, [t("div", M8, e(u(o)("betIssue")), 1), t("div", A8, e(I.issueNo), 1)])) : y("v-if", !0), t("div", P8, [t("div", D8, e(u(o)("area")), 1), T.gVSs == "1" ? (n(),
            a("div", O8, e(u(o)("code" + I.areNameCode)), 1)) : T.gVSs == "2" ? (n(),
            a("div", q8, e(u(o)("code" + I.typeCode)), 1)) : y("v-if", !0)]), T.gVSs == "1" ? (n(),
            a("div", j8, [t("div", H8, e(u(o)("xosoTxt77")), 1), t("div", W8, e(u(o)("code" + I.nameCode)), 1)])) : y("v-if", !0), t("div", E8, [t("div", F8, e(u(o)("gamePlay")), 1), t("div", V8, e(u(o)("code" + I.bettingParentTypeNameCode)), 1)]), t("div", U8, [t("div", K8, e(u(o)("xosoTxt78")), 1), t("div", X8, e(u(o)("code" + I.bettingTypeNameCode)), 1)]), t("div", Q8, [t("div", Z8, e(u(o)("amountMay")), 1), t("div", Y8, e(I.amount), 1)]), t("div", J8, [t("div", t7, e(u(o)("multiple")), 1), t("div", e7, e(I.bettingMultiple), 1)]), t("div", i7, [t("div", n7, e(u(o)("xosoTxt79")), 1), t("div", a7, e(I.totalBetting) + " " + e(u(o)("note")), 1)]), y(` <div class="li" v-if="item.realBettingAmount">
						<div class="lab">{{ $t('afterTaxAmount') }}</div>
						<div class="sub">{{ item.realBettingAmount }}</div>
					</div>
					<div class="li" v-if="item.serviceCharge">
						<div class="lab">{{ $t('tax') }}</div>
						<div class="sub">{{ item.serviceCharge }}</div>
					</div> `)]), o7, t("div", s7, [t("div", l7, [t("div", c7, [q(e(u(o)("bettingnumber")), 1), I.bettingFormat === 1 ? (n(),
            a("span", r7, "(" + e(u(o)("selectNo")) + ")", 1)) : y("v-if", !0), I.bettingFormat === 2 ? (n(),
            a("span", u7, "(" + e(u(o)("xosoTxt80")) + ")", 1)) : y("v-if", !0), I.bettingFormat === 3 ? (n(),
            a("span", d7, "(" + e(u(o)("xosoTxt81")) + ")", 1)) : y("v-if", !0), y(" 选择号码 "), I.bettingFormat == 1 ? (n(),
            a("div", p7, [(n(!0),
            a(S, null, B(_(I.bettingContent), (x, z) => (n(),
            a("span", {
                class: R({
                    active: L(I.winningNum).includes(x)
                }),
                key: z
            }, e(x), 3))), 128))])) : (n(),
            a("div", g7, [(n(!0),
            a(S, null, B(I.bettingContent.split(","), (x, z) => (n(),
            a("span", {
                class: R({
                    active: L(I.winningNum).includes(x)
                }),
                key: z
            }, e(f(x)), 3))), 128))]))])]), t("div", m7, [t("div", b7, e(u(o)("statusMay")), 1), I.status === 1 ? (n(),
            a("div", _7, [t("p", null, e(u(o)("bettingResultState1")), 1)])) : y("v-if", !0), I.status === 3 ? (n(),
            a("div", v7, [t("p", null, e(u(o)("hasWon")), 1)])) : y("v-if", !0), I.status === 2 ? (n(),
            a("div", k7, [t("p", null, e(u(o)("bettingResultState3")), 1)])) : y("v-if", !0), I.status === 4 ? (n(),
            a("div", h7, [t("p", null, e(u(o)("xosoTxt74")), 1)])) : y("v-if", !0), I.status === 5 ? (n(),
            a("div", f7, [t("p", null, e(u(o)("xosoTxt75")), 1)])) : y("v-if", !0), I.status === 6 ? (n(),
            a("div", y7, [t("p", null, e(u(o)("xosoTxt76")), 1)])) : y("v-if", !0)]), t("div", $7, [t("div", T7, e(u(o)("winOrLose")), 1), I.status === 3 ? (n(),
            a("div", C7, " +" + e(I.winningAmount), 1)) : I.status === 2 ? (n(),
            a("div", w7, " -" + e(I.realBettingAmount), 1)) : (n(),
            a("div", L7, "---"))]), I.createTime ? (n(),
            a("div", N7, [t("div", z7, e(u(o)("createTime")), 1), t("div", I7, e(I.createTime), 1)])) : y("v-if", !0), I.openingTime ? (n(),
            a("div", x7, [t("div", S7, e(u(o)("winTrxTime")), 1), t("div", G7, e(I.openingTime), 1)])) : y("v-if", !0)]), I.issueNoStatus === 1 && I.status === 1 && T.gVSs == "1" ? (n(),
            a("div", R7, [t("div", {
                class: "btn",
                onClick: Yt(x => g(I.id), ["stop"])
            }, e(u(o)("xosoTxt82")), 9, B7)])) : y("v-if", !0), y(" 开奖结果 "), I.openingResult ? (n(),
            a("div", M7, [(n(!0),
            a(S, null, B(m(I.openingResult), (x, z) => (n(),
            a("div", {
                class: R(z < 3 ? "result-item jusb" : "result-item"),
                key: z
            }, [x.resultType == 0 ? (n(),
            a("div", A7, e(u(o)("GrandPrize")), 1)) : y("v-if", !0), x.resultType == 1 ? (n(),
            a("div", P7, e(u(o)("firstprize")), 1)) : y("v-if", !0), x.resultType == 2 ? (n(),
            a("div", D7, e(u(o)("secondprize")), 1)) : y("v-if", !0), x.resultType == 3 ? (n(),
            a("div", O7, e(u(o)("thirdprize")), 1)) : y("v-if", !0), x.resultType == 4 ? (n(),
            a("div", q7, e(u(o)("fourprize")), 1)) : y("v-if", !0), x.resultType == 5 ? (n(),
            a("div", j7, e(u(o)("fiveprize")), 1)) : y("v-if", !0), x.resultType == 6 ? (n(),
            a("div", H7, e(u(o)("sixprize")), 1)) : y("v-if", !0), x.resultType == 7 ? (n(),
            a("div", W7, e(u(o)("sevenprize")), 1)) : y("v-if", !0), x.resultType == 8 ? (n(),
            a("div", E7, e(u(o)("eightprize")), 1)) : y("v-if", !0), t("div", F7, [(n(!0),
            a(S, null, B(x.result, (G, M) => (n(),
            a("span", {
                key: M
            }, e(G), 1))), 128))])], 2))), 128))])) : y("v-if", !0)])) : y("v-if", !0)], 10, f8))), 128)), N(Ge, {
                show: b.value,
                "onUpdate:show": C[0] || (C[0] = I => b.value = I),
                title: u(o)("xosoTxt99"),
                onConfirm: u(d)
            }, null, 8, ["show", "title", "onConfirm"])])
        }
    }
});
const U7 = F(V7, [["__scopeId", "data-v-56cdb7a2"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/Home/AllLotteryGames/NewVietnam/MyRecordList.vue"]])
  , K7 = {
    class: "MyGameRecord__C"
}
  , X7 = {
    class: "MyGameRecord__C-body"
}
  , Q7 = {
    key: 0,
    class: "MyGameRecord__C-head"
}
  , Z7 = {
    key: 2,
    class: "MyGameRecord__C-body-empty"
}
  , Y7 = {
    key: 0,
    class: "MyGameRecord__C-foot"
}
  , J7 = {
    class: "MyGameRecord__C-foot-page"
}
  , t9 = V({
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
          , r = ut()
          , p = v(0)
          , b = v(10)
          , l = v(1)
          , c = v([])
          , g = async () => {
            var C, h, I;
            const f = d(o.parmas);
            (o == null ? void 0 : o.gVSs) == "2" && (o != null && o.areId && (f.areId = o == null ? void 0 : o.areId),
            o != null && o.cityCode && (f.typeId = Number(o == null ? void 0 : o.cityCode)));
            const T = await st(o.ApiFun({
                pageSize: b.value,
                pageNo: l.value,
                ...f
            }));
            T && (c.value = ((C = T.data) == null ? void 0 : C.list) || [],
            p.value = ((h = T.data) == null ? void 0 : h.totalPage) || 0,
            l.value = (I = T.data) == null ? void 0 : I.pageNo)
        }
        ;
        function d(f) {
            const T = {};
            for (const C in f)
                f[C] !== "" && (T[C] = f[C]);
            return T
        }
        const m = () => {
            g()
        }
          , _ = Q( () => o.gVSs == "1" ? "AllLotteryGames-XoSoRecord" : o.gVSs == "2" ? "AllLotteryGames-XoSoRecordF" : "")
          , k = f => {
            r.push({
                name: f,
                query: {
                    areId: o.areId,
                    typeId: o.cityCode
                }
            })
        }
          , $ = () => {
            l.value--,
            g()
        }
          , L = () => {
            l.value++,
            g()
        }
        ;
        return i({
            getData: g
        }),
        fe( () => {
            g()
        }
        ),
        (f, T) => {
            var h, I;
            const C = W("van-icon");
            return n(),
            a("div", K7, [t("div", X7, [f.hasHead ? (n(),
            a("div", Q7, [t("div", {
                class: "MyGameRecord__C-head-moreB",
                onClick: T[0] || (T[0] = w => k(_.value || ""))
            }, e(f.$t("more")), 1)])) : y("v-if", !0), (h = c.value) != null && h.length ? (n(),
            J(U7, {
                key: 1,
                mayrecord: c.value,
                onClickCance: m,
                gVSs: f.gVSs
            }, null, 8, ["mayrecord", "gVSs"])) : (n(),
            a("div", Z7, [N(ge)]))]), (I = c.value) != null && I.length ? (n(),
            a("div", Y7, [t("div", {
                class: R(["MyGameRecord__C-foot-previous", {
                    disabled: l.value <= 1
                }]),
                onClick: $
            }, [N(C, {
                name: "arrow-left",
                class: "MyGameRecord__C-icon",
                size: "20"
            })], 2), t("div", J7, e(l.value) + "/" + e(p.value), 1), t("div", {
                class: R(["MyGameRecord__C-foot-next", {
                    disabled: l.value >= p.value
                }]),
                onClick: L
            }, [N(C, {
                name: "arrow",
                class: "MyGameRecord__C-icon",
                size: "20"
            })], 2)])) : y("v-if", !0)])
        }
    }
});
const wn = F(t9, [["__scopeId", "data-v-44e97c4d"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/Home/AllLotteryGames/NewVietnam/MyGameRecord.vue"]])
  , e9 = {
    key: 0,
    class: "WinningTip__C-body-l1 isL"
}
  , i9 = {
    key: 1,
    class: "WinningTip__C-body-l1"
}
  , n9 = {
    key: 2,
    class: "notwinning"
}
  , a9 = {
    key: 3,
    class: "WinningTip__C-body-l2"
}
  , o9 = {
    key: 4,
    class: "WinningTip__C-body-l5"
}
  , s9 = {
    class: "WinningTip__C-body-l5-content"
}
  , l9 = {
    class: "balltext"
}
  , c9 = {
    class: "WinningTip__C-body-l3"
}
  , r9 = {
    key: 0,
    class: "isLose"
}
  , u9 = {
    class: "head"
}
  , d9 = {
    class: "bonus"
}
  , p9 = {
    class: "gameDetail"
}
  , g9 = {
    class: "gameDetail"
}
  , m9 = {
    class: "WinningTip__C-body-l4"
}
  , b9 = ["onClick"]
  , _9 = V({
    __name: "WinningTips",
    setup(s, {expose: i}) {
        const o = Q( () => b.value[0] ? b.value[0].winningAmount == 0 : !1)
          , r = Q( () => b.value[0] || {})
          , p = v(!1)
          , b = v([]);
        let l = v();
        const c = () => {
            clearTimeout(l.value),
            b.value.shift(),
            p.value && b.value.length && (l.value = setTimeout( () => {
                c()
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
                c()
            }
            , 1e3 * 3) : clearTimeout(l.value)
        }
          , d = _ => {
            b.value.push(_),
            p.value && (l.value = setTimeout( () => {
                c()
            }
            , 1e3 * 3))
        }
          , m = () => {
            b.value = []
        }
        ;
        return i({
            showMark: d
        }),
        (_, k) => gt((n(),
        a("div", {
            class: "WinningTip__C",
            onClick: c
        }, [t("div", {
            class: R(["WinningTip__C-body", {
                isL: o.value
            }])
        }, [o.value ? (n(),
        a("div", e9, e(_.$t("k3WarningTip1")), 1)) : y("v-if", !0), o.value ? y("v-if", !0) : (n(),
        a("div", i9, e(_.$t("k3WarningTip2")), 1)), o.value ? (n(),
        a("div", n9)) : y("v-if", !0), o.value ? y("v-if", !0) : (n(),
        a("div", a9, e(_.$t("code" + r.value.bettingParentTypeNameCode)) + "/" + e(_.$t("code" + r.value.bettingTypeNameCode)), 1)), o.value ? y("v-if", !0) : (n(),
        a("div", o9, [t("div", s9, [(n(!0),
        a(S, null, B(r.value.openingResult, ($, L) => (n(),
        a("div", {
            class: "ball",
            key: L
        }, [t("div", l9, e($), 1)]))), 128))])])), t("div", c9, [o.value ? (n(),
        a("div", r9, e(_.$t("winTips4")), 1)) : y("v-if", !0), o.value ? y("v-if", !0) : (n(),
        a(S, {
            key: 1
        }, [t("div", u9, e(_.$t("winTips5")), 1), t("div", d9, e(u(Lt)(r.value.winningAmount)), 1)], 64)), t("div", p9, e(_.$t(`code${r.value.typeCode}`)), 1), t("div", g9, e(_.$t("winTips6")) + e(r.value.issueNo), 1)]), t("div", m9, [t("div", {
            class: R(["acitveBtn", {
                active: p.value
            }]),
            onClick: Yt(g, ["stop"])
        }, null, 10, b9), q(" " + e(_.$t("autoShutOff3s")), 1)]), t("div", {
            class: "closeBtn",
            onClick: m
        })], 2)], 512)), [[Zt, b.value.length]])
    }
});
const v9 = F(_9, [["__scopeId", "data-v-eb0f5940"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/Home/AllLotteryGames/NewVietnam/WinningTips.vue"]])
  , Ln = s => (It("data-v-b1e14027"),
s = s(),
xt(),
s)
  , k9 = {
    class: "NewVietnam__C"
}
  , h9 = Ln( () => t("div", {
    class: "bottombg"
}, null, -1))
  , f9 = {
    class: "box p-l-10 p-r-10 p-t-10 p-b-10"
}
  , y9 = ["src"]
  , $9 = {
    class: "title c-tc"
}
  , T9 = {
    key: 0,
    class: "titlebets c-tc border60"
}
  , C9 = {
    class: "box"
}
  , w9 = {
    class: "c-row"
}
  , L9 = {
    key: 2,
    class: R("c-row c-flex-warp compound")
}
  , N9 = {
    key: 0,
    class: "item"
}
  , z9 = {
    class: "title"
}
  , I9 = {
    class: "numcontainer"
}
  , x9 = {
    key: 1,
    class: "item"
}
  , S9 = {
    class: "title"
}
  , G9 = {
    class: "numcontainer"
}
  , R9 = {
    key: 2,
    class: "item"
}
  , B9 = {
    class: "title"
}
  , M9 = {
    class: "numcontainer"
}
  , A9 = {
    key: 3,
    class: "item"
}
  , P9 = {
    class: "title"
}
  , D9 = {
    class: "numcontainer"
}
  , O9 = {
    key: 4,
    class: "item"
}
  , q9 = {
    class: "numcontainer"
}
  , j9 = {
    class: "popup-info"
}
  , H9 = {
    class: "popup-info-item c-row c-row-between"
}
  , W9 = {
    class: "tit"
}
  , E9 = {
    class: "c-row c-row-between stepper-box"
}
  , F9 = {
    class: "popup-info-item c-row c-flew-end"
}
  , V9 = {
    class: "c-row multiple-box"
}
  , U9 = ["onClick"]
  , K9 = {
    class: "c-row c-row-between c-row-middle quantity"
}
  , X9 = {
    class: "c-row c-row-middle-center"
}
  , Q9 = Ln( () => t("span", {
    class: "line"
}, "|", -1))
  , Z9 = {
    class: "num"
}
  , Y9 = {
    class: "c-row c-row-middle-center"
}
  , J9 = Ln( () => t("span", {
    class: "line"
}, "|", -1))
  , tL = {
    class: "num"
}
  , eL = {
    class: "wallet c-row c-row-between c-row-middle"
}
  , iL = {
    class: "txt c-row"
}
  , nL = {
    class: "num c-row c-row-middle"
}
  , aL = {
    class: "balance c-row c-row-middle"
}
  , oL = {
    class: "txt"
}
  , sL = {
    class: "num yellow"
}
  , lL = {
    key: 0,
    class: "wallet c-row c-row-between c-row-middle"
}
  , cL = {
    class: "txt c-row bg7172"
}
  , rL = ["src"]
  , uL = {
    class: "popup-info-item c-row c-row-middle"
}
  , dL = {
    class: "agree p-r-15"
}
  , pL = {
    class: "popup-btn c-row c-row-between"
}
  , gL = {
    class: "left"
}
  , mL = {
    class: "right"
}
  , bL = {
    class: ""
}
  , _L = {
    class: "areList"
}
  , vL = ["src"]
  , kL = {
    class: "itemsC"
}
  , hL = ["onClick"]
  , fL = {
    class: "PreSale"
}
  , yL = {
    class: "head"
}
  , $L = {
    class: "body"
}
  , TL = {
    class: "foot"
}
  , CL = ["src"]
  , wL = ["src"]
  , LL = {
    class: "font36"
}
  , NL = {
    class: "tipMsg"
}
  , zL = V({
    __name: "index",
    setup(s) {
        var Pn, Dn;
        const i = ut()
          , o = Qe()
          , {t: r} = vt()
          , p = v(!1)
          , b = Q( () => {
            var j, E;
            return _.value ? (j = _.value) == null ? void 0 : j.type : (E = o.query) == null ? void 0 : E.type
        }
        )
          , l = v(i.currentRoute.value.query.nameCode)
          , c = v(Number((Pn = o.query) == null ? void 0 : Pn.areId) || 1)
          , g = Q( () => l.value ? r("code" + l.value) : "")
          , d = v((Dn = o.query) == null ? void 0 : Dn.code)
          , m = v()
          , _ = v()
          , k = Ht({
            bettingParentType: "",
            areId: "",
            startDate: "",
            endDate: ""
        })
          , $ = new Date
          , L = `${_e($).format("YYYY-MM-DD")} 00:00:00`
          , f = `${_e($).format("YYYY-MM-DD")} 23:59:59`;
        k.startDate = L,
        k.endDate = f;
        const T = v(!1)
          , C = v([])
          , h = v([])
          , I = v({})
          , w = v(0)
          , x = v(1)
          , z = v(0)
          , G = v(1)
          , M = v(1)
          , A = v("")
          , P = v("")
          , H = v("00:00:00")
          , X = v(1.995)
          , at = v(1)
          , ct = v([])
          , it = v(0)
          , ot = v("")
          , Y = v(1)
          , dt = v("")
          , Rt = v([])
          , Ot = v(0)
          , bt = v(0)
          , qt = v(0)
          , Vt = v(0)
          , yt = v("")
          , Tt = v()
          , wt = v(1e3)
          , $t = v([])
          , lt = v([])
          , Z = v([])
          , tt = v([])
          , O = v([])
          , nt = v([])
          , ft = v("1000")
          , Bt = v(1)
          , ve = v(!1)
          , ae = Q( () => !(Be.value > ei.value || te.value <= 0))
          , ze = v(["000/099", "100/199", "200/299", "300/399", "400/499", "500/599", "600/699", "700/799", "800/899", "900/999"])
          , kt = v("000/099")
          , Ie = v(0)
          , Re = v(!1)
          , xe = v(1)
          , Fe = v(1)
          , zt = v(0)
          , $e = v(0)
          , ti = v(0)
          , Te = v("GameRecord")
          , Vi = {
            GameRecord: v8,
            MyGameRecord: wn
        }
          , te = v(1)
          , wi = v()
          , Xt = v(!1)
          , ki = v(!0)
          , Be = v(0)
          , ei = v(0)
          , qe = v(0)
          , ii = v(!1)
          , U = v()
          , et = v(!1)
          , mt = v("")
          , Nt = v("")
          , Wt = Q( () => {
            if (b.value == "1")
                return Ta;
            if (b.value == "2")
                return Ca
        }
        )
          , At = j => {
            const E = String(Math.floor(Ut.value % 3600 / 60)).padStart(2, "0")
              , K = String(Ut.value % 60).padStart(2, "0");
            return `${E}:${K}`
        }
          , Ut = v()
          , jt = v(null)
          , ee = v("00:00")
          , le = v(!1)
          , je = () => {
            jt.value = setInterval( () => {
                Ut.value <= 0 ? (ee.value = "00:00",
                setTimeout( () => {
                    le.value = !0
                }
                , 500),
                clearInterval(jt.value),
                Me(),
                setTimeout( () => {
                    ai(!0)
                }
                , 5e3)) : (le.value = !1,
                ee.value = At(Ut.value),
                Ut.value--)
            }
            , 1e3)
        }
          , pe = v(null)
          , hi = (j, E) => {
            clearInterval(qe.value),
            ve.value = !1,
            qe.value = (E - j) / 1e3,
            pe.value = setInterval( () => {
                if (qe.value <= 0)
                    clearInterval(pe.value),
                    H.value = "00:00:00",
                    ve.value = !0;
                else {
                    const K = String(Math.floor(qe.value / 3600)).padStart(2, "0")
                      , pt = String(Math.floor(qe.value % 3600 / 60)).padStart(2, "0")
                      , ht = String(qe.value % 60).padStart(2, "0");
                    H.value = K + ":" + pt + ":" + ht,
                    qe.value--
                }
            }
            , 1e3)
        }
        ;
        function ni() {
            _.value || (he({
                message: r("xosoTip5"),
                wordBreak: "break-word"
            }),
            setTimeout(function() {
                An("AllLotteryGames-XoSo")
            }, 2e3))
        }
        const Me = async () => {
            let j;
            if (b.value == "1") {
                const ht = _e(o.query.day).format("YYYY-MM-DD HH:mm:ss");
                j = await st(wa({
                    dateTime: ht
                }))
            } else
                b.value == "2" && (j = await st(La({
                    are: c.value,
                    typeId: Number(d.value)
                })));
            j.data.length == 0 && ni();
            let E = j.data.find(ht => ht.day == o.query.day);
            P.value = E.day;
            let K = E.areInfos.find(ht => (ht == null ? void 0 : ht.areId) == c.value);
            const pt = K == null ? void 0 : K.serverTime;
            if (_.value = K.areIssueNos.find(ht => ht.code == d.value),
            _.value || ni(),
            b.value == "1") {
                const ht = K == null ? void 0 : K.closingTime;
                clearInterval(pe.value),
                hi(new Date(pt.replace(/-/g, "/")).getTime(), new Date(ht.replace(/-/g, "/")).getTime())
            } else
                b.value == "2" && (Ut.value = (new Date(_.value.endTime.replace(/-/g, "/")).getTime() - new Date(pt.replace(/-/g, "/")).getTime()) / 1e3,
                clearInterval(jt.value),
                je())
        }
        ;
        let He = null;
        const Li = v("")
          , zn = v()
          , ai = async (j=!1) => {
            var pt, ht, Kt, Qt, me, be, _t, St;
            if (p.value || b.value != "2")
                return;
            let E, K = !0;
            if (Te.value === "GameRecord") {
                if (E = await st($a({
                    pageSize: 10,
                    pageNo: 1,
                    areId: c.value,
                    typeId: Number(d.value)
                })),
                E) {
                    if (((ht = (pt = E.data) == null ? void 0 : pt.list) == null ? void 0 : ht.length) > 0 && (Li.value.trim().length == 0 || Li.value != ((Qt = (Kt = E.data) == null ? void 0 : Kt.list[0]) == null ? void 0 : Qt.issueNumber)) && (K = !1,
                    Li.value = (be = (me = E.data) == null ? void 0 : me.list[0]) == null ? void 0 : be.issueNumber),
                    K == !0 && j) {
                        clearTimeout(He),
                        He = setTimeout( () => {
                            ai(!0)
                        }
                        , 1e3);
                        return
                    }
                    I.value = (_t = E.data) == null ? void 0 : _t.list[0],
                    zn.value = E.data,
                    ie( () => {
                        U.value.getData(!1, zn.value)
                    }
                    )
                }
            } else if (Te.value === "MyGameRecord" && (E = await st(Gs({
                areId: c.value,
                typeId: Number(d.value)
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
        function Ka() {
            let j = JSON.parse(sessionStorage.getItem("xosoList") || "")
              , E = [];
            for (let K = 0; K < j.areInfos.length; K++)
                E.push({
                    text: r("code" + j.areInfos[K].areNameCode),
                    value: j.areInfos[K].areId,
                    disabled: !0,
                    info: j.areInfos[K].areIssueNos
                });
            C.value = E
        }
        function Xa(j, E) {
            var K;
            if (d.value == j.code) {
                Re.value = !1;
                return
            }
            Zi(),
            c.value = E,
            l.value = j.nameCode,
            d.value = j.code,
            w.value = 0,
            z.value = 0,
            x.value = h.value.length > 0 ? (K = h == null ? void 0 : h.value[0]) == null ? void 0 : K.categoryId : 1,
            Re.value = !1,
            Qa(j, E),
            _.value = j,
            j.type == "2" && (ve.value = !1,
            ai()),
            Me(),
            In(),
            ie( () => {
                Te.value === "MyGameRecord" && U.value.getData(!0)
            }
            )
        }
        function Qa(j, E) {
            const K = jo("hash");
            K.code = j == null ? void 0 : j.code,
            K.nameCode = j == null ? void 0 : j.nameCode,
            K.type = j == null ? void 0 : j.type,
            K.areId = E
        }
        const In = async () => {
            var E, K, pt, ht, Kt, Qt, me, be;
            xn(),
            oe();
            let j;
            b.value == "1" ? j = await st(Rs({
                areaId: c.value
            })) : b.value == "2" && (j = await st(Bs({
                areaId: c.value,
                typeId: Number(d.value)
            }))),
            j && (h.value = (K = (E = j.data) == null ? void 0 : E.areaConfigList[0]) == null ? void 0 : K.gameCategoryList,
            localStorage.setItem("gameCategoryList", JSON.stringify((pt = j.data.areaConfigList[0]) == null ? void 0 : pt.gameCategoryList)),
            A.value = (Kt = (ht = h == null ? void 0 : h.value[0]) == null ? void 0 : ht.gamePlayList[0]) == null ? void 0 : Kt.playNameCode,
            G.value = (me = (Qt = h == null ? void 0 : h.value[0]) == null ? void 0 : Qt.gamePlayList[0]) == null ? void 0 : me.playId,
            x.value = (be = h == null ? void 0 : h.value[0]) == null ? void 0 : be.categoryId,
            Ui())
        }
          , Za = (j, E) => {
            oe(),
            w.value = E,
            x.value = j,
            z.value = 0,
            G.value = h == null ? void 0 : h.value[E].gamePlayList[0].playId,
            M.value = h.value[E].gamePlayList[0].betType,
            A.value = h.value[E].gamePlayList[0].playNameCode,
            Ie.value = 0,
            Ui()
        }
          , Ya = (j, E, K, pt) => {
            z.value = E,
            G.value = j,
            A.value = K,
            M.value = Number(pt),
            Ie.value = 0,
            Ui(),
            oe()
        }
          , Ui = async () => {
            var E, K, pt, ht, Kt, Qt, me, be, _t, St, se, Gt, Yi, On, qn, jn, Hn, Wn, En, Fn, Vn;
            xn();
            let j;
            b.value == "1" ? j = await st(Ms({
                areaId: c.value,
                categoryId: x.value,
                playId: G.value
            })) : b.value == "2" && (j = await st(As({
                areaId: c.value,
                categoryId: x.value,
                playId: G.value
            }))),
            ot.value = (E = j.data) == null ? void 0 : E.betMethod,
            dt.value = (K = j.data) == null ? void 0 : K.betScopeConfig,
            Ot.value = (pt = j.data) == null ? void 0 : pt.isThreeNumber,
            bt.value = (ht = j.data) == null ? void 0 : ht.betNumber,
            yt.value = (Kt = j.data) == null ? void 0 : Kt.fastSpeciaSelectNo,
            qt.value = (Qt = j.data) == null ? void 0 : Qt.fastRandomType,
            Vt.value = (me = j.data) == null ? void 0 : me.fastSpeciaType,
            ti.value = (be = j.data) == null ? void 0 : be.playOddInfo.defaultOdds,
            X.value = (_t = j.data) == null ? void 0 : _t.playOddInfo.oddsOrAmount,
            zt.value = (St = j.data) == null ? void 0 : St.playOddInfo.bettingAmount,
            Rt.value = (Gt = (se = j.data) == null ? void 0 : se.fastRandomSelecNo) == null ? void 0 : Gt.split(",").map(Number),
            ct.value = (On = (Yi = j.data) == null ? void 0 : Yi.playOddInfo.bettingMultiple) == null ? void 0 : On.split(",").map(Number),
            te.value = (jn = (qn = j.data) == null ? void 0 : qn.playOddInfo.bettingMultiple) == null ? void 0 : jn.split(",")[0],
            Fe.value = (Hn = j.data) == null ? void 0 : Hn.perBetNumber,
            x.value == 8 && (nt.value = (Wn = j.data) == null ? void 0 : Wn.funPlayOddList),
            Ja((En = j.data) == null ? void 0 : En.betMethod),
            eo((Fn = j.data) == null ? void 0 : Fn.betNumber),
            io((Vn = j.data) == null ? void 0 : Vn.isThreeNumber)
        }
          , Ja = j => {
            j != null && j.includes("1") ? Y.value = 1 : x.value === 4 || x.value === 8 ? Y.value == 1 : Y.value = 3
        }
          , to = (j, E) => {
            ft.value = j.oddTypeName,
            Bt.value = j.oddsOrAmount,
            O.value = [ft.value],
            Et(3, bt.value)
        }
          , eo = j => {
            j == 10 ? xe.value = 1 : j == 8 ? xe.value = 2 : j == 4 ? xe.value = 3 : j == 3 ? xe.value = 4 : j == 2 ? xe.value = 5 : xe.value = 0
        }
          , io = j => {
            j == 1 && (Tt.value = kt.value.split("/")[0][0].toString())
        }
          , xn = () => {
            Y.value = 1,
            X.value = 0,
            zt.value = 0,
            ct.value = [],
            ot.value = "",
            dt.value = "",
            Rt.value = [],
            Ot.value = 0,
            bt.value = 0,
            yt.value = "",
            qt.value = 0,
            Vt.value = 0,
            wt.value = 1e3,
            Tt.value = ""
        }
          , oe = () => {
            $t.value = [],
            lt.value = [],
            Z.value = [],
            tt.value = [],
            O.value = [],
            at.value = 0,
            ft.value = "1000",
            Be.value = 0,
            $e.value = 0,
            te.value = 1,
            Nt.value = "",
            wt.value = 1e3,
            ie( () => {
                m.value && m.value.cleardata()
            }
            )
        }
          , no = j => {
            Nt.value = j;
            let K = j.split(",").flatMap(pt => pt.split("|"));
            O.value = K.map(String),
            Et(Y.value, bt.value)
        }
          , ao = (j, E, K, pt) => {
            j == "Thousand" ? pt == "all" ? $t.value = Ni(E, K) : pt == "big" ? $t.value = Ce(E, K, "big", 0) : pt == "small" ? $t.value = Ce(E, K, "small", 0) : pt == "odd" ? $t.value = we(E, K, "odd", 0) : $t.value = we(E, K, "even", 0) : j == "hundred" ? pt == "all" ? lt.value = Ni(E, K) : pt == "big" ? lt.value = Ce(E, K, "big", 0) : pt == "small" ? lt.value = Ce(E, K, "small", 0) : pt == "odd" ? lt.value = we(E, K, "odd", 0) : lt.value = we(E, K, "even", 0) : j == "ten" ? pt == "all" ? Z.value = Ni(E, K) : pt == "big" ? Z.value = Ce(E, K, "big", 0) : pt == "small" ? Z.value = Ce(E, K, "small", 0) : pt == "odd" ? Z.value = we(E, K, "odd", 0) : Z.value = we(E, K, "even", 0) : pt == "all" ? tt.value = Ni(E, K) : pt == "big" ? tt.value = Ce(E, K, "big", 0) : pt == "small" ? tt.value = Ce(E, K, "small", 0) : pt == "odd" ? tt.value = we(E, K, "odd", 0) : tt.value = we(E, K, "even", 0),
            Et(Y.value, bt.value)
        }
          , oo = (j, E) => {
            if (j == 0)
                E == "even" ? (oe(),
                O.value = we(0, 99, "even", 2),
                Et(Y.value, bt.value)) : E == "big" ? (oe(),
                O.value = Ce(0, 99, "big", 2),
                Et(Y.value, bt.value)) : E == "small" ? (oe(),
                O.value = Ce(0, 99, "small", 2),
                Et(Y.value, bt.value)) : E == "odd" ? (oe(),
                O.value = we(0, 99, "odd", 2),
                Et(Y.value, bt.value)) : (oe(),
                O.value = Xn(0, 99, 2),
                Et(Y.value, bt.value));
            else {
                let K = Number(kt.value.split("/")[0])
                  , pt = Number(kt.value.split("/")[1]);
                E == "even" ? (oe(),
                O.value = we(K, pt, "even", 3),
                Et(Y.value, bt.value)) : E == "big" ? (oe(),
                O.value = Ce(K, pt, "big", 3),
                Et(Y.value, bt.value)) : E == "small" ? (oe(),
                O.value = Ce(K, pt, "small", 3),
                Et(Y.value, bt.value)) : E == "odd" ? (oe(),
                O.value = we(K, pt, "odd", 3),
                Et(Y.value, bt.value)) : (oe(),
                O.value = Xn(K, pt, 3),
                Et(Y.value, bt.value))
            }
        }
          , so = (j, E, K) => {
            if (j == "") {
                let pt = E + "" + K;
                O.value.includes(pt) ? O.value = O.value.filter(function(ht) {
                    return ht != pt
                }) : O.value.push(pt)
            } else {
                let pt = j + "" + E + K;
                O.value.includes(pt) ? O.value = O.value.filter(function(ht) {
                    return ht != pt
                }) : O.value.push(pt)
            }
            Et(Y.value, bt.value)
        }
          , lo = (j, E) => {
            j == "Thousand" ? $t.value.includes(E) ? $t.value = $t.value.filter(function(K) {
                return K != E
            }) : $t.value.push(E) : j == "Hundred" ? lt.value.includes(E) ? lt.value = lt.value.filter(function(K) {
                return K != E
            }) : lt.value.push(E) : j == "ten" ? Z.value.includes(E) ? Z.value = Z.value.filter(function(K) {
                return K != E
            }) : Z.value.push(E) : tt.value.includes(E) ? tt.value = tt.value.filter(function(K) {
                return K != E
            }) : tt.value.push(E),
            Et(Y.value, bt.value)
        }
          , co = (j, E) => {
            Ie.value = E,
            kt.value = j,
            wt.value = 1e3,
            Tt.value = kt.value.split("/")[0][0].toString(),
            oe()
        }
          , ro = (j, E, K) => {
            if (wt.value = E,
            K == 0)
                O.value = Qn(Number(j) * bt.value, 0, 99, K),
                Et(Y.value, bt.value);
            else {
                let pt = Number(kt.value.split("/")[0])
                  , ht = Number(kt.value.split("/")[1]);
                O.value = Qn(Number(j), pt, ht, K),
                Et(Y.value, bt.value)
            }
        }
          , uo = j => {
            Y.value = j,
            oe()
        }
          , po = () => {
            Xt.value = !1,
            oe()
        }
          , go = j => {}
          , mo = () => {
            ii.value = !1,
            ki.value = !0
        }
          , bo = () => {
            Xt.value = !1,
            te.value = 1,
            Et(Y.value, bt.value)
        }
          , Sn = () => {
            const j = h.value[w.value].gamePlayList[z.value].availableBetNumber
              , E = h.value[w.value].gamePlayList[z.value].eachIssueBetMaxWinningAmount;
            return $e.value > j ? Pt(r("xosoTip1", [j])) : Be.value > E ? Pt(r("xosoTip2", [E])) : !0
        }
          , _o = async () => {
            var E, K, pt, ht;
            if (Sn() === !0) {
                if ($e.value > 5e3)
                    return Pt(r("xosoTxt94"));
                if (Y.value == 1)
                    (E = dt.value) != null && E.includes("4") ? tt.value.length > 0 && Z.value.length > 0 && lt.value.length > 0 && $t.value.length > 0 ? Xt.value = !0 : Pt(r("xosoTxt95")) : (K = dt.value) != null && K.includes("3") ? tt.value.length > 0 && Z.value.length > 0 && lt.value.length > 0 ? Xt.value = !0 : Pt(r("xosoTxt95")) : (pt = dt.value) != null && pt.includes("2") ? tt.value.length > 0 && Z.value.length > 0 && x.value != 4 || Z.value.length > 0 && x.value == 4 ? Xt.value = !0 : Pt(r("xosoTxt95")) : (ht = dt.value) != null && ht.includes("1") ? tt.value.length > 0 ? Xt.value = !0 : Pt(r("xosoTxt95")) : O.value.length > 0 && x.value == 8 ? Xt.value = !0 : Pt(r("xosoTxt95"));
                else if (Y.value == 3)
                    Gn(bt.value, O.value);
                else if (Y.value == 2) {
                    if (!il.inputrule.test(Nt.value))
                        return Pt({
                            message: r(nl.inputtip),
                            wordBreak: "break-word"
                        });
                    for (let Kt = 0; Kt < O.value.length; Kt++)
                        if (O.value[Kt].toString().length != Fe.value)
                            return Pt(r("xosoTxt95"));
                    if (Ps(O.value))
                        return Pt(r("xosoTxt98"));
                    Gn(bt.value, O.value)
                } else
                    x.value == 8 && O.value.length === 1 ? Xt.value = !0 : Pt(r("xosoTxt95"));
                Et(Y.value, bt.value)
            }
        }
          , Gn = (j, E) => {
            j == 1 ? E.length > 0 ? Xt.value = !0 : Pt(r("xosoTxt95")) : j == 2 ? E.length % 2 == 0 ? Xt.value = !0 : Pt(r("xosoTxt95")) : j == 3 ? E.length % 3 == 0 ? Xt.value = !0 : Pt(r("xosoTxt95")) : j == 4 ? E.length % 4 == 0 ? Xt.value = !0 : Pt(r("xosoTxt95")) : j == 8 ? E.length % 8 == 0 ? Xt.value = !0 : Pt(r("xosoTxt95")) : j == 10 && (E.length % 10 == 0 ? Xt.value = !0 : Pt(r("xosoTxt95")))
        }
          , Ki = v(null)
          , vo = async () => {
            Ki.value && clearTimeout(Ki.value),
            Ki.value = setTimeout(async () => {
                var Qt, me, be;
                if (le.value)
                    return he({
                        message: r("xosoTip6"),
                        wordBreak: "break-word"
                    });
                if (!ae.value || Sn() !== !0)
                    return;
                let E = []
                  , K = "";
                if (Y.value == 1 ? dt.value.toString().includes("4") ? K = $t.value.join("|") + "," + lt.value.join("|") + "," + Z.value.join("|") + "," + tt.value.join("|") : dt.value.toString().includes("3") ? K = lt.value.join("|") + "," + Z.value.join("|") + "," + tt.value.join("|") : dt.value.toString().includes("2") ? x.value == 4 ? K = Z.value.join(",") : K = Z.value.join("|") + "," + tt.value.join("|") : x.value == 4 ? (K = tt.value.join(","),
                Y.value = 3) : x.value == 8 && (K = O.value[0]) : [2, 3].includes(Y.value) ? bt.value == 1 ? K = O.value.join(",") : bt.value == 2 ? K = O.value.reduce( (St, se, Gt) => (Gt % 2 === 0 && St.push(se + "|" + O.value[Gt + 1]),
                St), []).join(",") : bt.value == 3 ? K = O.value.reduce( (St, se, Gt) => (Gt % 3 === 0 && St.push(se + "|" + O.value[Gt + 1] + "|" + O.value[Gt + 2]),
                St), []).join(",") : bt.value == 4 ? K = O.value.reduce( (St, se, Gt) => (Gt % 4 === 0 && St.push(se + "|" + O.value[Gt + 1] + "|" + O.value[Gt + 2] + "|" + O.value[Gt + 3]),
                St), []).join(",") : bt.value == 8 ? K = O.value.reduce( (St, se, Gt) => (Gt % 8 === 0 && St.push(se + "|" + O.value[Gt + 1] + "|" + O.value[Gt + 2] + "|" + O.value[Gt + 3] + "|" + O.value[Gt + 4] + "|" + O.value[Gt + 5] + "|" + O.value[Gt + 6] + "|" + O.value[Gt + 7]),
                St), []).join(",") : K = O.value.reduce( (St, se, Gt) => (Gt % 10 === 0 && St.push(se + "|" + O.value[Gt + 1] + "|" + O.value[Gt + 2] + "|" + O.value[Gt + 3] + "|" + O.value[Gt + 4] + "|" + O.value[Gt + 5] + "|" + O.value[Gt + 6] + "|" + O.value[Gt + 7] + "|" + O.value[Gt + 8] + "|" + O.value[Gt + 9]),
                St), []).join(",") : x.value === 8 && bt.value == 1 && (K = O.value[0],
                $e.value = bt.value),
                [4, 8].includes(x.value) && (Y.value = 3),
                K.replace(",", "").trim().length == 0 || $e.value == 0)
                    return;
                E.push({
                    bettingParentType: x.value,
                    bettingType: M.value,
                    bettingFormat: Y.value,
                    bettingContent: K,
                    totalBetting: $e.value,
                    initialAmount: zt.value,
                    bettingMultiple: te.value,
                    defaultOdds: ti.value
                });
                let[pt,ht] = [null, null]
                  , Kt = ca((Qt = _.value) == null ? void 0 : Qt.issueNo);
                if (b.value == "1" ? [pt,ht] = await ne(Ds({
                    areId: c.value,
                    issueNo: (me = _.value) == null ? void 0 : me.issueNo,
                    xosoBettingData: E
                })) : b.value == "2" && ([pt,ht] = await ne(Os({
                    areId: c.value,
                    typeId: Number(d.value),
                    issueNo: (be = _.value) == null ? void 0 : be.issueNo,
                    xosoBettingData: E
                }))),
                ht) {
                    x.value === 4 && (Y.value = 1),
                    Xt.value = !1;
                    const _t = Rn(ht == null ? void 0 : ht.msgCode, ht == null ? void 0 : ht.msg);
                    mt.value = _t,
                    Ie.value = 0,
                    oe(),
                    Qi(),
                    Te.value === "MyGameRecord" && U.value.getData(),
                    setTimeout( () => {
                        Bn(Kt)
                    }
                    , Number(Ut.value * 1e3) + 5e3)
                } else {
                    Xt.value = !1;
                    const _t = Rn(ht == null ? void 0 : ht.msgCode, ht == null ? void 0 : ht.msg);
                    mt.value = _t
                }
            }
            , 500)
        }
          , ko = () => {
            setTimeout( () => {
                et.value && (et.value = !1)
            }
            , 1500)
        }
          , Rn = (j, E) => {
            let K = "";
            switch (j) {
            case 345:
                K = r("xosoTip2", [E]),
                T.value = !0;
                break;
            case 346:
                K = r("xosoTip3"),
                T.value = !0;
                break;
            case 347:
                K = r("xosoTip3"),
                T.value = !0;
                break;
            case 348:
                K = r("xosoTip1", [E]),
                T.value = !0;
                break;
            case 349:
                K = r("xosoTip4"),
                T.value = !0;
                break;
            default:
                K = "code" + j,
                et.value = !0,
                ko();
                break
            }
            return K
        }
          , ho = () => {
            T.value = !1
        }
        ;
        let Xi = null;
        async function Bn(j) {
            if (p.value || b.value != "2")
                return;
            const E = await st(qs({
                issueNo: j
            }));
            if (E) {
                if (E.data.status == 1) {
                    clearTimeout(Xi),
                    Xi = setTimeout( () => {
                        Bn(j)
                    }
                    , 1e3);
                    return
                }
                wi.value.showMark(E.data),
                Te.value === "MyGameRecord" && U.value.getData()
            }
        }
        const fo = j => {
            j <= 0 || (j >= 5e4 ? te.value = 5e4 : te.value = j),
            Et(Y.value, bt.value)
        }
          , yo = (j, E) => {
            it.value = E,
            te.value = j,
            Et(Y.value, bt.value)
        }
          , Mn = j => {
            switch (j) {
            case 1:
                te.value > 1 && (te.value--,
                Et(Y.value, bt.value));
                break;
            case 2:
                te.value++,
                Et(Y.value, bt.value);
                break
            }
        }
          , Et = (j, E) => {
            E != 0 && ($e.value = $o(j, E),
            Be.value = $e.value * zt.value * te.value * ti.value,
            x.value === 8 ? at.value = Bt.value : at.value = X.value)
        }
          , $o = (j, E) => {
            let K = 0;
            if (j == 1) {
                let pt = $t.value.length
                  , ht = lt.value.length
                  , Kt = Z.value.length
                  , Qt = tt.value.length;
                return dt.value.toString().includes("4") ? K = pt * ht * Kt * Qt : dt.value.toString().includes("3") ? K = ht * Kt * Qt : dt.value.toString().includes("2") ? x.value === 4 ? K = Kt : K = Kt * Qt : dt.value.toString().includes("1") ? K = Qt : x.value === 8 && (K = 1),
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
          , To = () => {
            i.go(-1)
        }
          , An = j => {
            var E;
            i.push({
                name: j,
                query: {
                    id: (E = o.query) == null ? void 0 : E.id
                }
            })
        }
          , Qi = async () => {
            const j = await st(mn());
            j && (ei.value = (j == null ? void 0 : j.data.amount) || 0)
        }
        ;
        function Co(j) {
            Te.value = j,
            Te.value == "GameRecord" && ie( () => {
                U.value.getData()
            }
            )
        }
        Ka(),
        Me(),
        b.value == "2" && ai(),
        In(),
        Qi();
        function Zi() {
            clearInterval(pe.value),
            clearInterval(jt.value),
            clearTimeout(He),
            clearTimeout(Xi)
        }
        xi( () => {
            p.value = !0,
            Zi()
        }
        );
        const wo = qo();
        return Mt(wo, (j, E) => {
            j === "visible" && E === "hidden" ? (Me(),
            b.value == "2" && ai(),
            Qi()) : Zi()
        }
        ),
        (j, E) => {
            var me, be;
            const K = W("NavBar")
              , pt = W("van-field")
              , ht = W("van-checkbox")
              , Kt = W("van-button")
              , Qt = W("van-popup");
            return n(),
            a(S, null, [t("div", k9, [N(K, {
                "left-arrow": "",
                onClickLeft: To,
                class: "main"
            }, {
                center: D( () => [t("div", {
                    class: "centercity",
                    onClick: E[0] || (E[0] = _t => Re.value = !0)
                }, [q(e(g.value) + " ", 1), h9])]),
                _: 1
            }), y("彩种及玩法"), N(Bw, {
                gameCategoryList: h.value,
                colortab: w.value,
                playtab: z.value,
                onColorupdate: Za,
                onUpdate: Ya
            }, null, 8, ["gameCategoryList", "colortab", "playtab"]), y("玩法说明"), b.value == "1" ? (n(),
            J(rw, {
                key: 0,
                defaultcityname: g.value,
                defaultplayname: A.value,
                defaultexpiredate: P.value,
                colorId: x.value,
                issue: (me = _.value) == null ? void 0 : me.issueNo,
                time: H.value,
                odds: X.value,
                areId: c.value
            }, null, 8, ["defaultcityname", "defaultplayname", "defaultexpiredate", "colorId", "issue", "time", "odds", "areId"])) : b.value == "2" ? (n(),
            J(Sw, {
                key: 1,
                defaultcityname: g.value,
                defaultplayname: A.value,
                colorId: x.value,
                issue: (be = _.value) == null ? void 0 : be.issueNo,
                time: ee.value,
                odds: X.value,
                areId: c.value,
                resultList: I.value,
                isShowPreparing: le.value
            }, null, 8, ["defaultcityname", "defaultplayname", "colorId", "issue", "time", "odds", "areId", "resultList", "isShowPreparing"])) : y("v-if", !0), y("趣味玩法"), x.value === 8 ? (n(),
            J(M6, {
                key: 2,
                funplaylist: nt.value,
                numbercon: ft.value,
                onSelectvalue: to
            }, null, 8, ["funplaylist", "numbercon"])) : (n(),
            a(S, {
                key: 3
            }, [y("选择号码，输入号码，快捷选号"), N(z6, {
                ref_key: "numberselectRef",
                ref: m,
                methodList: ot.value,
                activeTab: Y.value,
                randomList: Rt.value,
                randomtype: qt.value,
                specialtype: Vt.value,
                isthreenumber: Ot.value,
                speciaSelectNo: yt.value,
                isShowMark: ve.value,
                betconfig: dt.value,
                hundred: Tt.value,
                groupTab: wt.value,
                thousandnumList: $t.value,
                hundrednumList: lt.value,
                tennumList: Z.value,
                indicualnumList: tt.value,
                quicknumList: O.value,
                intervalnumber: ze.value,
                intervalTab: Ie.value,
                onTabupdate: uo,
                onSelectgroup: ro,
                onSelectinterval: co,
                onBetNum: lo,
                onBetQuickNum: so,
                onGetselect: ao,
                onGetquick: oo,
                onInputblur: no
            }, null, 8, ["methodList", "activeTab", "randomList", "randomtype", "specialtype", "isthreenumber", "speciaSelectNo", "isShowMark", "betconfig", "hundred", "groupTab", "thousandnumList", "hundrednumList", "tennumList", "indicualnumList", "quicknumList", "intervalnumber", "intervalTab"])], 2112)), y("投注记录和比赛结果"), N(Z6, {
                record: Te.value,
                onChangeC: Co
            }, null, 8, ["record"]), y(" 动态展示对应的组件 "), (n(),
            J(Ze, null, [(n(),
            J(We(Vi[Te.value]), {
                ref_key: "RecordComponent",
                ref: U,
                ApiFun: Wt.value,
                areId: c.value,
                cityCode: d.value,
                parmas: k,
                gVSs: b.value
            }, null, 8, ["ApiFun", "areId", "cityCode", "parmas", "gVSs"]))], 1024)), y("foot"), N(U6, {
                betNumber: $e.value,
                betSum: Be.value,
                onPlayBet: _o
            }, null, 8, ["betNumber", "betSum"]), y(" 中奖提示组件 "), N(v9, {
                ref_key: "WinningTipsRef",
                ref: wi
            }, null, 512)]), y("下注弹窗"), N(Qt, {
                show: Xt.value,
                "onUpdate:show": E[8] || (E[8] = _t => Xt.value = _t),
                "close-on-click-overlay": !1,
                class: "popup",
                position: "bottom"
            }, {
                default: D( () => [t("div", f9, [t("div", {
                    class: "close",
                    onClick: po
                }, [t("img", {
                    class: "img",
                    src: u(Ft)("main", "close")
                }, null, 8, y9)]), t("div", $9, e(j.$t("bettingnumber")), 1), x.value === 6 || c.value === 2 && x.value === 1 && G.value === 4 || c.value === 3 && x.value === 1 && G.value === 4 || c.value === 1 && x.value === 1 && G.value === 5 ? (n(),
                a("div", T9, e(j.$t("xosoTxt93")), 1)) : y("v-if", !0), Y.value == 2 || Y.value == 3 ? (n(),
                a("div", {
                    key: 1,
                    class: R("c-row c-flex-warp compound" + Y.value)
                }, [t("div", {
                    class: R("c-row item item" + xe.value + "-" + Fe.value)
                }, [t("div", C9, [t("div", w9, [(n(!0),
                a(S, null, B(O.value, (_t, St) => (n(),
                a("div", {
                    class: "num c-row c-row-middle-center",
                    key: St
                }, e(_t), 1))), 128))])])], 2)], 2)) : y("v-if", !0), Y.value == 1 ? (n(),
                a("div", L9, [$t.value.length > 0 ? (n(),
                a("div", N9, [t("div", z9, e(j.$t("xosoTxt87")), 1), t("div", I9, [(n(!0),
                a(S, null, B($t.value, (_t, St) => (n(),
                a("div", {
                    class: "num",
                    key: St
                }, e(_t), 1))), 128))])])) : y("v-if", !0), lt.value.length > 0 ? (n(),
                a("div", x9, [t("div", S9, e(j.$t("xosoTxt88")), 1), t("div", G9, [(n(!0),
                a(S, null, B(lt.value, (_t, St) => (n(),
                a("div", {
                    class: "num",
                    key: St
                }, e(_t), 1))), 128))])])) : y("v-if", !0), Z.value.length > 0 ? (n(),
                a("div", R9, [t("div", B9, e(j.$t("xosoTxt89")), 1), t("div", M9, [(n(!0),
                a(S, null, B(Z.value, (_t, St) => (n(),
                a("div", {
                    class: "num",
                    key: St
                }, e(_t), 1))), 128))])])) : y("v-if", !0), tt.value.length > 0 ? (n(),
                a("div", A9, [t("div", P9, e(j.$t("xosoTxt90")), 1), t("div", D9, [(n(!0),
                a(S, null, B(tt.value, (_t, St) => (n(),
                a("div", {
                    class: "num",
                    key: St
                }, e(_t), 1))), 128))])])) : y("v-if", !0), O.value.length > 0 ? (n(),
                a("div", O9, [t("div", q9, [(n(!0),
                a(S, null, B(O.value, (_t, St) => (n(),
                a("div", {
                    class: "num",
                    key: St
                }, e(_t), 1))), 128))])])) : y("v-if", !0)])) : y("v-if", !0), t("div", j9, [t("div", H9, [t("div", W9, e(j.$t("multiple")), 1), t("div", E9, [t("div", {
                    class: "li minus",
                    onClick: E[1] || (E[1] = _t => Mn(1))
                }, "-"), N(pt, {
                    class: "digit-box",
                    modelValue: te.value,
                    "onUpdate:modelValue": E[2] || (E[2] = _t => te.value = _t),
                    type: "digit",
                    maxlength: 5,
                    onInput: E[3] || (E[3] = _t => fo(te.value))
                }, null, 8, ["modelValue"]), t("div", {
                    class: "li plus c-row c-row-middle-center",
                    onClick: E[4] || (E[4] = _t => Mn(2))
                }, "+")])]), t("div", F9, [t("div", V9, [(n(!0),
                a(S, null, B(ct.value, (_t, St) => (n(),
                a("div", {
                    class: R(te.value == _t ? "action li" : "li"),
                    onClick: se => yo(_t, St)
                }, " X" + e(_t), 11, U9))), 256))])]), t("div", K9, [t("div", X9, [q(e(j.$t("quantity")) + " ", 1), Q9, t("span", Z9, e($e.value || 0) + e(j.$t("note")), 1)]), t("div", Y9, [q(e(j.$t("odds")), 1), J9, q(), t("span", tL, e(at.value), 1)])]), t("div", eL, [t("div", iL, [q(e(j.$t("walletBalance")) + " ", 1), t("span", nL, e(u(Lt)(ei.value)), 1)])]), t("div", aL, [t("div", oL, [q(e(j.$t("betAmounts")), 1), t("span", sL, e(u(Lt)(Be.value)), 1)])]), Be.value > ei.value ? (n(),
                a("div", lL, [t("div", cL, [t("img", {
                    src: u(Jt)("home/AllLotteryGames/NewVietnam", "tip")
                }, null, 8, rL), q(e(j.$t("insufficientWallet")), 1)]), t("div", {
                    class: "txt bg333",
                    onClick: E[5] || (E[5] = _t => An("Recharge"))
                }, e(j.$t("torecharge")) + " >>", 1)])) : y("v-if", !0), t("div", uL, [N(ht, {
                    modelValue: ki.value,
                    "onUpdate:modelValue": E[6] || (E[6] = _t => ki.value = _t),
                    shape: "square",
                    "checked-color": "#F4453E",
                    onChange: go
                }, {
                    default: D( () => [t("div", dL, e(j.$t("agree")), 1)]),
                    _: 1
                }, 8, ["modelValue"]), t("span", {
                    class: "txt",
                    onClick: E[7] || (E[7] = _t => ii.value = !0)
                }, e(j.$t("presaleRules")), 1)])])]), t("div", pL, [t("div", gL, [N(Kt, {
                    class: "btn",
                    block: "",
                    onClick: bo
                }, {
                    default: D( () => [t("span", null, e(j.$t("cancel")), 1)]),
                    _: 1
                })]), t("div", mL, [N(Kt, {
                    class: R(["btn", {
                        noActive: !ae.value
                    }]),
                    block: "",
                    onClick: vo
                }, {
                    default: D( () => [t("span", bL, e(j.$t("betting")), 1)]),
                    _: 1
                }, 8, ["class"])])])]),
                _: 1
            }, 8, ["show"]), y("顶部弹窗"), N(Qt, {
                class: "areBox",
                show: Re.value,
                "onUpdate:show": E[10] || (E[10] = _t => Re.value = _t),
                round: "",
                position: "bottom",
                style: {
                    overflow: "initial"
                }
            }, {
                default: D( () => [t("div", _L, [t("img", {
                    class: "close",
                    src: u(Ft)("main", "close"),
                    alt: "",
                    onClick: E[9] || (E[9] = () => Re.value = !1)
                }, null, 8, vL), (n(!0),
                a(S, null, B(C.value, (_t, St) => (n(),
                a("div", {
                    class: "items",
                    key: St
                }, [t("h1", null, e(_t.text), 1), t("div", kL, [(n(!0),
                a(S, null, B(_t.info, (se, Gt) => (n(),
                a("div", {
                    key: Gt,
                    class: R({
                        isActive: d.value == se.code
                    }),
                    onClick: Yi => Xa(se, _t.value)
                }, e(j.$t("code" + se.nameCode)), 11, hL))), 128))])]))), 128))])]),
                _: 1
            }, 8, ["show"]), y("预售规则"), N(Qt, {
                show: ii.value,
                "onUpdate:show": E[11] || (E[11] = _t => ii.value = _t),
                class: "PreSaleRule",
                "close-on-click-overlay": !1,
                round: ""
            }, {
                default: D( () => [t("div", fL, [t("div", yL, e(u(r)("presaleRules")), 1), t("div", $L, e(j.$t("betPopTXT")), 1), t("div", TL, [t("div", {
                    class: "btn",
                    onClick: mo
                }, e(u(r)("iKonw")), 1)])])]),
                _: 1
            }, 8, ["show"]), y("提示"), N(Qt, {
                show: et.value,
                "onUpdate:show": E[12] || (E[12] = _t => et.value = _t),
                class: "Tips",
                "close-on-click-overlay": !0
            }, {
                default: D( () => [t("div", null, [mt.value == "code402" ? (n(),
                a("img", {
                    key: 0,
                    src: u(Ft)("home/AllLotteryGames/NewVietnam", "success")
                }, null, 8, CL)) : (n(),
                a("img", {
                    key: 1,
                    src: u(Ft)("home/AllLotteryGames/NewVietnam", "fail")
                }, null, 8, wL)), t("div", LL, e(j.$t(mt.value)), 1)])]),
                _: 1
            }, 8, ["show"]), N(Ge, {
                show: T.value,
                "onUpdate:show": E[13] || (E[13] = _t => T.value = _t),
                onConfirm: ho,
                confirmText: u(r)("confirm"),
                showCancelBtn: !1
            }, {
                content: D( () => [t("div", NL, e(mt.value ? j.$t(mt.value) : ""), 1)]),
                _: 1
            }, 8, ["show", "confirmText"])], 64)
        }
    }
});
const IL = F(zL, [["__scopeId", "data-v-b1e14027"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/views/home/AllLotteryGames/NewVietnam/index.vue"]])
  , DB = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: IL
}, Symbol.toStringTag, {
    value: "Module"
}))
  , xL = {
    class: "Play__C"
}
  , SL = {
    class: "title"
}
  , GL = ["src"]
  , RL = {
    class: "info"
}
  , BL = ["src"]
  , ML = {
    class: "sub"
}
  , AL = {
    class: "text"
}
  , PL = {
    class: "info_text"
}
  , DL = {
    class: "forexample"
}
  , OL = {
    key: 0,
    class: "betting"
}
  , qL = {
    class: "result"
}
  , jL = {
    key: 0,
    class: "info_item"
}
  , HL = ["src"]
  , WL = {
    class: "sub"
}
  , EL = {
    class: "text"
}
  , FL = {
    key: 1,
    class: "info_text"
}
  , VL = {
    class: "forexample"
}
  , UL = {
    class: "result"
}
  , KL = V({
    __name: "NorthPlay",
    setup(s) {
        const {t: i} = vt()
          , o = v(0)
          , r = Ht([{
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
            const l = W("van-tab")
              , c = W("van-tabs");
            return n(),
            a("div", xL, [N(c, {
                active: o.value,
                "onUpdate:active": b[0] || (b[0] = g => o.value = g),
                type: "card"
            }, {
                default: D( () => [(n(!0),
                a(S, null, B(r, (g, d) => (n(),
                J(l, {
                    title: g.title,
                    key: d
                }, {
                    default: D( () => [(n(!0),
                    a(S, null, B(g.subList, (m, _) => (n(),
                    a("div", {
                        class: "Play__C-Cotent",
                        key: _
                    }, [t("div", SL, [t("img", {
                        src: u(Ft)("home/AllLotteryGames/NewVietnam", "Star")
                    }, null, 8, GL), t("span", null, e(m.sub), 1)]), t("div", RL, [(n(!0),
                    a(S, null, B(m.txtList, (k, $) => (n(),
                    a("div", {
                        class: "info_item",
                        key: $
                    }, [t("img", {
                        src: u(Jt)("public", "Triangle")
                    }, null, 8, BL), t("span", ML, e(k.bet), 1), t("div", AL, e(k.betTip), 1)]))), 128)), t("div", PL, [t("div", DL, e(u(i)("forexample")), 1), m.num ? (n(),
                    a("div", OL, e(u(i)("betting")) + "：" + e(m.num), 1)) : y("v-if", !0), t("div", qL, e(u(i)("result")) + "：" + e(m.resultTip), 1)]), o.value === 7 ? (n(),
                    a("div", jL, [t("img", {
                        src: u(Jt)("public", "Triangle")
                    }, null, 8, HL), t("span", WL, e(u(i)("xosoTxt71")), 1), t("div", EL, e(u(i)("xosoTxt67")), 1)])) : y("v-if", !0), o.value === 7 ? (n(),
                    a("div", FL, [t("div", VL, e(u(i)("forexample")), 1), t("div", UL, e(u(i)("result")) + "： " + e(u(i)("xosoTxt68")), 1)])) : y("v-if", !0)])]))), 128))]),
                    _: 2
                }, 1032, ["title"]))), 128))]),
                _: 1
            }, 8, ["active"])])
        }
    }
});
const XL = F(KL, [["__scopeId", "data-v-b67ec5ce"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/Home/AllLotteryGames/NewVietnam/NorthPlay.vue"]])
  , Ci = s => (It("data-v-33026085"),
s = s(),
xt(),
s)
  , QL = {
    class: "NorthRule__C"
}
  , ZL = {
    class: "NorthRule__C-title"
}
  , YL = {
    class: "NorthRule__C-tips"
}
  , JL = Ci( () => t("div", {
    class: "borderTopStyle"
}, [t("span"), t("span")], -1))
  , tN = {
    class: "title"
}
  , eN = {
    class: "text"
}
  , iN = {
    class: "table"
}
  , nN = {
    class: "table-row header-time"
}
  , aN = {
    class: "table-time-1"
}
  , oN = Ci( () => t("div", {
    class: "table-time-1"
}, "18:15", -1))
  , sN = {
    class: "table-row header-week"
}
  , lN = {
    class: "table-week-1"
}
  , cN = {
    class: "table-week-1"
}
  , rN = {
    class: "table-cell-1"
}
  , uN = {
    class: "table-cell-1"
}
  , dN = Ci( () => t("div", {
    class: "borderTopStyle"
}, [t("span"), t("span")], -1))
  , pN = {
    class: "title"
}
  , gN = {
    class: "text"
}
  , mN = {
    key: 0,
    class: "text"
}
  , bN = {
    key: 1,
    class: "text"
}
  , _N = {
    class: "NorthRule__C-Rule"
}
  , vN = {
    class: "NorthRule__C-Struct"
}
  , kN = Ci( () => t("span", {
    class: "left"
}, null, -1))
  , hN = Ci( () => t("span", {
    class: "right"
}, null, -1))
  , fN = {
    class: "table-rule"
}
  , yN = {
    class: "table-header"
}
  , $N = {
    class: "table-header-cell"
}
  , TN = {
    class: "table-header-cell"
}
  , CN = {
    class: "table-header-cell"
}
  , wN = {
    class: "table-cell"
}
  , LN = {
    class: "table-cell"
}
  , NN = {
    class: "table-cell"
}
  , zN = {
    class: "table-rule"
}
  , IN = {
    class: "table-header"
}
  , xN = {
    class: "table-header-cell"
}
  , SN = {
    key: 0,
    class: "table-box-title"
}
  , GN = V({
    __name: "NorthRule",
    setup(s) {
        const {t: i} = vt()
          , o = Ht([{
            title: "01",
            sub: i("resultsVielottery")
        }, {
            title: "02",
            sub: i("systemresult")
        }, {
            title: "03",
            sub: i("lotterytime")
        }])
          , r = Ht([{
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
          , p = Ht([{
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
          , b = Ht([{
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
        return (l, c) => (n(),
        a("div", QL, [t("div", ZL, e(u(i)("northVieLotteryGameRules")), 1), t("div", YL, e(u(i)("precautions")), 1), (n(!0),
        a(S, null, B(o, (g, d) => (n(),
        a("div", {
            class: "NorthRule__C-Content",
            key: d
        }, [JL, t("div", tN, e(g.title), 1), t("div", eN, e(g.sub), 1)]))), 128)), t("div", iN, [t("div", nN, [t("div", aN, e(u(i)("winTrxTime")), 1), oN]), t("div", sN, [t("div", lN, e(u(i)("weeks")), 1), t("div", cN, e(u(i)("northLotteryCities")), 1)]), (n(!0),
        a(S, null, B(p, (g, d) => (n(),
        a("div", {
            class: "table-row",
            key: d
        }, [t("div", rN, e(g.week), 1), t("div", uN, e(g.addressList), 1)]))), 128))]), (n(!0),
        a(S, null, B(r, (g, d) => (n(),
        a("div", {
            class: "NorthRule__C-Content",
            key: d
        }, [dN, t("div", pN, e(g.title), 1), t("div", gN, e(g.sub), 1), g.sub1 ? (n(),
        a("div", mN, e(g.sub1), 1)) : y("v-if", !0), g.sub2 ? (n(),
        a("div", bN, e(g.sub2), 1)) : y("v-if", !0)]))), 128)), t("div", _N, e(u(i)("northernLotteryGameRules")), 1), t("div", vN, [kN, q(e(u(i)("colorstructure")), 1), hN]), t("div", fN, [t("div", yN, [t("div", $N, e(u(i)("Lottery")), 1), t("div", TN, e(u(i)("numberofPrizes")), 1), t("div", CN, e(u(i)("Number")), 1)]), (n(!0),
        a(S, null, B(b, (g, d) => (n(),
        a("div", {
            class: "table-row",
            key: d
        }, [t("div", wN, e(g.title), 1), t("div", LN, e(g.quantity), 1), t("div", NN, e(g.number), 1)]))), 128))]), t("div", zN, [t("div", IN, [t("div", xN, e(u(i)("sorthlotteryresult")), 1)]), (n(!0),
        a(S, null, B(b, (g, d) => (n(),
        a("div", {
            class: R(d == 8 ? "table-box none" : "table-box"),
            key: d
        }, [d != 8 ? (n(),
        a("div", SN, e(g.title), 1)) : y("v-if", !0), (n(!0),
        a(S, null, B(g.drawsNumber, (m, _) => (n(),
        a("div", {
            class: "table-box-number",
            key: _
        }, e(m), 1))), 128))], 2))), 128))])]))
    }
});
const RN = F(GN, [["__scopeId", "data-v-33026085"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/Home/AllLotteryGames/NewVietnam/NorthRule.vue"]])
  , BN = {
    class: "Play__C"
}
  , MN = {
    class: "title"
}
  , AN = ["src"]
  , PN = {
    class: "info"
}
  , DN = ["src"]
  , ON = {
    class: "sub"
}
  , qN = {
    class: "text"
}
  , jN = {
    class: "info_text"
}
  , HN = {
    class: "forexample"
}
  , WN = {
    key: 0,
    class: "betting"
}
  , EN = {
    class: "result"
}
  , FN = {
    key: 0,
    class: "info_item"
}
  , VN = ["src"]
  , UN = {
    class: "sub"
}
  , KN = {
    class: "text"
}
  , XN = {
    key: 1,
    class: "info_text"
}
  , QN = {
    class: "forexample"
}
  , ZN = {
    class: "result"
}
  , YN = V({
    __name: "SorthPlay",
    setup(s) {
        const {t: i} = vt()
          , o = v(0)
          , r = Ht([{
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
            const l = W("van-tab")
              , c = W("van-tabs");
            return n(),
            a("div", BN, [N(c, {
                active: o.value,
                "onUpdate:active": b[0] || (b[0] = g => o.value = g),
                type: "card"
            }, {
                default: D( () => [(n(!0),
                a(S, null, B(r, (g, d) => (n(),
                J(l, {
                    title: g.title,
                    key: d
                }, {
                    default: D( () => [(n(!0),
                    a(S, null, B(g.subList, (m, _) => (n(),
                    a("div", {
                        class: "Play__C-Cotent",
                        key: _
                    }, [t("div", MN, [t("img", {
                        src: u(Ft)("home/AllLotteryGames/NewVietnam", "Star")
                    }, null, 8, AN), t("span", null, e(m.sub), 1)]), t("div", PN, [(n(!0),
                    a(S, null, B(m.txtList, (k, $) => (n(),
                    a("div", {
                        class: "info_item",
                        key: $
                    }, [t("img", {
                        src: u(Jt)("public", "Triangle")
                    }, null, 8, DN), t("span", ON, e(k.bet), 1), t("div", qN, e(k.betTip), 1)]))), 128)), t("div", jN, [t("div", HN, e(u(i)("forexample")), 1), m.num ? (n(),
                    a("div", WN, e(u(i)("betting")) + "：" + e(m.num), 1)) : y("v-if", !0), t("div", EN, e(u(i)("result")) + "：" + e(m.resultTip), 1)]), o.value === 7 ? (n(),
                    a("div", FN, [t("img", {
                        src: u(Jt)("public", "Triangle")
                    }, null, 8, VN), t("span", UN, e(u(i)("xosoTxt71")), 1), t("div", KN, e(u(i)("xosoTxt67")), 1)])) : y("v-if", !0), o.value === 7 ? (n(),
                    a("div", XN, [t("div", QN, e(u(i)("forexample")), 1), t("div", ZN, e(u(i)("result")) + "： " + e(u(i)("xosoTxt68")), 1)])) : y("v-if", !0)])]))), 128))]),
                    _: 2
                }, 1032, ["title"]))), 128))]),
                _: 1
            }, 8, ["active"])])
        }
    }
});
const JN = F(YN, [["__scopeId", "data-v-19e150a9"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/Home/AllLotteryGames/NewVietnam/SorthPlay.vue"]])
  , vi = s => (It("data-v-7bb580e6"),
s = s(),
xt(),
s)
  , tz = {
    class: "NorthRule__C"
}
  , ez = {
    class: "NorthRule__C-title"
}
  , iz = {
    class: "NorthRule__C-tips"
}
  , nz = vi( () => t("div", {
    class: "borderTopStyle"
}, [t("span"), t("span")], -1))
  , az = {
    class: "title"
}
  , oz = {
    class: "text"
}
  , sz = {
    class: "table"
}
  , lz = {
    class: "table-row header-time"
}
  , cz = {
    class: "table-time-1"
}
  , rz = vi( () => t("div", {
    class: "table-time-1"
}, "16:20(GMT+7)", -1))
  , uz = vi( () => t("div", {
    class: "table-time-1"
}, "17:15(GMT+7)", -1))
  , dz = {
    class: "table-row header-week"
}
  , pz = {
    class: "table-week-1"
}
  , gz = {
    class: "table-week-1"
}
  , mz = {
    class: "table-week-1"
}
  , bz = {
    class: "table-cell-1"
}
  , _z = {
    class: "table-cell-2"
}
  , vz = vi( () => t("div", {
    class: "borderTopStyle"
}, [t("span"), t("span")], -1))
  , kz = {
    class: "title"
}
  , hz = {
    class: "text"
}
  , fz = {
    key: 0,
    class: "text"
}
  , yz = {
    key: 1,
    class: "text"
}
  , $z = {
    class: "NorthRule__C-Rule"
}
  , Tz = {
    class: "NorthRule__C-Struct"
}
  , Cz = vi( () => t("span", {
    class: "left"
}, null, -1))
  , wz = vi( () => t("span", {
    class: "right"
}, null, -1))
  , Lz = {
    class: "table-rule"
}
  , Nz = {
    class: "table-header"
}
  , zz = {
    class: "table-header-cell"
}
  , Iz = {
    class: "table-header-cell"
}
  , xz = {
    class: "table-header-cell"
}
  , Sz = {
    class: "table-cell"
}
  , Gz = {
    class: "table-cell"
}
  , Rz = {
    class: "table-cell"
}
  , Bz = {
    class: "table-rule"
}
  , Mz = {
    class: "table-header"
}
  , Az = {
    class: "table-header-cell"
}
  , Pz = {
    key: 0,
    class: "table-box-title"
}
  , Dz = V({
    __name: "SorthRule",
    setup(s) {
        const {t: i} = vt()
          , o = Ht([{
            title: "01",
            sub: i("resultsVielottery")
        }, {
            title: "02",
            sub: i("systemresult")
        }, {
            title: "03",
            sub: i("lotterytime1")
        }])
          , r = Ht([{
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
          , p = Ht([{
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
          , b = Ht([{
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
          , l = c => c.slice().reverse();
        return (c, g) => (n(),
        a("div", tz, [t("div", ez, e(u(i)("sorthVieLotteryGameRules")), 1), t("div", iz, e(u(i)("precautions")), 1), (n(!0),
        a(S, null, B(o, (d, m) => (n(),
        a("div", {
            class: "NorthRule__C-Content",
            key: m
        }, [nz, t("div", az, e(d.title), 1), t("div", oz, e(d.sub), 1)]))), 128)), t("div", sz, [t("div", lz, [t("div", cz, e(u(i)("winTrxTime")), 1), rz, uz]), t("div", dz, [t("div", pz, e(u(i)("weeks")), 1), t("div", gz, e(u(i)("sorthLotteryCities")), 1), t("div", mz, e(u(i)("middleLotteryCities")), 1)]), (n(!0),
        a(S, null, B(p, (d, m) => (n(),
        a("div", {
            class: "table-row",
            key: m
        }, [t("div", bz, e(d.week), 1), t("div", _z, [(n(!0),
        a(S, null, B(d.addressList, (_, k) => (n(),
        a("div", {
            class: "table-column-1",
            key: k
        }, e(_), 1))), 128))])]))), 128))]), (n(!0),
        a(S, null, B(r, (d, m) => (n(),
        a("div", {
            class: "NorthRule__C-Content",
            key: m
        }, [vz, t("div", kz, e(d.title), 1), t("div", hz, e(d.sub), 1), d.sub1 ? (n(),
        a("div", fz, e(d.sub1), 1)) : y("v-if", !0), d.sub2 ? (n(),
        a("div", yz, e(d.sub2), 1)) : y("v-if", !0)]))), 128)), t("div", $z, e(u(i)("sorthernLotteryGameRules")), 1), t("div", Tz, [Cz, q(e(u(i)("colorstructure")), 1), wz]), t("div", Lz, [t("div", Nz, [t("div", zz, e(u(i)("Lottery")), 1), t("div", Iz, e(u(i)("numberofPrizes")), 1), t("div", xz, e(u(i)("Number")), 1)]), (n(!0),
        a(S, null, B(b, (d, m) => (n(),
        a("div", {
            class: "table-row",
            key: m
        }, [t("div", Sz, e(d.title), 1), t("div", Gz, e(d.quantity), 1), t("div", Rz, e(d.number), 1)]))), 128))]), t("div", Bz, [t("div", Mz, [t("div", Az, e(u(i)("sorthlotteryresult")), 1)]), (n(!0),
        a(S, null, B(l(b), (d, m) => (n(),
        a("div", {
            class: R(m == 0 ? "table-box none" : "table-box"),
            key: m
        }, [m != 0 ? (n(),
        a("div", Pz, e(d.title), 1)) : y("v-if", !0), (n(!0),
        a(S, null, B(d.drawsNumber, (_, k) => (n(),
        a("div", {
            class: "table-box-number",
            key: k
        }, e(_), 1))), 128))], 2))), 128))])]))
    }
});
const Oz = F(Dz, [["__scopeId", "data-v-7bb580e6"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/Home/AllLotteryGames/NewVietnam/SorthRule.vue"]])
  , qz = {
    class: "vietnamPlay__C"
}
  , jz = {
    key: 0,
    class: "play"
}
  , Hz = {
    key: 1,
    class: "play"
}
  , Wz = {
    key: 0,
    class: "northrule"
}
  , Ez = {
    key: 1,
    class: "sorthrule"
}
  , Fz = V({
    __name: "index",
    setup(s) {
        var l, c;
        const i = ut()
          , o = v(0)
          , r = i.currentRoute.value.query.id
          , p = ((c = (l = i.currentRoute.value.query) == null ? void 0 : l.gVSs) == null ? void 0 : c.toString()) || ""
          , b = () => {
            i.go(-1)
        }
        ;
        return (g, d) => {
            const m = W("NavBar")
              , _ = W("van-tab")
              , k = W("van-tabs");
            return n(),
            a("div", qz, [N(m, {
                "left-arrow": "",
                title: g.$t("lotteryManual"),
                onClickLeft: b,
                "background-color": "linear-gradient(90deg, #F95959 0%, #FF9A8E 100%)"
            }, null, 8, ["title"]), N(k, {
                active: o.value,
                "onUpdate:active": d[0] || (d[0] = $ => o.value = $),
                type: "card",
                class: R({
                    dis: u(p) == "2"
                })
            }, {
                default: D( () => [N(_, {
                    title: g.$t("gamePlay")
                }, {
                    default: D( () => [u(r) == "1" ? (n(),
                    a("div", jz, [N(XL)])) : (n(),
                    a("div", Hz, [N(JN)]))]),
                    _: 1
                }, 8, ["title"]), u(p) != "2" ? (n(),
                J(_, {
                    key: 0,
                    title: g.$t("rule")
                }, {
                    default: D( () => [u(r) == "1" ? (n(),
                    a("div", Wz, [N(RN)])) : (n(),
                    a("div", Ez, [N(Oz)]))]),
                    _: 1
                }, 8, ["title"])) : y("v-if", !0)]),
                _: 1
            }, 8, ["active", "class"])])
        }
    }
});
const Vz = F(Fz, [["__scopeId", "data-v-f14c68e9"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/views/home/AllLotteryGames/Play/index.vue"]])
  , OB = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: Vz
}, Symbol.toStringTag, {
    value: "Module"
}))
  , Ea = s => (It("data-v-3e4c6499"),
s = s(),
xt(),
s)
  , Uz = {
    class: "TimeLeft__C"
}
  , Kz = Ea( () => t("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: "36",
    height: "36",
    viewBox: "0 0 36 36",
    fill: "none"
}, [t("path", {
    d: "M23.67 3H12.33C6.66 3 5.25 4.515 5.25 10.56V27.45C5.25 31.44 7.44 32.385 10.095 29.535L10.11 29.52C11.34 28.215 13.215 28.32 14.28 29.745L15.795 31.77C17.01 33.375 18.975 33.375 20.19 31.77L21.705 29.745C22.785 28.305 24.66 28.2 25.89 29.52C28.56 32.37 30.735 31.425 30.735 27.435V10.56C30.75 4.515 29.34 3 23.67 3ZM11.67 18C10.845 18 10.17 17.325 10.17 16.5C10.17 15.675 10.845 15 11.67 15C12.495 15 13.17 15.675 13.17 16.5C13.17 17.325 12.495 18 11.67 18ZM11.67 12C10.845 12 10.17 11.325 10.17 10.5C10.17 9.675 10.845 9 11.67 9C12.495 9 13.17 9.675 13.17 10.5C13.17 11.325 12.495 12 11.67 12ZM24.345 17.625H16.095C15.48 17.625 14.97 17.115 14.97 16.5C14.97 15.885 15.48 15.375 16.095 15.375H24.345C24.96 15.375 25.47 15.885 25.47 16.5C25.47 17.115 24.96 17.625 24.345 17.625ZM24.345 11.625H16.095C15.48 11.625 14.97 11.115 14.97 10.5C14.97 9.885 15.48 9.375 16.095 9.375H24.345C24.96 9.375 25.47 9.885 25.47 10.5C25.47 11.115 24.96 11.625 24.345 11.625Z",
    fill: "currentColor"
})], -1))
  , Xz = {
    class: "TimeLeft__C-name"
}
  , Qz = {
    class: "TimeLeft__C-num"
}
  , Zz = {
    class: "TimeLeft__C-id"
}
  , Yz = {
    class: "TimeLeft__C-text"
}
  , Jz = {
    class: "TimeLeft__C-time"
}
  , tI = Ea( () => t("div", null, ":", -1))
  , eI = V({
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
          , r = ye()
          , p = () => {
            o.value = !0,
            r.getWinGoRule(i.currentGame.typeID)
        }
        ;
        return (b, l) => (n(),
        a(S, null, [t("div", Uz, [t("div", {
            class: "TimeLeft__C-rule",
            onClick: p
        }, [Kz, q(e(b.$t("winTrxIndicate")), 1)]), t("div", Xz, e(i.gameName.replace("<br />", " ")), 1), t("div", Qz, [(n(!0),
        a(S, null, B(s.winNum, (c, g) => (n(),
        a("div", {
            key: g,
            class: R(["n" + c])
        }, null, 2))), 128))]), t("div", Zz, e(i.currentInfo.gameNo), 1), t("div", Yz, e(b.$t("timeLeftToBuy")), 1), t("div", Jz, [t("div", null, e(s.currentInfo.time1), 1), t("div", null, e(s.currentInfo.time2), 1), tI, t("div", null, e(s.currentInfo.time3), 1), t("div", null, e(s.currentInfo.time4), 1)])]), y(" 规则弹层 begin"), N(Pi, {
            howPlayShow: o.value,
            gamePresentation: s.currentGame.gamePresentation,
            onClose: l[0] || (l[0] = c => o.value = !1)
        }, null, 8, ["howPlayShow", "gamePresentation"])], 64))
    }
});
const iI = F(eI, [["__scopeId", "data-v-3e4c6499"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/Home/AllLotteryGames/WinGo/TimeLeft.vue"]])
  , nI = s => (It("data-v-7f36fe93"),
s = s(),
xt(),
s)
  , aI = {
    class: "Betting__Popup-head"
}
  , oI = {
    class: "Betting__Popup-head-title"
}
  , sI = {
    class: "Betting__Popup-head-selectName"
}
  , lI = {
    class: "Betting__Popup-body"
}
  , cI = {
    class: "Betting__Popup-body-line"
}
  , rI = {
    class: "Betting__Popup-body-line-list"
}
  , uI = ["onClick"]
  , dI = {
    class: "Betting__Popup-body-line"
}
  , pI = {
    class: "Betting__Popup-body-line-btnL"
}
  , gI = {
    class: "Betting__Popup-body-line"
}
  , mI = nI( () => t("div", null, null, -1))
  , bI = {
    class: "Betting__Popup-body-line-list"
}
  , _I = ["onClick"]
  , vI = {
    class: "Betting__Popup-body-line"
}
  , kI = {
    class: "Betting__Popup-foot"
}
  , hI = {
    class: "Betting__Popup-foot-s bgcolor"
}
  , fI = {
    class: "Betting__Popup-PreSale"
}
  , yI = {
    class: "Betting__Popup-PreSale-head"
}
  , $I = {
    class: "Betting__Popup-PreSale-body"
}
  , TI = {
    class: "Betting__Popup-PreSale-foot"
}
  , CI = V({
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
          , {t: r} = vt()
          , p = v(!1)
          , b = v(!0)
          , l = Q({
            get() {
                return o.bettingPopupShow || !1
            },
            set(T) {
                i("update:bettingPopupShow", T)
            }
        })
          , c = Q( () => {
            switch (o.selectInfo.selecttype) {
            case 13:
                return r("big");
            case 14:
                return r("small");
            case 10:
                return r("redColor");
            case 11:
                return r("greenColor");
            case 12:
                return r("purpleColor");
            default:
                return o.selectInfo.selecttype
            }
        }
        )
          , g = Q( () => o.currentGame.typeName)
          , d = T => {
            switch (T) {
            case 1:
                o.selectInfo.count > 1 && (o.selectInfo.count--,
                f());
                break;
            case 2:
                o.selectInfo.count++,
                f();
                break
            }
        }
          , m = T => {
            T > 0 && (o.selectInfo.count = parseInt(T),
            f())
        }
          , _ = T => {
            o.selectInfo.count = T,
            f()
        }
          , k = T => {
            o.selectInfo.coin = T,
            f()
        }
          , $ = () => {
            p.value = !1,
            b.value = !0
        }
          , L = () => {
            if (o.selectInfo.count == 0)
                return Pt(r("bteNoCount"));
            b.value ? i("submitBetting") : he(r("agreePresaleRules"))
        }
          , f = () => {
            o.selectInfo.allCoin = o.selectInfo.coin * o.selectInfo.count
        }
        ;
        return (T, C) => {
            const h = W("van-field")
              , I = W("van-popup")
              , w = Dt("throttle-click");
            return n(),
            a(S, null, [y(" 投注内容 begin "), N(I, {
                show: l.value,
                "onUpdate:show": C[6] || (C[6] = x => l.value = x),
                position: "bottom",
                round: !0,
                "close-on-click-overlay": !1
            }, {
                default: D( () => [t("div", {
                    class: R([`Betting__Popup-${s.selectInfo.selecttype}`])
                }, [t("div", aI, [t("div", oI, e(g.value.replace("<br />", " ")), 1), t("div", sI, [t("span", null, e(u(r)("choose")), 1), t("span", null, e(c.value), 1)])]), t("div", lI, [t("div", cI, [q(e(u(r)("amount")) + " ", 1), t("div", rI, [(n(!0),
                a(S, null, B(s.betTypeList, (x, z) => (n(),
                a("div", {
                    key: z,
                    class: R(["Betting__Popup-body-line-item", {
                        bgcolor: s.selectInfo.coin == x
                    }]),
                    onClick: G => k(x)
                }, e(x), 11, uI))), 128))])]), t("div", dI, [q(e(u(r)("numbers")) + " ", 1), t("div", pI, [t("div", {
                    class: R(["Betting__Popup-btn", {
                        bgcolor: s.selectInfo.count > 0
                    }]),
                    onClick: C[0] || (C[0] = x => d(1))
                }, "-", 2), N(h, {
                    class: "Betting__Popup-input",
                    modelValue: s.selectInfo.count,
                    "onUpdate:modelValue": C[1] || (C[1] = x => s.selectInfo.count = x),
                    modelModifiers: {
                        number: !0
                    },
                    type: "digit",
                    maxlength: 4,
                    onInput: m
                }, null, 8, ["modelValue"]), t("div", {
                    class: "Betting__Popup-btn bgcolor",
                    onClick: C[2] || (C[2] = x => d(2))
                }, "+")])]), t("div", gI, [mI, t("div", bI, [(n(!0),
                a(S, null, B(s.multipleList, (x, z) => (n(),
                a("div", {
                    key: z,
                    class: R(["Betting__Popup-body-line-item", {
                        bgcolor: s.selectInfo.count == x
                    }]),
                    onClick: G => _(x)
                }, " X" + e(x), 11, _I))), 128))])]), t("div", vI, [t("span", {
                    class: R(["Betting__Popup-agree", {
                        active: b.value
                    }]),
                    onClick: C[3] || (C[3] = x => b.value = !b.value)
                }, e(u(r)("agree")), 3), t("span", {
                    onClick: C[4] || (C[4] = x => p.value = !0),
                    class: "Betting__Popup-preSaleShow"
                }, e(u(r)("presaleRules")), 1)])]), t("div", kI, [t("div", {
                    class: "Betting__Popup-foot-c",
                    onClick: C[5] || (C[5] = x => i("clearBetting"))
                }, e(u(r)("cancel")), 1), gt((n(),
                a("div", hI, [q(e(u(r)("totalAmount")) + " " + e(u(Lt)(s.selectInfo.count * s.selectInfo.coin || 0)), 1)])), [[w, {
                    handler: L,
                    wait: 2e3
                }]])])], 2)]),
                _: 1
            }, 8, ["show"]), y(" 规则弹层 begin"), N(I, {
                show: p.value,
                "onUpdate:show": C[7] || (C[7] = x => p.value = x),
                "close-on-click-overlay": !1,
                round: ""
            }, {
                default: D( () => [t("div", fI, [t("div", yI, e(u(r)("presaleRules")), 1), t("div", $I, e(T.$t("betPopTXT")), 1), t("div", TI, [t("div", {
                    class: "Betting__Popup-PreSale-foot-btn",
                    onClick: $
                }, e(u(r)("iKonw")), 1)])])]),
                _: 1
            }, 8, ["show"])], 64)
        }
    }
});
const wI = F(CI, [["__scopeId", "data-v-7f36fe93"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/common/BettingPopup.vue"]])
  , LI = {
    class: "Betting__C"
}
  , NI = {
    class: "Betting__C-mark"
}
  , zI = {
    class: "Betting__C-head"
}
  , II = {
    class: "Betting__C-numC"
}
  , xI = ["onClick"]
  , SI = {
    class: "Betting__C-multiple"
}
  , GI = ["onClick"]
  , RI = {
    class: "Betting__C-foot"
}
  , BI = V({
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
        const r = s
          , p = Ri.global.t
          , b = Q( () => r.currentGame.betMultiple.split("|"))
          , l = v(!1)
          , c = v("")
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
        const d = v(null)
          , m = v(0)
          , _ = v(!1)
          , k = Q( () => (r.currentInfo.passTime < r.ProhibitBuyTime && I(),
        r.currentInfo.passTime < r.ProhibitBuyTime))
          , $ = Q( () => r.currentGame.typeID)
          , L = Q( () => r.currentGame.scope ? r.currentGame.scope.split("|").map(x => Number(x)) : [])
          , f = x => {
            g.value.count = x,
            T()
        }
          , T = () => {
            g.value.allCoin = g.value.coin * g.value.count
        }
          , C = (x, z, G) => {
            g.value.gametype = G,
            g.value.selecttype = x,
            g.value.issuenumber = r.currentInfo.gameNo,
            g.value.typeid = $.value,
            g.value.coin = L.value[0],
            c.value = x,
            l.value = !0
        }
          , h = () => {
            _.value || (_.value = !0,
            d.value || (d.value = setInterval(function() {
                m.value = Math.floor(Math.random() * 11)
            }, 50)),
            setTimeout(function() {
                m.value > 9 && (m.value = 9),
                clearInterval(d.value),
                _.value = !1,
                d.value = null,
                C(m.value, "color" + m.value, 1)
            }, 5e3))
        }
          , I = () => {
            l.value && (l.value = !1,
            g.value.coin = L.value[0],
            g.value.count = b.value[0],
            T(),
            o("changeBettingP", l.value))
        }
          , w = async () => {
            const x = await st(r.bettingApiFun({
                typeId: g.value.typeid,
                issuenumber: g.value.issuenumber,
                amount: g.value.coin,
                betCount: Number(g.value.count),
                gameType: g.value.gametype,
                selectType: g.value.selecttype
            }));
            (x == null ? void 0 : x.code) === 0 && (he(p("code" + x.msgCode)),
            o("betting", g.value.issuenumber),
            I())
        }
        ;
        return i({
            bettingPopupShow: l
        }),
        (x, z) => (n(),
        a("div", LI, [gt(t("div", NI, [t("div", null, e(r.currentInfo.time3 || "0"), 1), t("div", null, e(r.currentInfo.time4 || "0"), 1)], 512), [[Zt, k.value]]), t("div", zI, [t("div", {
            class: "Betting__C-head-g",
            onClick: z[0] || (z[0] = G => C(11, "#5CBA47", 0))
        }, e(x.$t("greenColor")), 1), t("div", {
            class: "Betting__C-head-p",
            onClick: z[1] || (z[1] = G => C(12, "#9831E9", 0))
        }, e(x.$t("purpleColor")), 1), t("div", {
            class: "Betting__C-head-r",
            onClick: z[2] || (z[2] = G => C(10, "#FB4E4E", 0))
        }, e(x.$t("redColor")), 1)]), t("div", II, [(n(),
        a(S, null, B(10, (G, M) => t("div", {
            key: M,
            class: R([m.value == G ? "active" : "", "Betting__C-numC-item" + M]),
            onClick: A => C(M, "color" + M, 1)
        }, null, 10, xI)), 64))]), t("div", SI, [t("div", {
            class: "Betting__C-multiple-l",
            onClick: h
        }, e(x.$t("randomBet")), 1), (n(!0),
        a(S, null, B(b.value, (G, M) => (n(),
        a("div", {
            key: M,
            class: R(["Betting__C-multiple-r", {
                active: g.value.count == G
            }]),
            onClick: A => f(G)
        }, " X" + e(G), 11, GI))), 128))]), t("div", RI, [t("div", {
            class: "Betting__C-foot-b",
            onClick: z[3] || (z[3] = G => C(13, "#ffc511", 2))
        }, e(x.$t("big")), 1), t("div", {
            class: "Betting__C-foot-s",
            onClick: z[4] || (z[4] = G => C(14, "#5CBA47", 2))
        }, e(x.$t("small")), 1)]), N(wI, {
            currentGame: s.currentGame,
            selectInfo: g.value,
            bettingPopupShow: l.value,
            betTypeList: L.value,
            multipleList: b.value,
            onClearBetting: I,
            onSubmitBetting: w
        }, null, 8, ["currentGame", "selectInfo", "bettingPopupShow", "betTypeList", "multipleList"])]))
    }
});
const Fa = F(BI, [["__scopeId", "data-v-4aca9bd1"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/Home/AllLotteryGames/WinGo/Betting.vue"]])
  , Fi = s => (It("data-v-481307ec"),
s = s(),
xt(),
s)
  , MI = {
    class: "GameRecord__C"
}
  , AI = {
    class: "GameRecord__C-head"
}
  , PI = {
    class: "GameRecord__C-body"
}
  , DI = {
    key: 0
}
  , OI = {
    key: 1
}
  , qI = {
    class: "GameRecord__C-origin"
}
  , jI = Fi( () => t("div", {
    class: "GameRecord__C-origin-I red"
}, null, -1))
  , HI = Fi( () => t("div", {
    class: "GameRecord__C-origin-I violet"
}, null, -1))
  , WI = {
    key: 1,
    class: "GameRecord__C-origin-I green"
}
  , EI = {
    key: 2,
    class: "GameRecord__C-origin-I red"
}
  , FI = Fi( () => t("div", {
    class: "GameRecord__C-origin-I green"
}, null, -1))
  , VI = Fi( () => t("div", {
    class: "GameRecord__C-origin-I violet"
}, null, -1))
  , UI = {
    key: 1,
    class: "GameRecord__C-body-empty"
}
  , KI = {
    key: 0,
    class: "GameRecord__C-foot"
}
  , XI = {
    class: "GameRecord__C-foot-page"
}
  , QI = V({
    __name: "GameRecord",
    props: {
        typeid: {
            type: Number,
            required: !0
        }
    },
    emits: ["changefive"],
    setup(s, {expose: i, emit: o}) {
        const r = s
          , p = v([])
          , b = v(4)
          , l = v(10)
          , c = v(1)
          , g = () => {
            c.value--,
            m()
        }
          , d = () => {
            c.value++,
            m()
        }
          , m = async ($=!1) => {
            if (r.typeid == null)
                return;
            $ && (c.value = 1);
            const [L,f] = await ne(Na({
                pageSize: l.value,
                pageNo: c.value,
                typeId: r.typeid
            }));
            p.value = f.list || [],
            b.value = f.totalPage,
            $ && o("changefive", f.list.slice(0, 5).map(T => T.number))
        }
          , _ = $ => parseInt($, 10) % 2 !== 0
          , k = $ => {
            let L = "";
            switch (_($) ? L = "greenColor" : L = "defaultColor",
            $) {
            case "0":
                L = "mixedColor0";
                break;
            case "5":
                L = "mixedColor5";
                break
            }
            return L
        }
        ;
        return i({
            getData: m
        }),
        fe( () => {
            m()
        }
        ),
        ($, L) => {
            const f = W("van-col")
              , T = W("van-row")
              , C = W("van-icon");
            return n(),
            a("div", MI, [t("div", AI, [N(T, null, {
                default: D( () => [N(f, {
                    span: "9"
                }, {
                    default: D( () => [q(e($.$t("betSerial")), 1)]),
                    _: 1
                }), N(f, {
                    span: "5"
                }, {
                    default: D( () => [q(e($.$t("num")), 1)]),
                    _: 1
                }), N(f, {
                    span: "5"
                }, {
                    default: D( () => [q(e($.$t("bigOrSmall")), 1)]),
                    _: 1
                }), N(f, {
                    span: "5"
                }, {
                    default: D( () => [q(e($.$t("color")), 1)]),
                    _: 1
                })]),
                _: 1
            })]), t("div", PI, [p.value.length ? (n(!0),
            a(S, {
                key: 0
            }, B(p.value, (h, I) => (n(),
            J(T, {
                key: I
            }, {
                default: D( () => [N(f, {
                    span: "9"
                }, {
                    default: D( () => [q(e(h.issueNumber), 1)]),
                    _: 2
                }, 1024), N(f, {
                    span: "5",
                    class: "numcenter"
                }, {
                    default: D( () => [t("div", {
                        class: R(["GameRecord__C-body-num", k(h.number)])
                    }, e(h.number), 3)]),
                    _: 2
                }, 1024), N(f, {
                    span: "5"
                }, {
                    default: D( () => [Number(h.number) > 4 ? (n(),
                    a("span", DI, e($.$t("big")), 1)) : (n(),
                    a("span", OI, e($.$t("small")), 1))]),
                    _: 2
                }, 1024), N(f, {
                    span: "5"
                }, {
                    default: D( () => [t("div", qI, [h.number == "0" ? (n(),
                    a(S, {
                        key: 0
                    }, [jI, HI], 64)) : y("v-if", !0), h.number == "1" || h.number == "3" || h.number == "7" || h.number == "9" ? (n(),
                    a("div", WI)) : y("v-if", !0), h.number == "2" || h.number == "4" || h.number == "6" || h.number == "8" ? (n(),
                    a("div", EI)) : y("v-if", !0), h.number == "5" ? (n(),
                    a(S, {
                        key: 3
                    }, [FI, VI], 64)) : y("v-if", !0)])]),
                    _: 2
                }, 1024)]),
                _: 2
            }, 1024))), 128)) : (n(),
            a("div", UI, [N(ge)]))]), p.value.length ? (n(),
            a("div", KI, [t("div", {
                class: R(["GameRecord__C-foot-previous", {
                    disabled: c.value <= 1
                }]),
                onClick: g
            }, [N(C, {
                name: "arrow-left",
                class: "GameRecord__C-icon",
                size: "20"
            })], 2), t("div", XI, e(c.value) + "/" + e(b.value), 1), t("div", {
                class: R(["GameRecord__C-foot-next", {
                    disabled: c.value >= b.value
                }]),
                onClick: d
            }, [N(C, {
                name: "arrow",
                class: "GameRecord__C-icon",
                size: "20"
            })], 2)])) : y("v-if", !0)])
        }
    }
});
const ZI = F(QI, [["__scopeId", "data-v-481307ec"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/Home/AllLotteryGames/WinGo/GameRecord.vue"]])
  , YI = {
    class: "Trend__C"
}
  , JI = {
    class: "Trend__C-head"
}
  , tx = {
    class: "Trend__C-body1"
}
  , ex = {
    class: "Trend__C-body1-line"
}
  , ix = {
    class: "Trend__C-body1-line lottery"
}
  , nx = {
    key: 0,
    class: "Trend__C-body1-line-num"
}
  , ax = {
    key: 0,
    class: "Trend__C-body1-line"
}
  , ox = {
    class: "Trend__C-body1-line-num"
}
  , sx = {
    key: 1,
    class: "Trend__C-body1-line"
}
  , lx = {
    class: "Trend__C-body1-line-num"
}
  , cx = {
    key: 2,
    class: "Trend__C-body1-line"
}
  , rx = {
    class: "Trend__C-body1-line-num"
}
  , ux = {
    key: 3,
    class: "Trend__C-body1-line"
}
  , dx = {
    class: "Trend__C-body1-line-num"
}
  , px = {
    class: "Trend__C-body2"
}
  , gx = ["IssueNumber", "Number", "Colour", "rowId"]
  , mx = {
    class: "Trend__C-body2-IssueNumber"
}
  , bx = {
    class: "Trend__C-body2-Num"
}
  , _x = ["id"]
  , vx = {
    key: 1,
    class: "Trend__C-body2-empty"
}
  , kx = {
    key: 0,
    class: "Trend__C-foot"
}
  , hx = {
    class: "Trend__C-foot-page"
}
  , fx = V({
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
        const r = s
          , p = v([])
          , b = v([])
          , l = v()
          , c = v()
          , g = v()
          , d = v()
          , m = v()
          , _ = v(1)
          , k = v(4);
        function $() {
            ie( () => {
                for (let I = 0; I < b.value.length; I++)
                    b.value[I + 1] && L(b.value[I], b.value[I + 1])
            }
            )
        }
        function L(I, w) {
            let x = parseInt(I.number)
              , z = parseInt(w.number);
            var G = document.getElementById("myCanvas" + I.rowId);
            if (G && G.getContext) {
                var M = G.getContext("2d");
                M.clearRect(0, 0, G.width, G.height),
                M.beginPath(),
                M.moveTo(x == 0 ? 15 : x * 29 + 15, 0),
                M.lineTo(z == 0 ? 15 : z * 29 + 15, G.height),
                M.strokeStyle = "red",
                M.stroke(),
                M.closePath()
            }
        }
        const f = () => {
            _.value--,
            h()
        }
          , T = () => {
            _.value++,
            h()
        }
          , C = async (I=!1) => {
            if (r.typeid == null)
                return;
            I && (_.value = 1,
            h(I));
            const [w,x] = await ne(r.EmerdApi({
                typeId: r.typeid
            }));
            if (x.length) {
                const z = Object.keys(x[0]).filter(G => G.startsWith("number_"));
                p.value = x.map(G => {
                    const M = {
                        list: []
                    };
                    return M.type = G.type,
                    M.list = [],
                    z.forEach(A => {
                        M.list.push(G[A])
                    }
                    ),
                    M
                }
                )
            }
            l.value = p.value[0],
            c.value = p.value[1],
            g.value = p.value[2],
            d.value = p.value[3],
            m.value = p.value[4]
        }
          , h = async (I=!1) => {
            var z;
            if (r.typeid == null)
                return;
            I && (_.value = 1);
            const [w,x] = await ne(r.listApi({
                pageSize: 10,
                pageNo: _.value,
                typeId: r.typeid
            }));
            if (x.list ? b.value = x.list.map( (G, M) => (G.rowId = M,
            G)) || [] : x.data.gameslist && (b.value = x.data.gameslist.map( (G, M) => (G.rowId = M,
            G)) || []),
            k.value = x.totalPage,
            I) {
                const G = ((z = x.data) == null ? void 0 : z.gameslist) || x.list || [];
                o("changefive", G.slice(0, 5).map(M => M.number))
            }
            $()
        }
        ;
        return i({
            getData: C
        }),
        fe( () => {
            C(),
            h()
        }
        ),
        (I, w) => {
            const x = W("van-col")
              , z = W("van-row")
              , G = W("van-icon");
            return n(),
            a("div", YI, [t("div", JI, [N(z, null, {
                default: D( () => [N(x, {
                    span: "8"
                }, {
                    default: D( () => [q(e(I.$t("betIssue")), 1)]),
                    _: 1
                }), N(x, {
                    span: "16"
                }, {
                    default: D( () => [q(e(I.$t("number")), 1)]),
                    _: 1
                })]),
                _: 1
            })]), t("div", tx, [t("div", ex, e(I.$t("trendDesc1")), 1), t("div", ix, [t("div", null, e(I.$t("trendDesc2")), 1), l.value ? (n(),
            a("div", nx, [(n(),
            a(S, null, B(10, M => t("div", {
                key: M
            }, e(M - 1), 1)), 64))])) : y("v-if", !0)]), d.value && d.value.type == 2 ? (n(),
            a("div", ax, [t("div", null, e(I.$t("trendDesc3")), 1), t("div", ox, [(n(!0),
            a(S, null, B(d.value.list, (M, A) => (n(),
            a("div", {
                key: "4" + A
            }, e(M), 1))), 128))])])) : y("v-if", !0), c.value && c.value.type == 4 ? (n(),
            a("div", sx, [t("div", null, e(I.$t("trendDesc4")), 1), t("div", lx, [(n(!0),
            a(S, null, B(c.value.list, (M, A) => (n(),
            a("div", {
                key: "2" + A
            }, e(M), 1))), 128))])])) : y("v-if", !0), m.value && m.value.type == 1 ? (n(),
            a("div", cx, [t("div", null, e(I.$t("trendDesc5")), 1), t("div", rx, [(n(!0),
            a(S, null, B(m.value.list, (M, A) => (n(),
            a("div", {
                key: "5" + A
            }, e(M), 1))), 128))])])) : y("v-if", !0), g.value && g.value.type == 3 ? (n(),
            a("div", ux, [t("div", null, e(I.$t("trendDesc6")), 1), t("div", dx, [(n(!0),
            a(S, null, B(g.value.list, (M, A) => (n(),
            a("div", {
                key: "3" + A
            }, e(M), 1))), 128))])])) : y("v-if", !0)]), t("div", px, [b.value.length ? (n(!0),
            a(S, {
                key: 0
            }, B(b.value, (M, A) => (n(),
            a("div", {
                key: A,
                IssueNumber: M.issueNumber,
                Number: M.number,
                Colour: M.colour,
                rowId: M.rowId
            }, [N(z, null, {
                default: D( () => [N(x, {
                    span: "9"
                }, {
                    default: D( () => [t("div", mx, e(M.issueNumber), 1)]),
                    _: 2
                }, 1024), N(x, {
                    span: "15"
                }, {
                    default: D( () => [t("div", bx, [t("canvas", {
                        canvas: "",
                        id: "myCanvas" + M.rowId,
                        ref_for: !0,
                        ref: "canvas",
                        class: "line-canvas"
                    }, null, 8, _x), (n(),
                    a(S, null, B(10, P => t("div", {
                        class: R(["Trend__C-body2-Num-item", Number(M.number) == P - 1 ? "action" + (P - 1) : ""]),
                        key: P
                    }, e(P - 1), 3)), 64)), t("div", {
                        class: R(["Trend__C-body2-Num-BS", {
                            isB: Number(M.number) > 4
                        }])
                    }, e(Number(M.number) > 4 ? "B" : "S"), 3)])]),
                    _: 2
                }, 1024)]),
                _: 2
            }, 1024)], 8, gx))), 128)) : (n(),
            a("div", vx, [N(ge)]))]), b.value.length ? (n(),
            a("div", kx, [t("div", {
                class: R(["Trend__C-foot-previous", {
                    disabled: _.value <= 1
                }]),
                onClick: f
            }, [N(G, {
                name: "arrow-left",
                class: "Trend__C-icon",
                size: "20"
            })], 2), t("div", hx, e(_.value) + "/" + e(k.value), 1), t("div", {
                class: R(["Trend__C-foot-next", {
                    disabled: _.value >= k.value
                }]),
                onClick: T
            }, [N(G, {
                name: "arrow",
                class: "Trend__C-icon",
                size: "20"
            })], 2)])) : y("v-if", !0)])
        }
    }
});
const Va = F(fx, [["__scopeId", "data-v-d485a39d"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/Home/AllLotteryGames/WinGo/Trend.vue"]])
  , yx = {
    key: 1,
    class: "WinningTip__C-body-l1"
}
  , $x = {
    class: "WinningNum"
}
  , Tx = {
    class: "WinningTip__C-body-l3"
}
  , Cx = {
    key: 0,
    class: "isLose"
}
  , wx = {
    class: "head"
}
  , Lx = {
    class: "bonus"
}
  , Nx = {
    class: "gameDetail"
}
  , zx = {
    class: "WinningTip__C-body-l4"
}
  , Ix = ["onClick"]
  , xx = V({
    __name: "WinningTips",
    setup(s, {expose: i}) {
        const {t: o} = vt()
          , r = Q( () => l.value[0] ? l.value[0].state == 0 : !1)
          , p = Q( () => l.value[0] || {})
          , b = v(!1)
          , l = v([])
          , c = v({
            red: o("winColor1"),
            green: o("winColor2"),
            "red,violet": o("winColor3"),
            "green,violet": o("winColor4"),
            violet: o("winColor5")
        });
        let g = v();
        const d = () => {
            clearTimeout(g.value),
            l.value.shift(),
            b.value && l.value.length && (g.value = setTimeout( () => {
                d()
            }
            , 1e3 * 3))
        }
        ;
        Mt( () => l.value.length, $ => {
            $ ? document.body.style.overflow = "hidden" : document.body.style.overflow = ""
        }
        );
        const m = () => {
            b.value = !b.value,
            b.value ? g.value = setTimeout( () => {
                d()
            }
            , 1e3 * 3) : clearTimeout(g.value)
        }
          , _ = $ => {
            l.value.push(...$),
            b.value && (g.value = setTimeout( () => {
                d()
            }
            , 1e3 * 3))
        }
          , k = () => {
            l.value = []
        }
        ;
        return i({
            showMark: _
        }),
        ($, L) => {
            const f = W("van-icon");
            return gt((n(),
            a("div", {
                class: "WinningTip__C",
                onClick: d
            }, [t("div", {
                class: R(["WinningTip__C-body", {
                    isL: r.value
                }])
            }, [r.value ? (n(),
            a("div", {
                key: 0,
                class: R(["WinningTip__C-body-l1", {
                    isL: r.value
                }])
            }, e($.$t("k3WarningTip1")), 3)) : (n(),
            a("div", yx, e($.$t("k3WarningTip2")), 1)), t("div", {
                class: R(["WinningTip__C-body-l2", [`type${p.value.number}`]])
            }, [q(e($.$t("winTips3")) + " ", 1), t("div", null, e(c.value[p.value.colour]), 1), t("div", $x, e(p.value.number), 1), t("div", null, e(p.value.number > 4 ? $.$t("big") : $.$t("small")), 1)], 2), t("div", Tx, [r.value ? (n(),
            a("div", Cx, e($.$t("winTips4")), 1)) : (n(),
            a(S, {
                key: 1
            }, [t("div", wx, e($.$t("winTips5")), 1), t("div", Lx, e(u(Lt)(Number(p.value.winAmount))), 1)], 64)), t("div", Nx, e($.$t("winTips6")) + e(p.value.typeName) + " " + e(p.value.issueNumber), 1)]), t("div", zx, [t("div", {
                class: R(["acitveBtn", {
                    active: b.value
                }]),
                onClick: Yt(m, ["stop"])
            }, null, 10, Ix), q(" " + e($.$t("autoShutOff3s")), 1)]), t("div", {
                class: "closeBtn",
                onClick: k
            }), gt(N(f, {
                name: "arrow",
                color: "#fff",
                size: "30px",
                class: "arrowBtn",
                onClick: Yt(d, ["stop"])
            }, null, 8, ["onClick"]), [[Zt, l.value.length > 1]])], 2)], 512)), [[Zt, l.value.length]])
        }
    }
});
const Ua = F(xx, [["__scopeId", "data-v-e44179e3"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/common/WinningTips.vue"]])
  , Sx = {
    class: "WinGo__C"
}
  , Gx = {
    class: "WinGo__C-head-more"
}
  , Rx = V({
    __name: "index",
    setup(s) {
        const o = Qe().query.typeId
          , r = () => {
            m.go(-1),
            sessionStorage.setItem("clickedGameType", "lottery")
        }
          , p = {
            GameRecord: ZI,
            Trend: Va,
            MyGameRecord: Tn
        }
          , b = v()
          , l = v()
          , c = v()
          , g = v(!1)
          , d = v("GameRecord")
          , m = ut()
          , _ = ye();
        let k = Ht([]);
        const $ = v(0)
          , L = v(localStorage.getItem("volumeShow") || "1")
          , f = v(!1)
          , T = v(null)
          , C = v({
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
          , z = Q( () => _.wingo[$.value] || {})
          , G = v([0, 0, 0, 0, 0])
          , M = Pe()
          , A = Q( () => M.getIsShowLotteryDragon);
        Ct( () => {
            X()
        }
        ),
        Ee( () => {
            clearInterval(T.value),
            qt.value.forEach(lt => {
                clearInterval(lt)
            }
            ),
            wt.value && clearTimeout(wt.value)
        }
        ),
        Mt( () => De().visibility, lt => {
            lt === 0 ? clearInterval(T.value) : X($.value)
        }
        );
        const P = () => {
            L.value == "1" ? L.value = "2" : L.value = "1",
            localStorage.setItem("volumeShow", L.value)
        }
          , H = lt => {
            m.push({
                name: lt
            })
        }
          , X = async (lt=null) => {
            await _.getWinGoData(),
            k = _.getWingo;
            const Z = k.findIndex(tt => tt.typeID == o);
            x.value == null && !o ? at(0) : at(lt ?? Z)
        }
          , at = lt => {
            _.getWinGoData(),
            $.value = lt,
            x.value = k[lt].typeID,
            ct(x.value),
            ie( () => {
                b.value.getData(x.value)
            }
            )
        }
          , ct = async lt => {
            d.value == "MyGameRecord" && it(lt);
            const [Z,tt] = await ne(js({
                typeId: lt
            }));
            C.value.gameNo = tt.issueNumber,
            C.value.currentTime = tt.serviceTime.replace(/-/g, "/"),
            C.value.beginTime = tt.startTime.replace(/-/g, "/"),
            ot()
        }
          , it = async lt => {
            const Z = await st(Hs({
                typeId: lt
            }));
            Z && (G.value = Z.data.number.split(","))
        }
          , ot = () => {
            const lt = new Date(C.value.currentTime).getTime()
              , Z = new Date(C.value.beginTime).getTime();
            let tt = (lt - Z) / 1e3
              , O = k[$.value];
            if (tt > O.intervalM * 60 && (tt = O.intervalM * 60),
            C.value.passTime = O.intervalM * 60 - tt,
            C.value.passTime < 0) {
                I.value = "An error occurred, please contact customer service。The game time is " + O.intervalM + " minutes,start time is " + C.value.beginTime + ",current time is" + C.value.currentTime + "!",
                f.value = !0;
                return
            }
            Y()
        }
          , Y = () => {
            clearInterval(T.value),
            dt(!1),
            T.value = setInterval(function() {
                dt()
            }, 1e3)
        }
          , dt = (lt=!0) => {
            if (C.value.passTime <= h.value && (w.value = !1),
            L.value == "1" && (C.value.passTime <= h.value && C.value.passTime > 1 ? Rt(1) : C.value.passTime == 1 && Rt(2)),
            C.value.passTime > 0) {
                let Z = C.value.passTime;
                C.value.time2 = Math.floor(Z / 60),
                C.value.time3 = Math.floor(Z % 60 / 10),
                C.value.time4 = Math.floor(Z % 10),
                C.value.passTime--
            } else
                clearInterval(T.value),
                lt && Ot()
        }
          , Rt = (lt=1) => {
            const Z = document.getElementById(`voice${lt}`);
            Z && Z.play()
        }
          , Ot = () => {
            ct(x.value || 0),
            c.value.getWinsUserAmount(!1),
            b.value.getData(!0)
        }
          , bt = v({})
          , qt = v([])
          , Vt = lt => {
            if (c.value.getWinsUserAmount(!1),
            b.value.getData(),
            bt.value[lt])
                return;
            bt.value[lt] = !0;
            const {time1: Z, time2: tt, time3: O, time4: nt} = C.value
              , ft = (Z * 10 * 60 + tt * 60 + O * 10 + nt) * 1e3 + Math.floor(Math.random() * 2e3) + 1e3;
            qt.value[z.value.intervalM] = setTimeout( () => {
                $t(lt)
            }
            , ft)
        }
          , yt = lt => {
            g.value = lt
        }
          , Tt = lt => {
            G.value = lt
        }
          , wt = v(null)
          , $t = async lt => {
            const [Z,tt] = await ne(Ws({
                issueNumber: [lt]
            }));
            if (tt) {
                const O = tt.filter(nt => nt.state != 2);
                if (!O.length)
                    return;
                l.value.showMark(O),
                delete bt.value[lt]
            }
        }
        ;
        return (lt, Z) => {
            const tt = W("NavBar");
            return n(),
            a("div", Sx, [N(tt, {
                "left-arrow": "",
                onClickLeft: r,
                class: "main",
                headLogo: !0
            }, {
                right: D( () => [t("div", Gx, [t("div", {
                    onClick: Z[0] || (Z[0] = O => H("CustomerService"))
                }), t("div", {
                    class: R({
                        disableVoice: L.value == "2"
                    }),
                    onClick: P
                }, null, 2)])]),
                _: 1
            }), y(" 钱包余额 "), N(Mi, {
                ref_key: "WallteRef",
                ref: c
            }, null, 512), N(Ti, {
                key: "wingo",
                class: "lottery-notice"
            }), y(" 游戏类型 "), N(Ai, {
                gameList: u(k),
                currentGameIndex: $.value,
                onChangeGame: at
            }, null, 8, ["gameList", "currentGameIndex"]), y(" 游戏开始时间倒计时 "), N(iI, {
                currentInfo: C.value,
                winNum: G.value,
                gameName: z.value.typeName,
                currentGame: z.value
            }, null, 8, ["currentInfo", "winNum", "gameName", "currentGame"]), y(" 投注表 "), N(Fa, {
                currentInfo: C.value,
                currentGame: z.value,
                VoiceType: L.value,
                typeid: x.value,
                onBetting: Vt,
                onChangeBettingP: yt,
                "betting-api-fun": u(ha)
            }, null, 8, ["currentInfo", "currentGame", "VoiceType", "typeid", "betting-api-fun"]), y(" 记录导航 "), N(Di, {
                record: d.value,
                onChangeC: Z[1] || (Z[1] = O => d.value = O)
            }, null, 8, ["record"]), y(" 动态展示对应的组件 "), (n(),
            J(Ze, null, [(n(),
            J(We(p[d.value]), {
                class: "game-record",
                ref_key: "RecordComponent",
                ref: b,
                typeid: x.value,
                ApiFun: u(bn),
                listApi: u(Na),
                EmerdApi: u(_a),
                goPathName: "AllLotteryGames-BettingRecordWin",
                onChangefive: Tt
            }, null, 40, ["typeid", "ApiFun", "listApi", "EmerdApi"]))], 1024)), y(" 弹窗组件 "), N(Ge, {
                show: f.value,
                onConfirm: Z[2] || (Z[2] = O => H("/login"))
            }, {
                content: D( () => [t("div", null, e(I.value), 1)]),
                _: 1
            }, 8, ["show"]), y(" 中奖提示组件 "), N(Ua, {
                ref_key: "WinningTipsRef",
                ref: l
            }, null, 512), A.value ? (n(),
            J(Oi, {
                key: 0
            })) : y("v-if", !0), N(qi)])
        }
    }
});
const Bx = F(Rx, [["__scopeId", "data-v-5d71c3fd"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/views/home/AllLotteryGames/WinGo/index.vue"]])
  , qB = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: Bx
}, Symbol.toStringTag, {
    value: "Module"
}))
  , Nn = s => (It("data-v-3c1bee29"),
s = s(),
xt(),
s)
  , Mx = {
    class: "TimeLeft__C"
}
  , Ax = {
    class: "TimeLeft__C-l1"
}
  , Px = {
    class: "TimeLeft__C-l1-l"
}
  , Dx = {
    class: "TimeLeft__C-l1-no"
}
  , Ox = Nn( () => t("svg", {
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
  , qx = Nn( () => t("svg", {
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
  , jx = {
    class: "TimeLeft__C-l2"
}
  , Hx = {
    class: "TimeLeft__C-time"
}
  , Wx = Nn( () => t("div", {
    notime: ""
}, ":", -1))
  , Ex = {
    class: "TimeLeft__C-l3"
}
  , Fx = V({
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
          , r = ut()
          , p = Q( () => {
            const {blockID: d} = i.settled;
            if (!d)
                return [0, 0, 0, 0, 0];
            let m = d.substring(d.length - 5).toUpperCase();
            return /\d/.test(m) ? [...m] : [...d.substring(d.length - 5, d.length - 10).toUpperCase()]
        }
        )
          , b = Q( () => {
            var d;
            return (d = i.settled) == null ? void 0 : d.number
        }
        )
          , l = () => {
            let d = "https://tronscan.org";
            r.push({
                name: "AllLotteryGames-WinTrxIframe",
                query: {
                    url: d
                }
            })
        }
          , c = ye()
          , g = () => {
            o.value = !0,
            c.getTrxRule(i.currentGame.typeID)
        }
        ;
        return (d, m) => (n(),
        a("div", Mx, [t("div", Ax, [t("div", Px, [t("div", Dx, e(d.$t("winTrxNum")), 1), t("div", {
            class: "TimeLeft__C-l1-tip",
            onClick: g
        }, [Ox, q(e(d.$t("winTrxIndicate")), 1)])]), t("div", {
            class: "TimeLeft__C-l1-r",
            onClick: l
        }, [qx, q(e(d.$t("winTrxPub")), 1)])]), t("div", jx, [t("div", null, e(i.currentInfo.gameNo), 1), t("div", Hx, [t("span", null, e(d.$t("winTrxTime")), 1), t("div", null, e(s.currentInfo.time1), 1), t("div", null, e(s.currentInfo.time2), 1), Wx, t("div", null, e(s.currentInfo.time3), 1), t("div", null, e(s.currentInfo.time4), 1)])]), t("div", Ex, [(n(!0),
        a(S, null, B(p.value, (_, k) => (n(),
        a(S, {
            key: k
        }, [b.value == _ ? (n(),
        a("p", {
            key: 0,
            class: R(["num" + _, b.value == _ && "prize" + _])
        }, null, 2)) : (n(),
        a("div", {
            key: 1,
            class: R(["num" + _, b.value == _ && "prize" + _])
        }, null, 2))], 64))), 128))]), y(" 规则弹层 begin"), N(Pi, {
            howPlayShow: o.value,
            gamePresentation: s.currentGame.gamePresentation,
            onClose: m[0] || (m[0] = _ => o.value = !1)
        }, null, 8, ["howPlayShow", "gamePresentation"])]))
    }
});
const Vx = F(Fx, [["__scopeId", "data-v-3c1bee29"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/Home/AllLotteryGames/WinTrx/TimeLeft.vue"]])
  , Ux = {
    class: "GameRecord__C"
}
  , Kx = {
    class: "GameRecord__C-head"
}
  , Xx = {
    class: "GameRecord__C-body"
}
  , Qx = {
    class: "numberC"
}
  , Zx = {
    key: 1,
    class: "GameRecord__C-body-empty"
}
  , Yx = {
    key: 0,
    class: "GameRecord__C-foot"
}
  , Jx = {
    class: "GameRecord__C-foot-page"
}
  , tS = V({
    __name: "GameRecord",
    props: {
        typeid: {
            type: Number,
            required: !0
        }
    },
    setup(s, {expose: i}) {
        const o = s
          , r = v([])
          , p = v(4)
          , b = v(10)
          , l = v(1)
          , c = ut()
          , g = () => {
            l.value--,
            m()
        }
          , d = () => {
            l.value++,
            m()
        }
          , m = async (k=!1) => {
            if (o.typeid == null)
                return;
            k && (l.value = 1);
            const [$,L] = await ne(za({
                pageSize: b.value,
                pageNo: l.value,
                typeId: o.typeid
            }));
            if (!L)
                return;
            let f = L == null ? void 0 : L.data.date.serviceTime;
            r.value = L.data.gameslist.map(T => {
                if (T.blockID) {
                    var C = T.blockID.length
                      , h = T.blockID.substring(C - 4, C);
                    T.blockName = "**" + h
                }
                if (T.issueNumber) {
                    var I = T.issueNumber.substring(0, 3)
                      , w = T.issueNumber.length
                      , x = T.issueNumber.substring(w - 4, w);
                    T.issue = I + "**" + x
                }
                if (T.blockTime) {
                    let z = f.split(" ")
                      , G = T.blockTime.split(" ");
                    T.day = z[0].substring(8, 10) == G[0].substring(8, 10),
                    T.time = G[1]
                }
                return T
            }
            ),
            p.value = L.totalPage
        }
          , _ = k => {
            let $ = `https://tronscan.org/#/block/${k}`;
            c.push({
                name: "AllLotteryGames-WinTrxIframe",
                query: {
                    url: $
                }
            })
        }
        ;
        return i({
            getData: m
        }),
        fe( () => {
            m()
        }
        ),
        (k, $) => {
            const L = W("van-col")
              , f = W("van-row")
              , T = W("svg-icon")
              , C = W("van-icon");
            return n(),
            a("div", Ux, [t("div", Kx, [N(f, null, {
                default: D( () => [N(L, {
                    span: "4"
                }, {
                    default: D( () => [q(e(k.$t("betSerial")), 1)]),
                    _: 1
                }), N(L, {
                    span: "6"
                }, {
                    default: D( () => [q(e(k.$t("winTrxDesc1")), 1)]),
                    _: 1
                }), N(L, {
                    span: "5"
                }, {
                    default: D( () => [q(e(k.$t("winTrxDesc2")), 1)]),
                    _: 1
                }), N(L, {
                    span: "5"
                }, {
                    default: D( () => [q(e(k.$t("winTrxDesc3")), 1)]),
                    _: 1
                }), N(L, {
                    span: "4"
                }, {
                    default: D( () => [q(e(k.$t("winTrxDesc4")), 1)]),
                    _: 1
                })]),
                _: 1
            })]), t("div", Xx, [r.value.length ? (n(!0),
            a(S, {
                key: 0
            }, B(r.value, (h, I) => (n(),
            J(f, {
                key: I
            }, {
                default: D( () => [N(L, {
                    span: "6"
                }, {
                    default: D( () => [q(e(h.issue), 1)]),
                    _: 2
                }, 1024), N(L, {
                    span: "4",
                    onClick: w => _(h.blockNumber)
                }, {
                    default: D( () => [q(e(h.blockNumber) + " ", 1), h.day ? (n(),
                    J(T, {
                        key: 0,
                        name: "trxquestion",
                        class: "Binquire"
                    })) : y("v-if", !0)]),
                    _: 2
                }, 1032, ["onClick"]), N(L, {
                    span: "5"
                }, {
                    default: D( () => [q(e(h.time), 1)]),
                    _: 2
                }, 1024), N(L, {
                    span: "4"
                }, {
                    default: D( () => [q(e(h.blockName), 1)]),
                    _: 2
                }, 1024), N(L, {
                    span: "5"
                }, {
                    default: D( () => [t("div", Qx, [t("div", {
                        class: R(["number", ["num" + h.number]])
                    }, e(h.number), 3), t("div", {
                        class: R([Number(h.number) > 4 ? "big" : "small"])
                    }, e(Number(h.number) > 4 ? "B" : "S"), 3)])]),
                    _: 2
                }, 1024)]),
                _: 2
            }, 1024))), 128)) : (n(),
            a("div", Zx, [N(ge)]))]), r.value.length ? (n(),
            a("div", Yx, [t("div", {
                class: R(["GameRecord__C-foot-previous", {
                    disabled: l.value <= 1
                }]),
                onClick: g
            }, [N(C, {
                name: "arrow-left",
                class: "GameRecord__C-icon",
                size: "20"
            })], 2), t("div", Jx, e(l.value) + "/" + e(p.value), 1), t("div", {
                class: R(["GameRecord__C-foot-next", {
                    disabled: l.value >= p.value
                }]),
                onClick: d
            }, [N(C, {
                name: "arrow",
                class: "GameRecord__C-icon",
                size: "20"
            })], 2)])) : y("v-if", !0)])
        }
    }
});
const eS = F(tS, [["__scopeId", "data-v-7a795a91"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/Home/AllLotteryGames/WinTrx/GameRecord.vue"]])
  , iS = {
    class: "WinTrx__C"
}
  , nS = {
    class: "WinTrx__C-head-more"
}
  , aS = V({
    __name: "index",
    setup(s) {
        const i = () => {
            g.go(-1),
            sessionStorage.setItem("clickedGameType", "lottery")
        }
          , o = {
            GameRecord: eS,
            Trend: Va,
            MyGameRecord: Tn
        }
          , r = v()
          , p = v()
          , b = v()
          , l = v(!1)
          , c = v("GameRecord")
          , g = ut()
          , d = ye();
        let m = Ht([]);
        const _ = v(0)
          , k = v(localStorage.getItem("volumeShow") || "1")
          , $ = v(!1)
          , L = v(null)
          , f = v()
          , T = v({
            gameNo: "loading",
            currentTime: "",
            beginTime: "",
            passTime: 180,
            time1: 0,
            time2: 0,
            time3: 0,
            time4: 0
        })
          , C = v(10)
          , h = v("")
          , I = v(!1)
          , w = v(null)
          , x = Q( () => d.trx[_.value] || {})
          , G = Qe().query.typeId;
        Ct( () => {
            P()
        }
        ),
        Ee( () => {
            clearInterval(L.value),
            Rt.value.forEach(yt => {
                clearInterval(yt)
            }
            ),
            qt.value && clearTimeout(qt.value)
        }
        ),
        Mt( () => De().visibility, yt => {
            yt === 0 ? clearInterval(L.value) : P(_.value)
        }
        );
        const M = () => {
            k.value == "1" ? k.value = "2" : k.value = "1",
            localStorage.setItem("volumeShow", k.value)
        }
          , A = yt => {
            g.push({
                name: yt
            })
        }
          , P = async (yt=null) => {
            await d.getTrxData(),
            m = d.trx;
            const Tt = m.findIndex(wt => wt.typeID == G);
            w.value == null && !G ? H(0) : H(yt ?? Tt)
        }
          , H = yt => {
            d.getTrxData(),
            _.value = yt,
            w.value = m[yt].typeID,
            X(w.value),
            ie( () => {
                r.value.getData(w.value)
            }
            )
        }
          , X = async yt => {
            const [Tt,wt] = await ne(Es({
                typeId: yt
            }));
            T.value.gameNo = wt.predraw.issueNumber,
            T.value.currentTime = wt.predraw.serviceTime.replace(/-/g, "/"),
            T.value.beginTime = wt.predraw.startTime.replace(/-/g, "/"),
            f.value = wt.settled,
            at()
        }
          , at = () => {
            if (!m.length)
                return;
            var yt = new Date(T.value.currentTime).getTime()
              , Tt = new Date(T.value.beginTime).getTime();
            let wt = (yt - Tt) / 1e3
              , $t = m[_.value];
            if (wt > $t.intervalM * 60 && (wt = $t.intervalM * 60),
            T.value.passTime = $t.intervalM * 60 - wt,
            T.value.passTime < 0) {
                h.value = "An error occurred, please contact customer service。The game time is " + $t.intervalM + " minutes,start time is " + T.value.beginTime + ",current time is" + T.value.currentTime + "!",
                $.value = !0;
                return
            }
            ct()
        }
          , ct = () => {
            clearInterval(L.value),
            it(!1),
            L.value = setInterval(function() {
                it()
            }, 1e3)
        }
          , it = (yt=!0) => {
            if (T.value.passTime <= C.value && (I.value = !1),
            k.value == "1" && (T.value.passTime <= C.value && T.value.passTime > 1 ? ot(1) : T.value.passTime == 1 && ot(2)),
            T.value.passTime > 0) {
                let Tt = T.value.passTime;
                T.value.time2 = Math.floor(Tt / 60),
                T.value.time3 = Math.floor(Tt % 60 / 10),
                T.value.time4 = Math.floor(Tt % 10),
                T.value.passTime--
            } else
                clearInterval(L.value),
                yt && Y()
        }
          , ot = (yt=1) => {
            const Tt = document.getElementById(`voice${yt}`);
            Tt && Tt.play()
        }
          , Y = () => {
            X(w.value),
            b.value.getWinsUserAmount(!1),
            r.value.getData(!0)
        }
          , dt = v({})
          , Rt = v([])
          , Ot = yt => {
            if (b.value.getWinsUserAmount(!1),
            r.value.getData(),
            dt.value[yt])
                return;
            dt.value[yt] = !0;
            const {time1: Tt, time2: wt, time3: $t, time4: lt} = T.value
              , Z = (Tt * 10 * 60 + wt * 60 + $t * 10 + lt) * 1e3;
            Rt.value[x.value.intervalM] = setTimeout( () => {
                Vt(yt)
            }
            , Z)
        }
          , bt = yt => {
            l.value = yt
        }
          , qt = v(null)
          , Vt = async yt => {
            const Tt = await st(Fs({
                issueNumber: [yt]
            }));
            if (Tt) {
                const wt = Tt.data.filter($t => $t.state != 2);
                if (!wt.length) {
                    qt.value = setTimeout( () => {
                        Vt(yt)
                    }
                    , 2e3);
                    return
                }
                p.value.showMark(wt),
                delete dt.value[yt]
            }
        }
        ;
        return (yt, Tt) => {
            const wt = W("NavBar");
            return n(),
            a("div", iS, [N(wt, {
                "left-arrow": "",
                onClickLeft: i,
                class: "main",
                headLogo: !0
            }, {
                right: D( () => [t("div", nS, [t("div", {
                    onClick: Tt[0] || (Tt[0] = $t => A("CustomerService"))
                }), t("div", {
                    class: R({
                        disableVoice: k.value == "2"
                    }),
                    onClick: M
                }, null, 2)])]),
                _: 1
            }), y(" 钱包余额 "), N(Mi, {
                ref_key: "WallteRef",
                ref: b
            }, null, 512), N(Ti, {
                key: "winx"
            }), y(" 游戏类型 "), N(Ai, {
                gameList: u(m),
                currentGameIndex: _.value,
                onChangeGame: H
            }, null, 8, ["gameList", "currentGameIndex"]), y(" 游戏开始时间倒计时 "), N(Vx, {
                currentInfo: T.value,
                gameName: x.value.typeName,
                currentGame: x.value,
                settled: f.value
            }, null, 8, ["currentInfo", "gameName", "currentGame", "settled"]), y(" 投注表 "), N(Fa, {
                currentInfo: T.value,
                ProhibitBuyTime: C.value,
                currentGame: x.value,
                VoiceType: k.value,
                typeid: w.value,
                onBetting: Ot,
                onChangeBettingP: bt,
                "betting-api-fun": u(Vs)
            }, null, 8, ["currentInfo", "ProhibitBuyTime", "currentGame", "VoiceType", "typeid", "betting-api-fun"]), y(" 记录导航 "), N(Di, {
                record: c.value,
                onChangeC: Tt[1] || (Tt[1] = $t => c.value = $t)
            }, null, 8, ["record"]), y(" 动态展示对应的组件 "), (n(),
            J(Ze, null, [(n(),
            J(We(o[c.value]), {
                ref_key: "RecordComponent",
                ref: r,
                typeid: w.value,
                ApiFun: u(_n),
                listApi: u(za),
                EmerdApi: u(ya),
                goPathName: "AllLotteryGames-BettingRecordWinTrx"
            }, null, 8, ["typeid", "ApiFun", "listApi", "EmerdApi"]))], 1024)), y(" 弹窗组件 "), N(Ge, {
                show: $.value,
                onConfirm: Tt[2] || (Tt[2] = $t => A("/login"))
            }, {
                content: D( () => [t("div", null, e(h.value), 1)]),
                _: 1
            }, 8, ["show"]), y(" 中奖提示组件 "), N(Ua, {
                ref_key: "WinningTipsRef",
                ref: p
            }, null, 512), N(qi)])
        }
    }
});
const oS = F(aS, [["__scopeId", "data-v-ac90c264"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/views/home/AllLotteryGames/WinTrx/index.vue"]])
  , jB = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: oS
}, Symbol.toStringTag, {
    value: "Module"
}))
  , sS = {
    class: "WinTrxIfram__C"
}
  , lS = ["src"]
  , cS = V({
    __name: "index",
    setup(s) {
        const i = ut()
          , o = Q( () => String(i.currentRoute.value.query.url))
          , r = () => {
            i.go(-1)
        }
        ;
        return (p, b) => {
            const l = W("NavBar");
            return n(),
            a("div", sS, [N(l, {
                "left-arrow": "",
                onClickLeft: r,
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
            }, null, 8, lS)])
        }
    }
});
const rS = F(cS, [["__scopeId", "data-v-5930c2be"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/views/home/AllLotteryGames/WinTrxIframe/index.vue"]])
  , HB = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: rS
}, Symbol.toStringTag, {
    value: "Module"
}))
  , uS = {
    class: "Xoso"
}
  , dS = {
    style: {
        "background-color": "#f7f8ff"
    }
}
  , pS = {
    key: 1,
    class: "Xoso-page"
}
  , gS = {
    class: "title"
}
  , mS = {
    class: "list"
}
  , bS = ["onClick"]
  , _S = {
    key: 0
}
  , vS = ["src"]
  , kS = {
    key: 1,
    class: "info"
}
  , hS = {
    class: "issue"
}
  , fS = ["src"]
  , yS = {
    class: "time"
}
  , $S = V({
    __name: "index",
    setup(s) {
        const {t: i} = vt()
          , o = ut();
        let r = o.currentRoute.value.query.id;
        const p = Q( () => r == "5" ? "XOSO" : r == "6" ? i("fXosoTitle") : "XOSO")
          , {setLoading: b} = Gi()
          , l = () => {
            o.go(-1)
        }
          , c = ($, L, f, T) => {
            L.day = f,
            L.id = r,
            L.areId = T,
            o.push({
                name: $,
                query: L
            })
        }
          , g = v(null)
          , d = v(0)
          , m = $ => {
            sessionStorage.setItem("xosoList", JSON.stringify(_.value[$.index]))
        }
          , _ = v([]);
        return (async () => {
            b(!0);
            let $;
            r == "5" ? $ = await st(wa()) : r == "6" && ($ = await st(La())),
            $ && (_.value = $.data,
            sessionStorage.setItem("xosoList", JSON.stringify($.data[0]))),
            b(!1)
        }
        )(),
        ($, L) => {
            const f = W("NavBar")
              , T = W("van-sticky");
            return n(),
            a("div", uS, [N(f, {
                class: "main",
                "left-arrow": "",
                onClickLeft: l,
                "background-color": "linear-gradient(90deg, #F95959 0%, #FF9A8E 100%)",
                title: p.value
            }, {
                default: D( () => [y(` <template #right>
				<div class="WinGo__C-head-more">
					<div @click="goPath('AllLotteryGames-XoSoRecord')">投注记录</div>
				</div>
			</template> `)]),
                _: 1
            }, 8, ["title"]), u(r) == "5" ? (n(),
            J(T, {
                key: 0,
                "offset-top": 46,
                container: g.value,
                class: "bet-container-sticky"
            }, {
                default: D( () => [t("div", dS, [N(pi, {
                    list: _.value,
                    active: d.value,
                    "onUpdate:active": L[0] || (L[0] = C => d.value = C),
                    tabClassName: "tabs",
                    onOnClickTab: m,
                    activeClassName: "tab_active",
                    ref: "tabRefs",
                    tabItemClassName: "funtab_item"
                }, {
                    default: D( ({item: C, index: h}) => [t("div", {
                        class: R(["tab_item", {
                            tab_active: h === d.value
                        }])
                    }, [t("span", null, e($.$t(C.week)), 1), t("p", null, e(C.day), 1)], 2)]),
                    _: 1
                }, 8, ["list", "active"])])]),
                _: 1
            }, 8, ["container"])) : y("v-if", !0), _.value[d.value] ? (n(),
            a("div", pS, [(n(!0),
            a(S, null, B(_.value[d.value].areInfos, (C, h) => (n(),
            a("div", {
                class: "Xoso-page-box",
                key: h
            }, [t("div", gS, e($.$t("code" + C.areNameCode)), 1), t("div", mS, [(n(!0),
            a(S, null, B(C.areIssueNos, (I, w) => (n(),
            a("div", {
                class: "item",
                key: w,
                onClick: x => c("AllLotteryGames-NewVietnam", I, _.value[d.value].day, C.areId)
            }, [I.status == 1 || I.status == 2 || I.status == 3 ? (n(),
            a("h4", _S, [q(e($.$t("code" + I.nameCode)) + " ", 1), t("img", {
                class: "img",
                src: u(Jt)("public", "xosoCity"),
                alt: ""
            }, null, 8, vS)])) : y("v-if", !0), I.status == 1 || I.status == 2 || I.status == 3 ? (n(),
            a("div", kS, [t("div", hS, [t("img", {
                class: "img",
                src: u(Jt)("public", "ticketstar"),
                alt: ""
            }, null, 8, fS), q(e(I.issueNo), 1)]), t("p", null, e($.$t("xosoTxt72")), 1), t("div", yS, [(n(!0),
            a(S, null, B(_.value[d.value].day.split("-"), (x, z) => (n(),
            a("div", {
                key: z
            }, e(x), 1))), 128))])])) : y("v-if", !0)], 8, bS))), 128))])]))), 128))])) : y("v-if", !0)])
        }
    }
});
const TS = F($S, [["__scopeId", "data-v-d965c53a"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/views/home/AllLotteryGames/XoSo/index.vue"]])
  , WB = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: TS
}, Symbol.toStringTag, {
    value: "Module"
}))
  , CS = {
    class: "TeamReport__C"
}
  , wS = {
    class: "TeamReport__C-head"
}
  , LS = {
    class: "TeamReport__C-head-fixed"
}
  , NS = {
    class: "TeamReport__C-head-line1"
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
    class: "TeamReport__C-head-line2"
}
  , SS = {
    key: 0,
    class: "default"
}
  , GS = {
    key: 1,
    class: "default"
}
  , RS = {
    class: "TeamReport__C-list"
}
  , BS = V({
    __name: "index",
    setup(s) {
        const {t: i} = vt()
          , o = ut()
          , r = Qe()
          , p = () => {
            o.go(-1)
        }
          , b = v([])
          , l = v([])
          , c = {
            text: "nameCode",
            value: "value"
        }
          , g = v()
          , d = v(!1)
          , m = v(!1)
          , _ = Ht({
            bettingParentType: "",
            areId: "",
            startDate: "",
            endDate: ""
        })
          , k = v()
          , $ = v()
          , L = ({selectedOptions: w}) => {
            _.bettingParentType = Number(w[0].value),
            $.value = w[0].nameCode,
            k.value.getData(),
            d.value = !1
        }
          , f = v()
          , T = ({selectedOptions: w}) => {
            _.areId = Number(w[0].value),
            f.value = w[0].nameCode,
            k.value.getData(),
            m.value = !1
        }
        ;
        async function C() {
            let w = g.value.endDateValue !== "" ? `${g.value.endDateValue} 23:59:59` : "";
            _.startDate = `${_e(g.value.startDateValue).format("YYYY-MM-DD")} 23:59:59`,
            _.endDate = `${_e(w).format("YYYY-MM-DD")} 23:59:59`,
            k.value.getData()
        }
        const h = async () => {
            const w = Number(r.query.areId) | 0
              , x = await st(Us({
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
            let G = {
                value: "",
                nameCode: ""
            };
            return G.value = z.value,
            G.nameCode = i("code" + z.nameCode),
            G
        }
        );
        return h(),
        (w, x) => {
            const z = W("NavBar")
              , G = W("van-icon")
              , M = W("van-picker")
              , A = W("van-popup");
            return n(),
            a("div", CS, [N(z, {
                "left-arrow": "",
                onClickLeft: p,
                "background-color": "linear-gradient(90deg, #F95959 0%, #FF9A8E 100%)",
                title: w.$t("xosoTxt73")
            }, null, 8, ["title"]), t("div", wS, [t("div", LS, [t("div", NS, [t("div", {
                onClick: x[0] || (x[0] = P => m.value = !0)
            }, [f.value ? (n(),
            a("span", zS, e(f.value), 1)) : (n(),
            a("span", IS, e(u(i)("all")), 1)), N(G, {
                name: "arrow-down"
            })])]), t("div", xS, [t("div", {
                onClick: x[1] || (x[1] = P => d.value = !0)
            }, [$.value ? (n(),
            a("span", SS, e($.value), 1)) : (n(),
            a("span", GS, e(u(i)("all")), 1)), N(G, {
                name: "arrow-down"
            })]), y("日期选择组件"), t("div", null, [N(qd, {
                ref_key: "calendar",
                ref: g,
                onConfirm: C
            }, null, 512)])])])]), y(" list "), t("div", RS, [(n(),
            J(Ze, null, [N(wn, {
                ref_key: "RecordComponent",
                ref: k,
                parmas: _,
                ApiFun: u(Ta),
                hasHead: !1,
                gVSs: "1"
            }, null, 8, ["parmas", "ApiFun"])], 1024))]), N(A, {
                show: d.value,
                "onUpdate:show": x[3] || (x[3] = P => d.value = P),
                round: "",
                position: "bottom"
            }, {
                default: D( () => [N(M, {
                    "columns-field-names": c,
                    columns: l.value,
                    onCancel: x[2] || (x[2] = P => d.value = !1),
                    onConfirm: L
                }, null, 8, ["columns"])]),
                _: 1
            }, 8, ["show"]), N(A, {
                show: m.value,
                "onUpdate:show": x[5] || (x[5] = P => m.value = P),
                round: "",
                position: "bottom"
            }, {
                default: D( () => [N(M, {
                    "columns-field-names": c,
                    columns: b.value,
                    onCancel: x[4] || (x[4] = P => m.value = !1),
                    onConfirm: T
                }, null, 8, ["columns"])]),
                _: 1
            }, 8, ["show"])])
        }
    }
});
const MS = F(BS, [["__scopeId", "data-v-b328b529"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/views/home/AllLotteryGames/XoSoRecord/index.vue"]])
  , EB = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: MS
}, Symbol.toStringTag, {
    value: "Module"
}))
  , AS = {
    class: "TeamReport__C"
}
  , PS = {
    style: {
        "background-color": "#f7f8ff"
    }
}
  , DS = {
    class: "TeamReport__C-list"
}
  , OS = V({
    __name: "index",
    setup(s) {
        const i = ut()
          , o = () => {
            i.go(-1)
        }
          , r = v(0)
          , p = v([])
          , b = v();
        let l = i.currentRoute.value.query.areId
          , c = i.currentRoute.value.query.typeId;
        const g = Ht({
            bettingParentType: "",
            startDate: "",
            endDate: "",
            areId: "",
            typeId: ""
        })
          , d = _ => {
            g.areId = _.item.areId,
            g.typeId = _.item.typeId,
            b.value.getData()
        }
        ;
        async function m() {
            let _ = JSON.parse(sessionStorage.getItem("xosoList") || "")
              , k = [];
            for (let $ = 0; $ < _.areInfos.length; $++)
                for (let L = 0; L < _.areInfos[$].areIssueNos.length; L++)
                    _.areInfos[$].areIssueNos[L].type == 2 && k.push({
                        areId: _.areInfos[$].areId,
                        typeId: _.areInfos[$].areIssueNos[L].code,
                        nameCode: _.areInfos[$].areIssueNos[L].nameCode
                    });
            p.value = k,
            p.value.length > 0 && (r.value = p.value.findIndex($ => $.areId == l && $.typeId == c))
        }
        return m(),
        (_, k) => {
            const $ = W("NavBar")
              , L = W("van-sticky");
            return n(),
            a("div", AS, [N($, {
                "left-arrow": "",
                onClickLeft: o,
                "background-color": "linear-gradient(90deg, #F95959 0%, #FF9A8E 100%)",
                title: _.$t("fXosoTitle")
            }, null, 8, ["title"]), N(L, {
                "offset-top": 46,
                class: "bet-container-sticky"
            }, {
                default: D( () => [t("div", PS, [N(pi, {
                    list: p.value,
                    active: r.value,
                    "onUpdate:active": k[0] || (k[0] = f => r.value = f),
                    tabClassName: "tabs",
                    activeClassName: "tab_active",
                    ref: "tabRefs",
                    tabItemClassName: "funtab_item",
                    onOnClickTab: d
                }, {
                    default: D( ({item: f, index: T}) => [t("div", {
                        class: R(["tab_item", {
                            tab_active: T === r.value
                        }])
                    }, [t("p", null, e(_.$t(`code${f.nameCode}`)), 1)], 2)]),
                    _: 1
                }, 8, ["list", "active"])])]),
                _: 1
            }), y(" list "), t("div", DS, [(n(),
            J(Ze, null, [N(wn, {
                ref_key: "RecordComponent",
                ref: b,
                parmas: g,
                ApiFun: u(Ca),
                hasHead: !1,
                gVSs: "2"
            }, null, 8, ["parmas", "ApiFun"])], 1024))])])
        }
    }
});
const qS = F(OS, [["__scopeId", "data-v-24e1bb6f"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/views/home/AllLotteryGames/XoSoRecordF/index.vue"]])
  , FB = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: qS
}, Symbol.toStringTag, {
    value: "Module"
}))
  , jS = {
    class: "header"
}
  , HS = {
    class: "l1"
}
  , WS = {
    class: "header_title"
}
  , ES = {
    key: 0,
    class: "l2"
}
  , FS = {
    class: "inputDom"
}
  , VS = ["v-model"]
  , US = V({
    __name: "index",
    setup(s) {
        const i = ut()
          , o = v(!1)
          , r = v("")
          , p = () => {
            i.push({
                name: "Casino"
            })
        }
          , b = () => {
            r.value = "",
            o.value = !1
        }
        ;
        return (l, c) => (n(),
        a("div", jS, [t("div", HS, [t("div", {
            class: "backSvg",
            onClick: p
        }), t("div", WS, e(l.$t("live")), 1), t("div", {
            class: "searchIcon",
            onClick: c[0] || (c[0] = g => o.value = !0)
        })]), o.value ? (n(),
        a("div", ES, [t("div", FS, [t("input", {
            type: "text",
            "v-model": r.value,
            placeholder: "Search games……"
        }, null, 8, VS)]), t("div", {
            class: "close",
            onClick: b
        }, "Close")])) : y("v-if", !0)]))
    }
});
const KS = F(US, [["__scopeId", "data-v-1aca5679"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/views/home/Casino/Detail/index.vue"]])
  , VB = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: KS
}, Symbol.toStringTag, {
    value: "Module"
}))
  , XS = {
    class: "header"
}
  , QS = {
    class: "l1"
}
  , ZS = {
    class: "header_title"
}
  , YS = {
    key: 0,
    class: "l2"
}
  , JS = {
    class: "inputDom"
}
  , tG = ["v-model"]
  , eG = V({
    __name: "index",
    setup(s) {
        const i = ut()
          , o = v(!1)
          , r = v("")
          , p = () => {
            i.push({
                name: "Chess"
            })
        }
          , b = () => {
            r.value = "",
            o.value = !1
        }
        ;
        return (l, c) => (n(),
        a("div", XS, [t("div", QS, [t("div", {
            class: "backSvg",
            onClick: p
        }), t("div", ZS, e(l.$t("ChessandCards")), 1), t("div", {
            class: "searchIcon",
            onClick: c[0] || (c[0] = g => o.value = !0)
        })]), o.value ? (n(),
        a("div", YS, [t("div", JS, [t("input", {
            type: "text",
            "v-model": r.value,
            placeholder: "Search games……"
        }, null, 8, tG)]), t("div", {
            class: "close",
            onClick: b
        }, "Close")])) : y("v-if", !0)]))
    }
});
const iG = F(eG, [["__scopeId", "data-v-5df4fc2f"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/views/home/Chess/Detail/index.vue"]])
  , UB = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: iG
}, Symbol.toStringTag, {
    value: "Module"
}))
  , nG = {
    class: "messageDetail__container content"
}
  , aG = {
    class: "messageDetail__container-wrapper"
}
  , oG = {
    class: "messageDetail__container-title"
}
  , sG = {
    class: "messageDetail__container-content"
}
  , lG = V({
    __name: "index",
    setup(s) {
        const {t: i} = vt()
          , o = Ks()
          , r = ut()
          , p = v({})
          , b = ui( () => di( () => import("./messageIconNoDot-5907a081.js"), ["assets/js/messageIconNoDot-5907a081.js", "assets/js/common.modules-c6c5f727.js", "assets/js/chunk.lottie-fad989cc.js", "assets/css/common-8abe0886.css", "assets/js/page-activity-fc618f11.js", "assets/js/native/index-ece25e7a.js", "assets/js/en-c7ece975.js", "assets/css/page-activity-11e65f6d.css"]))
          , l = ui( () => di( () => import("./messageGarbage-f8c29721.js"), ["assets/js/messageGarbage-f8c29721.js", "assets/js/common.modules-c6c5f727.js", "assets/js/chunk.lottie-fad989cc.js", "assets/css/common-8abe0886.css", "assets/js/page-activity-fc618f11.js", "assets/js/native/index-ece25e7a.js", "assets/js/en-c7ece975.js", "assets/css/page-activity-11e65f6d.css"]));
        function c() {
            r.back()
        }
        function g() {
            sa({
                title: i("warning"),
                message: i("warningTxt1")
            }).then( () => {
                pn({
                    messageID: p.value.messageID,
                    state: 2
                }),
                r.back()
            }
            )
        }
        return Ct(async () => {
            p.value = o.getMessagesDetail,
            p.value.state !== 1 && (await pn({
                messageID: p.value.messageID,
                state: 1
            }),
            o.setMessageDetail({
                ...p.value,
                state: 1
            }))
        }
        ),
        (d, m) => {
            const _ = W("NavBar");
            return n(),
            a("div", nG, [N(_, {
                "left-arrow": "",
                onClickLeft: c,
                title: u(i)("notificationDetails")
            }, null, 8, ["title"]), t("div", aG, [t("div", oG, [t("div", null, [t("div", null, [(n(),
            J(We(u(b)))), t("span", null, e(p.value.title), 1)]), t("span", null, e(p.value.addTime), 1)]), (n(),
            J(We(u(l)), {
                onClick: g
            }))]), t("div", sG, e(p.value.messages), 1)])])
        }
    }
});
const cG = F(lG, [["__scopeId", "data-v-e5380132"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/views/home/Messages/MessageDetail/index.vue"]])
  , KB = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: cG
}, Symbol.toStringTag, {
    value: "Module"
}))
  , rG = {
    class: "dialog__container",
    role: "dialog",
    tabindex: "0"
}
  , uG = {
    class: "dialog__container-img"
}
  , dG = {
    alt: ""
}
  , pG = {
    class: "dialog__container-title"
}
  , gG = {
    class: "dialog__container-content"
}
  , mG = {
    class: "dialog__container-footer"
}
  , bG = V({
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
          , {t: r} = vt();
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
        return (l, c) => {
            const g = Dt("lazy");
            return n(),
            a("div", {
                class: R(["dialog", {
                    active: s.show,
                    inactive: !s.show
                }])
            }, [t("div", rG, [t("div", uG, [ke(l.$slots, "header", {}, () => [gt(t("img", dG, null, 512), [[g, u(Jt)(s.pathname, s.picname)]])], !0)]), t("div", pG, [ke(l.$slots, "title", {}, () => [t("h1", null, e(u(r)(s.title)), 1)], !0)]), t("div", gG, [ke(l.$slots, "content", {}, void 0, !0)]), t("div", mG, [ke(l.$slots, "footer", {}, () => [s.showCancelBtn ? (n(),
            a("button", {
                key: 0,
                onClick: c[0] || (c[0] = () => {
                    i("update:show", !1)
                }
                )
            }, e(l.$t(s.cancelText)), 1)) : y("v-if", !0), t("button", {
                onClick: c[1] || (c[1] = () => {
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
const _G = F(bG, [["__scopeId", "data-v-c0caae78"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/common/HomeDialog.vue"]]);
const vG = {}
  , kG = {
    class: "point point-flicker"
};
function hG(s, i) {
    return n(),
    a("div", kG)
}
const fG = F(vG, [["render", hG], ["__scopeId", "data-v-c10b67fb"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/common/Point.vue"]])
  , yG = s => (It("data-v-84514e8e"),
s = s(),
xt(),
s)
  , $G = {
    class: "dailyProfitRank"
}
  , TG = {
    class: "title"
}
  , CG = yG( () => t("b", null, null, -1))
  , wG = {
    class: "dailyProfitRank__content"
}
  , LG = {
    class: "dailyProfitRank__content-topThree"
}
  , NG = ["data-img"]
  , zG = ["data-img"]
  , IG = {
    class: "dailyProfitRank__content-list"
}
  , xG = {
    class: "left-rank"
}
  , SG = ["data-img"]
  , GG = ["data-img"]
  , RG = {
    class: "middle-name"
}
  , BG = {
    class: "right-box"
}
  , MG = V({
    __name: "index",
    setup(s) {
        const {t: i} = vt()
          , {homeState: o} = de()
          , r = {
            nickName: i("noData"),
            userPhoto: "",
            price: 0,
            time: "",
            typeName: ""
        };
        Mt( () => o.rankList, l => {
            p.value.splice(0, l.length, ...l.sort( (c, g) => g.price - c.price).slice(0, 3)),
            b.value.splice(0, l.length, ...l.sort( (c, g) => g.price - c.price).slice(3, 10))
        }
        );
        const p = v([r, r, r])
          , b = v([]);
        return (l, c) => {
            const g = Dt("lazy");
            return n(),
            a("div", $G, [t("div", TG, [CG, q(e(l.$t("earningsRankingToday")), 1)]), t("div", wG, [t("div", LG, [(n(!0),
            a(S, null, B(p.value, (d, m) => (n(),
            a("div", {
                class: "dailyProfitRank__content-topThree__item",
                key: m,
                style: ue({
                    order: m === 0 ? 2 : m === 2 ? 3 : 1,
                    top: m === 0 ? "-45px" : "-30px"
                })
            }, [t("div", {
                style: ue({
                    background: `url(${u(Ft)("images/DailyProfitRank", `border${m + 1}`)}) no-repeat center center / 100% 100%`
                })
            }, [d.userPhoto.length > 2 ? gt((n(),
            a("img", {
                key: 0,
                "data-img": u(Ft)("home", "avatar")
            }, null, 8, NG)), [[g, d.userPhoto]]) : gt((n(),
            a("img", {
                key: 1,
                "data-img": u(Ft)("home", "avatar")
            }, null, 8, zG)), [[g, u(Ft)("main/Avatar", d.userPhoto)]])], 4), t("div", null, [gt(t("img", null, null, 512), [[g, u(Ft)("images/DailyProfitRank", `crown${m + 1}`)]]), gt(t("img", null, null, 512), [[g, u(Ft)("images/DailyProfitRank", `place${m + 1}`)]])]), t("span", null, e(u(un)(d.nickName)), 1), t("span", null, e(u(Lt)(d.price)), 1)], 4))), 128))]), t("div", IG, [(n(!0),
            a(S, null, B(b.value, (d, m) => (n(),
            a("div", {
                class: "dailyProfitRank__content-list__item",
                key: m
            }, [t("span", xG, e(m + 4), 1), d.userPhoto.length > 2 ? gt((n(),
            a("img", {
                key: 0,
                "data-img": u(Ft)("home", "avatar")
            }, null, 8, SG)), [[g, d.userPhoto]]) : gt((n(),
            a("img", {
                key: 1,
                "data-img": u(Ft)("home", "avatar")
            }, null, 8, GG)), [[g, u(Ft)("main/Avatar", d.userPhoto)]]), t("span", RG, e(u(un)(d.nickName)), 1), y(' <span class="middle-name">{{ formatString(item.nickName, 10) }}</span> '), t("span", BG, e(u(Lt)(d.price)), 1)]))), 128))])])])
        }
    }
});
const AG = F(MG, [["__scopeId", "data-v-84514e8e"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/Home/DailyProfitRank/index.vue"]])
  , PG = {
    class: "swiper_box"
}
  , DG = ["onClick"]
  , OG = {
    key: 0,
    class: "swiper-button"
}
  , qG = V({
    __name: "index",
    props: {
        isShowButton: {
            type: Boolean,
            default: !1
        }
    },
    setup(s) {
        const {getBannerApi: i, getBanner: o} = de()
          , r = v(0)
          , p = [Eo]
          , b = c => {
            c.activeIndex >= o.value.length ? r.value = c.activeIndex - o.value.length : r.value = c.activeIndex
        }
          , l = c => {
            c && (window.location.href = c)
        }
        ;
        return Ct(async () => {
            await i()
        }
        ),
        (c, g) => {
            const d = Dt("lazy");
            return n(),
            a("div", PG, [N(u(Wo), {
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
                default: D( () => [(n(!0),
                a(S, null, B(u(o), (m, _) => (n(),
                J(u(Ho), {
                    key: _
                }, {
                    default: D( () => [gt(t("img", {
                        onClick: k => l(m.url)
                    }, null, 8, DG), [[d, m.bannerUrl]])]),
                    _: 2
                }, 1024))), 128))]),
                _: 1
            }), u(o).length > 1 && s.isShowButton ? (n(),
            a("div", OG, [(n(!0),
            a(S, null, B(u(o).length, m => (n(),
            a("span", {
                key: m,
                class: R({
                    active: r.value === m - 1
                })
            }, null, 2))), 128))])) : y("v-if", !0)])
        }
    }
});
const jG = F(qG, [["__scopeId", "data-v-3ad7aed7"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/Home/Swiper/index.vue"]])
  , HG = {
    key: 0,
    class: "platform"
}
  , WG = {
    class: "title"
}
  , EG = {
    class: "list"
}
  , FG = ["onClick"]
  , VG = ["src", "data-img"]
  , UG = {
    class: "title"
}
  , KG = {
    key: 0,
    class: "title"
}
  , XG = {
    class: "list"
}
  , QG = ["onClick"]
  , ZG = {
    class: "item"
}
  , YG = ["src", "data-img"]
  , JG = {
    key: 0,
    class: "win-odds"
}
  , tR = V({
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
        const o = ui( () => di( () => import("./noticeBarHot-c4e4d778.js"), ["assets/js/noticeBarHot-c4e4d778.js", "assets/js/common.modules-c6c5f727.js", "assets/js/chunk.lottie-fad989cc.js", "assets/css/common-8abe0886.css", "assets/js/page-activity-fc618f11.js", "assets/js/native/index-ece25e7a.js", "assets/js/en-c7ece975.js", "assets/css/page-activity-11e65f6d.css"]))
          , r = Pe()
          , p = b => {
            i("onItemClick", b)
        }
        ;
        return (b, l) => (n(),
        a("div", {
            class: R(["hot_container", {
                hot_all: b.isAll
            }])
        }, [b.platformList.length > 0 ? (n(),
        a("div", HG, [t("div", WG, [t("span", null, e(b.$t("platRecom")), 1)]), t("div", EG, [(n(!0),
        a(S, null, B(b.platformList, c => (n(),
        a("div", {
            class: "item",
            key: c.vendorId,
            onClick: g => p(c)
        }, [t("img", {
            src: c.imgUrl,
            alt: "",
            "data-img": u(Ft)("images", "avatar")
        }, null, 8, VG)], 8, FG))), 128))])])) : y("v-if", !0), t("div", UG, e(b.$t("hot")), 1), b.platformList.length > 0 ? (n(),
        a("div", {
            key: 1,
            class: R(["popular", {
                pupularAll: b.isAll
            }])
        }, [b.isAll ? y("v-if", !0) : (n(),
        a("div", KG, [N(u(o), {
            class: "hotGames"
        }), t("span", null, e(b.$t("hot")), 1)])), t("div", XG, [(n(!0),
        a(S, null, B(b.clicksTopList, c => (n(),
        a("div", {
            key: c.vendorId,
            onClick: g => p(c)
        }, [t("div", ZG, [t("img", {
            src: c.imgUrl,
            alt: "",
            "data-img": u(Ft)("images", "avatar")
        }, null, 8, YG)]), u(r).isShowHotGameWinOdds ? (n(),
        a("div", JG, [t("span", null, e(b.$t("winOdds")), 1), t("span", null, e(c.winOdds) + "%", 1), t("div", {
            class: "win-p",
            style: ue({
                width: `${Math.min(c.winOdds, 100)}%`
            })
        }, null, 4)])) : y("v-if", !0)], 8, QG))), 128))])], 2)) : y("v-if", !0)], 2))
    }
});
const eR = F(tR, [["__scopeId", "data-v-ba2be5e6"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/Home/BlueHome/GameList/HotGameItem.vue"]])
  , iR = ["onClick"]
  , nR = V({
    __name: "OnlineGamesItem",
    props: {
        gameData: {
            type: Object,
            required: !0
        },
        isAll: {
            type: Boolean,
            required: !0
        }
    },
    emits: ["onItemClick"],
    setup(s, {emit: i}) {
        const o = s
          , r = Q( () => o.isAll ? o.gameData.gameList : o.gameData.gameList.length > 8 ? o.gameData.gameList.slice(0, 8) : o.gameData.gameList)
          , p = b => {
            i("onItemClick", b)
        }
        ;
        return Ct( () => {}
        ),
        (b, l) => {
            const c = Dt("lazy");
            return n(),
            a("div", {
                class: R(["mselimdem_goagame_container", {
                    all_game: b.isAll
                }])
            }, [(n(!0),
            a(S, null, B(r.value, g => (n(),
            a("div", {
                class: "onlineGamesItem",
                key: g.gameID,
                onClick: d => p(g)
            }, [gt((n(),
            a("img", {
                class: R(b.gameData.gameType === "fish" ? "fish_img" : "min_game_img"),
                key: g.gameID
            }, null, 2)), [[c, g.img]])], 8, iR))), 128))], 2)
        }
    }
});
const aR = F(nR, [["__scopeId", "data-v-aeb5d144"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/Home/BlueHome/GameList/OnlineGamesItem.vue"]])
  , oR = ["onClick"]
  , sR = V({
    __name: "LotterySlotItem",
    props: {
        gameData: {
            type: Object,
            required: !0
        },
        isAll: {
            type: Boolean,
            required: !0
        }
    },
    setup(s) {
        const {t: i} = vt()
          , {isAlowGame: o, homeState: r, isSassLotteryGame: p, openThirdGame: b} = de()
          , l = ut()
          , c = _ => {
            if (_) {
                let k = _;
                switch (k) {
                case "Trx Win Go":
                    k = "Trx Win";
                    break;
                case "FXOSO":
                    k = i("FXOSO");
                default:
                    k = k
                }
                return k
            }
            return ""
        }
          , g = _ => {
            if (_) {
                let k = [];
                switch (_) {
                case "Win Go":
                case "Trx Win Go":
                    k = [i("lotteryHintStr1"), i("lotteryHintStr2")];
                    break;
                case "5D":
                case "K3":
                    k = [i("lotteryHintStr3"), i("lotteryHintStr4")];
                    break;
                case "XOSO":
                case "FXOSO":
                    k = [i("lotteryHintStr5"), i("lotteryHintStr6")];
                    break;
                case "Bingo18":
                    k = [i("lotteryHintStr5"), i("lotteryHintStr6")];
                    break;
                case "4D":
                    k = [i("lotteryHintStr7"), i("lotteryHintStr6")];
                    break;
                default:
                    k = []
                }
                return k
            }
            return ""
        }
          , d = [{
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
          , m = _ => {
            if (p(_))
                return b({
                    ..._,
                    vendorCode: "ARLottery"
                });
            l.push({
                name: "AllLotteryGames-" + d[d.findIndex(k => k.value === _.id)].path,
                query: {
                    id: _.id
                }
            })
        }
        ;
        return (_, k) => {
            const $ = Dt("lazy");
            return n(),
            a("div", {
                class: R(["lottery_container", {
                    all_lottery: _.isAll
                }])
            }, [(n(!0),
            a(S, null, B(_.gameData.gameList, L => (n(),
            a("div", {
                class: "lotterySlotItem",
                key: L.id,
                onClick: f => u(o)(L, m)
            }, [gt(t("img", null, null, 512), [[$, L.categoryImg]]), t("span", null, e(c(L.categoryCode)), 1), t("h4", null, [t("div", null, e(g(L.categoryCode)[0]), 1), t("div", null, e(g(L.categoryCode)[1]), 1)])], 8, oR))), 128))], 2)
        }
    }
});
const lR = F(sR, [["__scopeId", "data-v-6af856c8"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/Home/BlueHome/GameList/LotterySlotItem.vue"]])
  , cR = {
    class: "lotterySlotItem__container"
}
  , rR = {
    class: "title"
}
  , uR = {
    class: "tit"
}
  , dR = {
    class: "desc"
}
  , pR = {
    class: "game_img"
}
  , gR = V({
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
        const i = s
          , {t: o} = vt()
          , r = {
            sport: o("sport"),
            video: o("live"),
            chess: o("chess")
        }
          , p = Q( () => i.info.slotsName.indexOf("_") === -1 ? i.info.slotsName : i.info.slotsName.split("_")[0]);
        return (b, l) => {
            const c = Dt("lazy");
            return n(),
            a("div", cR, [t("div", rR, [b.info.slotsTypeID ? (n(),
            J(el, {
                key: 0,
                name: p.value
            }, null, 8, ["name"])) : y("v-if", !0), t("div", uR, e(r[b.gameType]), 1), t("div", dR, e(u(Xs)(u(Qs).gameAllName, b.info.slotsTypeID)), 1)]), gt(t("img", pR, null, 512), [[c, b.info.vendorImg || b.info.categoryImg]])])
        }
    }
});
const mR = F(gR, [["__scopeId", "data-v-86753dd7"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/Home/BlueHome/GameList/OtherGameItem.vue"]])
  , bR = ["onClick"]
  , _R = {
    class: "gameImg"
}
  , vR = V({
    __name: "ElectronicItem",
    props: {
        gameData: {
            type: Object,
            default: () => ({})
        },
        isAll: {
            type: Boolean,
            default: !1
        }
    },
    emits: ["onItemClick"],
    setup(s, {emit: i}) {
        const o = s
          , r = Q( () => o.isAll ? o.gameData.gameList : o.gameData.gameList.slice(0, 6))
          , p = b => {
            i("onItemClick", b, o.gameData.gameType)
        }
        ;
        return Ct( () => {}
        ),
        (b, l) => {
            const c = Dt("lazy");
            return n(),
            a("div", {
                class: R(["onlineGamesItem__container", {
                    allGame: s.isAll
                }])
            }, [(n(!0),
            a(S, null, B(r.value, g => (n(),
            a("div", {
                key: g.slotsTypeID,
                class: "item",
                onClick: d => p(g)
            }, [gt(t("img", _R, null, 512), [[c, g.vendorImg]]), y(' <van-image :src="getIcons(`home/dianzi/onlineSlot`, item.slotsName)" class="slot_img">\n				<template v-slot:error>加载失败</template>\n			</van-image> ')], 8, bR))), 128))], 2)
        }
    }
});
const kR = F(vR, [["__scopeId", "data-v-ab9c5328"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/Home/BlueHome/GameList/ElectronicItem.vue"]])
  , hR = {
    alt: ""
}
  , fR = V({
    __name: "ElectronicWinRate",
    setup(s) {
        const i = Pe()
          , o = Q( () => i.winRate.electronicWinRateImgUrl || "")
          , r = Q( () => !!(i.winRate.isShowElectronicWinRateExternalLink && o.value))
          , p = () => {
            i.winRate.electronicWinRateExternalLink && window.open(i.winRate.electronicWinRateExternalLink)
        }
        ;
        return (b, l) => {
            const c = Dt("lazy");
            return r.value ? (n(),
            a("div", {
                key: 0,
                class: "WinRate",
                onClick: p
            }, [gt(t("img", hR, null, 512), [[c, o.value]])])) : y("v-if", !0)
        }
    }
});
const yR = F(fR, [["__scopeId", "data-v-3ac30923"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/Home/BlueHome/GameList/ElectronicWinRate.vue"]])
  , $R = ["src"]
  , TR = V({
    __name: "GameListGrid",
    props: {
        currentGame: {
            type: Object,
            default: () => {}
        },
        isAll: {
            type: Boolean,
            default: !1
        }
    },
    setup(s) {
        const i = s
          , o = ut()
          , {onItemClick: r, homeState: p} = de()
          , b = Q( () => p.allGameList)
          , l = Q( () => i.currentGame.gameType === "popular" ? 1 : ["sport", "chess", "video"].includes(i.currentGame.gameType) ? 2 : i.currentGame.gameType === "lottery" ? 3 : i.currentGame.gameType === "slot" ? 4 : i.currentGame.gameType === "flash" || i.currentGame.gameType === "fish" ? 5 : -1)
          , c = () => {
            sessionStorage.setItem("slotGamesList", JSON.stringify(i.currentGame.gameList)),
            sessionStorage.setItem("gameType", JSON.stringify(i.currentGame)),
            sessionStorage.setItem("clickedItem", JSON.stringify(i.currentGame.gameList[0])),
            o.push({
                name: "AllGames",
                query: {
                    type: i.currentGame.gameType
                }
            })
        }
          , g = Q( () => i.currentGame.gameList.length < 1 ? [] : i.currentGame.gameList[1].length > 9 && !i.isAll ? i.currentGame.gameList[1].slice(0, 9) : i.currentGame.gameList[1])
          , d = async (m, _) => {
            ["chess", "slot"].includes(_) ? (sessionStorage.setItem("slotGamesList", JSON.stringify(b.value[i.currentGame.gameType])),
            sessionStorage.setItem("gameType", JSON.stringify(i.currentGame.gameType)),
            sessionStorage.setItem("clickedItem", JSON.stringify(m)),
            o.push({
                name: "AllOnlineGames"
            })) : r(m)
        }
        ;
        return Ct( () => {}
        ),
        (m, _) => (n(),
        a("div", {
            class: R(["gameListGrid__container", {
                all_container: s.isAll
            }])
        }, [y(" 热门 "), l.value === 1 ? (n(),
        J(eR, {
            key: 0,
            platformList: s.currentGame.gameList[0],
            clicksTopList: g.value,
            onOnItemClick: u(r),
            isAll: s.isAll
        }, null, 8, ["platformList", "clicksTopList", "onOnItemClick", "isAll"])) : y("v-if", !0), y(" 体育、棋牌、真人 "), l.value === 2 ? (n(),
        a("div", {
            key: 1,
            class: R(["otherGame", {
                all_other: s.isAll
            }])
        }, [(n(!0),
        a(S, null, B(s.currentGame.gameList, (k, $) => (n(),
        J(mR, {
            key: $,
            info: k,
            gameType: s.currentGame.gameType,
            isAll: s.isAll,
            onClick: L => d(k, s.currentGame.gameType)
        }, null, 8, ["info", "gameType", "isAll", "onClick"]))), 128))], 2)) : y("v-if", !0), y(" 电子 "), l.value === 4 ? (n(),
        J(yR, {
            key: 2
        })) : y("v-if", !0), l.value === 4 ? (n(),
        J(kR, {
            key: 3,
            gameData: s.currentGame,
            isAll: s.isAll,
            onOnItemClick: d
        }, null, 8, ["gameData", "isAll"])) : y("v-if", !0), y(" 彩票 "), l.value === 3 ? (n(),
        J(lR, {
            key: 4,
            gameData: s.currentGame,
            isAll: s.isAll
        }, null, 8, ["gameData", "isAll"])) : y("v-if", !0), y(" 小游戏、捕鱼 "), l.value === 5 ? (n(),
        J(aR, {
            key: 5,
            gameData: s.currentGame,
            isAll: s.isAll,
            onOnItemClick: u(r)
        }, null, 8, ["gameData", "isAll", "onOnItemClick"])) : y("v-if", !0), s.isAll ? y("v-if", !0) : (n(),
        a("button", {
            key: 6,
            onClick: c,
            class: "look_all"
        }, [t("img", {
            src: u(Jt)("home", "all"),
            alt: ""
        }, null, 8, $R), q(" " + e(m.$t("viewAll")), 1)]))], 2))
    }
});
const CR = F(TR, [["__scopeId", "data-v-b6fe59a0"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/Home/BlueHome/GameList/GameListGrid.vue"]])
  , wR = {
    class: "gamesList__container"
}
  , LR = {
    key: 0,
    class: "gamesList__container-title"
}
  , NR = V({
    __name: "GameList",
    props: {
        gameData: {
            type: Object,
            required: !0
        }
    },
    setup(s) {
        return (i, o) => (n(),
        a("div", wR, [i.gameData.gameList.length > 0 && i.gameData.isShow && i.gameData.gameType !== "popular" ? (n(),
        a("div", LR, e(i.gameData.title), 1)) : y("v-if", !0), i.gameData.isShow ? (n(),
        J(CR, {
            key: 1,
            currentGame: i.gameData,
            isAll: !0
        }, null, 8, ["currentGame"])) : y("v-if", !0)]))
    }
});
const zR = F(NR, [["__scopeId", "data-v-30d5d45b"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/Home/BlueHome/AllGames/GameList.vue"]])
  , IR = V({
    __name: "Turntable",
    setup(s) {
        const i = ut()
          , o = v()
          , r = Pe()
          , p = Q( () => {
            const {getTelegramExternalLink: g, getBigTurntableLink: d} = r;
            return !g && !d ? null : g ? d ? "lottery-bottom" : "lottery-bottom2" : {
                "lottery-bottom2": d
            }
        }
        )
          , b = Q( () => ({
            "lottery-bottom2": r.getTelegramExternalLink
        }));
        function l() {
            r.getBigTurntableLink && window.open(r.getBigTurntableLink)
        }
        const c = () => {
            r.getTelegramExternalLink && window.open(r.getTelegramExternalLink)
        }
        ;
        return (g, d) => (n(),
        a(S, null, [y(" 抽奖转盘组件 "), u(r).getOpenTurntable ? (n(),
        a("div", {
            key: 0,
            class: R(["turntable-lottery trntableIcon2", p.value]),
            onClick: d[0] || (d[0] = m => u(i).push({
                name: "Turntable"
            }))
        }, null, 2)) : y("v-if", !0), y(" 大转盘组件 "), u(r).getBigTurntableLink ? (n(),
        a("div", {
            key: 1,
            ref_key: "turntableId",
            ref: o,
            class: R(["turntable turntableIcon1", b.value]),
            onClick: l
        }, null, 2)) : y("v-if", !0), y(" Telegram组件 "), u(r).getTelegramExternalLink ? (n(),
        a("div", {
            key: 2,
            class: "turntable-telegram",
            onClick: c
        })) : y("v-if", !0)], 64))
    }
});
const xR = F(IR, [["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/common/Turntable.vue"]])
  , SR = s => (It("data-v-b3bd7e49"),
s = s(),
xt(),
s)
  , GR = SR( () => t("svg", {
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
  , RR = ["src"]
  , BR = {
    class: "text"
}
  , MR = V({
    __name: "DownloadPWA",
    setup(s) {
        const i = Fo("show-pwa-download", !0)
          , {t: o} = vt()
          , r = Pe()
          , {onDown: p} = de()
          , {isShowDwa: b} = Zs();
        return (l, c) => {
            const g = W("van-icon");
            return u(b) ? (n(),
            a("div", {
                key: 0,
                class: "btn pwa-btn",
                onClick: c[1] || (c[1] = (...d) => u(p) && u(p)(...d))
            }, [GR, N(g, {
                class: "close",
                name: "close",
                onClick: c[0] || (c[0] = Yt(d => i.value = !1, ["stop"]))
            }), t("img", {
                class: "icon",
                src: u(r).getWebIco
            }, null, 8, RR), t("div", BR, e(u(o)("addToDesktop")), 1)])) : y("v-if", !0)
        }
    }
});
const AR = F(MR, [["__scopeId", "data-v-b3bd7e49"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/common/DownloadPWA.vue"]])
  , PR = {
    class: "game_menu"
}
  , DR = {
    class: "menu_box1"
}
  , OR = ["src"]
  , qR = ["src"]
  , jR = ["src"]
  , HR = {
    class: "menu_box2"
}
  , WR = ["src"]
  , ER = ["src"]
  , FR = ["src"]
  , VR = {
    class: "menu_box3"
}
  , UR = ["src"]
  , KR = ["src"]
  , XR = V({
    __name: "index",
    props: {
        allGameList: {
            type: Array,
            required: !0
        }
    },
    emits: ["clickMenu"],
    setup(s, {expose: i, emit: o}) {
        const r = s
          , p = Q( () => {
            let l = {};
            return (r.allGameList || []).forEach(g => {
                l[g.gameType] = g
            }
            ),
            l
        }
        )
          , b = l => {
            o("clickMenu", {
                type: l,
                gameMenu: p.value[l]
            })
        }
        ;
        return i({
            handleClickMenu: b
        }),
        (l, c) => {
            var g, d, m, _, k, $, L, f;
            return n(),
            a("div", PR, [t("div", DR, [t("div", {
                onClick: c[0] || (c[0] = T => b("popular"))
            }, [t("img", {
                src: (g = p.value.popular) == null ? void 0 : g.img,
                alt: ""
            }, null, 8, OR), t("span", null, e(l.$t("hot")), 1)]), t("div", {
                onClick: c[1] || (c[1] = T => b("lottery"))
            }, [t("img", {
                src: (d = p.value.lottery) == null ? void 0 : d.img,
                alt: ""
            }, null, 8, qR), t("span", null, e(l.$t("lottery")), 1)]), t("div", {
                onClick: c[2] || (c[2] = T => b("slot"))
            }, [t("img", {
                src: (m = p.value.slot) == null ? void 0 : m.img,
                alt: ""
            }, null, 8, jR), t("span", null, e(l.$t("electronic")), 1)])]), t("div", HR, [t("div", {
                onClick: c[3] || (c[3] = T => b("sport"))
            }, [t("img", {
                src: (_ = p.value.sport) == null ? void 0 : _.img,
                alt: ""
            }, null, 8, WR), t("span", null, e(l.$t("sport")), 1)]), t("div", {
                onClick: c[4] || (c[4] = T => b("video")),
                class: "live_menu"
            }, [t("img", {
                src: (k = p.value.video) == null ? void 0 : k.img,
                alt: ""
            }, null, 8, ER), t("span", null, e(l.$t("live")), 1)]), t("div", {
                onClick: c[5] || (c[5] = T => b("chess"))
            }, [t("img", {
                src: ($ = p.value.chess) == null ? void 0 : $.img,
                alt: ""
            }, null, 8, FR), t("span", null, e(l.$t("chess")), 1)])]), t("div", VR, [t("div", {
                onClick: c[6] || (c[6] = T => b("fish"))
            }, [t("img", {
                src: (L = p.value.fish) == null ? void 0 : L.img,
                alt: ""
            }, null, 8, UR), t("span", null, e(l.$t("fishing")), 1)]), t("div", {
                onClick: c[7] || (c[7] = T => b("flash"))
            }, [t("img", {
                src: (f = p.value.flash) == null ? void 0 : f.img,
                alt: ""
            }, null, 8, KR), t("span", null, e(l.$t("miniGame")), 1)])])])
        }
    }
});
const QR = F(XR, [["__scopeId", "data-v-36804f75"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/Home/BlueHome/GameMenu/index.vue"]])
  , ZR = {
    class: "content bluehome"
}
  , YR = ["src"]
  , JR = {
    class: "content__right"
}
  , tB = {
    class: "promptHeader"
}
  , eB = ["innerHTML"]
  , iB = {
    class: "Laundry-Con"
}
  , nB = {
    class: "Laundry-Con_tip"
}
  , aB = {
    class: "Landty-Con-tips"
}
  , oB = V({
    __name: "blueHome",
    setup(s) {
        const {t: i} = vt()
          , o = ut()
          , {setLoading: r} = Gi()
          , {closeLaundry: p, closePrompt: b, store: l, promptContent: c} = Ys();
        r(!0);
        const g = v("")
          , d = v()
          , m = Ht([])
          , _ = v();
        function k() {
            o.push({
                name: "Messages"
            })
        }
        const {onDown: $, isAppDownload: L, isAppDownloadIcon: f, showChanglong: T, projectIcon: C, isRead: h, getMessagesData: I, showPWA: w, getGameType: x, homeState: z, getAllGame: G} = de()
          , M = () => {
            p(),
            o.push({
                name: "SuperJackpot"
            })
        }
          , A = at => {
            let ct = document.getElementById("banner")
              , it = document.getElementById("noticeBar")
              , ot = ct == null ? void 0 : ct.offsetHeight
              , Y = it == null ? void 0 : it.offsetHeight;
            P(ot + Y + 20),
            sessionStorage.setItem("clickMenu", at.type),
            _.value = m.find(Ot => Ot.gameType === at.type);
            const dt = document.querySelector("#gameList")
              , Rt = (dt == null ? void 0 : dt.offsetTop) || 0;
            sessionStorage.setItem("clickMenu", at.type),
            l.currentGame = at.gameMenu,
            window.scrollTo({
                top: Rt - 100,
                behavior: "smooth"
            })
        }
        ;
        function P(at) {
            window.scrollTo({
                top: at,
                behavior: "smooth"
            })
        }
        const H = async () => {
            await X(),
            await G();
            const at = ka(z.allGameList);
            m.forEach(it => {
                it.gameType !== "bigaward" && (it.gameType === "popular" ? it.gameList = [at[it.gameType].platformList, at[it.gameType].clicksTopList] : it.gameList = at[it.gameType],
                it.gameList.length < 1 && (it.isShow = !1))
            }
            );
            let ct = sessionStorage.getItem("clickMenu") || "";
            ct ? (g.value = ct,
            _.value = m.find(it => it.gameType === ct)) : (g.value = m[0].gameType,
            _.value = m[0]),
            sessionStorage.setItem("allGameList", JSON.stringify(m))
        }
          , X = async () => {
            await x(),
            z.gameTypeList.forEach(at => {
                at.categoryCode !== "BigAward" && m.push({
                    isAll: !1,
                    img: at.categoryImg,
                    isShow: at.state === 1,
                    gameList: [],
                    gameType: at.categoryCode.toLocaleLowerCase(),
                    title: i("code" + at.typeNameCode)
                })
            }
            )
        }
        ;
        return H(),
        I(),
        Ct( () => {
            r(!1)
        }
        ),
        (at, ct) => {
            const it = W("svg-icon")
              , ot = W("NavBar")
              , Y = W("van-dialog");
            return n(),
            a("div", ZR, [N(ot, {
                class: "white"
            }, {
                left: D( () => [t("img", {
                    src: u(C),
                    alt: ""
                }, null, 8, YR)]),
                right: D( () => [t("div", JR, [t("div", {
                    class: "message",
                    onClick: k
                }, [N(it, {
                    name: "notification"
                }), gt(N(fG, {
                    class: "point"
                }, null, 512), [[Zt, !u(h)]])]), u(L) ? (n(),
                J(it, {
                    key: 0,
                    onClick: Yt(u($), ["stop"]),
                    name: "down",
                    class: "down"
                }, null, 8, ["onClick"])) : y("v-if", !0)])]),
                _: 1
            }), y(" 头部轮播图 "), N(jG), y(" 滚动通知栏 "), N(Ti, {
                key: "home",
                color: "blue"
            }), N(QR, {
                onClickMenu: A,
                ref_key: "gameMenuRef",
                ref: d,
                allGameList: m
            }, null, 8, ["allGameList"]), _.value ? (n(),
            J(zR, {
                key: 0,
                gameData: _.value,
                id: "gameList"
            }, null, 8, ["gameData"])) : y("v-if", !0), y(" 中奖信息 "), N(Ue), y(" 今日盈利排行榜 "), N(AG), y(" 长龙"), u(T) ? (n(),
            J(Oi, {
                key: 1
            })) : y("v-if", !0), y("下载PWA应用"), u(w) && u(f) ? (n(),
            J(AR, {
                key: 2
            })) : y("v-if", !0), N(xR), N(Y, {
                show: u(l).prompt,
                "onUpdate:show": ct[1] || (ct[1] = dt => u(l).prompt = dt),
                showConfirmButton: !1
            }, {
                default: D( () => [t("div", tB, e(u(c).title), 1), t("div", {
                    class: "promptContent",
                    innerHTML: u(c).siteMessage
                }, null, 8, eB), t("div", {
                    class: "promptBtn",
                    onClick: ct[0] || (ct[0] = (...dt) => u(b) && u(b)(...dt))
                }, e(u(i)("confirm")), 1)]),
                _: 1
            }, 8, ["show"]), N(_G, {
                show: u(l).laundry,
                "onUpdate:show": ct[2] || (ct[2] = dt => u(l).laundry = dt),
                onConfirm: M,
                "show-cancel-btn": !1,
                confirmText: "OK",
                title: u(i)("congratulations")
            }, {
                content: D( () => [t("div", iB, [t("div", nB, e(u(i)("getSuper")), 1), t("div", aB, e(u(i)("getRewards")), 1)])]),
                _: 1
            }, 8, ["show", "title"])])
        }
    }
});
const sB = F(oB, [["__scopeId", "data-v-715dd0f6"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/views/home/other/blueHome.vue"]])
  , XB = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: sB
}, Symbol.toStringTag, {
    value: "Module"
}));
export {xB as A, SB as B, qd as C, _G as D, GB as E, hd as F, RB as G, BB as H, MB as I, AB as J, fd as K, PB as L, DB as M, pi as N, OB as O, qB as P, jB as Q, HB as R, el as S, WB as T, EB as U, FB as V, VB as W, UB as X, KB as Y, XB as Z, nl as a, Ti as b, uB as c, dB as d, pB as e, gB as f, mB as g, bB as h, rB as i, _B as j, vB as k, kB as l, hB as m, fB as n, yB as o, $B as p, TB as q, CB as r, wB as s, LB as t, Je as u, il as v, kd as w, NB as x, zB as y, IB as z};
//# sourceMappingURL=page-home-2ad14f59.js.map
