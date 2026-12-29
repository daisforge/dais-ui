"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var createGlobalCss_exports = {};
__export(createGlobalCss_exports, {
  createGlobalCss: () => createGlobalCss
});
module.exports = __toCommonJS(createGlobalCss_exports);
var React = __toESM(require("react"), 1);
const mounted = [];
let nextOrder = 0;
const insert = (slot) => {
  const index = mounted.findIndex(({ order }) => order > slot.order);
  const before = index === -1 ? void 0 : mounted[index];
  const last = mounted[mounted.length - 1];
  if (before) before.element.before(slot.element);
  else if (last) last.element.after(slot.element);
  else document.head.append(slot.element);
  mounted.splice(index === -1 ? mounted.length : index, 0, slot);
};
const remove = (slot) => {
  const index = mounted.indexOf(slot);
  if (index !== -1) mounted.splice(index, 1);
  slot.element.remove();
};
const useInsertionEffectOrFallback = React[`useInsertion${"Effect"}`] ?? (typeof document === "undefined" ? () => void 0 : React.useLayoutEffect);
const createGlobalCss = (getCss, displayName) => {
  let order;
  const GlobalCss = (props) => {
    const css = typeof getCss === "string" ? getCss : getCss(props);
    useInsertionEffectOrFallback(() => {
      if (!css) return void 0;
      order ??= nextOrder++;
      const element = document.createElement("style");
      element.setAttribute("data-global-css", displayName);
      element.textContent = css;
      const slot = { order, element };
      insert(slot);
      return () => remove(slot);
    }, [css]);
    return null;
  };
  GlobalCss.displayName = displayName;
  return GlobalCss;
};
