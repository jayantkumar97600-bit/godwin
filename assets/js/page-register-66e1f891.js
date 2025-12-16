import {S as Ee, u as ae, a as $e, c6 as ve, A as H, b9 as Me, ba as me, s as pe, G as re, be as _e, cn as fe, _ as oe, bg as Ae, b2 as Ne, j as Ve, co as xe} from "./page-activity-546f464f.js";
import {R as ne, N as be, r as m, Y as ie, M as G, I as se, C as le, ai as ue, T as q, m as B, X as p, p as s, J as u, W as g, aa as M, aj as he, af as U, ap as Q, ar as we, ac as de, aU as ye, t as _, Q as Se, D as W, ak as ke, al as Ie, o as C, ad as Re, aE as Te, aV as Ce, ae as Z} from "./common.modules-0de98d5d.js";
import {P as Oe, V as Ue, c as X, S as Pe, E as qe, b as Le, d as Ge} from "./page-login-8b5ccc43.js";
import {v as z, a as ge} from "./page-home-82cc60cd.js";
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
const He = w => (ke("data-v-e26f70e7"),
w = w(),
Ie(),
w)
  , je = ["onKeydown"]
  , Je = {
    class: "tip"
}
  , Ke = {
    key: 0,
    class: "red"
}
  , Ze = {
    key: 1,
    class: "red"
}
  , ze = {
    class: "register__container-tip"
}
  , Qe = He( () => s("div", {
    class: "tipbg"
}, null, -1))
  , We = {
    class: "register__container-tips"
}
  , Xe = {
    class: "register__container-invitation"
}
  , Ye = {
    class: "register__container-invitation__label"
}
  , et = {
    class: "register__container-invitation__input"
}
  , tt = ["placeholder", "disabled"]
  , st = {
    class: "register__container-remember"
}
  , at = {
    class: "register__container-button"
}
  , rt = {
    class: "account"
}
  , ot = {
    class: "loginin"
}
  , nt = ne({
    __name: "Register",
    props: {
        registerData: {
            type: Object,
            required: !0
        }
    },
    setup(w, {expose: N}) {
        const k = w
          , {t: e} = be()
          , c = Ee()
          , o = ae()
          , n = m(!1)
          , t = m({
            number: "",
            numberType: o.rPwdForm.numberType,
            smsvcode: "",
            password: "",
            rePassword: "",
            invitecode: "",
            registerType: "mobile"
        })
          , I = m("register");
        t.value.number = "",
        sessionStorage.getItem("register_a") && (t.value = JSON.parse(sessionStorage.getItem("register_a") || ""),
        sessionStorage.setItem("register_a", ""));
        const R = ie()
          , T = m(!1)
          , i = m(!1)
          , f = G( () => {
            var r, a, h;
            return !!((r = R.currentRoute.value.query) != null && r.invitationCode || (h = (a = R.currentRoute.value.query) == null ? void 0 : a.r_code) != null && h.toString() || sessionStorage.getItem("invitecode"))
        }
        )
          , y = G( () => k.registerData.isInvitecode == "1" ? e("plsEnterInvitationCode") : e("notNecessary"))
          , P = c.isOpenRegisterPhoneFirstZeroSwitch;
        se( () => t.value.number, r => {
            o.setCountDown(0)
        }
        , {
            flush: "post"
        }),
        se( () => o.rPwdForm.numberType, r => {
            !t.value.numberType && (t.value.numberType = r)
        }
        , {
            flush: "post"
        });
        function E() {
            R.push({
                name: "login"
            })
        }
        const A = async () => {
            if (!ve(t.value.numberType, t.value.number.trim().length))
                return o.setCountDown(0),
                _({
                    message: e("wrongTel"),
                    wordBreak: "break-word"
                });
            await H(Me({
                phone: t.value.numberType.replace("+", "") + t.value.number,
                codeType: me.Registr
            })) ? Se(e("sendSuccess")) : setTimeout( () => {
                o.setCountDown(0)
            }
            , 500)
        }
          , V = G( () => {
            var F;
            let r = e("regTip2").match(/\d+/);
            "" + t.value.numberType;
            const a = (F = c.getAreaPhoneLenList.find(v => (v == null ? void 0 : v.area) == "+" + t.value.numberType)) == null ? void 0 : F.len;
            let h = 9;
            return (a == null ? void 0 : a.indexOf("-")) != -1 ? h = a == null ? void 0 : a.toString().split("-")[0] : h = a,
            r ? r[0].substr(0, h) : ""
        }
        )
          , x = r => {
            const a = r.target;
            a.value = a.value.replace(/[\s\n\t\r]/g, "")
        }
          , S = async () => {
            if (!ve(t.value.numberType, t.value.number.trim().length))
                return _({
                    message: e("wrongTel"),
                    wordBreak: "break-word"
                });
            if (t.value.number.charAt(0) === "0" && c.isOpenRegisterPhoneFirstZeroSwitch)
                return _({
                    message: e("registerNumberTip"),
                    wordBreak: "break-word"
                });
            if (k.registerData.registerMobileState !== "1")
                return _({
                    message: e("registerClose"),
                    wordBreak: "break-word"
                });
            if (!t.value.number.trim() || T.value) {
                T.value = !0;
                return
            }
            if (k.registerData.isOpenRegisterSMS !== "0")
                if (t.value.smsvcode.trim()) {
                    if (t.value.smsvcode.trim().length != 6)
                        return _({
                            message: e("verifyCode6Digits"),
                            wordBreak: "break-word"
                        })
                } else
                    return _({
                        message: e("registerTip1"),
                        wordBreak: "break-word"
                    });
            if (!t.value.password.trim())
                return _({
                    message: e("registerTip2"),
                    wordBreak: "break-word"
                });
            if (!z.passReg3.test(t.value.password)) {
                n.value = !0;
                return
            }
            if (!t.value.rePassword.trim())
                return _({
                    message: e("registerTip3"),
                    wordBreak: "break-word"
                });
            if (t.value.rePassword !== t.value.password) {
                i.value = !0;
                return
            } else
                i.value = !1;
            if (!o.userForm.termAndPolicy)
                return _({
                    message: e("registerDesc1"),
                    wordBreak: "break-word"
                });
            k.registerData.hasRegisterCaptcha === "1" ? b() : O("")
        }
          , j = r => {
            t.value.numberType = r
        }
          , J = r => {
            t.value.number = r
        }
          , K = () => {
            Ce("toPath", "ResetPassword"),
            R.push({
                name: "About-AboutDetail"
            })
        }
          , l = m()
          , d = m("")
          , {setLoading: D} = $e()
          , O = async r => {
            W(async () => {
                D(!0),
                l.value.startRequestVerify();
                const {number: a, numberType: h, smsvcode: F, password: v, invitecode: L} = t.value;
                let Y = {
                    username: h.replace("+", "") + a,
                    smsvcode: F,
                    registerType: t.value.registerType,
                    pwd: v,
                    invitecode: L,
                    domainurl: window.location.hostname,
                    phonetype: pe(),
                    captchaId: d.value,
                    track: r,
                    deviceId: localStorage.getItem("arvId") || ""
                };
                o.register(Y).then(async $ => {
                    var ce;
                    if ($) {
                        D(!1);
                        const De = re()
                          , {token: ee, tokenHeader: Fe} = $ == null ? void 0 : $.data;
                        De.setToken(ee),
                        localStorage.setItem("tokenHeader", Fe),
                        localStorage.setItem("numberType", o.getUserForm.numberType),
                        localStorage.setItem("number", o.userForm.number),
                        R.replace("/"),
                        await o.getUserInfo({
                            signature: ee
                        });
                        const te = await o.getUserInfo({
                            signature: ee
                        })
                          , {onTriggerRegister: Be} = fe();
                        Be((ce = te == null ? void 0 : te.data) == null ? void 0 : ce.userId)
                    }
                }
                ).catch($ => {}
                ).finally( () => {
                    var $;
                    D(!1),
                    ($ = l.value) == null || $.setShowHiden(!1)
                }
                )
            }
            )
        }
          , b = async () => {
            W(async () => {
                l.value.startRequestGenerate();
                const r = await H(_e());
                r ? (d.value = r.data.captchaId,
                l.value.endRequestGenerate(r.data.backgroundImage, r.data.sliderImage)) : l.value.endRequestGenerate(null, null)
            }
            )
        }
        ;
        return le( () => {
            var a, h;
            o.setCountDown(0);
            const r = ((a = R.currentRoute.value.query.invitationCode) == null ? void 0 : a.toString()) || ((h = R.currentRoute.value.query.r_code) == null ? void 0 : h.toString()) || sessionStorage.getItem("invitecode") || "";
            r && (t.value.invitecode = r,
            sessionStorage.setItem("invitecode", r)),
            o.getIp()
        }
        ),
        ue( (r, a) => {
            r.name == "About-AboutDetail" ? sessionStorage.setItem("register_a", JSON.stringify(t.value)) : sessionStorage.setItem("register_a", "")
        }
        ),
        N({
            showPhoneValidate: T
        }),
        (r, a) => {
            const h = q("svg-icon")
              , F = q("van-checkbox");
            return C(),
            B("div", {
                class: "register__container",
                onKeydown: ye(S, ["enter"])
            }, [p(Oe, {
                "show-validate": T.value,
                "onUpdate:showValidate": a[0] || (a[0] = v => T.value = v),
                number: t.value.number,
                "onUpdate:number": a[1] || (a[1] = v => t.value.number = v),
                "number-type": t.value.numberType,
                type: I.value,
                onChangeT: j,
                onChangeN: J,
                typeP: "register"
            }, null, 8, ["show-validate", "number", "number-type", "type"]), s("div", Je, [u(P) ? (C(),
            B("span", Ke, g(u(e)("regTip1")), 1)) : M("v-if", !0), u(P) ? (C(),
            B("p", Ze, g(V.value), 1)) : M("v-if", !0)]), r.registerData.isOpenRegisterSMS !== "0" ? (C(),
            he(Ue, {
                key: 0,
                value: t.value.smsvcode,
                "onUpdate:value": a[2] || (a[2] = v => t.value.smsvcode = v),
                sendFunc: A,
                number: t.value.number,
                numberType: t.value.numberType
            }, null, 8, ["value", "number", "numberType"])) : M("v-if", !0), p(X, {
                value: t.value.password,
                "onUpdate:value": a[3] || (a[3] = v => t.value.password = v),
                label: u(e)("setPsw")
            }, null, 8, ["value", "label"]), U(s("div", ze, [Qe, s("span", null, g(u(e)("pswRule")), 1)], 512), [[Q, n.value]]), p(X, {
                value: t.value.rePassword,
                "onUpdate:value": a[4] || (a[4] = v => t.value.rePassword = v),
                label: u(e)("comfirmPsw")
            }, null, 8, ["value", "label"]), U(s("div", We, [s("span", null, g(u(e)("unmatchedInput")), 1)], 512), [[Q, i.value]]), s("div", Xe, [s("div", Ye, [p(h, {
                name: "invitation"
            }), s("span", null, g(u(e)("invitationCode")), 1)]), s("div", et, [U(s("input", {
                type: "text",
                "auto-complete": "new-password",
                autocomplete: "off",
                name: "userNumber",
                "onUpdate:modelValue": a[5] || (a[5] = v => t.value.invitecode = v),
                placeholder: y.value,
                disabled: f.value,
                maxlength: "20",
                onInput: x
            }, null, 40, tt), [[we, t.value.invitecode, void 0, {
                trim: !0
            }]])])]), s("div", st, [p(F, {
                modelValue: u(o).userForm.termAndPolicy,
                "onUpdate:modelValue": a[7] || (a[7] = v => u(o).userForm.termAndPolicy = v)
            }, {
                default: de( () => [Re(g(u(e)("readNagree")) + " ", 1), s("span", {
                    onClick: a[6] || (a[6] = Te(v => K(), ["stop"]))
                }, g(u(e)("desPrivacy")), 1)]),
                _: 1
            }, 8, ["modelValue"])]), s("div", at, [s("button", {
                onClick: S
            }, g(u(e)("register")), 1), s("button", {
                class: "login",
                onClick: E
            }, [s("div", rt, g(u(e)("iHaveAcount")), 1), s("div", ot, g(u(e)("goLogin")), 1)])]), p(Pe, {
                ref_key: "captchaRef",
                ref: l,
                "refresh-color": "#FFFFFF",
                "show-refresh": !0,
                onFinish: O,
                onRefresh: b
            }, null, 512)], 40, je)
        }
    }
});
const it = oe(nt, [["__scopeId", "data-v-e26f70e7"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/Login/Register.vue"]])
  , lt = w => (ke("data-v-1679e191"),
w = w(),
Ie(),
w)
  , ut = ["onKeydown"]
  , dt = {
    class: "register__container-tip"
}
  , ct = lt( () => s("div", {
    class: "tipbg"
}, null, -1))
  , vt = {
    class: "register__container-tips"
}
  , gt = {
    class: "register__container-invitation"
}
  , mt = {
    class: "register__container-invitation__label"
}
  , pt = {
    class: "register__container-invitation__input"
}
  , _t = ["placeholder", "disabled"]
  , ft = {
    class: "register__container-remember"
}
  , bt = {
    class: "register__container-button"
}
  , ht = {
    class: "account"
}
  , wt = {
    class: "loginin"
}
  , yt = ne({
    __name: "EmailRegister",
    props: {
        registerData: {
            type: Object,
            required: !0
        }
    },
    setup(w, {expose: N}) {
        const k = w
          , {t: e} = be()
          , c = m(!1)
          , o = ae()
          , n = m({
            smsvcode: "",
            password: "",
            rePassword: "",
            invitecode: "",
            email: "",
            registerType: "email"
        })
          , t = m("register");
        sessionStorage.getItem("register") && (n.value = JSON.parse(sessionStorage.getItem("register") || ""),
        sessionStorage.setItem("register", ""));
        const I = ie()
          , R = m(!1)
          , T = m(!1)
          , i = G( () => {
            var l;
            return !!((l = I.currentRoute.value.query) != null && l.invitationCode)
        }
        )
          , f = G( () => k.registerData.isInvitecode == "1" ? e("plsEnterInvitationCode") : e("notNecessary"));
        se( () => n.value.email, l => {
            o.setCountDown(0)
        }
        , {
            flush: "post"
        });
        function y() {
            I.push({
                name: "login"
            })
        }
        const P = async () => {
            if (!z.email1.test(n.value.email))
                return o.setCountEmailDown(0),
                _({
                    message: e(ge.email),
                    wordBreak: "break-word"
                });
            await H(Ae({
                email: n.value.email,
                emailType: me.Registr
            })) ? Se(e("sendSuccess")) : o.setCountEmailDown(0)
        }
          , E = l => {
            const d = l.target;
            d.value = d.value.replace(/[\s\n\t\r]/g, "")
        }
          , A = async () => {
            if (k.registerData.registerEmailState !== "1")
                return _({
                    message: e("registerClose"),
                    wordBreak: "break-word"
                });
            if (k.registerData.isOpenRegisterEmail !== "0")
                if (n.value.smsvcode.trim()) {
                    if (n.value.smsvcode.trim().length != 6)
                        return _({
                            message: e("verifyCode6Digits"),
                            wordBreak: "break-word"
                        })
                } else
                    return _({
                        message: e("registerTip6"),
                        wordBreak: "break-word"
                    });
            if (!z.email1.test(n.value.email))
                return _({
                    message: e(ge.email),
                    wordBreak: "break-word"
                });
            if (!n.value.password.trim())
                return _({
                    message: e("registerTip2"),
                    wordBreak: "break-word"
                });
            if (!z.passReg3.test(n.value.password)) {
                c.value = !0;
                return
            }
            if (!n.value.rePassword.trim())
                return _({
                    message: e("registerTip3"),
                    wordBreak: "break-word"
                });
            if (n.value.rePassword !== n.value.password) {
                T.value = !0;
                return
            } else
                T.value = !1;
            if (!o.userForm.termAndPolicy)
                return _({
                    message: e("registerDesc1"),
                    wordBreak: "break-word"
                });
            k.registerData.hasRegisterCaptcha === "1" ? K() : J("")
        }
          , V = l => {
            n.value.email = l
        }
          , x = () => {
            Ce("toPath", "ResetPassword"),
            I.push({
                name: "About-AboutDetail"
            })
        }
          , S = m()
          , j = m("")
          , J = async l => {
            W(async () => {
                S.value.startRequestVerify();
                const {smsvcode: d, password: D, invitecode: O} = n.value;
                let b = {
                    username: n.value.email,
                    smsvcode: d,
                    registerType: n.value.registerType,
                    pwd: D,
                    invitecode: O,
                    domainurl: window.location.hostname,
                    phonetype: pe(),
                    captchaId: j.value,
                    track: l,
                    deviceId: localStorage.getItem("arvId") || ""
                };
                o.register(b).then(async r => {
                    var a;
                    if (r) {
                        const h = re()
                          , {token: F, tokenHeader: v} = r == null ? void 0 : r.data;
                        h.setToken(F),
                        localStorage.setItem("tokenHeader", v),
                        localStorage.setItem("numberType", o.getUserForm.numberType),
                        localStorage.setItem("number", o.userForm.number),
                        I.replace("/");
                        const L = await o.getUserInfo({
                            signature: F
                        })
                          , {onTriggerRegister: Y} = fe();
                        Y((a = L == null ? void 0 : L.data) == null ? void 0 : a.userId)
                    }
                }
                ).catch(r => {}
                ).finally( () => {
                    S.value.setShowHiden(!1)
                }
                )
            }
            )
        }
          , K = async () => {
            W(async () => {
                S.value.startRequestGenerate();
                const l = await H(_e());
                l ? (j.value = l.data.captchaId,
                S.value.endRequestGenerate(l.data.backgroundImage, l.data.sliderImage)) : S.value.endRequestGenerate(null, null)
            }
            )
        }
        ;
        return le( () => {
            var d, D;
            o.setCountEmailDown(0);
            const l = ((d = I.currentRoute.value.query.invitationCode) == null ? void 0 : d.toString()) || ((D = I.currentRoute.value.query.r_code) == null ? void 0 : D.toString()) || sessionStorage.getItem("invitecode") || "";
            l && (n.value.invitecode = l)
        }
        ),
        ue( (l, d) => {
            l.name == "About-AboutDetail" ? sessionStorage.setItem("register", JSON.stringify(n.value)) : sessionStorage.setItem("register", "")
        }
        ),
        N({
            showPhoneValidate: R
        }),
        (l, d) => {
            const D = q("svg-icon")
              , O = q("van-checkbox");
            return C(),
            B("div", {
                class: "register__container",
                onKeydown: ye(A, ["enter"])
            }, [p(qe, {
                ref: "email",
                type: t.value,
                email: n.value.email,
                onChangeN: V
            }, null, 8, ["type", "email"]), l.registerData.isOpenRegisterEmail !== "0" ? (C(),
            he(Le, {
                key: 0,
                value: n.value.smsvcode,
                "onUpdate:value": d[0] || (d[0] = b => n.value.smsvcode = b),
                sendFunc: P,
                email: n.value.email
            }, null, 8, ["value", "email"])) : M("v-if", !0), p(X, {
                value: n.value.password,
                "onUpdate:value": d[1] || (d[1] = b => n.value.password = b),
                label: u(e)("setPsw")
            }, null, 8, ["value", "label"]), U(s("div", dt, [ct, s("span", null, g(u(e)("pswRule")), 1)], 512), [[Q, c.value]]), p(X, {
                value: n.value.rePassword,
                "onUpdate:value": d[2] || (d[2] = b => n.value.rePassword = b),
                label: u(e)("comfirmPsw")
            }, null, 8, ["value", "label"]), U(s("div", vt, [s("span", null, g(u(e)("unmatchedInput")), 1)], 512), [[Q, T.value]]), s("div", gt, [s("div", mt, [p(D, {
                name: "invitation"
            }), s("span", null, g(u(e)("invitationCode")), 1)]), s("div", pt, [U(s("input", {
                type: "text",
                "auto-complete": "new-password",
                autocomplete: "off",
                name: "userNumber",
                "onUpdate:modelValue": d[3] || (d[3] = b => n.value.invitecode = b),
                placeholder: f.value,
                disabled: i.value,
                maxlength: "20",
                onInput: E
            }, null, 40, _t), [[we, n.value.invitecode, void 0, {
                trim: !0
            }]])])]), s("div", ft, [p(O, {
                modelValue: u(o).userForm.termAndPolicy,
                "onUpdate:modelValue": d[5] || (d[5] = b => u(o).userForm.termAndPolicy = b)
            }, {
                default: de( () => [Re(g(u(e)("readNagree")) + " ", 1), s("span", {
                    onClick: d[4] || (d[4] = Te(b => x(), ["stop"]))
                }, g(u(e)("desPrivacy")), 1)]),
                _: 1
            }, 8, ["modelValue"])]), s("div", bt, [s("button", {
                onClick: A
            }, g(u(e)("register")), 1), s("button", {
                class: "login",
                onClick: y
            }, [s("div", ht, g(u(e)("iHaveAcount")), 1), s("div", wt, g(u(e)("goLogin")), 1)])]), p(Pe, {
                ref_key: "captchaRef",
                ref: S,
                "refresh-color": "#FFFFFF",
                "show-refresh": !0,
                onFinish: J,
                onRefresh: K
            }, null, 512)], 40, ut)
        }
    }
});
const St = oe(yt, [["__scopeId", "data-v-1679e191"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/components/Login/EmailRegister.vue"]])
  , kt = {
    class: "resgister__C"
}
  , It = {
    class: "resgister__C-heading"
}
  , Rt = {
    class: "resgister__C-heading__title"
}
  , Tt = {
    class: "resgister__C-heading__subTitle"
}
  , Ct = {
    class: "login_container-tab"
}
  , Pt = {
    class: "resgister__C-form"
}
  , Dt = ne({
    __name: "index",
    setup(w) {
        const {openAll: N} = Ne()
          , k = re()
          , e = ae();
        m("");
        const c = m({
            isRegisterState: "1",
            SMSstate: "0",
            registerStateMsg: "",
            hasRegisterCaptcha: "0",
            registerEmailState: "0",
            registerMobileState: "0",
            isOpenRegisterSMS: "0",
            isOpenRegisterEmail: "0",
            isInvitecode: "0"
        })
          , o = m("phone")
          , n = ie();
        k.token && n.push({
            name: "home"
        });
        const t = i => {
            o.value = i
        }
        ;
        ue( (i, f, y) => {
            y(),
            i.name === "home" && N()
        }
        );
        const I = m();
        function R() {
            n.push({
                name: "home"
            })
        }
        async function T() {
            var f, y, P, E, A, V, x, S;
            const i = await H(xe());
            i && (c.value.isRegisterState = i.data.registerState,
            c.value.registerStateMsg = i.data.registerStateMsg,
            c.value.registerEmailState = i.data.registerEmailState,
            c.value.registerMobileState = (f = i.data) == null ? void 0 : f.registerMobileState,
            c.value.isOpenRegisterSMS = (y = i.data) == null ? void 0 : y.isOpenRegisterSMS,
            c.value.isOpenRegisterEmail = (P = i.data) == null ? void 0 : P.isOpenRegisterEmail,
            c.value.hasRegisterCaptcha = i.data.isOpenRegisterCaptcha,
            c.value.isInvitecode = (E = i.data) == null ? void 0 : E.isInvitecode,
            e.setTermAndPolicy(((A = i.data) == null ? void 0 : A.registerPrivacyChecked) === "1"),
            Number(i.data.registerEmailState) + Number((V = i.data) == null ? void 0 : V.registerMobileState) == 0 ? (((x = i.data) == null ? void 0 : x.isOpenRegisterSMS) !== "1" && (o.value = "email"),
            n.push({
                name: "login"
            })) : (c.value.registerSMSState = i.data.registerSMSState,
            c.value.registerEmailState !== "0" && ((S = i.data) == null ? void 0 : S.registerMobileState) == "0" && (o.value = "email")))
        }
        return T(),
        le(async () => {
            const {default: i} = await Ve( () => import("./chunk.fingerprintjs-7d47fc3b.js"), ["assets/js/chunk.fingerprintjs-7d47fc3b.js", "assets/js/common.modules-0de98d5d.js", "assets/js/chunk.lottie-f373a777.js", "assets/css/common-8abe0886.css"]);
            localStorage.getItem("arvId") || i.load().then(f => {
                f.get().then(y => {
                    localStorage.setItem("arvId", y.visitorId)
                }
                )
            }
            ).catch(f => {
                console.error("Error generating fingerprint:", f)
            }
            )
        }
        ),
        (i, f) => {
            const y = q("NavBar")
              , P = q("svg-icon");
            return C(),
            B("div", kt, [p(y, {
                onClickLeft: R,
                leftArrow: !0,
                headLogo: !0,
                class: "main"
            }, {
                right: de( () => [p(Ge)]),
                _: 1
            }), s("div", It, [s("h1", Rt, g(i.$t("register")), 1), s("div", Tt, [s("span", null, g(i.$t("registerbyphoneoremail")), 1)])]), s("div", Ct, [c.value.registerMobileState != "0" ? (C(),
            B("div", {
                key: 0,
                class: Z(["tab", [o.value == "phone" ? "active" : ""]]),
                onClick: f[0] || (f[0] = E => t("phone"))
            }, [p(P, {
                name: "phone"
            }), s("div", null, g(i.$t("phoneregister")), 1)], 2)) : M("v-if", !0), c.value.registerEmailState != "0" ? (C(),
            B("div", {
                key: 1,
                class: Z(["tab", [o.value == "email" ? "active" : ""]]),
                onClick: f[1] || (f[1] = E => t("email"))
            }, [p(P, {
                name: "email"
            }), s("div", null, g(i.$t("emailregister")), 1)], 2)) : M("v-if", !0)]), s("div", Pt, [c.value.registerMobileState != "0" ? (C(),
            B("div", {
                key: 0,
                class: Z(["tab-content", [o.value == "phone" ? "activecontent" : ""]])
            }, [p(it, {
                ref_key: "register",
                ref: I,
                registerData: c.value
            }, null, 8, ["registerData"])], 2)) : M("v-if", !0), c.value.registerEmailState != "0" ? (C(),
            B("div", {
                key: 1,
                class: Z(["tab-content", [o.value == "email" ? "activecontent" : ""]])
            }, [p(St, {
                ref_key: "register",
                ref: I,
                registerData: c.value
            }, null, 8, ["registerData"])], 2)) : M("v-if", !0)])])
        }
    }
});
const Vt = oe(Dt, [["__scopeId", "data-v-4752d5f1"], ["__file", "/usr/local/jenkins-prod/workspace/ar014-india-lottery7/src/views/register/index.vue"]]);
export {Vt as default};
//# sourceMappingURL=page-register-66e1f891.js.map
