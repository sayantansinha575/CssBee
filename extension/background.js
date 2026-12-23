var Bt = { exports: {} }, Wn = Bt.exports, Cs;
function Vn() {
  return Cs || (Cs = 1, function(s, e) {
    (function(t, i) {
      i(s);
    })(typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : Wn, function(t) {
      if (!(globalThis.chrome && globalThis.chrome.runtime && globalThis.chrome.runtime.id))
        throw new Error("This script should only be loaded in a browser extension.");
      if (globalThis.browser && globalThis.browser.runtime && globalThis.browser.runtime.id)
        t.exports = globalThis.browser;
      else {
        const i = "The message port closed before a response was received.", r = (n) => {
          const a = {
            alarms: {
              clear: {
                minArgs: 0,
                maxArgs: 1
              },
              clearAll: {
                minArgs: 0,
                maxArgs: 0
              },
              get: {
                minArgs: 0,
                maxArgs: 1
              },
              getAll: {
                minArgs: 0,
                maxArgs: 0
              }
            },
            bookmarks: {
              create: {
                minArgs: 1,
                maxArgs: 1
              },
              get: {
                minArgs: 1,
                maxArgs: 1
              },
              getChildren: {
                minArgs: 1,
                maxArgs: 1
              },
              getRecent: {
                minArgs: 1,
                maxArgs: 1
              },
              getSubTree: {
                minArgs: 1,
                maxArgs: 1
              },
              getTree: {
                minArgs: 0,
                maxArgs: 0
              },
              move: {
                minArgs: 2,
                maxArgs: 2
              },
              remove: {
                minArgs: 1,
                maxArgs: 1
              },
              removeTree: {
                minArgs: 1,
                maxArgs: 1
              },
              search: {
                minArgs: 1,
                maxArgs: 1
              },
              update: {
                minArgs: 2,
                maxArgs: 2
              }
            },
            browserAction: {
              disable: {
                minArgs: 0,
                maxArgs: 1,
                fallbackToNoCallback: !0
              },
              enable: {
                minArgs: 0,
                maxArgs: 1,
                fallbackToNoCallback: !0
              },
              getBadgeBackgroundColor: {
                minArgs: 1,
                maxArgs: 1
              },
              getBadgeText: {
                minArgs: 1,
                maxArgs: 1
              },
              getPopup: {
                minArgs: 1,
                maxArgs: 1
              },
              getTitle: {
                minArgs: 1,
                maxArgs: 1
              },
              openPopup: {
                minArgs: 0,
                maxArgs: 0
              },
              setBadgeBackgroundColor: {
                minArgs: 1,
                maxArgs: 1,
                fallbackToNoCallback: !0
              },
              setBadgeText: {
                minArgs: 1,
                maxArgs: 1,
                fallbackToNoCallback: !0
              },
              setIcon: {
                minArgs: 1,
                maxArgs: 1
              },
              setPopup: {
                minArgs: 1,
                maxArgs: 1,
                fallbackToNoCallback: !0
              },
              setTitle: {
                minArgs: 1,
                maxArgs: 1,
                fallbackToNoCallback: !0
              }
            },
            browsingData: {
              remove: {
                minArgs: 2,
                maxArgs: 2
              },
              removeCache: {
                minArgs: 1,
                maxArgs: 1
              },
              removeCookies: {
                minArgs: 1,
                maxArgs: 1
              },
              removeDownloads: {
                minArgs: 1,
                maxArgs: 1
              },
              removeFormData: {
                minArgs: 1,
                maxArgs: 1
              },
              removeHistory: {
                minArgs: 1,
                maxArgs: 1
              },
              removeLocalStorage: {
                minArgs: 1,
                maxArgs: 1
              },
              removePasswords: {
                minArgs: 1,
                maxArgs: 1
              },
              removePluginData: {
                minArgs: 1,
                maxArgs: 1
              },
              settings: {
                minArgs: 0,
                maxArgs: 0
              }
            },
            commands: {
              getAll: {
                minArgs: 0,
                maxArgs: 0
              }
            },
            contextMenus: {
              remove: {
                minArgs: 1,
                maxArgs: 1
              },
              removeAll: {
                minArgs: 0,
                maxArgs: 0
              },
              update: {
                minArgs: 2,
                maxArgs: 2
              }
            },
            cookies: {
              get: {
                minArgs: 1,
                maxArgs: 1
              },
              getAll: {
                minArgs: 1,
                maxArgs: 1
              },
              getAllCookieStores: {
                minArgs: 0,
                maxArgs: 0
              },
              remove: {
                minArgs: 1,
                maxArgs: 1
              },
              set: {
                minArgs: 1,
                maxArgs: 1
              }
            },
            devtools: {
              inspectedWindow: {
                eval: {
                  minArgs: 1,
                  maxArgs: 2,
                  singleCallbackArg: !1
                }
              },
              panels: {
                create: {
                  minArgs: 3,
                  maxArgs: 3,
                  singleCallbackArg: !0
                },
                elements: {
                  createSidebarPane: {
                    minArgs: 1,
                    maxArgs: 1
                  }
                }
              }
            },
            downloads: {
              cancel: {
                minArgs: 1,
                maxArgs: 1
              },
              download: {
                minArgs: 1,
                maxArgs: 1
              },
              erase: {
                minArgs: 1,
                maxArgs: 1
              },
              getFileIcon: {
                minArgs: 1,
                maxArgs: 2
              },
              open: {
                minArgs: 1,
                maxArgs: 1,
                fallbackToNoCallback: !0
              },
              pause: {
                minArgs: 1,
                maxArgs: 1
              },
              removeFile: {
                minArgs: 1,
                maxArgs: 1
              },
              resume: {
                minArgs: 1,
                maxArgs: 1
              },
              search: {
                minArgs: 1,
                maxArgs: 1
              },
              show: {
                minArgs: 1,
                maxArgs: 1,
                fallbackToNoCallback: !0
              }
            },
            extension: {
              isAllowedFileSchemeAccess: {
                minArgs: 0,
                maxArgs: 0
              },
              isAllowedIncognitoAccess: {
                minArgs: 0,
                maxArgs: 0
              }
            },
            history: {
              addUrl: {
                minArgs: 1,
                maxArgs: 1
              },
              deleteAll: {
                minArgs: 0,
                maxArgs: 0
              },
              deleteRange: {
                minArgs: 1,
                maxArgs: 1
              },
              deleteUrl: {
                minArgs: 1,
                maxArgs: 1
              },
              getVisits: {
                minArgs: 1,
                maxArgs: 1
              },
              search: {
                minArgs: 1,
                maxArgs: 1
              }
            },
            i18n: {
              detectLanguage: {
                minArgs: 1,
                maxArgs: 1
              },
              getAcceptLanguages: {
                minArgs: 0,
                maxArgs: 0
              }
            },
            identity: {
              launchWebAuthFlow: {
                minArgs: 1,
                maxArgs: 1
              }
            },
            idle: {
              queryState: {
                minArgs: 1,
                maxArgs: 1
              }
            },
            management: {
              get: {
                minArgs: 1,
                maxArgs: 1
              },
              getAll: {
                minArgs: 0,
                maxArgs: 0
              },
              getSelf: {
                minArgs: 0,
                maxArgs: 0
              },
              setEnabled: {
                minArgs: 2,
                maxArgs: 2
              },
              uninstallSelf: {
                minArgs: 0,
                maxArgs: 1
              }
            },
            notifications: {
              clear: {
                minArgs: 1,
                maxArgs: 1
              },
              create: {
                minArgs: 1,
                maxArgs: 2
              },
              getAll: {
                minArgs: 0,
                maxArgs: 0
              },
              getPermissionLevel: {
                minArgs: 0,
                maxArgs: 0
              },
              update: {
                minArgs: 2,
                maxArgs: 2
              }
            },
            pageAction: {
              getPopup: {
                minArgs: 1,
                maxArgs: 1
              },
              getTitle: {
                minArgs: 1,
                maxArgs: 1
              },
              hide: {
                minArgs: 1,
                maxArgs: 1,
                fallbackToNoCallback: !0
              },
              setIcon: {
                minArgs: 1,
                maxArgs: 1
              },
              setPopup: {
                minArgs: 1,
                maxArgs: 1,
                fallbackToNoCallback: !0
              },
              setTitle: {
                minArgs: 1,
                maxArgs: 1,
                fallbackToNoCallback: !0
              },
              show: {
                minArgs: 1,
                maxArgs: 1,
                fallbackToNoCallback: !0
              }
            },
            permissions: {
              contains: {
                minArgs: 1,
                maxArgs: 1
              },
              getAll: {
                minArgs: 0,
                maxArgs: 0
              },
              remove: {
                minArgs: 1,
                maxArgs: 1
              },
              request: {
                minArgs: 1,
                maxArgs: 1
              }
            },
            runtime: {
              getBackgroundPage: {
                minArgs: 0,
                maxArgs: 0
              },
              getPlatformInfo: {
                minArgs: 0,
                maxArgs: 0
              },
              openOptionsPage: {
                minArgs: 0,
                maxArgs: 0
              },
              requestUpdateCheck: {
                minArgs: 0,
                maxArgs: 0
              },
              sendMessage: {
                minArgs: 1,
                maxArgs: 3
              },
              sendNativeMessage: {
                minArgs: 2,
                maxArgs: 2
              },
              setUninstallURL: {
                minArgs: 1,
                maxArgs: 1
              }
            },
            sessions: {
              getDevices: {
                minArgs: 0,
                maxArgs: 1
              },
              getRecentlyClosed: {
                minArgs: 0,
                maxArgs: 1
              },
              restore: {
                minArgs: 0,
                maxArgs: 1
              }
            },
            storage: {
              local: {
                clear: {
                  minArgs: 0,
                  maxArgs: 0
                },
                get: {
                  minArgs: 0,
                  maxArgs: 1
                },
                getBytesInUse: {
                  minArgs: 0,
                  maxArgs: 1
                },
                remove: {
                  minArgs: 1,
                  maxArgs: 1
                },
                set: {
                  minArgs: 1,
                  maxArgs: 1
                }
              },
              managed: {
                get: {
                  minArgs: 0,
                  maxArgs: 1
                },
                getBytesInUse: {
                  minArgs: 0,
                  maxArgs: 1
                }
              },
              sync: {
                clear: {
                  minArgs: 0,
                  maxArgs: 0
                },
                get: {
                  minArgs: 0,
                  maxArgs: 1
                },
                getBytesInUse: {
                  minArgs: 0,
                  maxArgs: 1
                },
                remove: {
                  minArgs: 1,
                  maxArgs: 1
                },
                set: {
                  minArgs: 1,
                  maxArgs: 1
                }
              }
            },
            tabs: {
              captureVisibleTab: {
                minArgs: 0,
                maxArgs: 2
              },
              create: {
                minArgs: 1,
                maxArgs: 1
              },
              detectLanguage: {
                minArgs: 0,
                maxArgs: 1
              },
              discard: {
                minArgs: 0,
                maxArgs: 1
              },
              duplicate: {
                minArgs: 1,
                maxArgs: 1
              },
              executeScript: {
                minArgs: 1,
                maxArgs: 2
              },
              get: {
                minArgs: 1,
                maxArgs: 1
              },
              getCurrent: {
                minArgs: 0,
                maxArgs: 0
              },
              getZoom: {
                minArgs: 0,
                maxArgs: 1
              },
              getZoomSettings: {
                minArgs: 0,
                maxArgs: 1
              },
              goBack: {
                minArgs: 0,
                maxArgs: 1
              },
              goForward: {
                minArgs: 0,
                maxArgs: 1
              },
              highlight: {
                minArgs: 1,
                maxArgs: 1
              },
              insertCSS: {
                minArgs: 1,
                maxArgs: 2
              },
              move: {
                minArgs: 2,
                maxArgs: 2
              },
              query: {
                minArgs: 1,
                maxArgs: 1
              },
              reload: {
                minArgs: 0,
                maxArgs: 2
              },
              remove: {
                minArgs: 1,
                maxArgs: 1
              },
              removeCSS: {
                minArgs: 1,
                maxArgs: 2
              },
              sendMessage: {
                minArgs: 2,
                maxArgs: 3
              },
              setZoom: {
                minArgs: 1,
                maxArgs: 2
              },
              setZoomSettings: {
                minArgs: 1,
                maxArgs: 2
              },
              update: {
                minArgs: 1,
                maxArgs: 2
              }
            },
            topSites: {
              get: {
                minArgs: 0,
                maxArgs: 0
              }
            },
            webNavigation: {
              getAllFrames: {
                minArgs: 1,
                maxArgs: 1
              },
              getFrame: {
                minArgs: 1,
                maxArgs: 1
              }
            },
            webRequest: {
              handlerBehaviorChanged: {
                minArgs: 0,
                maxArgs: 0
              }
            },
            windows: {
              create: {
                minArgs: 0,
                maxArgs: 1
              },
              get: {
                minArgs: 1,
                maxArgs: 2
              },
              getAll: {
                minArgs: 0,
                maxArgs: 1
              },
              getCurrent: {
                minArgs: 0,
                maxArgs: 1
              },
              getLastFocused: {
                minArgs: 0,
                maxArgs: 1
              },
              remove: {
                minArgs: 1,
                maxArgs: 1
              },
              update: {
                minArgs: 2,
                maxArgs: 2
              }
            }
          };
          if (Object.keys(a).length === 0)
            throw new Error("api-metadata.json has not been included in browser-polyfill");
          class o extends WeakMap {
            constructor(x, A = void 0) {
              super(A), this.createItem = x;
            }
            get(x) {
              return this.has(x) || this.set(x, this.createItem(x)), super.get(x);
            }
          }
          const l = (w) => w && typeof w == "object" && typeof w.then == "function", u = (w, x) => (...A) => {
            n.runtime.lastError ? w.reject(new Error(n.runtime.lastError.message)) : x.singleCallbackArg || A.length <= 1 && x.singleCallbackArg !== !1 ? w.resolve(A[0]) : w.resolve(A);
          }, c = (w) => w == 1 ? "argument" : "arguments", d = (w, x) => function(T, ...R) {
            if (R.length < x.minArgs)
              throw new Error(`Expected at least ${x.minArgs} ${c(x.minArgs)} for ${w}(), got ${R.length}`);
            if (R.length > x.maxArgs)
              throw new Error(`Expected at most ${x.maxArgs} ${c(x.maxArgs)} for ${w}(), got ${R.length}`);
            return new Promise((D, j) => {
              if (x.fallbackToNoCallback)
                try {
                  T[w](...R, u({
                    resolve: D,
                    reject: j
                  }, x));
                } catch ($) {
                  console.warn(`${w} API method doesn't seem to support the callback parameter, falling back to call it without a callback: `, $), T[w](...R), x.fallbackToNoCallback = !1, x.noCallback = !0, D();
                }
              else x.noCallback ? (T[w](...R), D()) : T[w](...R, u({
                resolve: D,
                reject: j
              }, x));
            });
          }, h = (w, x, A) => new Proxy(x, {
            apply(T, R, D) {
              return A.call(R, w, ...D);
            }
          });
          let g = Function.call.bind(Object.prototype.hasOwnProperty);
          const _ = (w, x = {}, A = {}) => {
            let T = /* @__PURE__ */ Object.create(null), R = {
              has(j, $) {
                return $ in w || $ in T;
              },
              get(j, $, H) {
                if ($ in T)
                  return T[$];
                if (!($ in w))
                  return;
                let L = w[$];
                if (typeof L == "function")
                  if (typeof x[$] == "function")
                    L = h(w, w[$], x[$]);
                  else if (g(A, $)) {
                    let ce = d($, A[$]);
                    L = h(w, w[$], ce);
                  } else
                    L = L.bind(w);
                else if (typeof L == "object" && L !== null && (g(x, $) || g(A, $)))
                  L = _(L, x[$], A[$]);
                else if (g(A, "*"))
                  L = _(L, x[$], A["*"]);
                else
                  return Object.defineProperty(T, $, {
                    configurable: !0,
                    enumerable: !0,
                    get() {
                      return w[$];
                    },
                    set(ce) {
                      w[$] = ce;
                    }
                  }), L;
                return T[$] = L, L;
              },
              set(j, $, H, L) {
                return $ in T ? T[$] = H : w[$] = H, !0;
              },
              defineProperty(j, $, H) {
                return Reflect.defineProperty(T, $, H);
              },
              deleteProperty(j, $) {
                return Reflect.deleteProperty(T, $);
              }
            }, D = Object.create(w);
            return new Proxy(D, R);
          }, f = (w) => ({
            addListener(x, A, ...T) {
              x.addListener(w.get(A), ...T);
            },
            hasListener(x, A) {
              return x.hasListener(w.get(A));
            },
            removeListener(x, A) {
              x.removeListener(w.get(A));
            }
          }), y = new o((w) => typeof w != "function" ? w : function(A) {
            const T = _(A, {}, {
              getContent: {
                minArgs: 0,
                maxArgs: 0
              }
            });
            w(T);
          }), S = new o((w) => typeof w != "function" ? w : function(A, T, R) {
            let D = !1, j, $ = new Promise((re) => {
              j = function(Y) {
                D = !0, re(Y);
              };
            }), H;
            try {
              H = w(A, T, j);
            } catch (re) {
              H = Promise.reject(re);
            }
            const L = H !== !0 && l(H);
            if (H !== !0 && !L && !D)
              return !1;
            const ce = (re) => {
              re.then((Y) => {
                R(Y);
              }, (Y) => {
                let ne;
                Y && (Y instanceof Error || typeof Y.message == "string") ? ne = Y.message : ne = "An unexpected error occurred", R({
                  __mozWebExtensionPolyfillReject__: !0,
                  message: ne
                });
              }).catch((Y) => {
                console.error("Failed to send onMessage rejected reply", Y);
              });
            };
            return ce(L ? H : $), !0;
          }), k = ({
            reject: w,
            resolve: x
          }, A) => {
            n.runtime.lastError ? n.runtime.lastError.message === i ? x() : w(new Error(n.runtime.lastError.message)) : A && A.__mozWebExtensionPolyfillReject__ ? w(new Error(A.message)) : x(A);
          }, I = (w, x, A, ...T) => {
            if (T.length < x.minArgs)
              throw new Error(`Expected at least ${x.minArgs} ${c(x.minArgs)} for ${w}(), got ${T.length}`);
            if (T.length > x.maxArgs)
              throw new Error(`Expected at most ${x.maxArgs} ${c(x.maxArgs)} for ${w}(), got ${T.length}`);
            return new Promise((R, D) => {
              const j = k.bind(null, {
                resolve: R,
                reject: D
              });
              T.push(j), A.sendMessage(...T);
            });
          }, F = {
            devtools: {
              network: {
                onRequestFinished: f(y)
              }
            },
            runtime: {
              onMessage: f(S),
              onMessageExternal: f(S),
              sendMessage: I.bind(null, "sendMessage", {
                minArgs: 1,
                maxArgs: 3
              })
            },
            tabs: {
              sendMessage: I.bind(null, "sendMessage", {
                minArgs: 2,
                maxArgs: 3
              })
            }
          }, M = {
            clear: {
              minArgs: 1,
              maxArgs: 1
            },
            get: {
              minArgs: 1,
              maxArgs: 1
            },
            set: {
              minArgs: 1,
              maxArgs: 1
            }
          };
          return a.privacy = {
            network: {
              "*": M
            },
            services: {
              "*": M
            },
            websites: {
              "*": M
            }
          }, _(n, F, a);
        };
        t.exports = r(chrome);
      }
    });
  }(Bt)), Bt.exports;
}
Vn();
async function Yn(s, e, t = !1) {
  try {
    if (!e.tab?.id)
      throw new Error("Invalid sender");
    const i = new URL(s);
    if (i.protocol === "chrome-extension:" && i.hostname === chrome.runtime.id)
      return { text: await (await fetch(s)).text() };
    if (i.protocol !== "https:")
      throw new Error("Only HTTPS URLs are allowed for external resources");
    const r = i.hostname;
    if (Kn(r) || Jn(r))
      throw new Error("Access to private/internal resources is not allowed");
    const n = new AbortController(), a = setTimeout(() => n.abort(), 1e4);
    try {
      const o = await fetch(s, {
        signal: n.signal,
        headers: {
          "User-Agent": "Chrome Extension Secure Fetcher"
        },
        redirect: "follow",
        referrerPolicy: "no-referrer"
      });
      if (clearTimeout(a), !o.ok)
        throw new Error(`HTTP ${o.status}: ${o.statusText}`);
      return t ? { base64: Zn(await o.arrayBuffer()), contentType: o.headers.get("content-type") } : { text: await o.text() };
    } finally {
      clearTimeout(a);
    }
  } catch (i) {
    return { error: i instanceof Error ? i.message : "Unknown error occurred" };
  }
}
function Kn(s) {
  return [/^10\./, /^172\.(1[6-9]|2[0-9]|3[01])\./, /^192\.168\./, /^127\./, /^169\.254\./, /^0\./].some((t) => t.test(s)) || s === "localhost" || s === "::1" || s.startsWith("[::1]");
}
function Jn(s) {
  return [/\.local$/, /\.internal$/, /\.corp$/, /\.lan$/].some((t) => t.test(s));
}
function Zn(s) {
  const e = new Uint8Array(s);
  let t = "";
  const i = 32768;
  for (let r = 0; r < e.length; r += i)
    t += String.fromCharCode(...e.subarray(r, r + i));
  return btoa(t);
}
const Xn = "worker-proxy wants to get communication token";
let _i;
function Qn() {
  if (!_i) {
    const s = new Uint8Array(100);
    crypto.getRandomValues(s);
    let e = "";
    for (let t = 0; t < s.length; ++t)
      e += s[t].toString(36);
    _i = e;
  }
  return _i;
}
var p = typeof window < "u" ? window : void 0, le = typeof globalThis < "u" ? globalThis : p, Fr = Array.prototype, Is = Fr.forEach, $s = Fr.indexOf, de = le?.navigator, b = le?.document, oe = le?.location, Pi = le?.fetch, Ri = le != null && le.XMLHttpRequest && "withCredentials" in new le.XMLHttpRequest() ? le.XMLHttpRequest : void 0, Ts = le?.AbortController, ae = de?.userAgent, C = p ?? {}, Ie = { DEBUG: !1, LIB_VERSION: "1.257.2" }, vi = "$copy_autocapture", ea = ["$snapshot", "$pageview", "$pageleave", "$set", "survey dismissed", "survey sent", "survey shown", "$identify", "$groupidentify", "$create_alias", "$$client_ingestion_warning", "$web_experiment_applied", "$feature_enrollment_update", "$feature_flag_called"], $e = function(s) {
  return s.GZipJS = "gzip-js", s.Base64 = "base64", s;
}({}), ta = ["fatal", "error", "warning", "log", "info", "debug"];
function P(s, e) {
  return s.indexOf(e) !== -1;
}
var oi = function(s) {
  return s.trim();
}, Oi = function(s) {
  return s.replace(/^\$/, "");
}, ia = Array.isArray, Pr = Object.prototype, Rr = Pr.hasOwnProperty, li = Pr.toString, B = ia || function(s) {
  return li.call(s) === "[object Array]";
}, fe = (s) => typeof s == "function", G = (s) => s === Object(s) && !B(s), tt = (s) => {
  if (G(s)) {
    for (var e in s) if (Rr.call(s, e)) return !1;
    return !0;
  }
  return !1;
}, v = (s) => s === void 0, z = (s) => li.call(s) == "[object String]", Mi = (s) => z(s) && s.trim().length === 0, qe = (s) => s === null, O = (s) => v(s) || qe(s), ee = (s) => li.call(s) == "[object Number]", be = (s) => li.call(s) === "[object Boolean]", sa = (s) => s instanceof FormData, ra = (s) => P(ea, s), Or = (s) => {
  var e = { t: function(t) {
    if (p && (Ie.DEBUG || C.POSTHOG_DEBUG) && !v(p.console) && p.console) {
      for (var i = ("__rrweb_original__" in p.console[t]) ? p.console[t].__rrweb_original__ : p.console[t], r = arguments.length, n = new Array(r > 1 ? r - 1 : 0), a = 1; a < r; a++) n[a - 1] = arguments[a];
      i(s, ...n);
    }
  }, info: function() {
    for (var t = arguments.length, i = new Array(t), r = 0; r < t; r++) i[r] = arguments[r];
    e.t("log", ...i);
  }, warn: function() {
    for (var t = arguments.length, i = new Array(t), r = 0; r < t; r++) i[r] = arguments[r];
    e.t("warn", ...i);
  }, error: function() {
    for (var t = arguments.length, i = new Array(t), r = 0; r < t; r++) i[r] = arguments[r];
    e.t("error", ...i);
  }, critical: function() {
    for (var t = arguments.length, i = new Array(t), r = 0; r < t; r++) i[r] = arguments[r];
    console.error(s, ...i);
  }, uninitializedWarning: (t) => {
    e.error("You must initialize PostHog before calling " + t);
  }, createLogger: (t) => Or(s + " " + t) };
  return e;
}, E = Or("[PostHog.js]"), J = E.createLogger, na = J("[ExternalScriptsLoader]"), Fs = (s, e, t) => {
  if (s.config.disable_external_dependency_loading) return na.warn(e + " was requested but loading of external scripts is disabled."), t("Loading of external scripts is disabled");
  var i = b?.querySelectorAll("script");
  if (i) {
    for (var r = 0; r < i.length; r++) if (i[r].src === e) return t();
  }
  var n = () => {
    if (!b) return t("document not found");
    var a = b.createElement("script");
    if (a.type = "text/javascript", a.crossOrigin = "anonymous", a.src = e, a.onload = (u) => t(void 0, u), a.onerror = (u) => t(u), s.config.prepare_external_dependency_script && (a = s.config.prepare_external_dependency_script(a)), !a) return t("prepare_external_dependency_script returned null");
    var o, l = b.querySelectorAll("body > script");
    l.length > 0 ? (o = l[0].parentNode) == null || o.insertBefore(a, l[0]) : b.body.appendChild(a);
  };
  b != null && b.body ? n() : b?.addEventListener("DOMContentLoaded", n);
};
function m() {
  return m = Object.assign ? Object.assign.bind() : function(s) {
    for (var e = 1; e < arguments.length; e++) {
      var t = arguments[e];
      for (var i in t) ({}).hasOwnProperty.call(t, i) && (s[i] = t[i]);
    }
    return s;
  }, m.apply(null, arguments);
}
function Mr(s, e) {
  if (s == null) return {};
  var t = {};
  for (var i in s) if ({}.hasOwnProperty.call(s, i)) {
    if (e.indexOf(i) !== -1) continue;
    t[i] = s[i];
  }
  return t;
}
C.__PosthogExtensions__ = C.__PosthogExtensions__ || {}, C.__PosthogExtensions__.loadExternalDependency = (s, e, t) => {
  var i = "/static/" + e + ".js?v=" + s.version;
  if (e === "remote-config" && (i = "/array/" + s.config.token + "/config.js"), e === "toolbar") {
    var r = 3e5;
    i = i + "&t=" + Math.floor(Date.now() / r) * r;
  }
  var n = s.requestRouter.endpointFor("assets", i);
  Fs(s, n, t);
}, C.__PosthogExtensions__.loadSiteApp = (s, e, t) => {
  var i = s.requestRouter.endpointFor("api", e);
  Fs(s, i, t);
};
var Wt = {};
function Ne(s, e, t) {
  if (B(s)) {
    if (Is && s.forEach === Is) s.forEach(e, t);
    else if ("length" in s && s.length === +s.length) {
      for (var i = 0, r = s.length; i < r; i++) if (i in s && e.call(t, s[i], i) === Wt) return;
    }
  }
}
function N(s, e, t) {
  if (!O(s)) {
    if (B(s)) return Ne(s, e, t);
    if (sa(s)) {
      for (var i of s.entries()) if (e.call(t, i[1], i[0]) === Wt) return;
    } else for (var r in s) if (Rr.call(s, r) && e.call(t, s[r], r) === Wt) return;
  }
}
var W = function(s) {
  for (var e = arguments.length, t = new Array(e > 1 ? e - 1 : 0), i = 1; i < e; i++) t[i - 1] = arguments[i];
  return Ne(t, function(r) {
    for (var n in r) r[n] !== void 0 && (s[n] = r[n]);
  }), s;
}, ui = function(s) {
  for (var e = arguments.length, t = new Array(e > 1 ? e - 1 : 0), i = 1; i < e; i++) t[i - 1] = arguments[i];
  return Ne(t, function(r) {
    Ne(r, function(n) {
      s.push(n);
    });
  }), s;
};
function Ht(s) {
  for (var e = Object.keys(s), t = e.length, i = new Array(t); t--; ) i[t] = [e[t], s[e[t]]];
  return i;
}
var Ps = function(s) {
  try {
    return s();
  } catch {
    return;
  }
}, aa = function(s) {
  return function() {
    try {
      for (var e = arguments.length, t = new Array(e), i = 0; i < e; i++) t[i] = arguments[i];
      return s.apply(this, t);
    } catch (r) {
      E.critical("Implementation error. Please turn on debug mode and open a ticket on https://app.posthog.com/home#panel=support%3Asupport%3A."), E.critical(r);
    }
  };
}, ls = function(s) {
  var e = {};
  return N(s, function(t, i) {
    (z(t) && t.length > 0 || ee(t)) && (e[i] = t);
  }), e;
};
function oa(s, e) {
  return t = s, i = (n) => z(n) && !qe(e) ? n.slice(0, e) : n, r = /* @__PURE__ */ new Set(), function n(a, o) {
    return a !== Object(a) ? i ? i(a, o) : a : r.has(a) ? void 0 : (r.add(a), B(a) ? (l = [], Ne(a, (u) => {
      l.push(n(u));
    })) : (l = {}, N(a, (u, c) => {
      r.has(u) || (l[c] = n(u, c));
    })), l);
    var l;
  }(t);
  var t, i, r;
}
var la = ["herokuapp.com", "vercel.app", "netlify.app"];
function ua(s) {
  var e = s?.hostname;
  if (!z(e)) return !1;
  var t = e.split(".").slice(-2).join(".");
  for (var i of la) if (t === i) return !1;
  return !0;
}
function Lr(s, e) {
  for (var t = 0; t < s.length; t++) if (e(s[t])) return s[t];
}
function U(s, e, t, i) {
  var { capture: r = !1, passive: n = !0 } = i ?? {};
  s?.addEventListener(e, t, { capture: r, passive: n });
}
var Nr = "$people_distinct_id", ft = "__alias", _t = "__timers", Rs = "$autocapture_disabled_server_side", Li = "$heatmaps_enabled_server_side", Os = "$exception_capture_enabled_server_side", Ni = "$error_tracking_suppression_rules", Ms = "$web_vitals_enabled_server_side", Dr = "$dead_clicks_enabled_server_side", Ls = "$web_vitals_allowed_metrics", Di = "$session_recording_enabled_server_side", Ns = "$console_log_recording_enabled_server_side", Ds = "$session_recording_network_payload_capture", js = "$session_recording_masking", qs = "$session_recording_canvas_recording", Bs = "$replay_sample_rate", Hs = "$replay_minimum_duration", Us = "$replay_script_config", Vt = "$sesid", vt = "$session_is_sampled", ji = "$session_recording_url_trigger_activated_session", qi = "$session_recording_event_trigger_activated_session", it = "$enabled_feature_flags", Ut = "$early_access_features", Bi = "$feature_flag_details", mt = "$stored_person_properties", ze = "$stored_group_properties", Hi = "$surveys", Tt = "$surveys_activated", Yt = "$flag_call_reported", ke = "$user_state", Ui = "$client_session_props", Gi = "$capture_rate_limit", zi = "$initial_campaign_params", Wi = "$initial_referrer_info", Kt = "$initial_person_info", Jt = "$epp", jr = "__POSTHOG_TOOLBAR__", Ft = "$posthog_cookieless", ca = [Nr, ft, "__cmpns", _t, Di, Li, Vt, it, Ni, ke, Ut, Bi, ze, mt, Hi, Yt, Ui, Gi, zi, Wi, Jt, Kt];
function Gs(s) {
  return s instanceof Element && (s.id === jr || !(s.closest == null || !s.closest(".toolbar-global-fade-container")));
}
function ci(s) {
  return !!s && s.nodeType === 1;
}
function De(s, e) {
  return !!s && !!s.tagName && s.tagName.toLowerCase() === e.toLowerCase();
}
function qr(s) {
  return !!s && s.nodeType === 3;
}
function Br(s) {
  return !!s && s.nodeType === 11;
}
function us(s) {
  return s ? oi(s).split(/\s+/) : [];
}
function zs(s) {
  var e = p?.location.href;
  return !!(e && s && s.some((t) => e.match(t)));
}
function Zt(s) {
  var e = "";
  switch (typeof s.className) {
    case "string":
      e = s.className;
      break;
    case "object":
      e = (s.className && "baseVal" in s.className ? s.className.baseVal : null) || s.getAttribute("class") || "";
      break;
    default:
      e = "";
  }
  return us(e);
}
function Hr(s) {
  return O(s) ? null : oi(s).split(/(\s+)/).filter((e) => at(e)).join("").replace(/[\r\n]/g, " ").replace(/[ ]+/g, " ").substring(0, 255);
}
function hi(s) {
  var e = "";
  return Yi(s) && !zr(s) && s.childNodes && s.childNodes.length && N(s.childNodes, function(t) {
    var i;
    qr(t) && t.textContent && (e += (i = Hr(t.textContent)) !== null && i !== void 0 ? i : "");
  }), oi(e);
}
function Ur(s) {
  return v(s.target) ? s.srcElement || null : (e = s.target) != null && e.shadowRoot ? s.composedPath()[0] || null : s.target || null;
  var e;
}
var Vi = ["a", "button", "form", "input", "select", "textarea", "label"];
function Gr(s) {
  var e = s.parentNode;
  return !(!e || !ci(e)) && e;
}
function ha(s, e, t, i, r) {
  var n, a, o;
  if (t === void 0 && (t = void 0), !p || !s || De(s, "html") || !ci(s) || (n = t) != null && n.url_allowlist && !zs(t.url_allowlist) || (a = t) != null && a.url_ignorelist && zs(t.url_ignorelist)) return !1;
  if ((o = t) != null && o.dom_event_allowlist) {
    var l = t.dom_event_allowlist;
    if (l && !l.some((y) => e.type === y)) return !1;
  }
  for (var u = !1, c = [s], d = !0, h = s; h.parentNode && !De(h, "body"); ) if (Br(h.parentNode)) c.push(h.parentNode.host), h = h.parentNode.host;
  else {
    if (!(d = Gr(h))) break;
    if (i || Vi.indexOf(d.tagName.toLowerCase()) > -1) u = !0;
    else {
      var g = p.getComputedStyle(d);
      g && g.getPropertyValue("cursor") === "pointer" && (u = !0);
    }
    c.push(d), h = d;
  }
  if (!function(y, S) {
    var k = S?.element_allowlist;
    if (v(k)) return !0;
    var I, F = function(w) {
      if (k.some((x) => w.tagName.toLowerCase() === x)) return { v: !0 };
    };
    for (var M of y) if (I = F(M)) return I.v;
    return !1;
  }(c, t) || !function(y, S) {
    var k = S?.css_selector_allowlist;
    if (v(k)) return !0;
    var I, F = function(w) {
      if (k.some((x) => w.matches(x))) return { v: !0 };
    };
    for (var M of y) if (I = F(M)) return I.v;
    return !1;
  }(c, t)) return !1;
  var _ = p.getComputedStyle(s);
  if (_ && _.getPropertyValue("cursor") === "pointer" && e.type === "click") return !0;
  var f = s.tagName.toLowerCase();
  switch (f) {
    case "html":
      return !1;
    case "form":
      return (r || ["submit"]).indexOf(e.type) >= 0;
    case "input":
    case "select":
    case "textarea":
      return (r || ["change", "click"]).indexOf(e.type) >= 0;
    default:
      return u ? (r || ["click"]).indexOf(e.type) >= 0 : (r || ["click"]).indexOf(e.type) >= 0 && (Vi.indexOf(f) > -1 || s.getAttribute("contenteditable") === "true");
  }
}
function Yi(s) {
  for (var e = s; e.parentNode && !De(e, "body"); e = e.parentNode) {
    var t = Zt(e);
    if (P(t, "ph-sensitive") || P(t, "ph-no-capture")) return !1;
  }
  if (P(Zt(s), "ph-include")) return !0;
  var i = s.type || "";
  if (z(i)) switch (i.toLowerCase()) {
    case "hidden":
    case "password":
      return !1;
  }
  var r = s.name || s.id || "";
  return !(z(r) && /^cc|cardnum|ccnum|creditcard|csc|cvc|cvv|exp|pass|pwd|routing|seccode|securitycode|securitynum|socialsec|socsec|ssn/i.test(r.replace(/[^a-zA-Z0-9]/g, "")));
}
function zr(s) {
  return !!(De(s, "input") && !["button", "checkbox", "submit", "reset"].includes(s.type) || De(s, "select") || De(s, "textarea") || s.getAttribute("contenteditable") === "true");
}
var Wr = "(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11})", da = new RegExp("^(?:" + Wr + ")$"), ga = new RegExp(Wr), Vr = "\\d{3}-?\\d{2}-?\\d{4}", pa = new RegExp("^(" + Vr + ")$"), fa = new RegExp("(" + Vr + ")");
function at(s, e) {
  return e === void 0 && (e = !0), !(O(s) || z(s) && (s = oi(s), (e ? da : ga).test((s || "").replace(/[- ]/g, "")) || (e ? pa : fa).test(s)));
}
function Yr(s) {
  var e = hi(s);
  return at(e = (e + " " + Kr(s)).trim()) ? e : "";
}
function Kr(s) {
  var e = "";
  return s && s.childNodes && s.childNodes.length && N(s.childNodes, function(t) {
    var i;
    if (t && ((i = t.tagName) == null ? void 0 : i.toLowerCase()) === "span") try {
      var r = hi(t);
      e = (e + " " + r).trim(), t.childNodes && t.childNodes.length && (e = (e + " " + Kr(t)).trim());
    } catch (n) {
      E.error("[AutoCapture]", n);
    }
  }), e;
}
function _a(s) {
  return function(e) {
    var t = e.map((i) => {
      var r, n, a = "";
      if (i.tag_name && (a += i.tag_name), i.attr_class) for (var o of (i.attr_class.sort(), i.attr_class)) a += "." + o.replace(/"/g, "");
      var l = m({}, i.text ? { text: i.text } : {}, { "nth-child": (r = i.nth_child) !== null && r !== void 0 ? r : 0, "nth-of-type": (n = i.nth_of_type) !== null && n !== void 0 ? n : 0 }, i.href ? { href: i.href } : {}, i.attr_id ? { attr_id: i.attr_id } : {}, i.attributes), u = {};
      return Ht(l).sort((c, d) => {
        var [h] = c, [g] = d;
        return h.localeCompare(g);
      }).forEach((c) => {
        var [d, h] = c;
        return u[Ws(d.toString())] = Ws(h.toString());
      }), a += ":", a += Ht(u).map((c) => {
        var [d, h] = c;
        return d + '="' + h + '"';
      }).join("");
    });
    return t.join(";");
  }(function(e) {
    return e.map((t) => {
      var i, r, n = { text: (i = t.$el_text) == null ? void 0 : i.slice(0, 400), tag_name: t.tag_name, href: (r = t.attr__href) == null ? void 0 : r.slice(0, 2048), attr_class: va(t), attr_id: t.attr__id, nth_child: t.nth_child, nth_of_type: t.nth_of_type, attributes: {} };
      return Ht(t).filter((a) => {
        var [o] = a;
        return o.indexOf("attr__") === 0;
      }).forEach((a) => {
        var [o, l] = a;
        return n.attributes[o] = l;
      }), n;
    });
  }(s));
}
function Ws(s) {
  return s.replace(/"|\\"/g, '\\"');
}
function va(s) {
  var e = s.attr__class;
  return e ? B(e) ? e : us(e) : void 0;
}
class Jr {
  constructor() {
    this.clicks = [];
  }
  isRageClick(e, t, i) {
    var r = this.clicks[this.clicks.length - 1];
    if (r && Math.abs(e - r.x) + Math.abs(t - r.y) < 30 && i - r.timestamp < 1e3) {
      if (this.clicks.push({ x: e, y: t, timestamp: i }), this.clicks.length === 3) return !0;
    } else this.clicks = [{ x: e, y: t, timestamp: i }];
    return !1;
  }
}
var ma = ["localhost", "127.0.0.1"], ot = (s) => {
  var e = b?.createElement("a");
  return v(e) ? null : (e.href = s, e);
}, ya = function(s, e) {
  var t, i;
  e === void 0 && (e = "&");
  var r = [];
  return N(s, function(n, a) {
    v(n) || v(a) || a === "undefined" || (t = encodeURIComponent(((o) => o instanceof File)(n) ? n.name : n.toString()), i = encodeURIComponent(a), r[r.length] = i + "=" + t);
  }), r.join(e);
}, Xt = function(s, e) {
  for (var t, i = ((s.split("#")[0] || "").split(/\?(.*)/)[1] || "").replace(/^\?+/g, "").split("&"), r = 0; r < i.length; r++) {
    var n = i[r].split("=");
    if (n[0] === e) {
      t = n;
      break;
    }
  }
  if (!B(t) || t.length < 2) return "";
  var a = t[1];
  try {
    a = decodeURIComponent(a);
  } catch {
    E.error("Skipping decoding for malformed query param: " + a);
  }
  return a.replace(/\+/g, " ");
}, cs = function(s, e, t) {
  if (!s || !e || !e.length) return s;
  for (var i = s.split("#"), r = i[0] || "", n = i[1], a = r.split("?"), o = a[1], l = a[0], u = (o || "").split("&"), c = [], d = 0; d < u.length; d++) {
    var h = u[d].split("=");
    B(h) && (e.includes(h[0]) ? c.push(h[0] + "=" + t) : c.push(u[d]));
  }
  var g = l;
  return o != null && (g += "?" + c.join("&")), n != null && (g += "#" + n), g;
}, Qt = function(s, e) {
  var t = s.match(new RegExp(e + "=([^&]*)"));
  return t ? t[1] : null;
}, Vs = J("[AutoCapture]");
function mi(s, e) {
  return e.length > s ? e.slice(0, s) + "..." : e;
}
function ba(s) {
  if (s.previousElementSibling) return s.previousElementSibling;
  var e = s;
  do
    e = e.previousSibling;
  while (e && !ci(e));
  return e;
}
function wa(s, e, t, i) {
  var r = s.tagName.toLowerCase(), n = { tag_name: r };
  Vi.indexOf(r) > -1 && !t && (r.toLowerCase() === "a" || r.toLowerCase() === "button" ? n.$el_text = mi(1024, Yr(s)) : n.$el_text = mi(1024, hi(s)));
  var a = Zt(s);
  a.length > 0 && (n.classes = a.filter(function(c) {
    return c !== "";
  })), N(s.attributes, function(c) {
    var d;
    if ((!zr(s) || ["name", "id", "class", "aria-label"].indexOf(c.name) !== -1) && (i == null || !i.includes(c.name)) && !e && at(c.value) && (d = c.name, !z(d) || d.substring(0, 10) !== "_ngcontent" && d.substring(0, 7) !== "_nghost")) {
      var h = c.value;
      c.name === "class" && (h = us(h).join(" ")), n["attr__" + c.name] = mi(1024, h);
    }
  });
  for (var o = 1, l = 1, u = s; u = ba(u); ) o++, u.tagName === s.tagName && l++;
  return n.nth_child = o, n.nth_of_type = l, n;
}
function xa(s, e) {
  for (var t, i, { e: r, maskAllElementAttributes: n, maskAllText: a, elementAttributeIgnoreList: o, elementsChainAsString: l } = e, u = [s], c = s; c.parentNode && !De(c, "body"); ) Br(c.parentNode) ? (u.push(c.parentNode.host), c = c.parentNode.host) : (u.push(c.parentNode), c = c.parentNode);
  var d, h = [], g = {}, _ = !1, f = !1;
  if (N(u, (F) => {
    var M = Yi(F);
    F.tagName.toLowerCase() === "a" && (_ = F.getAttribute("href"), _ = M && _ && at(_) && _), P(Zt(F), "ph-no-capture") && (f = !0), h.push(wa(F, n, a, o));
    var w = function(x) {
      if (!Yi(x)) return {};
      var A = {};
      return N(x.attributes, function(T) {
        if (T.name && T.name.indexOf("data-ph-capture-attribute") === 0) {
          var R = T.name.replace("data-ph-capture-attribute-", ""), D = T.value;
          R && D && at(D) && (A[R] = D);
        }
      }), A;
    }(F);
    W(g, w);
  }), f) return { props: {}, explicitNoCapture: f };
  if (a || (s.tagName.toLowerCase() === "a" || s.tagName.toLowerCase() === "button" ? h[0].$el_text = Yr(s) : h[0].$el_text = hi(s)), _) {
    var y, S;
    h[0].attr__href = _;
    var k = (y = ot(_)) == null ? void 0 : y.host, I = p == null || (S = p.location) == null ? void 0 : S.host;
    k && I && k !== I && (d = _);
  }
  return { props: W({ $event_type: r.type, $ce_version: 1 }, l ? {} : { $elements: h }, { $elements_chain: _a(h) }, (t = h[0]) != null && t.$el_text ? { $el_text: (i = h[0]) == null ? void 0 : i.$el_text } : {}, d && r.type === "click" ? { $external_click_url: d } : {}, g) };
}
class Aa {
  constructor(e) {
    this.i = !1, this.o = null, this.rageclicks = new Jr(), this.h = !1, this.instance = e, this.m = null;
  }
  get S() {
    var e, t, i = G(this.instance.config.autocapture) ? this.instance.config.autocapture : {};
    return i.url_allowlist = (e = i.url_allowlist) == null ? void 0 : e.map((r) => new RegExp(r)), i.url_ignorelist = (t = i.url_ignorelist) == null ? void 0 : t.map((r) => new RegExp(r)), i;
  }
  $() {
    if (this.isBrowserSupported()) {
      if (p && b) {
        var e = (i) => {
          i = i || p?.event;
          try {
            this.k(i);
          } catch (r) {
            Vs.error("Failed to capture event", r);
          }
        };
        if (U(b, "submit", e, { capture: !0 }), U(b, "change", e, { capture: !0 }), U(b, "click", e, { capture: !0 }), this.S.capture_copied_text) {
          var t = (i) => {
            i = i || p?.event, this.k(i, vi);
          };
          U(b, "copy", t, { capture: !0 }), U(b, "cut", t, { capture: !0 });
        }
      }
    } else Vs.info("Disabling Automatic Event Collection because this browser is not supported");
  }
  startIfEnabled() {
    this.isEnabled && !this.i && (this.$(), this.i = !0);
  }
  onRemoteConfig(e) {
    e.elementsChainAsString && (this.h = e.elementsChainAsString), this.instance.persistence && this.instance.persistence.register({ [Rs]: !!e.autocapture_opt_out }), this.o = !!e.autocapture_opt_out, this.startIfEnabled();
  }
  setElementSelectors(e) {
    this.m = e;
  }
  getElementSelectors(e) {
    var t, i = [];
    return (t = this.m) == null || t.forEach((r) => {
      var n = b?.querySelectorAll(r);
      n?.forEach((a) => {
        e === a && i.push(r);
      });
    }), i;
  }
  get isEnabled() {
    var e, t, i = (e = this.instance.persistence) == null ? void 0 : e.props[Rs], r = this.o;
    if (qe(r) && !be(i) && !this.instance.I()) return !1;
    var n = (t = this.o) !== null && t !== void 0 ? t : !!i;
    return !!this.instance.config.autocapture && !n;
  }
  k(e, t) {
    if (t === void 0 && (t = "$autocapture"), this.isEnabled) {
      var i, r = Ur(e);
      qr(r) && (r = r.parentNode || null), t === "$autocapture" && e.type === "click" && e instanceof MouseEvent && this.instance.config.rageclick && (i = this.rageclicks) != null && i.isRageClick(e.clientX, e.clientY, (/* @__PURE__ */ new Date()).getTime()) && this.k(e, "$rageclick");
      var n = t === vi;
      if (r && ha(r, e, this.S, n, n ? ["copy", "cut"] : void 0)) {
        var { props: a, explicitNoCapture: o } = xa(r, { e, maskAllElementAttributes: this.instance.config.mask_all_element_attributes, maskAllText: this.instance.config.mask_all_text, elementAttributeIgnoreList: this.S.element_attribute_ignorelist, elementsChainAsString: this.h });
        if (o) return !1;
        var l = this.getElementSelectors(r);
        if (l && l.length > 0 && (a.$element_selectors = l), t === vi) {
          var u, c = Hr(p == null || (u = p.getSelection()) == null ? void 0 : u.toString()), d = e.type || "clipboard";
          if (!c) return !1;
          a.$selected_content = c, a.$copy_type = d;
        }
        return this.instance.capture(t, a), !0;
      }
    }
  }
  isBrowserSupported() {
    return fe(b?.querySelectorAll);
  }
}
Math.trunc || (Math.trunc = function(s) {
  return s < 0 ? Math.ceil(s) : Math.floor(s);
}), Number.isInteger || (Number.isInteger = function(s) {
  return ee(s) && isFinite(s) && Math.floor(s) === s;
});
var Ys = "0123456789abcdef";
class ei {
  constructor(e) {
    if (this.bytes = e, e.length !== 16) throw new TypeError("not 128-bit length");
  }
  static fromFieldsV7(e, t, i, r) {
    if (!Number.isInteger(e) || !Number.isInteger(t) || !Number.isInteger(i) || !Number.isInteger(r) || e < 0 || t < 0 || i < 0 || r < 0 || e > 281474976710655 || t > 4095 || i > 1073741823 || r > 4294967295) throw new RangeError("invalid field value");
    var n = new Uint8Array(16);
    return n[0] = e / Math.pow(2, 40), n[1] = e / Math.pow(2, 32), n[2] = e / Math.pow(2, 24), n[3] = e / Math.pow(2, 16), n[4] = e / Math.pow(2, 8), n[5] = e, n[6] = 112 | t >>> 8, n[7] = t, n[8] = 128 | i >>> 24, n[9] = i >>> 16, n[10] = i >>> 8, n[11] = i, n[12] = r >>> 24, n[13] = r >>> 16, n[14] = r >>> 8, n[15] = r, new ei(n);
  }
  toString() {
    for (var e = "", t = 0; t < this.bytes.length; t++) e = e + Ys.charAt(this.bytes[t] >>> 4) + Ys.charAt(15 & this.bytes[t]), t !== 3 && t !== 5 && t !== 7 && t !== 9 || (e += "-");
    if (e.length !== 36) throw new Error("Invalid UUIDv7 was generated");
    return e;
  }
  clone() {
    return new ei(this.bytes.slice(0));
  }
  equals(e) {
    return this.compareTo(e) === 0;
  }
  compareTo(e) {
    for (var t = 0; t < 16; t++) {
      var i = this.bytes[t] - e.bytes[t];
      if (i !== 0) return Math.sign(i);
    }
    return 0;
  }
}
class Ea {
  constructor() {
    this.P = 0, this.R = 0, this.T = new Sa();
  }
  generate() {
    var e = this.generateOrAbort();
    if (v(e)) {
      this.P = 0;
      var t = this.generateOrAbort();
      if (v(t)) throw new Error("Could not generate UUID after timestamp reset");
      return t;
    }
    return e;
  }
  generateOrAbort() {
    var e = Date.now();
    if (e > this.P) this.P = e, this.M();
    else {
      if (!(e + 1e4 > this.P)) return;
      this.R++, this.R > 4398046511103 && (this.P++, this.M());
    }
    return ei.fromFieldsV7(this.P, Math.trunc(this.R / Math.pow(2, 30)), this.R & Math.pow(2, 30) - 1, this.T.nextUint32());
  }
  M() {
    this.R = 1024 * this.T.nextUint32() + (1023 & this.T.nextUint32());
  }
}
var Ks, Zr = (s) => {
  if (typeof UUIDV7_DENY_WEAK_RNG < "u" && UUIDV7_DENY_WEAK_RNG) throw new Error("no cryptographically strong RNG available");
  for (var e = 0; e < s.length; e++) s[e] = 65536 * Math.trunc(65536 * Math.random()) + Math.trunc(65536 * Math.random());
  return s;
};
p && !v(p.crypto) && crypto.getRandomValues && (Zr = (s) => crypto.getRandomValues(s));
class Sa {
  constructor() {
    this.C = new Uint32Array(8), this.F = 1 / 0;
  }
  nextUint32() {
    return this.F >= this.C.length && (Zr(this.C), this.F = 0), this.C[this.F++];
  }
}
var Le = () => ka().toString(), ka = () => (Ks || (Ks = new Ea())).generate(), ht = "", Ca = /[a-z0-9][a-z0-9-]+\.[a-z]{2,}$/i;
function Ia(s, e) {
  if (e) {
    var t = function(r, n) {
      if (n === void 0 && (n = b), ht) return ht;
      if (!n || ["localhost", "127.0.0.1"].includes(r)) return "";
      for (var a = r.split("."), o = Math.min(a.length, 8), l = "dmn_chk_" + Le(); !ht && o--; ) {
        var u = a.slice(o).join("."), c = l + "=1;domain=." + u + ";path=/";
        n.cookie = c + ";max-age=3", n.cookie.includes(l) && (n.cookie = c + ";max-age=0", ht = u);
      }
      return ht;
    }(s);
    if (!t) {
      var i = ((r) => {
        var n = r.match(Ca);
        return n ? n[0] : "";
      })(s);
      i !== t && E.info("Warning: cookie subdomain discovery mismatch", i, t), t = i;
    }
    return t ? "; domain=." + t : "";
  }
  return "";
}
var xe = { O: () => !!b, A: function(s) {
  E.error("cookieStore error: " + s);
}, D: function(s) {
  if (b) {
    try {
      for (var e = s + "=", t = b.cookie.split(";").filter((n) => n.length), i = 0; i < t.length; i++) {
        for (var r = t[i]; r.charAt(0) == " "; ) r = r.substring(1, r.length);
        if (r.indexOf(e) === 0) return decodeURIComponent(r.substring(e.length, r.length));
      }
    } catch {
    }
    return null;
  }
}, L: function(s) {
  var e;
  try {
    e = JSON.parse(xe.D(s)) || {};
  } catch {
  }
  return e;
}, j: function(s, e, t, i, r) {
  if (b) try {
    var n = "", a = "", o = Ia(b.location.hostname, i);
    if (t) {
      var l = /* @__PURE__ */ new Date();
      l.setTime(l.getTime() + 24 * t * 60 * 60 * 1e3), n = "; expires=" + l.toUTCString();
    }
    r && (a = "; secure");
    var u = s + "=" + encodeURIComponent(JSON.stringify(e)) + n + "; SameSite=Lax; path=/" + o + a;
    return u.length > 3686.4 && E.warn("cookieStore warning: large cookie, len=" + u.length), b.cookie = u, u;
  } catch {
    return;
  }
}, N: function(s, e) {
  try {
    xe.j(s, "", -1, e);
  } catch {
    return;
  }
} }, yi = null, V = { O: function() {
  if (!qe(yi)) return yi;
  var s = !0;
  if (v(p)) s = !1;
  else try {
    var e = "__mplssupport__";
    V.j(e, "xyz"), V.D(e) !== '"xyz"' && (s = !1), V.N(e);
  } catch {
    s = !1;
  }
  return s || E.error("localStorage unsupported; falling back to cookie store"), yi = s, s;
}, A: function(s) {
  E.error("localStorage error: " + s);
}, D: function(s) {
  try {
    return p?.localStorage.getItem(s);
  } catch (e) {
    V.A(e);
  }
  return null;
}, L: function(s) {
  try {
    return JSON.parse(V.D(s)) || {};
  } catch {
  }
  return null;
}, j: function(s, e) {
  try {
    p?.localStorage.setItem(s, JSON.stringify(e));
  } catch (t) {
    V.A(t);
  }
}, N: function(s) {
  try {
    p?.localStorage.removeItem(s);
  } catch (e) {
    V.A(e);
  }
} }, $a = ["distinct_id", Vt, vt, Jt, Kt], Pt = m({}, V, { L: function(s) {
  try {
    var e = {};
    try {
      e = xe.L(s) || {};
    } catch {
    }
    var t = W(e, JSON.parse(V.D(s) || "{}"));
    return V.j(s, t), t;
  } catch {
  }
  return null;
}, j: function(s, e, t, i, r, n) {
  try {
    V.j(s, e, void 0, void 0, n);
    var a = {};
    $a.forEach((o) => {
      e[o] && (a[o] = e[o]);
    }), Object.keys(a).length && xe.j(s, a, t, i, r, n);
  } catch (o) {
    V.A(o);
  }
}, N: function(s, e) {
  try {
    p?.localStorage.removeItem(s), xe.N(s, e);
  } catch (t) {
    V.A(t);
  }
} }), Rt = {}, Ta = { O: function() {
  return !0;
}, A: function(s) {
  E.error("memoryStorage error: " + s);
}, D: function(s) {
  return Rt[s] || null;
}, L: function(s) {
  return Rt[s] || null;
}, j: function(s, e) {
  Rt[s] = e;
}, N: function(s) {
  delete Rt[s];
} }, Be = null, Z = { O: function() {
  if (!qe(Be)) return Be;
  if (Be = !0, v(p)) Be = !1;
  else try {
    var s = "__support__";
    Z.j(s, "xyz"), Z.D(s) !== '"xyz"' && (Be = !1), Z.N(s);
  } catch {
    Be = !1;
  }
  return Be;
}, A: function(s) {
  E.error("sessionStorage error: ", s);
}, D: function(s) {
  try {
    return p?.sessionStorage.getItem(s);
  } catch (e) {
    Z.A(e);
  }
  return null;
}, L: function(s) {
  try {
    return JSON.parse(Z.D(s)) || null;
  } catch {
  }
  return null;
}, j: function(s, e) {
  try {
    p?.sessionStorage.setItem(s, JSON.stringify(e));
  } catch (t) {
    Z.A(t);
  }
}, N: function(s) {
  try {
    p?.sessionStorage.removeItem(s);
  } catch (e) {
    Z.A(e);
  }
} }, Xe = function(s) {
  return s[s.PENDING = -1] = "PENDING", s[s.DENIED = 0] = "DENIED", s[s.GRANTED = 1] = "GRANTED", s;
}({});
class Fa {
  constructor(e) {
    this._instance = e;
  }
  get S() {
    return this._instance.config;
  }
  get consent() {
    return this.U() ? Xe.DENIED : this.q;
  }
  isOptedOut() {
    return this.consent === Xe.DENIED || this.consent === Xe.PENDING && this.S.opt_out_capturing_by_default;
  }
  isOptedIn() {
    return !this.isOptedOut();
  }
  optInOut(e) {
    this.B.j(this.H, e ? 1 : 0, this.S.cookie_expiration, this.S.cross_subdomain_cookie, this.S.secure_cookie);
  }
  reset() {
    this.B.N(this.H, this.S.cross_subdomain_cookie);
  }
  get H() {
    var { token: e, opt_out_capturing_cookie_prefix: t } = this._instance.config;
    return (t || "__ph_opt_in_out_") + e;
  }
  get q() {
    var e = this.B.D(this.H);
    return e === "1" ? Xe.GRANTED : e === "0" ? Xe.DENIED : Xe.PENDING;
  }
  get B() {
    if (!this.W) {
      var e = this.S.opt_out_capturing_persistence_type;
      this.W = e === "localStorage" ? V : xe;
      var t = e === "localStorage" ? xe : V;
      t.D(this.H) && (this.W.D(this.H) || this.optInOut(t.D(this.H) === "1"), t.N(this.H, this.S.cross_subdomain_cookie));
    }
    return this.W;
  }
  U() {
    return !!this.S.respect_dnt && !!Lr([de?.doNotTrack, de?.msDoNotTrack, C.doNotTrack], (e) => P([!0, 1, "1", "yes"], e));
  }
}
var Ot = J("[Dead Clicks]"), Pa = () => !0, Ra = (s) => {
  var e, t = !((e = s.instance.persistence) == null || !e.get_property(Dr)), i = s.instance.config.capture_dead_clicks;
  return be(i) ? i : t;
};
class Xr {
  get lazyLoadedDeadClicksAutocapture() {
    return this.G;
  }
  constructor(e, t, i) {
    this.instance = e, this.isEnabled = t, this.onCapture = i, this.startIfEnabled();
  }
  onRemoteConfig(e) {
    this.instance.persistence && this.instance.persistence.register({ [Dr]: e?.captureDeadClicks }), this.startIfEnabled();
  }
  startIfEnabled() {
    this.isEnabled(this) && this.J(() => {
      this.V();
    });
  }
  J(e) {
    var t, i;
    (t = C.__PosthogExtensions__) != null && t.initDeadClicksAutocapture && e(), (i = C.__PosthogExtensions__) == null || i.loadExternalDependency == null || i.loadExternalDependency(this.instance, "dead-clicks-autocapture", (r) => {
      r ? Ot.error("failed to load script", r) : e();
    });
  }
  V() {
    var e;
    if (b) {
      if (!this.G && (e = C.__PosthogExtensions__) != null && e.initDeadClicksAutocapture) {
        var t = G(this.instance.config.capture_dead_clicks) ? this.instance.config.capture_dead_clicks : {};
        t.__onCapture = this.onCapture, this.G = C.__PosthogExtensions__.initDeadClicksAutocapture(this.instance, t), this.G.start(b), Ot.info("starting...");
      }
    } else Ot.error("`document` not found. Cannot start.");
  }
  stop() {
    this.G && (this.G.stop(), this.G = void 0, Ot.info("stopping..."));
  }
}
function ge(s, e, t, i, r) {
  return e > t && (E.warn("min cannot be greater than max."), e = t), ee(s) ? s > t ? (i && E.warn(i + " cannot be  greater than max: " + t + ". Using max value instead."), t) : s < e ? (i && E.warn(i + " cannot be less than min: " + e + ". Using min value instead."), e) : s : (i && E.warn(i + " must be a number. using max or fallback. max: " + t + ", fallback: " + r), ge(r || t, e, t, i));
}
class Qr {
  constructor(e) {
    this.K = {}, this.Y = () => {
      Object.keys(this.K).forEach((t) => {
        var i = this.X(t) + this.Z;
        i >= this.tt ? delete this.K[t] : this.it(t, i);
      });
    }, this.X = (t) => this.K[String(t)], this.it = (t, i) => {
      this.K[String(t)] = i;
    }, this.consumeRateLimit = (t) => {
      var i, r = (i = this.X(t)) !== null && i !== void 0 ? i : this.tt;
      if ((r = Math.max(r - 1, 0)) === 0) return !0;
      this.it(t, r);
      var n, a = r === 0;
      return a && ((n = this.et) == null || n.call(this, t)), a;
    }, this.rt = e, this.et = this.rt.et, this.tt = ge(this.rt.bucketSize, 0, 100, "rate limiter bucket size"), this.Z = ge(this.rt.refillRate, 0, this.tt, "rate limiter refill rate"), this.st = ge(this.rt.refillInterval, 0, 864e5, "rate limiter refill interval"), setInterval(() => {
      this.Y();
    }, this.st);
  }
}
var Mt = J("[ExceptionAutocapture]");
class Oa {
  constructor(e) {
    var t, i, r;
    this.nt = () => {
      var n;
      if (p && this.isEnabled && (n = C.__PosthogExtensions__) != null && n.errorWrappingFunctions) {
        var a = C.__PosthogExtensions__.errorWrappingFunctions.wrapOnError, o = C.__PosthogExtensions__.errorWrappingFunctions.wrapUnhandledRejection, l = C.__PosthogExtensions__.errorWrappingFunctions.wrapConsoleError;
        try {
          !this.ot && this.S.capture_unhandled_errors && (this.ot = a(this.captureException.bind(this))), !this.lt && this.S.capture_unhandled_rejections && (this.lt = o(this.captureException.bind(this))), !this.ut && this.S.capture_console_errors && (this.ut = l(this.captureException.bind(this)));
        } catch (u) {
          Mt.error("failed to start", u), this.ht();
        }
      }
    }, this._instance = e, this.dt = !((t = this._instance.persistence) == null || !t.props[Os]), this.S = this.vt(), this.ct = new Qr({ refillRate: (i = this._instance.config.error_tracking.__exceptionRateLimiterRefillRate) !== null && i !== void 0 ? i : 1, bucketSize: (r = this._instance.config.error_tracking.__exceptionRateLimiterBucketSize) !== null && r !== void 0 ? r : 10, refillInterval: 1e4 }), this.startIfEnabled();
  }
  vt() {
    var e = this._instance.config.capture_exceptions, t = { capture_unhandled_errors: !1, capture_unhandled_rejections: !1, capture_console_errors: !1 };
    return G(e) ? t = m({}, t, e) : (v(e) ? this.dt : e) && (t = m({}, t, { capture_unhandled_errors: !0, capture_unhandled_rejections: !0 })), t;
  }
  get isEnabled() {
    return this.S.capture_console_errors || this.S.capture_unhandled_errors || this.S.capture_unhandled_rejections;
  }
  startIfEnabled() {
    this.isEnabled && (Mt.info("enabled"), this.J(this.nt));
  }
  J(e) {
    var t, i;
    (t = C.__PosthogExtensions__) != null && t.errorWrappingFunctions && e(), (i = C.__PosthogExtensions__) == null || i.loadExternalDependency == null || i.loadExternalDependency(this._instance, "exception-autocapture", (r) => {
      if (r) return Mt.error("failed to load script", r);
      e();
    });
  }
  ht() {
    var e, t, i;
    (e = this.ot) == null || e.call(this), this.ot = void 0, (t = this.lt) == null || t.call(this), this.lt = void 0, (i = this.ut) == null || i.call(this), this.ut = void 0;
  }
  onRemoteConfig(e) {
    var t = e.autocaptureExceptions;
    this.dt = !!t || !1, this.S = this.vt(), this._instance.persistence && this._instance.persistence.register({ [Os]: this.dt }), this.startIfEnabled();
  }
  captureException(e) {
    var t, i = this._instance.requestRouter.endpointFor("ui");
    e.$exception_personURL = i + "/project/" + this._instance.config.token + "/person/" + this._instance.get_distinct_id();
    var r = (t = e.$exception_list[0].type) !== null && t !== void 0 ? t : "Exception";
    this.ct.consumeRateLimit(r) ? Mt.info("Skipping exception capture because of client rate limiting.", { exception: e.$exception_list[0].type }) : this._instance.exceptions.sendExceptionEvent(e);
  }
}
function en(s) {
  return !v(Event) && tn(s, Event);
}
function tn(s, e) {
  try {
    return s instanceof e;
  } catch {
    return !1;
  }
}
function sn(s) {
  switch (Object.prototype.toString.call(s)) {
    case "[object Error]":
    case "[object Exception]":
    case "[object DOMException]":
    case "[object DOMError]":
      return !0;
    default:
      return tn(s, Error);
  }
}
function Gt(s, e) {
  return Object.prototype.toString.call(s) === "[object " + e + "]";
}
function bi(s) {
  return Gt(s, "DOMError");
}
var Js = /\(error: (.*)\)/, Zs = 50, st = "?";
function wi(s, e, t, i) {
  var r = { platform: "web:javascript", filename: s, function: e === "<anonymous>" ? st : e, in_app: !0 };
  return v(t) || (r.lineno = t), v(i) || (r.colno = i), r;
}
var Ma = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i, La = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i, Na = /\((\S*)(?::(\d+))(?::(\d+))\)/, Da = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i, ja = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i, qa = function() {
  for (var s = arguments.length, e = new Array(s), t = 0; t < s; t++) e[t] = arguments[t];
  var i = e.sort((r, n) => r[0] - n[0]).map((r) => r[1]);
  return function(r, n) {
    n === void 0 && (n = 0);
    for (var a = [], o = r.split(`
`), l = n; l < o.length; l++) {
      var u = o[l];
      if (!(u.length > 1024)) {
        var c = Js.test(u) ? u.replace(Js, "$1") : u;
        if (!c.match(/\S*Error: /)) {
          for (var d of i) {
            var h = d(c);
            if (h) {
              a.push(h);
              break;
            }
          }
          if (a.length >= Zs) break;
        }
      }
    }
    return function(g) {
      if (!g.length) return [];
      var _ = Array.from(g);
      return _.reverse(), _.slice(0, Zs).map((f) => m({}, f, { filename: f.filename || Ba(_).filename, function: f.function || st }));
    }(a);
  };
}([30, (s) => {
  var e = Ma.exec(s);
  if (e) {
    var [, t, i, r] = e;
    return wi(t, st, +i, +r);
  }
  var n = La.exec(s);
  if (n) {
    if (n[2] && n[2].indexOf("eval") === 0) {
      var a = Na.exec(n[2]);
      a && (n[2] = a[1], n[3] = a[2], n[4] = a[3]);
    }
    var [o, l] = Qs(n[1] || st, n[2]);
    return wi(l, o, n[3] ? +n[3] : void 0, n[4] ? +n[4] : void 0);
  }
}], [50, (s) => {
  var e = Da.exec(s);
  if (e) {
    if (e[3] && e[3].indexOf(" > eval") > -1) {
      var t = ja.exec(e[3]);
      t && (e[1] = e[1] || "eval", e[3] = t[1], e[4] = t[2], e[5] = "");
    }
    var i = e[3], r = e[1] || st;
    return [r, i] = Qs(r, i), wi(i, r, e[4] ? +e[4] : void 0, e[5] ? +e[5] : void 0);
  }
}]);
function Ba(s) {
  return s[s.length - 1] || {};
}
var Lt, Xs, xi, Qs = (s, e) => {
  var t = s.indexOf("safari-extension") !== -1, i = s.indexOf("safari-web-extension") !== -1;
  return t || i ? [s.indexOf("@") !== -1 ? s.split("@")[0] : st, t ? "safari-extension:" + e : "safari-web-extension:" + e] : [s, e];
}, Ha = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i;
function hs(s, e) {
  e === void 0 && (e = 0);
  var t = s.stacktrace || s.stack || "", i = function(a) {
    return a && Ua.test(a.message) ? 1 : 0;
  }(s);
  try {
    var r = qa, n = function(a, o) {
      var l = function(u) {
        var c = globalThis._posthogChunkIds;
        if (!c) return {};
        var d = Object.keys(c);
        return xi && d.length === Xs || (Xs = d.length, xi = d.reduce((h, g) => {
          Lt || (Lt = {});
          var _ = Lt[g];
          if (_) h[_[0]] = _[1];
          else for (var f = u(g), y = f.length - 1; y >= 0; y--) {
            var S = f[y], k = S?.filename, I = c[g];
            if (k && I) {
              h[k] = I, Lt[g] = [k, I];
              break;
            }
          }
          return h;
        }, {})), xi;
      }(o);
      return a.forEach((u) => {
        u.filename && (u.chunk_id = l[u.filename]);
      }), a;
    }(r(t, i), r);
    return n.slice(0, n.length - e);
  } catch {
  }
  return [];
}
var Ua = /Minified React error #\d+;/i;
function Ga(s, e) {
  var t, i, r = hs(s), n = (t = e?.handled) === null || t === void 0 || t, a = (i = e?.synthetic) !== null && i !== void 0 && i;
  return { type: e != null && e.overrideExceptionType ? e.overrideExceptionType : s.name, value: function(o) {
    var l = o.message;
    return l.error && typeof l.error.message == "string" ? String(l.error.message) : String(l);
  }(s), stacktrace: { frames: r, type: "raw" }, mechanism: { handled: n, synthetic: a } };
}
function rn(s, e) {
  var t = Ga(s, e);
  return s.cause && sn(s.cause) && s.cause !== s ? [t, ...rn(s.cause, { handled: e?.handled, synthetic: e?.synthetic })] : [t];
}
function Ai(s, e) {
  return { $exception_list: rn(s, e), $exception_level: "error" };
}
function Ei(s, e) {
  var t, i, r, n = (t = e?.handled) === null || t === void 0 || t, a = (i = e?.synthetic) === null || i === void 0 || i, o = { type: e != null && e.overrideExceptionType ? e.overrideExceptionType : (r = e?.defaultExceptionType) !== null && r !== void 0 ? r : "Error", value: s || e?.defaultExceptionMessage, mechanism: { handled: n, synthetic: a } };
  if (e != null && e.syntheticException) {
    var l = hs(e.syntheticException, 1);
    l.length && (o.stacktrace = { frames: l, type: "raw" });
  }
  return { $exception_list: [o], $exception_level: "error" };
}
function za(s) {
  return z(s) && !Mi(s) && ta.indexOf(s) >= 0;
}
function Wa(s, e) {
  var t, i, r = (t = e?.handled) === null || t === void 0 || t, n = (i = e?.synthetic) === null || i === void 0 || i, a = e != null && e.overrideExceptionType ? e.overrideExceptionType : en(s) ? s.constructor.name : "Error", o = "Non-Error 'exception' captured with keys: " + function(c, d) {
    d === void 0 && (d = 40);
    var h = Object.keys(c);
    if (h.sort(), !h.length) return "[object has no keys]";
    for (var g = h.length; g > 0; g--) {
      var _ = h.slice(0, g).join(", ");
      if (!(_.length > d)) return g === h.length || _.length <= d ? _ : _.slice(0, d) + "...";
    }
    return "";
  }(s), l = { type: a, value: o, mechanism: { handled: r, synthetic: n } };
  if (e != null && e.syntheticException) {
    var u = hs(e?.syntheticException, 1);
    u.length && (l.stacktrace = { frames: u, type: "raw" });
  }
  return { $exception_list: [l], $exception_level: za(s.level) ? s.level : "error" };
}
function Va(s, e) {
  var { error: t, event: i } = s, r = { $exception_list: [] }, n = t || i;
  if (bi(n) || function(h) {
    return Gt(h, "DOMException");
  }(n)) {
    var a = n;
    if (function(h) {
      return "stack" in h;
    }(n)) r = Ai(n, e);
    else {
      var o = a.name || (bi(a) ? "DOMError" : "DOMException"), l = a.message ? o + ": " + a.message : o;
      r = Ei(l, m({}, e, { overrideExceptionType: bi(a) ? "DOMError" : "DOMException", defaultExceptionMessage: l }));
    }
    return "code" in a && (r.$exception_DOMException_code = "" + a.code), r;
  }
  if (function(h) {
    return Gt(h, "ErrorEvent");
  }(n) && n.error) return Ai(n.error, e);
  if (sn(n)) return Ai(n, e);
  if (function(h) {
    return Gt(h, "Object");
  }(n) || en(n)) return Wa(n, e);
  if (v(t) && z(i)) {
    var u = "Error", c = i, d = i.match(Ha);
    return d && (u = d[1], c = d[2]), Ei(c, m({}, e, { overrideExceptionType: u, defaultExceptionMessage: c }));
  }
  return Ei(n, e);
}
function er(s, e, t) {
  try {
    if (!(e in s)) return () => {
    };
    var i = s[e], r = t(i);
    return fe(r) && (r.prototype = r.prototype || {}, Object.defineProperties(r, { __posthog_wrapped__: { enumerable: !1, value: !0 } })), s[e] = r, () => {
      s[e] = i;
    };
  } catch {
    return () => {
    };
  }
}
class Ya {
  constructor(e) {
    var t;
    this._instance = e, this.ft = (p == null || (t = p.location) == null ? void 0 : t.pathname) || "";
  }
  get isEnabled() {
    return this._instance.config.capture_pageview === "history_change";
  }
  startIfEnabled() {
    this.isEnabled && (E.info("History API monitoring enabled, starting..."), this.monitorHistoryChanges());
  }
  stop() {
    this.gt && this.gt(), this.gt = void 0, E.info("History API monitoring stopped");
  }
  monitorHistoryChanges() {
    var e, t;
    if (p && p.history) {
      var i = this;
      (e = p.history.pushState) != null && e.__posthog_wrapped__ || er(p.history, "pushState", (r) => function(n, a, o) {
        r.call(this, n, a, o), i._t("pushState");
      }), (t = p.history.replaceState) != null && t.__posthog_wrapped__ || er(p.history, "replaceState", (r) => function(n, a, o) {
        r.call(this, n, a, o), i._t("replaceState");
      }), this.bt();
    }
  }
  _t(e) {
    try {
      var t, i = p == null || (t = p.location) == null ? void 0 : t.pathname;
      if (!i) return;
      i !== this.ft && this.isEnabled && this._instance.capture("$pageview", { navigation_type: e }), this.ft = i;
    } catch (r) {
      E.error("Error capturing " + e + " pageview", r);
    }
  }
  bt() {
    if (!this.gt) {
      var e = () => {
        this._t("popstate");
      };
      U(p, "popstate", e), this.gt = () => {
        p && p.removeEventListener("popstate", e);
      };
    }
  }
}
function ti(s) {
  var e, t;
  return ((e = JSON.stringify(s, (t = [], function(i, r) {
    if (G(r)) {
      for (; t.length > 0 && t[t.length - 1] !== this; ) t.pop();
      return t.includes(r) ? "[Circular]" : (t.push(r), r);
    }
    return r;
  }))) == null ? void 0 : e.length) || 0;
}
function Ki(s, e) {
  if (e === void 0 && (e = 66060288e-1), s.size >= e && s.data.length > 1) {
    var t = Math.floor(s.data.length / 2), i = s.data.slice(0, t), r = s.data.slice(t);
    return [Ki({ size: ti(i), data: i, sessionId: s.sessionId, windowId: s.windowId }), Ki({ size: ti(r), data: r, sessionId: s.sessionId, windowId: s.windowId })].flatMap((n) => n);
  }
  return [s];
}
var Ce = ((s) => (s[s.DomContentLoaded = 0] = "DomContentLoaded", s[s.Load = 1] = "Load", s[s.FullSnapshot = 2] = "FullSnapshot", s[s.IncrementalSnapshot = 3] = "IncrementalSnapshot", s[s.Meta = 4] = "Meta", s[s.Custom = 5] = "Custom", s[s.Plugin = 6] = "Plugin", s))(Ce || {}), me = ((s) => (s[s.Mutation = 0] = "Mutation", s[s.MouseMove = 1] = "MouseMove", s[s.MouseInteraction = 2] = "MouseInteraction", s[s.Scroll = 3] = "Scroll", s[s.ViewportResize = 4] = "ViewportResize", s[s.Input = 5] = "Input", s[s.TouchMove = 6] = "TouchMove", s[s.MediaInteraction = 7] = "MediaInteraction", s[s.StyleSheetRule = 8] = "StyleSheetRule", s[s.CanvasMutation = 9] = "CanvasMutation", s[s.Font = 10] = "Font", s[s.Log = 11] = "Log", s[s.Drag = 12] = "Drag", s[s.StyleDeclaration = 13] = "StyleDeclaration", s[s.Selection = 14] = "Selection", s[s.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", s[s.CustomElement = 16] = "CustomElement", s))(me || {}), Ji = "[SessionRecording]", Zi = "redacted", Nt = { initiatorTypes: ["audio", "beacon", "body", "css", "early-hint", "embed", "fetch", "frame", "iframe", "icon", "image", "img", "input", "link", "navigation", "object", "ping", "script", "track", "video", "xmlhttprequest"], maskRequestFn: (s) => s, recordHeaders: !1, recordBody: !1, recordInitialRequests: !1, recordPerformance: !1, performanceEntryTypeToObserve: ["first-input", "navigation", "paint", "resource"], payloadSizeLimitBytes: 1e6, payloadHostDenyList: [".lr-ingest.io", ".ingest.sentry.io", ".clarity.ms", "analytics.google.com", "bam.nr-data.net"] }, Ka = ["authorization", "x-forwarded-for", "authorization", "cookie", "set-cookie", "x-api-key", "x-real-ip", "remote-addr", "forwarded", "proxy-authorization", "x-csrf-token", "x-csrftoken", "x-xsrf-token"], Ja = ["password", "secret", "passwd", "api_key", "apikey", "auth", "credentials", "mysql_pwd", "privatekey", "private_key", "token"], Za = ["/s/", "/e/", "/i/"];
function tr(s, e, t, i) {
  if (O(s)) return s;
  var r = e?.["content-length"] || function(n) {
    return new Blob([n]).size;
  }(s);
  return z(r) && (r = parseInt(r)), r > t ? Ji + " " + i + " body too large to record (" + r + " bytes)" : s;
}
function ir(s, e) {
  if (O(s)) return s;
  var t = s;
  return at(t, !1) || (t = Ji + " " + e + " body " + Zi), N(Ja, (i) => {
    var r, n;
    (r = t) != null && r.length && ((n = t) == null ? void 0 : n.indexOf(i)) !== -1 && (t = Ji + " " + e + " body " + Zi + " as might contain: " + i);
  }), t;
}
var Xa = (s, e) => {
  var t, i, r, n = { payloadSizeLimitBytes: Nt.payloadSizeLimitBytes, performanceEntryTypeToObserve: [...Nt.performanceEntryTypeToObserve], payloadHostDenyList: [...e.payloadHostDenyList || [], ...Nt.payloadHostDenyList] }, a = s.session_recording.recordHeaders !== !1 && e.recordHeaders, o = s.session_recording.recordBody !== !1 && e.recordBody, l = s.capture_performance !== !1 && e.recordPerformance, u = (t = n, r = Math.min(1e6, (i = t.payloadSizeLimitBytes) !== null && i !== void 0 ? i : 1e6), (h) => (h != null && h.requestBody && (h.requestBody = tr(h.requestBody, h.requestHeaders, r, "Request")), h != null && h.responseBody && (h.responseBody = tr(h.responseBody, h.responseHeaders, r, "Response")), h)), c = (h) => {
    return u(((f, y) => {
      var S, k = ot(f.name), I = y.indexOf("http") === 0 ? (S = ot(y)) == null ? void 0 : S.pathname : y;
      I === "/" && (I = "");
      var F = k?.pathname.replace(I || "", "");
      if (!(k && F && Za.some((M) => F.indexOf(M) === 0))) return f;
    })((_ = (g = h).requestHeaders, O(_) || N(Object.keys(_ ?? {}), (f) => {
      Ka.includes(f.toLowerCase()) && (_[f] = Zi);
    }), g), s.api_host));
    var g, _;
  }, d = fe(s.session_recording.maskNetworkRequestFn);
  return d && fe(s.session_recording.maskCapturedNetworkRequestFn) && E.warn("Both `maskNetworkRequestFn` and `maskCapturedNetworkRequestFn` are defined. `maskNetworkRequestFn` will be ignored."), d && (s.session_recording.maskCapturedNetworkRequestFn = (h) => {
    var g = s.session_recording.maskNetworkRequestFn({ url: h.name });
    return m({}, h, { name: g?.url });
  }), n.maskRequestFn = fe(s.session_recording.maskCapturedNetworkRequestFn) ? (h) => {
    var g, _ = c(h);
    return _ && (g = s.session_recording.maskCapturedNetworkRequestFn == null ? void 0 : s.session_recording.maskCapturedNetworkRequestFn(_)) !== null && g !== void 0 ? g : void 0;
  } : (h) => function(g) {
    if (!v(g)) return g.requestBody = ir(g.requestBody, "Request"), g.responseBody = ir(g.responseBody, "Response"), g;
  }(c(h)), m({}, Nt, n, { recordHeaders: a, recordBody: o, recordPerformance: l, recordInitialRequests: l });
};
class Qa {
  constructor(e, t) {
    var i, r;
    t === void 0 && (t = {}), this.yt = {}, this.wt = (n) => {
      if (!this.yt[n]) {
        var a, o;
        this.yt[n] = !0;
        var l = this.St(n);
        (a = (o = this.rt).onBlockedNode) == null || a.call(o, n, l);
      }
    }, this.$t = (n) => {
      var a = this.St(n);
      if (a?.nodeName !== "svg" && a instanceof Element) {
        var o = a.closest("svg");
        if (o) return [this._rrweb.mirror.getId(o), o];
      }
      return [n, a];
    }, this.St = (n) => this._rrweb.mirror.getNode(n), this.kt = (n) => {
      var a, o, l, u, c, d, h, g;
      return ((a = (o = n.removes) == null ? void 0 : o.length) !== null && a !== void 0 ? a : 0) + ((l = (u = n.attributes) == null ? void 0 : u.length) !== null && l !== void 0 ? l : 0) + ((c = (d = n.texts) == null ? void 0 : d.length) !== null && c !== void 0 ? c : 0) + ((h = (g = n.adds) == null ? void 0 : g.length) !== null && h !== void 0 ? h : 0);
    }, this.throttleMutations = (n) => {
      if (n.type !== 3 || n.data.source !== 0) return n;
      var a = n.data, o = this.kt(a);
      a.attributes && (a.attributes = a.attributes.filter((u) => {
        var [c] = this.$t(u.id);
        return !this.ct.consumeRateLimit(c) && u;
      }));
      var l = this.kt(a);
      return l !== 0 || o === l ? n : void 0;
    }, this._rrweb = e, this.rt = t, this.ct = new Qr({ bucketSize: (i = this.rt.bucketSize) !== null && i !== void 0 ? i : 100, refillRate: (r = this.rt.refillRate) !== null && r !== void 0 ? r : 10, refillInterval: 1e3, et: this.wt });
  }
}
var _e = Uint8Array, ue = Uint16Array, lt = Uint32Array, ds = new _e([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]), gs = new _e([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]), sr = new _e([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]), nn = function(s, e) {
  for (var t = new ue(31), i = 0; i < 31; ++i) t[i] = e += 1 << s[i - 1];
  var r = new lt(t[30]);
  for (i = 1; i < 30; ++i) for (var n = t[i]; n < t[i + 1]; ++n) r[n] = n - t[i] << 5 | i;
  return [t, r];
}, an = nn(ds, 2), eo = an[0], Xi = an[1];
eo[28] = 258, Xi[258] = 28;
for (var rr = nn(gs, 0)[1], on = new ue(32768), q = 0; q < 32768; ++q) {
  var He = (43690 & q) >>> 1 | (21845 & q) << 1;
  He = (61680 & (He = (52428 & He) >>> 2 | (13107 & He) << 2)) >>> 4 | (3855 & He) << 4, on[q] = ((65280 & He) >>> 8 | (255 & He) << 8) >>> 1;
}
var At = function(s, e, t) {
  for (var i = s.length, r = 0, n = new ue(e); r < i; ++r) ++n[s[r] - 1];
  var a, o = new ue(e);
  for (r = 0; r < e; ++r) o[r] = o[r - 1] + n[r - 1] << 1;
  for (a = new ue(i), r = 0; r < i; ++r) a[r] = on[o[s[r] - 1]++] >>> 15 - s[r];
  return a;
}, Ve = new _e(288);
for (q = 0; q < 144; ++q) Ve[q] = 8;
for (q = 144; q < 256; ++q) Ve[q] = 9;
for (q = 256; q < 280; ++q) Ve[q] = 7;
for (q = 280; q < 288; ++q) Ve[q] = 8;
var ii = new _e(32);
for (q = 0; q < 32; ++q) ii[q] = 5;
var to = At(Ve, 9), io = At(ii, 5), ln = function(s) {
  return (s / 8 >> 0) + (7 & s && 1);
}, un = function(s, e, t) {
  (t == null || t > s.length) && (t = s.length);
  var i = new (s instanceof ue ? ue : s instanceof lt ? lt : _e)(t - e);
  return i.set(s.subarray(e, t)), i;
}, Se = function(s, e, t) {
  t <<= 7 & e;
  var i = e / 8 >> 0;
  s[i] |= t, s[i + 1] |= t >>> 8;
}, dt = function(s, e, t) {
  t <<= 7 & e;
  var i = e / 8 >> 0;
  s[i] |= t, s[i + 1] |= t >>> 8, s[i + 2] |= t >>> 16;
}, Si = function(s, e) {
  for (var t = [], i = 0; i < s.length; ++i) s[i] && t.push({ s: i, f: s[i] });
  var r = t.length, n = t.slice();
  if (!r) return [new _e(0), 0];
  if (r == 1) {
    var a = new _e(t[0].s + 1);
    return a[t[0].s] = 1, [a, 1];
  }
  t.sort(function(M, w) {
    return M.f - w.f;
  }), t.push({ s: -1, f: 25001 });
  var o = t[0], l = t[1], u = 0, c = 1, d = 2;
  for (t[0] = { s: -1, f: o.f + l.f, l: o, r: l }; c != r - 1; ) o = t[t[u].f < t[d].f ? u++ : d++], l = t[u != c && t[u].f < t[d].f ? u++ : d++], t[c++] = { s: -1, f: o.f + l.f, l: o, r: l };
  var h = n[0].s;
  for (i = 1; i < r; ++i) n[i].s > h && (h = n[i].s);
  var g = new ue(h + 1), _ = Qi(t[c - 1], g, 0);
  if (_ > e) {
    i = 0;
    var f = 0, y = _ - e, S = 1 << y;
    for (n.sort(function(M, w) {
      return g[w.s] - g[M.s] || M.f - w.f;
    }); i < r; ++i) {
      var k = n[i].s;
      if (!(g[k] > e)) break;
      f += S - (1 << _ - g[k]), g[k] = e;
    }
    for (f >>>= y; f > 0; ) {
      var I = n[i].s;
      g[I] < e ? f -= 1 << e - g[I]++ - 1 : ++i;
    }
    for (; i >= 0 && f; --i) {
      var F = n[i].s;
      g[F] == e && (--g[F], ++f);
    }
    _ = e;
  }
  return [new _e(g), _];
}, Qi = function(s, e, t) {
  return s.s == -1 ? Math.max(Qi(s.l, e, t + 1), Qi(s.r, e, t + 1)) : e[s.s] = t;
}, nr = function(s) {
  for (var e = s.length; e && !s[--e]; ) ;
  for (var t = new ue(++e), i = 0, r = s[0], n = 1, a = function(l) {
    t[i++] = l;
  }, o = 1; o <= e; ++o) if (s[o] == r && o != e) ++n;
  else {
    if (!r && n > 2) {
      for (; n > 138; n -= 138) a(32754);
      n > 2 && (a(n > 10 ? n - 11 << 5 | 28690 : n - 3 << 5 | 12305), n = 0);
    } else if (n > 3) {
      for (a(r), --n; n > 6; n -= 6) a(8304);
      n > 2 && (a(n - 3 << 5 | 8208), n = 0);
    }
    for (; n--; ) a(r);
    n = 1, r = s[o];
  }
  return [t.subarray(0, i), e];
}, gt = function(s, e) {
  for (var t = 0, i = 0; i < e.length; ++i) t += s[i] * e[i];
  return t;
}, es = function(s, e, t) {
  var i = t.length, r = ln(e + 2);
  s[r] = 255 & i, s[r + 1] = i >>> 8, s[r + 2] = 255 ^ s[r], s[r + 3] = 255 ^ s[r + 1];
  for (var n = 0; n < i; ++n) s[r + n + 4] = t[n];
  return 8 * (r + 4 + i);
}, ar = function(s, e, t, i, r, n, a, o, l, u, c) {
  Se(e, c++, t), ++r[256];
  for (var d = Si(r, 15), h = d[0], g = d[1], _ = Si(n, 15), f = _[0], y = _[1], S = nr(h), k = S[0], I = S[1], F = nr(f), M = F[0], w = F[1], x = new ue(19), A = 0; A < k.length; ++A) x[31 & k[A]]++;
  for (A = 0; A < M.length; ++A) x[31 & M[A]]++;
  for (var T = Si(x, 7), R = T[0], D = T[1], j = 19; j > 4 && !R[sr[j - 1]]; --j) ;
  var $, H, L, ce, re = u + 5 << 3, Y = gt(r, Ve) + gt(n, ii) + a, ne = gt(r, h) + gt(n, f) + a + 14 + 3 * j + gt(x, R) + (2 * x[16] + 3 * x[17] + 7 * x[18]);
  if (re <= Y && re <= ne) return es(e, c, s.subarray(l, l + u));
  if (Se(e, c, 1 + (ne < Y)), c += 2, ne < Y) {
    $ = At(h, g), H = h, L = At(f, y), ce = f;
    var Te = At(R, D);
    for (Se(e, c, I - 257), Se(e, c + 5, w - 1), Se(e, c + 10, j - 4), c += 14, A = 0; A < j; ++A) Se(e, c + 3 * A, R[sr[A]]);
    c += 3 * j;
    for (var Je = [k, M], ie = 0; ie < 2; ++ie) {
      var pe = Je[ie];
      for (A = 0; A < pe.length; ++A) {
        var he = 31 & pe[A];
        Se(e, c, Te[he]), c += R[he], he > 15 && (Se(e, c, pe[A] >>> 5 & 127), c += pe[A] >>> 12);
      }
    }
  } else $ = to, H = Ve, L = io, ce = ii;
  for (A = 0; A < o; ++A) if (i[A] > 255) {
    he = i[A] >>> 18 & 31, dt(e, c, $[he + 257]), c += H[he + 257], he > 7 && (Se(e, c, i[A] >>> 23 & 31), c += ds[he]);
    var Ze = 31 & i[A];
    dt(e, c, L[Ze]), c += ce[Ze], Ze > 3 && (dt(e, c, i[A] >>> 5 & 8191), c += gs[Ze]);
  } else dt(e, c, $[i[A]]), c += H[i[A]];
  return dt(e, c, $[256]), c + H[256];
}, so = new lt([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]), ro = function() {
  for (var s = new lt(256), e = 0; e < 256; ++e) {
    for (var t = e, i = 9; --i; ) t = (1 & t && 3988292384) ^ t >>> 1;
    s[e] = t;
  }
  return s;
}(), no = function() {
  var s = 4294967295;
  return { p: function(e) {
    for (var t = s, i = 0; i < e.length; ++i) t = ro[255 & t ^ e[i]] ^ t >>> 8;
    s = t;
  }, d: function() {
    return 4294967295 ^ s;
  } };
}, ao = function(s, e, t, i, r) {
  return function(n, a, o, l, u, c) {
    var d = n.length, h = new _e(l + d + 5 * (1 + Math.floor(d / 7e3)) + u), g = h.subarray(l, h.length - u), _ = 0;
    if (!a || d < 8) for (var f = 0; f <= d; f += 65535) {
      var y = f + 65535;
      y < d ? _ = es(g, _, n.subarray(f, y)) : (g[f] = c, _ = es(g, _, n.subarray(f, d)));
    }
    else {
      for (var S = so[a - 1], k = S >>> 13, I = 8191 & S, F = (1 << o) - 1, M = new ue(32768), w = new ue(F + 1), x = Math.ceil(o / 3), A = 2 * x, T = function(fi) {
        return (n[fi] ^ n[fi + 1] << x ^ n[fi + 2] << A) & F;
      }, R = new lt(25e3), D = new ue(288), j = new ue(32), $ = 0, H = 0, L = (f = 0, 0), ce = 0, re = 0; f < d; ++f) {
        var Y = T(f), ne = 32767 & f, Te = w[Y];
        if (M[ne] = Te, w[Y] = ne, ce <= f) {
          var Je = d - f;
          if (($ > 7e3 || L > 24576) && Je > 423) {
            _ = ar(n, g, 0, R, D, j, H, L, re, f - re, _), L = $ = H = 0, re = f;
            for (var ie = 0; ie < 286; ++ie) D[ie] = 0;
            for (ie = 0; ie < 30; ++ie) j[ie] = 0;
          }
          var pe = 2, he = 0, Ze = I, Fe = ne - Te & 32767;
          if (Je > 2 && Y == T(f - Fe)) for (var Hn = Math.min(k, Je) - 1, Un = Math.min(32767, f), Gn = Math.min(258, Je); Fe <= Un && --Ze && ne != Te; ) {
            if (n[f + pe] == n[f + pe - Fe]) {
              for (var Pe = 0; Pe < Gn && n[f + Pe] == n[f + Pe - Fe]; ++Pe) ;
              if (Pe > pe) {
                if (pe = Pe, he = Fe, Pe > Hn) break;
                var zn = Math.min(Fe, Pe - 2), As = 0;
                for (ie = 0; ie < zn; ++ie) {
                  var pi = f - Fe + ie + 32768 & 32767, Es = pi - M[pi] + 32768 & 32767;
                  Es > As && (As = Es, Te = pi);
                }
              }
            }
            Fe += (ne = Te) - (Te = M[ne]) + 32768 & 32767;
          }
          if (he) {
            R[L++] = 268435456 | Xi[pe] << 18 | rr[he];
            var Ss = 31 & Xi[pe], ks = 31 & rr[he];
            H += ds[Ss] + gs[ks], ++D[257 + Ss], ++j[ks], ce = f + pe, ++$;
          } else R[L++] = n[f], ++D[n[f]];
        }
      }
      _ = ar(n, g, c, R, D, j, H, L, re, f - re, _);
    }
    return un(h, 0, l + ln(_) + u);
  }(s, e.level == null ? 6 : e.level, e.mem == null ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(s.length)))) : 12 + e.mem, t, i, !0);
}, ts = function(s, e, t) {
  for (; t; ++e) s[e] = t, t >>>= 8;
}, oo = function(s, e) {
  var t = e.filename;
  if (s[0] = 31, s[1] = 139, s[2] = 8, s[8] = e.level < 2 ? 4 : e.level == 9 ? 2 : 0, s[9] = 3, e.mtime != 0 && ts(s, 4, Math.floor(new Date(e.mtime || Date.now()) / 1e3)), t) {
    s[3] = 8;
    for (var i = 0; i <= t.length; ++i) s[i + 10] = t.charCodeAt(i);
  }
}, lo = function(s) {
  return 10 + (s.filename && s.filename.length + 1 || 0);
};
function cn(s, e) {
  e === void 0 && (e = {});
  var t = no(), i = s.length;
  t.p(s);
  var r = ao(s, e, lo(e), 8), n = r.length;
  return oo(r, e), ts(r, n - 8, t.d()), ts(r, n - 4, i), r;
}
function hn(s, e) {
  var t = s.length;
  if (typeof TextEncoder < "u") return new TextEncoder().encode(s);
  for (var i = new _e(s.length + (s.length >>> 1)), r = 0, n = function(u) {
    i[r++] = u;
  }, a = 0; a < t; ++a) {
    if (r + 5 > i.length) {
      var o = new _e(r + 8 + (t - a << 1));
      o.set(i), i = o;
    }
    var l = s.charCodeAt(a);
    l < 128 || e ? n(l) : l < 2048 ? (n(192 | l >>> 6), n(128 | 63 & l)) : l > 55295 && l < 57344 ? (n(240 | (l = 65536 + (1047552 & l) | 1023 & s.charCodeAt(++a)) >>> 18), n(128 | l >>> 12 & 63), n(128 | l >>> 6 & 63), n(128 | 63 & l)) : (n(224 | l >>> 12), n(128 | l >>> 6 & 63), n(128 | 63 & l));
  }
  return un(i, 0, r);
}
function uo(s, e) {
  return function(t) {
    for (var i = 0, r = 0; r < t.length; r++) i = (i << 5) - i + t.charCodeAt(r), i |= 0;
    return Math.abs(i);
  }(s) % 100 < ge(100 * e, 0, 100);
}
var je = "disabled", ps = "sampled", si = "active", Ye = "buffering", fs = "paused", _s = "trigger", Ae = _s + "_activated", te = _s + "_pending", Ee = _s + "_" + je;
function or(s, e) {
  return e.some((t) => t.matching === "regex" && new RegExp(t.url).test(s));
}
class dn {
  constructor(e) {
    this.xt = e;
  }
  triggerStatus(e) {
    var t = this.xt.map((i) => i.triggerStatus(e));
    return t.includes(Ae) ? Ae : t.includes(te) ? te : Ee;
  }
  stop() {
    this.xt.forEach((e) => e.stop());
  }
}
class gn {
  constructor(e) {
    this.xt = e;
  }
  triggerStatus(e) {
    var t = /* @__PURE__ */ new Set();
    for (var i of this.xt) t.add(i.triggerStatus(e));
    switch (t.delete(Ee), t.size) {
      case 0:
        return Ee;
      case 1:
        return Array.from(t)[0];
      default:
        return te;
    }
  }
  stop() {
    this.xt.forEach((e) => e.stop());
  }
}
class co {
  triggerStatus() {
    return te;
  }
  stop() {
  }
}
class ho {
  constructor(e) {
    this.Et = [], this.It = [], this.urlBlocked = !1, this._instance = e;
  }
  onRemoteConfig(e) {
    var t, i;
    this.Et = ((t = e.sessionRecording) == null ? void 0 : t.urlTriggers) || [], this.It = ((i = e.sessionRecording) == null ? void 0 : i.urlBlocklist) || [];
  }
  Pt(e) {
    var t;
    return this.Et.length === 0 ? Ee : ((t = this._instance) == null ? void 0 : t.get_property(ji)) === e ? Ae : te;
  }
  triggerStatus(e) {
    var t = this.Pt(e), i = t === Ae ? Ae : t === te ? te : Ee;
    return this._instance.register_for_session({ $sdk_debug_replay_url_trigger_status: i }), i;
  }
  checkUrlTriggerConditions(e, t, i) {
    if (p !== void 0 && p.location.href) {
      var r = p.location.href, n = this.urlBlocked, a = or(r, this.It);
      n && a || (a && !n ? e() : !a && n && t(), or(r, this.Et) && i("url"));
    }
  }
  stop() {
  }
}
class go {
  constructor(e) {
    this.linkedFlag = null, this.linkedFlagSeen = !1, this.Rt = () => {
    }, this._instance = e;
  }
  triggerStatus() {
    var e = te;
    return O(this.linkedFlag) && (e = Ee), this.linkedFlagSeen && (e = Ae), this._instance.register_for_session({ $sdk_debug_replay_linked_flag_trigger_status: e }), e;
  }
  onRemoteConfig(e, t) {
    var i;
    if (this.linkedFlag = ((i = e.sessionRecording) == null ? void 0 : i.linkedFlag) || null, !O(this.linkedFlag) && !this.linkedFlagSeen) {
      var r = z(this.linkedFlag) ? this.linkedFlag : this.linkedFlag.flag, n = z(this.linkedFlag) ? null : this.linkedFlag.variant;
      this.Rt = this._instance.onFeatureFlags((a, o) => {
        var l = !1;
        if (G(o) && r in o) {
          var u = o[r];
          l = be(u) ? u === !0 : n ? u === n : !!u;
        }
        this.linkedFlagSeen = l, l && t(r, n);
      });
    }
  }
  stop() {
    this.Rt();
  }
}
class po {
  constructor(e) {
    this.Tt = [], this._instance = e;
  }
  onRemoteConfig(e) {
    var t;
    this.Tt = ((t = e.sessionRecording) == null ? void 0 : t.eventTriggers) || [];
  }
  Mt(e) {
    var t;
    return this.Tt.length === 0 ? Ee : ((t = this._instance) == null ? void 0 : t.get_property(qi)) === e ? Ae : te;
  }
  triggerStatus(e) {
    var t = this.Mt(e), i = t === Ae ? Ae : t === te ? te : Ee;
    return this._instance.register_for_session({ $sdk_debug_replay_event_trigger_status: i }), i;
  }
  stop() {
  }
}
function fo(s) {
  return s.isRecordingEnabled ? Ye : je;
}
function _o(s) {
  if (!s.receivedFlags) return Ye;
  if (!s.isRecordingEnabled) return je;
  if (s.urlTriggerMatching.urlBlocked) return fs;
  var e = s.isSampled === !0, t = new dn([s.eventTriggerMatching, s.urlTriggerMatching, s.linkedFlagMatching]).triggerStatus(s.sessionId);
  return e ? ps : t === Ae ? si : t === te ? Ye : s.isSampled === !1 ? je : si;
}
function vo(s) {
  if (!s.receivedFlags) return Ye;
  if (!s.isRecordingEnabled) return je;
  if (s.urlTriggerMatching.urlBlocked) return fs;
  var e = new gn([s.eventTriggerMatching, s.urlTriggerMatching, s.linkedFlagMatching]).triggerStatus(s.sessionId), t = e !== Ee, i = be(s.isSampled);
  return t && e === te ? Ye : t && e === Ee || i && !s.isSampled ? je : s.isSampled === !0 ? ps : si;
}
var yt = "[SessionRecording]", X = J(yt);
function Dt() {
  var s;
  return C == null || (s = C.__PosthogExtensions__) == null || (s = s.rrweb) == null ? void 0 : s.record;
}
var mo = 3e5, yo = [me.MouseMove, me.MouseInteraction, me.Scroll, me.ViewportResize, me.Input, me.TouchMove, me.MediaInteraction, me.Drag], lr = (s) => ({ rrwebMethod: s, enqueuedAt: Date.now(), attempt: 1 });
function Ue(s) {
  return function(e, t) {
    for (var i = "", r = 0; r < e.length; ) {
      var n = e[r++];
      i += String.fromCharCode(n);
    }
    return i;
  }(cn(hn(JSON.stringify(s))));
}
function ur(s) {
  return s.type === Ce.Custom && s.data.tag === "sessionIdle";
}
class bo {
  get sessionId() {
    return this.Ct;
  }
  get Ft() {
    return this._instance.config.session_recording.session_idle_threshold_ms || 3e5;
  }
  get started() {
    return this.Ot;
  }
  get At() {
    if (!this._instance.sessionManager) throw new Error(yt + " must be started with a valid sessionManager.");
    return this._instance.sessionManager;
  }
  get Dt() {
    var e, t;
    return this.Lt.triggerStatus(this.sessionId) === te ? 6e4 : (e = (t = this._instance.config.session_recording) == null ? void 0 : t.full_snapshot_interval_millis) !== null && e !== void 0 ? e : mo;
  }
  get jt() {
    var e = this._instance.get_property(vt);
    return be(e) ? e : null;
  }
  get Nt() {
    var e, t, i = (e = this.C) == null ? void 0 : e.data[((t = this.C) == null ? void 0 : t.data.length) - 1], { sessionStartTimestamp: r } = this.At.checkAndGetSessionAndWindowId(!0);
    return i ? i.timestamp - r : null;
  }
  get zt() {
    var e = !!this._instance.get_property(Di), t = !this._instance.config.disable_session_recording;
    return p && e && t;
  }
  get Ut() {
    var e = !!this._instance.get_property(Ns), t = this._instance.config.enable_recording_console_log;
    return t ?? e;
  }
  get qt() {
    var e, t, i, r, n, a, o = this._instance.config.session_recording.captureCanvas, l = this._instance.get_property(qs), u = (e = (t = o?.recordCanvas) !== null && t !== void 0 ? t : l?.enabled) !== null && e !== void 0 && e, c = (i = (r = o?.canvasFps) !== null && r !== void 0 ? r : l?.fps) !== null && i !== void 0 ? i : 4, d = (n = (a = o?.canvasQuality) !== null && a !== void 0 ? a : l?.quality) !== null && n !== void 0 ? n : 0.4;
    if (typeof d == "string") {
      var h = parseFloat(d);
      d = isNaN(h) ? 0.4 : h;
    }
    return { enabled: u, fps: ge(c, 0, 12, "canvas recording fps", 4), quality: ge(d, 0, 1, "canvas recording quality", 0.4) };
  }
  get Bt() {
    var e, t, i = this._instance.get_property(Ds), r = { recordHeaders: (e = this._instance.config.session_recording) == null ? void 0 : e.recordHeaders, recordBody: (t = this._instance.config.session_recording) == null ? void 0 : t.recordBody }, n = r?.recordHeaders || i?.recordHeaders, a = r?.recordBody || i?.recordBody, o = G(this._instance.config.capture_performance) ? this._instance.config.capture_performance.network_timing : this._instance.config.capture_performance, l = !!(be(o) ? o : i?.capturePerformance);
    return n || a || l ? { recordHeaders: n, recordBody: a, recordPerformance: l } : void 0;
  }
  get Ht() {
    var e, t, i, r, n, a, o = this._instance.get_property(js), l = { maskAllInputs: (e = this._instance.config.session_recording) == null ? void 0 : e.maskAllInputs, maskTextSelector: (t = this._instance.config.session_recording) == null ? void 0 : t.maskTextSelector, blockSelector: (i = this._instance.config.session_recording) == null ? void 0 : i.blockSelector }, u = (r = l?.maskAllInputs) !== null && r !== void 0 ? r : o?.maskAllInputs, c = (n = l?.maskTextSelector) !== null && n !== void 0 ? n : o?.maskTextSelector, d = (a = l?.blockSelector) !== null && a !== void 0 ? a : o?.blockSelector;
    return v(u) && v(c) && v(d) ? void 0 : { maskAllInputs: u == null || u, maskTextSelector: c, blockSelector: d };
  }
  get Wt() {
    var e = this._instance.get_property(Bs);
    return ee(e) ? e : null;
  }
  get Gt() {
    var e = this._instance.get_property(Hs);
    return ee(e) ? e : null;
  }
  get status() {
    return this.Jt ? this.Vt({ receivedFlags: this.Jt, isRecordingEnabled: this.zt, isSampled: this.jt, urlTriggerMatching: this.Kt, eventTriggerMatching: this.Yt, linkedFlagMatching: this.Xt, sessionId: this.sessionId }) : Ye;
  }
  constructor(e) {
    if (this.Vt = fo, this.Jt = !1, this.Qt = [], this.Zt = "unknown", this.ti = Date.now(), this.Lt = new co(), this.ii = void 0, this.ei = void 0, this.ri = void 0, this.si = void 0, this.ni = void 0, this._forceAllowLocalhostNetworkCapture = !1, this.oi = () => {
      this.ai();
    }, this.li = () => {
      this.ui("browser offline", {});
    }, this.hi = () => {
      this.ui("browser online", {});
    }, this.di = () => {
      if (b != null && b.visibilityState) {
        var r = "window " + b.visibilityState;
        this.ui(r, {});
      }
    }, this._instance = e, this.Ot = !1, this.vi = "/s/", this.ci = void 0, this.Jt = !1, !this._instance.sessionManager) throw X.error("started without valid sessionManager"), new Error(yt + " started without valid sessionManager. This is a bug.");
    if (this._instance.config.__preview_experimental_cookieless_mode) throw new Error(yt + " cannot be used with __preview_experimental_cookieless_mode.");
    this.Xt = new go(this._instance), this.Kt = new ho(this._instance), this.Yt = new po(this._instance);
    var { sessionId: t, windowId: i } = this.At.checkAndGetSessionAndWindowId();
    this.Ct = t, this.fi = i, this.C = this.pi(), this.Ft >= this.At.sessionTimeoutMs && X.warn("session_idle_threshold_ms (" + this.Ft + ") is greater than the session timeout (" + this.At.sessionTimeoutMs + "). Session will never be detected as idle");
  }
  startIfEnabledOrStop(e) {
    this.zt ? (this.gi(e), U(p, "beforeunload", this.oi), U(p, "offline", this.li), U(p, "online", this.hi), U(p, "visibilitychange", this.di), this.mi(), this.bi(), O(this.ii) && (this.ii = this._instance.on("eventCaptured", (t) => {
      try {
        if (t.event === "$pageview") {
          var i = t != null && t.properties.$current_url ? this.yi(t?.properties.$current_url) : "";
          if (!i) return;
          this.ui("$pageview", { href: i });
        }
      } catch (r) {
        X.error("Could not add $pageview to rrweb session", r);
      }
    })), this.ei || (this.ei = this.At.onSessionId((t, i, r) => {
      var n, a;
      r && (this.ui("$session_id_change", { sessionId: t, windowId: i, changeReason: r }), (n = this._instance) == null || (n = n.persistence) == null || n.unregister(qi), (a = this._instance) == null || (a = a.persistence) == null || a.unregister(ji));
    }))) : this.stopRecording();
  }
  stopRecording() {
    var e, t, i, r;
    this.Ot && this.ci && (this.ci(), this.ci = void 0, this.Ot = !1, p?.removeEventListener("beforeunload", this.oi), p?.removeEventListener("offline", this.li), p?.removeEventListener("online", this.hi), p?.removeEventListener("visibilitychange", this.di), this.pi(), clearInterval(this.wi), (e = this.ii) == null || e.call(this), this.ii = void 0, (t = this.ni) == null || t.call(this), this.ni = void 0, (i = this.ei) == null || i.call(this), this.ei = void 0, (r = this.si) == null || r.call(this), this.si = void 0, this.Yt.stop(), this.Kt.stop(), this.Xt.stop(), X.info("stopped"));
  }
  Si() {
    var e;
    (e = this._instance.persistence) == null || e.unregister(vt);
  }
  $i(e) {
    var t, i = this.Ct !== e, r = this.Wt;
    if (ee(r)) {
      var n = this.jt, a = i || !be(n), o = a ? uo(e, r) : n;
      a && (o ? this.ki(ps) : X.warn("Sample rate (" + r + ") has determined that this sessionId (" + e + ") will not be sent to the server."), this.ui("samplingDecisionMade", { sampleRate: r, isSampled: o })), (t = this._instance.persistence) == null || t.register({ [vt]: o });
    } else this.Si();
  }
  onRemoteConfig(e) {
    var t, i, r, n;
    this.ui("$remote_config_received", e), this.xi(e), (t = e.sessionRecording) != null && t.endpoint && (this.vi = (n = e.sessionRecording) == null ? void 0 : n.endpoint), this.mi(), ((i = e.sessionRecording) == null ? void 0 : i.triggerMatchType) === "any" ? (this.Vt = _o, this.Lt = new dn([this.Yt, this.Kt])) : (this.Vt = vo, this.Lt = new gn([this.Yt, this.Kt])), this._instance.register_for_session({ $sdk_debug_replay_remote_trigger_matching_config: (r = e.sessionRecording) == null ? void 0 : r.triggerMatchType }), this.Kt.onRemoteConfig(e), this.Yt.onRemoteConfig(e), this.Xt.onRemoteConfig(e, (a, o) => {
      this.ki("linked_flag_matched", { flag: a, variant: o });
    }), this.Jt = !0, this.startIfEnabledOrStop();
  }
  mi() {
    ee(this.Wt) && O(this.si) && (this.si = this.At.onSessionId((e) => {
      this.$i(e);
    }));
  }
  xi(e) {
    if (this._instance.persistence) {
      var t, i = this._instance.persistence, r = () => {
        var n, a, o, l, u, c, d, h, g, _ = (n = e.sessionRecording) == null ? void 0 : n.sampleRate, f = O(_) ? null : parseFloat(_);
        O(f) && this.Si();
        var y = (a = e.sessionRecording) == null ? void 0 : a.minimumDurationMilliseconds;
        i.register({ [Di]: !!e.sessionRecording, [Ns]: (o = e.sessionRecording) == null ? void 0 : o.consoleLogRecordingEnabled, [Ds]: m({ capturePerformance: e.capturePerformance }, (l = e.sessionRecording) == null ? void 0 : l.networkPayloadCapture), [js]: (u = e.sessionRecording) == null ? void 0 : u.masking, [qs]: { enabled: (c = e.sessionRecording) == null ? void 0 : c.recordCanvas, fps: (d = e.sessionRecording) == null ? void 0 : d.canvasFps, quality: (h = e.sessionRecording) == null ? void 0 : h.canvasQuality }, [Bs]: f, [Hs]: v(y) ? null : y, [Us]: (g = e.sessionRecording) == null ? void 0 : g.scriptConfig });
      };
      r(), (t = this.ri) == null || t.call(this), this.ri = this.At.onSessionId(r);
    }
  }
  log(e, t) {
    var i;
    t === void 0 && (t = "log"), (i = this._instance.sessionRecording) == null || i.onRRwebEmit({ type: 6, data: { plugin: "rrweb/console@1", payload: { level: t, trace: [], payload: [JSON.stringify(e)] } }, timestamp: Date.now() });
  }
  gi(e) {
    if (!v(Object.assign) && !v(Array.from) && !(this.Ot || this._instance.config.disable_session_recording || this._instance.consent.isOptedOut())) {
      var t;
      this.Ot = !0, this.At.checkAndGetSessionAndWindowId(), Dt() ? this.Ei() : (t = C.__PosthogExtensions__) == null || t.loadExternalDependency == null || t.loadExternalDependency(this._instance, this.Ii, (i) => {
        if (i) return X.error("could not load recorder", i);
        this.Ei();
      }), X.info("starting"), this.status === si && this.ki(e || "recording_initialized");
    }
  }
  get Ii() {
    var e;
    return ((e = this._instance) == null || (e = e.persistence) == null || (e = e.get_property(Us)) == null ? void 0 : e.script) || "recorder";
  }
  Pi(e) {
    var t;
    return e.type === 3 && yo.indexOf((t = e.data) == null ? void 0 : t.source) !== -1;
  }
  Ri(e) {
    var t = this.Pi(e);
    t || this.Zt || e.timestamp - this.ti > this.Ft && (this.Zt = !0, clearInterval(this.wi), this.ui("sessionIdle", { eventTimestamp: e.timestamp, lastActivityTimestamp: this.ti, threshold: this.Ft, bufferLength: this.C.data.length, bufferSize: this.C.size }), this.ai());
    var i = !1;
    if (t && (this.ti = e.timestamp, this.Zt)) {
      var r = this.Zt === "unknown";
      this.Zt = !1, r || (this.ui("sessionNoLongerIdle", { reason: "user activity", type: e.type }), i = !0);
    }
    if (!this.Zt) {
      var { windowId: n, sessionId: a } = this.At.checkAndGetSessionAndWindowId(!t, e.timestamp), o = this.Ct !== a, l = this.fi !== n;
      this.fi = n, this.Ct = a, o || l ? (this.stopRecording(), this.startIfEnabledOrStop("session_id_changed")) : i && this.Ti();
    }
  }
  Mi(e) {
    try {
      return e.rrwebMethod(), !0;
    } catch (t) {
      return this.Qt.length < 10 ? this.Qt.push({ enqueuedAt: e.enqueuedAt || Date.now(), attempt: e.attempt++, rrwebMethod: e.rrwebMethod }) : X.warn("could not emit queued rrweb event.", t, e), !1;
    }
  }
  ui(e, t) {
    return this.Mi(lr(() => Dt().addCustomEvent(e, t)));
  }
  Ci() {
    return this.Mi(lr(() => Dt().takeFullSnapshot()));
  }
  Ei() {
    var e, t, i, r, n = { blockClass: "ph-no-capture", blockSelector: void 0, ignoreClass: "ph-ignore-input", maskTextClass: "ph-mask", maskTextSelector: void 0, maskTextFn: void 0, maskAllInputs: !0, maskInputOptions: { password: !0 }, maskInputFn: void 0, slimDOMOptions: {}, collectFonts: !1, inlineStylesheet: !0, recordCrossOriginIframes: !1 }, a = this._instance.config.session_recording;
    for (var [o, l] of Object.entries(a || {})) o in n && (o === "maskInputOptions" ? n.maskInputOptions = m({ password: !0 }, l) : n[o] = l);
    this.qt && this.qt.enabled && (n.recordCanvas = !0, n.sampling = { canvas: this.qt.fps }, n.dataURLOptions = { type: "image/webp", quality: this.qt.quality }), this.Ht && (n.maskAllInputs = (t = this.Ht.maskAllInputs) === null || t === void 0 || t, n.maskTextSelector = (i = this.Ht.maskTextSelector) !== null && i !== void 0 ? i : void 0, n.blockSelector = (r = this.Ht.blockSelector) !== null && r !== void 0 ? r : void 0);
    var u = Dt();
    if (u) {
      this.Fi = (e = this.Fi) !== null && e !== void 0 ? e : new Qa(u, { refillRate: this._instance.config.session_recording.__mutationThrottlerRefillRate, bucketSize: this._instance.config.session_recording.__mutationThrottlerBucketSize, onBlockedNode: (d, h) => {
        var g = "Too many mutations on node '" + d + "'. Rate limiting. This could be due to SVG animations or something similar";
        X.info(g, { node: h }), this.log(yt + " " + g, "warn");
      } });
      var c = this.Oi();
      this.ci = u(m({ emit: (d) => {
        this.onRRwebEmit(d);
      }, plugins: c }, n)), this.ti = Date.now(), this.Zt = be(this.Zt) ? this.Zt : "unknown", this.ui("$session_options", { sessionRecordingOptions: n, activePlugins: c.map((d) => d?.name) }), this.ui("$posthog_config", { config: this._instance.config });
    } else X.error("onScriptLoaded was called but rrwebRecord is not available. This indicates something has gone wrong.");
  }
  Ti() {
    if (this.wi && clearInterval(this.wi), this.Zt !== !0) {
      var e = this.Dt;
      e && (this.wi = setInterval(() => {
        this.Ci();
      }, e));
    }
  }
  Oi() {
    var e, t, i = [], r = (e = C.__PosthogExtensions__) == null || (e = e.rrwebPlugins) == null ? void 0 : e.getRecordConsolePlugin;
    r && this.Ut && i.push(r());
    var n = (t = C.__PosthogExtensions__) == null || (t = t.rrwebPlugins) == null ? void 0 : t.getRecordNetworkPlugin;
    return this.Bt && fe(n) && (!ma.includes(location.hostname) || this._forceAllowLocalhostNetworkCapture ? i.push(n(Xa(this._instance.config, this.Bt))) : X.info("NetworkCapture not started because we are on localhost.")), i;
  }
  onRRwebEmit(e) {
    var t;
    if (this.Ai(), e && G(e)) {
      if (e.type === Ce.Meta) {
        var i = this.yi(e.data.href);
        if (this.Di = i, !i) return;
        e.data.href = i;
      } else this.Li();
      if (this.Kt.checkUrlTriggerConditions(() => this.ji(), () => this.Ni(), (h) => this.zi(h)), !this.Kt.urlBlocked || (r = e).type === Ce.Custom && r.data.tag === "recording paused") {
        var r;
        e.type === Ce.FullSnapshot && this.Ti(), e.type === Ce.FullSnapshot && this.Jt && this.Lt.triggerStatus(this.sessionId) === te && this.pi();
        var n = this.Fi ? this.Fi.throttleMutations(e) : e;
        if (n) {
          var a = function(h) {
            var g = h;
            if (g && G(g) && g.type === 6 && G(g.data) && g.data.plugin === "rrweb/console@1") {
              g.data.payload.payload.length > 10 && (g.data.payload.payload = g.data.payload.payload.slice(0, 10), g.data.payload.payload.push("...[truncated]"));
              for (var _ = [], f = 0; f < g.data.payload.payload.length; f++) g.data.payload.payload[f] && g.data.payload.payload[f].length > 2e3 ? _.push(g.data.payload.payload[f].slice(0, 2e3) + "...[truncated]") : _.push(g.data.payload.payload[f]);
              return g.data.payload.payload = _, h;
            }
            return h;
          }(n);
          if (this.Ri(a), this.Zt !== !0 || ur(a)) {
            if (ur(a)) {
              var o = a.data.payload;
              if (o) {
                var l = o.lastActivityTimestamp, u = o.threshold;
                a.timestamp = l + u;
              }
            }
            var c = (t = this._instance.config.session_recording.compress_events) === null || t === void 0 || t ? function(h) {
              if (ti(h) < 1024) return h;
              try {
                if (h.type === Ce.FullSnapshot) return m({}, h, { data: Ue(h.data), cv: "2024-10" });
                if (h.type === Ce.IncrementalSnapshot && h.data.source === me.Mutation) return m({}, h, { cv: "2024-10", data: m({}, h.data, { texts: Ue(h.data.texts), attributes: Ue(h.data.attributes), removes: Ue(h.data.removes), adds: Ue(h.data.adds) }) });
                if (h.type === Ce.IncrementalSnapshot && h.data.source === me.StyleSheetRule) return m({}, h, { cv: "2024-10", data: m({}, h.data, { adds: h.data.adds ? Ue(h.data.adds) : void 0, removes: h.data.removes ? Ue(h.data.removes) : void 0 }) });
              } catch (g) {
                X.error("could not compress event - will use uncompressed event", g);
              }
              return h;
            }(a) : a, d = { $snapshot_bytes: ti(c), $snapshot_data: c, $session_id: this.Ct, $window_id: this.fi };
            this.status !== je ? this.Ui(d) : this.pi();
          }
        }
      }
    }
  }
  Li() {
    if (!this._instance.config.capture_pageview && p) {
      var e = this.yi(p.location.href);
      this.Di !== e && (this.ui("$url_changed", { href: e }), this.Di = e);
    }
  }
  Ai() {
    if (this.Qt.length) {
      var e = [...this.Qt];
      this.Qt = [], e.forEach((t) => {
        Date.now() - t.enqueuedAt <= 2e3 && this.Mi(t);
      });
    }
  }
  yi(e) {
    var t = this._instance.config.session_recording;
    if (t.maskNetworkRequestFn) {
      var i, r = { url: e };
      return (i = r = t.maskNetworkRequestFn(r)) == null ? void 0 : i.url;
    }
    return e;
  }
  pi() {
    return this.C = { size: 0, data: [], sessionId: this.Ct, windowId: this.fi }, this.C;
  }
  ai() {
    this.qi && (clearTimeout(this.qi), this.qi = void 0);
    var e = this.Gt, t = this.Nt, i = ee(t) && t >= 0, r = ee(e) && i && t < e;
    return this.status === Ye || this.status === fs || this.status === je || r ? (this.qi = setTimeout(() => {
      this.ai();
    }, 2e3), this.C) : (this.C.data.length > 0 && Ki(this.C).forEach((n) => {
      this.Bi({ $snapshot_bytes: n.size, $snapshot_data: n.data, $session_id: n.sessionId, $window_id: n.windowId, $lib: "web", $lib_version: Ie.LIB_VERSION });
    }), this.pi());
  }
  Ui(e) {
    var t, i = 2 + (((t = this.C) == null ? void 0 : t.data.length) || 0);
    !this.Zt && (this.C.size + e.$snapshot_bytes + i > 943718.4 || this.C.sessionId !== this.Ct) && (this.C = this.ai()), this.C.size += e.$snapshot_bytes, this.C.data.push(e.$snapshot_data), this.qi || this.Zt || (this.qi = setTimeout(() => {
      this.ai();
    }, 2e3));
  }
  Bi(e) {
    this._instance.capture("$snapshot", e, { _url: this._instance.requestRouter.endpointFor("api", this.vi), _noTruncate: !0, _batchKey: "recordings", skip_client_rate_limiting: !0 });
  }
  zi(e) {
    var t;
    this.Lt.triggerStatus(this.sessionId) === te && ((t = this._instance) == null || (t = t.persistence) == null || t.register({ [e === "url" ? ji : qi]: this.Ct }), this.ai(), this.ki(e + "_trigger_matched"));
  }
  ji() {
    this.Kt.urlBlocked || (this.Kt.urlBlocked = !0, clearInterval(this.wi), X.info("recording paused due to URL blocker"), this.ui("recording paused", { reason: "url blocker" }));
  }
  Ni() {
    this.Kt.urlBlocked && (this.Kt.urlBlocked = !1, this.Ci(), this.Ti(), this.ui("recording resumed", { reason: "left blocked url" }), X.info("recording resumed"));
  }
  bi() {
    this.Yt.Tt.length !== 0 && O(this.ni) && (this.ni = this._instance.on("eventCaptured", (e) => {
      try {
        this.Yt.Tt.includes(e.event) && this.zi("event");
      } catch (t) {
        X.error("Could not activate event trigger", t);
      }
    }));
  }
  overrideLinkedFlag() {
    this.Xt.linkedFlagSeen = !0, this.Ci(), this.ki("linked_flag_overridden");
  }
  overrideSampling() {
    var e;
    (e = this._instance.persistence) == null || e.register({ [vt]: !0 }), this.Ci(), this.ki("sampling_overridden");
  }
  overrideTrigger(e) {
    this.zi(e);
  }
  ki(e, t) {
    this._instance.register_for_session({ $session_recording_start_reason: e }), X.info(e.replace("_", " "), t), P(["recording_initialized", "session_id_changed"], e) || this.ui(e, t);
  }
  get sdkDebugProperties() {
    var { sessionStartTimestamp: e } = this.At.checkAndGetSessionAndWindowId(!0);
    return { $recording_status: this.status, $sdk_debug_replay_internal_buffer_length: this.C.data.length, $sdk_debug_replay_internal_buffer_size: this.C.size, $sdk_debug_current_session_duration: this.Nt, $sdk_debug_session_start: e };
  }
}
var ki = J("[SegmentIntegration]");
function wo(s, e) {
  var t = s.config.segment;
  if (!t) return e();
  (function(i, r) {
    var n = i.config.segment;
    if (!n) return r();
    var a = (l) => {
      var u = () => l.anonymousId() || Le();
      i.config.get_device_id = u, l.id() && (i.register({ distinct_id: l.id(), $device_id: u() }), i.persistence.set_property(ke, "identified")), r();
    }, o = n.user();
    "then" in o && fe(o.then) ? o.then((l) => a(l)) : a(o);
  })(s, () => {
    t.register(((i) => {
      Promise && Promise.resolve || ki.warn("This browser does not have Promise support, and can not use the segment integration");
      var r = (n, a) => {
        if (!a) return n;
        n.event.userId || n.event.anonymousId === i.get_distinct_id() || (ki.info("No userId set, resetting PostHog"), i.reset()), n.event.userId && n.event.userId !== i.get_distinct_id() && (ki.info("UserId set, identifying with PostHog"), i.identify(n.event.userId));
        var o = i.calculateEventProperties(a, n.event.properties);
        return n.event.properties = Object.assign({}, o, n.event.properties), n;
      };
      return { name: "PostHog JS", type: "enrichment", version: "1.0.0", isLoaded: () => !0, load: () => Promise.resolve(), track: (n) => r(n, n.event.event), page: (n) => r(n, "$pageview"), identify: (n) => r(n, "$identify"), screen: (n) => r(n, "$screen") };
    })(s)).then(() => {
      e();
    });
  });
}
var pn = "posthog-js";
function fn(s, e) {
  var { organization: t, projectId: i, prefix: r, severityAllowList: n = ["error"] } = e === void 0 ? {} : e;
  return (a) => {
    var o, l, u, c, d;
    if (!(n === "*" || n.includes(a.level)) || !s.__loaded) return a;
    a.tags || (a.tags = {});
    var h = s.requestRouter.endpointFor("ui", "/project/" + s.config.token + "/person/" + s.get_distinct_id());
    a.tags["PostHog Person URL"] = h, s.sessionRecordingStarted() && (a.tags["PostHog Recording URL"] = s.get_session_replay_url({ withTimestamp: !0 }));
    var g = ((o = a.exception) == null ? void 0 : o.values) || [], _ = g.map((y) => m({}, y, { stacktrace: y.stacktrace ? m({}, y.stacktrace, { type: "raw", frames: (y.stacktrace.frames || []).map((S) => m({}, S, { platform: "web:javascript" })) }) : void 0 })), f = { $exception_message: ((l = g[0]) == null ? void 0 : l.value) || a.message, $exception_type: (u = g[0]) == null ? void 0 : u.type, $exception_personURL: h, $exception_level: a.level, $exception_list: _, $sentry_event_id: a.event_id, $sentry_exception: a.exception, $sentry_exception_message: ((c = g[0]) == null ? void 0 : c.value) || a.message, $sentry_exception_type: (d = g[0]) == null ? void 0 : d.type, $sentry_tags: a.tags };
    return t && i && (f.$sentry_url = (r || "https://sentry.io/organizations/") + t + "/issues/?project=" + i + "&query=" + a.event_id), s.exceptions.sendExceptionEvent(f), a;
  };
}
class xo {
  constructor(e, t, i, r, n) {
    this.name = pn, this.setupOnce = function(a) {
      a(fn(e, { organization: t, projectId: i, prefix: r, severityAllowList: n }));
    };
  }
}
var Ao = p != null && p.location ? Qt(p.location.hash, "__posthog") || Qt(location.hash, "state") : null, cr = "_postHogToolbarParams", hr = J("[Toolbar]"), Me = function(s) {
  return s[s.UNINITIALIZED = 0] = "UNINITIALIZED", s[s.LOADING = 1] = "LOADING", s[s.LOADED = 2] = "LOADED", s;
}(Me || {});
class Eo {
  constructor(e) {
    this.instance = e;
  }
  Hi(e) {
    C.ph_toolbar_state = e;
  }
  Wi() {
    var e;
    return (e = C.ph_toolbar_state) !== null && e !== void 0 ? e : Me.UNINITIALIZED;
  }
  maybeLoadToolbar(e, t, i) {
    if (e === void 0 && (e = void 0), t === void 0 && (t = void 0), i === void 0 && (i = void 0), !p || !b) return !1;
    e = e ?? p.location, i = i ?? p.history;
    try {
      if (!t) {
        try {
          p.localStorage.setItem("test", "test"), p.localStorage.removeItem("test");
        } catch {
          return !1;
        }
        t = p?.localStorage;
      }
      var r, n = Ao || Qt(e.hash, "__posthog") || Qt(e.hash, "state"), a = n ? Ps(() => JSON.parse(atob(decodeURIComponent(n)))) || Ps(() => JSON.parse(decodeURIComponent(n))) : null;
      return a && a.action === "ph_authorize" ? ((r = a).source = "url", r && Object.keys(r).length > 0 && (a.desiredHash ? e.hash = a.desiredHash : i ? i.replaceState(i.state, "", e.pathname + e.search) : e.hash = "")) : ((r = JSON.parse(t.getItem(cr) || "{}")).source = "localstorage", delete r.userIntent), !(!r.token || this.instance.config.token !== r.token) && (this.loadToolbar(r), !0);
    } catch {
      return !1;
    }
  }
  Gi(e) {
    var t = C.ph_load_toolbar || C.ph_load_editor;
    !O(t) && fe(t) ? t(e, this.instance) : hr.warn("No toolbar load function found");
  }
  loadToolbar(e) {
    var t = !(b == null || !b.getElementById(jr));
    if (!p || t) return !1;
    var i = this.instance.requestRouter.region === "custom" && this.instance.config.advanced_disable_toolbar_metrics, r = m({ token: this.instance.config.token }, e, { apiURL: this.instance.requestRouter.endpointFor("ui") }, i ? { instrument: !1 } : {});
    if (p.localStorage.setItem(cr, JSON.stringify(m({}, r, { source: void 0 }))), this.Wi() === Me.LOADED) this.Gi(r);
    else if (this.Wi() === Me.UNINITIALIZED) {
      var n;
      this.Hi(Me.LOADING), (n = C.__PosthogExtensions__) == null || n.loadExternalDependency == null || n.loadExternalDependency(this.instance, "toolbar", (a) => {
        if (a) return hr.error("[Toolbar] Failed to load", a), void this.Hi(Me.UNINITIALIZED);
        this.Hi(Me.LOADED), this.Gi(r);
      }), U(p, "turbolinks:load", () => {
        this.Hi(Me.UNINITIALIZED), this.loadToolbar(r);
      });
    }
    return !0;
  }
  Ji(e) {
    return this.loadToolbar(e);
  }
  maybeLoadEditor(e, t, i) {
    return e === void 0 && (e = void 0), t === void 0 && (t = void 0), i === void 0 && (i = void 0), this.maybeLoadToolbar(e, t, i);
  }
}
var So = J("[TracingHeaders]");
class ko {
  constructor(e) {
    this.Vi = void 0, this.Ki = void 0, this.nt = () => {
      var t, i;
      v(this.Vi) && ((t = C.__PosthogExtensions__) == null || (t = t.tracingHeadersPatchFns) == null || t._patchXHR(this._instance.config.__add_tracing_headers || [], this._instance.get_distinct_id(), this._instance.sessionManager)), v(this.Ki) && ((i = C.__PosthogExtensions__) == null || (i = i.tracingHeadersPatchFns) == null || i._patchFetch(this._instance.config.__add_tracing_headers || [], this._instance.get_distinct_id(), this._instance.sessionManager));
    }, this._instance = e;
  }
  J(e) {
    var t, i;
    (t = C.__PosthogExtensions__) != null && t.tracingHeadersPatchFns && e(), (i = C.__PosthogExtensions__) == null || i.loadExternalDependency == null || i.loadExternalDependency(this._instance, "tracing-headers", (r) => {
      if (r) return So.error("failed to load script", r);
      e();
    });
  }
  startIfEnabledOrStop() {
    var e, t;
    this._instance.config.__add_tracing_headers ? this.J(this.nt) : ((e = this.Vi) == null || e.call(this), (t = this.Ki) == null || t.call(this), this.Vi = void 0, this.Ki = void 0);
  }
}
var Re = J("[Web Vitals]"), dr = 9e5;
class Co {
  constructor(e) {
    var t;
    this.Yi = !1, this.i = !1, this.C = { url: void 0, metrics: [], firstMetricTimestamp: void 0 }, this.Xi = () => {
      clearTimeout(this.Qi), this.C.metrics.length !== 0 && (this._instance.capture("$web_vitals", this.C.metrics.reduce((i, r) => m({}, i, { ["$web_vitals_" + r.name + "_event"]: m({}, r), ["$web_vitals_" + r.name + "_value"]: r.value }), {})), this.C = { url: void 0, metrics: [], firstMetricTimestamp: void 0 });
    }, this.Zi = (i) => {
      var r, n = (r = this._instance.sessionManager) == null ? void 0 : r.checkAndGetSessionAndWindowId(!0);
      if (v(n)) Re.error("Could not read session ID. Dropping metrics!");
      else {
        this.C = this.C || { url: void 0, metrics: [], firstMetricTimestamp: void 0 };
        var a = this.te();
        v(a) || (O(i?.name) || O(i?.value) ? Re.error("Invalid metric received", i) : this.ie && i.value >= this.ie ? Re.error("Ignoring metric with value >= " + this.ie, i) : (this.C.url !== a && (this.Xi(), this.Qi = setTimeout(this.Xi, this.flushToCaptureTimeoutMs)), v(this.C.url) && (this.C.url = a), this.C.firstMetricTimestamp = v(this.C.firstMetricTimestamp) ? Date.now() : this.C.firstMetricTimestamp, i.attribution && i.attribution.interactionTargetElement && (i.attribution.interactionTargetElement = void 0), this.C.metrics.push(m({}, i, { $current_url: a, $session_id: n.sessionId, $window_id: n.windowId, timestamp: Date.now() })), this.C.metrics.length === this.allowedMetrics.length && this.Xi()));
      }
    }, this.nt = () => {
      var i, r, n, a, o = C.__PosthogExtensions__;
      v(o) || v(o.postHogWebVitalsCallbacks) || ({ onLCP: i, onCLS: r, onFCP: n, onINP: a } = o.postHogWebVitalsCallbacks), i && r && n && a ? (this.allowedMetrics.indexOf("LCP") > -1 && i(this.Zi.bind(this)), this.allowedMetrics.indexOf("CLS") > -1 && r(this.Zi.bind(this)), this.allowedMetrics.indexOf("FCP") > -1 && n(this.Zi.bind(this)), this.allowedMetrics.indexOf("INP") > -1 && a(this.Zi.bind(this)), this.i = !0) : Re.error("web vitals callbacks not loaded - not starting");
    }, this._instance = e, this.Yi = !((t = this._instance.persistence) == null || !t.props[Ms]), this.startIfEnabled();
  }
  get allowedMetrics() {
    var e, t, i = G(this._instance.config.capture_performance) ? (e = this._instance.config.capture_performance) == null ? void 0 : e.web_vitals_allowed_metrics : void 0;
    return v(i) ? ((t = this._instance.persistence) == null ? void 0 : t.props[Ls]) || ["CLS", "FCP", "INP", "LCP"] : i;
  }
  get flushToCaptureTimeoutMs() {
    return (G(this._instance.config.capture_performance) ? this._instance.config.capture_performance.web_vitals_delayed_flush_ms : void 0) || 5e3;
  }
  get ie() {
    var e = G(this._instance.config.capture_performance) && ee(this._instance.config.capture_performance.__web_vitals_max_value) ? this._instance.config.capture_performance.__web_vitals_max_value : dr;
    return 0 < e && e <= 6e4 ? dr : e;
  }
  get isEnabled() {
    var e = oe?.protocol;
    if (e !== "http:" && e !== "https:") return Re.info("Web Vitals are disabled on non-http/https protocols"), !1;
    var t = G(this._instance.config.capture_performance) ? this._instance.config.capture_performance.web_vitals : be(this._instance.config.capture_performance) ? this._instance.config.capture_performance : void 0;
    return be(t) ? t : this.Yi;
  }
  startIfEnabled() {
    this.isEnabled && !this.i && (Re.info("enabled, starting..."), this.J(this.nt));
  }
  onRemoteConfig(e) {
    var t = G(e.capturePerformance) && !!e.capturePerformance.web_vitals, i = G(e.capturePerformance) ? e.capturePerformance.web_vitals_allowed_metrics : void 0;
    this._instance.persistence && (this._instance.persistence.register({ [Ms]: t }), this._instance.persistence.register({ [Ls]: i })), this.Yi = t, this.startIfEnabled();
  }
  J(e) {
    var t, i;
    (t = C.__PosthogExtensions__) != null && t.postHogWebVitalsCallbacks && e(), (i = C.__PosthogExtensions__) == null || i.loadExternalDependency == null || i.loadExternalDependency(this._instance, "web-vitals", (r) => {
      r ? Re.error("failed to load script", r) : e();
    });
  }
  te() {
    var e = p ? p.location.href : void 0;
    return e || Re.error("Could not determine current URL"), e;
  }
}
var Io = J("[Heatmaps]");
function gr(s) {
  return G(s) && "clientX" in s && "clientY" in s && ee(s.clientX) && ee(s.clientY);
}
class $o {
  constructor(e) {
    var t;
    this.rageclicks = new Jr(), this.Yi = !1, this.i = !1, this.ee = null, this.instance = e, this.Yi = !((t = this.instance.persistence) == null || !t.props[Li]);
  }
  get flushIntervalMilliseconds() {
    var e = 5e3;
    return G(this.instance.config.capture_heatmaps) && this.instance.config.capture_heatmaps.flush_interval_milliseconds && (e = this.instance.config.capture_heatmaps.flush_interval_milliseconds), e;
  }
  get isEnabled() {
    return v(this.instance.config.capture_heatmaps) ? v(this.instance.config.enable_heatmaps) ? this.Yi : this.instance.config.enable_heatmaps : this.instance.config.capture_heatmaps !== !1;
  }
  startIfEnabled() {
    if (this.isEnabled) {
      if (this.i) return;
      Io.info("starting..."), this.re(), this.ee = setInterval(this.se.bind(this), this.flushIntervalMilliseconds);
    } else {
      var e, t;
      clearInterval((e = this.ee) !== null && e !== void 0 ? e : void 0), (t = this.ne) == null || t.stop(), this.getAndClearBuffer();
    }
  }
  onRemoteConfig(e) {
    var t = !!e.heatmaps;
    this.instance.persistence && this.instance.persistence.register({ [Li]: t }), this.Yi = t, this.startIfEnabled();
  }
  getAndClearBuffer() {
    var e = this.C;
    return this.C = void 0, e;
  }
  oe(e) {
    this.ae(e.originalEvent, "deadclick");
  }
  re() {
    p && b && (U(p, "beforeunload", this.se.bind(this)), U(b, "click", (e) => this.ae(e || p?.event), { capture: !0 }), U(b, "mousemove", (e) => this.le(e || p?.event), { capture: !0 }), this.ne = new Xr(this.instance, Pa, this.oe.bind(this)), this.ne.startIfEnabled(), this.i = !0);
  }
  ue(e, t) {
    var i = this.instance.scrollManager.scrollY(), r = this.instance.scrollManager.scrollX(), n = this.instance.scrollManager.scrollElement(), a = function(o, l, u) {
      for (var c = o; c && ci(c) && !De(c, "body"); ) {
        if (c === u) return !1;
        if (P(l, p?.getComputedStyle(c).position)) return !0;
        c = Gr(c);
      }
      return !1;
    }(Ur(e), ["fixed", "sticky"], n);
    return { x: e.clientX + (a ? 0 : r), y: e.clientY + (a ? 0 : i), target_fixed: a, type: t };
  }
  ae(e, t) {
    var i;
    if (t === void 0 && (t = "click"), !Gs(e.target) && gr(e)) {
      var r = this.ue(e, t);
      (i = this.rageclicks) != null && i.isRageClick(e.clientX, e.clientY, (/* @__PURE__ */ new Date()).getTime()) && this.he(m({}, r, { type: "rageclick" })), this.he(r);
    }
  }
  le(e) {
    !Gs(e.target) && gr(e) && (clearTimeout(this.de), this.de = setTimeout(() => {
      this.he(this.ue(e, "mousemove"));
    }, 500));
  }
  he(e) {
    if (p) {
      var t = p.location.href;
      this.C = this.C || {}, this.C[t] || (this.C[t] = []), this.C[t].push(e);
    }
  }
  se() {
    this.C && !tt(this.C) && this.instance.capture("$$heatmap", { $heatmap_data: this.getAndClearBuffer() });
  }
}
class To {
  constructor(e) {
    this._instance = e;
  }
  doPageView(e, t) {
    var i, r = this.ve(e, t);
    return this.ce = { pathname: (i = p?.location.pathname) !== null && i !== void 0 ? i : "", pageViewId: t, timestamp: e }, this._instance.scrollManager.resetContext(), r;
  }
  doPageLeave(e) {
    var t;
    return this.ve(e, (t = this.ce) == null ? void 0 : t.pageViewId);
  }
  doEvent() {
    var e;
    return { $pageview_id: (e = this.ce) == null ? void 0 : e.pageViewId };
  }
  ve(e, t) {
    var i = this.ce;
    if (!i) return { $pageview_id: t };
    var r = { $pageview_id: t, $prev_pageview_id: i.pageViewId }, n = this._instance.scrollManager.getContext();
    if (n && !this._instance.config.disable_scroll_properties) {
      var { maxScrollHeight: a, lastScrollY: o, maxScrollY: l, maxContentHeight: u, lastContentY: c, maxContentY: d } = n;
      if (!(v(a) || v(o) || v(l) || v(u) || v(c) || v(d))) {
        a = Math.ceil(a), o = Math.ceil(o), l = Math.ceil(l), u = Math.ceil(u), c = Math.ceil(c), d = Math.ceil(d);
        var h = a <= 1 ? 1 : ge(o / a, 0, 1), g = a <= 1 ? 1 : ge(l / a, 0, 1), _ = u <= 1 ? 1 : ge(c / u, 0, 1), f = u <= 1 ? 1 : ge(d / u, 0, 1);
        r = W(r, { $prev_pageview_last_scroll: o, $prev_pageview_last_scroll_percentage: h, $prev_pageview_max_scroll: l, $prev_pageview_max_scroll_percentage: g, $prev_pageview_last_content: c, $prev_pageview_last_content_percentage: _, $prev_pageview_max_content: d, $prev_pageview_max_content_percentage: f });
      }
    }
    return i.pathname && (r.$prev_pageview_pathname = i.pathname), i.timestamp && (r.$prev_pageview_duration = (e.getTime() - i.timestamp.getTime()) / 1e3), r;
  }
}
var Fo = function(s) {
  var e, t, i, r, n = "";
  for (e = t = 0, i = (s = (s + "").replace(/\r\n/g, `
`).replace(/\r/g, `
`)).length, r = 0; r < i; r++) {
    var a = s.charCodeAt(r), o = null;
    a < 128 ? t++ : o = a > 127 && a < 2048 ? String.fromCharCode(a >> 6 | 192, 63 & a | 128) : String.fromCharCode(a >> 12 | 224, a >> 6 & 63 | 128, 63 & a | 128), qe(o) || (t > e && (n += s.substring(e, t)), n += o, e = t = r + 1);
  }
  return t > e && (n += s.substring(e, s.length)), n;
}, Po = !!Ri || !!Pi, pr = "text/plain", ri = (s, e) => {
  var [t, i] = s.split("?"), r = m({}, e);
  i?.split("&").forEach((a) => {
    var [o] = a.split("=");
    delete r[o];
  });
  var n = ya(r);
  return t + "?" + (n = n ? (i ? i + "&" : "") + n : i);
}, bt = (s, e) => JSON.stringify(s, (t, i) => typeof i == "bigint" ? i.toString() : i, e), Ci = (s) => {
  var { data: e, compression: t } = s;
  if (e) {
    if (t === $e.GZipJS) {
      var i = cn(hn(bt(e)), { mtime: 0 }), r = new Blob([i], { type: pr });
      return { contentType: pr, body: r, estimatedSize: r.size };
    }
    if (t === $e.Base64) {
      var n = function(l) {
        var u, c, d, h, g, _ = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=", f = 0, y = 0, S = "", k = [];
        if (!l) return l;
        l = Fo(l);
        do
          u = (g = l.charCodeAt(f++) << 16 | l.charCodeAt(f++) << 8 | l.charCodeAt(f++)) >> 18 & 63, c = g >> 12 & 63, d = g >> 6 & 63, h = 63 & g, k[y++] = _.charAt(u) + _.charAt(c) + _.charAt(d) + _.charAt(h);
        while (f < l.length);
        switch (S = k.join(""), l.length % 3) {
          case 1:
            S = S.slice(0, -2) + "==";
            break;
          case 2:
            S = S.slice(0, -1) + "=";
        }
        return S;
      }(bt(e)), a = ((l) => "data=" + encodeURIComponent(typeof l == "string" ? l : bt(l)))(n);
      return { contentType: "application/x-www-form-urlencoded", body: a, estimatedSize: new Blob([a]).size };
    }
    var o = bt(e);
    return { contentType: "application/json", body: o, estimatedSize: new Blob([o]).size };
  }
}, Et = [];
Pi && Et.push({ transport: "fetch", method: (s) => {
  var e, t, { contentType: i, body: r, estimatedSize: n } = (e = Ci(s)) !== null && e !== void 0 ? e : {}, a = new Headers();
  N(s.headers, function(c, d) {
    a.append(d, c);
  }), i && a.append("Content-Type", i);
  var o = s.url, l = null;
  if (Ts) {
    var u = new Ts();
    l = { signal: u.signal, timeout: setTimeout(() => u.abort(), s.timeout) };
  }
  Pi(o, m({ method: s?.method || "GET", headers: a, keepalive: s.method === "POST" && (n || 0) < 52428.8, body: r, signal: (t = l) == null ? void 0 : t.signal }, s.fetchOptions)).then((c) => c.text().then((d) => {
    var h = { statusCode: c.status, text: d };
    if (c.status === 200) try {
      h.json = JSON.parse(d);
    } catch (g) {
      E.error(g);
    }
    s.callback == null || s.callback(h);
  })).catch((c) => {
    E.error(c), s.callback == null || s.callback({ statusCode: 0, text: c });
  }).finally(() => l ? clearTimeout(l.timeout) : null);
} }), Ri && Et.push({ transport: "XHR", method: (s) => {
  var e, t = new Ri();
  t.open(s.method || "GET", s.url, !0);
  var { contentType: i, body: r } = (e = Ci(s)) !== null && e !== void 0 ? e : {};
  N(s.headers, function(n, a) {
    t.setRequestHeader(a, n);
  }), i && t.setRequestHeader("Content-Type", i), s.timeout && (t.timeout = s.timeout), t.withCredentials = !0, t.onreadystatechange = () => {
    if (t.readyState === 4) {
      var n = { statusCode: t.status, text: t.responseText };
      if (t.status === 200) try {
        n.json = JSON.parse(t.responseText);
      } catch {
      }
      s.callback == null || s.callback(n);
    }
  }, t.send(r);
} }), de != null && de.sendBeacon && Et.push({ transport: "sendBeacon", method: (s) => {
  var e = ri(s.url, { beacon: "1" });
  try {
    var t, { contentType: i, body: r } = (t = Ci(s)) !== null && t !== void 0 ? t : {}, n = typeof r == "string" ? new Blob([r], { type: i }) : r;
    de.sendBeacon(e, n);
  } catch {
  }
} });
var ut = function(s, e) {
  if (!function(t) {
    try {
      new RegExp(t);
    } catch {
      return !1;
    }
    return !0;
  }(e)) return !1;
  try {
    return new RegExp(e).test(s);
  } catch {
    return !1;
  }
};
function fr(s, e, t) {
  return bt({ distinct_id: s, userPropertiesToSet: e, userPropertiesToSetOnce: t });
}
var Ro = { exact: (s, e) => e.some((t) => s.some((i) => t === i)), is_not: (s, e) => e.every((t) => s.every((i) => t !== i)), regex: (s, e) => e.some((t) => s.some((i) => ut(t, i))), not_regex: (s, e) => e.every((t) => s.every((i) => !ut(t, i))), icontains: (s, e) => e.map(jt).some((t) => s.map(jt).some((i) => t.includes(i))), not_icontains: (s, e) => e.map(jt).every((t) => s.map(jt).every((i) => !t.includes(i))) }, jt = (s) => s.toLowerCase(), Oo = J("[Error tracking]");
class Mo {
  constructor(e) {
    var t, i;
    this.fe = [], this._instance = e, this.fe = (t = (i = this._instance.persistence) == null ? void 0 : i.get_property(Ni)) !== null && t !== void 0 ? t : [];
  }
  onRemoteConfig(e) {
    var t, i, r = (t = (i = e.errorTracking) == null ? void 0 : i.suppressionRules) !== null && t !== void 0 ? t : [];
    this.fe = r, this._instance.persistence && this._instance.persistence.register({ [Ni]: this.fe });
  }
  sendExceptionEvent(e) {
    if (!this.pe(e)) return this._instance.capture("$exception", e, { _noTruncate: !0, _batchKey: "exceptionEvent" });
    Oo.info("Skipping exception capture because a suppression rule matched");
  }
  pe(e) {
    var t = e.$exception_list;
    if (!t || !B(t) || t.length === 0) return !1;
    var i = t.reduce((r, n) => {
      var { type: a, value: o } = n;
      return z(a) && a.length > 0 && r.$exception_types.push(a), z(o) && o.length > 0 && r.$exception_values.push(o), r;
    }, { $exception_types: [], $exception_values: [] });
    return this.fe.some((r) => {
      var n = r.values.map((a) => {
        var o, l = Ro[a.operator], u = B(a.value) ? a.value : [a.value], c = (o = i[a.key]) !== null && o !== void 0 ? o : [];
        return u.length > 0 && l(u, c);
      });
      return r.type === "OR" ? n.some(Boolean) : n.every(Boolean);
    });
  }
}
var ve = "Mobile", ni = "iOS", we = "Android", kt = "Tablet", _n = we + " " + kt, vn = "iPad", mn = "Apple", yn = mn + " Watch", Ct = "Safari", ct = "BlackBerry", bn = "Samsung", wn = bn + "Browser", xn = bn + " Internet", Ke = "Chrome", Lo = Ke + " OS", An = Ke + " " + ni, vs = "Internet Explorer", En = vs + " " + ve, ms = "Opera", No = ms + " Mini", ys = "Edge", Sn = "Microsoft " + ys, rt = "Firefox", kn = rt + " " + ni, It = "Nintendo", $t = "PlayStation", nt = "Xbox", Cn = we + " " + ve, In = ve + " " + Ct, wt = "Windows", is = wt + " Phone", _r = "Nokia", ss = "Ouya", $n = "Generic", Do = $n + " " + ve.toLowerCase(), Tn = $n + " " + kt.toLowerCase(), rs = "Konqueror", se = "(\\d+(\\.\\d+)?)", Ii = new RegExp("Version/" + se), jo = new RegExp(nt, "i"), qo = new RegExp($t + " \\w+", "i"), Bo = new RegExp(It + " \\w+", "i"), bs = new RegExp(ct + "|PlayBook|BB10", "i"), Ho = { "NT3.51": "NT 3.11", "NT4.0": "NT 4.0", "5.0": "2000", 5.1: "XP", 5.2: "XP", "6.0": "Vista", 6.1: "7", 6.2: "8", 6.3: "8.1", 6.4: "10", "10.0": "10" }, Uo = (s, e) => e && P(e, mn) || function(t) {
  return P(t, Ct) && !P(t, Ke) && !P(t, we);
}(s), Fn = function(s, e) {
  return e = e || "", P(s, " OPR/") && P(s, "Mini") ? No : P(s, " OPR/") ? ms : bs.test(s) ? ct : P(s, "IE" + ve) || P(s, "WPDesktop") ? En : P(s, wn) ? xn : P(s, ys) || P(s, "Edg/") ? Sn : P(s, "FBIOS") ? "Facebook " + ve : P(s, "UCWEB") || P(s, "UCBrowser") ? "UC Browser" : P(s, "CriOS") ? An : P(s, "CrMo") || P(s, Ke) ? Ke : P(s, we) && P(s, Ct) ? Cn : P(s, "FxiOS") ? kn : P(s.toLowerCase(), rs.toLowerCase()) ? rs : Uo(s, e) ? P(s, ve) ? In : Ct : P(s, rt) ? rt : P(s, "MSIE") || P(s, "Trident/") ? vs : P(s, "Gecko") ? rt : "";
}, Go = { [En]: [new RegExp("rv:" + se)], [Sn]: [new RegExp(ys + "?\\/" + se)], [Ke]: [new RegExp("(" + Ke + "|CrMo)\\/" + se)], [An]: [new RegExp("CriOS\\/" + se)], "UC Browser": [new RegExp("(UCBrowser|UCWEB)\\/" + se)], [Ct]: [Ii], [In]: [Ii], [ms]: [new RegExp("(Opera|OPR)\\/" + se)], [rt]: [new RegExp(rt + "\\/" + se)], [kn]: [new RegExp("FxiOS\\/" + se)], [rs]: [new RegExp("Konqueror[:/]?" + se, "i")], [ct]: [new RegExp(ct + " " + se), Ii], [Cn]: [new RegExp("android\\s" + se, "i")], [xn]: [new RegExp(wn + "\\/" + se)], [vs]: [new RegExp("(rv:|MSIE )" + se)], Mozilla: [new RegExp("rv:" + se)] }, zo = function(s, e) {
  var t = Fn(s, e), i = Go[t];
  if (v(i)) return null;
  for (var r = 0; r < i.length; r++) {
    var n = i[r], a = s.match(n);
    if (a) return parseFloat(a[a.length - 2]);
  }
  return null;
}, vr = [[new RegExp(nt + "; " + nt + " (.*?)[);]", "i"), (s) => [nt, s && s[1] || ""]], [new RegExp(It, "i"), [It, ""]], [new RegExp($t, "i"), [$t, ""]], [bs, [ct, ""]], [new RegExp(wt, "i"), (s, e) => {
  if (/Phone/.test(e) || /WPDesktop/.test(e)) return [is, ""];
  if (new RegExp(ve).test(e) && !/IEMobile\b/.test(e)) return [wt + " " + ve, ""];
  var t = /Windows NT ([0-9.]+)/i.exec(e);
  if (t && t[1]) {
    var i = t[1], r = Ho[i] || "";
    return /arm/i.test(e) && (r = "RT"), [wt, r];
  }
  return [wt, ""];
}], [/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, (s) => {
  if (s && s[3]) {
    var e = [s[3], s[4], s[5] || "0"];
    return [ni, e.join(".")];
  }
  return [ni, ""];
}], [/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, (s) => {
  var e = "";
  return s && s.length >= 3 && (e = v(s[2]) ? s[3] : s[2]), ["watchOS", e];
}], [new RegExp("(" + we + " (\\d+)\\.(\\d+)\\.?(\\d+)?|" + we + ")", "i"), (s) => {
  if (s && s[2]) {
    var e = [s[2], s[3], s[4] || "0"];
    return [we, e.join(".")];
  }
  return [we, ""];
}], [/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i, (s) => {
  var e = ["Mac OS X", ""];
  if (s && s[1]) {
    var t = [s[1], s[2], s[3] || "0"];
    e[1] = t.join(".");
  }
  return e;
}], [/Mac/i, ["Mac OS X", ""]], [/CrOS/, [Lo, ""]], [/Linux|debian/i, ["Linux", ""]]], mr = function(s) {
  return Bo.test(s) ? It : qo.test(s) ? $t : jo.test(s) ? nt : new RegExp(ss, "i").test(s) ? ss : new RegExp("(" + is + "|WPDesktop)", "i").test(s) ? is : /iPad/.test(s) ? vn : /iPod/.test(s) ? "iPod Touch" : /iPhone/.test(s) ? "iPhone" : /(watch)(?: ?os[,/]|\d,\d\/)[\d.]+/i.test(s) ? yn : bs.test(s) ? ct : /(kobo)\s(ereader|touch)/i.test(s) ? "Kobo" : new RegExp(_r, "i").test(s) ? _r : /(kf[a-z]{2}wi|aeo[c-r]{2})( bui|\))/i.test(s) || /(kf[a-z]+)( bui|\)).+silk\//i.test(s) ? "Kindle Fire" : /(Android|ZTE)/i.test(s) ? !new RegExp(ve).test(s) || /(9138B|TB782B|Nexus [97]|pixel c|HUAWEISHT|BTV|noble nook|smart ultra 6)/i.test(s) ? /pixel[\daxl ]{1,6}/i.test(s) && !/pixel c/i.test(s) || /(huaweimed-al00|tah-|APA|SM-G92|i980|zte|U304AA)/i.test(s) || /lmy47v/i.test(s) && !/QTAQZ3/i.test(s) ? we : _n : we : new RegExp("(pda|" + ve + ")", "i").test(s) ? Do : new RegExp(kt, "i").test(s) && !new RegExp(kt + " pc", "i").test(s) ? Tn : "";
}, qt = "https?://(.*)", di = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "irclid", "_kx"], Wo = ui(["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid"], di), ws = "<masked>", Vo = ["li_fat_id"];
function Pn(s, e, t) {
  if (!b) return {};
  var i, r = e ? ui([], di, t || []) : [], n = Rn(cs(b.URL, r, ws), s), a = (i = {}, N(Vo, function(o) {
    var l = xe.D(o);
    i[o] = l || null;
  }), i);
  return W(a, n);
}
function Rn(s, e) {
  var t = Wo.concat(e || []), i = {};
  return N(t, function(r) {
    var n = Xt(s, r);
    i[r] = n || null;
  }), i;
}
function On(s) {
  var e = function(n) {
    return n ? n.search(qt + "google.([^/?]*)") === 0 ? "google" : n.search(qt + "bing.com") === 0 ? "bing" : n.search(qt + "yahoo.com") === 0 ? "yahoo" : n.search(qt + "duckduckgo.com") === 0 ? "duckduckgo" : null : null;
  }(s), t = e != "yahoo" ? "q" : "p", i = {};
  if (!qe(e)) {
    i.$search_engine = e;
    var r = b ? Xt(b.referrer, t) : "";
    r.length && (i.ph_keyword = r);
  }
  return i;
}
function yr() {
  return navigator.language || navigator.userLanguage;
}
function Mn() {
  return b?.referrer || "$direct";
}
function Ln(s, e) {
  var t = s ? ui([], di, e || []) : [], i = oe?.href.substring(0, 1e3);
  return { r: Mn().substring(0, 1e3), u: i ? cs(i, t, ws) : void 0 };
}
function Nn(s) {
  var e, { r: t, u: i } = s, r = { $referrer: t, $referring_domain: t == null ? void 0 : t == "$direct" ? "$direct" : (e = ot(t)) == null ? void 0 : e.host };
  if (i) {
    r.$current_url = i;
    var n = ot(i);
    r.$host = n?.host, r.$pathname = n?.pathname;
    var a = Rn(i);
    W(r, a);
  }
  if (t) {
    var o = On(t);
    W(r, o);
  }
  return r;
}
function Dn() {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone;
  } catch {
    return;
  }
}
function Yo() {
  try {
    return (/* @__PURE__ */ new Date()).getTimezoneOffset();
  } catch {
    return;
  }
}
function Ko(s, e) {
  if (!ae) return {};
  var t, i, r, n = s ? ui([], di, e || []) : [], [a, o] = function(l) {
    for (var u = 0; u < vr.length; u++) {
      var [c, d] = vr[u], h = c.exec(l), g = h && (fe(d) ? d(h, l) : d);
      if (g) return g;
    }
    return ["", ""];
  }(ae);
  return W(ls({ $os: a, $os_version: o, $browser: Fn(ae, navigator.vendor), $device: mr(ae), $device_type: (i = ae, r = mr(i), r === vn || r === _n || r === "Kobo" || r === "Kindle Fire" || r === Tn ? kt : r === It || r === nt || r === $t || r === ss ? "Console" : r === yn ? "Wearable" : r ? ve : "Desktop"), $timezone: Dn(), $timezone_offset: Yo() }), { $current_url: cs(oe?.href, n, ws), $host: oe?.host, $pathname: oe?.pathname, $raw_user_agent: ae.length > 1e3 ? ae.substring(0, 997) + "..." : ae, $browser_version: zo(ae, navigator.vendor), $browser_language: yr(), $browser_language_prefix: (t = yr(), typeof t == "string" ? t.split("-")[0] : void 0), $screen_height: p?.screen.height, $screen_width: p?.screen.width, $viewport_height: p?.innerHeight, $viewport_width: p?.innerWidth, $lib: "web", $lib_version: Ie.LIB_VERSION, $insert_id: Math.random().toString(36).substring(2, 10) + Math.random().toString(36).substring(2, 10), $time: Date.now() / 1e3 });
}
var ye = J("[FeatureFlags]"), $i = "$active_feature_flags", Qe = "$override_feature_flags", br = "$feature_flag_payloads", pt = "$override_feature_flag_payloads", wr = "$feature_flag_request_id", xr = (s) => {
  var e = {};
  for (var [t, i] of Ht(s || {})) i && (e[t] = i);
  return e;
}, Jo = (s) => {
  var e = s.flags;
  return e ? (s.featureFlags = Object.fromEntries(Object.keys(e).map((t) => {
    var i;
    return [t, (i = e[t].variant) !== null && i !== void 0 ? i : e[t].enabled];
  })), s.featureFlagPayloads = Object.fromEntries(Object.keys(e).filter((t) => e[t].enabled).filter((t) => {
    var i;
    return (i = e[t].metadata) == null ? void 0 : i.payload;
  }).map((t) => {
    var i;
    return [t, (i = e[t].metadata) == null ? void 0 : i.payload];
  }))) : ye.warn("Using an older version of the feature flags endpoint. Please upgrade your PostHog server to the latest version"), s;
}, Zo = function(s) {
  return s.FeatureFlags = "feature_flags", s.Recordings = "recordings", s;
}({});
class Xo {
  constructor(e) {
    this.ge = !1, this._e = !1, this.me = !1, this.be = !1, this.ye = !1, this.we = !1, this.Se = !1, this._instance = e, this.featureFlagEventHandlers = [];
  }
  flags() {
    if (this._instance.config.__preview_remote_config) this.we = !0;
    else {
      var e = !this.$e && (this._instance.config.advanced_disable_feature_flags || this._instance.config.advanced_disable_feature_flags_on_first_load);
      this.ke({ disableFlags: e });
    }
  }
  get hasLoadedFlags() {
    return this._e;
  }
  getFlags() {
    return Object.keys(this.getFlagVariants());
  }
  getFlagsWithDetails() {
    var e = this._instance.get_property(Bi), t = this._instance.get_property(Qe), i = this._instance.get_property(pt);
    if (!i && !t) return e || {};
    var r = W({}, e || {}), n = [.../* @__PURE__ */ new Set([...Object.keys(i || {}), ...Object.keys(t || {})])];
    for (var a of n) {
      var o, l, u = r[a], c = t?.[a], d = v(c) ? (o = u?.enabled) !== null && o !== void 0 && o : !!c, h = v(c) ? u.variant : typeof c == "string" ? c : void 0, g = i?.[a], _ = m({}, u, { enabled: d, variant: d ? h ?? u?.variant : void 0 });
      d !== u?.enabled && (_.original_enabled = u?.enabled), h !== u?.variant && (_.original_variant = u?.variant), g && (_.metadata = m({}, u?.metadata, { payload: g, original_payload: u == null || (l = u.metadata) == null ? void 0 : l.payload })), r[a] = _;
    }
    return this.ge || (ye.warn(" Overriding feature flag details!", { flagDetails: e, overriddenPayloads: i, finalDetails: r }), this.ge = !0), r;
  }
  getFlagVariants() {
    var e = this._instance.get_property(it), t = this._instance.get_property(Qe);
    if (!t) return e || {};
    for (var i = W({}, e), r = Object.keys(t), n = 0; n < r.length; n++) i[r[n]] = t[r[n]];
    return this.ge || (ye.warn(" Overriding feature flags!", { enabledFlags: e, overriddenFlags: t, finalFlags: i }), this.ge = !0), i;
  }
  getFlagPayloads() {
    var e = this._instance.get_property(br), t = this._instance.get_property(pt);
    if (!t) return e || {};
    for (var i = W({}, e || {}), r = Object.keys(t), n = 0; n < r.length; n++) i[r[n]] = t[r[n]];
    return this.ge || (ye.warn(" Overriding feature flag payloads!", { flagPayloads: e, overriddenPayloads: t, finalPayloads: i }), this.ge = !0), i;
  }
  reloadFeatureFlags() {
    this.be || this._instance.config.advanced_disable_feature_flags || this.$e || (this.$e = setTimeout(() => {
      this.ke();
    }, 5));
  }
  xe() {
    clearTimeout(this.$e), this.$e = void 0;
  }
  ensureFlagsLoaded() {
    this._e || this.me || this.$e || this.reloadFeatureFlags();
  }
  setAnonymousDistinctId(e) {
    this.$anon_distinct_id = e;
  }
  setReloadingPaused(e) {
    this.be = e;
  }
  ke(e) {
    var t;
    if (this.xe(), !this._instance.I()) if (this.me) this.ye = !0;
    else {
      var i = { token: this._instance.config.token, distinct_id: this._instance.get_distinct_id(), groups: this._instance.getGroups(), $anon_distinct_id: this.$anon_distinct_id, person_properties: m({}, ((t = this._instance.persistence) == null ? void 0 : t.get_initial_props()) || {}, this._instance.get_property(mt) || {}), group_properties: this._instance.get_property(ze) };
      (e != null && e.disableFlags || this._instance.config.advanced_disable_feature_flags) && (i.disable_flags = !0);
      var r = this._instance.config.__preview_remote_config, n = r ? "/flags/?v=2" : "/flags/?v=2&config=true", a = this._instance.config.advanced_only_evaluate_survey_feature_flags ? "&only_evaluate_survey_feature_flags=true" : "", o = this._instance.requestRouter.endpointFor("api", n + a);
      r && (i.timezone = Dn()), this.me = !0, this._instance.Ee({ method: "POST", url: o, data: i, compression: this._instance.config.disable_compression ? void 0 : $e.Base64, timeout: this._instance.config.feature_flag_request_timeout_ms, callback: (l) => {
        var u, c, d = !0;
        if (l.statusCode === 200 && (this.ye || (this.$anon_distinct_id = void 0), d = !1), this.me = !1, this.we || (this.we = !0, this._instance.Ie((c = l.json) !== null && c !== void 0 ? c : {})), !i.disable_flags || this.ye) if (this.Se = !d, l.json && (u = l.json.quotaLimited) != null && u.includes(Zo.FeatureFlags)) ye.warn("You have hit your feature flags quota limit, and will not be able to load feature flags until the quota is reset.  Please visit https://posthog.com/docs/billing/limits-alerts to learn more.");
        else {
          var h;
          i.disable_flags || this.receivedFeatureFlags((h = l.json) !== null && h !== void 0 ? h : {}, d), this.ye && (this.ye = !1, this.ke());
        }
      } });
    }
  }
  getFeatureFlag(e, t) {
    if (t === void 0 && (t = {}), this._e || this.getFlags() && this.getFlags().length > 0) {
      var i = this.getFlagVariants()[e], r = "" + i, n = this._instance.get_property(wr) || void 0, a = this._instance.get_property(Yt) || {};
      if ((t.send_event || !("send_event" in t)) && (!(e in a) || !a[e].includes(r))) {
        var o, l, u, c, d, h, g, _, f;
        B(a[e]) ? a[e].push(r) : a[e] = [r], (o = this._instance.persistence) == null || o.register({ [Yt]: a });
        var y = this.getFeatureFlagDetails(e), S = { $feature_flag: e, $feature_flag_response: i, $feature_flag_payload: this.getFeatureFlagPayload(e) || null, $feature_flag_request_id: n, $feature_flag_bootstrapped_response: ((l = this._instance.config.bootstrap) == null || (l = l.featureFlags) == null ? void 0 : l[e]) || null, $feature_flag_bootstrapped_payload: ((u = this._instance.config.bootstrap) == null || (u = u.featureFlagPayloads) == null ? void 0 : u[e]) || null, $used_bootstrap_value: !this.Se };
        v(y == null || (c = y.metadata) == null ? void 0 : c.version) || (S.$feature_flag_version = y.metadata.version);
        var k, I = (d = y == null || (h = y.reason) == null ? void 0 : h.description) !== null && d !== void 0 ? d : y == null || (g = y.reason) == null ? void 0 : g.code;
        I && (S.$feature_flag_reason = I), y != null && (_ = y.metadata) != null && _.id && (S.$feature_flag_id = y.metadata.id), v(y?.original_variant) && v(y?.original_enabled) || (S.$feature_flag_original_response = v(y.original_variant) ? y.original_enabled : y.original_variant), y != null && (f = y.metadata) != null && f.original_payload && (S.$feature_flag_original_payload = y == null || (k = y.metadata) == null ? void 0 : k.original_payload), this._instance.capture("$feature_flag_called", S);
      }
      return i;
    }
    ye.warn('getFeatureFlag for key "' + e + `" failed. Feature flags didn't load in time.`);
  }
  getFeatureFlagDetails(e) {
    return this.getFlagsWithDetails()[e];
  }
  getFeatureFlagPayload(e) {
    return this.getFlagPayloads()[e];
  }
  getRemoteConfigPayload(e, t) {
    var i = this._instance.config.token;
    this._instance.Ee({ method: "POST", url: this._instance.requestRouter.endpointFor("api", "/flags/?v=2&config=true"), data: { distinct_id: this._instance.get_distinct_id(), token: i }, compression: this._instance.config.disable_compression ? void 0 : $e.Base64, timeout: this._instance.config.feature_flag_request_timeout_ms, callback: (r) => {
      var n, a = (n = r.json) == null ? void 0 : n.featureFlagPayloads;
      t(a?.[e] || void 0);
    } });
  }
  isFeatureEnabled(e, t) {
    if (t === void 0 && (t = {}), this._e || this.getFlags() && this.getFlags().length > 0) return !!this.getFeatureFlag(e, t);
    ye.warn('isFeatureEnabled for key "' + e + `" failed. Feature flags didn't load in time.`);
  }
  addFeatureFlagsHandler(e) {
    this.featureFlagEventHandlers.push(e);
  }
  removeFeatureFlagsHandler(e) {
    this.featureFlagEventHandlers = this.featureFlagEventHandlers.filter((t) => t !== e);
  }
  receivedFeatureFlags(e, t) {
    if (this._instance.persistence) {
      this._e = !0;
      var i = this.getFlagVariants(), r = this.getFlagPayloads(), n = this.getFlagsWithDetails();
      (function(a, o, l, u, c) {
        l === void 0 && (l = {}), u === void 0 && (u = {}), c === void 0 && (c = {});
        var d = Jo(a), h = d.flags, g = d.featureFlags, _ = d.featureFlagPayloads;
        if (g) {
          var f = a.requestId;
          if (B(g)) {
            ye.warn("v1 of the feature flags endpoint is deprecated. Please use the latest version.");
            var y = {};
            if (g) for (var S = 0; S < g.length; S++) y[g[S]] = !0;
            o && o.register({ [$i]: g, [it]: y });
          } else {
            var k = g, I = _, F = h;
            a.errorsWhileComputingFlags && (k = m({}, l, k), I = m({}, u, I), F = m({}, c, F)), o && o.register(m({ [$i]: Object.keys(xr(k)), [it]: k || {}, [br]: I || {}, [Bi]: F || {} }, f ? { [wr]: f } : {}));
          }
        }
      })(e, this._instance.persistence, i, r, n), this.Pe(t);
    }
  }
  override(e, t) {
    t === void 0 && (t = !1), ye.warn("override is deprecated. Please use overrideFeatureFlags instead."), this.overrideFeatureFlags({ flags: e, suppressWarning: t });
  }
  overrideFeatureFlags(e) {
    if (!this._instance.__loaded || !this._instance.persistence) return ye.uninitializedWarning("posthog.featureFlags.overrideFeatureFlags");
    if (e === !1) return this._instance.persistence.unregister(Qe), this._instance.persistence.unregister(pt), void this.Pe();
    if (e && typeof e == "object" && ("flags" in e || "payloads" in e)) {
      var t, i = e;
      if (this.ge = !!((t = i.suppressWarning) !== null && t !== void 0 && t), "flags" in i) {
        if (i.flags === !1) this._instance.persistence.unregister(Qe);
        else if (i.flags) if (B(i.flags)) {
          for (var r = {}, n = 0; n < i.flags.length; n++) r[i.flags[n]] = !0;
          this._instance.persistence.register({ [Qe]: r });
        } else this._instance.persistence.register({ [Qe]: i.flags });
      }
      return "payloads" in i && (i.payloads === !1 ? this._instance.persistence.unregister(pt) : i.payloads && this._instance.persistence.register({ [pt]: i.payloads })), void this.Pe();
    }
    this.Pe();
  }
  onFeatureFlags(e) {
    if (this.addFeatureFlagsHandler(e), this._e) {
      var { flags: t, flagVariants: i } = this.Re();
      e(t, i);
    }
    return () => this.removeFeatureFlagsHandler(e);
  }
  updateEarlyAccessFeatureEnrollment(e, t) {
    var i, r = (this._instance.get_property(Ut) || []).find((l) => l.flagKey === e), n = { ["$feature_enrollment/" + e]: t }, a = { $feature_flag: e, $feature_enrollment: t, $set: n };
    r && (a.$early_access_feature_name = r.name), this._instance.capture("$feature_enrollment_update", a), this.setPersonPropertiesForFlags(n, !1);
    var o = m({}, this.getFlagVariants(), { [e]: t });
    (i = this._instance.persistence) == null || i.register({ [$i]: Object.keys(xr(o)), [it]: o }), this.Pe();
  }
  getEarlyAccessFeatures(e, t, i) {
    t === void 0 && (t = !1);
    var r = this._instance.get_property(Ut), n = i ? "&" + i.map((a) => "stage=" + a).join("&") : "";
    if (r && !t) return e(r);
    this._instance.Ee({ url: this._instance.requestRouter.endpointFor("api", "/api/early_access_features/?token=" + this._instance.config.token + n), method: "GET", callback: (a) => {
      var o;
      if (a.json) {
        var l = a.json.earlyAccessFeatures;
        return (o = this._instance.persistence) == null || o.register({ [Ut]: l }), e(l);
      }
    } });
  }
  Re() {
    var e = this.getFlags(), t = this.getFlagVariants();
    return { flags: e.filter((i) => t[i]), flagVariants: Object.keys(t).filter((i) => t[i]).reduce((i, r) => (i[r] = t[r], i), {}) };
  }
  Pe(e) {
    var { flags: t, flagVariants: i } = this.Re();
    this.featureFlagEventHandlers.forEach((r) => r(t, i, { errorsLoading: e }));
  }
  setPersonPropertiesForFlags(e, t) {
    t === void 0 && (t = !0);
    var i = this._instance.get_property(mt) || {};
    this._instance.register({ [mt]: m({}, i, e) }), t && this._instance.reloadFeatureFlags();
  }
  resetPersonPropertiesForFlags() {
    this._instance.unregister(mt);
  }
  setGroupPropertiesForFlags(e, t) {
    t === void 0 && (t = !0);
    var i = this._instance.get_property(ze) || {};
    Object.keys(i).length !== 0 && Object.keys(i).forEach((r) => {
      i[r] = m({}, i[r], e[r]), delete e[r];
    }), this._instance.register({ [ze]: m({}, i, e) }), t && this._instance.reloadFeatureFlags();
  }
  resetGroupPropertiesForFlags(e) {
    if (e) {
      var t = this._instance.get_property(ze) || {};
      this._instance.register({ [ze]: m({}, t, { [e]: {} }) });
    } else this._instance.unregister(ze);
  }
  reset() {
    this._e = !1, this.me = !1, this.be = !1, this.ye = !1, this.we = !1, this.Se = !1, this.$anon_distinct_id = void 0, this.xe(), this.ge = !1;
  }
}
var Qo = ["cookie", "localstorage", "localstorage+cookie", "sessionstorage", "memory"];
class Ti {
  constructor(e, t) {
    this.S = e, this.props = {}, this.Te = !1, this.Me = ((i) => {
      var r = "";
      return i.token && (r = i.token.replace(/\+/g, "PL").replace(/\//g, "SL").replace(/=/g, "EQ")), i.persistence_name ? "ph_" + i.persistence_name : "ph_" + r + "_posthog";
    })(e), this.B = this.Ce(e), this.load(), e.debug && E.info("Persistence loaded", e.persistence, m({}, this.props)), this.update_config(e, e, t), this.save();
  }
  isDisabled() {
    return !!this.Fe;
  }
  Ce(e) {
    Qo.indexOf(e.persistence.toLowerCase()) === -1 && (E.critical("Unknown persistence type " + e.persistence + "; falling back to localStorage+cookie"), e.persistence = "localStorage+cookie");
    var t = e.persistence.toLowerCase();
    return t === "localstorage" && V.O() ? V : t === "localstorage+cookie" && Pt.O() ? Pt : t === "sessionstorage" && Z.O() ? Z : t === "memory" ? Ta : t === "cookie" ? xe : Pt.O() ? Pt : xe;
  }
  properties() {
    var e = {};
    return N(this.props, function(t, i) {
      if (i === it && G(t)) for (var r = Object.keys(t), n = 0; n < r.length; n++) e["$feature/" + r[n]] = t[r[n]];
      else o = i, l = !1, (qe(a = ca) ? l : $s && a.indexOf === $s ? a.indexOf(o) != -1 : (N(a, function(u) {
        if (l || (l = u === o)) return Wt;
      }), l)) || (e[i] = t);
      var a, o, l;
    }), e;
  }
  load() {
    if (!this.Fe) {
      var e = this.B.L(this.Me);
      e && (this.props = W({}, e));
    }
  }
  save() {
    this.Fe || this.B.j(this.Me, this.props, this.Oe, this.Ae, this.De, this.S.debug);
  }
  remove() {
    this.B.N(this.Me, !1), this.B.N(this.Me, !0);
  }
  clear() {
    this.remove(), this.props = {};
  }
  register_once(e, t, i) {
    if (G(e)) {
      v(t) && (t = "None"), this.Oe = v(i) ? this.Le : i;
      var r = !1;
      if (N(e, (n, a) => {
        this.props.hasOwnProperty(a) && this.props[a] !== t || (this.props[a] = n, r = !0);
      }), r) return this.save(), !0;
    }
    return !1;
  }
  register(e, t) {
    if (G(e)) {
      this.Oe = v(t) ? this.Le : t;
      var i = !1;
      if (N(e, (r, n) => {
        e.hasOwnProperty(n) && this.props[n] !== r && (this.props[n] = r, i = !0);
      }), i) return this.save(), !0;
    }
    return !1;
  }
  unregister(e) {
    e in this.props && (delete this.props[e], this.save());
  }
  update_campaign_params() {
    if (!this.Te) {
      var e = Pn(this.S.custom_campaign_params, this.S.mask_personal_data_properties, this.S.custom_personal_data_properties);
      tt(ls(e)) || this.register(e), this.Te = !0;
    }
  }
  update_search_keyword() {
    var e;
    this.register((e = b?.referrer) ? On(e) : {});
  }
  update_referrer_info() {
    var e;
    this.register_once({ $referrer: Mn(), $referring_domain: b != null && b.referrer && ((e = ot(b.referrer)) == null ? void 0 : e.host) || "$direct" }, void 0);
  }
  set_initial_person_info() {
    this.props[zi] || this.props[Wi] || this.register_once({ [Kt]: Ln(this.S.mask_personal_data_properties, this.S.custom_personal_data_properties) }, void 0);
  }
  get_initial_props() {
    var e = {};
    N([Wi, zi], (a) => {
      var o = this.props[a];
      o && N(o, function(l, u) {
        e["$initial_" + Oi(u)] = l;
      });
    });
    var t, i, r = this.props[Kt];
    if (r) {
      var n = (t = Nn(r), i = {}, N(t, function(a, o) {
        i["$initial_" + Oi(o)] = a;
      }), i);
      W(e, n);
    }
    return e;
  }
  safe_merge(e) {
    return N(this.props, function(t, i) {
      i in e || (e[i] = t);
    }), e;
  }
  update_config(e, t, i) {
    if (this.Le = this.Oe = e.cookie_expiration, this.set_disabled(e.disable_persistence || !!i), this.set_cross_subdomain(e.cross_subdomain_cookie), this.set_secure(e.secure_cookie), e.persistence !== t.persistence) {
      var r = this.Ce(e), n = this.props;
      this.clear(), this.B = r, this.props = n, this.save();
    }
  }
  set_disabled(e) {
    this.Fe = e, this.Fe ? this.remove() : this.save();
  }
  set_cross_subdomain(e) {
    e !== this.Ae && (this.Ae = e, this.remove(), this.save());
  }
  set_secure(e) {
    e !== this.De && (this.De = e, this.remove(), this.save());
  }
  set_event_timer(e, t) {
    var i = this.props[_t] || {};
    i[e] = t, this.props[_t] = i, this.save();
  }
  remove_event_timer(e) {
    var t = (this.props[_t] || {})[e];
    return v(t) || (delete this.props[_t][e], this.save()), t;
  }
  get_property(e) {
    return this.props[e];
  }
  set_property(e, t) {
    this.props[e] = t, this.save();
  }
}
class jn {
  constructor() {
    this.je = {}, this.je = {};
  }
  on(e, t) {
    return this.je[e] || (this.je[e] = []), this.je[e].push(t), () => {
      this.je[e] = this.je[e].filter((i) => i !== t);
    };
  }
  emit(e, t) {
    for (var i of this.je[e] || []) i(t);
    for (var r of this.je["*"] || []) r(e, t);
  }
}
class We {
  constructor(e) {
    this.Ne = new jn(), this.ze = (t, i) => this.Ue(t, i) && this.qe(t, i) && this.Be(t, i), this.Ue = (t, i) => i == null || !i.event || t?.event === i?.event, this._instance = e, this.He = /* @__PURE__ */ new Set(), this.We = /* @__PURE__ */ new Set();
  }
  init() {
    var e;
    if (!v((e = this._instance) == null ? void 0 : e.Ge)) {
      var t;
      (t = this._instance) == null || t.Ge((i, r) => {
        this.on(i, r);
      });
    }
  }
  register(e) {
    var t, i;
    if (!v((t = this._instance) == null ? void 0 : t.Ge) && (e.forEach((a) => {
      var o, l;
      (o = this.We) == null || o.add(a), (l = a.steps) == null || l.forEach((u) => {
        var c;
        (c = this.He) == null || c.add(u?.event || "");
      });
    }), (i = this._instance) != null && i.autocapture)) {
      var r, n = /* @__PURE__ */ new Set();
      e.forEach((a) => {
        var o;
        (o = a.steps) == null || o.forEach((l) => {
          l != null && l.selector && n.add(l?.selector);
        });
      }), (r = this._instance) == null || r.autocapture.setElementSelectors(n);
    }
  }
  on(e, t) {
    var i;
    t != null && e.length != 0 && (this.He.has(e) || this.He.has(t?.event)) && this.We && ((i = this.We) == null ? void 0 : i.size) > 0 && this.We.forEach((r) => {
      this.Je(t, r) && this.Ne.emit("actionCaptured", r.name);
    });
  }
  Ve(e) {
    this.onAction("actionCaptured", (t) => e(t));
  }
  Je(e, t) {
    if (t?.steps == null) return !1;
    for (var i of t.steps) if (this.ze(e, i)) return !0;
    return !1;
  }
  onAction(e, t) {
    return this.Ne.on(e, t);
  }
  qe(e, t) {
    if (t != null && t.url) {
      var i, r = e == null || (i = e.properties) == null ? void 0 : i.$current_url;
      if (!r || typeof r != "string" || !We.Ke(r, t?.url, t?.url_matching || "contains")) return !1;
    }
    return !0;
  }
  static Ke(e, t, i) {
    switch (i) {
      case "regex":
        return !!p && ut(e, t);
      case "exact":
        return t === e;
      case "contains":
        var r = We.Ye(t).replace(/_/g, ".").replace(/%/g, ".*");
        return ut(e, r);
      default:
        return !1;
    }
  }
  static Ye(e) {
    return e.replace(/[|\\{}()[\]^$+*?.]/g, "\\$&").replace(/-/g, "\\x2d");
  }
  Be(e, t) {
    if ((t != null && t.href || t != null && t.tag_name || t != null && t.text) && !this.Xe(e).some((n) => !(t != null && t.href && !We.Ke(n.href || "", t?.href, t?.href_matching || "exact")) && (t == null || !t.tag_name || n.tag_name === t?.tag_name) && !(t != null && t.text && !We.Ke(n.text || "", t?.text, t?.text_matching || "exact") && !We.Ke(n.$el_text || "", t?.text, t?.text_matching || "exact")))) return !1;
    if (t != null && t.selector) {
      var i, r = e == null || (i = e.properties) == null ? void 0 : i.$element_selectors;
      if (!r || !r.includes(t?.selector)) return !1;
    }
    return !0;
  }
  Xe(e) {
    return e?.properties.$elements == null ? [] : e?.properties.$elements;
  }
}
var K = J("[Surveys]"), ns = "seenSurvey_", el = (s, e) => {
  var t = "$survey_" + e + "/" + s.id;
  return s.current_iteration && s.current_iteration > 0 && (t = "$survey_" + e + "/" + s.id + "/" + s.current_iteration), t;
};
class tl {
  constructor(e) {
    this._instance = e, this.Qe = /* @__PURE__ */ new Map(), this.Ze = /* @__PURE__ */ new Map();
  }
  register(e) {
    var t;
    v((t = this._instance) == null ? void 0 : t.Ge) || (this.tr(e), this.ir(e));
  }
  ir(e) {
    var t = e.filter((i) => {
      var r, n;
      return ((r = i.conditions) == null ? void 0 : r.actions) && ((n = i.conditions) == null || (n = n.actions) == null || (n = n.values) == null ? void 0 : n.length) > 0;
    });
    t.length !== 0 && (this.er == null && (this.er = new We(this._instance), this.er.init(), this.er.Ve((i) => {
      this.onAction(i);
    })), t.forEach((i) => {
      var r, n, a, o, l;
      i.conditions && (r = i.conditions) != null && r.actions && (n = i.conditions) != null && (n = n.actions) != null && n.values && ((a = i.conditions) == null || (a = a.actions) == null || (a = a.values) == null ? void 0 : a.length) > 0 && ((o = this.er) == null || o.register(i.conditions.actions.values), (l = i.conditions) == null || (l = l.actions) == null || (l = l.values) == null || l.forEach((u) => {
        if (u && u.name) {
          var c = this.Ze.get(u.name);
          c && c.push(i.id), this.Ze.set(u.name, c || [i.id]);
        }
      }));
    }));
  }
  tr(e) {
    var t;
    e.filter((i) => {
      var r, n;
      return ((r = i.conditions) == null ? void 0 : r.events) && ((n = i.conditions) == null || (n = n.events) == null || (n = n.values) == null ? void 0 : n.length) > 0;
    }).length !== 0 && ((t = this._instance) == null || t.Ge((i, r) => {
      this.onEvent(i, r);
    }), e.forEach((i) => {
      var r;
      (r = i.conditions) == null || (r = r.events) == null || (r = r.values) == null || r.forEach((n) => {
        if (n && n.name) {
          var a = this.Qe.get(n.name);
          a && a.push(i.id), this.Qe.set(n.name, a || [i.id]);
        }
      });
    }));
  }
  onEvent(e, t) {
    var i, r = ((i = this._instance) == null || (i = i.persistence) == null ? void 0 : i.props[Tt]) || [];
    if (e === "survey shown" && t && r.length > 0) {
      var n;
      K.info("survey event matched, removing survey from activated surveys", { event: e, eventPayload: t, existingActivatedSurveys: r });
      var a = t == null || (n = t.properties) == null ? void 0 : n.$survey_id;
      if (a) {
        var o = r.indexOf(a);
        o >= 0 && (r.splice(o, 1), this.rr(r));
      }
    } else this.Qe.has(e) && (K.info("survey event matched, updating activated surveys", { event: e, surveys: this.Qe.get(e) }), this.rr(r.concat(this.Qe.get(e) || [])));
  }
  onAction(e) {
    var t, i = ((t = this._instance) == null || (t = t.persistence) == null ? void 0 : t.props[Tt]) || [];
    this.Ze.has(e) && this.rr(i.concat(this.Ze.get(e) || []));
  }
  rr(e) {
    var t;
    (t = this._instance) == null || (t = t.persistence) == null || t.register({ [Tt]: [...new Set(e)] });
  }
  getSurveys() {
    var e, t = (e = this._instance) == null || (e = e.persistence) == null ? void 0 : e.props[Tt];
    return t || [];
  }
  getEventToSurveys() {
    return this.Qe;
  }
  sr() {
    return this.er;
  }
}
class il {
  constructor(e) {
    this.nr = void 0, this.ar = null, this.lr = !1, this.ur = !1, this.hr = [], this._instance = e, this._surveyEventReceiver = null;
  }
  onRemoteConfig(e) {
    var t = e.surveys;
    if (O(t)) return K.warn("Flags not loaded yet. Not loading surveys.");
    var i = B(t);
    this.nr = i ? t.length > 0 : t, K.info("flags response received, isSurveysEnabled: " + this.nr), this.loadIfEnabled();
  }
  reset() {
    localStorage.removeItem("lastSeenSurveyDate");
    for (var e = [], t = 0; t < localStorage.length; t++) {
      var i = localStorage.key(t);
      (i != null && i.startsWith(ns) || i != null && i.startsWith("inProgressSurvey_")) && e.push(i);
    }
    e.forEach((r) => localStorage.removeItem(r));
  }
  loadIfEnabled() {
    if (!this.ar) if (this.ur) K.info("Already initializing surveys, skipping...");
    else if (this._instance.config.disable_surveys) K.info("Disabled. Not loading surveys.");
    else {
      var e = C?.__PosthogExtensions__;
      if (e) {
        var t = this.nr;
        if (!v(t)) {
          this.ur = !0;
          try {
            var i = e.generateSurveys;
            if (i) return void this.dr(i, t);
            var r = e.loadExternalDependency;
            if (!r) return void this.vr("PostHog loadExternalDependency extension not found.");
            r(this._instance, "surveys", (n) => {
              n || !e.generateSurveys ? this.vr("Could not load surveys script", n) : this.dr(e.generateSurveys, t);
            });
          } catch (n) {
            throw this.vr("Error initializing surveys", n), n;
          } finally {
            this.ur = !1;
          }
        }
      } else K.error("PostHog Extensions not found.");
    }
  }
  dr(e, t) {
    this.ar = e(this._instance, t), this._surveyEventReceiver = new tl(this._instance), K.info("Surveys loaded successfully"), this.cr({ isLoaded: !0 });
  }
  vr(e, t) {
    K.error(e, t), this.cr({ isLoaded: !1, error: e });
  }
  onSurveysLoaded(e) {
    return this.hr.push(e), this.ar && this.cr({ isLoaded: !0 }), () => {
      this.hr = this.hr.filter((t) => t !== e);
    };
  }
  getSurveys(e, t) {
    if (t === void 0 && (t = !1), this._instance.config.disable_surveys) return K.info("Disabled. Not loading surveys."), e([]);
    var i = this._instance.get_property(Hi);
    if (i && !t) return e(i, { isLoaded: !0 });
    if (this.lr) return e([], { isLoaded: !1, error: "Surveys are already being loaded" });
    try {
      this.lr = !0, this._instance.Ee({ url: this._instance.requestRouter.endpointFor("api", "/api/surveys/?token=" + this._instance.config.token), method: "GET", timeout: this._instance.config.surveys_request_timeout_ms, callback: (r) => {
        var n;
        this.lr = !1;
        var a = r.statusCode;
        if (a !== 200 || !r.json) {
          var o = "Surveys API could not be loaded, status: " + a;
          return K.error(o), e([], { isLoaded: !1, error: o });
        }
        var l, u = r.json.surveys || [], c = u.filter((d) => function(h) {
          return !(!h.start_date || h.end_date);
        }(d) && (function(h) {
          var g;
          return !((g = h.conditions) == null || (g = g.events) == null || (g = g.values) == null || !g.length);
        }(d) || function(h) {
          var g;
          return !((g = h.conditions) == null || (g = g.actions) == null || (g = g.values) == null || !g.length);
        }(d)));
        return c.length > 0 && ((l = this._surveyEventReceiver) == null || l.register(c)), (n = this._instance.persistence) == null || n.register({ [Hi]: u }), e(u, { isLoaded: !0 });
      } });
    } catch (r) {
      throw this.lr = !1, r;
    }
  }
  cr(e) {
    for (var t of this.hr) try {
      e.isLoaded ? this.getSurveys(t) : t([], e);
    } catch (i) {
      K.error("Error in survey callback", i);
    }
  }
  getActiveMatchingSurveys(e, t) {
    if (t === void 0 && (t = !1), !O(this.ar)) return this.ar.getActiveMatchingSurveys(e, t);
    K.warn("init was not called");
  }
  pr(e) {
    var t = null;
    return this.getSurveys((i) => {
      var r;
      t = (r = i.find((n) => n.id === e)) !== null && r !== void 0 ? r : null;
    }), t;
  }
  gr(e) {
    if (O(this.ar)) return { eligible: !1, reason: "SDK is not enabled or survey functionality is not yet loaded" };
    var t = typeof e == "string" ? this.pr(e) : e;
    return t ? this.ar.checkSurveyEligibility(t) : { eligible: !1, reason: "Survey not found" };
  }
  canRenderSurvey(e) {
    if (O(this.ar)) return K.warn("init was not called"), { visible: !1, disabledReason: "SDK is not enabled or survey functionality is not yet loaded" };
    var t = this.gr(e);
    return { visible: t.eligible, disabledReason: t.reason };
  }
  canRenderSurveyAsync(e, t) {
    return O(this.ar) ? (K.warn("init was not called"), Promise.resolve({ visible: !1, disabledReason: "SDK is not enabled or survey functionality is not yet loaded" })) : new Promise((i) => {
      this.getSurveys((r) => {
        var n, a = (n = r.find((l) => l.id === e)) !== null && n !== void 0 ? n : null;
        if (a) {
          var o = this.gr(a);
          i({ visible: o.eligible, disabledReason: o.reason });
        } else i({ visible: !1, disabledReason: "Survey not found" });
      }, t);
    });
  }
  renderSurvey(e, t) {
    if (O(this.ar)) K.warn("init was not called");
    else {
      var i = this.pr(e), r = b?.querySelector(t);
      i ? r ? this.ar.renderSurvey(i, r) : K.warn("Survey element not found") : K.warn("Survey not found");
    }
  }
}
(function(s) {
  return s.Button = "button", s.Tab = "tab", s.Selector = "selector", s;
})({});
(function(s) {
  return s.TopLeft = "top_left", s.TopRight = "top_right", s.TopCenter = "top_center", s.MiddleLeft = "middle_left", s.MiddleRight = "middle_right", s.MiddleCenter = "middle_center", s.Left = "left", s.Center = "center", s.Right = "right", s.NextToTrigger = "next_to_trigger", s;
})({});
(function(s) {
  return s.Popover = "popover", s.API = "api", s.Widget = "widget", s;
})({});
(function(s) {
  return s.Open = "open", s.MultipleChoice = "multiple_choice", s.SingleChoice = "single_choice", s.Rating = "rating", s.Link = "link", s;
})({});
(function(s) {
  return s.NextQuestion = "next_question", s.End = "end", s.ResponseBased = "response_based", s.SpecificQuestion = "specific_question", s;
})({});
(function(s) {
  return s.Once = "once", s.Recurring = "recurring", s.Always = "always", s;
})({});
var Fi = function(s) {
  return s.SHOWN = "survey shown", s.DISMISSED = "survey dismissed", s.SENT = "survey sent", s;
}({}), Ar = function(s) {
  return s.SURVEY_ID = "$survey_id", s.SURVEY_NAME = "$survey_name", s.SURVEY_RESPONSE = "$survey_response", s.SURVEY_ITERATION = "$survey_iteration", s.SURVEY_ITERATION_START_DATE = "$survey_iteration_start_date", s.SURVEY_PARTIALLY_COMPLETED = "$survey_partially_completed", s.SURVEY_SUBMISSION_ID = "$survey_submission_id", s.SURVEY_QUESTIONS = "$survey_questions", s.SURVEY_COMPLETED = "$survey_completed", s;
}({}), Er = J("[RateLimiter]");
class sl {
  constructor(e) {
    var t, i;
    this.serverLimits = {}, this.lastEventRateLimited = !1, this.checkForLimiting = (r) => {
      var n = r.text;
      if (n && n.length) try {
        (JSON.parse(n).quota_limited || []).forEach((a) => {
          Er.info((a || "events") + " is quota limited."), this.serverLimits[a] = (/* @__PURE__ */ new Date()).getTime() + 6e4;
        });
      } catch (a) {
        return void Er.warn('could not rate limit - continuing. Error: "' + a?.message + '"', { text: n });
      }
    }, this.instance = e, this.captureEventsPerSecond = ((t = e.config.rate_limiting) == null ? void 0 : t.events_per_second) || 10, this.captureEventsBurstLimit = Math.max(((i = e.config.rate_limiting) == null ? void 0 : i.events_burst_limit) || 10 * this.captureEventsPerSecond, this.captureEventsPerSecond), this.lastEventRateLimited = this.clientRateLimitContext(!0).isRateLimited;
  }
  clientRateLimitContext(e) {
    var t, i, r;
    e === void 0 && (e = !1);
    var n = (/* @__PURE__ */ new Date()).getTime(), a = (t = (i = this.instance.persistence) == null ? void 0 : i.get_property(Gi)) !== null && t !== void 0 ? t : { tokens: this.captureEventsBurstLimit, last: n };
    a.tokens += (n - a.last) / 1e3 * this.captureEventsPerSecond, a.last = n, a.tokens > this.captureEventsBurstLimit && (a.tokens = this.captureEventsBurstLimit);
    var o = a.tokens < 1;
    return o || e || (a.tokens = Math.max(0, a.tokens - 1)), !o || this.lastEventRateLimited || e || this.instance.capture("$$client_ingestion_warning", { $$client_ingestion_warning_message: "posthog-js client rate limited. Config is set to " + this.captureEventsPerSecond + " events per second and " + this.captureEventsBurstLimit + " events burst limit." }, { skip_client_rate_limiting: !0 }), this.lastEventRateLimited = o, (r = this.instance.persistence) == null || r.set_property(Gi, a), { isRateLimited: o, remainingTokens: a.tokens };
  }
  isServerRateLimited(e) {
    var t = this.serverLimits[e || "events"] || !1;
    return t !== !1 && (/* @__PURE__ */ new Date()).getTime() < t;
  }
}
var Ge = J("[RemoteConfig]");
class rl {
  constructor(e) {
    this._instance = e;
  }
  get remoteConfig() {
    var e;
    return (e = C._POSTHOG_REMOTE_CONFIG) == null || (e = e[this._instance.config.token]) == null ? void 0 : e.config;
  }
  _r(e) {
    var t, i;
    (t = C.__PosthogExtensions__) != null && t.loadExternalDependency ? (i = C.__PosthogExtensions__) == null || i.loadExternalDependency == null || i.loadExternalDependency(this._instance, "remote-config", () => e(this.remoteConfig)) : (Ge.error("PostHog Extensions not found. Cannot load remote config."), e());
  }
  mr(e) {
    this._instance.Ee({ method: "GET", url: this._instance.requestRouter.endpointFor("assets", "/array/" + this._instance.config.token + "/config"), callback: (t) => {
      e(t.json);
    } });
  }
  load() {
    try {
      if (this.remoteConfig) return Ge.info("Using preloaded remote config", this.remoteConfig), void this.Ie(this.remoteConfig);
      if (this._instance.I()) return void Ge.warn("Remote config is disabled. Falling back to local config.");
      this._r((e) => {
        if (!e) return Ge.info("No config found after loading remote JS config. Falling back to JSON."), void this.mr((t) => {
          this.Ie(t);
        });
        this.Ie(e);
      });
    } catch (e) {
      Ge.error("Error loading remote config", e);
    }
  }
  Ie(e) {
    e ? this._instance.config.__preview_remote_config ? (this._instance.Ie(e), e.hasFeatureFlags !== !1 && this._instance.featureFlags.ensureFlagsLoaded()) : Ge.info("__preview_remote_config is disabled. Logging config instead", e) : Ge.error("Failed to fetch remote config from PostHog.");
  }
}
var as = 3e3;
class nl {
  constructor(e, t) {
    this.br = !0, this.yr = [], this.wr = ge(t?.flush_interval_ms || as, 250, 5e3, "flush interval", as), this.Sr = e;
  }
  enqueue(e) {
    this.yr.push(e), this.$r || this.kr();
  }
  unload() {
    this.Er();
    var e = this.yr.length > 0 ? this.Ir() : {}, t = Object.values(e);
    [...t.filter((i) => i.url.indexOf("/e") === 0), ...t.filter((i) => i.url.indexOf("/e") !== 0)].map((i) => {
      this.Sr(m({}, i, { transport: "sendBeacon" }));
    });
  }
  enable() {
    this.br = !1, this.kr();
  }
  kr() {
    var e = this;
    this.br || (this.$r = setTimeout(() => {
      if (this.Er(), this.yr.length > 0) {
        var t = this.Ir(), i = function() {
          var n = t[r], a = (/* @__PURE__ */ new Date()).getTime();
          n.data && B(n.data) && N(n.data, (o) => {
            o.offset = Math.abs(o.timestamp - a), delete o.timestamp;
          }), e.Sr(n);
        };
        for (var r in t) i();
      }
    }, this.wr));
  }
  Er() {
    clearTimeout(this.$r), this.$r = void 0;
  }
  Ir() {
    var e = {};
    return N(this.yr, (t) => {
      var i, r = t, n = (r ? r.batchKey : null) || r.url;
      v(e[n]) && (e[n] = m({}, r, { data: [] })), (i = e[n].data) == null || i.push(r.data);
    }), this.yr = [], e;
  }
}
var al = ["retriesPerformedSoFar"];
class ol {
  constructor(e) {
    this.Pr = !1, this.Rr = 3e3, this.yr = [], this._instance = e, this.yr = [], this.Tr = !0, !v(p) && "onLine" in p.navigator && (this.Tr = p.navigator.onLine, U(p, "online", () => {
      this.Tr = !0, this.se();
    }), U(p, "offline", () => {
      this.Tr = !1;
    }));
  }
  get length() {
    return this.yr.length;
  }
  retriableRequest(e) {
    var { retriesPerformedSoFar: t } = e, i = Mr(e, al);
    ee(t) && t > 0 && (i.url = ri(i.url, { retry_count: t })), this._instance.Ee(m({}, i, { callback: (r) => {
      r.statusCode !== 200 && (r.statusCode < 400 || r.statusCode >= 500) && (t ?? 0) < 10 ? this.Mr(m({ retriesPerformedSoFar: t }, i)) : i.callback == null || i.callback(r);
    } }));
  }
  Mr(e) {
    var t = e.retriesPerformedSoFar || 0;
    e.retriesPerformedSoFar = t + 1;
    var i = function(a) {
      var o = 3e3 * Math.pow(2, a), l = o / 2, u = Math.min(18e5, o), c = (Math.random() - 0.5) * (u - l);
      return Math.ceil(u + c);
    }(t), r = Date.now() + i;
    this.yr.push({ retryAt: r, requestOptions: e });
    var n = "Enqueued failed request for retry in " + i;
    navigator.onLine || (n += " (Browser is offline)"), E.warn(n), this.Pr || (this.Pr = !0, this.Cr());
  }
  Cr() {
    this.Fr && clearTimeout(this.Fr), this.Fr = setTimeout(() => {
      this.Tr && this.yr.length > 0 && this.se(), this.Cr();
    }, this.Rr);
  }
  se() {
    var e = Date.now(), t = [], i = this.yr.filter((n) => n.retryAt < e || (t.push(n), !1));
    if (this.yr = t, i.length > 0) for (var { requestOptions: r } of i) this.retriableRequest(r);
  }
  unload() {
    for (var { requestOptions: e } of (this.Fr && (clearTimeout(this.Fr), this.Fr = void 0), this.yr)) try {
      this._instance.Ee(m({}, e, { transport: "sendBeacon" }));
    } catch (t) {
      E.error(t);
    }
    this.yr = [];
  }
}
class ll {
  constructor(e) {
    this.Or = () => {
      var t, i, r, n;
      this.Ar || (this.Ar = {});
      var a = this.scrollElement(), o = this.scrollY(), l = a ? Math.max(0, a.scrollHeight - a.clientHeight) : 0, u = o + (a?.clientHeight || 0), c = a?.scrollHeight || 0;
      this.Ar.lastScrollY = Math.ceil(o), this.Ar.maxScrollY = Math.max(o, (t = this.Ar.maxScrollY) !== null && t !== void 0 ? t : 0), this.Ar.maxScrollHeight = Math.max(l, (i = this.Ar.maxScrollHeight) !== null && i !== void 0 ? i : 0), this.Ar.lastContentY = u, this.Ar.maxContentY = Math.max(u, (r = this.Ar.maxContentY) !== null && r !== void 0 ? r : 0), this.Ar.maxContentHeight = Math.max(c, (n = this.Ar.maxContentHeight) !== null && n !== void 0 ? n : 0);
    }, this._instance = e;
  }
  getContext() {
    return this.Ar;
  }
  resetContext() {
    var e = this.Ar;
    return setTimeout(this.Or, 0), e;
  }
  startMeasuringScrollPosition() {
    U(p, "scroll", this.Or, { capture: !0 }), U(p, "scrollend", this.Or, { capture: !0 }), U(p, "resize", this.Or);
  }
  scrollElement() {
    if (!this._instance.config.scroll_root_selector) return p?.document.documentElement;
    var e = B(this._instance.config.scroll_root_selector) ? this._instance.config.scroll_root_selector : [this._instance.config.scroll_root_selector];
    for (var t of e) {
      var i = p?.document.querySelector(t);
      if (i) return i;
    }
  }
  scrollY() {
    if (this._instance.config.scroll_root_selector) {
      var e = this.scrollElement();
      return e && e.scrollTop || 0;
    }
    return p && (p.scrollY || p.pageYOffset || p.document.documentElement.scrollTop) || 0;
  }
  scrollX() {
    if (this._instance.config.scroll_root_selector) {
      var e = this.scrollElement();
      return e && e.scrollLeft || 0;
    }
    return p && (p.scrollX || p.pageXOffset || p.document.documentElement.scrollLeft) || 0;
  }
}
var ul = (s) => Ln(s?.config.mask_personal_data_properties, s?.config.custom_personal_data_properties);
class cl {
  constructor(e, t, i, r) {
    this.Dr = (n) => {
      var a = this.Lr();
      if (!a || a.sessionId !== n) {
        var o = { sessionId: n, props: this.jr(this._instance) };
        this.Nr.register({ [Ui]: o });
      }
    }, this._instance = e, this.zr = t, this.Nr = i, this.jr = r || ul, this.zr.onSessionId(this.Dr);
  }
  Lr() {
    return this.Nr.props[Ui];
  }
  getSetOnceProps() {
    var e, t = (e = this.Lr()) == null ? void 0 : e.props;
    return t ? "r" in t ? Nn(t) : { $referring_domain: t.referringDomain, $pathname: t.initialPathName, utm_source: t.utm_source, utm_campaign: t.utm_campaign, utm_medium: t.utm_medium, utm_content: t.utm_content, utm_term: t.utm_term } : {};
  }
  getSessionProps() {
    var e = {};
    return N(ls(this.getSetOnceProps()), (t, i) => {
      i === "$current_url" && (i = "url"), e["$session_entry_" + Oi(i)] = t;
    }), e;
  }
}
var Sr = J("[SessionId]");
class hl {
  constructor(e, t, i) {
    var r;
    if (this.Ur = [], !e.persistence) throw new Error("SessionIdManager requires a PostHogPersistence instance");
    if (e.config.__preview_experimental_cookieless_mode) throw new Error("SessionIdManager cannot be used with __preview_experimental_cookieless_mode");
    this.S = e.config, this.Nr = e.persistence, this.fi = void 0, this.Ct = void 0, this._sessionStartTimestamp = null, this._sessionActivityTimestamp = null, this.qr = t || Le, this.Br = i || Le;
    var n = this.S.persistence_name || this.S.token, a = this.S.session_idle_timeout_seconds || 1800;
    if (this._sessionTimeoutMs = 1e3 * ge(a, 60, 36e3, "session_idle_timeout_seconds", 1800), e.register({ $configured_session_timeout_ms: this._sessionTimeoutMs }), this.Hr(), this.Wr = "ph_" + n + "_window_id", this.Gr = "ph_" + n + "_primary_window_exists", this.Jr()) {
      var o = Z.L(this.Wr), l = Z.L(this.Gr);
      o && !l ? this.fi = o : Z.N(this.Wr), Z.j(this.Gr, !0);
    }
    if ((r = this.S.bootstrap) != null && r.sessionID) try {
      var u = ((c) => {
        var d = c.replace(/-/g, "");
        if (d.length !== 32) throw new Error("Not a valid UUID");
        if (d[12] !== "7") throw new Error("Not a UUIDv7");
        return parseInt(d.substring(0, 12), 16);
      })(this.S.bootstrap.sessionID);
      this.Vr(this.S.bootstrap.sessionID, (/* @__PURE__ */ new Date()).getTime(), u);
    } catch (c) {
      Sr.error("Invalid sessionID in bootstrap", c);
    }
    this.Kr();
  }
  get sessionTimeoutMs() {
    return this._sessionTimeoutMs;
  }
  onSessionId(e) {
    return v(this.Ur) && (this.Ur = []), this.Ur.push(e), this.Ct && e(this.Ct, this.fi), () => {
      this.Ur = this.Ur.filter((t) => t !== e);
    };
  }
  Jr() {
    return this.S.persistence !== "memory" && !this.Nr.Fe && Z.O();
  }
  Yr(e) {
    e !== this.fi && (this.fi = e, this.Jr() && Z.j(this.Wr, e));
  }
  Xr() {
    return this.fi ? this.fi : this.Jr() ? Z.L(this.Wr) : null;
  }
  Vr(e, t, i) {
    e === this.Ct && t === this._sessionActivityTimestamp && i === this._sessionStartTimestamp || (this._sessionStartTimestamp = i, this._sessionActivityTimestamp = t, this.Ct = e, this.Nr.register({ [Vt]: [t, e, i] }));
  }
  Qr() {
    if (this.Ct && this._sessionActivityTimestamp && this._sessionStartTimestamp) return [this._sessionActivityTimestamp, this.Ct, this._sessionStartTimestamp];
    var e = this.Nr.props[Vt];
    return B(e) && e.length === 2 && e.push(e[0]), e || [0, null, 0];
  }
  resetSessionId() {
    this.Vr(null, null, null);
  }
  Kr() {
    U(p, "beforeunload", () => {
      this.Jr() && Z.N(this.Gr);
    }, { capture: !1 });
  }
  checkAndGetSessionAndWindowId(e, t) {
    if (e === void 0 && (e = !1), t === void 0 && (t = null), this.S.__preview_experimental_cookieless_mode) throw new Error("checkAndGetSessionAndWindowId should not be called in __preview_experimental_cookieless_mode");
    var i = t || (/* @__PURE__ */ new Date()).getTime(), [r, n, a] = this.Qr(), o = this.Xr(), l = ee(a) && a > 0 && Math.abs(i - a) > 864e5, u = !1, c = !n, d = !e && Math.abs(i - r) > this.sessionTimeoutMs;
    c || d || l ? (n = this.qr(), o = this.Br(), Sr.info("new session ID generated", { sessionId: n, windowId: o, changeReason: { noSessionId: c, activityTimeout: d, sessionPastMaximumLength: l } }), a = i, u = !0) : o || (o = this.Br(), u = !0);
    var h = r === 0 || !e || l ? i : r, g = a === 0 ? (/* @__PURE__ */ new Date()).getTime() : a;
    return this.Yr(o), this.Vr(n, h, g), e || this.Hr(), u && this.Ur.forEach((_) => _(n, o, u ? { noSessionId: c, activityTimeout: d, sessionPastMaximumLength: l } : void 0)), { sessionId: n, windowId: o, sessionStartTimestamp: g, changeReason: u ? { noSessionId: c, activityTimeout: d, sessionPastMaximumLength: l } : void 0, lastActivityTimestamp: r };
  }
  Hr() {
    clearTimeout(this.Zr), this.Zr = setTimeout(() => {
      this.resetSessionId();
    }, 1.1 * this.sessionTimeoutMs);
  }
}
var dl = ["$set_once", "$set"], Oe = J("[SiteApps]");
class gl {
  constructor(e) {
    this._instance = e, this.ts = [], this.apps = {};
  }
  get isEnabled() {
    return !!this._instance.config.opt_in_site_apps;
  }
  es(e, t) {
    if (t) {
      var i = this.globalsForEvent(t);
      this.ts.push(i), this.ts.length > 1e3 && (this.ts = this.ts.slice(10));
    }
  }
  get siteAppLoaders() {
    var e;
    return (e = C._POSTHOG_REMOTE_CONFIG) == null || (e = e[this._instance.config.token]) == null ? void 0 : e.siteApps;
  }
  init() {
    if (this.isEnabled) {
      var e = this._instance.Ge(this.es.bind(this));
      this.rs = () => {
        e(), this.ts = [], this.rs = void 0;
      };
    }
  }
  globalsForEvent(e) {
    var t, i, r, n, a, o, l;
    if (!e) throw new Error("Event payload is required");
    var u = {}, c = this._instance.get_property("$groups") || [], d = this._instance.get_property("$stored_group_properties") || {};
    for (var [h, g] of Object.entries(d)) u[h] = { id: c[h], type: h, properties: g };
    var { $set_once: _, $set: f } = e;
    return { event: m({}, Mr(e, dl), { properties: m({}, e.properties, f ? { $set: m({}, (t = (i = e.properties) == null ? void 0 : i.$set) !== null && t !== void 0 ? t : {}, f) } : {}, _ ? { $set_once: m({}, (r = (n = e.properties) == null ? void 0 : n.$set_once) !== null && r !== void 0 ? r : {}, _) } : {}), elements_chain: (a = (o = e.properties) == null ? void 0 : o.$elements_chain) !== null && a !== void 0 ? a : "", distinct_id: (l = e.properties) == null ? void 0 : l.distinct_id }), person: { properties: this._instance.get_property("$stored_person_properties") }, groups: u };
  }
  setupSiteApp(e) {
    var t = this.apps[e.id], i = () => {
      var o;
      !t.errored && this.ts.length && (Oe.info("Processing " + this.ts.length + " events for site app with id " + e.id), this.ts.forEach((l) => t.processEvent == null ? void 0 : t.processEvent(l)), t.processedBuffer = !0), Object.values(this.apps).every((l) => l.processedBuffer || l.errored) && ((o = this.rs) == null || o.call(this));
    }, r = !1, n = (o) => {
      t.errored = !o, t.loaded = !0, Oe.info("Site app with id " + e.id + " " + (o ? "loaded" : "errored")), r && i();
    };
    try {
      var { processEvent: a } = e.init({ posthog: this._instance, callback: (o) => {
        n(o);
      } });
      a && (t.processEvent = a), r = !0;
    } catch (o) {
      Oe.error("Error while initializing PostHog app with config id " + e.id, o), n(!1);
    }
    if (r && t.loaded) try {
      i();
    } catch (o) {
      Oe.error("Error while processing buffered events PostHog app with config id " + e.id, o), t.errored = !0;
    }
  }
  ss() {
    var e = this.siteAppLoaders || [];
    for (var t of e) this.apps[t.id] = { id: t.id, loaded: !1, errored: !1, processedBuffer: !1 };
    for (var i of e) this.setupSiteApp(i);
  }
  ns(e) {
    if (Object.keys(this.apps).length !== 0) {
      var t = this.globalsForEvent(e);
      for (var i of Object.values(this.apps)) try {
        i.processEvent == null || i.processEvent(t);
      } catch (r) {
        Oe.error("Error while processing event " + e.event + " for site app " + i.id, r);
      }
    }
  }
  onRemoteConfig(e) {
    var t, i, r, n = this;
    if ((t = this.siteAppLoaders) != null && t.length) return this.isEnabled ? (this.ss(), void this._instance.on("eventCaptured", (u) => this.ns(u))) : void Oe.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.');
    if ((i = this.rs) == null || i.call(this), (r = e.siteApps) != null && r.length) if (this.isEnabled) {
      var a = function(u) {
        var c;
        C["__$$ph_site_app_" + u] = n._instance, (c = C.__PosthogExtensions__) == null || c.loadSiteApp == null || c.loadSiteApp(n._instance, l, (d) => {
          if (d) return Oe.error("Error while initializing PostHog app with config id " + u, d);
        });
      };
      for (var { id: o, url: l } of e.siteApps) a(o);
    } else Oe.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.');
  }
}
var pl = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatalog", "http://yandex.com/bots", "hubspot", "ia_archiver", "leikibot", "linkedinbot", "meta-externalagent", "mj12bot", "msnbot", "nessus", "petalbot", "pinterest", "prerender", "rogerbot", "screaming frog", "sebot-wa", "sitebulb", "slackbot", "slurp", "trendictionbot", "turnitin", "twitterbot", "vercelbot", "yahoo! slurp", "yandexbot", "zoombot", "bot.htm", "bot.php", "(bot;", "bot/", "crawler", "ahrefsbot", "ahrefssiteaudit", "semrushbot", "siteauditbot", "splitsignalbot", "gptbot", "oai-searchbot", "chatgpt-user", "perplexitybot", "better uptime bot", "sentryuptimebot", "uptimerobot", "headlesschrome", "cypress", "google-hoteladsverifier", "adsbot-google", "apis-google", "duplexweb-google", "feedfetcher-google", "google favicon", "google web preview", "google-read-aloud", "googlebot", "googleother", "google-cloudvertexbot", "googleweblight", "mediapartners-google", "storebot-google", "google-inspectiontool", "bytespider"], kr = function(s, e) {
  if (!s) return !1;
  var t = s.toLowerCase();
  return pl.concat(e || []).some((i) => {
    var r = i.toLowerCase();
    return t.indexOf(r) !== -1;
  });
}, qn = function(s, e) {
  if (!s) return !1;
  var t = s.userAgent;
  if (t && kr(t, e)) return !0;
  try {
    var i = s?.userAgentData;
    if (i != null && i.brands && i.brands.some((r) => kr(r?.brand, e))) return !0;
  } catch {
  }
  return !!s.webdriver;
}, xt = function(s) {
  return s.US = "us", s.EU = "eu", s.CUSTOM = "custom", s;
}({}), Cr = "i.posthog.com";
class fl {
  constructor(e) {
    this.os = {}, this.instance = e;
  }
  get apiHost() {
    var e = this.instance.config.api_host.trim().replace(/\/$/, "");
    return e === "https://app.posthog.com" ? "https://us.i.posthog.com" : e;
  }
  get uiHost() {
    var e, t = (e = this.instance.config.ui_host) == null ? void 0 : e.replace(/\/$/, "");
    return t || (t = this.apiHost.replace("." + Cr, ".posthog.com")), t === "https://app.posthog.com" ? "https://us.posthog.com" : t;
  }
  get region() {
    return this.os[this.apiHost] || (/https:\/\/(app|us|us-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? this.os[this.apiHost] = xt.US : /https:\/\/(eu|eu-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? this.os[this.apiHost] = xt.EU : this.os[this.apiHost] = xt.CUSTOM), this.os[this.apiHost];
  }
  endpointFor(e, t) {
    if (t === void 0 && (t = ""), t && (t = t[0] === "/" ? t : "/" + t), e === "ui") return this.uiHost + t;
    if (this.region === xt.CUSTOM) return this.apiHost + t;
    var i = Cr + t;
    switch (e) {
      case "assets":
        return "https://" + this.region + "-assets." + i;
      case "api":
        return "https://" + this.region + "." + i;
    }
  }
}
var _l = { icontains: (s, e) => !!p && e.href.toLowerCase().indexOf(s.toLowerCase()) > -1, not_icontains: (s, e) => !!p && e.href.toLowerCase().indexOf(s.toLowerCase()) === -1, regex: (s, e) => !!p && ut(e.href, s), not_regex: (s, e) => !!p && !ut(e.href, s), exact: (s, e) => e.href === s, is_not: (s, e) => e.href !== s };
class Q {
  constructor(e) {
    var t = this;
    this.getWebExperimentsAndEvaluateDisplayLogic = function(i) {
      i === void 0 && (i = !1), t.getWebExperiments((r) => {
        Q.ls("retrieved web experiments from the server"), t.us = /* @__PURE__ */ new Map(), r.forEach((n) => {
          if (n.feature_flag_key) {
            var a;
            t.us && (Q.ls("setting flag key ", n.feature_flag_key, " to web experiment ", n), (a = t.us) == null || a.set(n.feature_flag_key, n));
            var o = t._instance.getFeatureFlag(n.feature_flag_key);
            z(o) && n.variants[o] && t.hs(n.name, o, n.variants[o].transforms);
          } else if (n.variants) for (var l in n.variants) {
            var u = n.variants[l];
            Q.ds(u) && t.hs(n.name, l, u.transforms);
          }
        });
      }, i);
    }, this._instance = e, this._instance.onFeatureFlags((i) => {
      this.onFeatureFlags(i);
    });
  }
  onFeatureFlags(e) {
    if (this._is_bot()) Q.ls("Refusing to render web experiment since the viewer is a likely bot");
    else if (!this._instance.config.disable_web_experiments) {
      if (O(this.us)) return this.us = /* @__PURE__ */ new Map(), this.loadIfEnabled(), void this.previewWebExperiment();
      Q.ls("applying feature flags", e), e.forEach((t) => {
        var i;
        if (this.us && (i = this.us) != null && i.has(t)) {
          var r, n = this._instance.getFeatureFlag(t), a = (r = this.us) == null ? void 0 : r.get(t);
          n && a != null && a.variants[n] && this.hs(a.name, n, a.variants[n].transforms);
        }
      });
    }
  }
  previewWebExperiment() {
    var e = Q.getWindowLocation();
    if (e != null && e.search) {
      var t = Xt(e?.search, "__experiment_id"), i = Xt(e?.search, "__experiment_variant");
      t && i && (Q.ls("previewing web experiments " + t + " && " + i), this.getWebExperiments((r) => {
        this.vs(parseInt(t), i, r);
      }, !1, !0));
    }
  }
  loadIfEnabled() {
    this._instance.config.disable_web_experiments || this.getWebExperimentsAndEvaluateDisplayLogic();
  }
  getWebExperiments(e, t, i) {
    if (this._instance.config.disable_web_experiments && !i) return e([]);
    var r = this._instance.get_property("$web_experiments");
    if (r && !t) return e(r);
    this._instance.Ee({ url: this._instance.requestRouter.endpointFor("api", "/api/web_experiments/?token=" + this._instance.config.token), method: "GET", callback: (n) => {
      if (n.statusCode !== 200 || !n.json) return e([]);
      var a = n.json.experiments || [];
      return e(a);
    } });
  }
  vs(e, t, i) {
    var r = i.filter((n) => n.id === e);
    r && r.length > 0 && (Q.ls("Previewing web experiment [" + r[0].name + "] with variant [" + t + "]"), this.hs(r[0].name, t, r[0].variants[t].transforms));
  }
  static ds(e) {
    return !O(e.conditions) && Q.cs(e) && Q.fs(e);
  }
  static cs(e) {
    var t;
    if (O(e.conditions) || O((t = e.conditions) == null ? void 0 : t.url)) return !0;
    var i, r, n, a = Q.getWindowLocation();
    return !!a && ((i = e.conditions) == null || !i.url || _l[(r = (n = e.conditions) == null ? void 0 : n.urlMatchType) !== null && r !== void 0 ? r : "icontains"](e.conditions.url, a));
  }
  static getWindowLocation() {
    return p?.location;
  }
  static fs(e) {
    var t;
    if (O(e.conditions) || O((t = e.conditions) == null ? void 0 : t.utm)) return !0;
    var i = Pn();
    if (i.utm_source) {
      var r, n, a, o, l, u, c, d, h = (r = e.conditions) == null || (r = r.utm) == null || !r.utm_campaign || ((n = e.conditions) == null || (n = n.utm) == null ? void 0 : n.utm_campaign) == i.utm_campaign, g = (a = e.conditions) == null || (a = a.utm) == null || !a.utm_source || ((o = e.conditions) == null || (o = o.utm) == null ? void 0 : o.utm_source) == i.utm_source, _ = (l = e.conditions) == null || (l = l.utm) == null || !l.utm_medium || ((u = e.conditions) == null || (u = u.utm) == null ? void 0 : u.utm_medium) == i.utm_medium, f = (c = e.conditions) == null || (c = c.utm) == null || !c.utm_term || ((d = e.conditions) == null || (d = d.utm) == null ? void 0 : d.utm_term) == i.utm_term;
      return h && _ && f && g;
    }
    return !1;
  }
  static ls(e) {
    for (var t = arguments.length, i = new Array(t > 1 ? t - 1 : 0), r = 1; r < t; r++) i[r - 1] = arguments[r];
    E.info("[WebExperiments] " + e, i);
  }
  hs(e, t, i) {
    this._is_bot() ? Q.ls("Refusing to render web experiment since the viewer is a likely bot") : t !== "control" ? i.forEach((r) => {
      if (r.selector) {
        var n;
        Q.ls("applying transform of variant " + t + " for experiment " + e + " ", r);
        var a = (n = document) == null ? void 0 : n.querySelectorAll(r.selector);
        a?.forEach((o) => {
          var l = o;
          r.html && (l.innerHTML = r.html), r.css && l.setAttribute("style", r.css);
        });
      }
    }) : Q.ls("Control variants leave the page unmodified.");
  }
  _is_bot() {
    return de && this._instance ? qn(de, this._instance.config.custom_blocked_useragents) : void 0;
  }
}
var vl = J("[PostHog ExternalIntegrations]"), ml = { intercom: "intercom-integration", crispChat: "crisp-chat-integration" };
class yl {
  constructor(e) {
    this._instance = e;
  }
  J(e, t) {
    var i;
    (i = C.__PosthogExtensions__) == null || i.loadExternalDependency == null || i.loadExternalDependency(this._instance, e, (r) => {
      if (r) return vl.error("failed to load script", r);
      t();
    });
  }
  startIfEnabledOrStop() {
    var e = this, t = function(a) {
      var o, l, u;
      !r || (o = C.__PosthogExtensions__) != null && (o = o.integrations) != null && o[a] || e.J(ml[a], () => {
        var c;
        (c = C.__PosthogExtensions__) == null || (c = c.integrations) == null || (c = c[a]) == null || c.start(e._instance);
      }), !r && (l = C.__PosthogExtensions__) != null && (l = l.integrations) != null && l[a] && ((u = C.__PosthogExtensions__) == null || (u = u.integrations) == null || (u = u[a]) == null || u.stop());
    };
    for (var [i, r] of Object.entries((n = this._instance.config.integrations) !== null && n !== void 0 ? n : {})) {
      var n;
      t(i);
    }
  }
}
var St = {}, os = () => {
}, et = "posthog", Bn = !Po && ae?.indexOf("MSIE") === -1 && ae?.indexOf("Mozilla") === -1, Ir = (s) => {
  var e;
  return { api_host: "https://us.i.posthog.com", ui_host: null, token: "", autocapture: !0, rageclick: !0, cross_subdomain_cookie: ua(b?.location), persistence: "localStorage+cookie", persistence_name: "", loaded: os, save_campaign_params: !0, custom_campaign_params: [], custom_blocked_useragents: [], save_referrer: !0, capture_pageview: s !== "2025-05-24" || "history_change", capture_pageleave: "if_capture_pageview", defaults: s ?? "unset", debug: oe && z(oe?.search) && oe.search.indexOf("__posthog_debug=true") !== -1 || !1, cookie_expiration: 365, upgrade: !1, disable_session_recording: !1, disable_persistence: !1, disable_web_experiments: !0, disable_surveys: !1, disable_surveys_automatic_display: !1, disable_external_dependency_loading: !1, enable_recording_console_log: void 0, secure_cookie: (p == null || (e = p.location) == null ? void 0 : e.protocol) === "https:", ip: !1, opt_out_capturing_by_default: !1, opt_out_persistence_by_default: !1, opt_out_useragent_filter: !1, opt_out_capturing_persistence_type: "localStorage", opt_out_capturing_cookie_prefix: null, opt_in_site_apps: !1, property_denylist: [], respect_dnt: !1, sanitize_properties: null, request_headers: {}, request_batching: !0, properties_string_max_length: 65535, session_recording: {}, mask_all_element_attributes: !1, mask_all_text: !1, mask_personal_data_properties: !1, custom_personal_data_properties: [], advanced_disable_flags: !1, advanced_disable_decide: !1, advanced_disable_feature_flags: !1, advanced_disable_feature_flags_on_first_load: !1, advanced_only_evaluate_survey_feature_flags: !1, advanced_disable_toolbar_metrics: !1, feature_flag_request_timeout_ms: 3e3, surveys_request_timeout_ms: 1e4, on_request_error: (t) => {
    var i = "Bad HTTP status: " + t.statusCode + " " + t.text;
    E.error(i);
  }, get_device_id: (t) => t, capture_performance: void 0, name: "posthog", bootstrap: {}, disable_compression: !1, session_idle_timeout_seconds: 1800, person_profiles: "identified_only", before_send: void 0, request_queue_config: { flush_interval_ms: as }, error_tracking: {}, _onCapture: os };
}, $r = (s) => {
  var e = {};
  v(s.process_person) || (e.person_profiles = s.process_person), v(s.xhr_headers) || (e.request_headers = s.xhr_headers), v(s.cookie_name) || (e.persistence_name = s.cookie_name), v(s.disable_cookie) || (e.disable_persistence = s.disable_cookie), v(s.store_google) || (e.save_campaign_params = s.store_google), v(s.verbose) || (e.debug = s.verbose);
  var t = W({}, e, s);
  return B(s.property_blacklist) && (v(s.property_denylist) ? t.property_denylist = s.property_blacklist : B(s.property_denylist) ? t.property_denylist = [...s.property_blacklist, ...s.property_denylist] : E.error("Invalid value for property_denylist config: " + s.property_denylist)), t;
};
class bl {
  constructor() {
    this.__forceAllowLocalhost = !1;
  }
  get ps() {
    return this.__forceAllowLocalhost;
  }
  set ps(e) {
    E.error("WebPerformanceObserver is deprecated and has no impact on network capture. Use `_forceAllowLocalhostNetworkCapture` on `posthog.sessionRecording`"), this.__forceAllowLocalhost = e;
  }
}
class gi {
  get decideEndpointWasHit() {
    var e, t;
    return (e = (t = this.featureFlags) == null ? void 0 : t.hasLoadedFlags) !== null && e !== void 0 && e;
  }
  get flagsEndpointWasHit() {
    var e, t;
    return (e = (t = this.featureFlags) == null ? void 0 : t.hasLoadedFlags) !== null && e !== void 0 && e;
  }
  constructor() {
    this.webPerformance = new bl(), this.gs = !1, this.version = Ie.LIB_VERSION, this._s = new jn(), this._calculate_event_properties = this.calculateEventProperties.bind(this), this.config = Ir(), this.SentryIntegration = xo, this.sentryIntegration = (e) => function(t, i) {
      var r = fn(t, i);
      return { name: pn, processEvent: (n) => r(n) };
    }(this, e), this.__request_queue = [], this.__loaded = !1, this.analyticsDefaultEndpoint = "/e/", this.bs = !1, this.ys = null, this.ws = null, this.Ss = null, this.featureFlags = new Xo(this), this.toolbar = new Eo(this), this.scrollManager = new ll(this), this.pageViewManager = new To(this), this.surveys = new il(this), this.experiments = new Q(this), this.exceptions = new Mo(this), this.rateLimiter = new sl(this), this.requestRouter = new fl(this), this.consent = new Fa(this), this.externalIntegrations = new yl(this), this.people = { set: (e, t, i) => {
      var r = z(e) ? { [e]: t } : e;
      this.setPersonProperties(r), i?.({});
    }, set_once: (e, t, i) => {
      var r = z(e) ? { [e]: t } : e;
      this.setPersonProperties(void 0, r), i?.({});
    } }, this.on("eventCaptured", (e) => E.info('send "' + e?.event + '"', e));
  }
  init(e, t, i) {
    if (i && i !== et) {
      var r, n = (r = St[i]) !== null && r !== void 0 ? r : new gi();
      return n._init(e, t, i), St[i] = n, St[et][i] = n, n;
    }
    return this._init(e, t, i);
  }
  _init(e, t, i) {
    var r, n;
    if (t === void 0 && (t = {}), v(e) || Mi(e)) return E.critical("PostHog was initialized without a token. This likely indicates a misconfiguration. Please check the first argument passed to posthog.init()"), this;
    if (this.__loaded) return E.warn("You have already initialized PostHog! Re-initializing is a no-op"), this;
    this.__loaded = !0, this.config = {}, this.$s = t, this.ks = [], t.person_profiles && (this.ws = t.person_profiles), this.set_config(W({}, Ir(t.defaults), $r(t), { name: i, token: e })), this.config.on_xhr_error && E.error("on_xhr_error is deprecated. Use on_request_error instead"), this.compression = t.disable_compression ? void 0 : $e.GZipJS;
    var a = this.xs();
    this.persistence = new Ti(this.config, a), this.sessionPersistence = this.config.persistence === "sessionStorage" || this.config.persistence === "memory" ? this.persistence : new Ti(m({}, this.config, { persistence: "sessionStorage" }), a);
    var o = m({}, this.persistence.props), l = m({}, this.sessionPersistence.props);
    if (this.register({ $initialization_time: (/* @__PURE__ */ new Date()).toISOString() }), this.Es = new nl((k) => this.Is(k), this.config.request_queue_config), this.Ps = new ol(this), this.__request_queue = [], this.config.__preview_experimental_cookieless_mode || (this.sessionManager = new hl(this), this.sessionPropsManager = new cl(this, this.sessionManager, this.persistence)), new ko(this).startIfEnabledOrStop(), this.siteApps = new gl(this), (r = this.siteApps) == null || r.init(), this.config.__preview_experimental_cookieless_mode || (this.sessionRecording = new bo(this), this.sessionRecording.startIfEnabledOrStop()), this.config.disable_scroll_properties || this.scrollManager.startMeasuringScrollPosition(), this.autocapture = new Aa(this), this.autocapture.startIfEnabled(), this.surveys.loadIfEnabled(), this.heatmaps = new $o(this), this.heatmaps.startIfEnabled(), this.webVitalsAutocapture = new Co(this), this.exceptionObserver = new Oa(this), this.exceptionObserver.startIfEnabled(), this.deadClicksAutocapture = new Xr(this, Ra), this.deadClicksAutocapture.startIfEnabled(), this.historyAutocapture = new Ya(this), this.historyAutocapture.startIfEnabled(), Ie.DEBUG = Ie.DEBUG || this.config.debug, Ie.DEBUG && E.info("Starting in debug mode", { this: this, config: t, thisC: m({}, this.config), p: o, s: l }), ((n = t.bootstrap) == null ? void 0 : n.distinctID) !== void 0) {
      var u, c, d = this.config.get_device_id(Le()), h = (u = t.bootstrap) != null && u.isIdentifiedID ? d : t.bootstrap.distinctID;
      this.persistence.set_property(ke, (c = t.bootstrap) != null && c.isIdentifiedID ? "identified" : "anonymous"), this.register({ distinct_id: t.bootstrap.distinctID, $device_id: h });
    }
    if (this.Rs()) {
      var g, _, f = Object.keys(((g = t.bootstrap) == null ? void 0 : g.featureFlags) || {}).filter((k) => {
        var I;
        return !((I = t.bootstrap) == null || (I = I.featureFlags) == null || !I[k]);
      }).reduce((k, I) => {
        var F;
        return k[I] = ((F = t.bootstrap) == null || (F = F.featureFlags) == null ? void 0 : F[I]) || !1, k;
      }, {}), y = Object.keys(((_ = t.bootstrap) == null ? void 0 : _.featureFlagPayloads) || {}).filter((k) => f[k]).reduce((k, I) => {
        var F, M;
        return (F = t.bootstrap) != null && (F = F.featureFlagPayloads) != null && F[I] && (k[I] = (M = t.bootstrap) == null || (M = M.featureFlagPayloads) == null ? void 0 : M[I]), k;
      }, {});
      this.featureFlags.receivedFeatureFlags({ featureFlags: f, featureFlagPayloads: y });
    }
    if (this.config.__preview_experimental_cookieless_mode) this.register_once({ distinct_id: Ft, $device_id: null }, "");
    else if (!this.get_distinct_id()) {
      var S = this.config.get_device_id(Le());
      this.register_once({ distinct_id: S, $device_id: S }, ""), this.persistence.set_property(ke, "anonymous");
    }
    return U(p, "onpagehide" in self ? "pagehide" : "unload", this._handle_unload.bind(this), { passive: !1 }), this.toolbar.maybeLoadToolbar(), t.segment ? wo(this, () => this.Ts()) : this.Ts(), fe(this.config._onCapture) && this.config._onCapture !== os && (E.warn("onCapture is deprecated. Please use `before_send` instead"), this.on("eventCaptured", (k) => this.config._onCapture(k.event, k))), this.config.ip && E.warn('The `ip` config option has NO EFFECT AT ALL and has been deprecated. Use a custom transformation or "Discard IP data" project setting instead. See https://posthog.com/tutorials/web-redact-properties#hiding-customer-ip-address for more information.'), this;
  }
  Ie(e) {
    var t, i, r, n, a, o, l, u;
    if (!b || !b.body) return E.info("document not ready yet, trying again in 500 milliseconds..."), void setTimeout(() => {
      this.Ie(e);
    }, 500);
    this.compression = void 0, e.supportedCompression && !this.config.disable_compression && (this.compression = P(e.supportedCompression, $e.GZipJS) ? $e.GZipJS : P(e.supportedCompression, $e.Base64) ? $e.Base64 : void 0), (t = e.analytics) != null && t.endpoint && (this.analyticsDefaultEndpoint = e.analytics.endpoint), this.set_config({ person_profiles: this.ws ? this.ws : "identified_only" }), (i = this.siteApps) == null || i.onRemoteConfig(e), (r = this.sessionRecording) == null || r.onRemoteConfig(e), (n = this.autocapture) == null || n.onRemoteConfig(e), (a = this.heatmaps) == null || a.onRemoteConfig(e), this.surveys.onRemoteConfig(e), (o = this.webVitalsAutocapture) == null || o.onRemoteConfig(e), (l = this.exceptionObserver) == null || l.onRemoteConfig(e), this.exceptions.onRemoteConfig(e), (u = this.deadClicksAutocapture) == null || u.onRemoteConfig(e);
  }
  Ts() {
    try {
      this.config.loaded(this);
    } catch (e) {
      E.critical("`loaded` function failed", e);
    }
    this.Ms(), this.config.capture_pageview && setTimeout(() => {
      this.consent.isOptedIn() && this.Cs();
    }, 1), new rl(this).load(), this.featureFlags.flags();
  }
  Ms() {
    var e;
    this.has_opted_out_capturing() || this.config.request_batching && ((e = this.Es) == null || e.enable());
  }
  _dom_loaded() {
    this.has_opted_out_capturing() || Ne(this.__request_queue, (e) => this.Is(e)), this.__request_queue = [], this.Ms();
  }
  _handle_unload() {
    var e, t;
    this.config.request_batching ? (this.Fs() && this.capture("$pageleave"), (e = this.Es) == null || e.unload(), (t = this.Ps) == null || t.unload()) : this.Fs() && this.capture("$pageleave", null, { transport: "sendBeacon" });
  }
  Ee(e) {
    this.__loaded && (Bn ? this.__request_queue.push(e) : this.rateLimiter.isServerRateLimited(e.batchKey) || (e.transport = e.transport || this.config.api_transport, e.url = ri(e.url, { ip: this.config.ip ? 1 : 0 }), e.headers = m({}, this.config.request_headers), e.compression = e.compression === "best-available" ? this.compression : e.compression, e.fetchOptions = e.fetchOptions || this.config.fetch_options, ((t) => {
      var i, r, n, a = m({}, t);
      a.timeout = a.timeout || 6e4, a.url = ri(a.url, { _: (/* @__PURE__ */ new Date()).getTime().toString(), ver: Ie.LIB_VERSION, compression: a.compression });
      var o = (i = a.transport) !== null && i !== void 0 ? i : "fetch", l = (r = (n = Lr(Et, (u) => u.transport === o)) == null ? void 0 : n.method) !== null && r !== void 0 ? r : Et[0].method;
      if (!l) throw new Error("No available transport method");
      l(a);
    })(m({}, e, { callback: (t) => {
      var i, r;
      this.rateLimiter.checkForLimiting(t), t.statusCode >= 400 && ((i = (r = this.config).on_request_error) == null || i.call(r, t)), e.callback == null || e.callback(t);
    } }))));
  }
  Is(e) {
    this.Ps ? this.Ps.retriableRequest(e) : this.Ee(e);
  }
  _execute_array(e) {
    var t, i = [], r = [], n = [];
    Ne(e, (o) => {
      o && (t = o[0], B(t) ? n.push(o) : fe(o) ? o.call(this) : B(o) && t === "alias" ? i.push(o) : B(o) && t.indexOf("capture") !== -1 && fe(this[t]) ? n.push(o) : r.push(o));
    });
    var a = function(o, l) {
      Ne(o, function(u) {
        if (B(u[0])) {
          var c = l;
          N(u, function(d) {
            c = c[d[0]].apply(c, d.slice(1));
          });
        } else this[u[0]].apply(this, u.slice(1));
      }, l);
    };
    a(i, this), a(r, this), a(n, this);
  }
  Rs() {
    var e, t;
    return ((e = this.config.bootstrap) == null ? void 0 : e.featureFlags) && Object.keys((t = this.config.bootstrap) == null ? void 0 : t.featureFlags).length > 0 || !1;
  }
  push(e) {
    this._execute_array([e]);
  }
  capture(e, t, i) {
    var r;
    if (this.__loaded && this.persistence && this.sessionPersistence && this.Es) {
      if (!this.consent.isOptedOut()) if (!v(e) && z(e)) {
        if (this.config.opt_out_useragent_filter || !this._is_bot()) {
          var n = i != null && i.skip_client_rate_limiting ? void 0 : this.rateLimiter.clientRateLimitContext();
          if (n == null || !n.isRateLimited) {
            t != null && t.$current_url && !z(t?.$current_url) && (E.error("Invalid `$current_url` property provided to `posthog.capture`. Input must be a string. Ignoring provided value."), t == null || delete t.$current_url), this.sessionPersistence.update_search_keyword(), this.config.save_campaign_params && this.sessionPersistence.update_campaign_params(), this.config.save_referrer && this.sessionPersistence.update_referrer_info(), (this.config.save_campaign_params || this.config.save_referrer) && this.persistence.set_initial_person_info();
            var a = /* @__PURE__ */ new Date(), o = i?.timestamp || a, l = Le(), u = { uuid: l, event: e, properties: this.calculateEventProperties(e, t || {}, o, l) };
            n && (u.properties.$lib_rate_limit_remaining_tokens = n.remainingTokens), i?.$set && (u.$set = i?.$set);
            var c, d, h = this.Os(i?.$set_once);
            if (h && (u.$set_once = h), (u = oa(u, i != null && i._noTruncate ? null : this.config.properties_string_max_length)).timestamp = o, v(i?.timestamp) || (u.properties.$event_time_override_provided = !0, u.properties.$event_time_override_system_time = a), e === Fi.DISMISSED || e === Fi.SENT) {
              var g = t?.[Ar.SURVEY_ID], _ = t?.[Ar.SURVEY_ITERATION];
              localStorage.setItem((d = "" + ns + (c = { id: g, current_iteration: _ }).id, c.current_iteration && c.current_iteration > 0 && (d = "" + ns + c.id + "_" + c.current_iteration), d), "true"), u.$set = m({}, u.$set, { [el({ id: g, current_iteration: _ }, e === Fi.SENT ? "responded" : "dismissed")]: !0 });
            }
            var f = m({}, u.properties.$set, u.$set);
            if (tt(f) || this.setPersonPropertiesForFlags(f), !O(this.config.before_send)) {
              var y = this.As(u);
              if (!y) return;
              u = y;
            }
            this._s.emit("eventCaptured", u);
            var S = { method: "POST", url: (r = i?._url) !== null && r !== void 0 ? r : this.requestRouter.endpointFor("api", this.analyticsDefaultEndpoint), data: u, compression: "best-available", batchKey: i?._batchKey };
            return !this.config.request_batching || i && (i == null || !i._batchKey) || i != null && i.send_instantly ? this.Is(S) : this.Es.enqueue(S), u;
          }
          E.critical("This capture call is ignored due to client rate limiting.");
        }
      } else E.error("No event name provided to posthog.capture");
    } else E.uninitializedWarning("posthog.capture");
  }
  Ge(e) {
    return this.on("eventCaptured", (t) => e(t.event, t));
  }
  calculateEventProperties(e, t, i, r, n) {
    if (i = i || /* @__PURE__ */ new Date(), !this.persistence || !this.sessionPersistence) return t;
    var a = n ? void 0 : this.persistence.remove_event_timer(e), o = m({}, t);
    if (o.token = this.config.token, o.$config_defaults = this.config.defaults, this.config.__preview_experimental_cookieless_mode && (o.$cookieless_mode = !0), e === "$snapshot") {
      var l = m({}, this.persistence.properties(), this.sessionPersistence.properties());
      return o.distinct_id = l.distinct_id, (!z(o.distinct_id) && !ee(o.distinct_id) || Mi(o.distinct_id)) && E.error("Invalid distinct_id for replay event. This indicates a bug in your implementation"), o;
    }
    var u, c = Ko(this.config.mask_personal_data_properties, this.config.custom_personal_data_properties);
    if (this.sessionManager) {
      var { sessionId: d, windowId: h } = this.sessionManager.checkAndGetSessionAndWindowId(n, i.getTime());
      o.$session_id = d, o.$window_id = h;
    }
    this.sessionPropsManager && W(o, this.sessionPropsManager.getSessionProps());
    try {
      var g;
      this.sessionRecording && W(o, this.sessionRecording.sdkDebugProperties), o.$sdk_debug_retry_queue_size = (g = this.Ps) == null ? void 0 : g.length;
    } catch (S) {
      o.$sdk_debug_error_capturing_properties = String(S);
    }
    if (this.requestRouter.region === xt.CUSTOM && (o.$lib_custom_api_host = this.config.api_host), u = e !== "$pageview" || n ? e !== "$pageleave" || n ? this.pageViewManager.doEvent() : this.pageViewManager.doPageLeave(i) : this.pageViewManager.doPageView(i, r), o = W(o, u), e === "$pageview" && b && (o.title = b.title), !v(a)) {
      var _ = i.getTime() - a;
      o.$duration = parseFloat((_ / 1e3).toFixed(3));
    }
    ae && this.config.opt_out_useragent_filter && (o.$browser_type = this._is_bot() ? "bot" : "browser"), (o = W({}, c, this.persistence.properties(), this.sessionPersistence.properties(), o)).$is_identified = this._isIdentified(), B(this.config.property_denylist) ? N(this.config.property_denylist, function(S) {
      delete o[S];
    }) : E.error("Invalid value for property_denylist config: " + this.config.property_denylist + " or property_blacklist config: " + this.config.property_blacklist);
    var f = this.config.sanitize_properties;
    f && (E.error("sanitize_properties is deprecated. Use before_send instead"), o = f(o, e));
    var y = this.Ds();
    return o.$process_person_profile = y, y && !n && this.Ls("_calculate_event_properties"), o;
  }
  Os(e) {
    var t;
    if (!this.persistence || !this.Ds() || this.gs) return e;
    var i = this.persistence.get_initial_props(), r = (t = this.sessionPropsManager) == null ? void 0 : t.getSetOnceProps(), n = W({}, i, r || {}, e || {}), a = this.config.sanitize_properties;
    return a && (E.error("sanitize_properties is deprecated. Use before_send instead"), n = a(n, "$set_once")), this.gs = !0, tt(n) ? void 0 : n;
  }
  register(e, t) {
    var i;
    (i = this.persistence) == null || i.register(e, t);
  }
  register_once(e, t, i) {
    var r;
    (r = this.persistence) == null || r.register_once(e, t, i);
  }
  register_for_session(e) {
    var t;
    (t = this.sessionPersistence) == null || t.register(e);
  }
  unregister(e) {
    var t;
    (t = this.persistence) == null || t.unregister(e);
  }
  unregister_for_session(e) {
    var t;
    (t = this.sessionPersistence) == null || t.unregister(e);
  }
  js(e, t) {
    this.register({ [e]: t });
  }
  getFeatureFlag(e, t) {
    return this.featureFlags.getFeatureFlag(e, t);
  }
  getFeatureFlagPayload(e) {
    var t = this.featureFlags.getFeatureFlagPayload(e);
    try {
      return JSON.parse(t);
    } catch {
      return t;
    }
  }
  isFeatureEnabled(e, t) {
    return this.featureFlags.isFeatureEnabled(e, t);
  }
  reloadFeatureFlags() {
    this.featureFlags.reloadFeatureFlags();
  }
  updateEarlyAccessFeatureEnrollment(e, t) {
    this.featureFlags.updateEarlyAccessFeatureEnrollment(e, t);
  }
  getEarlyAccessFeatures(e, t, i) {
    return t === void 0 && (t = !1), this.featureFlags.getEarlyAccessFeatures(e, t, i);
  }
  on(e, t) {
    return this._s.on(e, t);
  }
  onFeatureFlags(e) {
    return this.featureFlags.onFeatureFlags(e);
  }
  onSurveysLoaded(e) {
    return this.surveys.onSurveysLoaded(e);
  }
  onSessionId(e) {
    var t, i;
    return (t = (i = this.sessionManager) == null ? void 0 : i.onSessionId(e)) !== null && t !== void 0 ? t : () => {
    };
  }
  getSurveys(e, t) {
    t === void 0 && (t = !1), this.surveys.getSurveys(e, t);
  }
  getActiveMatchingSurveys(e, t) {
    t === void 0 && (t = !1), this.surveys.getActiveMatchingSurveys(e, t);
  }
  renderSurvey(e, t) {
    this.surveys.renderSurvey(e, t);
  }
  canRenderSurvey(e) {
    return this.surveys.canRenderSurvey(e);
  }
  canRenderSurveyAsync(e, t) {
    return t === void 0 && (t = !1), this.surveys.canRenderSurveyAsync(e, t);
  }
  identify(e, t, i) {
    if (!this.__loaded || !this.persistence) return E.uninitializedWarning("posthog.identify");
    if (ee(e) && (e = e.toString(), E.warn("The first argument to posthog.identify was a number, but it should be a string. It has been converted to a string.")), e) if (["distinct_id", "distinctid"].includes(e.toLowerCase())) E.critical('The string "' + e + '" was set in posthog.identify which indicates an error. This ID should be unique to the user and not a hardcoded string.');
    else if (e !== Ft) {
      if (this.Ls("posthog.identify")) {
        var r = this.get_distinct_id();
        if (this.register({ $user_id: e }), !this.get_property("$device_id")) {
          var n = r;
          this.register_once({ $had_persisted_distinct_id: !0, $device_id: n }, "");
        }
        e !== r && e !== this.get_property(ft) && (this.unregister(ft), this.register({ distinct_id: e }));
        var a = (this.persistence.get_property(ke) || "anonymous") === "anonymous";
        e !== r && a ? (this.persistence.set_property(ke, "identified"), this.setPersonPropertiesForFlags(m({}, i || {}, t || {}), !1), this.capture("$identify", { distinct_id: e, $anon_distinct_id: r }, { $set: t || {}, $set_once: i || {} }), this.Ss = fr(e, t, i), this.featureFlags.setAnonymousDistinctId(r)) : (t || i) && this.setPersonProperties(t, i), e !== r && (this.reloadFeatureFlags(), this.unregister(Yt));
      }
    } else E.critical('The string "' + Ft + '" was set in posthog.identify which indicates an error. This ID is only used as a sentinel value.');
    else E.error("Unique user id has not been set in posthog.identify");
  }
  setPersonProperties(e, t) {
    if ((e || t) && this.Ls("posthog.setPersonProperties")) {
      var i = fr(this.get_distinct_id(), e, t);
      this.Ss !== i ? (this.setPersonPropertiesForFlags(m({}, t || {}, e || {})), this.capture("$set", { $set: e || {}, $set_once: t || {} }), this.Ss = i) : E.info("A duplicate setPersonProperties call was made with the same properties. It has been ignored.");
    }
  }
  group(e, t, i) {
    if (e && t) {
      if (this.Ls("posthog.group")) {
        var r = this.getGroups();
        r[e] !== t && this.resetGroupPropertiesForFlags(e), this.register({ $groups: m({}, r, { [e]: t }) }), i && (this.capture("$groupidentify", { $group_type: e, $group_key: t, $group_set: i }), this.setGroupPropertiesForFlags({ [e]: i })), r[e] === t || i || this.reloadFeatureFlags();
      }
    } else E.error("posthog.group requires a group type and group key");
  }
  resetGroups() {
    this.register({ $groups: {} }), this.resetGroupPropertiesForFlags(), this.reloadFeatureFlags();
  }
  setPersonPropertiesForFlags(e, t) {
    t === void 0 && (t = !0), this.featureFlags.setPersonPropertiesForFlags(e, t);
  }
  resetPersonPropertiesForFlags() {
    this.featureFlags.resetPersonPropertiesForFlags();
  }
  setGroupPropertiesForFlags(e, t) {
    t === void 0 && (t = !0), this.Ls("posthog.setGroupPropertiesForFlags") && this.featureFlags.setGroupPropertiesForFlags(e, t);
  }
  resetGroupPropertiesForFlags(e) {
    this.featureFlags.resetGroupPropertiesForFlags(e);
  }
  reset(e) {
    var t, i, r, n;
    if (E.info("reset"), !this.__loaded) return E.uninitializedWarning("posthog.reset");
    var a = this.get_property("$device_id");
    if (this.consent.reset(), (t = this.persistence) == null || t.clear(), (i = this.sessionPersistence) == null || i.clear(), this.surveys.reset(), this.featureFlags.reset(), (r = this.persistence) == null || r.set_property(ke, "anonymous"), (n = this.sessionManager) == null || n.resetSessionId(), this.Ss = null, this.config.__preview_experimental_cookieless_mode) this.register_once({ distinct_id: Ft, $device_id: null }, "");
    else {
      var o = this.config.get_device_id(Le());
      this.register_once({ distinct_id: o, $device_id: e ? o : a }, "");
    }
    this.register({ $last_posthog_reset: (/* @__PURE__ */ new Date()).toISOString() }, 1);
  }
  get_distinct_id() {
    return this.get_property("distinct_id");
  }
  getGroups() {
    return this.get_property("$groups") || {};
  }
  get_session_id() {
    var e, t;
    return (e = (t = this.sessionManager) == null ? void 0 : t.checkAndGetSessionAndWindowId(!0).sessionId) !== null && e !== void 0 ? e : "";
  }
  get_session_replay_url(e) {
    if (!this.sessionManager) return "";
    var { sessionId: t, sessionStartTimestamp: i } = this.sessionManager.checkAndGetSessionAndWindowId(!0), r = this.requestRouter.endpointFor("ui", "/project/" + this.config.token + "/replay/" + t);
    if (e != null && e.withTimestamp && i) {
      var n, a = (n = e.timestampLookBack) !== null && n !== void 0 ? n : 10;
      if (!i) return r;
      r += "?t=" + Math.max(Math.floor(((/* @__PURE__ */ new Date()).getTime() - i) / 1e3) - a, 0);
    }
    return r;
  }
  alias(e, t) {
    return e === this.get_property(Nr) ? (E.critical("Attempting to create alias for existing People user - aborting."), -2) : this.Ls("posthog.alias") ? (v(t) && (t = this.get_distinct_id()), e !== t ? (this.js(ft, e), this.capture("$create_alias", { alias: e, distinct_id: t })) : (E.warn("alias matches current distinct_id - skipping api call."), this.identify(e), -1)) : void 0;
  }
  set_config(e) {
    var t = m({}, this.config);
    if (G(e)) {
      var i, r, n, a, o;
      W(this.config, $r(e));
      var l = this.xs();
      (i = this.persistence) == null || i.update_config(this.config, t, l), this.sessionPersistence = this.config.persistence === "sessionStorage" || this.config.persistence === "memory" ? this.persistence : new Ti(m({}, this.config, { persistence: "sessionStorage" }), l), V.O() && V.D("ph_debug") === "true" && (this.config.debug = !0), this.config.debug && (Ie.DEBUG = !0, E.info("set_config", { config: e, oldConfig: t, newConfig: m({}, this.config) })), (r = this.sessionRecording) == null || r.startIfEnabledOrStop(), (n = this.autocapture) == null || n.startIfEnabled(), (a = this.heatmaps) == null || a.startIfEnabled(), this.surveys.loadIfEnabled(), this.Ns(), (o = this.externalIntegrations) == null || o.startIfEnabledOrStop();
    }
  }
  startSessionRecording(e) {
    var t = e === !0, i = { sampling: t || !(e == null || !e.sampling), linked_flag: t || !(e == null || !e.linked_flag), url_trigger: t || !(e == null || !e.url_trigger), event_trigger: t || !(e == null || !e.event_trigger) };
    if (Object.values(i).some(Boolean)) {
      var r, n, a, o, l;
      (r = this.sessionManager) == null || r.checkAndGetSessionAndWindowId(), i.sampling && ((n = this.sessionRecording) == null || n.overrideSampling()), i.linked_flag && ((a = this.sessionRecording) == null || a.overrideLinkedFlag()), i.url_trigger && ((o = this.sessionRecording) == null || o.overrideTrigger("url")), i.event_trigger && ((l = this.sessionRecording) == null || l.overrideTrigger("event"));
    }
    this.set_config({ disable_session_recording: !1 });
  }
  stopSessionRecording() {
    this.set_config({ disable_session_recording: !0 });
  }
  sessionRecordingStarted() {
    var e;
    return !((e = this.sessionRecording) == null || !e.started);
  }
  captureException(e, t) {
    var i = new Error("PostHog syntheticException");
    return this.exceptions.sendExceptionEvent(m({}, Va(((r) => r instanceof Error)(e) ? { error: e, event: e.message } : { event: e }, { syntheticException: i }), t));
  }
  loadToolbar(e) {
    return this.toolbar.loadToolbar(e);
  }
  get_property(e) {
    var t;
    return (t = this.persistence) == null ? void 0 : t.props[e];
  }
  getSessionProperty(e) {
    var t;
    return (t = this.sessionPersistence) == null ? void 0 : t.props[e];
  }
  toString() {
    var e, t = (e = this.config.name) !== null && e !== void 0 ? e : et;
    return t !== et && (t = et + "." + t), t;
  }
  _isIdentified() {
    var e, t;
    return ((e = this.persistence) == null ? void 0 : e.get_property(ke)) === "identified" || ((t = this.sessionPersistence) == null ? void 0 : t.get_property(ke)) === "identified";
  }
  Ds() {
    var e, t;
    return !(this.config.person_profiles === "never" || this.config.person_profiles === "identified_only" && !this._isIdentified() && tt(this.getGroups()) && ((e = this.persistence) == null || (e = e.props) == null || !e[ft]) && ((t = this.persistence) == null || (t = t.props) == null || !t[Jt]));
  }
  Fs() {
    return this.config.capture_pageleave === !0 || this.config.capture_pageleave === "if_capture_pageview" && (this.config.capture_pageview === !0 || this.config.capture_pageview === "history_change");
  }
  createPersonProfile() {
    this.Ds() || this.Ls("posthog.createPersonProfile") && this.setPersonProperties({}, {});
  }
  Ls(e) {
    return this.config.person_profiles === "never" ? (E.error(e + ' was called, but process_person is set to "never". This call will be ignored.'), !1) : (this.js(Jt, !0), !0);
  }
  xs() {
    var e = this.consent.isOptedOut(), t = this.config.opt_out_persistence_by_default;
    return this.config.disable_persistence || e && !!t;
  }
  Ns() {
    var e, t, i, r, n = this.xs();
    return ((e = this.persistence) == null ? void 0 : e.Fe) !== n && ((i = this.persistence) == null || i.set_disabled(n)), ((t = this.sessionPersistence) == null ? void 0 : t.Fe) !== n && ((r = this.sessionPersistence) == null || r.set_disabled(n)), n;
  }
  opt_in_capturing(e) {
    var t;
    this.consent.optInOut(!0), this.Ns(), (v(e?.captureEventName) || e != null && e.captureEventName) && this.capture((t = e?.captureEventName) !== null && t !== void 0 ? t : "$opt_in", e?.captureProperties, { send_instantly: !0 }), this.config.capture_pageview && this.Cs();
  }
  opt_out_capturing() {
    this.consent.optInOut(!1), this.Ns();
  }
  has_opted_in_capturing() {
    return this.consent.isOptedIn();
  }
  has_opted_out_capturing() {
    return this.consent.isOptedOut();
  }
  clear_opt_in_out_capturing() {
    this.consent.reset(), this.Ns();
  }
  _is_bot() {
    return de ? qn(de, this.config.custom_blocked_useragents) : void 0;
  }
  Cs() {
    b && (b.visibilityState === "visible" ? this.bs || (this.bs = !0, this.capture("$pageview", { title: b.title }, { send_instantly: !0 }), this.ys && (b.removeEventListener("visibilitychange", this.ys), this.ys = null)) : this.ys || (this.ys = this.Cs.bind(this), U(b, "visibilitychange", this.ys)));
  }
  debug(e) {
    e === !1 ? (p?.console.log("You've disabled debug mode."), localStorage && localStorage.removeItem("ph_debug"), this.set_config({ debug: !1 })) : (p?.console.log("You're now in debug mode. All calls to PostHog will be logged in your console.\nYou can disable this with `posthog.debug(false)`."), localStorage && localStorage.setItem("ph_debug", "true"), this.set_config({ debug: !0 }));
  }
  I() {
    var e, t, i, r, n, a, o, l = this.$s || {};
    return "advanced_disable_flags" in l ? !!l.advanced_disable_flags : this.config.advanced_disable_flags !== !1 ? !!this.config.advanced_disable_flags : this.config.advanced_disable_decide === !0 ? (E.warn("Config field 'advanced_disable_decide' is deprecated. Please use 'advanced_disable_flags' instead. The old field will be removed in a future major version."), !0) : (i = "advanced_disable_decide", r = !1, n = E, a = (t = "advanced_disable_flags") in (e = l) && !v(e[t]), o = i in e && !v(e[i]), a ? e[t] : o ? (n && n.warn("Config field '" + i + "' is deprecated. Please use '" + t + "' instead. The old field will be removed in a future major version."), e[i]) : r);
  }
  As(e) {
    if (O(this.config.before_send)) return e;
    var t = B(this.config.before_send) ? this.config.before_send : [this.config.before_send], i = e;
    for (var r of t) {
      if (i = r(i), O(i)) {
        var n = "Event '" + e.event + "' was rejected in beforeSend function";
        return ra(e.event) ? E.warn(n + ". This can cause unexpected behavior.") : E.info(n), null;
      }
      i.properties && !tt(i.properties) || E.warn("Event '" + e.event + "' has no properties after beforeSend function, this is likely an error.");
    }
    return i;
  }
  getPageViewId() {
    var e;
    return (e = this.pageViewManager.ce) == null ? void 0 : e.pageViewId;
  }
  captureTraceFeedback(e, t) {
    this.capture("$ai_feedback", { $ai_trace_id: String(e), $ai_feedback_text: t });
  }
  captureTraceMetric(e, t, i) {
    this.capture("$ai_metric", { $ai_trace_id: String(e), $ai_metric_name: t, $ai_metric_value: String(i) });
  }
}
(function(s, e) {
  for (var t = 0; t < e.length; t++) s.prototype[e[t]] = aa(s.prototype[e[t]]);
})(gi, ["identify"]);
var Tr, xs = (Tr = St[et] = new gi(), function() {
  function s() {
    s.done || (s.done = !0, Bn = !1, N(St, function(e) {
      e._dom_loaded();
    }));
  }
  b != null && b.addEventListener ? b.readyState === "complete" ? s() : U(b, "DOMContentLoaded", s, { capture: !1 }) : p && E.error("Browser doesn't support `document.addEventListener` so PostHog couldn't be initialized");
}(), Tr);
const wl = "POSTHOG_INIT", xl = "POSTHOG_IDENTIFY", Al = "POSTHOG_CAPTURE";
let ai = !1;
function El(s) {
  return ai ? { ok: !0 } : (xs.init(s.apiKey, {
    api_host: s.apiHost,
    person_profiles: "identified_only",
    capture_pageview: !1,
    capture_pageleave: !1,
    disable_session_recording: !0,
    debug: s.debug
  }), ai = !0, { ok: !0 });
}
function Sl(s) {
  return ai ? (xs.identify(s.distinctId), { ok: !0 }) : { ok: !1, error: "posthog not initialized" };
}
function kl(s) {
  return ai ? (xs.capture(s.event, s.properties || {}), { ok: !0 }) : { ok: !1, error: "posthog not initialized" };
}
async function Cl(s) {
  try {
    await chrome.storage.session.set({ codePenData: s });
    const e = chrome.runtime.getURL("codepen-submit.html");
    await chrome.tabs.create({ url: e });
  } catch {
  }
}
chrome.storage.session.setAccessLevel({ accessLevel: "TRUSTED_AND_UNTRUSTED_CONTEXTS" });
const zt = /* @__PURE__ */ new Map();
async function Il(s) {
  try {
    return await chrome.tabs.sendMessage(s, { action: "ping" }), !0;
  } catch {
    return !1;
  }
}
function $l(s, e = 5e3) {
  return new Promise((t) => {
    const i = setTimeout(() => {
      zt.delete(s), t(!1);
    }, e);
    zt.set(s, () => {
      clearTimeout(i), zt.delete(s), t(!0);
    });
  });
}
chrome.runtime.onInstalled.addListener(async () => {});
chrome.action.onClicked.addListener(async (s) => {
  const e = s.id, t = s.url || "", i = t.startsWith("about:") || t.startsWith("chrome:");
  if (!e) return;
  if (i) {
    try {
      await chrome.action.setTitle({
        tabId: e,
        title: "Not available on chrome:// or about: pages. Open any website."
      }), chrome.notifications && chrome.notifications.create({
        type: "basic",
        iconUrl: "icon-128.png",
        title: "Page not supported",
        message: "This page type is restricted. Open any http(s) page to use the extension.",
        priority: 1
      });
    } catch {
    }
    return;
  }
  if (!await Il(e))
    try {
      if (await chrome.scripting.executeScript({
        target: { tabId: e, allFrames: !0 },
        files: ["iframe-bridge.js"]
      }), await chrome.scripting.executeScript({
        target: { tabId: e },
        files: ["worker-proxy.js", "content-runtime/all.iife.js"]
      }), !await $l(e))
        return;
    } catch (n) {
      console.error("Failed to inject scripts:", n);
      return;
    }
  try {
    await chrome.tabs.sendMessage(e, {
      action: "toggleDialog"
    });
  } catch (n) {
    console.error("Failed to send toggle message:", n);
  }
});
const CSSBEE_AUTH_KEY = "cssbee_auth";
const CSSBEE_DEFAULT_CONFIG = {
  apiBaseUrl: "https://cssbee-api.booterlabs.workers.dev",
  appBaseUrl: "https://cssbee-web.booterlabs.workers.dev",
  supabaseUrl: "",
  supabaseAnonKey: ""
};

async function cssbeeReadAuth() {
  const res = await chrome.storage.local.get(CSSBEE_AUTH_KEY);
  const raw = res?.[CSSBEE_AUTH_KEY] || {};
  return {
    session: raw.session || null,
    account: raw.account || null,
    config: { ...CSSBEE_DEFAULT_CONFIG, ...(raw.config || {}) }
  };
}

async function cssbeeWriteAuth(next) {
  await chrome.storage.local.set({ [CSSBEE_AUTH_KEY]: next });
  return next;
}

async function cssbeeEnsureToken(state) {
  const sess = state.session;
  if (!sess?.access_token) return null;
  const nowSec = Math.floor(Date.now() / 1000);
  const needsRefresh = typeof sess.expires_at === "number" && sess.expires_at - 60 <= nowSec;
  if (!needsRefresh) return sess.access_token;

  if (!sess.refresh_token || !state.config?.supabaseUrl || !state.config?.supabaseAnonKey) {
    return sess.access_token;
  }

  try {
    const r = await fetch(`${state.config.supabaseUrl.replace(/\/$/, "")}/auth/v1/token?grant_type=refresh_token`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: state.config.supabaseAnonKey
      },
      body: JSON.stringify({ refresh_token: sess.refresh_token })
    });
    if (!r.ok) {
      if (r.status === 400 || r.status === 401) {
        await cssbeeWriteAuth({ session: null, account: null, config: state.config });
        return null;
      }
      return sess.access_token;
    }
    const refreshed = await r.json();
    if (refreshed?.access_token) {
      state.session = {
        access_token: refreshed.access_token,
        refresh_token: refreshed.refresh_token || sess.refresh_token,
        expires_at: refreshed.expires_at || nowSec + (refreshed.expires_in || 3600),
        user: refreshed.user || sess.user || null
      };
      await cssbeeWriteAuth(state);
      return state.session.access_token;
    }
  } catch {
  }
  return sess.access_token;
}

async function cssbeeFetchMe(state) {
  const token = await cssbeeEnsureToken(state);
  if (!token || !state.config?.apiBaseUrl) {
    return {
      ok: true,
      signedIn: Boolean(token),
      apiConfigured: Boolean(state.config?.apiBaseUrl),
      session: state.session,
      account: state.account,
      config: state.config
    };
  }
  try {
    const res = await fetch(`${state.config.apiBaseUrl.replace(/\/$/, "")}/api/me`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    if (res.status === 401) {
      await cssbeeWriteAuth({ session: null, account: null, config: state.config });
      return { ok: true, signedIn: false, apiConfigured: true, session: null, account: null, config: state.config };
    }
    const json = await res.json();
    if (res.ok && json?.ok && json.user) {
      state.account = json.user;
      await cssbeeWriteAuth(state);
    }
    return {
      ok: true,
      signedIn: true,
      apiConfigured: true,
      session: state.session,
      account: state.account,
      config: state.config
    };
  } catch (err) {
    return {
      ok: true,
      signedIn: Boolean(token),
      apiConfigured: Boolean(state.config?.apiBaseUrl),
      session: state.session,
      account: state.account,
      config: state.config,
      warning: err instanceof Error ? err.message : "network_error"
    };
  }
}

async function cssbeeConsumeCredits(mode) {
  const state = await cssbeeReadAuth();
  const token = await cssbeeEnsureToken(state);
  if (!token) {
    return { ok: false, error: "auth_required" };
  }
  if (!state.config?.apiBaseUrl) {
    return { ok: false, error: "api_not_configured" };
  }
  try {
    const res = await fetch(`${state.config.apiBaseUrl.replace(/\/$/, "")}/api/credits/consume`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ mode: mode === "page" ? "page" : "element" })
    });
    const json = await res.json().catch(() => ({}));
    if (res.status === 401) {
      await cssbeeWriteAuth({ session: null, account: null, config: state.config });
      return { ok: false, error: "auth_required" };
    }
    if (!res.ok || !json?.ok) {
      if (typeof json?.remainingCredits === "number" && state.account) {
        state.account = { ...state.account, creditsBalance: json.remainingCredits };
        await cssbeeWriteAuth(state);
      }
      return {
        ok: false,
        error: json?.error || "insufficient_credits",
        remainingCredits: json?.remainingCredits ?? 0,
        cost: json?.cost ?? (mode === "page" ? 2 : 1)
      };
    }
    state.account = {
      ...(state.account || {}),
      plan: json.plan || state.account?.plan || "free",
      creditsBalance: json.remainingCredits,
      periodEnd: json.periodEnd || state.account?.periodEnd
    };
    await cssbeeWriteAuth(state);
    return {
      ok: true,
      remainingCredits: json.remainingCredits,
      plan: json.plan,
      periodEnd: json.periodEnd,
      receipt: json.receipt,
      cost: json.cost
    };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "network_error"
    };
  }
}

