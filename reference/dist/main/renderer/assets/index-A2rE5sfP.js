import { m as d, z as e, f as M, U as ye, O as ke } from "./tailwind-DQtP6n5j.js";
import { i as De } from "./window-BSEMtA91.js";
import { W as Ie } from "./index-BbZvsS9U.js";
import { D as b, c as S } from "./configs-4OMm7zpv.js";
import { E as F, l as ie, T as ae, a5 as Fe } from "./mitt-Jadc1If9.js";
import { D as Ne, x as Te, a as ve, g as we } from "./service-cQURVrXX.js";
import { T as je, x as Me, a as Ce, g as be } from "./thin-client-service-DuF0pnVc.js";
import { l as H } from "./icon-light-loading-CcTsF_3N.js";
import { S as _e } from "./index-WCnLFWUe.js";
import { S as Pe } from "./index-CpGumliM.js";
import { P as Re } from "./progress-0EHr7VZK.js";
/* empty css              */ import "./index-CzrgshKH.js";
import "./thin-client-dnf-KKRpFLK5.js";
import "./index-DNT89nIR.js";
import "./index-7zMq70QV.js";
import "./useVariants-BQ3E5JMd.js";
const ze = "gameMigration__k6QFK",
  Ee = "diskItem__M5cGj",
  Ge = "isTitle__Q5qID",
  Le = "isDisabled__ZLYsC",
  Oe = "iconDisk__8Lob-",
  We = "diskInfo__miURa",
  Be = "isSSD__KJCKM",
  Ae = "isHDD__mP-ON",
  Ke = "isOther__A3Sp0",
  Ue = "diskName__eZL58",
  He = "diskInfoText__7QZVk",
  Ve = "infoTitle__-eW9I",
  $e = "isError__sW1g4",
  Je = "selectWapper__P-5hT",
  Qe = "selectBox__t--1v",
  Ze = "diskLoadingImg__xwg8I",
  qe = "refreshing__hwRMq",
  Ye = "selectDropdown__vu6G-",
  Xe = "isSelectSameDisk__WBYzv",
  o = {
    gameMigration: ze,
    diskItem: Ee,
    isTitle: Ge,
    isDisabled: Le,
    iconDisk: Oe,
    diskInfo: We,
    isSSD: Be,
    isHDD: Ae,
    isOther: Ke,
    diskName: Ue,
    diskInfoText: He,
    infoTitle: Ve,
    isError: $e,
    selectWapper: Je,
    selectBox: Qe,
    diskLoadingImg: Ze,
    refreshing: qe,
    selectDropdown: Ye,
    isSelectSameDisk: Xe,
  },
  et = "" + new URL("icon-select-custom-arrow-mDcT9VR0.png", import.meta.url).href,
  ne = { getStorageInfo: we, startMigrate: ve, cancelMigrate: Te, getServiceManager: (a) => Ne.getInstance(a) },
  tt = { getStorageInfo: be, startMigrate: Ce, cancelMigrate: Me, getServiceManager: (a) => je.getInstance(a) },
  K = (a) =>
    [
      S.MigrateSameSourceTarget,
      S.MigrateFailed,
      S.MigrateTargetMustBeDir,
      S.MigrateTargetNotEmpty,
      S.CreateTargetDirFailed,
      S.MigrateTaskFailed,
      S.ScanMigrateTasksFailed,
    ].includes(a),
  st = async (a, n) => {
    const c = ie(a);
    return (n ?? (await window.modules.game.getGameList())).find((g) => ie(g.identify) === c)?.group?.key ===
      ye.ThinClient
      ? tt
      : ne;
  },
  it = ({ gameKey: a, loadingMap: n, children: c, unit: p = "GB", className: s }) =>
    n?.get(a) === !0
      ? e.jsxs("span", {
          className: M("inline-flex items-center gap-[2px]", s),
          children: [e.jsx("img", { className: "h-[1em] w-auto", src: H, alt: "loading..." }), p],
        })
      : e.jsx(e.Fragment, { children: c }),
  Nt = () => {
    const [a, n] = d.useState([]),
      [c, p] = d.useState({ path: "", diskType: "UNKNOWN" }),
      [s, g] = d.useState({ type: "select" }),
      [N, C] = d.useState({}),
      _ = d.useRef(!1),
      [P, V] = d.useState(!1),
      [ce, $] = d.useState(!1),
      [le, R] = d.useState(!1),
      [z, J] = d.useState(!1),
      Q = d.useRef(!1),
      k = d.useRef(null),
      D = d.useRef(ne),
      Z = d.useRef(void 0),
      E = d.useRef(""),
      G = s.type === "select" && c.path === y(N.installPath ?? ""),
      q = s.progressInfo?.percent ?? 0,
      L = q >= 100;
    d.useEffect(() => {
      de();
    }, []);
    const de = async () => {
        V(!0);
        try {
          const t = await at();
          ((k.current = t), (D.current = await st(t)));
          const i = oe("gameSize");
          (i && (Z.current = Number(i)), await Promise.all([Y(), ge()]));
        } catch (t) {
          (console.error("[游戏迁移] 初始化失败:", t), g({ type: "error", errMsg: "初始化失败，请重试" }));
        } finally {
          V(!1);
        }
      },
      Y = async () => {
        (R(!0), J(!0));
        try {
          const t = k.current,
            i = await D.current.getStorageInfo(["installPath", "diskType"], t),
            l = await window.utils.systemInfo.getDiskInfo(),
            f = y(i.installPath ?? ""),
            v = l.filter((r) => y(r.mountPoint) !== f),
            m = v.map((r) => {
              const x = r.available * 1024,
                u = r.size * 1024,
                h = y(r.mountPoint);
              return {
                infoTitle: "剩余空间",
                infoError: !1,
                diskType: r.diskType,
                diskName: U(r.diskType, r.mountPoint),
                diskInfo: `${F(x)} / ${F(u)}`,
                value: h,
                disabled: !1,
              };
            });
          n(m);
          const I = (r, x) => {
              const u = r.filter((j) => !j.disabled);
              if (u.length === 0) return;
              const h = u.filter((j) => j.diskType === "SSD");
              return (h.length > 0 ? h : u).sort((j, he) => {
                const te = x.find((A) => y(A.mountPoint) === j.value),
                  se = x.find((A) => y(A.mountPoint) === he.value),
                  Se = te ? te.available : 0;
                return (se ? se.available : 0) - Se;
              })[0];
            },
            O = I(m, v);
          (p(O ? { path: O.value, diskType: O.diskType } : { path: "", diskType: "UNKNOWN" }),
            C((r) => ({ ...r, installPath: i.installPath, diskType: i.diskType })),
            R(!1));
          let w = Z.current;
          (w === void 0 || w <= 0) && (w = (await D.current.getStorageInfo(["gameSize"], t)).gameSize);
          const W = m.map((r) => {
            const x = v.find((ee) => y(ee.mountPoint) === r.value);
            if (!x) return r;
            const u = x.available * 1024,
              h = rt(u, w);
            return { ...r, infoTitle: h ? "剩余空间" : "空间不足", infoError: !h, disabled: !h };
          });
          (n(W), C((r) => ({ ...r, gameSize: w })), (Q.current = !0));
          const B = I(W, v);
          p((r) =>
            W.find((u) => u.value === r.path && !u.disabled) ? r : B ? { path: B.value, diskType: B.diskType } : r,
          );
        } catch (t) {
          console.error("[游戏迁移] refreshDiskInfo 失败:", t);
        } finally {
          (R(!1), J(!1));
        }
      },
      ge = async () => {
        const t = await D.current.getServiceManager(k.current),
          i = {
            onMigrateProgress: async (l) => {
              _.current || g((f) => ({ ...(f.type === "migrating" ? f : { type: "migrating" }), progressInfo: l }));
            },
            onMigrateResult: async (l) => {
              if ((console.log("[游戏迁移结果]:", l, JSON.stringify(l)), l.code === b.ErrCancelMigrate)) {
                (await Y(), g({ type: "select" }));
                return;
              }
              if (l.code !== b.Success) {
                const f = K(l.codeDesc);
                g({
                  type: "error",
                  errMsg: l.codeDesc,
                  errCode: l.code || l.thirdCode,
                  targetPath: f ? E.current : void 0,
                });
                return;
              }
              g({ type: "completed" });
            },
          };
        t.setListener(i);
      },
      X = (t) => a.find((i) => i.value === t),
      fe = d.useMemo(
        () =>
          a.map((t) => ({
            label:
              t.value === c.path
                ? e.jsx(re, {
                    infoTitle: t.infoTitle,
                    diskType: t.diskType,
                    diskName: t.diskName,
                    diskInfo: t.diskInfo,
                    itemType: "title",
                    infoError: t.infoError,
                    disabled: t.disabled,
                  })
                : t.diskName,
            value: t.value,
            disabled: t.disabled,
          })),
        [c, a],
      ),
      me = (t) => {
        const i = X(t);
        i && p({ path: i.value, diskType: i.diskType });
      },
      pe = (t) => {},
      ue = async () => {
        ($(!0), g({ type: "migrating" }), (_.current = !1));
        const t = k.current,
          i = await ke(),
          l = i.getLauncherConfig();
        let f = ae(c.path, l.launcherInstallPathSuffix, "Game");
        if (i.isCollection()) {
          const I = i.getGameConfig(t).gameName;
          f = ae(f, I);
        }
        E.current = f;
        const m = await D.current.startMigrate(f, t);
        if ((console.log("[游戏迁移] start result:", m, JSON.stringify(m)), $(!1), m.code !== b.Success)) {
          const I = K(m.codeDesc);
          g({ type: "error", errMsg: m.codeDesc, errCode: m.code || m.thirdCode, targetPath: I ? f : void 0 });
          return;
        }
      },
      xe = async () => {
        ((_.current = !0), await Fe({ Para1: 0, Para2: F(s.progressInfo?.nowSize ?? 0) }, k.current ?? void 0));
        const t = await D.current.cancelMigrate(k.current);
        if ((console.log("[游戏迁移] cancel result:", t, JSON.stringify(t)), t.code !== b.Success)) {
          const i = K(t.codeDesc);
          g({ type: "error", errMsg: t.codeDesc, errCode: t.code || t.thirdCode, targetPath: i ? E.current : void 0 });
          return;
        }
      },
      T = async () => {
        (s.type === "migrating" && (await xe()), De());
      };
    return e.jsxs(Ie, {
      width: 720,
      height: 438,
      className: M(o.gameMigration, (P || G) && o.isSelectSameDisk),
      title:
        s.type === "select"
          ? "选择目标磁盘"
          : s.type === "migrating"
            ? "游戏迁移中"
            : s.type === "completed"
              ? "迁移完成"
              : s.type === "error"
                ? "迁移失败"
                : "选择目标磁盘",
      confirmDisabled: P || G,
      cancelDisabled: P || L,
      onModalCancel: T,
      contentClassName: "flex flex-col justify-center",
      onConfirm:
        s.type === "select"
          ? () => {
              G || ue();
            }
          : s.type === "completed"
            ? () => {
                T();
              }
            : s.type === "error"
              ? () => {
                  T();
                }
              : void 0,
      onCancel:
        s.type === "select"
          ? () => {
              T();
            }
          : s.type === "migrating"
            ? () => {
                L || T();
              }
            : void 0,
      confirmText: s.type === "select" ? "开始迁移" : s.type === "completed" || s.type === "error" ? "确定" : "",
      cancelText: s.type === "select" ? "取消" : s.type === "migrating" ? "取消迁移" : "",
      children: [
        s.type === "select" &&
          e.jsxs("div", {
            className: "flex flex-col justify-center gap-3",
            children: [
              e.jsx("p", { className: "text-[#FFFFFF] text-[20px]", children: "请选择迁移的目标磁盘" }),
              e.jsxs(_e, {
                direction: "vertical",
                size: 4,
                className: "w-full",
                children: [
                  e.jsx("div", {
                    className: o.selectWapper,
                    children: le
                      ? e.jsx("div", { className: o.refreshing, children: e.jsx("img", { src: H, alt: "loading..." }) })
                      : e.jsx(Pe, {
                          placeholder: "请选择磁盘",
                          onOpenChange: pe,
                          className: o.selectBox,
                          dropdownClassName: o.selectDropdown,
                          value: c.path,
                          onChange: me,
                          options: fe,
                          optionRender: (t) => {
                            const i = X(t.value);
                            if (!i) return e.jsx("span", { children: t.label });
                            const l = t.value === c.path && !i.disabled;
                            return e.jsx(re, {
                              infoTitle: i.infoTitle,
                              diskType: i.diskType,
                              diskName: i.diskName,
                              diskInfo: i.diskInfo,
                              itemType: l ? "selected" : "default",
                              infoError: i.infoError,
                              disabled: i.disabled || z,
                            });
                          },
                          suffixIcon: z
                            ? e.jsx("img", { className: o.diskLoadingImg, src: H, alt: "loading..." })
                            : e.jsx("img", { src: et }),
                          disabled: z,
                        }),
                  }),
                  e.jsxs("p", {
                    className: "flex items-center text-[#FFFFFF]/40 text-[14px]",
                    children: [
                      "待迁移的游戏文件共",
                      " ",
                      e.jsx("span", {
                        className: "flex items-center text-[#31afd6] mr-1!",
                        children: e.jsx(it, {
                          className: "ml-1!",
                          gameKey: "gameSize",
                          unit: "",
                          loadingMap: new Map([["gameSize", !Q.current]]),
                          children: F(N.gameSize ?? 0).slice(0, -2),
                        }),
                      }),
                      "GB",
                    ],
                  }),
                ],
              }),
            ],
          }),
        s.type === "migrating" &&
          e.jsxs("div", {
            className: "flex flex-col items-center justify-center gap-1",
            children: [
              e.jsxs("p", {
                className: "text-[#FFFFFF] text-[20px]",
                children: [
                  "迁移文件至",
                  e.jsx("span", { className: "text-[#FFFFFF] text-[20px]", children: U(c.diskType, c.path) }),
                ],
              }),
              e.jsxs("div", {
                className: "flex flex-col items-center justify-center w-full",
                children: [
                  e.jsx(Re, {
                    percent: q,
                    strokeColor: "linear-gradient(90deg, #1FA7DE 0%, #80D0C7 100%)",
                    strokeLinecap: "round",
                    trailColor: "rgba(255, 255, 255, 0.06)",
                    strokeWidth: 6,
                    showInfo: !1,
                  }),
                  ce
                    ? e.jsx("div", {
                        className: "flex w-full",
                        children: e.jsx("p", { className: "text-[#FFFFFF]/40 text-[14px]", children: "迁移准备中" }),
                      })
                    : L
                      ? e.jsx("div", {
                          className: "flex w-full",
                          children: e.jsx("p", {
                            className: "text-[#FFFFFF]/40 text-[14px]",
                            children: "即将完成，源文件清理中",
                          }),
                        })
                      : e.jsxs("div", {
                          className: "flex justify-between w-full",
                          children: [
                            e.jsxs("p", {
                              className: "text-[#FFFFFF]/40 text-[14px]",
                              children: [
                                "正在迁移文件（",
                                F(s.progressInfo?.nowSize ?? 0),
                                " /",
                                " ",
                                F(s.progressInfo?.totalSize ?? 0),
                                "）",
                              ],
                            }),
                            e.jsxs("p", {
                              className: "text-[#FFFFFF]/40 text-[14px]",
                              children: [
                                "剩余文件个数: ",
                                s.progressInfo?.nowCount ?? 0,
                                " /",
                                " ",
                                s.progressInfo?.totalCount ?? 0,
                              ],
                            }),
                          ],
                        }),
                ],
              }),
            ],
          }),
        s.type === "completed" &&
          e.jsx("div", {
            className: "flex flex-col justify-center gap-3",
            children: e.jsxs("p", {
              className: "text-[#FFFFFF] text-[18px] text-center",
              children: ["已成功迁移至 ", U(c.diskType, c.path)],
            }),
          }),
        s.type === "error" &&
          e.jsx("div", {
            className: "flex flex-col items-center justify-center gap-2",
            children: e.jsxs("p", {
              className: "text-[#FFFFFF] text-[18px] text-center leading-[1.8]",
              children: [
                "迁移失败，请重试 ",
                e.jsx("br", {}),
                "错误原因：",
                s.errMsg,
                s.targetPath && e.jsxs(e.Fragment, { children: [e.jsx("br", {}), s.targetPath] }),
                e.jsx("br", {}),
              ],
            }),
          }),
      ],
    });
  },
  re = (a) => {
    const {
      infoTitle: n,
      infoError: c,
      diskType: p,
      diskName: s,
      diskInfo: g,
      itemType: N = "default",
      disabled: C = !1,
    } = a;
    return e.jsxs("div", {
      className: M(o.diskItem, N === "selected" && o.isSelected, N === "title" && o.isTitle, C && o.isDisabled),
      children: [
        e.jsx("i", {
          className: M(o.iconDisk, p === "SSD" && o.isSSD, p === "HDD" && o.isHDD, p === "UNKNOWN" && o.isOther),
        }),
        e.jsxs("div", {
          className: o.diskInfo,
          children: [
            e.jsx("p", { className: o.diskName, children: s }),
            e.jsxs("p", {
              className: o.diskInfoText,
              children: [n && e.jsx("span", { className: M(o.infoTitle, c && o.isError), children: n }), g],
            }),
          ],
        }),
      ],
    });
  },
  oe = (a) => new URLSearchParams(window.location.search).get(a),
  at = async () => {
    const a = oe("gameIdentifyStr") || "",
      n = a ? JSON.parse(a) : (await window.modules.game.getCurrentGame()).identify;
    return (console.log("gameIdentify", n), n);
  },
  U = (a, n) => {
    switch (a) {
      case "SSD":
        return `Windows（${n}）`;
      case "HDD":
        return `NewDisk（${n}）`;
      default:
        return `新加卷（${n}）`;
    }
  };
function y(a) {
  const n = a.match(/^([a-zA-Z]):/);
  return n ? `${n[1].toUpperCase()}:` : "";
}
function rt(a, n) {
  return a >= (n || 0);
}
export { Nt as GameMigration, Nt as default };
