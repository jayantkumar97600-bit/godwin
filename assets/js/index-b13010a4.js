import {_ as R, G as ce, K as re, g as M, b3 as ee, dy as ue, dz as we, S as te, o as Q, u as ke, a as Se, dA as $e, dB as Ce, dC as Le, dD as Ie, b6 as Ae, bm as Te, b7 as De, b8 as Pe, T as de, i as oe, h as Be, j as ve, dE as ne, dF as Ne, r as _e} from "./page-activity-fc618f11.js";
import {R as F, Y as me, Z as se, T as N, o as h, m as D, U as Z, V as Ee, n as e, X as w, aa as S, W as c, ae as pe, J as u, C as j, P as fe, au as ge, r as g, ab as he, af as B, ak as Ve, al as Re, v as Oe, a8 as Fe, M as U, I as Y, aj as P, ac as T, ad as z, N as xe, aJ as Ue, aI as ie, b9 as Ge, a6 as je, ah as K, a9 as He, D as Me, ap as H, p as ze, ba as Ke, bb as Ye, bc as We, bd as Xe, be as qe, bf as Je, bg as Ze, bh as Qe, bi as et, bj as tt, bk as st, bl as at, bm as ot, bn as nt, bo as it, bp as lt, bq as ct, br as rt, bs as ut, bt as dt, bu as vt, bv as _t, bw as mt, bx as pt, by as ft, bz as gt, bA as ht, bB as bt, bC as yt, bD as wt, bE as kt, bF as St, bG as $t, bH as Ct, bI as Lt, bJ as It, bK as At, bL as Tt, bM as Dt, bN as Pt, bO as Bt, bP as Nt} from "./common.modules-c6c5f727.js";
import {S as Et} from "./page-home-2ad14f59.js";
import "./native/index-ece25e7a.js";
import "./en-c7ece975.js";
import "./chunk.lottie-fad989cc.js";
window.getBuildInfo = function() {
    return {
        buildTime: "2/27/2025, 7:46:43 PM",
        branch: " commitId:833835e132241b764ac1a21b6d8d710c9861a259"
    }
}
;
(function() {
    const s = document.createElement("link").relList;
    if (s && s.supports && s.supports("modulepreload"))
        return;
    for (const o of document.querySelectorAll('link[rel="modulepreload"]'))
        n(o);
    new MutationObserver(o => {
        for (const i of o)
            if (i.type === "childList")
                for (const p of i.addedNodes)
                    p.tagName === "LINK" && p.rel === "modulepreload" && n(p)
    }
    ).observe(document, {
        childList: !0,
        subtree: !0
    });
    function a(o) {
        const i = {};
        return o.integrity && (i.integrity = o.integrity),
        o.referrerPolicy && (i.referrerPolicy = o.referrerPolicy),
        o.crossOrigin === "use-credentials" ? i.credentials = "include" : o.crossOrigin === "anonymous" ? i.credentials = "omit" : i.credentials = "same-origin",
        i
    }
    function n(o) {
        if (o.ep)
            return;
        o.ep = !0;
        const i = a(o);
        fetch(o.href, i)
    }
}
)();
const Vt = {
    class: "tabbar__container"
}
  , Rt = ["onClick"]
  , Ot = {
    key: 0,
    class: "promotionBg"
}
  , Ft = F({
    __name: "index",
    setup(t) {
        const s = me()
          , a = se();
        async function n(i) {
            await s.push({
                name: i
            })
        }
        const o = [{
            name: "home"
        }, {
            name: "activity"
        }, {
            name: "promotion"
        }, {
            name: "wallet"
        }, {
            name: "main"
        }];
        return (i, p) => {
            const d = N("svg-icon");
            return h(),
            D("div", Vt, [(h(),
            D(Z, null, Ee(o, (m, l) => e("div", {
                class: pe(["tabbar__container-item", {
                    active: m.name === u(a).name
                }]),
                key: m + "" + l,
                onClick: b => n(m.name)
            }, [w(d, {
                name: m.name
            }, null, 8, ["name"]), m.name === "promotion" ? (h(),
            D("div", Ot)) : S("v-if", !0), e("span", null, c(i.$t(m.name)), 1)], 10, Rt)), 64))])
        }
    }
});
const xt = R(Ft, [["__scopeId", "data-v-6ab3f23e"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/TabBar/index.vue"]]);
function Ut() {
    const t = ce()
      , s = () => {
        document.visibilityState === "visible" ? t.setvisibility() : t.setvisibility(0)
    }
    ;
    j( () => {
        document.addEventListener("visibilitychange", s)
    }
    ),
    fe( () => {
        document.removeEventListener("visibilitychange", s)
    }
    )
}
const Gt = F({
    __name: "Customer",
    setup(t) {
        ge(f => ({
            "f6a705e1-currentFontFamily": E.value
        }));
        const s = g(!1)
          , a = g({
            x: 0,
            y: 0
        })
          , n = g(0)
          , o = g(0)
          , i = g(0)
          , p = g(0)
          , d = g(0)
          , m = g(0)
          , l = g();
        let b, L, C, v;
        const {getSelfCustomerServiceLink: r} = re({
            ServerType: 2
        });
        function I() {
            G(b, L, C, v) || r()
        }
        j( () => {
            l.value = document.getElementById("customerId")
        }
        );
        function y(f) {
            s.value = !0;
            var k;
            f.touches ? k = f.touches[0] : k = f,
            a.value.x = k.clientX,
            a.value.y = k.clientY,
            n.value = l.value.offsetLeft,
            o.value = l.value.offsetTop,
            b = f.clientX,
            L = f.clientY
        }
        function _(f) {
            if (s.value) {
                var k, V = document.getElementById("customerId"), x = V.clientWidth, W = V.clientHeight, X = document.documentElement.clientHeight, $ = document.documentElement.clientWidth;
                f.touches ? k = f.touches[0] : k = f,
                i.value = k.clientX - a.value.x,
                p.value = k.clientY - a.value.y,
                d.value = n.value + i.value,
                m.value = o.value + p.value,
                d.value <= 0 && (d.value = 0),
                m.value <= 0 && (m.value = 0),
                d.value >= $ - x && (d.value = $ - x),
                m.value >= X - W && (m.value = X - W),
                l.value.style.left = d.value + "px",
                l.value.style.top = m.value + "px",
                document.addEventListener("touchmove", function() {
                    f.preventDefault()
                }, !1)
            }
            f.stopPropagation(),
            f.preventDefault()
        }
        function A(f) {
            s.value = !1,
            C = f.clientX,
            v = f.clientY
        }
        function G(f, k, V, x) {
            return !(Math.sqrt((f - V) * (f - V) + (k - x) * (k - x)) <= 1)
        }
        const E = g("bahnschrift");
        return (f, k) => {
            const V = he("lazy");
            return h(),
            D("div", {
                class: "customer",
                onClick: I,
                onMousedown: y,
                onTouchstart: y,
                onMousemove: _,
                onTouchmove: _,
                onMouseup: A,
                id: "customerId"
            }, [B(e("img", null, null, 512), [[V, u(M)("home", "icon_sevice")]])], 32)
        }
    }
});
const jt = R(Gt, [["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/common/Customer.vue"]])
  , Ht = "/assets/png/logo-65155a59.png";
const Mt = {}
  , be = t => (Ve("data-v-5eb72be7"),
t = t(),
Re(),
t)
  , zt = {
    class: "start-page"
}
  , Kt = be( () => e("div", {
    class: "dice"
}, null, -1))
  , Yt = be( () => e("img", {
    class: "logo",
    src: Ht
}, null, -1));
function Wt(t, s) {
    return h(),
    D("div", zt, [e("div", null, [Kt, e("p", null, c(t.$t("fairAndSafe")), 1), Yt])])
}
const Xt = R(Mt, [["render", Wt], ["__scopeId", "data-v-5eb72be7"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/entrance/goa/StartPage.vue"]])
  , qt = {
    class: "header"
}
  , Jt = {
    class: "title"
}
  , Zt = {
    class: "tip"
}
  , Qt = {
    class: "container"
}
  , es = {
    class: "footer"
}
  , ts = F({
    __name: "dialog",
    setup(t) {
        const s = me()
          , a = se()
          , n = g(!1)
          , {closeFirstSave: o} = ee()
          , {ActiveSotre: i, getFirstRechargeList: p} = ue()
          , d = Oe(new Date).format("YYYY-MM-DD")
          , m = Fe("firstSave", null)
          , l = U( () => m.value == d)
          , b = () => {
            l.value ? (m.value = "",
            localStorage.removeItem("firstSave")) : m.value = d
        }
          , L = () => {
            n.value = !1,
            o()
        }
          , C = ["activity", "home", "main", "wallet", "promotion"];
        Y( () => a.name, y => {
            C.includes(a.name) && v()
        }
        );
        const v = () => {
            m.value != d && p().then(y => {
                if (!y.length) {
                    n.value = !1,
                    o();
                    return
                }
                const _ = y.find(A => A.isFinshed);
                _ && (i.value.isShowFirstSaveDialog = !1),
                _ || (n.value = !0)
            }
            )
        }
          , r = () => {
            n.value = !1,
            o(!0),
            s.push({
                name: "FirstRecharge"
            })
        }
          , I = () => {
            n.value = !1,
            o(!0),
            s.push({
                name: "Recharge"
            })
        }
        ;
        return j( () => {
            C.includes(a.name) && v()
        }
        ),
        (y, _) => {
            const A = N("van-checkbox")
              , G = N("van-dialog");
            return h(),
            P(G, {
                show: n.value,
                "onUpdate:show": _[1] || (_[1] = E => n.value = E),
                className: "firstSaveDialog"
            }, {
                title: T( () => [e("div", qt, [e("div", Jt, c(y.$t("firstDialogH")), 1), e("div", Zt, c(y.$t("firstDialogTip")), 1)])]),
                footer: T( () => [e("div", es, [S(` <div class="active" :class="{ a: isActive}" @click="changeActive"><svg-icon name="active" />{{ $t('noTipToday') }}</div> `), e("div", {
                    class: pe(["active", {
                        a: l.value
                    }]),
                    onClick: b
                }, [w(A, {
                    modelValue: l.value,
                    "onUpdate:modelValue": _[0] || (_[0] = E => l.value = E)
                }, null, 8, ["modelValue"]), z(c(y.$t("noTipToday")), 1)], 2), e("div", {
                    class: "btn",
                    onClick: r
                }, c(y.$t("activity")), 1)])]),
                default: T( () => [e("div", Qt, [w(we, {
                    list: u(i).FirstRechargeList,
                    onGorecharge: I
                }, null, 8, ["list"])]), e("div", {
                    class: "close",
                    onClick: L
                })]),
                _: 1
            }, 8, ["show"])
        }
    }
});
const ss = R(ts, [["__scopeId", "data-v-9cd12fb2"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/Activity/FirstRecharge/dialog.vue"]])
  , as = {
    class: "dialog-window"
}
  , os = {
    class: "dialog-wrapper"
}
  , ns = {
    class: "dialog-title"
}
  , is = {
    class: "dialog-content"
}
  , ls = {
    class: "dialog-window"
}
  , cs = {
    class: "dialog-wrapper"
}
  , rs = {
    class: "dialog-title"
}
  , us = {
    class: "dialog-tips"
}
  , ds = {
    class: "dialog-content"
}
  , vs = {
    class: "dialog-tips",
    style: {
        "margin-bottom": "0"
    }
}
  , _s = {
    class: "dialog-window"
}
  , ms = {
    class: "dialog-wrapper"
}
  , ps = {
    class: "dialog-tips",
    style: {
        "margin-top": "10px"
    }
}
  , fs = {
    class: "dialog-title",
    style: {
        "margin-top": "0"
    }
}
  , gs = {
    class: "dialog-tips"
}
  , hs = {
    class: "dialog-content"
}
  , bs = {
    class: "dialog-18"
}
  , ys = {
    class: "tip_txt"
}
  , ws = {
    class: "dialog-footer"
}
  , ks = {
    class: "dialog-18"
}
  , Ss = {
    class: "dialog-footer"
}
  , $s = F({
    __name: "AllPageDialog",
    setup(t) {
        const {ActiveSotre: s} = ue()
          , {store: a, closeInvite: n, showFirstSave: o, onReturnAwards: i} = ee()
          , p = g(!1)
          , d = g(!1)
          , m = localStorage.getItem("is18") || void 0
          , l = te()
          , b = ["poppg", "POP888", "POP555", "pop", "POP678"]
          , L = U( () => b.includes(l.projectName))
          , C = v => {
            v ? (localStorage.setItem("is18", "1"),
            p.value = !1) : d.value = !0
        }
        ;
        return Y( () => L.value, v => {
            v && (p.value = !(m && m === "1"))
        }
        , {
            immediate: !0
        }),
        (v, r) => {
            const I = N("van-dialog")
              , y = he("lazy");
            return h(),
            D(Z, null, [u(o) ? (h(),
            P(ss, {
                key: 0
            })) : S("v-if", !0), w(I, {
                show: u(s).showReceiveDialog,
                "onUpdate:show": r[1] || (r[1] = _ => u(s).showReceiveDialog = _),
                "show-confirm-button": !1,
                className: "noOverHidden"
            }, {
                default: T( () => [e("div", as, [e("div", os, [B(e("img", null, null, 512), [[y, u(M)("public", "succeed")]]), e("div", ns, c(v.$t("awardsReceived")), 1), e("div", is, [B(e("img", null, null, 512), [[y, u(M)("activity/DailyTask", "amountIcon")]]), e("span", null, c(u(Q)(u(s).receiveAmount)), 1)]), e("div", {
                    class: "dialog-btn",
                    onClick: r[0] || (r[0] = _ => u(s).showReceiveDialog = !1)
                }, c(v.$t("confirm")), 1)])])]),
                _: 1
            }, 8, ["show"]), w(I, {
                show: u(a).invite,
                "onUpdate:show": r[3] || (r[3] = _ => u(a).invite = _),
                "show-confirm-button": !1,
                className: "noOverHidden"
            }, {
                default: T( () => [e("div", ls, [e("div", cs, [B(e("img", null, null, 512), [[y, u(M)("public", "succeed")]]), e("div", rs, c(v.$t("inviteTips")), 1), e("p", us, c(v.$t("inviteAmount")), 1), e("div", ds, [e("span", vs, c(v.$t("commissionAmount")), 1), e("span", null, c(u(Q)(u(a).rebateAmount)), 1)]), e("div", {
                    class: "dialog-btn",
                    onClick: r[2] || (r[2] = _ => u(n)())
                }, c(v.$t("receive")), 1)])])]),
                _: 1
            }, 8, ["show"]), w(I, {
                show: u(a).oldUser,
                "onUpdate:show": r[5] || (r[5] = _ => u(a).oldUser = _),
                "show-confirm-button": !1,
                "close-on-click-overlay": !0,
                className: "noOverHidden"
            }, {
                default: T( () => [e("div", _s, [e("div", ms, [B(e("img", null, null, 512), [[y, u(M)("public", "succeed")]]), e("p", ps, c(v.$t("oldPromptTip")), 1), e("div", fs, c(v.$t("oldPrompt")), 1), e("p", gs, c(v.$t("oldPromptGift")), 1), e("div", hs, [e("span", null, c(u(Q)(u(a).returnAwards)), 1)]), e("div", {
                    class: "dialog-btn",
                    onClick: r[4] || (r[4] = _ => u(i)())
                }, c(v.$t("receive")), 1)])])]),
                _: 1
            }, 8, ["show"]), w(I, {
                show: p.value,
                "onUpdate:show": r[8] || (r[8] = _ => p.value = _),
                className: "custom18dialog noOverHidden",
                "show-confirm-button": !1,
                "close-on-click-overlay": !1
            }, {
                default: T( () => [e("div", bs, [e("div", null, [e("span", null, c(v.$t("loginTips", [u(l).projectName])), 1), e("div", ys, c(v.$t("brazildialog1")), 1)]), e("div", ws, [e("div", {
                    class: "btn-cnf dialog-btn",
                    onClick: r[6] || (r[6] = _ => C(!0))
                }, c(v.$t("brazildialog2")), 1), e("div", {
                    class: "btn-cancel dialog-btn",
                    onClick: r[7] || (r[7] = _ => C(!1))
                }, c(v.$t("brazildialog3")), 1)])])]),
                _: 1
            }, 8, ["show"]), w(I, {
                show: d.value,
                "onUpdate:show": r[10] || (r[10] = _ => d.value = _),
                className: "custom18dialog noAge",
                "show-confirm-button": !1,
                "close-on-click-overlay": !1
            }, {
                default: T( () => [e("div", ks, [e("div", null, [e("span", null, c(v.$t("brazildialog4")), 1)]), e("div", Ss, [e("div", {
                    class: "btn-cancel dialog-btn no-btn",
                    onClick: r[9] || (r[9] = _ => d.value = !1)
                }, c(v.$t("confirm")), 1)])])]),
                _: 1
            }, 8, ["show"])], 64)
        }
    }
});
const Cs = R($s, [["__scopeId", "data-v-3d4fafbb"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/common/AllPageDialog.vue"]])
  , Ls = F({
    __name: "App",
    setup(t) {
        ge($ => ({
            "f13b4d11-currentFontFamily": E.value
        }));
        const {openAll: s} = ee()
          , a = Te()
          , n = g(!1)
          , o = g(!1)
          , i = se()
          , p = ke()
          , d = te()
          , {locale: m} = xe()
          , l = ce()
          , b = g(!1)
          , L = U( () => i.meta.tabBar)
          , C = "blueHome"
          , v = U( () => ["electronic", "blackGoldHome"].includes(C) ? !1 : !["/wallet/Withdraw/C2cDetail", "/wallet/RechargeHistory/RechargeUpiDetail", "/wallet/Withdraw/Upi", "/wallet/Withdraw/AddUpi", "/wallet/Withdraw/c2cCancelWithdrawal/index.vue", "/wallet/otherPay?type=C2C", "/home/game"].includes(i.path))
          , r = g(0)
          , I = g(Math.floor(Math.random() * 1e4))
          , y = U( () => i.name + I.value)
          , _ = () => {
            a.on("changeKeepAliveKey", () => {
                I.value = Math.floor(Math.random() * 1e4)
            }
            )
        }
        ;
        sessionStorage.getItem("isload") ? n.value = !1 : (o.value = !0,
        sessionStorage.setItem("isload", o.value.toString()),
        n.value = !0),
        d.getHomeSetting(),
        Y( () => d.getAreacode, $ => {
            $ && p.setNumberType($.substring(1))
        }
        ),
        Y( () => d.getDL, $ => {
            m.value = $,
            l.updateLanguage($),
            De($),
            Pe(de.global.t)
        }
        ),
        setTimeout( () => {
            n.value = !1
        }
        , 2e3);
        const A = g(!1)
          , G = Se();
        G.$subscribe( ($, O) => {
            A.value = O.isLoading,
            G.setLoading(A.value)
        }
        );
        const E = g("bahnschrift");
        let f = $e()
          , k = d.getLanguage
          , V = Ce(f, k);
        const x = async $ => {
            const O = [{
                title: "vi",
                fontStyle: "bahnschrift"
            }, {
                title: "else",
                fontStyle: "'Roboto', 'Inter', sans-serif"
            }]
              , q = O.findIndex(J => J.title == V);
            q >= 0 ? E.value = O[q].fontStyle : E.value = O[O.length - 1].fontStyle
        }
          , W = () => {
            a.on("keyChange", () => {
                r.value++
            }
            ),
            a.on("changeIsGame", () => {
                b.value = !b.value,
                A.value = !A.value
            }
            )
        }
          , X = () => {
            a.off("keyChange"),
            a.off("changeKeepAliveKey"),
            a.off("changeIsGame")
        }
        ;
        return p.setNumberType(d.getAreacode.substring(1)),
        x(),
        j( () => {
            Le() && Ie(),
            s(),
            X(),
            W(),
            _(),
            localStorage.getItem("language") && Ae(localStorage.getItem("language"))
        }
        ),
        Ut(),
        ($, O) => {
            const q = N("LoadingView");
            return h(),
            D(Z, null, [w(q, {
                loading: A.value,
                type: "loading",
                isGame: b.value
            }, {
                default: T( () => [(h(),
                P(u(Ge), {
                    key: r.value
                }, {
                    default: T( ({Component: J}) => [(h(),
                    P(Ue, {
                        max: 1
                    }, [u(i).meta.keepAlive ? (h(),
                    P(ie(J), {
                        key: y.value
                    })) : S("v-if", !0)], 1024)), u(i).meta.keepAlive ? S("v-if", !0) : (h(),
                    P(ie(J), {
                        key: 0
                    }))]),
                    _: 1
                })), S("online custom service"), v.value ? (h(),
                P(jt, {
                    key: 0
                })) : S("v-if", !0), L.value ? (h(),
                P(xt, {
                    key: 1
                })) : S("v-if", !0)]),
                _: 1
            }, 8, ["loading", "isGame"]), n.value ? (h(),
            P(Xt, {
                key: 0
            })) : S("v-if", !0), w(Cs)], 64)
        }
    }
});
const Is = R(Ls, [["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/entrance/goa/App.vue"]]);
const As = {
    mounted(t, s) {
        if (typeof s.value[0] != "function" || typeof s.value[1] != "number")
            throw new Error("v-debounce: value must be an array that includes a function and a number");
        let a = null;
        const n = s.value[0]
          , o = s.value[1];
        t.__handleClick__ = function() {
            a && clearTimeout(a),
            a = setTimeout( () => {
                n()
            }
            , o || 500)
        }
        ,
        t.addEventListener("click", t.__handleClick__)
    },
    beforeUnmount(t) {
        t.removeEventListener("click", t.__handleClick__)
    }
}
  , Ts = {
    mounted(t, s) {
        if (typeof s.value[0] != "function" || typeof s.value[1] != "number")
            throw new Error("v-throttle: value must be an array that includes a function and a number");
        let a = null;
        const n = s.value[0]
          , o = s.value[1];
        t.__handleClick__ = function() {
            a && clearTimeout(a),
            t.disabled || (t.disabled = !0,
            n(),
            a = setTimeout( () => {
                t.disabled = !1
            }
            , o || 500))
        }
        ,
        t.addEventListener("click", t.__handleClick__)
    },
    beforeUnmount(t) {
        t.removeEventListener("click", t.__handleClick__)
    }
}
  , Ds = {
    mounted(t, s) {
        t.addEventListener("input", a => {
            const o = t.value.replace(/\D+/g, "");
            t.value = o,
            s.value = o
        }
        )
    }
}
  , Ps = t => ({
    beforeMount: (s, a) => {
        s.classList.add("ar-lazyload");
        const {value: n} = a;
        s.dataset.origin = n,
        t.observe(s)
    }
    ,
    updated(s, a) {
        s.dataset.origin = a.value,
        t.observe(s)
    },
    unmounted(s, a) {
        t.unobserve(s)
    },
    mounted(s, a) {
        t.observe(s)
    }
})
  , Bs = {
    mounted(t, s) {
        let a = 0;
        const n = s.value && s.value.wait ? s.value.wait : 3e3
          , o = i => {
            const p = Date.now();
            p - a >= n && (a = p,
            s.value && s.value.handler && s.value.handler(i))
        }
        ;
        t.addEventListener("click", o),
        t._throttleClickCleanup = () => {
            t.removeEventListener("click", o)
        }
    },
    unmounted(t) {
        t._throttleClickCleanup && t._throttleClickCleanup(),
        delete t._throttleClickCleanup
    }
}
  , Ns = {
    mounted(t, s) {
        const {value: a} = s;
        let n = je("permission", null);
        n.value === null || !a || (n && (n = JSON.parse(n.value)),
        n && n[a] === !1 && (t.style.display = "none"))
    }
}
  , le = {
    debounce: As,
    throttle: Ts,
    onlyNum: Ds,
    throttleClick: Bs,
    haspermission: Ns
}
  , Es = {
    install: function(t) {
        Object.keys(le).forEach(a => {
            t.directive(a, le[a])
        }
        );
        const s = new IntersectionObserver(a => {
            a.forEach(n => {
                if (n.isIntersecting) {
                    const o = n.target;
                    o.src = o.dataset.origin || oe("images", "avatar"),
                    o.onerror = () => {
                        s.unobserve(o);
                        let i = o.dataset.img || oe("images", "avatar");
                        if (!i || i != null && i.includes("undefined")) {
                            o.onerror = null;
                            return
                        }
                        o.src = i,
                        o.style.objectFit = "contain"
                    }
                    ,
                    o.classList.remove("ar-lazyload"),
                    s.unobserve(o)
                }
            }
            )
        }
        ,{
            rootMargin: "0px 0px -50px 0px"
        });
        t.directive("lazy", Ps(s))
    }
}
  , Vs = {
    class: "navbar-fixed"
}
  , Rs = {
    class: "navbar__content"
}
  , Os = {
    class: "navbar__content-center"
}
  , Fs = {
    class: "navbar__content-title"
}
  , xs = F({
    __name: "NavBar",
    props: {
        title: {
            type: String,
            default: ""
        },
        placeholder: {
            type: Boolean,
            default: !0
        },
        leftArrow: {
            type: Boolean,
            default: !1
        },
        backgroundColor: {
            type: String,
            default: "#f7f8ff"
        },
        classN: {
            type: String,
            default: ""
        },
        headLogo: {
            type: Boolean,
            default: !1
        },
        headerUrl: {
            type: String,
            default: ""
        }
    },
    emits: ["click-left", "click-right"],
    setup(t, {emit: s}) {
        const a = g()
          , n = te()
          , o = U( () => n.getHeadLogo)
          , i = () => {
            s("click-left")
        }
          , p = () => {
            s("click-right")
        }
        ;
        return j( () => {}
        ),
        (d, m) => {
            const l = N("van-icon");
            return h(),
            D("div", {
                class: "navbar",
                ref_key: "navbar",
                ref: a
            }, [e("div", Vs, [e("div", Rs, [e("div", {
                class: "navbar__content-left",
                onClick: i
            }, [K(d.$slots, "left", {}, () => [t.leftArrow ? (h(),
            P(l, {
                key: 0,
                name: "arrow-left"
            })) : S("v-if", !0)], !0)]), e("div", Os, [t.headLogo ? (h(),
            D("div", {
                key: 0,
                class: "headLogo",
                style: He({
                    backgroundImage: "url(" + (t.headerUrl || o.value) + ")"
                })
            }, null, 4)) : S("v-if", !0), K(d.$slots, "center", {}, () => [e("div", Fs, c(t.title), 1)], !0)]), e("div", {
                class: "navbar__content-right",
                onClick: p
            }, [K(d.$slots, "right", {}, void 0, !0)])])])], 512)
        }
    }
});
const Us = R(xs, [["__scopeId", "data-v-12a80a3e"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/common/NavBar.vue"]])
  , Gs = {
    class: "ar-loading-view"
}
  , js = {
    class: "loading-wrapper"
}
  , Hs = {
    class: "com__box"
}
  , Ms = ze('<div class="loading" data-v-647954c7><div class="shape shape-1" data-v-647954c7></div><div class="shape shape-2" data-v-647954c7></div><div class="shape shape-3" data-v-647954c7></div><div class="shape shape-4" data-v-647954c7></div></div>', 1)
  , zs = {
    class: "skeleton-wrapper"
}
  , Ks = {
    class: "iosDialog"
}
  , Ys = {
    class: "title"
}
  , Ws = {
    class: "websit_info"
}
  , Xs = ["src"]
  , qs = {
    class: "link"
}
  , Js = {
    class: "text"
}
  , Zs = {
    class: "text"
}
  , Qs = {
    class: "text"
}
  , ea = ["src"]
  , ta = F({
    __name: "LoadingView",
    props: {
        loading: {
            type: Boolean,
            required: !0
        },
        type: {
            type: String,
            required: !0
        },
        isGame: {
            type: Boolean,
            required: !0
        }
    },
    setup(t) {
        const s = t
          , a = g();
        let n = null;
        const {homeState: o, downloadIcon: i} = Be()
          , {getSelfCustomerServiceLink: p} = re({
            ServerType: 2
        })
          , d = window.location.href
          , m = U( () => location.origin || "");
        return j(async () => {
            if (d.includes("?")) {
                const b = new URLSearchParams(d.split("?")[1]);
                b.size && b.get("goTo") === "worktraking" && p("worktraking")
            }
            await Me(),
            n = (await ve( () => import("./chunk.lottie-fad989cc.js").then(b => b.l), [])).loadAnimation({
                container: a.value,
                renderer: "svg",
                loop: !0,
                autoplay: !0,
                path: "/data.json"
            })
        }
        ),
        Y( () => s.loading, () => {
            s.type === "loading" && !s.isGame && (s.loading ? n && n.play() : n && n.stop())
        }
        ),
        fe( () => {
            n && n.destroy(),
            n = null
        }
        ),
        (l, b) => {
            const L = N("VanSkeleton")
              , C = N("svg-icon")
              , v = N("van-popup");
            return h(),
            D(Z, null, [B(e("div", Gs, [K(l.$slots, "template", {}, () => [B(e("div", js, [S(" <VanLoading /> "), B(e("div", {
                ref_key: "element",
                ref: a,
                class: "loading-animat"
            }, null, 512), [[H, !l.isGame]]), B(e("div", Hs, [S(" loading "), Ms, S(" 说明：组件名 ")], 512), [[H, l.isGame]]), S(' <div class="animation"></div> ')], 512), [[H, l.type === "loading"]]), B(e("div", zs, [w(L, {
                row: 10
            }), w(L, {
                title: "",
                avatar: "",
                row: 5
            }), w(L, {
                title: "",
                row: 5
            })], 512), [[H, l.type === "skeleton"]])], !0)], 512), [[H, l.loading]]), K(l.$slots, "default", {}, void 0, !0), w(v, {
                show: u(o).iosDialog,
                "onUpdate:show": b[0] || (b[0] = r => u(o).iosDialog = r),
                round: "",
                closeable: "",
                position: "bottom",
                style: {
                    height: "40%"
                }
            }, {
                default: T( () => [e("div", Ks, [e("div", Ys, c(l.$t("pwaInstall")), 1), e("div", Ws, [e("img", {
                    class: "icon",
                    src: u(i)
                }, null, 8, Xs), e("div", qs, [e("div", null, c(m.value.split("://")[1]), 1), e("div", null, c(m.value), 1)])]), e("div", Js, [z("1. " + c(l.$t("pwaText1")) + " ", 1), w(C, {
                    name: "share"
                })]), e("div", Zs, [z("2. " + c(l.$t("pwaText2")) + " ", 1), e("span", null, [z(c(l.$t("pwaText3")) + " ", 1), w(C, {
                    name: "add_icon"
                })])]), e("div", Qs, [z("3. " + c(l.$t("pwaText4")) + " ", 1), e("img", {
                    class: "icon",
                    src: u(i)
                }, null, 8, ea)])])]),
                _: 1
            }, 8, ["show"])], 64)
        }
    }
});
const sa = R(ta, [["__scopeId", "data-v-647954c7"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/common/LoadingView.vue"]])
  , aa = {
    class: "ar-searchbar__selector"
}
  , oa = {
    class: "ar-searchbar__selector-default"
}
  , na = F({
    __name: "ArSelect",
    props: {
        selectName: {
            type: String,
            default: ""
        }
    },
    emits: ["click-select"],
    setup(t, {emit: s}) {
        const a = () => {
            s("click-select")
        }
        ;
        return (n, o) => {
            const i = N("van-icon");
            return h(),
            D("div", aa, [e("div", {
                onClick: a
            }, [e("span", oa, c(t.selectName.replace("G9", "9G")), 1), w(i, {
                name: "arrow-down"
            })])])
        }
    }
});
const ia = R(na, [["__scopeId", "data-v-fa757a88"], ["__file", "/usr/local/jenkins-prod/workspace/ar047-india-goagame/src/components/common/ArSelect.vue"]])
  , la = t => {
    t.component("NavBar", Us),
    t.component("LoadingView", sa),
    t.component("ArSelect", ia),
    t.component("svg-icon", Et),
    t.use(Ke).use(Ye).use(We).use(Xe).use(qe).use(Je).use(Ze).use(Qe).use(et).use(tt).use(st).use(at).use(ot).use(nt).use(it).use(lt).use(ct).use(rt).use(ut).use(dt).use(vt).use(_t).use(mt).use(pt).use(ft).use(gt).use(ht).use(bt).use(yt).use(wt).use(kt).use(St).use($t).use(Ct).use(Lt).use(It).use(At).use(de).use(Es).use(Tt).use(Dt);
    let s = t.config.globalProperties
      , a = {};
    a.TopHeight = 38,
    Object.keys(ne.refiter).forEach(n => {
        a[n] = ne.refiter[n]
    }
    ),
    s.$u = a
}
;
({}).VITE_POINT && Ne[{}.VITE_POINT]();
_e.addRoute({
    path: "/",
    name: "home",
    component: () => ve( () => import("./page-home-2ad14f59.js").then(t => t.Z), ["assets/js/page-home-2ad14f59.js", "assets/js/common.modules-c6c5f727.js", "assets/js/chunk.lottie-fad989cc.js", "assets/css/common-8abe0886.css", "assets/js/page-activity-fc618f11.js", "assets/js/native/index-ece25e7a.js", "assets/js/en-c7ece975.js", "assets/css/page-activity-11e65f6d.css", "assets/css/page-home-72aca9aa.css"]),
    meta: {
        title: "home",
        tabBar: !0,
        keepAlive: !1
    }
});
const ae = Pt(Is)
  , ye = Bt();
la(ae);
ye.use(Nt);
ae.use(_e).use(ye);
ae.mount("#app");
//# sourceMappingURL=index-b13010a4.js.map
