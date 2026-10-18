import { z as e, m as x } from "./tailwind-DQtP6n5j.js";
import { S as r } from "./index-WCnLFWUe.js";
const p = (n) => {
    const { error: i, onExit: o, onRelaunch: t, onReload: s, type: a } = n,
      l = () =>
        a === "renderer"
          ? e.jsxs(e.Fragment, {
              children: [
                e.jsx("div", {
                  onClick: s,
                  className:
                    "[-webkit-app-region:no-drag] text-[20px]  w-[176px] h-[48px] flex justify-center items-center border-[2px] border-[#484B4D] rounded-[4px] cursor-pointer text-[#C7C7C7] hover:text-[#FFFFFF] hover:border-white/16 hover:transition-all hover:duration-300",
                  children: "返回首页",
                }),
                e.jsx("div", {
                  onClick: t,
                  className:
                    "[-webkit-app-region:no-drag] text-[20px] text-[#ffffff] w-[176px] h-[48px] flex justify-center items-center rounded-[4px] cursor-pointer bg-[#5D5F61] hover:opacity-80 hover:transition-all hover:duration-300",
                  children: "重启应用",
                }),
              ],
            })
          : e.jsxs(e.Fragment, {
              children: [
                e.jsx("div", {
                  onClick: t,
                  className:
                    "[-webkit-app-region:no-drag] text-[20px]  w-[176px] h-[48px] flex justify-center items-center border-[2px] border-[#484B4D] rounded-[4px] cursor-pointer text-[#C7C7C7] hover:text-[#FFFFFF] hover:border-white/16 hover:transition-all hover:duration-300",
                  children: "退出并重启",
                }),
                e.jsx("div", {
                  onClick: o,
                  className:
                    "[-webkit-app-region:no-drag] text-[20px] text-[#ffffff] w-[176px] h-[48px] flex justify-center items-center rounded-[4px] cursor-pointer bg-[#5D5F61] hover:opacity-80 hover:transition-all hover:duration-300",
                  children: "退出",
                }),
              ],
            }),
      c = i.stack || "unknown error";
    return e.jsx("div", {
      className:
        "w-screen h-screen flex justify-center items-center pt-[24px]! [-webkit-app-region:drag] bg-[#353535] relative z-1",
      children: e.jsxs(r, {
        direction: "vertical",
        size: 56,
        align: "center",
        children: [
          e.jsxs(r, {
            direction: "vertical",
            size: 32,
            align: "center",
            className: "w-full",
            children: [
              e.jsx("i", {
                className:
                  "flex w-[60px] h-[60px] bg-[url('@/renderer/frontend/games/common/assets/images/icon-crash-warn.png')] bg-cover bg-center",
              }),
              e.jsxs(r, {
                direction: "vertical",
                size: 8,
                align: "center",
                className: "text-[#FCFCFC] text-[18px] font-[600]",
                children: [
                  e.jsx("p", { children: "喔唷，应用崩溃啦～" }),
                  e.jsx("p", { children: "应用发生错误导致崩溃，您可以尝试重启应用或者联系开发者反馈错误信息" }),
                ],
              }),
              e.jsx(r, { size: 64, children: l() }),
            ],
          }),
          e.jsxs(r, {
            direction: "vertical",
            size: 16,
            className: "w-full",
            children: [
              e.jsxs("p", {
                className: "text-[20px] tracking-[0.8px]",
                children: [
                  e.jsx("span", { className: "text-[#FFFFFF]", children: "错误详情" }),
                  e.jsx("a", {
                    onClick: () => navigator.clipboard.writeText(c),
                    href: "javascript:;",
                    className:
                      "[-webkit-app-region:no-drag] !text-[#1B9AFF]  hover:text-[#1B9AFF]! cursor-pointer relative after:content-[''] after:absolute after:bottom-[-1px] after:left-0 after:right-0  after:h-[1px] after:bg-[#1B9AFF]",
                    children: "复制",
                  }),
                ],
              }),
              e.jsx("div", {
                className:
                  "[-webkit-app-region:no-drag] text-white/40 select-text text-[20px] leading-[28px] max-h-[320px] overflow-y-auto w-[1312px]",
                children: c,
              }),
            ],
          }),
        ],
      }),
    });
  },
  f = () => {
    const [n, i] = x.useState(""),
      o = () => {
        window.api.confirmQuit();
      },
      t = () => {
        window.api.relaunch();
      },
      s = () => {
        window.api.onErrorInfo((a) => {
          i(a);
        });
      };
    return (
      x.useEffect(() => {
        s();
      }, []),
      e.jsx("div", {
        className: "crash-page",
        children: e.jsx(p, { type: "main", onExit: o, onRelaunch: t, error: { stack: n } }),
      })
    );
  };
export { p as Crash, f as default };
