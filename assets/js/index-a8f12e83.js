import {_ as E, G as ce, K as re, g as M, b2 as ee, dz as ue, dA as we, S as te, o as Q, u as ke, a as Se, dB as $e, dC as Ce, dD as Le, dE as Ie, b5 as Ae, bl as De, b6 as Te, b7 as Pe, T as de, i as ae, h as Be, j as ve, dF as ne, dG as Ne, r as _e} from "./page-activity-546f464f.js";
import {R as F, Y as me, Z as se, T as N, o as h, m as A, U as Z, V as Ee, p as e, X as w, aa as S, W as c, ae as pe, J as u, C as j, P as fe, au as ge, r as g, ab as he, af as B, ak as Ve, al as Re, v as xe, a8 as Oe, M as x, I as Y, aj as P, ac as T, ad as z, N as Fe, aI as Ge, aH as le, b9 as Ue, a6 as je, ah as K, a9 as He, D as Me, ap as H, n as ze, b6 as Ke, ba as Ye, bb as qe, bc as We, bd as Xe, be as Je, bf as Ze, bg as Qe, bh as et, bi as tt, bj as st, bk as ot, bl as at, bm as nt, bn as lt, bo as it, bp as ct, bq as rt, br as ut, bs as dt, bt as vt, bu as _t, bv as mt, bw as pt, bx as ft, by as gt, bz as ht, bA as bt, bB as yt, bC as wt, bD as kt, bE as St, bF as $t, bG as Ct, bH as Lt, bI as It, bJ as At, bK as Dt, bL as Tt, bM as Pt, bN as Bt, bO as Nt, bP as Et} from "./common.modules-0de98d5d.js";
import "./native/index-f5346cc8.js";
import "./en-10ed1b2c.js";
import "./chunk.lottie-f373a777.js";
window.getBuildInfo = function() {
    return {
        buildTime: "2/27/2025, 8:10:44 PM",
        branch: " commitId:833835e132241b764ac1a21b6d8d710c9861a259"
    }
}
;
(function() {
    const t = document.createElement("link").relList;
    if (t && t.supports && t.supports("modulepreload"))
        return;
    for (const a of document.querySelectorAll('link[rel="modulepreload"]'))
        n(a);
    new MutationObserver(a => {
        for (const l of a)
            if (l.type === "childList")
                for (const p of l.addedNodes)
                    p.tagName === "LINK" && p.rel === "modulepreload" && n(p)
    }
    ).observe(document, {
        childList: !0,
        subtree: !0
    });
    function o(a) {
        const l = {};
        return a.integrity && (l.integrity = a.integrity),
        a.referrerPolicy && (l.referrerPolicy = a.referrerPolicy),
        a.crossOrigin === "use-credentials" ? l.credentials = "include" : a.crossOrigin === "anonymous" ? l.credentials = "omit" : l.credentials = "same-origin",
        l
    }
    function n(a) {
        if (a.ep)
            return;
        a.ep = !0;
        const l = o(a);
        fetch(a.href, l)
    }
}
)();
const Vt = {
    class: "tabbar__container"
}
  , Rt = ["onClick"]
  , xt = {
    key: 0,
    class: "promotionBg"
}
  , Ot = F({
    __name: "index",
    setup(s) {
        const t = me()
          , o = se();
        async function n(l) {
            await t.push({
                name: l
            })
        }
        const a = [{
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
        return (l, p) => {
            const d = N("svg-icon");
            return h(),
            A("div", Vt, [(h(),
            A(Z, null, Ee(a, (m, i) => e("div", {
                class: pe(["tabbar__container-item", {
                    active: m.name === u(o).name
                }]),
                key: m + "" + i,
                onClick: b => n(m.name)
            }, [w(d, {
                name: m.name
            }, null, 8, ["name"]), m.name === "promotion" ? (h(),
            A("div", xt)) : S("v-if", !0), e("span", null, c(l.$t(m.name)), 1)], 10, Rt)), 64))])
        }
    }
});
const Ft = E(Ot, [["__scopeId", "data-v-6ab3f23e"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/TabBar/index.vue"]]);
function Gt() {
    const s = ce()
      , t = () => {
        document.visibilityState === "visible" ? s.setvisibility() : s.setvisibility(0)
    }
    ;
    j( () => {
        document.addEventListener("visibilitychange", t)
    }
    ),
    fe( () => {
        document.removeEventListener("visibilitychange", t)
    }
    )
}
const Ut = F({
    __name: "Customer",
    setup(s) {
        ge(f => ({
            "f6a705e1-currentFontFamily": V.value
        }));
        const t = g(!1)
          , o = g({
            x: 0,
            y: 0
        })
          , n = g(0)
          , a = g(0)
          , l = g(0)
          , p = g(0)
          , d = g(0)
          , m = g(0)
          , i = g();
        let b, L, C, v;
        const {getSelfCustomerServiceLink: r} = re({
            ServerType: 2
        });
        function I() {
            U(b, L, C, v) || r()
        }
        j( () => {
            i.value = document.getElementById("customerId")
        }
        );
        function y(f) {
            t.value = !0;
            var k;
            f.touches ? k = f.touches[0] : k = f,
            o.value.x = k.clientX,
            o.value.y = k.clientY,
            n.value = i.value.offsetLeft,
            a.value = i.value.offsetTop,
            b = f.clientX,
            L = f.clientY
        }
        function _(f) {
            if (t.value) {
                var k, R = document.getElementById("customerId"), G = R.clientWidth, q = R.clientHeight, W = document.documentElement.clientHeight, $ = document.documentElement.clientWidth;
                f.touches ? k = f.touches[0] : k = f,
                l.value = k.clientX - o.value.x,
                p.value = k.clientY - o.value.y,
                d.value = n.value + l.value,
                m.value = a.value + p.value,
                d.value <= 0 && (d.value = 0),
                m.value <= 0 && (m.value = 0),
                d.value >= $ - G && (d.value = $ - G),
                m.value >= W - q && (m.value = W - q),
                i.value.style.left = d.value + "px",
                i.value.style.top = m.value + "px",
                document.addEventListener("touchmove", function() {
                    f.preventDefault()
                }, !1)
            }
            f.stopPropagation(),
            f.preventDefault()
        }
        function D(f) {
            t.value = !1,
            C = f.clientX,
            v = f.clientY
        }
        function U(f, k, R, G) {
            return !(Math.sqrt((f - R) * (f - R) + (k - G) * (k - G)) <= 1)
        }
        const V = g("bahnschrift");
        return (f, k) => {
            const R = he("lazy");
            return h(),
            A("div", {
                class: "customer",
                onClick: I,
                onMousedown: y,
                onTouchstart: y,
                onMousemove: _,
                onTouchmove: _,
                onMouseup: D,
                id: "customerId"
            }, [B(e("img", null, null, 512), [[R, u(M)("home", "icon_sevice")]])], 32)
        }
    }
});
const jt = E(Ut, [["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/common/Customer.vue"]])
  , Ht = "/assets/png/logo-c1301e77.png";
const Mt = {}
  , be = s => (Ve("data-v-5eb72be7"),
s = s(),
Re(),
s)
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
function qt(s, t) {
    return h(),
    A("div", zt, [e("div", null, [Kt, e("p", null, c(s.$t("fairAndSafe")), 1), Yt])])
}
const Wt = E(Mt, [["render", qt], ["__scopeId", "data-v-5eb72be7"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/entrance/ar014/StartPage.vue"]])
  , Xt = {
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
    setup(s) {
        const t = me()
          , o = se()
          , n = g(!1)
          , {closeFirstSave: a} = ee()
          , {ActiveSotre: l, getFirstRechargeList: p} = ue()
          , d = xe(new Date).format("YYYY-MM-DD")
          , m = Oe("firstSave", null)
          , i = x( () => m.value == d)
          , b = () => {
            i.value ? (m.value = "",
            localStorage.removeItem("firstSave")) : m.value = d
        }
          , L = () => {
            n.value = !1,
            a()
        }
          , C = ["activity", "home", "main", "wallet", "promotion"];
        Y( () => o.name, y => {
            C.includes(o.name) && v()
        }
        );
        const v = () => {
            m.value != d && p().then(y => {
                if (!y.length) {
                    n.value = !1,
                    a();
                    return
                }
                const _ = y.find(D => D.isFinshed);
                _ && (l.value.isShowFirstSaveDialog = !1),
                _ || (n.value = !0)
            }
            )
        }
          , r = () => {
            n.value = !1,
            a(!0),
            t.push({
                name: "FirstRecharge"
            })
        }
          , I = () => {
            n.value = !1,
            a(!0),
            t.push({
                name: "Recharge"
            })
        }
        ;
        return j( () => {
            C.includes(o.name) && v()
        }
        ),
        (y, _) => {
            const D = N("van-checkbox")
              , U = N("van-dialog");
            return h(),
            P(U, {
                show: n.value,
                "onUpdate:show": _[1] || (_[1] = V => n.value = V),
                className: "firstSaveDialog"
            }, {
                title: T( () => [e("div", Xt, [e("div", Jt, c(y.$t("firstDialogH")), 1), e("div", Zt, c(y.$t("firstDialogTip")), 1)])]),
                footer: T( () => [e("div", es, [S(` <div class="active" :class="{ a: isActive}" @click="changeActive"><svg-icon name="active" />{{ $t('noTipToday') }}</div> `), e("div", {
                    class: pe(["active", {
                        a: i.value
                    }]),
                    onClick: b
                }, [w(D, {
                    modelValue: i.value,
                    "onUpdate:modelValue": _[0] || (_[0] = V => i.value = V)
                }, null, 8, ["modelValue"]), z(c(y.$t("noTipToday")), 1)], 2), e("div", {
                    class: "btn",
                    onClick: r
                }, c(y.$t("activity")), 1)])]),
                default: T( () => [e("div", Qt, [w(we, {
                    list: u(l).FirstRechargeList,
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
const ss = E(ts, [["__scopeId", "data-v-9cd12fb2"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/Activity/FirstRecharge/dialog.vue"]])
  , os = {
    class: "dialog-window"
}
  , as = {
    class: "dialog-wrapper"
}
  , ns = {
    class: "dialog-title"
}
  , ls = {
    class: "dialog-content"
}
  , is = {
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
    setup(s) {
        const {ActiveSotre: t} = ue()
          , {store: o, closeInvite: n, showFirstSave: a, onReturnAwards: l} = ee()
          , p = g(!1)
          , d = g(!1)
          , m = localStorage.getItem("is18") || void 0
          , i = te()
          , b = ["poppg", "POP888", "POP555", "pop", "POP678"]
          , L = x( () => b.includes(i.projectName))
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
            A(Z, null, [u(a) ? (h(),
            P(ss, {
                key: 0
            })) : S("v-if", !0), w(I, {
                show: u(t).showReceiveDialog,
                "onUpdate:show": r[1] || (r[1] = _ => u(t).showReceiveDialog = _),
                "show-confirm-button": !1,
                className: "noOverHidden"
            }, {
                default: T( () => [e("div", os, [e("div", as, [B(e("img", null, null, 512), [[y, u(M)("public", "succeed")]]), e("div", ns, c(v.$t("awardsReceived")), 1), e("div", ls, [B(e("img", null, null, 512), [[y, u(M)("activity/DailyTask", "amountIcon")]]), e("span", null, c(u(Q)(u(t).receiveAmount)), 1)]), e("div", {
                    class: "dialog-btn",
                    onClick: r[0] || (r[0] = _ => u(t).showReceiveDialog = !1)
                }, c(v.$t("confirm")), 1)])])]),
                _: 1
            }, 8, ["show"]), w(I, {
                show: u(o).invite,
                "onUpdate:show": r[3] || (r[3] = _ => u(o).invite = _),
                "show-confirm-button": !1,
                className: "noOverHidden"
            }, {
                default: T( () => [e("div", is, [e("div", cs, [B(e("img", null, null, 512), [[y, u(M)("public", "succeed")]]), e("div", rs, c(v.$t("inviteTips")), 1), e("p", us, c(v.$t("inviteAmount")), 1), e("div", ds, [e("span", vs, c(v.$t("commissionAmount")), 1), e("span", null, c(u(Q)(u(o).rebateAmount)), 1)]), e("div", {
                    class: "dialog-btn",
                    onClick: r[2] || (r[2] = _ => u(n)())
                }, c(v.$t("receive")), 1)])])]),
                _: 1
            }, 8, ["show"]), w(I, {
                show: u(o).oldUser,
                "onUpdate:show": r[5] || (r[5] = _ => u(o).oldUser = _),
                "show-confirm-button": !1,
                "close-on-click-overlay": !0,
                className: "noOverHidden"
            }, {
                default: T( () => [e("div", _s, [e("div", ms, [B(e("img", null, null, 512), [[y, u(M)("public", "succeed")]]), e("p", ps, c(v.$t("oldPromptTip")), 1), e("div", fs, c(v.$t("oldPrompt")), 1), e("p", gs, c(v.$t("oldPromptGift")), 1), e("div", hs, [e("span", null, c(u(Q)(u(o).returnAwards)), 1)]), e("div", {
                    class: "dialog-btn",
                    onClick: r[4] || (r[4] = _ => u(l)())
                }, c(v.$t("receive")), 1)])])]),
                _: 1
            }, 8, ["show"]), w(I, {
                show: p.value,
                "onUpdate:show": r[8] || (r[8] = _ => p.value = _),
                className: "custom18dialog noOverHidden",
                "show-confirm-button": !1,
                "close-on-click-overlay": !1
            }, {
                default: T( () => [e("div", bs, [e("div", null, [e("span", null, c(v.$t("loginTips", [u(i).projectName])), 1), e("div", ys, c(v.$t("brazildialog1")), 1)]), e("div", ws, [e("div", {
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
const Cs = E($s, [["__scopeId", "data-v-3d4fafbb"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/common/AllPageDialog.vue"]])
  , Ls = F({
    __name: "App",
    setup(s) {
        ge($ => ({
            "f13b4d11-currentFontFamily": V.value
        }));
        const {openAll: t} = ee()
          , o = De()
          , n = g(!1)
          , a = g(!1)
          , l = se()
          , p = ke()
          , d = te()
          , {locale: m} = Fe()
          , i = ce()
          , b = g(!1)
          , L = x( () => l.meta.tabBar)
          , C = "whiteGoldHome"
          , v = x( () => ["electronic", "blackGoldHome"].includes(C) ? !1 : !["/wallet/Withdraw/C2cDetail", "/wallet/RechargeHistory/RechargeUpiDetail", "/wallet/Withdraw/Upi", "/wallet/Withdraw/AddUpi", "/wallet/Withdraw/c2cCancelWithdrawal/index.vue", "/wallet/otherPay?type=C2C", "/home/game"].includes(l.path))
          , r = g(0)
          , I = g(Math.floor(Math.random() * 1e4))
          , y = x( () => l.name + I.value)
          , _ = () => {
            o.on("changeKeepAliveKey", () => {
                I.value = Math.floor(Math.random() * 1e4)
            }
            )
        }
        ;
        sessionStorage.getItem("isload") ? n.value = !1 : (a.value = !0,
        sessionStorage.setItem("isload", a.value.toString()),
        n.value = !0),
        d.getHomeSetting(),
        Y( () => d.getAreacode, $ => {
            $ && p.setNumberType($.substring(1))
        }
        ),
        Y( () => d.getDL, $ => {
            m.value = $,
            i.updateLanguage($),
            Te($),
            Pe(de.global.t)
        }
        ),
        setTimeout( () => {
            n.value = !1
        }
        , 2e3);
        const D = g(!1)
          , U = Se();
        U.$subscribe( ($, O) => {
            D.value = O.isLoading,
            U.setLoading(D.value)
        }
        );
        const V = g("bahnschrift");
        let f = $e()
          , k = d.getLanguage
          , R = Ce(f, k);
        const G = async $ => {
            const O = [{
                title: "vi",
                fontStyle: "bahnschrift"
            }, {
                title: "else",
                fontStyle: "'Roboto', 'Inter', sans-serif"
            }]
              , X = O.findIndex(J => J.title == R);
            X >= 0 ? V.value = O[X].fontStyle : V.value = O[O.length - 1].fontStyle
        }
          , q = () => {
            o.on("keyChange", () => {
                r.value++
            }
            ),
            o.on("changeIsGame", () => {
                b.value = !b.value,
                D.value = !D.value
            }
            )
        }
          , W = () => {
            o.off("keyChange"),
            o.off("changeKeepAliveKey"),
            o.off("changeIsGame")
        }
        ;
        return p.setNumberType(d.getAreacode.substring(1)),
        G(),
        j( () => {
            Le() && Ie(),
            t(),
            W(),
            q(),
            _(),
            localStorage.getItem("language") && Ae(localStorage.getItem("language"))
        }
        ),
        Gt(),
        ($, O) => {
            const X = N("LoadingView");
            return h(),
            A(Z, null, [w(X, {
                loading: D.value,
                type: "loading",
                isGame: b.value
            }, {
                default: T( () => [(h(),
                P(u(Ue), {
                    key: r.value
                }, {
                    default: T( ({Component: J}) => [(h(),
                    P(Ge, {
                        max: 1
                    }, [u(l).meta.keepAlive ? (h(),
                    P(le(J), {
                        key: y.value
                    })) : S("v-if", !0)], 1024)), u(l).meta.keepAlive ? S("v-if", !0) : (h(),
                    P(le(J), {
                        key: 0
                    }))]),
                    _: 1
                })), S("online custom service"), v.value ? (h(),
                P(jt, {
                    key: 0
                })) : S("v-if", !0), L.value ? (h(),
                P(Ft, {
                    key: 1
                })) : S("v-if", !0)]),
                _: 1
            }, 8, ["loading", "isGame"]), n.value ? (h(),
            P(Wt, {
                key: 0
            })) : S("v-if", !0), w(Cs)], 64)
        }
    }
});
const Is = E(Ls, [["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/entrance/ar014/App.vue"]]);
const As = {
    mounted(s, t) {
        if (typeof t.value[0] != "function" || typeof t.value[1] != "number")
            throw new Error("v-debounce: value must be an array that includes a function and a number");
        let o = null;
        const n = t.value[0]
          , a = t.value[1];
        s.__handleClick__ = function() {
            o && clearTimeout(o),
            o = setTimeout( () => {
                n()
            }
            , a || 500)
        }
        ,
        s.addEventListener("click", s.__handleClick__)
    },
    beforeUnmount(s) {
        s.removeEventListener("click", s.__handleClick__)
    }
}
  , Ds = {
    mounted(s, t) {
        if (typeof t.value[0] != "function" || typeof t.value[1] != "number")
            throw new Error("v-throttle: value must be an array that includes a function and a number");
        let o = null;
        const n = t.value[0]
          , a = t.value[1];
        s.__handleClick__ = function() {
            o && clearTimeout(o),
            s.disabled || (s.disabled = !0,
            n(),
            o = setTimeout( () => {
                s.disabled = !1
            }
            , a || 500))
        }
        ,
        s.addEventListener("click", s.__handleClick__)
    },
    beforeUnmount(s) {
        s.removeEventListener("click", s.__handleClick__)
    }
}
  , Ts = {
    mounted(s, t) {
        s.addEventListener("input", o => {
            const a = s.value.replace(/\D+/g, "");
            s.value = a,
            t.value = a
        }
        )
    }
}
  , Ps = s => ({
    beforeMount: (t, o) => {
        t.classList.add("ar-lazyload");
        const {value: n} = o;
        t.dataset.origin = n,
        s.observe(t)
    }
    ,
    updated(t, o) {
        t.dataset.origin = o.value,
        s.observe(t)
    },
    unmounted(t, o) {
        s.unobserve(t)
    },
    mounted(t, o) {
        s.observe(t)
    }
})
  , Bs = {
    mounted(s, t) {
        let o = 0;
        const n = t.value && t.value.wait ? t.value.wait : 3e3
          , a = l => {
            const p = Date.now();
            p - o >= n && (o = p,
            t.value && t.value.handler && t.value.handler(l))
        }
        ;
        s.addEventListener("click", a),
        s._throttleClickCleanup = () => {
            s.removeEventListener("click", a)
        }
    },
    unmounted(s) {
        s._throttleClickCleanup && s._throttleClickCleanup(),
        delete s._throttleClickCleanup
    }
}
  , Ns = {
    mounted(s, t) {
        const {value: o} = t;
        let n = je("permission", null);
        n.value === null || !o || (n && (n = JSON.parse(n.value)),
        n && n[o] === !1 && (s.style.display = "none"))
    }
}
  , ie = {
    debounce: As,
    throttle: Ds,
    onlyNum: Ts,
    throttleClick: Bs,
    haspermission: Ns
}
  , Es = {
    install: function(s) {
        Object.keys(ie).forEach(o => {
            s.directive(o, ie[o])
        }
        );
        const t = new IntersectionObserver(o => {
            o.forEach(n => {
                if (n.isIntersecting) {
                    const a = n.target;
                    a.src = a.dataset.origin || ae("images", "avatar"),
                    a.onerror = () => {
                        t.unobserve(a);
                        let l = a.dataset.img || ae("images", "avatar");
                        if (!l || l != null && l.includes("undefined")) {
                            a.onerror = null;
                            return
                        }
                        a.src = l,
                        a.style.objectFit = "contain"
                    }
                    ,
                    a.classList.remove("ar-lazyload"),
                    t.unobserve(a)
                }
            }
            )
        }
        ,{
            rootMargin: "0px 0px -50px 0px"
        });
        s.directive("lazy", Ps(t))
    }
}
  , Vs = {
    class: "navbar-fixed"
}
  , Rs = {
    class: "navbar__content"
}
  , xs = {
    class: "navbar__content-center"
}
  , Os = {
    class: "navbar__content-title"
}
  , Fs = F({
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
    setup(s, {emit: t}) {
        const o = g()
          , n = te()
          , a = x( () => n.getHeadLogo)
          , l = () => {
            t("click-left")
        }
          , p = () => {
            t("click-right")
        }
        ;
        return j( () => {}
        ),
        (d, m) => {
            const i = N("van-icon");
            return h(),
            A("div", {
                class: "navbar",
                ref_key: "navbar",
                ref: o
            }, [e("div", Vs, [e("div", Rs, [e("div", {
                class: "navbar__content-left",
                onClick: l
            }, [K(d.$slots, "left", {}, () => [s.leftArrow ? (h(),
            P(i, {
                key: 0,
                name: "arrow-left"
            })) : S("v-if", !0)], !0)]), e("div", xs, [s.headLogo ? (h(),
            A("div", {
                key: 0,
                class: "headLogo",
                style: He({
                    backgroundImage: "url(" + (s.headerUrl || a.value) + ")"
                })
            }, null, 4)) : S("v-if", !0), K(d.$slots, "center", {}, () => [e("div", Os, c(s.title), 1)], !0)]), e("div", {
                class: "navbar__content-right",
                onClick: p
            }, [K(d.$slots, "right", {}, void 0, !0)])])])], 512)
        }
    }
});
const Gs = E(Fs, [["__scopeId", "data-v-12a80a3e"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/common/NavBar.vue"]])
  , Us = {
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
  , qs = {
    class: "websit_info"
}
  , Ws = ["src"]
  , Xs = {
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
  , eo = ["src"]
  , to = F({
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
    setup(s) {
        const t = s
          , o = g();
        let n = null;
        const {homeState: a, downloadIcon: l} = Be()
          , {getSelfCustomerServiceLink: p} = re({
            ServerType: 2
        })
          , d = window.location.href
          , m = x( () => location.origin || "");
        return j(async () => {
            if (d.includes("?")) {
                const b = new URLSearchParams(d.split("?")[1]);
                b.size && b.get("goTo") === "worktraking" && p("worktraking")
            }
            await Me(),
            n = (await ve( () => import("./chunk.lottie-f373a777.js").then(b => b.l), [])).loadAnimation({
                container: o.value,
                renderer: "svg",
                loop: !0,
                autoplay: !0,
                path: "/data.json"
            })
        }
        ),
        Y( () => t.loading, () => {
            t.type === "loading" && !t.isGame && (t.loading ? n && n.play() : n && n.stop())
        }
        ),
        fe( () => {
            n && n.destroy(),
            n = null
        }
        ),
        (i, b) => {
            const L = N("VanSkeleton")
              , C = N("svg-icon")
              , v = N("van-popup");
            return h(),
            A(Z, null, [B(e("div", Us, [K(i.$slots, "template", {}, () => [B(e("div", js, [S(" <VanLoading /> "), B(e("div", {
                ref_key: "element",
                ref: o,
                class: "loading-animat"
            }, null, 512), [[H, !i.isGame]]), B(e("div", Hs, [S(" loading "), Ms, S(" 说明：组件名 ")], 512), [[H, i.isGame]]), S(' <div class="animation"></div> ')], 512), [[H, i.type === "loading"]]), B(e("div", zs, [w(L, {
                row: 10
            }), w(L, {
                title: "",
                avatar: "",
                row: 5
            }), w(L, {
                title: "",
                row: 5
            })], 512), [[H, i.type === "skeleton"]])], !0)], 512), [[H, i.loading]]), K(i.$slots, "default", {}, void 0, !0), w(v, {
                show: u(a).iosDialog,
                "onUpdate:show": b[0] || (b[0] = r => u(a).iosDialog = r),
                round: "",
                closeable: "",
                position: "bottom",
                style: {
                    height: "40%"
                }
            }, {
                default: T( () => [e("div", Ks, [e("div", Ys, c(i.$t("pwaInstall")), 1), e("div", qs, [e("img", {
                    class: "icon",
                    src: u(l)
                }, null, 8, Ws), e("div", Xs, [e("div", null, c(m.value.split("://")[1]), 1), e("div", null, c(m.value), 1)])]), e("div", Js, [z("1. " + c(i.$t("pwaText1")) + " ", 1), w(C, {
                    name: "share"
                })]), e("div", Zs, [z("2. " + c(i.$t("pwaText2")) + " ", 1), e("span", null, [z(c(i.$t("pwaText3")) + " ", 1), w(C, {
                    name: "add_icon"
                })])]), e("div", Qs, [z("3. " + c(i.$t("pwaText4")) + " ", 1), e("img", {
                    class: "icon",
                    src: u(l)
                }, null, 8, eo)])])]),
                _: 1
            }, 8, ["show"])], 64)
        }
    }
});
const so = E(to, [["__scopeId", "data-v-647954c7"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/common/LoadingView.vue"]]);
const oo = ["xlink:href"]
  , ao = {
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
        const t = s
          , o = x( () => `#icon-${t.name}`)
          , n = x( () => t.name ? `svg-icon icon-${t.name}` : "svg-icon");
        return (a, l) => (h(),
        A("svg", Ke({
            class: n.value
        }, a.$attrs, {
            style: {
                color: s.color
            }
        }), [e("use", {
            "xlink:href": o.value
        }, null, 8, oo)], 16))
    }
}
  , no = E(ao, [["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/common/svgIcons.vue"]])
  , lo = {
    class: "ar-searchbar__selector"
}
  , io = {
    class: "ar-searchbar__selector-default"
}
  , co = F({
    __name: "ArSelect",
    props: {
        selectName: {
            type: String,
            default: ""
        }
    },
    emits: ["click-select"],
    setup(s, {emit: t}) {
        const o = () => {
            t("click-select")
        }
        ;
        return (n, a) => {
            const l = N("van-icon");
            return h(),
            A("div", lo, [e("div", {
                onClick: o
            }, [e("span", io, c(s.selectName.replace("G9", "9G")), 1), w(l, {
                name: "arrow-down"
            })])])
        }
    }
});
const ro = E(co, [["__scopeId", "data-v-fa757a88"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/common/ArSelect.vue"]])
  , uo = s => {
    s.component("NavBar", Gs),
    s.component("LoadingView", so),
    s.component("ArSelect", ro),
    s.component("svg-icon", no),
    s.use(Ye).use(qe).use(We).use(Xe).use(Je).use(Ze).use(Qe).use(et).use(tt).use(st).use(ot).use(at).use(nt).use(lt).use(it).use(ct).use(rt).use(ut).use(dt).use(vt).use(_t).use(mt).use(pt).use(ft).use(gt).use(ht).use(bt).use(yt).use(wt).use(kt).use(St).use($t).use(Ct).use(Lt).use(It).use(At).use(Dt).use(de).use(Es).use(Tt).use(Pt);
    let t = s.config.globalProperties
      , o = {};
    o.TopHeight = 38,
    Object.keys(ne.refiter).forEach(n => {
        o[n] = ne.refiter[n]
    }
    ),
    t.$u = o
}
;
Ne.lottery7();
_e.addRoute({
    path: "/",
    name: "home",
    component: () => ve( () => import("./page-home-82cc60cd.js").then(s => s.Y), ["assets/js/page-home-82cc60cd.js", "assets/js/common.modules-0de98d5d.js", "assets/js/chunk.lottie-f373a777.js", "assets/css/common-8abe0886.css", "assets/js/page-activity-546f464f.js", "assets/js/native/index-f5346cc8.js", "assets/js/en-10ed1b2c.js", "assets/css/page-activity-5e32215d.css", "assets/css/page-home-bd4e2494.css"]),
    meta: {
        title: "home",
        tabBar: !0,
        keepAlive: !1
    }
});
const oe = Bt(Is)
  , ye = Nt();
uo(oe);
ye.use(Et);
oe.use(_e).use(ye);
oe.mount("#app");
//# sourceMappingURL=index-a8f12e83.js.map
