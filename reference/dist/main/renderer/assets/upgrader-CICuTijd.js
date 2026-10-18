import { a4 as i } from "./tailwind-DQtP6n5j.js";
import { e as r } from "./mitt-Jadc1If9.js";
var n = ((o) => (
  (o.NewVersionModal = "new-version-modal"),
  (o.NewVersion = "new-version"),
  (o.NewVersionStart = "new-version-start"),
  (o.FixUpgrader = "fix-upgrader"),
  o
))(n || {});
const a = async (o) => {
    window.infras.window.registerWindowMethod(n.NewVersionModal, (e) => {
      o(e[0]);
    });
  },
  t = async (o) => {
    window.infras.window.invokeWindowMethod(i.Main, n.NewVersionModal, [o]);
  },
  d = async (o) => {
    r.emit(n.NewVersion, { data: o });
  },
  c = async (o) => {
    window.infras.window.registerWindowMethod(n.NewVersionStart, () => {
      o();
    });
  },
  M = async () => {
    window.infras.window.invokeWindowMethod(i.Main, n.NewVersionStart);
  },
  N = async (o) => {
    window.infras.window.registerWindowMethod(n.FixUpgrader, () => {
      o();
    });
  },
  V = async () => {
    window.infras.window.invokeWindowMethod(i.Main, n.FixUpgrader);
  };
export { n as I, d as a, a as b, N as c, M as d, V as f, c as o, t as s };