async function cssbeeRefundCredits(receipt) {
  if (!receipt) return { ok: false };
  const state = await cssbeeReadAuth();
  const token = await cssbeeEnsureToken(state);
  if (!token || !state.config?.apiBaseUrl) return { ok: false };
  try {
    const res = await fetch(`${state.config.apiBaseUrl.replace(/\/$/, "")}/api/credits/refund`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ receipt })
    });
    const json = await res.json().catch(() => ({}));
    if (res.ok && json?.ok && typeof json.remainingCredits === "number" && state.account) {
      state.account = { ...state.account, creditsBalance: json.remainingCredits };
      await cssbeeWriteAuth(state);
    }
    return json;
  } catch {
    return { ok: false };
  }
}

async function cssbeeOpenWebPage(hash) {
  const state = await cssbeeReadAuth();
  const base = (state.config?.appBaseUrl || CSSBEE_DEFAULT_CONFIG.appBaseUrl).replace(/\/$/, "");
  const extParam = encodeURIComponent(chrome.runtime.id);
  const url = `${base}/?ext_id=${extParam}#${hash || "account"}`;
  await chrome.tabs.create({ url });
  return { ok: !0, url };
}

chrome.runtime.onMessageExternal.addListener((msg, _sender, sendResponse) => {
  if (msg?.type === "CSSBEE_SET_SESSION") {
    (async () => {
      const prev = await cssbeeReadAuth();
      const next = await cssbeeWriteAuth({
        session: msg.session || null,
        account: prev.account || null,
        config: { ...prev.config, ...(msg.config || {}) }
      });
      await cssbeeFetchMe(next);
      sendResponse({ ok: !0 });
    })().catch((err) => sendResponse({ ok: !1, error: err?.message || "sync_failed" }));
    return !0;
  }
  if (msg?.type === "CSSBEE_SIGN_OUT") {
    (async () => {
      const prev = await cssbeeReadAuth();
      await cssbeeWriteAuth({ session: null, account: null, config: prev.config });
      sendResponse({ ok: !0 });
    })().catch(() => sendResponse({ ok: !1 }));
    return !0;
  }
  return !1;
});

chrome.runtime.onMessage.addListener((s, e, t) => {
  switch (s?.type || s) {
    case "CONTENT_SCRIPT_READY": {
      const i = e.tab?.id;
      if (i) {
        const r = zt.get(i);
        r && r();
      }
      return t(!0), !1;
    }
    case wl:
      return t(El(s.payload)), !1;
    case xl:
      return t(Sl(s.payload)), !1;
    case Al:
      return t(kl(s.payload)), !1;
    case "FETCH": {
      const i = Yn(s.url, e, s.binary);
      return i instanceof Promise ? (i.then((r) => t(r)).catch((r) => t({ error: r.message })), !0) : (t(i), !1);
    }
    case Xn:
      return t(Qn()), !1;
    case "CODEPEN_SUBMIT":
      return Cl(s.data).then(() => t({ success: !0 })).catch(() => t({ success: !1 })), !0;
    case "CSSBEE_GET_STATUS":
      return cssbeeReadAuth().then((st) => cssbeeFetchMe(st)).then((r) => t(r)).catch((err) => t({ ok: !1, error: err?.message || "status_error" })), !0;
    case "CSSBEE_CONSUME_CREDITS":
      return cssbeeConsumeCredits(s.mode).then((r) => t(r)).catch((err) => t({ ok: !1, error: err?.message || "consume_error" })), !0;
    case "CSSBEE_REFUND_CREDITS":
      return cssbeeRefundCredits(s.receipt).then((r) => t(r)).catch(() => t({ ok: !1 })), !0;
    case "CSSBEE_OPEN_LOGIN":
      return cssbeeOpenWebPage("account").then((r) => t(r)).catch(() => t({ ok: !1 })), !0;
    case "CSSBEE_OPEN_PRICING":
      return cssbeeOpenWebPage("pricing").then((r) => t(r)).catch(() => t({ ok: !1 })), !0;
    case "CSSBEE_SIGN_OUT":
      return cssbeeReadAuth().then((prev) => cssbeeWriteAuth({ session: null, account: null, config: prev.config })).then(() => t({ ok: !0 })).catch(() => t({ ok: !1 })), !0;
    default:
      return !1;
  }
});
