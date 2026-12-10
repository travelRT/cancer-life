(function polyfill() {
  const relList = document.createElement("link").relList;
  if (relList && relList.supports && relList.supports("modulepreload")) {
    return;
  }
  for (const link of document.querySelectorAll('link[rel="modulepreload"]')) {
    processPreload(link);
  }
  new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      if (mutation.type !== "childList") {
        continue;
      }
      for (const node of mutation.addedNodes) {
        if (node.tagName === "LINK" && node.rel === "modulepreload")
          processPreload(node);
      }
    }
  }).observe(document, { childList: true, subtree: true });
  function getFetchOpts(link) {
    const fetchOpts = {};
    if (link.integrity) fetchOpts.integrity = link.integrity;
    if (link.referrerPolicy) fetchOpts.referrerPolicy = link.referrerPolicy;
    if (link.crossOrigin === "use-credentials")
      fetchOpts.credentials = "include";
    else if (link.crossOrigin === "anonymous") fetchOpts.credentials = "omit";
    else fetchOpts.credentials = "same-origin";
    return fetchOpts;
  }
  function processPreload(link) {
    if (link.ep)
      return;
    link.ep = true;
    const fetchOpts = getFetchOpts(link);
    fetch(link.href, fetchOpts);
  }
})();
function getDefaultExportFromCjs(x2) {
  return x2 && x2.__esModule && Object.prototype.hasOwnProperty.call(x2, "default") ? x2["default"] : x2;
}
var jsxRuntime = { exports: {} };
var reactJsxRuntime_production_min = {};
var react = { exports: {} };
var react_production_min = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var l$1 = Symbol.for("react.element"), n$1 = Symbol.for("react.portal"), p$2 = Symbol.for("react.fragment"), q$1 = Symbol.for("react.strict_mode"), r = Symbol.for("react.profiler"), t = Symbol.for("react.provider"), u$1 = Symbol.for("react.context"), v$1 = Symbol.for("react.forward_ref"), w = Symbol.for("react.suspense"), x = Symbol.for("react.memo"), y = Symbol.for("react.lazy"), z$1 = Symbol.iterator;
function A$1(a) {
  if (null === a || "object" !== typeof a) return null;
  a = z$1 && a[z$1] || a["@@iterator"];
  return "function" === typeof a ? a : null;
}
var B$1 = { isMounted: function() {
  return false;
}, enqueueForceUpdate: function() {
}, enqueueReplaceState: function() {
}, enqueueSetState: function() {
} }, C$2 = Object.assign, D$1 = {};
function E$1(a, b, e) {
  this.props = a;
  this.context = b;
  this.refs = D$1;
  this.updater = e || B$1;
}
E$1.prototype.isReactComponent = {};
E$1.prototype.setState = function(a, b) {
  if ("object" !== typeof a && "function" !== typeof a && null != a) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
  this.updater.enqueueSetState(this, a, b, "setState");
};
E$1.prototype.forceUpdate = function(a) {
  this.updater.enqueueForceUpdate(this, a, "forceUpdate");
};
function F() {
}
F.prototype = E$1.prototype;
function G$1(a, b, e) {
  this.props = a;
  this.context = b;
  this.refs = D$1;
  this.updater = e || B$1;
}
var H$6 = G$1.prototype = new F();
H$6.constructor = G$1;
C$2(H$6, E$1.prototype);
H$6.isPureReactComponent = true;
var I$1 = Array.isArray, J = Object.prototype.hasOwnProperty, K$6 = { current: null }, L$1 = { key: true, ref: true, __self: true, __source: true };
function M$1(a, b, e) {
  var d, c = {}, k2 = null, h = null;
  if (null != b) for (d in void 0 !== b.ref && (h = b.ref), void 0 !== b.key && (k2 = "" + b.key), b) J.call(b, d) && !L$1.hasOwnProperty(d) && (c[d] = b[d]);
  var g = arguments.length - 2;
  if (1 === g) c.children = e;
  else if (1 < g) {
    for (var f2 = Array(g), m2 = 0; m2 < g; m2++) f2[m2] = arguments[m2 + 2];
    c.children = f2;
  }
  if (a && a.defaultProps) for (d in g = a.defaultProps, g) void 0 === c[d] && (c[d] = g[d]);
  return { $$typeof: l$1, type: a, key: k2, ref: h, props: c, _owner: K$6.current };
}
function N$1(a, b) {
  return { $$typeof: l$1, type: a.type, key: b, ref: a.ref, props: a.props, _owner: a._owner };
}
function O$1(a) {
  return "object" === typeof a && null !== a && a.$$typeof === l$1;
}
function escape(a) {
  var b = { "=": "=0", ":": "=2" };
  return "$" + a.replace(/[=:]/g, function(a2) {
    return b[a2];
  });
}
var P$2 = /\/+/g;
function Q$1(a, b) {
  return "object" === typeof a && null !== a && null != a.key ? escape("" + a.key) : b.toString(36);
}
function R$1(a, b, e, d, c) {
  var k2 = typeof a;
  if ("undefined" === k2 || "boolean" === k2) a = null;
  var h = false;
  if (null === a) h = true;
  else switch (k2) {
    case "string":
    case "number":
      h = true;
      break;
    case "object":
      switch (a.$$typeof) {
        case l$1:
        case n$1:
          h = true;
      }
  }
  if (h) return h = a, c = c(h), a = "" === d ? "." + Q$1(h, 0) : d, I$1(c) ? (e = "", null != a && (e = a.replace(P$2, "$&/") + "/"), R$1(c, b, e, "", function(a2) {
    return a2;
  })) : null != c && (O$1(c) && (c = N$1(c, e + (!c.key || h && h.key === c.key ? "" : ("" + c.key).replace(P$2, "$&/") + "/") + a)), b.push(c)), 1;
  h = 0;
  d = "" === d ? "." : d + ":";
  if (I$1(a)) for (var g = 0; g < a.length; g++) {
    k2 = a[g];
    var f2 = d + Q$1(k2, g);
    h += R$1(k2, b, e, f2, c);
  }
  else if (f2 = A$1(a), "function" === typeof f2) for (a = f2.call(a), g = 0; !(k2 = a.next()).done; ) k2 = k2.value, f2 = d + Q$1(k2, g++), h += R$1(k2, b, e, f2, c);
  else if ("object" === k2) throw b = String(a), Error("Objects are not valid as a React child (found: " + ("[object Object]" === b ? "object with keys {" + Object.keys(a).join(", ") + "}" : b) + "). If you meant to render a collection of children, use an array instead.");
  return h;
}
function S$1(a, b, e) {
  if (null == a) return a;
  var d = [], c = 0;
  R$1(a, d, "", "", function(a2) {
    return b.call(e, a2, c++);
  });
  return d;
}
function T$1(a) {
  if (-1 === a._status) {
    var b = a._result;
    b = b();
    b.then(function(b2) {
      if (0 === a._status || -1 === a._status) a._status = 1, a._result = b2;
    }, function(b2) {
      if (0 === a._status || -1 === a._status) a._status = 2, a._result = b2;
    });
    -1 === a._status && (a._status = 0, a._result = b);
  }
  if (1 === a._status) return a._result.default;
  throw a._result;
}
var U$1 = { current: null }, V$1 = { transition: null }, W$1 = { ReactCurrentDispatcher: U$1, ReactCurrentBatchConfig: V$1, ReactCurrentOwner: K$6 };
function X$1() {
  throw Error("act(...) is not supported in production builds of React.");
}
react_production_min.Children = { map: S$1, forEach: function(a, b, e) {
  S$1(a, function() {
    b.apply(this, arguments);
  }, e);
}, count: function(a) {
  var b = 0;
  S$1(a, function() {
    b++;
  });
  return b;
}, toArray: function(a) {
  return S$1(a, function(a2) {
    return a2;
  }) || [];
}, only: function(a) {
  if (!O$1(a)) throw Error("React.Children.only expected to receive a single React element child.");
  return a;
} };
react_production_min.Component = E$1;
react_production_min.Fragment = p$2;
react_production_min.Profiler = r;
react_production_min.PureComponent = G$1;
react_production_min.StrictMode = q$1;
react_production_min.Suspense = w;
react_production_min.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = W$1;
react_production_min.act = X$1;
react_production_min.cloneElement = function(a, b, e) {
  if (null === a || void 0 === a) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + a + ".");
  var d = C$2({}, a.props), c = a.key, k2 = a.ref, h = a._owner;
  if (null != b) {
    void 0 !== b.ref && (k2 = b.ref, h = K$6.current);
    void 0 !== b.key && (c = "" + b.key);
    if (a.type && a.type.defaultProps) var g = a.type.defaultProps;
    for (f2 in b) J.call(b, f2) && !L$1.hasOwnProperty(f2) && (d[f2] = void 0 === b[f2] && void 0 !== g ? g[f2] : b[f2]);
  }
  var f2 = arguments.length - 2;
  if (1 === f2) d.children = e;
  else if (1 < f2) {
    g = Array(f2);
    for (var m2 = 0; m2 < f2; m2++) g[m2] = arguments[m2 + 2];
    d.children = g;
  }
  return { $$typeof: l$1, type: a.type, key: c, ref: k2, props: d, _owner: h };
};
react_production_min.createContext = function(a) {
  a = { $$typeof: u$1, _currentValue: a, _currentValue2: a, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null };
  a.Provider = { $$typeof: t, _context: a };
  return a.Consumer = a;
};
react_production_min.createElement = M$1;
react_production_min.createFactory = function(a) {
  var b = M$1.bind(null, a);
  b.type = a;
  return b;
};
react_production_min.createRef = function() {
  return { current: null };
};
react_production_min.forwardRef = function(a) {
  return { $$typeof: v$1, render: a };
};
react_production_min.isValidElement = O$1;
react_production_min.lazy = function(a) {
  return { $$typeof: y, _payload: { _status: -1, _result: a }, _init: T$1 };
};
react_production_min.memo = function(a, b) {
  return { $$typeof: x, type: a, compare: void 0 === b ? null : b };
};
react_production_min.startTransition = function(a) {
  var b = V$1.transition;
  V$1.transition = {};
  try {
    a();
  } finally {
    V$1.transition = b;
  }
};
react_production_min.unstable_act = X$1;
react_production_min.useCallback = function(a, b) {
  return U$1.current.useCallback(a, b);
};
react_production_min.useContext = function(a) {
  return U$1.current.useContext(a);
};
react_production_min.useDebugValue = function() {
};
react_production_min.useDeferredValue = function(a) {
  return U$1.current.useDeferredValue(a);
};
react_production_min.useEffect = function(a, b) {
  return U$1.current.useEffect(a, b);
};
react_production_min.useId = function() {
  return U$1.current.useId();
};
react_production_min.useImperativeHandle = function(a, b, e) {
  return U$1.current.useImperativeHandle(a, b, e);
};
react_production_min.useInsertionEffect = function(a, b) {
  return U$1.current.useInsertionEffect(a, b);
};
react_production_min.useLayoutEffect = function(a, b) {
  return U$1.current.useLayoutEffect(a, b);
};
react_production_min.useMemo = function(a, b) {
  return U$1.current.useMemo(a, b);
};
react_production_min.useReducer = function(a, b, e) {
  return U$1.current.useReducer(a, b, e);
};
react_production_min.useRef = function(a) {
  return U$1.current.useRef(a);
};
react_production_min.useState = function(a) {
  return U$1.current.useState(a);
};
react_production_min.useSyncExternalStore = function(a, b, e) {
  return U$1.current.useSyncExternalStore(a, b, e);
};
react_production_min.useTransition = function() {
  return U$1.current.useTransition();
};
react_production_min.version = "18.3.1";
{
  react.exports = react_production_min;
}
var reactExports = react.exports;
const React$2 = /* @__PURE__ */ getDefaultExportFromCjs(reactExports);
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var f = reactExports, k = Symbol.for("react.element"), l = Symbol.for("react.fragment"), m$1 = Object.prototype.hasOwnProperty, n = f.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, p$1 = { key: true, ref: true, __self: true, __source: true };
function q(c, a, g) {
  var b, d = {}, e = null, h = null;
  void 0 !== g && (e = "" + g);
  void 0 !== a.key && (e = "" + a.key);
  void 0 !== a.ref && (h = a.ref);
  for (b in a) m$1.call(a, b) && !p$1.hasOwnProperty(b) && (d[b] = a[b]);
  if (c && c.defaultProps) for (b in a = c.defaultProps, a) void 0 === d[b] && (d[b] = a[b]);
  return { $$typeof: k, type: c, key: e, ref: h, props: d, _owner: n.current };
}
reactJsxRuntime_production_min.Fragment = l;
reactJsxRuntime_production_min.jsx = q;
reactJsxRuntime_production_min.jsxs = q;
{
  jsxRuntime.exports = reactJsxRuntime_production_min;
}
var jsxRuntimeExports = jsxRuntime.exports;
var client = {};
var reactDom = { exports: {} };
var reactDom_production_min = {};
var scheduler = { exports: {} };
var scheduler_production_min = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
(function(exports) {
  function f2(a, b) {
    var c = a.length;
    a.push(b);
    a: for (; 0 < c; ) {
      var d = c - 1 >>> 1, e = a[d];
      if (0 < g(e, b)) a[d] = b, a[c] = e, c = d;
      else break a;
    }
  }
  function h(a) {
    return 0 === a.length ? null : a[0];
  }
  function k2(a) {
    if (0 === a.length) return null;
    var b = a[0], c = a.pop();
    if (c !== b) {
      a[0] = c;
      a: for (var d = 0, e = a.length, w2 = e >>> 1; d < w2; ) {
        var m2 = 2 * (d + 1) - 1, C2 = a[m2], n2 = m2 + 1, x2 = a[n2];
        if (0 > g(C2, c)) n2 < e && 0 > g(x2, C2) ? (a[d] = x2, a[n2] = c, d = n2) : (a[d] = C2, a[m2] = c, d = m2);
        else if (n2 < e && 0 > g(x2, c)) a[d] = x2, a[n2] = c, d = n2;
        else break a;
      }
    }
    return b;
  }
  function g(a, b) {
    var c = a.sortIndex - b.sortIndex;
    return 0 !== c ? c : a.id - b.id;
  }
  if ("object" === typeof performance && "function" === typeof performance.now) {
    var l2 = performance;
    exports.unstable_now = function() {
      return l2.now();
    };
  } else {
    var p2 = Date, q2 = p2.now();
    exports.unstable_now = function() {
      return p2.now() - q2;
    };
  }
  var r2 = [], t2 = [], u2 = 1, v2 = null, y2 = 3, z2 = false, A2 = false, B2 = false, D2 = "function" === typeof setTimeout ? setTimeout : null, E2 = "function" === typeof clearTimeout ? clearTimeout : null, F2 = "undefined" !== typeof setImmediate ? setImmediate : null;
  "undefined" !== typeof navigator && void 0 !== navigator.scheduling && void 0 !== navigator.scheduling.isInputPending && navigator.scheduling.isInputPending.bind(navigator.scheduling);
  function G2(a) {
    for (var b = h(t2); null !== b; ) {
      if (null === b.callback) k2(t2);
      else if (b.startTime <= a) k2(t2), b.sortIndex = b.expirationTime, f2(r2, b);
      else break;
      b = h(t2);
    }
  }
  function H2(a) {
    B2 = false;
    G2(a);
    if (!A2) if (null !== h(r2)) A2 = true, I2(J2);
    else {
      var b = h(t2);
      null !== b && K2(H2, b.startTime - a);
    }
  }
  function J2(a, b) {
    A2 = false;
    B2 && (B2 = false, E2(L2), L2 = -1);
    z2 = true;
    var c = y2;
    try {
      G2(b);
      for (v2 = h(r2); null !== v2 && (!(v2.expirationTime > b) || a && !M2()); ) {
        var d = v2.callback;
        if ("function" === typeof d) {
          v2.callback = null;
          y2 = v2.priorityLevel;
          var e = d(v2.expirationTime <= b);
          b = exports.unstable_now();
          "function" === typeof e ? v2.callback = e : v2 === h(r2) && k2(r2);
          G2(b);
        } else k2(r2);
        v2 = h(r2);
      }
      if (null !== v2) var w2 = true;
      else {
        var m2 = h(t2);
        null !== m2 && K2(H2, m2.startTime - b);
        w2 = false;
      }
      return w2;
    } finally {
      v2 = null, y2 = c, z2 = false;
    }
  }
  var N2 = false, O2 = null, L2 = -1, P2 = 5, Q2 = -1;
  function M2() {
    return exports.unstable_now() - Q2 < P2 ? false : true;
  }
  function R2() {
    if (null !== O2) {
      var a = exports.unstable_now();
      Q2 = a;
      var b = true;
      try {
        b = O2(true, a);
      } finally {
        b ? S2() : (N2 = false, O2 = null);
      }
    } else N2 = false;
  }
  var S2;
  if ("function" === typeof F2) S2 = function() {
    F2(R2);
  };
  else if ("undefined" !== typeof MessageChannel) {
    var T2 = new MessageChannel(), U2 = T2.port2;
    T2.port1.onmessage = R2;
    S2 = function() {
      U2.postMessage(null);
    };
  } else S2 = function() {
    D2(R2, 0);
  };
  function I2(a) {
    O2 = a;
    N2 || (N2 = true, S2());
  }
  function K2(a, b) {
    L2 = D2(function() {
      a(exports.unstable_now());
    }, b);
  }
  exports.unstable_IdlePriority = 5;
  exports.unstable_ImmediatePriority = 1;
  exports.unstable_LowPriority = 4;
  exports.unstable_NormalPriority = 3;
  exports.unstable_Profiling = null;
  exports.unstable_UserBlockingPriority = 2;
  exports.unstable_cancelCallback = function(a) {
    a.callback = null;
  };
  exports.unstable_continueExecution = function() {
    A2 || z2 || (A2 = true, I2(J2));
  };
  exports.unstable_forceFrameRate = function(a) {
    0 > a || 125 < a ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : P2 = 0 < a ? Math.floor(1e3 / a) : 5;
  };
  exports.unstable_getCurrentPriorityLevel = function() {
    return y2;
  };
  exports.unstable_getFirstCallbackNode = function() {
    return h(r2);
  };
  exports.unstable_next = function(a) {
    switch (y2) {
      case 1:
      case 2:
      case 3:
        var b = 3;
        break;
      default:
        b = y2;
    }
    var c = y2;
    y2 = b;
    try {
      return a();
    } finally {
      y2 = c;
    }
  };
  exports.unstable_pauseExecution = function() {
  };
  exports.unstable_requestPaint = function() {
  };
  exports.unstable_runWithPriority = function(a, b) {
    switch (a) {
      case 1:
      case 2:
      case 3:
      case 4:
      case 5:
        break;
      default:
        a = 3;
    }
    var c = y2;
    y2 = a;
    try {
      return b();
    } finally {
      y2 = c;
    }
  };
  exports.unstable_scheduleCallback = function(a, b, c) {
    var d = exports.unstable_now();
    "object" === typeof c && null !== c ? (c = c.delay, c = "number" === typeof c && 0 < c ? d + c : d) : c = d;
    switch (a) {
      case 1:
        var e = -1;
        break;
      case 2:
        e = 250;
        break;
      case 5:
        e = 1073741823;
        break;
      case 4:
        e = 1e4;
        break;
      default:
        e = 5e3;
    }
    e = c + e;
    a = { id: u2++, callback: b, priorityLevel: a, startTime: c, expirationTime: e, sortIndex: -1 };
    c > d ? (a.sortIndex = c, f2(t2, a), null === h(r2) && a === h(t2) && (B2 ? (E2(L2), L2 = -1) : B2 = true, K2(H2, c - d))) : (a.sortIndex = e, f2(r2, a), A2 || z2 || (A2 = true, I2(J2)));
    return a;
  };
  exports.unstable_shouldYield = M2;
  exports.unstable_wrapCallback = function(a) {
    var b = y2;
    return function() {
      var c = y2;
      y2 = b;
      try {
        return a.apply(this, arguments);
      } finally {
        y2 = c;
      }
    };
  };
})(scheduler_production_min);
{
  scheduler.exports = scheduler_production_min;
}
var schedulerExports = scheduler.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var aa = reactExports, ca = schedulerExports;
function p(a) {
  for (var b = "https://reactjs.org/docs/error-decoder.html?invariant=" + a, c = 1; c < arguments.length; c++) b += "&args[]=" + encodeURIComponent(arguments[c]);
  return "Minified React error #" + a + "; visit " + b + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
}
var da = /* @__PURE__ */ new Set(), ea = {};
function fa(a, b) {
  ha(a, b);
  ha(a + "Capture", b);
}
function ha(a, b) {
  ea[a] = b;
  for (a = 0; a < b.length; a++) da.add(b[a]);
}
var ia = !("undefined" === typeof window || "undefined" === typeof window.document || "undefined" === typeof window.document.createElement), ja = Object.prototype.hasOwnProperty, ka = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, la = {}, ma = {};
function oa(a) {
  if (ja.call(ma, a)) return true;
  if (ja.call(la, a)) return false;
  if (ka.test(a)) return ma[a] = true;
  la[a] = true;
  return false;
}
function pa(a, b, c, d) {
  if (null !== c && 0 === c.type) return false;
  switch (typeof b) {
    case "function":
    case "symbol":
      return true;
    case "boolean":
      if (d) return false;
      if (null !== c) return !c.acceptsBooleans;
      a = a.toLowerCase().slice(0, 5);
      return "data-" !== a && "aria-" !== a;
    default:
      return false;
  }
}
function qa(a, b, c, d) {
  if (null === b || "undefined" === typeof b || pa(a, b, c, d)) return true;
  if (d) return false;
  if (null !== c) switch (c.type) {
    case 3:
      return !b;
    case 4:
      return false === b;
    case 5:
      return isNaN(b);
    case 6:
      return isNaN(b) || 1 > b;
  }
  return false;
}
function v(a, b, c, d, e, f2, g) {
  this.acceptsBooleans = 2 === b || 3 === b || 4 === b;
  this.attributeName = d;
  this.attributeNamespace = e;
  this.mustUseProperty = c;
  this.propertyName = a;
  this.type = b;
  this.sanitizeURL = f2;
  this.removeEmptyString = g;
}
var z = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(a) {
  z[a] = new v(a, 0, false, a, null, false, false);
});
[["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(a) {
  var b = a[0];
  z[b] = new v(b, 1, false, a[1], null, false, false);
});
["contentEditable", "draggable", "spellCheck", "value"].forEach(function(a) {
  z[a] = new v(a, 2, false, a.toLowerCase(), null, false, false);
});
["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(a) {
  z[a] = new v(a, 2, false, a, null, false, false);
});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(a) {
  z[a] = new v(a, 3, false, a.toLowerCase(), null, false, false);
});
["checked", "multiple", "muted", "selected"].forEach(function(a) {
  z[a] = new v(a, 3, true, a, null, false, false);
});
["capture", "download"].forEach(function(a) {
  z[a] = new v(a, 4, false, a, null, false, false);
});
["cols", "rows", "size", "span"].forEach(function(a) {
  z[a] = new v(a, 6, false, a, null, false, false);
});
["rowSpan", "start"].forEach(function(a) {
  z[a] = new v(a, 5, false, a.toLowerCase(), null, false, false);
});
var ra = /[\-:]([a-z])/g;
function sa(a) {
  return a[1].toUpperCase();
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(a) {
  var b = a.replace(
    ra,
    sa
  );
  z[b] = new v(b, 1, false, a, null, false, false);
});
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(a) {
  var b = a.replace(ra, sa);
  z[b] = new v(b, 1, false, a, "http://www.w3.org/1999/xlink", false, false);
});
["xml:base", "xml:lang", "xml:space"].forEach(function(a) {
  var b = a.replace(ra, sa);
  z[b] = new v(b, 1, false, a, "http://www.w3.org/XML/1998/namespace", false, false);
});
["tabIndex", "crossOrigin"].forEach(function(a) {
  z[a] = new v(a, 1, false, a.toLowerCase(), null, false, false);
});
z.xlinkHref = new v("xlinkHref", 1, false, "xlink:href", "http://www.w3.org/1999/xlink", true, false);
["src", "href", "action", "formAction"].forEach(function(a) {
  z[a] = new v(a, 1, false, a.toLowerCase(), null, true, true);
});
function ta(a, b, c, d) {
  var e = z.hasOwnProperty(b) ? z[b] : null;
  if (null !== e ? 0 !== e.type : d || !(2 < b.length) || "o" !== b[0] && "O" !== b[0] || "n" !== b[1] && "N" !== b[1]) qa(b, c, e, d) && (c = null), d || null === e ? oa(b) && (null === c ? a.removeAttribute(b) : a.setAttribute(b, "" + c)) : e.mustUseProperty ? a[e.propertyName] = null === c ? 3 === e.type ? false : "" : c : (b = e.attributeName, d = e.attributeNamespace, null === c ? a.removeAttribute(b) : (e = e.type, c = 3 === e || 4 === e && true === c ? "" : "" + c, d ? a.setAttributeNS(d, b, c) : a.setAttribute(b, c)));
}
var ua = aa.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, va = Symbol.for("react.element"), wa = Symbol.for("react.portal"), ya = Symbol.for("react.fragment"), za = Symbol.for("react.strict_mode"), Aa = Symbol.for("react.profiler"), Ba = Symbol.for("react.provider"), Ca = Symbol.for("react.context"), Da = Symbol.for("react.forward_ref"), Ea = Symbol.for("react.suspense"), Fa = Symbol.for("react.suspense_list"), Ga = Symbol.for("react.memo"), Ha = Symbol.for("react.lazy");
var Ia = Symbol.for("react.offscreen");
var Ja = Symbol.iterator;
function Ka(a) {
  if (null === a || "object" !== typeof a) return null;
  a = Ja && a[Ja] || a["@@iterator"];
  return "function" === typeof a ? a : null;
}
var A = Object.assign, La;
function Ma(a) {
  if (void 0 === La) try {
    throw Error();
  } catch (c) {
    var b = c.stack.trim().match(/\n( *(at )?)/);
    La = b && b[1] || "";
  }
  return "\n" + La + a;
}
var Na = false;
function Oa(a, b) {
  if (!a || Na) return "";
  Na = true;
  var c = Error.prepareStackTrace;
  Error.prepareStackTrace = void 0;
  try {
    if (b) if (b = function() {
      throw Error();
    }, Object.defineProperty(b.prototype, "props", { set: function() {
      throw Error();
    } }), "object" === typeof Reflect && Reflect.construct) {
      try {
        Reflect.construct(b, []);
      } catch (l2) {
        var d = l2;
      }
      Reflect.construct(a, [], b);
    } else {
      try {
        b.call();
      } catch (l2) {
        d = l2;
      }
      a.call(b.prototype);
    }
    else {
      try {
        throw Error();
      } catch (l2) {
        d = l2;
      }
      a();
    }
  } catch (l2) {
    if (l2 && d && "string" === typeof l2.stack) {
      for (var e = l2.stack.split("\n"), f2 = d.stack.split("\n"), g = e.length - 1, h = f2.length - 1; 1 <= g && 0 <= h && e[g] !== f2[h]; ) h--;
      for (; 1 <= g && 0 <= h; g--, h--) if (e[g] !== f2[h]) {
        if (1 !== g || 1 !== h) {
          do
            if (g--, h--, 0 > h || e[g] !== f2[h]) {
              var k2 = "\n" + e[g].replace(" at new ", " at ");
              a.displayName && k2.includes("<anonymous>") && (k2 = k2.replace("<anonymous>", a.displayName));
              return k2;
            }
          while (1 <= g && 0 <= h);
        }
        break;
      }
    }
  } finally {
    Na = false, Error.prepareStackTrace = c;
  }
  return (a = a ? a.displayName || a.name : "") ? Ma(a) : "";
}
function Pa(a) {
  switch (a.tag) {
    case 5:
      return Ma(a.type);
    case 16:
      return Ma("Lazy");
    case 13:
      return Ma("Suspense");
    case 19:
      return Ma("SuspenseList");
    case 0:
    case 2:
    case 15:
      return a = Oa(a.type, false), a;
    case 11:
      return a = Oa(a.type.render, false), a;
    case 1:
      return a = Oa(a.type, true), a;
    default:
      return "";
  }
}
function Qa(a) {
  if (null == a) return null;
  if ("function" === typeof a) return a.displayName || a.name || null;
  if ("string" === typeof a) return a;
  switch (a) {
    case ya:
      return "Fragment";
    case wa:
      return "Portal";
    case Aa:
      return "Profiler";
    case za:
      return "StrictMode";
    case Ea:
      return "Suspense";
    case Fa:
      return "SuspenseList";
  }
  if ("object" === typeof a) switch (a.$$typeof) {
    case Ca:
      return (a.displayName || "Context") + ".Consumer";
    case Ba:
      return (a._context.displayName || "Context") + ".Provider";
    case Da:
      var b = a.render;
      a = a.displayName;
      a || (a = b.displayName || b.name || "", a = "" !== a ? "ForwardRef(" + a + ")" : "ForwardRef");
      return a;
    case Ga:
      return b = a.displayName || null, null !== b ? b : Qa(a.type) || "Memo";
    case Ha:
      b = a._payload;
      a = a._init;
      try {
        return Qa(a(b));
      } catch (c) {
      }
  }
  return null;
}
function Ra(a) {
  var b = a.type;
  switch (a.tag) {
    case 24:
      return "Cache";
    case 9:
      return (b.displayName || "Context") + ".Consumer";
    case 10:
      return (b._context.displayName || "Context") + ".Provider";
    case 18:
      return "DehydratedFragment";
    case 11:
      return a = b.render, a = a.displayName || a.name || "", b.displayName || ("" !== a ? "ForwardRef(" + a + ")" : "ForwardRef");
    case 7:
      return "Fragment";
    case 5:
      return b;
    case 4:
      return "Portal";
    case 3:
      return "Root";
    case 6:
      return "Text";
    case 16:
      return Qa(b);
    case 8:
      return b === za ? "StrictMode" : "Mode";
    case 22:
      return "Offscreen";
    case 12:
      return "Profiler";
    case 21:
      return "Scope";
    case 13:
      return "Suspense";
    case 19:
      return "SuspenseList";
    case 25:
      return "TracingMarker";
    case 1:
    case 0:
    case 17:
    case 2:
    case 14:
    case 15:
      if ("function" === typeof b) return b.displayName || b.name || null;
      if ("string" === typeof b) return b;
  }
  return null;
}
function Sa(a) {
  switch (typeof a) {
    case "boolean":
    case "number":
    case "string":
    case "undefined":
      return a;
    case "object":
      return a;
    default:
      return "";
  }
}
function Ta(a) {
  var b = a.type;
  return (a = a.nodeName) && "input" === a.toLowerCase() && ("checkbox" === b || "radio" === b);
}
function Ua(a) {
  var b = Ta(a) ? "checked" : "value", c = Object.getOwnPropertyDescriptor(a.constructor.prototype, b), d = "" + a[b];
  if (!a.hasOwnProperty(b) && "undefined" !== typeof c && "function" === typeof c.get && "function" === typeof c.set) {
    var e = c.get, f2 = c.set;
    Object.defineProperty(a, b, { configurable: true, get: function() {
      return e.call(this);
    }, set: function(a2) {
      d = "" + a2;
      f2.call(this, a2);
    } });
    Object.defineProperty(a, b, { enumerable: c.enumerable });
    return { getValue: function() {
      return d;
    }, setValue: function(a2) {
      d = "" + a2;
    }, stopTracking: function() {
      a._valueTracker = null;
      delete a[b];
    } };
  }
}
function Va(a) {
  a._valueTracker || (a._valueTracker = Ua(a));
}
function Wa(a) {
  if (!a) return false;
  var b = a._valueTracker;
  if (!b) return true;
  var c = b.getValue();
  var d = "";
  a && (d = Ta(a) ? a.checked ? "true" : "false" : a.value);
  a = d;
  return a !== c ? (b.setValue(a), true) : false;
}
function Xa(a) {
  a = a || ("undefined" !== typeof document ? document : void 0);
  if ("undefined" === typeof a) return null;
  try {
    return a.activeElement || a.body;
  } catch (b) {
    return a.body;
  }
}
function Ya(a, b) {
  var c = b.checked;
  return A({}, b, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: null != c ? c : a._wrapperState.initialChecked });
}
function Za(a, b) {
  var c = null == b.defaultValue ? "" : b.defaultValue, d = null != b.checked ? b.checked : b.defaultChecked;
  c = Sa(null != b.value ? b.value : c);
  a._wrapperState = { initialChecked: d, initialValue: c, controlled: "checkbox" === b.type || "radio" === b.type ? null != b.checked : null != b.value };
}
function ab(a, b) {
  b = b.checked;
  null != b && ta(a, "checked", b, false);
}
function bb(a, b) {
  ab(a, b);
  var c = Sa(b.value), d = b.type;
  if (null != c) if ("number" === d) {
    if (0 === c && "" === a.value || a.value != c) a.value = "" + c;
  } else a.value !== "" + c && (a.value = "" + c);
  else if ("submit" === d || "reset" === d) {
    a.removeAttribute("value");
    return;
  }
  b.hasOwnProperty("value") ? cb(a, b.type, c) : b.hasOwnProperty("defaultValue") && cb(a, b.type, Sa(b.defaultValue));
  null == b.checked && null != b.defaultChecked && (a.defaultChecked = !!b.defaultChecked);
}
function db(a, b, c) {
  if (b.hasOwnProperty("value") || b.hasOwnProperty("defaultValue")) {
    var d = b.type;
    if (!("submit" !== d && "reset" !== d || void 0 !== b.value && null !== b.value)) return;
    b = "" + a._wrapperState.initialValue;
    c || b === a.value || (a.value = b);
    a.defaultValue = b;
  }
  c = a.name;
  "" !== c && (a.name = "");
  a.defaultChecked = !!a._wrapperState.initialChecked;
  "" !== c && (a.name = c);
}
function cb(a, b, c) {
  if ("number" !== b || Xa(a.ownerDocument) !== a) null == c ? a.defaultValue = "" + a._wrapperState.initialValue : a.defaultValue !== "" + c && (a.defaultValue = "" + c);
}
var eb = Array.isArray;
function fb(a, b, c, d) {
  a = a.options;
  if (b) {
    b = {};
    for (var e = 0; e < c.length; e++) b["$" + c[e]] = true;
    for (c = 0; c < a.length; c++) e = b.hasOwnProperty("$" + a[c].value), a[c].selected !== e && (a[c].selected = e), e && d && (a[c].defaultSelected = true);
  } else {
    c = "" + Sa(c);
    b = null;
    for (e = 0; e < a.length; e++) {
      if (a[e].value === c) {
        a[e].selected = true;
        d && (a[e].defaultSelected = true);
        return;
      }
      null !== b || a[e].disabled || (b = a[e]);
    }
    null !== b && (b.selected = true);
  }
}
function gb(a, b) {
  if (null != b.dangerouslySetInnerHTML) throw Error(p(91));
  return A({}, b, { value: void 0, defaultValue: void 0, children: "" + a._wrapperState.initialValue });
}
function hb(a, b) {
  var c = b.value;
  if (null == c) {
    c = b.children;
    b = b.defaultValue;
    if (null != c) {
      if (null != b) throw Error(p(92));
      if (eb(c)) {
        if (1 < c.length) throw Error(p(93));
        c = c[0];
      }
      b = c;
    }
    null == b && (b = "");
    c = b;
  }
  a._wrapperState = { initialValue: Sa(c) };
}
function ib(a, b) {
  var c = Sa(b.value), d = Sa(b.defaultValue);
  null != c && (c = "" + c, c !== a.value && (a.value = c), null == b.defaultValue && a.defaultValue !== c && (a.defaultValue = c));
  null != d && (a.defaultValue = "" + d);
}
function jb(a) {
  var b = a.textContent;
  b === a._wrapperState.initialValue && "" !== b && null !== b && (a.value = b);
}
function kb(a) {
  switch (a) {
    case "svg":
      return "http://www.w3.org/2000/svg";
    case "math":
      return "http://www.w3.org/1998/Math/MathML";
    default:
      return "http://www.w3.org/1999/xhtml";
  }
}
function lb(a, b) {
  return null == a || "http://www.w3.org/1999/xhtml" === a ? kb(b) : "http://www.w3.org/2000/svg" === a && "foreignObject" === b ? "http://www.w3.org/1999/xhtml" : a;
}
var mb, nb = function(a) {
  return "undefined" !== typeof MSApp && MSApp.execUnsafeLocalFunction ? function(b, c, d, e) {
    MSApp.execUnsafeLocalFunction(function() {
      return a(b, c, d, e);
    });
  } : a;
}(function(a, b) {
  if ("http://www.w3.org/2000/svg" !== a.namespaceURI || "innerHTML" in a) a.innerHTML = b;
  else {
    mb = mb || document.createElement("div");
    mb.innerHTML = "<svg>" + b.valueOf().toString() + "</svg>";
    for (b = mb.firstChild; a.firstChild; ) a.removeChild(a.firstChild);
    for (; b.firstChild; ) a.appendChild(b.firstChild);
  }
});
function ob(a, b) {
  if (b) {
    var c = a.firstChild;
    if (c && c === a.lastChild && 3 === c.nodeType) {
      c.nodeValue = b;
      return;
    }
  }
  a.textContent = b;
}
var pb = {
  animationIterationCount: true,
  aspectRatio: true,
  borderImageOutset: true,
  borderImageSlice: true,
  borderImageWidth: true,
  boxFlex: true,
  boxFlexGroup: true,
  boxOrdinalGroup: true,
  columnCount: true,
  columns: true,
  flex: true,
  flexGrow: true,
  flexPositive: true,
  flexShrink: true,
  flexNegative: true,
  flexOrder: true,
  gridArea: true,
  gridRow: true,
  gridRowEnd: true,
  gridRowSpan: true,
  gridRowStart: true,
  gridColumn: true,
  gridColumnEnd: true,
  gridColumnSpan: true,
  gridColumnStart: true,
  fontWeight: true,
  lineClamp: true,
  lineHeight: true,
  opacity: true,
  order: true,
  orphans: true,
  tabSize: true,
  widows: true,
  zIndex: true,
  zoom: true,
  fillOpacity: true,
  floodOpacity: true,
  stopOpacity: true,
  strokeDasharray: true,
  strokeDashoffset: true,
  strokeMiterlimit: true,
  strokeOpacity: true,
  strokeWidth: true
}, qb = ["Webkit", "ms", "Moz", "O"];
Object.keys(pb).forEach(function(a) {
  qb.forEach(function(b) {
    b = b + a.charAt(0).toUpperCase() + a.substring(1);
    pb[b] = pb[a];
  });
});
function rb(a, b, c) {
  return null == b || "boolean" === typeof b || "" === b ? "" : c || "number" !== typeof b || 0 === b || pb.hasOwnProperty(a) && pb[a] ? ("" + b).trim() : b + "px";
}
function sb(a, b) {
  a = a.style;
  for (var c in b) if (b.hasOwnProperty(c)) {
    var d = 0 === c.indexOf("--"), e = rb(c, b[c], d);
    "float" === c && (c = "cssFloat");
    d ? a.setProperty(c, e) : a[c] = e;
  }
}
var tb = A({ menuitem: true }, { area: true, base: true, br: true, col: true, embed: true, hr: true, img: true, input: true, keygen: true, link: true, meta: true, param: true, source: true, track: true, wbr: true });
function ub(a, b) {
  if (b) {
    if (tb[a] && (null != b.children || null != b.dangerouslySetInnerHTML)) throw Error(p(137, a));
    if (null != b.dangerouslySetInnerHTML) {
      if (null != b.children) throw Error(p(60));
      if ("object" !== typeof b.dangerouslySetInnerHTML || !("__html" in b.dangerouslySetInnerHTML)) throw Error(p(61));
    }
    if (null != b.style && "object" !== typeof b.style) throw Error(p(62));
  }
}
function vb(a, b) {
  if (-1 === a.indexOf("-")) return "string" === typeof b.is;
  switch (a) {
    case "annotation-xml":
    case "color-profile":
    case "font-face":
    case "font-face-src":
    case "font-face-uri":
    case "font-face-format":
    case "font-face-name":
    case "missing-glyph":
      return false;
    default:
      return true;
  }
}
var wb = null;
function xb(a) {
  a = a.target || a.srcElement || window;
  a.correspondingUseElement && (a = a.correspondingUseElement);
  return 3 === a.nodeType ? a.parentNode : a;
}
var yb = null, zb = null, Ab = null;
function Bb(a) {
  if (a = Cb(a)) {
    if ("function" !== typeof yb) throw Error(p(280));
    var b = a.stateNode;
    b && (b = Db(b), yb(a.stateNode, a.type, b));
  }
}
function Eb(a) {
  zb ? Ab ? Ab.push(a) : Ab = [a] : zb = a;
}
function Fb() {
  if (zb) {
    var a = zb, b = Ab;
    Ab = zb = null;
    Bb(a);
    if (b) for (a = 0; a < b.length; a++) Bb(b[a]);
  }
}
function Gb(a, b) {
  return a(b);
}
function Hb() {
}
var Ib = false;
function Jb(a, b, c) {
  if (Ib) return a(b, c);
  Ib = true;
  try {
    return Gb(a, b, c);
  } finally {
    if (Ib = false, null !== zb || null !== Ab) Hb(), Fb();
  }
}
function Kb(a, b) {
  var c = a.stateNode;
  if (null === c) return null;
  var d = Db(c);
  if (null === d) return null;
  c = d[b];
  a: switch (b) {
    case "onClick":
    case "onClickCapture":
    case "onDoubleClick":
    case "onDoubleClickCapture":
    case "onMouseDown":
    case "onMouseDownCapture":
    case "onMouseMove":
    case "onMouseMoveCapture":
    case "onMouseUp":
    case "onMouseUpCapture":
    case "onMouseEnter":
      (d = !d.disabled) || (a = a.type, d = !("button" === a || "input" === a || "select" === a || "textarea" === a));
      a = !d;
      break a;
    default:
      a = false;
  }
  if (a) return null;
  if (c && "function" !== typeof c) throw Error(p(231, b, typeof c));
  return c;
}
var Lb = false;
if (ia) try {
  var Mb = {};
  Object.defineProperty(Mb, "passive", { get: function() {
    Lb = true;
  } });
  window.addEventListener("test", Mb, Mb);
  window.removeEventListener("test", Mb, Mb);
} catch (a) {
  Lb = false;
}
function Nb(a, b, c, d, e, f2, g, h, k2) {
  var l2 = Array.prototype.slice.call(arguments, 3);
  try {
    b.apply(c, l2);
  } catch (m2) {
    this.onError(m2);
  }
}
var Ob = false, Pb = null, Qb = false, Rb = null, Sb = { onError: function(a) {
  Ob = true;
  Pb = a;
} };
function Tb(a, b, c, d, e, f2, g, h, k2) {
  Ob = false;
  Pb = null;
  Nb.apply(Sb, arguments);
}
function Ub(a, b, c, d, e, f2, g, h, k2) {
  Tb.apply(this, arguments);
  if (Ob) {
    if (Ob) {
      var l2 = Pb;
      Ob = false;
      Pb = null;
    } else throw Error(p(198));
    Qb || (Qb = true, Rb = l2);
  }
}
function Vb(a) {
  var b = a, c = a;
  if (a.alternate) for (; b.return; ) b = b.return;
  else {
    a = b;
    do
      b = a, 0 !== (b.flags & 4098) && (c = b.return), a = b.return;
    while (a);
  }
  return 3 === b.tag ? c : null;
}
function Wb(a) {
  if (13 === a.tag) {
    var b = a.memoizedState;
    null === b && (a = a.alternate, null !== a && (b = a.memoizedState));
    if (null !== b) return b.dehydrated;
  }
  return null;
}
function Xb(a) {
  if (Vb(a) !== a) throw Error(p(188));
}
function Yb(a) {
  var b = a.alternate;
  if (!b) {
    b = Vb(a);
    if (null === b) throw Error(p(188));
    return b !== a ? null : a;
  }
  for (var c = a, d = b; ; ) {
    var e = c.return;
    if (null === e) break;
    var f2 = e.alternate;
    if (null === f2) {
      d = e.return;
      if (null !== d) {
        c = d;
        continue;
      }
      break;
    }
    if (e.child === f2.child) {
      for (f2 = e.child; f2; ) {
        if (f2 === c) return Xb(e), a;
        if (f2 === d) return Xb(e), b;
        f2 = f2.sibling;
      }
      throw Error(p(188));
    }
    if (c.return !== d.return) c = e, d = f2;
    else {
      for (var g = false, h = e.child; h; ) {
        if (h === c) {
          g = true;
          c = e;
          d = f2;
          break;
        }
        if (h === d) {
          g = true;
          d = e;
          c = f2;
          break;
        }
        h = h.sibling;
      }
      if (!g) {
        for (h = f2.child; h; ) {
          if (h === c) {
            g = true;
            c = f2;
            d = e;
            break;
          }
          if (h === d) {
            g = true;
            d = f2;
            c = e;
            break;
          }
          h = h.sibling;
        }
        if (!g) throw Error(p(189));
      }
    }
    if (c.alternate !== d) throw Error(p(190));
  }
  if (3 !== c.tag) throw Error(p(188));
  return c.stateNode.current === c ? a : b;
}
function Zb(a) {
  a = Yb(a);
  return null !== a ? $b(a) : null;
}
function $b(a) {
  if (5 === a.tag || 6 === a.tag) return a;
  for (a = a.child; null !== a; ) {
    var b = $b(a);
    if (null !== b) return b;
    a = a.sibling;
  }
  return null;
}
var ac = ca.unstable_scheduleCallback, bc = ca.unstable_cancelCallback, cc = ca.unstable_shouldYield, dc = ca.unstable_requestPaint, B = ca.unstable_now, ec = ca.unstable_getCurrentPriorityLevel, fc = ca.unstable_ImmediatePriority, gc = ca.unstable_UserBlockingPriority, hc = ca.unstable_NormalPriority, ic = ca.unstable_LowPriority, jc = ca.unstable_IdlePriority, kc = null, lc = null;
function mc(a) {
  if (lc && "function" === typeof lc.onCommitFiberRoot) try {
    lc.onCommitFiberRoot(kc, a, void 0, 128 === (a.current.flags & 128));
  } catch (b) {
  }
}
var oc = Math.clz32 ? Math.clz32 : nc, pc = Math.log, qc = Math.LN2;
function nc(a) {
  a >>>= 0;
  return 0 === a ? 32 : 31 - (pc(a) / qc | 0) | 0;
}
var rc = 64, sc = 4194304;
function tc(a) {
  switch (a & -a) {
    case 1:
      return 1;
    case 2:
      return 2;
    case 4:
      return 4;
    case 8:
      return 8;
    case 16:
      return 16;
    case 32:
      return 32;
    case 64:
    case 128:
    case 256:
    case 512:
    case 1024:
    case 2048:
    case 4096:
    case 8192:
    case 16384:
    case 32768:
    case 65536:
    case 131072:
    case 262144:
    case 524288:
    case 1048576:
    case 2097152:
      return a & 4194240;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
      return a & 130023424;
    case 134217728:
      return 134217728;
    case 268435456:
      return 268435456;
    case 536870912:
      return 536870912;
    case 1073741824:
      return 1073741824;
    default:
      return a;
  }
}
function uc(a, b) {
  var c = a.pendingLanes;
  if (0 === c) return 0;
  var d = 0, e = a.suspendedLanes, f2 = a.pingedLanes, g = c & 268435455;
  if (0 !== g) {
    var h = g & ~e;
    0 !== h ? d = tc(h) : (f2 &= g, 0 !== f2 && (d = tc(f2)));
  } else g = c & ~e, 0 !== g ? d = tc(g) : 0 !== f2 && (d = tc(f2));
  if (0 === d) return 0;
  if (0 !== b && b !== d && 0 === (b & e) && (e = d & -d, f2 = b & -b, e >= f2 || 16 === e && 0 !== (f2 & 4194240))) return b;
  0 !== (d & 4) && (d |= c & 16);
  b = a.entangledLanes;
  if (0 !== b) for (a = a.entanglements, b &= d; 0 < b; ) c = 31 - oc(b), e = 1 << c, d |= a[c], b &= ~e;
  return d;
}
function vc(a, b) {
  switch (a) {
    case 1:
    case 2:
    case 4:
      return b + 250;
    case 8:
    case 16:
    case 32:
    case 64:
    case 128:
    case 256:
    case 512:
    case 1024:
    case 2048:
    case 4096:
    case 8192:
    case 16384:
    case 32768:
    case 65536:
    case 131072:
    case 262144:
    case 524288:
    case 1048576:
    case 2097152:
      return b + 5e3;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
      return -1;
    case 134217728:
    case 268435456:
    case 536870912:
    case 1073741824:
      return -1;
    default:
      return -1;
  }
}
function wc(a, b) {
  for (var c = a.suspendedLanes, d = a.pingedLanes, e = a.expirationTimes, f2 = a.pendingLanes; 0 < f2; ) {
    var g = 31 - oc(f2), h = 1 << g, k2 = e[g];
    if (-1 === k2) {
      if (0 === (h & c) || 0 !== (h & d)) e[g] = vc(h, b);
    } else k2 <= b && (a.expiredLanes |= h);
    f2 &= ~h;
  }
}
function xc(a) {
  a = a.pendingLanes & -1073741825;
  return 0 !== a ? a : a & 1073741824 ? 1073741824 : 0;
}
function yc() {
  var a = rc;
  rc <<= 1;
  0 === (rc & 4194240) && (rc = 64);
  return a;
}
function zc(a) {
  for (var b = [], c = 0; 31 > c; c++) b.push(a);
  return b;
}
function Ac(a, b, c) {
  a.pendingLanes |= b;
  536870912 !== b && (a.suspendedLanes = 0, a.pingedLanes = 0);
  a = a.eventTimes;
  b = 31 - oc(b);
  a[b] = c;
}
function Bc(a, b) {
  var c = a.pendingLanes & ~b;
  a.pendingLanes = b;
  a.suspendedLanes = 0;
  a.pingedLanes = 0;
  a.expiredLanes &= b;
  a.mutableReadLanes &= b;
  a.entangledLanes &= b;
  b = a.entanglements;
  var d = a.eventTimes;
  for (a = a.expirationTimes; 0 < c; ) {
    var e = 31 - oc(c), f2 = 1 << e;
    b[e] = 0;
    d[e] = -1;
    a[e] = -1;
    c &= ~f2;
  }
}
function Cc(a, b) {
  var c = a.entangledLanes |= b;
  for (a = a.entanglements; c; ) {
    var d = 31 - oc(c), e = 1 << d;
    e & b | a[d] & b && (a[d] |= b);
    c &= ~e;
  }
}
var C$1 = 0;
function Dc(a) {
  a &= -a;
  return 1 < a ? 4 < a ? 0 !== (a & 268435455) ? 16 : 536870912 : 4 : 1;
}
var Ec, Fc, Gc, Hc, Ic, Jc = false, Kc = [], Lc = null, Mc = null, Nc = null, Oc = /* @__PURE__ */ new Map(), Pc = /* @__PURE__ */ new Map(), Qc = [], Rc = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
function Sc(a, b) {
  switch (a) {
    case "focusin":
    case "focusout":
      Lc = null;
      break;
    case "dragenter":
    case "dragleave":
      Mc = null;
      break;
    case "mouseover":
    case "mouseout":
      Nc = null;
      break;
    case "pointerover":
    case "pointerout":
      Oc.delete(b.pointerId);
      break;
    case "gotpointercapture":
    case "lostpointercapture":
      Pc.delete(b.pointerId);
  }
}
function Tc(a, b, c, d, e, f2) {
  if (null === a || a.nativeEvent !== f2) return a = { blockedOn: b, domEventName: c, eventSystemFlags: d, nativeEvent: f2, targetContainers: [e] }, null !== b && (b = Cb(b), null !== b && Fc(b)), a;
  a.eventSystemFlags |= d;
  b = a.targetContainers;
  null !== e && -1 === b.indexOf(e) && b.push(e);
  return a;
}
function Uc(a, b, c, d, e) {
  switch (b) {
    case "focusin":
      return Lc = Tc(Lc, a, b, c, d, e), true;
    case "dragenter":
      return Mc = Tc(Mc, a, b, c, d, e), true;
    case "mouseover":
      return Nc = Tc(Nc, a, b, c, d, e), true;
    case "pointerover":
      var f2 = e.pointerId;
      Oc.set(f2, Tc(Oc.get(f2) || null, a, b, c, d, e));
      return true;
    case "gotpointercapture":
      return f2 = e.pointerId, Pc.set(f2, Tc(Pc.get(f2) || null, a, b, c, d, e)), true;
  }
  return false;
}
function Vc(a) {
  var b = Wc(a.target);
  if (null !== b) {
    var c = Vb(b);
    if (null !== c) {
      if (b = c.tag, 13 === b) {
        if (b = Wb(c), null !== b) {
          a.blockedOn = b;
          Ic(a.priority, function() {
            Gc(c);
          });
          return;
        }
      } else if (3 === b && c.stateNode.current.memoizedState.isDehydrated) {
        a.blockedOn = 3 === c.tag ? c.stateNode.containerInfo : null;
        return;
      }
    }
  }
  a.blockedOn = null;
}
function Xc(a) {
  if (null !== a.blockedOn) return false;
  for (var b = a.targetContainers; 0 < b.length; ) {
    var c = Yc(a.domEventName, a.eventSystemFlags, b[0], a.nativeEvent);
    if (null === c) {
      c = a.nativeEvent;
      var d = new c.constructor(c.type, c);
      wb = d;
      c.target.dispatchEvent(d);
      wb = null;
    } else return b = Cb(c), null !== b && Fc(b), a.blockedOn = c, false;
    b.shift();
  }
  return true;
}
function Zc(a, b, c) {
  Xc(a) && c.delete(b);
}
function $c() {
  Jc = false;
  null !== Lc && Xc(Lc) && (Lc = null);
  null !== Mc && Xc(Mc) && (Mc = null);
  null !== Nc && Xc(Nc) && (Nc = null);
  Oc.forEach(Zc);
  Pc.forEach(Zc);
}
function ad(a, b) {
  a.blockedOn === b && (a.blockedOn = null, Jc || (Jc = true, ca.unstable_scheduleCallback(ca.unstable_NormalPriority, $c)));
}
function bd(a) {
  function b(b2) {
    return ad(b2, a);
  }
  if (0 < Kc.length) {
    ad(Kc[0], a);
    for (var c = 1; c < Kc.length; c++) {
      var d = Kc[c];
      d.blockedOn === a && (d.blockedOn = null);
    }
  }
  null !== Lc && ad(Lc, a);
  null !== Mc && ad(Mc, a);
  null !== Nc && ad(Nc, a);
  Oc.forEach(b);
  Pc.forEach(b);
  for (c = 0; c < Qc.length; c++) d = Qc[c], d.blockedOn === a && (d.blockedOn = null);
  for (; 0 < Qc.length && (c = Qc[0], null === c.blockedOn); ) Vc(c), null === c.blockedOn && Qc.shift();
}
var cd = ua.ReactCurrentBatchConfig, dd = true;
function ed(a, b, c, d) {
  var e = C$1, f2 = cd.transition;
  cd.transition = null;
  try {
    C$1 = 1, fd(a, b, c, d);
  } finally {
    C$1 = e, cd.transition = f2;
  }
}
function gd(a, b, c, d) {
  var e = C$1, f2 = cd.transition;
  cd.transition = null;
  try {
    C$1 = 4, fd(a, b, c, d);
  } finally {
    C$1 = e, cd.transition = f2;
  }
}
function fd(a, b, c, d) {
  if (dd) {
    var e = Yc(a, b, c, d);
    if (null === e) hd(a, b, d, id, c), Sc(a, d);
    else if (Uc(e, a, b, c, d)) d.stopPropagation();
    else if (Sc(a, d), b & 4 && -1 < Rc.indexOf(a)) {
      for (; null !== e; ) {
        var f2 = Cb(e);
        null !== f2 && Ec(f2);
        f2 = Yc(a, b, c, d);
        null === f2 && hd(a, b, d, id, c);
        if (f2 === e) break;
        e = f2;
      }
      null !== e && d.stopPropagation();
    } else hd(a, b, d, null, c);
  }
}
var id = null;
function Yc(a, b, c, d) {
  id = null;
  a = xb(d);
  a = Wc(a);
  if (null !== a) if (b = Vb(a), null === b) a = null;
  else if (c = b.tag, 13 === c) {
    a = Wb(b);
    if (null !== a) return a;
    a = null;
  } else if (3 === c) {
    if (b.stateNode.current.memoizedState.isDehydrated) return 3 === b.tag ? b.stateNode.containerInfo : null;
    a = null;
  } else b !== a && (a = null);
  id = a;
  return null;
}
function jd(a) {
  switch (a) {
    case "cancel":
    case "click":
    case "close":
    case "contextmenu":
    case "copy":
    case "cut":
    case "auxclick":
    case "dblclick":
    case "dragend":
    case "dragstart":
    case "drop":
    case "focusin":
    case "focusout":
    case "input":
    case "invalid":
    case "keydown":
    case "keypress":
    case "keyup":
    case "mousedown":
    case "mouseup":
    case "paste":
    case "pause":
    case "play":
    case "pointercancel":
    case "pointerdown":
    case "pointerup":
    case "ratechange":
    case "reset":
    case "resize":
    case "seeked":
    case "submit":
    case "touchcancel":
    case "touchend":
    case "touchstart":
    case "volumechange":
    case "change":
    case "selectionchange":
    case "textInput":
    case "compositionstart":
    case "compositionend":
    case "compositionupdate":
    case "beforeblur":
    case "afterblur":
    case "beforeinput":
    case "blur":
    case "fullscreenchange":
    case "focus":
    case "hashchange":
    case "popstate":
    case "select":
    case "selectstart":
      return 1;
    case "drag":
    case "dragenter":
    case "dragexit":
    case "dragleave":
    case "dragover":
    case "mousemove":
    case "mouseout":
    case "mouseover":
    case "pointermove":
    case "pointerout":
    case "pointerover":
    case "scroll":
    case "toggle":
    case "touchmove":
    case "wheel":
    case "mouseenter":
    case "mouseleave":
    case "pointerenter":
    case "pointerleave":
      return 4;
    case "message":
      switch (ec()) {
        case fc:
          return 1;
        case gc:
          return 4;
        case hc:
        case ic:
          return 16;
        case jc:
          return 536870912;
        default:
          return 16;
      }
    default:
      return 16;
  }
}
var kd = null, ld = null, md = null;
function nd() {
  if (md) return md;
  var a, b = ld, c = b.length, d, e = "value" in kd ? kd.value : kd.textContent, f2 = e.length;
  for (a = 0; a < c && b[a] === e[a]; a++) ;
  var g = c - a;
  for (d = 1; d <= g && b[c - d] === e[f2 - d]; d++) ;
  return md = e.slice(a, 1 < d ? 1 - d : void 0);
}
function od(a) {
  var b = a.keyCode;
  "charCode" in a ? (a = a.charCode, 0 === a && 13 === b && (a = 13)) : a = b;
  10 === a && (a = 13);
  return 32 <= a || 13 === a ? a : 0;
}
function pd() {
  return true;
}
function qd() {
  return false;
}
function rd(a) {
  function b(b2, d, e, f2, g) {
    this._reactName = b2;
    this._targetInst = e;
    this.type = d;
    this.nativeEvent = f2;
    this.target = g;
    this.currentTarget = null;
    for (var c in a) a.hasOwnProperty(c) && (b2 = a[c], this[c] = b2 ? b2(f2) : f2[c]);
    this.isDefaultPrevented = (null != f2.defaultPrevented ? f2.defaultPrevented : false === f2.returnValue) ? pd : qd;
    this.isPropagationStopped = qd;
    return this;
  }
  A(b.prototype, { preventDefault: function() {
    this.defaultPrevented = true;
    var a2 = this.nativeEvent;
    a2 && (a2.preventDefault ? a2.preventDefault() : "unknown" !== typeof a2.returnValue && (a2.returnValue = false), this.isDefaultPrevented = pd);
  }, stopPropagation: function() {
    var a2 = this.nativeEvent;
    a2 && (a2.stopPropagation ? a2.stopPropagation() : "unknown" !== typeof a2.cancelBubble && (a2.cancelBubble = true), this.isPropagationStopped = pd);
  }, persist: function() {
  }, isPersistent: pd });
  return b;
}
var sd = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(a) {
  return a.timeStamp || Date.now();
}, defaultPrevented: 0, isTrusted: 0 }, td = rd(sd), ud = A({}, sd, { view: 0, detail: 0 }), vd = rd(ud), wd, xd, yd, Ad = A({}, ud, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: zd, button: 0, buttons: 0, relatedTarget: function(a) {
  return void 0 === a.relatedTarget ? a.fromElement === a.srcElement ? a.toElement : a.fromElement : a.relatedTarget;
}, movementX: function(a) {
  if ("movementX" in a) return a.movementX;
  a !== yd && (yd && "mousemove" === a.type ? (wd = a.screenX - yd.screenX, xd = a.screenY - yd.screenY) : xd = wd = 0, yd = a);
  return wd;
}, movementY: function(a) {
  return "movementY" in a ? a.movementY : xd;
} }), Bd = rd(Ad), Cd = A({}, Ad, { dataTransfer: 0 }), Dd = rd(Cd), Ed = A({}, ud, { relatedTarget: 0 }), Fd = rd(Ed), Gd = A({}, sd, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), Hd = rd(Gd), Id = A({}, sd, { clipboardData: function(a) {
  return "clipboardData" in a ? a.clipboardData : window.clipboardData;
} }), Jd = rd(Id), Kd = A({}, sd, { data: 0 }), Ld = rd(Kd), Md = {
  Esc: "Escape",
  Spacebar: " ",
  Left: "ArrowLeft",
  Up: "ArrowUp",
  Right: "ArrowRight",
  Down: "ArrowDown",
  Del: "Delete",
  Win: "OS",
  Menu: "ContextMenu",
  Apps: "ContextMenu",
  Scroll: "ScrollLock",
  MozPrintableKey: "Unidentified"
}, Nd = {
  8: "Backspace",
  9: "Tab",
  12: "Clear",
  13: "Enter",
  16: "Shift",
  17: "Control",
  18: "Alt",
  19: "Pause",
  20: "CapsLock",
  27: "Escape",
  32: " ",
  33: "PageUp",
  34: "PageDown",
  35: "End",
  36: "Home",
  37: "ArrowLeft",
  38: "ArrowUp",
  39: "ArrowRight",
  40: "ArrowDown",
  45: "Insert",
  46: "Delete",
  112: "F1",
  113: "F2",
  114: "F3",
  115: "F4",
  116: "F5",
  117: "F6",
  118: "F7",
  119: "F8",
  120: "F9",
  121: "F10",
  122: "F11",
  123: "F12",
  144: "NumLock",
  145: "ScrollLock",
  224: "Meta"
}, Od = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
function Pd(a) {
  var b = this.nativeEvent;
  return b.getModifierState ? b.getModifierState(a) : (a = Od[a]) ? !!b[a] : false;
}
function zd() {
  return Pd;
}
var Qd = A({}, ud, { key: function(a) {
  if (a.key) {
    var b = Md[a.key] || a.key;
    if ("Unidentified" !== b) return b;
  }
  return "keypress" === a.type ? (a = od(a), 13 === a ? "Enter" : String.fromCharCode(a)) : "keydown" === a.type || "keyup" === a.type ? Nd[a.keyCode] || "Unidentified" : "";
}, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: zd, charCode: function(a) {
  return "keypress" === a.type ? od(a) : 0;
}, keyCode: function(a) {
  return "keydown" === a.type || "keyup" === a.type ? a.keyCode : 0;
}, which: function(a) {
  return "keypress" === a.type ? od(a) : "keydown" === a.type || "keyup" === a.type ? a.keyCode : 0;
} }), Rd = rd(Qd), Sd = A({}, Ad, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), Td = rd(Sd), Ud = A({}, ud, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: zd }), Vd = rd(Ud), Wd = A({}, sd, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), Xd = rd(Wd), Yd = A({}, Ad, {
  deltaX: function(a) {
    return "deltaX" in a ? a.deltaX : "wheelDeltaX" in a ? -a.wheelDeltaX : 0;
  },
  deltaY: function(a) {
    return "deltaY" in a ? a.deltaY : "wheelDeltaY" in a ? -a.wheelDeltaY : "wheelDelta" in a ? -a.wheelDelta : 0;
  },
  deltaZ: 0,
  deltaMode: 0
}), Zd = rd(Yd), $d = [9, 13, 27, 32], ae = ia && "CompositionEvent" in window, be = null;
ia && "documentMode" in document && (be = document.documentMode);
var ce = ia && "TextEvent" in window && !be, de = ia && (!ae || be && 8 < be && 11 >= be), ee = String.fromCharCode(32), fe = false;
function ge(a, b) {
  switch (a) {
    case "keyup":
      return -1 !== $d.indexOf(b.keyCode);
    case "keydown":
      return 229 !== b.keyCode;
    case "keypress":
    case "mousedown":
    case "focusout":
      return true;
    default:
      return false;
  }
}
function he(a) {
  a = a.detail;
  return "object" === typeof a && "data" in a ? a.data : null;
}
var ie = false;
function je(a, b) {
  switch (a) {
    case "compositionend":
      return he(b);
    case "keypress":
      if (32 !== b.which) return null;
      fe = true;
      return ee;
    case "textInput":
      return a = b.data, a === ee && fe ? null : a;
    default:
      return null;
  }
}
function ke(a, b) {
  if (ie) return "compositionend" === a || !ae && ge(a, b) ? (a = nd(), md = ld = kd = null, ie = false, a) : null;
  switch (a) {
    case "paste":
      return null;
    case "keypress":
      if (!(b.ctrlKey || b.altKey || b.metaKey) || b.ctrlKey && b.altKey) {
        if (b.char && 1 < b.char.length) return b.char;
        if (b.which) return String.fromCharCode(b.which);
      }
      return null;
    case "compositionend":
      return de && "ko" !== b.locale ? null : b.data;
    default:
      return null;
  }
}
var le = { color: true, date: true, datetime: true, "datetime-local": true, email: true, month: true, number: true, password: true, range: true, search: true, tel: true, text: true, time: true, url: true, week: true };
function me(a) {
  var b = a && a.nodeName && a.nodeName.toLowerCase();
  return "input" === b ? !!le[a.type] : "textarea" === b ? true : false;
}
function ne(a, b, c, d) {
  Eb(d);
  b = oe(b, "onChange");
  0 < b.length && (c = new td("onChange", "change", null, c, d), a.push({ event: c, listeners: b }));
}
var pe = null, qe = null;
function re(a) {
  se(a, 0);
}
function te(a) {
  var b = ue(a);
  if (Wa(b)) return a;
}
function ve(a, b) {
  if ("change" === a) return b;
}
var we = false;
if (ia) {
  var xe;
  if (ia) {
    var ye = "oninput" in document;
    if (!ye) {
      var ze = document.createElement("div");
      ze.setAttribute("oninput", "return;");
      ye = "function" === typeof ze.oninput;
    }
    xe = ye;
  } else xe = false;
  we = xe && (!document.documentMode || 9 < document.documentMode);
}
function Ae() {
  pe && (pe.detachEvent("onpropertychange", Be), qe = pe = null);
}
function Be(a) {
  if ("value" === a.propertyName && te(qe)) {
    var b = [];
    ne(b, qe, a, xb(a));
    Jb(re, b);
  }
}
function Ce(a, b, c) {
  "focusin" === a ? (Ae(), pe = b, qe = c, pe.attachEvent("onpropertychange", Be)) : "focusout" === a && Ae();
}
function De(a) {
  if ("selectionchange" === a || "keyup" === a || "keydown" === a) return te(qe);
}
function Ee(a, b) {
  if ("click" === a) return te(b);
}
function Fe(a, b) {
  if ("input" === a || "change" === a) return te(b);
}
function Ge(a, b) {
  return a === b && (0 !== a || 1 / a === 1 / b) || a !== a && b !== b;
}
var He = "function" === typeof Object.is ? Object.is : Ge;
function Ie(a, b) {
  if (He(a, b)) return true;
  if ("object" !== typeof a || null === a || "object" !== typeof b || null === b) return false;
  var c = Object.keys(a), d = Object.keys(b);
  if (c.length !== d.length) return false;
  for (d = 0; d < c.length; d++) {
    var e = c[d];
    if (!ja.call(b, e) || !He(a[e], b[e])) return false;
  }
  return true;
}
function Je(a) {
  for (; a && a.firstChild; ) a = a.firstChild;
  return a;
}
function Ke(a, b) {
  var c = Je(a);
  a = 0;
  for (var d; c; ) {
    if (3 === c.nodeType) {
      d = a + c.textContent.length;
      if (a <= b && d >= b) return { node: c, offset: b - a };
      a = d;
    }
    a: {
      for (; c; ) {
        if (c.nextSibling) {
          c = c.nextSibling;
          break a;
        }
        c = c.parentNode;
      }
      c = void 0;
    }
    c = Je(c);
  }
}
function Le(a, b) {
  return a && b ? a === b ? true : a && 3 === a.nodeType ? false : b && 3 === b.nodeType ? Le(a, b.parentNode) : "contains" in a ? a.contains(b) : a.compareDocumentPosition ? !!(a.compareDocumentPosition(b) & 16) : false : false;
}
function Me() {
  for (var a = window, b = Xa(); b instanceof a.HTMLIFrameElement; ) {
    try {
      var c = "string" === typeof b.contentWindow.location.href;
    } catch (d) {
      c = false;
    }
    if (c) a = b.contentWindow;
    else break;
    b = Xa(a.document);
  }
  return b;
}
function Ne(a) {
  var b = a && a.nodeName && a.nodeName.toLowerCase();
  return b && ("input" === b && ("text" === a.type || "search" === a.type || "tel" === a.type || "url" === a.type || "password" === a.type) || "textarea" === b || "true" === a.contentEditable);
}
function Oe(a) {
  var b = Me(), c = a.focusedElem, d = a.selectionRange;
  if (b !== c && c && c.ownerDocument && Le(c.ownerDocument.documentElement, c)) {
    if (null !== d && Ne(c)) {
      if (b = d.start, a = d.end, void 0 === a && (a = b), "selectionStart" in c) c.selectionStart = b, c.selectionEnd = Math.min(a, c.value.length);
      else if (a = (b = c.ownerDocument || document) && b.defaultView || window, a.getSelection) {
        a = a.getSelection();
        var e = c.textContent.length, f2 = Math.min(d.start, e);
        d = void 0 === d.end ? f2 : Math.min(d.end, e);
        !a.extend && f2 > d && (e = d, d = f2, f2 = e);
        e = Ke(c, f2);
        var g = Ke(
          c,
          d
        );
        e && g && (1 !== a.rangeCount || a.anchorNode !== e.node || a.anchorOffset !== e.offset || a.focusNode !== g.node || a.focusOffset !== g.offset) && (b = b.createRange(), b.setStart(e.node, e.offset), a.removeAllRanges(), f2 > d ? (a.addRange(b), a.extend(g.node, g.offset)) : (b.setEnd(g.node, g.offset), a.addRange(b)));
      }
    }
    b = [];
    for (a = c; a = a.parentNode; ) 1 === a.nodeType && b.push({ element: a, left: a.scrollLeft, top: a.scrollTop });
    "function" === typeof c.focus && c.focus();
    for (c = 0; c < b.length; c++) a = b[c], a.element.scrollLeft = a.left, a.element.scrollTop = a.top;
  }
}
var Pe = ia && "documentMode" in document && 11 >= document.documentMode, Qe = null, Re = null, Se = null, Te = false;
function Ue(a, b, c) {
  var d = c.window === c ? c.document : 9 === c.nodeType ? c : c.ownerDocument;
  Te || null == Qe || Qe !== Xa(d) || (d = Qe, "selectionStart" in d && Ne(d) ? d = { start: d.selectionStart, end: d.selectionEnd } : (d = (d.ownerDocument && d.ownerDocument.defaultView || window).getSelection(), d = { anchorNode: d.anchorNode, anchorOffset: d.anchorOffset, focusNode: d.focusNode, focusOffset: d.focusOffset }), Se && Ie(Se, d) || (Se = d, d = oe(Re, "onSelect"), 0 < d.length && (b = new td("onSelect", "select", null, b, c), a.push({ event: b, listeners: d }), b.target = Qe)));
}
function Ve(a, b) {
  var c = {};
  c[a.toLowerCase()] = b.toLowerCase();
  c["Webkit" + a] = "webkit" + b;
  c["Moz" + a] = "moz" + b;
  return c;
}
var We = { animationend: Ve("Animation", "AnimationEnd"), animationiteration: Ve("Animation", "AnimationIteration"), animationstart: Ve("Animation", "AnimationStart"), transitionend: Ve("Transition", "TransitionEnd") }, Xe = {}, Ye = {};
ia && (Ye = document.createElement("div").style, "AnimationEvent" in window || (delete We.animationend.animation, delete We.animationiteration.animation, delete We.animationstart.animation), "TransitionEvent" in window || delete We.transitionend.transition);
function Ze(a) {
  if (Xe[a]) return Xe[a];
  if (!We[a]) return a;
  var b = We[a], c;
  for (c in b) if (b.hasOwnProperty(c) && c in Ye) return Xe[a] = b[c];
  return a;
}
var $e = Ze("animationend"), af = Ze("animationiteration"), bf = Ze("animationstart"), cf = Ze("transitionend"), df = /* @__PURE__ */ new Map(), ef = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
function ff(a, b) {
  df.set(a, b);
  fa(b, [a]);
}
for (var gf = 0; gf < ef.length; gf++) {
  var hf = ef[gf], jf = hf.toLowerCase(), kf = hf[0].toUpperCase() + hf.slice(1);
  ff(jf, "on" + kf);
}
ff($e, "onAnimationEnd");
ff(af, "onAnimationIteration");
ff(bf, "onAnimationStart");
ff("dblclick", "onDoubleClick");
ff("focusin", "onFocus");
ff("focusout", "onBlur");
ff(cf, "onTransitionEnd");
ha("onMouseEnter", ["mouseout", "mouseover"]);
ha("onMouseLeave", ["mouseout", "mouseover"]);
ha("onPointerEnter", ["pointerout", "pointerover"]);
ha("onPointerLeave", ["pointerout", "pointerover"]);
fa("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
fa("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
fa("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
fa("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
fa("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
fa("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
var lf = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), mf = new Set("cancel close invalid load scroll toggle".split(" ").concat(lf));
function nf(a, b, c) {
  var d = a.type || "unknown-event";
  a.currentTarget = c;
  Ub(d, b, void 0, a);
  a.currentTarget = null;
}
function se(a, b) {
  b = 0 !== (b & 4);
  for (var c = 0; c < a.length; c++) {
    var d = a[c], e = d.event;
    d = d.listeners;
    a: {
      var f2 = void 0;
      if (b) for (var g = d.length - 1; 0 <= g; g--) {
        var h = d[g], k2 = h.instance, l2 = h.currentTarget;
        h = h.listener;
        if (k2 !== f2 && e.isPropagationStopped()) break a;
        nf(e, h, l2);
        f2 = k2;
      }
      else for (g = 0; g < d.length; g++) {
        h = d[g];
        k2 = h.instance;
        l2 = h.currentTarget;
        h = h.listener;
        if (k2 !== f2 && e.isPropagationStopped()) break a;
        nf(e, h, l2);
        f2 = k2;
      }
    }
  }
  if (Qb) throw a = Rb, Qb = false, Rb = null, a;
}
function D(a, b) {
  var c = b[of];
  void 0 === c && (c = b[of] = /* @__PURE__ */ new Set());
  var d = a + "__bubble";
  c.has(d) || (pf(b, a, 2, false), c.add(d));
}
function qf(a, b, c) {
  var d = 0;
  b && (d |= 4);
  pf(c, a, d, b);
}
var rf = "_reactListening" + Math.random().toString(36).slice(2);
function sf(a) {
  if (!a[rf]) {
    a[rf] = true;
    da.forEach(function(b2) {
      "selectionchange" !== b2 && (mf.has(b2) || qf(b2, false, a), qf(b2, true, a));
    });
    var b = 9 === a.nodeType ? a : a.ownerDocument;
    null === b || b[rf] || (b[rf] = true, qf("selectionchange", false, b));
  }
}
function pf(a, b, c, d) {
  switch (jd(b)) {
    case 1:
      var e = ed;
      break;
    case 4:
      e = gd;
      break;
    default:
      e = fd;
  }
  c = e.bind(null, b, c, a);
  e = void 0;
  !Lb || "touchstart" !== b && "touchmove" !== b && "wheel" !== b || (e = true);
  d ? void 0 !== e ? a.addEventListener(b, c, { capture: true, passive: e }) : a.addEventListener(b, c, true) : void 0 !== e ? a.addEventListener(b, c, { passive: e }) : a.addEventListener(b, c, false);
}
function hd(a, b, c, d, e) {
  var f2 = d;
  if (0 === (b & 1) && 0 === (b & 2) && null !== d) a: for (; ; ) {
    if (null === d) return;
    var g = d.tag;
    if (3 === g || 4 === g) {
      var h = d.stateNode.containerInfo;
      if (h === e || 8 === h.nodeType && h.parentNode === e) break;
      if (4 === g) for (g = d.return; null !== g; ) {
        var k2 = g.tag;
        if (3 === k2 || 4 === k2) {
          if (k2 = g.stateNode.containerInfo, k2 === e || 8 === k2.nodeType && k2.parentNode === e) return;
        }
        g = g.return;
      }
      for (; null !== h; ) {
        g = Wc(h);
        if (null === g) return;
        k2 = g.tag;
        if (5 === k2 || 6 === k2) {
          d = f2 = g;
          continue a;
        }
        h = h.parentNode;
      }
    }
    d = d.return;
  }
  Jb(function() {
    var d2 = f2, e2 = xb(c), g2 = [];
    a: {
      var h2 = df.get(a);
      if (void 0 !== h2) {
        var k3 = td, n2 = a;
        switch (a) {
          case "keypress":
            if (0 === od(c)) break a;
          case "keydown":
          case "keyup":
            k3 = Rd;
            break;
          case "focusin":
            n2 = "focus";
            k3 = Fd;
            break;
          case "focusout":
            n2 = "blur";
            k3 = Fd;
            break;
          case "beforeblur":
          case "afterblur":
            k3 = Fd;
            break;
          case "click":
            if (2 === c.button) break a;
          case "auxclick":
          case "dblclick":
          case "mousedown":
          case "mousemove":
          case "mouseup":
          case "mouseout":
          case "mouseover":
          case "contextmenu":
            k3 = Bd;
            break;
          case "drag":
          case "dragend":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "dragstart":
          case "drop":
            k3 = Dd;
            break;
          case "touchcancel":
          case "touchend":
          case "touchmove":
          case "touchstart":
            k3 = Vd;
            break;
          case $e:
          case af:
          case bf:
            k3 = Hd;
            break;
          case cf:
            k3 = Xd;
            break;
          case "scroll":
            k3 = vd;
            break;
          case "wheel":
            k3 = Zd;
            break;
          case "copy":
          case "cut":
          case "paste":
            k3 = Jd;
            break;
          case "gotpointercapture":
          case "lostpointercapture":
          case "pointercancel":
          case "pointerdown":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "pointerup":
            k3 = Td;
        }
        var t2 = 0 !== (b & 4), J2 = !t2 && "scroll" === a, x2 = t2 ? null !== h2 ? h2 + "Capture" : null : h2;
        t2 = [];
        for (var w2 = d2, u2; null !== w2; ) {
          u2 = w2;
          var F2 = u2.stateNode;
          5 === u2.tag && null !== F2 && (u2 = F2, null !== x2 && (F2 = Kb(w2, x2), null != F2 && t2.push(tf(w2, F2, u2))));
          if (J2) break;
          w2 = w2.return;
        }
        0 < t2.length && (h2 = new k3(h2, n2, null, c, e2), g2.push({ event: h2, listeners: t2 }));
      }
    }
    if (0 === (b & 7)) {
      a: {
        h2 = "mouseover" === a || "pointerover" === a;
        k3 = "mouseout" === a || "pointerout" === a;
        if (h2 && c !== wb && (n2 = c.relatedTarget || c.fromElement) && (Wc(n2) || n2[uf])) break a;
        if (k3 || h2) {
          h2 = e2.window === e2 ? e2 : (h2 = e2.ownerDocument) ? h2.defaultView || h2.parentWindow : window;
          if (k3) {
            if (n2 = c.relatedTarget || c.toElement, k3 = d2, n2 = n2 ? Wc(n2) : null, null !== n2 && (J2 = Vb(n2), n2 !== J2 || 5 !== n2.tag && 6 !== n2.tag)) n2 = null;
          } else k3 = null, n2 = d2;
          if (k3 !== n2) {
            t2 = Bd;
            F2 = "onMouseLeave";
            x2 = "onMouseEnter";
            w2 = "mouse";
            if ("pointerout" === a || "pointerover" === a) t2 = Td, F2 = "onPointerLeave", x2 = "onPointerEnter", w2 = "pointer";
            J2 = null == k3 ? h2 : ue(k3);
            u2 = null == n2 ? h2 : ue(n2);
            h2 = new t2(F2, w2 + "leave", k3, c, e2);
            h2.target = J2;
            h2.relatedTarget = u2;
            F2 = null;
            Wc(e2) === d2 && (t2 = new t2(x2, w2 + "enter", n2, c, e2), t2.target = u2, t2.relatedTarget = J2, F2 = t2);
            J2 = F2;
            if (k3 && n2) b: {
              t2 = k3;
              x2 = n2;
              w2 = 0;
              for (u2 = t2; u2; u2 = vf(u2)) w2++;
              u2 = 0;
              for (F2 = x2; F2; F2 = vf(F2)) u2++;
              for (; 0 < w2 - u2; ) t2 = vf(t2), w2--;
              for (; 0 < u2 - w2; ) x2 = vf(x2), u2--;
              for (; w2--; ) {
                if (t2 === x2 || null !== x2 && t2 === x2.alternate) break b;
                t2 = vf(t2);
                x2 = vf(x2);
              }
              t2 = null;
            }
            else t2 = null;
            null !== k3 && wf(g2, h2, k3, t2, false);
            null !== n2 && null !== J2 && wf(g2, J2, n2, t2, true);
          }
        }
      }
      a: {
        h2 = d2 ? ue(d2) : window;
        k3 = h2.nodeName && h2.nodeName.toLowerCase();
        if ("select" === k3 || "input" === k3 && "file" === h2.type) var na = ve;
        else if (me(h2)) if (we) na = Fe;
        else {
          na = De;
          var xa = Ce;
        }
        else (k3 = h2.nodeName) && "input" === k3.toLowerCase() && ("checkbox" === h2.type || "radio" === h2.type) && (na = Ee);
        if (na && (na = na(a, d2))) {
          ne(g2, na, c, e2);
          break a;
        }
        xa && xa(a, h2, d2);
        "focusout" === a && (xa = h2._wrapperState) && xa.controlled && "number" === h2.type && cb(h2, "number", h2.value);
      }
      xa = d2 ? ue(d2) : window;
      switch (a) {
        case "focusin":
          if (me(xa) || "true" === xa.contentEditable) Qe = xa, Re = d2, Se = null;
          break;
        case "focusout":
          Se = Re = Qe = null;
          break;
        case "mousedown":
          Te = true;
          break;
        case "contextmenu":
        case "mouseup":
        case "dragend":
          Te = false;
          Ue(g2, c, e2);
          break;
        case "selectionchange":
          if (Pe) break;
        case "keydown":
        case "keyup":
          Ue(g2, c, e2);
      }
      var $a;
      if (ae) b: {
        switch (a) {
          case "compositionstart":
            var ba = "onCompositionStart";
            break b;
          case "compositionend":
            ba = "onCompositionEnd";
            break b;
          case "compositionupdate":
            ba = "onCompositionUpdate";
            break b;
        }
        ba = void 0;
      }
      else ie ? ge(a, c) && (ba = "onCompositionEnd") : "keydown" === a && 229 === c.keyCode && (ba = "onCompositionStart");
      ba && (de && "ko" !== c.locale && (ie || "onCompositionStart" !== ba ? "onCompositionEnd" === ba && ie && ($a = nd()) : (kd = e2, ld = "value" in kd ? kd.value : kd.textContent, ie = true)), xa = oe(d2, ba), 0 < xa.length && (ba = new Ld(ba, a, null, c, e2), g2.push({ event: ba, listeners: xa }), $a ? ba.data = $a : ($a = he(c), null !== $a && (ba.data = $a))));
      if ($a = ce ? je(a, c) : ke(a, c)) d2 = oe(d2, "onBeforeInput"), 0 < d2.length && (e2 = new Ld("onBeforeInput", "beforeinput", null, c, e2), g2.push({ event: e2, listeners: d2 }), e2.data = $a);
    }
    se(g2, b);
  });
}
function tf(a, b, c) {
  return { instance: a, listener: b, currentTarget: c };
}
function oe(a, b) {
  for (var c = b + "Capture", d = []; null !== a; ) {
    var e = a, f2 = e.stateNode;
    5 === e.tag && null !== f2 && (e = f2, f2 = Kb(a, c), null != f2 && d.unshift(tf(a, f2, e)), f2 = Kb(a, b), null != f2 && d.push(tf(a, f2, e)));
    a = a.return;
  }
  return d;
}
function vf(a) {
  if (null === a) return null;
  do
    a = a.return;
  while (a && 5 !== a.tag);
  return a ? a : null;
}
function wf(a, b, c, d, e) {
  for (var f2 = b._reactName, g = []; null !== c && c !== d; ) {
    var h = c, k2 = h.alternate, l2 = h.stateNode;
    if (null !== k2 && k2 === d) break;
    5 === h.tag && null !== l2 && (h = l2, e ? (k2 = Kb(c, f2), null != k2 && g.unshift(tf(c, k2, h))) : e || (k2 = Kb(c, f2), null != k2 && g.push(tf(c, k2, h))));
    c = c.return;
  }
  0 !== g.length && a.push({ event: b, listeners: g });
}
var xf = /\r\n?/g, yf = /\u0000|\uFFFD/g;
function zf(a) {
  return ("string" === typeof a ? a : "" + a).replace(xf, "\n").replace(yf, "");
}
function Af(a, b, c) {
  b = zf(b);
  if (zf(a) !== b && c) throw Error(p(425));
}
function Bf() {
}
var Cf = null, Df = null;
function Ef(a, b) {
  return "textarea" === a || "noscript" === a || "string" === typeof b.children || "number" === typeof b.children || "object" === typeof b.dangerouslySetInnerHTML && null !== b.dangerouslySetInnerHTML && null != b.dangerouslySetInnerHTML.__html;
}
var Ff = "function" === typeof setTimeout ? setTimeout : void 0, Gf = "function" === typeof clearTimeout ? clearTimeout : void 0, Hf = "function" === typeof Promise ? Promise : void 0, Jf = "function" === typeof queueMicrotask ? queueMicrotask : "undefined" !== typeof Hf ? function(a) {
  return Hf.resolve(null).then(a).catch(If);
} : Ff;
function If(a) {
  setTimeout(function() {
    throw a;
  });
}
function Kf(a, b) {
  var c = b, d = 0;
  do {
    var e = c.nextSibling;
    a.removeChild(c);
    if (e && 8 === e.nodeType) if (c = e.data, "/$" === c) {
      if (0 === d) {
        a.removeChild(e);
        bd(b);
        return;
      }
      d--;
    } else "$" !== c && "$?" !== c && "$!" !== c || d++;
    c = e;
  } while (c);
  bd(b);
}
function Lf(a) {
  for (; null != a; a = a.nextSibling) {
    var b = a.nodeType;
    if (1 === b || 3 === b) break;
    if (8 === b) {
      b = a.data;
      if ("$" === b || "$!" === b || "$?" === b) break;
      if ("/$" === b) return null;
    }
  }
  return a;
}
function Mf(a) {
  a = a.previousSibling;
  for (var b = 0; a; ) {
    if (8 === a.nodeType) {
      var c = a.data;
      if ("$" === c || "$!" === c || "$?" === c) {
        if (0 === b) return a;
        b--;
      } else "/$" === c && b++;
    }
    a = a.previousSibling;
  }
  return null;
}
var Nf = Math.random().toString(36).slice(2), Of = "__reactFiber$" + Nf, Pf = "__reactProps$" + Nf, uf = "__reactContainer$" + Nf, of = "__reactEvents$" + Nf, Qf = "__reactListeners$" + Nf, Rf = "__reactHandles$" + Nf;
function Wc(a) {
  var b = a[Of];
  if (b) return b;
  for (var c = a.parentNode; c; ) {
    if (b = c[uf] || c[Of]) {
      c = b.alternate;
      if (null !== b.child || null !== c && null !== c.child) for (a = Mf(a); null !== a; ) {
        if (c = a[Of]) return c;
        a = Mf(a);
      }
      return b;
    }
    a = c;
    c = a.parentNode;
  }
  return null;
}
function Cb(a) {
  a = a[Of] || a[uf];
  return !a || 5 !== a.tag && 6 !== a.tag && 13 !== a.tag && 3 !== a.tag ? null : a;
}
function ue(a) {
  if (5 === a.tag || 6 === a.tag) return a.stateNode;
  throw Error(p(33));
}
function Db(a) {
  return a[Pf] || null;
}
var Sf = [], Tf = -1;
function Uf(a) {
  return { current: a };
}
function E(a) {
  0 > Tf || (a.current = Sf[Tf], Sf[Tf] = null, Tf--);
}
function G(a, b) {
  Tf++;
  Sf[Tf] = a.current;
  a.current = b;
}
var Vf = {}, H$5 = Uf(Vf), Wf = Uf(false), Xf = Vf;
function Yf(a, b) {
  var c = a.type.contextTypes;
  if (!c) return Vf;
  var d = a.stateNode;
  if (d && d.__reactInternalMemoizedUnmaskedChildContext === b) return d.__reactInternalMemoizedMaskedChildContext;
  var e = {}, f2;
  for (f2 in c) e[f2] = b[f2];
  d && (a = a.stateNode, a.__reactInternalMemoizedUnmaskedChildContext = b, a.__reactInternalMemoizedMaskedChildContext = e);
  return e;
}
function Zf(a) {
  a = a.childContextTypes;
  return null !== a && void 0 !== a;
}
function $f() {
  E(Wf);
  E(H$5);
}
function ag(a, b, c) {
  if (H$5.current !== Vf) throw Error(p(168));
  G(H$5, b);
  G(Wf, c);
}
function bg(a, b, c) {
  var d = a.stateNode;
  b = b.childContextTypes;
  if ("function" !== typeof d.getChildContext) return c;
  d = d.getChildContext();
  for (var e in d) if (!(e in b)) throw Error(p(108, Ra(a) || "Unknown", e));
  return A({}, c, d);
}
function cg(a) {
  a = (a = a.stateNode) && a.__reactInternalMemoizedMergedChildContext || Vf;
  Xf = H$5.current;
  G(H$5, a);
  G(Wf, Wf.current);
  return true;
}
function dg(a, b, c) {
  var d = a.stateNode;
  if (!d) throw Error(p(169));
  c ? (a = bg(a, b, Xf), d.__reactInternalMemoizedMergedChildContext = a, E(Wf), E(H$5), G(H$5, a)) : E(Wf);
  G(Wf, c);
}
var eg = null, fg = false, gg = false;
function hg(a) {
  null === eg ? eg = [a] : eg.push(a);
}
function ig(a) {
  fg = true;
  hg(a);
}
function jg() {
  if (!gg && null !== eg) {
    gg = true;
    var a = 0, b = C$1;
    try {
      var c = eg;
      for (C$1 = 1; a < c.length; a++) {
        var d = c[a];
        do
          d = d(true);
        while (null !== d);
      }
      eg = null;
      fg = false;
    } catch (e) {
      throw null !== eg && (eg = eg.slice(a + 1)), ac(fc, jg), e;
    } finally {
      C$1 = b, gg = false;
    }
  }
  return null;
}
var kg = [], lg = 0, mg = null, ng = 0, og = [], pg = 0, qg = null, rg = 1, sg = "";
function tg(a, b) {
  kg[lg++] = ng;
  kg[lg++] = mg;
  mg = a;
  ng = b;
}
function ug(a, b, c) {
  og[pg++] = rg;
  og[pg++] = sg;
  og[pg++] = qg;
  qg = a;
  var d = rg;
  a = sg;
  var e = 32 - oc(d) - 1;
  d &= ~(1 << e);
  c += 1;
  var f2 = 32 - oc(b) + e;
  if (30 < f2) {
    var g = e - e % 5;
    f2 = (d & (1 << g) - 1).toString(32);
    d >>= g;
    e -= g;
    rg = 1 << 32 - oc(b) + e | c << e | d;
    sg = f2 + a;
  } else rg = 1 << f2 | c << e | d, sg = a;
}
function vg(a) {
  null !== a.return && (tg(a, 1), ug(a, 1, 0));
}
function wg(a) {
  for (; a === mg; ) mg = kg[--lg], kg[lg] = null, ng = kg[--lg], kg[lg] = null;
  for (; a === qg; ) qg = og[--pg], og[pg] = null, sg = og[--pg], og[pg] = null, rg = og[--pg], og[pg] = null;
}
var xg = null, yg = null, I = false, zg = null;
function Ag(a, b) {
  var c = Bg(5, null, null, 0);
  c.elementType = "DELETED";
  c.stateNode = b;
  c.return = a;
  b = a.deletions;
  null === b ? (a.deletions = [c], a.flags |= 16) : b.push(c);
}
function Cg(a, b) {
  switch (a.tag) {
    case 5:
      var c = a.type;
      b = 1 !== b.nodeType || c.toLowerCase() !== b.nodeName.toLowerCase() ? null : b;
      return null !== b ? (a.stateNode = b, xg = a, yg = Lf(b.firstChild), true) : false;
    case 6:
      return b = "" === a.pendingProps || 3 !== b.nodeType ? null : b, null !== b ? (a.stateNode = b, xg = a, yg = null, true) : false;
    case 13:
      return b = 8 !== b.nodeType ? null : b, null !== b ? (c = null !== qg ? { id: rg, overflow: sg } : null, a.memoizedState = { dehydrated: b, treeContext: c, retryLane: 1073741824 }, c = Bg(18, null, null, 0), c.stateNode = b, c.return = a, a.child = c, xg = a, yg = null, true) : false;
    default:
      return false;
  }
}
function Dg(a) {
  return 0 !== (a.mode & 1) && 0 === (a.flags & 128);
}
function Eg(a) {
  if (I) {
    var b = yg;
    if (b) {
      var c = b;
      if (!Cg(a, b)) {
        if (Dg(a)) throw Error(p(418));
        b = Lf(c.nextSibling);
        var d = xg;
        b && Cg(a, b) ? Ag(d, c) : (a.flags = a.flags & -4097 | 2, I = false, xg = a);
      }
    } else {
      if (Dg(a)) throw Error(p(418));
      a.flags = a.flags & -4097 | 2;
      I = false;
      xg = a;
    }
  }
}
function Fg(a) {
  for (a = a.return; null !== a && 5 !== a.tag && 3 !== a.tag && 13 !== a.tag; ) a = a.return;
  xg = a;
}
function Gg(a) {
  if (a !== xg) return false;
  if (!I) return Fg(a), I = true, false;
  var b;
  (b = 3 !== a.tag) && !(b = 5 !== a.tag) && (b = a.type, b = "head" !== b && "body" !== b && !Ef(a.type, a.memoizedProps));
  if (b && (b = yg)) {
    if (Dg(a)) throw Hg(), Error(p(418));
    for (; b; ) Ag(a, b), b = Lf(b.nextSibling);
  }
  Fg(a);
  if (13 === a.tag) {
    a = a.memoizedState;
    a = null !== a ? a.dehydrated : null;
    if (!a) throw Error(p(317));
    a: {
      a = a.nextSibling;
      for (b = 0; a; ) {
        if (8 === a.nodeType) {
          var c = a.data;
          if ("/$" === c) {
            if (0 === b) {
              yg = Lf(a.nextSibling);
              break a;
            }
            b--;
          } else "$" !== c && "$!" !== c && "$?" !== c || b++;
        }
        a = a.nextSibling;
      }
      yg = null;
    }
  } else yg = xg ? Lf(a.stateNode.nextSibling) : null;
  return true;
}
function Hg() {
  for (var a = yg; a; ) a = Lf(a.nextSibling);
}
function Ig() {
  yg = xg = null;
  I = false;
}
function Jg(a) {
  null === zg ? zg = [a] : zg.push(a);
}
var Kg = ua.ReactCurrentBatchConfig;
function Lg(a, b, c) {
  a = c.ref;
  if (null !== a && "function" !== typeof a && "object" !== typeof a) {
    if (c._owner) {
      c = c._owner;
      if (c) {
        if (1 !== c.tag) throw Error(p(309));
        var d = c.stateNode;
      }
      if (!d) throw Error(p(147, a));
      var e = d, f2 = "" + a;
      if (null !== b && null !== b.ref && "function" === typeof b.ref && b.ref._stringRef === f2) return b.ref;
      b = function(a2) {
        var b2 = e.refs;
        null === a2 ? delete b2[f2] : b2[f2] = a2;
      };
      b._stringRef = f2;
      return b;
    }
    if ("string" !== typeof a) throw Error(p(284));
    if (!c._owner) throw Error(p(290, a));
  }
  return a;
}
function Mg(a, b) {
  a = Object.prototype.toString.call(b);
  throw Error(p(31, "[object Object]" === a ? "object with keys {" + Object.keys(b).join(", ") + "}" : a));
}
function Ng(a) {
  var b = a._init;
  return b(a._payload);
}
function Og(a) {
  function b(b2, c2) {
    if (a) {
      var d2 = b2.deletions;
      null === d2 ? (b2.deletions = [c2], b2.flags |= 16) : d2.push(c2);
    }
  }
  function c(c2, d2) {
    if (!a) return null;
    for (; null !== d2; ) b(c2, d2), d2 = d2.sibling;
    return null;
  }
  function d(a2, b2) {
    for (a2 = /* @__PURE__ */ new Map(); null !== b2; ) null !== b2.key ? a2.set(b2.key, b2) : a2.set(b2.index, b2), b2 = b2.sibling;
    return a2;
  }
  function e(a2, b2) {
    a2 = Pg(a2, b2);
    a2.index = 0;
    a2.sibling = null;
    return a2;
  }
  function f2(b2, c2, d2) {
    b2.index = d2;
    if (!a) return b2.flags |= 1048576, c2;
    d2 = b2.alternate;
    if (null !== d2) return d2 = d2.index, d2 < c2 ? (b2.flags |= 2, c2) : d2;
    b2.flags |= 2;
    return c2;
  }
  function g(b2) {
    a && null === b2.alternate && (b2.flags |= 2);
    return b2;
  }
  function h(a2, b2, c2, d2) {
    if (null === b2 || 6 !== b2.tag) return b2 = Qg(c2, a2.mode, d2), b2.return = a2, b2;
    b2 = e(b2, c2);
    b2.return = a2;
    return b2;
  }
  function k2(a2, b2, c2, d2) {
    var f3 = c2.type;
    if (f3 === ya) return m2(a2, b2, c2.props.children, d2, c2.key);
    if (null !== b2 && (b2.elementType === f3 || "object" === typeof f3 && null !== f3 && f3.$$typeof === Ha && Ng(f3) === b2.type)) return d2 = e(b2, c2.props), d2.ref = Lg(a2, b2, c2), d2.return = a2, d2;
    d2 = Rg(c2.type, c2.key, c2.props, null, a2.mode, d2);
    d2.ref = Lg(a2, b2, c2);
    d2.return = a2;
    return d2;
  }
  function l2(a2, b2, c2, d2) {
    if (null === b2 || 4 !== b2.tag || b2.stateNode.containerInfo !== c2.containerInfo || b2.stateNode.implementation !== c2.implementation) return b2 = Sg(c2, a2.mode, d2), b2.return = a2, b2;
    b2 = e(b2, c2.children || []);
    b2.return = a2;
    return b2;
  }
  function m2(a2, b2, c2, d2, f3) {
    if (null === b2 || 7 !== b2.tag) return b2 = Tg(c2, a2.mode, d2, f3), b2.return = a2, b2;
    b2 = e(b2, c2);
    b2.return = a2;
    return b2;
  }
  function q2(a2, b2, c2) {
    if ("string" === typeof b2 && "" !== b2 || "number" === typeof b2) return b2 = Qg("" + b2, a2.mode, c2), b2.return = a2, b2;
    if ("object" === typeof b2 && null !== b2) {
      switch (b2.$$typeof) {
        case va:
          return c2 = Rg(b2.type, b2.key, b2.props, null, a2.mode, c2), c2.ref = Lg(a2, null, b2), c2.return = a2, c2;
        case wa:
          return b2 = Sg(b2, a2.mode, c2), b2.return = a2, b2;
        case Ha:
          var d2 = b2._init;
          return q2(a2, d2(b2._payload), c2);
      }
      if (eb(b2) || Ka(b2)) return b2 = Tg(b2, a2.mode, c2, null), b2.return = a2, b2;
      Mg(a2, b2);
    }
    return null;
  }
  function r2(a2, b2, c2, d2) {
    var e2 = null !== b2 ? b2.key : null;
    if ("string" === typeof c2 && "" !== c2 || "number" === typeof c2) return null !== e2 ? null : h(a2, b2, "" + c2, d2);
    if ("object" === typeof c2 && null !== c2) {
      switch (c2.$$typeof) {
        case va:
          return c2.key === e2 ? k2(a2, b2, c2, d2) : null;
        case wa:
          return c2.key === e2 ? l2(a2, b2, c2, d2) : null;
        case Ha:
          return e2 = c2._init, r2(
            a2,
            b2,
            e2(c2._payload),
            d2
          );
      }
      if (eb(c2) || Ka(c2)) return null !== e2 ? null : m2(a2, b2, c2, d2, null);
      Mg(a2, c2);
    }
    return null;
  }
  function y2(a2, b2, c2, d2, e2) {
    if ("string" === typeof d2 && "" !== d2 || "number" === typeof d2) return a2 = a2.get(c2) || null, h(b2, a2, "" + d2, e2);
    if ("object" === typeof d2 && null !== d2) {
      switch (d2.$$typeof) {
        case va:
          return a2 = a2.get(null === d2.key ? c2 : d2.key) || null, k2(b2, a2, d2, e2);
        case wa:
          return a2 = a2.get(null === d2.key ? c2 : d2.key) || null, l2(b2, a2, d2, e2);
        case Ha:
          var f3 = d2._init;
          return y2(a2, b2, c2, f3(d2._payload), e2);
      }
      if (eb(d2) || Ka(d2)) return a2 = a2.get(c2) || null, m2(b2, a2, d2, e2, null);
      Mg(b2, d2);
    }
    return null;
  }
  function n2(e2, g2, h2, k3) {
    for (var l3 = null, m3 = null, u2 = g2, w2 = g2 = 0, x2 = null; null !== u2 && w2 < h2.length; w2++) {
      u2.index > w2 ? (x2 = u2, u2 = null) : x2 = u2.sibling;
      var n3 = r2(e2, u2, h2[w2], k3);
      if (null === n3) {
        null === u2 && (u2 = x2);
        break;
      }
      a && u2 && null === n3.alternate && b(e2, u2);
      g2 = f2(n3, g2, w2);
      null === m3 ? l3 = n3 : m3.sibling = n3;
      m3 = n3;
      u2 = x2;
    }
    if (w2 === h2.length) return c(e2, u2), I && tg(e2, w2), l3;
    if (null === u2) {
      for (; w2 < h2.length; w2++) u2 = q2(e2, h2[w2], k3), null !== u2 && (g2 = f2(u2, g2, w2), null === m3 ? l3 = u2 : m3.sibling = u2, m3 = u2);
      I && tg(e2, w2);
      return l3;
    }
    for (u2 = d(e2, u2); w2 < h2.length; w2++) x2 = y2(u2, e2, w2, h2[w2], k3), null !== x2 && (a && null !== x2.alternate && u2.delete(null === x2.key ? w2 : x2.key), g2 = f2(x2, g2, w2), null === m3 ? l3 = x2 : m3.sibling = x2, m3 = x2);
    a && u2.forEach(function(a2) {
      return b(e2, a2);
    });
    I && tg(e2, w2);
    return l3;
  }
  function t2(e2, g2, h2, k3) {
    var l3 = Ka(h2);
    if ("function" !== typeof l3) throw Error(p(150));
    h2 = l3.call(h2);
    if (null == h2) throw Error(p(151));
    for (var u2 = l3 = null, m3 = g2, w2 = g2 = 0, x2 = null, n3 = h2.next(); null !== m3 && !n3.done; w2++, n3 = h2.next()) {
      m3.index > w2 ? (x2 = m3, m3 = null) : x2 = m3.sibling;
      var t3 = r2(e2, m3, n3.value, k3);
      if (null === t3) {
        null === m3 && (m3 = x2);
        break;
      }
      a && m3 && null === t3.alternate && b(e2, m3);
      g2 = f2(t3, g2, w2);
      null === u2 ? l3 = t3 : u2.sibling = t3;
      u2 = t3;
      m3 = x2;
    }
    if (n3.done) return c(
      e2,
      m3
    ), I && tg(e2, w2), l3;
    if (null === m3) {
      for (; !n3.done; w2++, n3 = h2.next()) n3 = q2(e2, n3.value, k3), null !== n3 && (g2 = f2(n3, g2, w2), null === u2 ? l3 = n3 : u2.sibling = n3, u2 = n3);
      I && tg(e2, w2);
      return l3;
    }
    for (m3 = d(e2, m3); !n3.done; w2++, n3 = h2.next()) n3 = y2(m3, e2, w2, n3.value, k3), null !== n3 && (a && null !== n3.alternate && m3.delete(null === n3.key ? w2 : n3.key), g2 = f2(n3, g2, w2), null === u2 ? l3 = n3 : u2.sibling = n3, u2 = n3);
    a && m3.forEach(function(a2) {
      return b(e2, a2);
    });
    I && tg(e2, w2);
    return l3;
  }
  function J2(a2, d2, f3, h2) {
    "object" === typeof f3 && null !== f3 && f3.type === ya && null === f3.key && (f3 = f3.props.children);
    if ("object" === typeof f3 && null !== f3) {
      switch (f3.$$typeof) {
        case va:
          a: {
            for (var k3 = f3.key, l3 = d2; null !== l3; ) {
              if (l3.key === k3) {
                k3 = f3.type;
                if (k3 === ya) {
                  if (7 === l3.tag) {
                    c(a2, l3.sibling);
                    d2 = e(l3, f3.props.children);
                    d2.return = a2;
                    a2 = d2;
                    break a;
                  }
                } else if (l3.elementType === k3 || "object" === typeof k3 && null !== k3 && k3.$$typeof === Ha && Ng(k3) === l3.type) {
                  c(a2, l3.sibling);
                  d2 = e(l3, f3.props);
                  d2.ref = Lg(a2, l3, f3);
                  d2.return = a2;
                  a2 = d2;
                  break a;
                }
                c(a2, l3);
                break;
              } else b(a2, l3);
              l3 = l3.sibling;
            }
            f3.type === ya ? (d2 = Tg(f3.props.children, a2.mode, h2, f3.key), d2.return = a2, a2 = d2) : (h2 = Rg(f3.type, f3.key, f3.props, null, a2.mode, h2), h2.ref = Lg(a2, d2, f3), h2.return = a2, a2 = h2);
          }
          return g(a2);
        case wa:
          a: {
            for (l3 = f3.key; null !== d2; ) {
              if (d2.key === l3) if (4 === d2.tag && d2.stateNode.containerInfo === f3.containerInfo && d2.stateNode.implementation === f3.implementation) {
                c(a2, d2.sibling);
                d2 = e(d2, f3.children || []);
                d2.return = a2;
                a2 = d2;
                break a;
              } else {
                c(a2, d2);
                break;
              }
              else b(a2, d2);
              d2 = d2.sibling;
            }
            d2 = Sg(f3, a2.mode, h2);
            d2.return = a2;
            a2 = d2;
          }
          return g(a2);
        case Ha:
          return l3 = f3._init, J2(a2, d2, l3(f3._payload), h2);
      }
      if (eb(f3)) return n2(a2, d2, f3, h2);
      if (Ka(f3)) return t2(a2, d2, f3, h2);
      Mg(a2, f3);
    }
    return "string" === typeof f3 && "" !== f3 || "number" === typeof f3 ? (f3 = "" + f3, null !== d2 && 6 === d2.tag ? (c(a2, d2.sibling), d2 = e(d2, f3), d2.return = a2, a2 = d2) : (c(a2, d2), d2 = Qg(f3, a2.mode, h2), d2.return = a2, a2 = d2), g(a2)) : c(a2, d2);
  }
  return J2;
}
var Ug = Og(true), Vg = Og(false), Wg = Uf(null), Xg = null, Yg = null, Zg = null;
function $g() {
  Zg = Yg = Xg = null;
}
function ah(a) {
  var b = Wg.current;
  E(Wg);
  a._currentValue = b;
}
function bh(a, b, c) {
  for (; null !== a; ) {
    var d = a.alternate;
    (a.childLanes & b) !== b ? (a.childLanes |= b, null !== d && (d.childLanes |= b)) : null !== d && (d.childLanes & b) !== b && (d.childLanes |= b);
    if (a === c) break;
    a = a.return;
  }
}
function ch(a, b) {
  Xg = a;
  Zg = Yg = null;
  a = a.dependencies;
  null !== a && null !== a.firstContext && (0 !== (a.lanes & b) && (dh = true), a.firstContext = null);
}
function eh(a) {
  var b = a._currentValue;
  if (Zg !== a) if (a = { context: a, memoizedValue: b, next: null }, null === Yg) {
    if (null === Xg) throw Error(p(308));
    Yg = a;
    Xg.dependencies = { lanes: 0, firstContext: a };
  } else Yg = Yg.next = a;
  return b;
}
var fh = null;
function gh(a) {
  null === fh ? fh = [a] : fh.push(a);
}
function hh(a, b, c, d) {
  var e = b.interleaved;
  null === e ? (c.next = c, gh(b)) : (c.next = e.next, e.next = c);
  b.interleaved = c;
  return ih(a, d);
}
function ih(a, b) {
  a.lanes |= b;
  var c = a.alternate;
  null !== c && (c.lanes |= b);
  c = a;
  for (a = a.return; null !== a; ) a.childLanes |= b, c = a.alternate, null !== c && (c.childLanes |= b), c = a, a = a.return;
  return 3 === c.tag ? c.stateNode : null;
}
var jh = false;
function kh(a) {
  a.updateQueue = { baseState: a.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
}
function lh(a, b) {
  a = a.updateQueue;
  b.updateQueue === a && (b.updateQueue = { baseState: a.baseState, firstBaseUpdate: a.firstBaseUpdate, lastBaseUpdate: a.lastBaseUpdate, shared: a.shared, effects: a.effects });
}
function mh(a, b) {
  return { eventTime: a, lane: b, tag: 0, payload: null, callback: null, next: null };
}
function nh(a, b, c) {
  var d = a.updateQueue;
  if (null === d) return null;
  d = d.shared;
  if (0 !== (K$5 & 2)) {
    var e = d.pending;
    null === e ? b.next = b : (b.next = e.next, e.next = b);
    d.pending = b;
    return ih(a, c);
  }
  e = d.interleaved;
  null === e ? (b.next = b, gh(d)) : (b.next = e.next, e.next = b);
  d.interleaved = b;
  return ih(a, c);
}
function oh(a, b, c) {
  b = b.updateQueue;
  if (null !== b && (b = b.shared, 0 !== (c & 4194240))) {
    var d = b.lanes;
    d &= a.pendingLanes;
    c |= d;
    b.lanes = c;
    Cc(a, c);
  }
}
function ph$1(a, b) {
  var c = a.updateQueue, d = a.alternate;
  if (null !== d && (d = d.updateQueue, c === d)) {
    var e = null, f2 = null;
    c = c.firstBaseUpdate;
    if (null !== c) {
      do {
        var g = { eventTime: c.eventTime, lane: c.lane, tag: c.tag, payload: c.payload, callback: c.callback, next: null };
        null === f2 ? e = f2 = g : f2 = f2.next = g;
        c = c.next;
      } while (null !== c);
      null === f2 ? e = f2 = b : f2 = f2.next = b;
    } else e = f2 = b;
    c = { baseState: d.baseState, firstBaseUpdate: e, lastBaseUpdate: f2, shared: d.shared, effects: d.effects };
    a.updateQueue = c;
    return;
  }
  a = c.lastBaseUpdate;
  null === a ? c.firstBaseUpdate = b : a.next = b;
  c.lastBaseUpdate = b;
}
function qh(a, b, c, d) {
  var e = a.updateQueue;
  jh = false;
  var f2 = e.firstBaseUpdate, g = e.lastBaseUpdate, h = e.shared.pending;
  if (null !== h) {
    e.shared.pending = null;
    var k2 = h, l2 = k2.next;
    k2.next = null;
    null === g ? f2 = l2 : g.next = l2;
    g = k2;
    var m2 = a.alternate;
    null !== m2 && (m2 = m2.updateQueue, h = m2.lastBaseUpdate, h !== g && (null === h ? m2.firstBaseUpdate = l2 : h.next = l2, m2.lastBaseUpdate = k2));
  }
  if (null !== f2) {
    var q2 = e.baseState;
    g = 0;
    m2 = l2 = k2 = null;
    h = f2;
    do {
      var r2 = h.lane, y2 = h.eventTime;
      if ((d & r2) === r2) {
        null !== m2 && (m2 = m2.next = {
          eventTime: y2,
          lane: 0,
          tag: h.tag,
          payload: h.payload,
          callback: h.callback,
          next: null
        });
        a: {
          var n2 = a, t2 = h;
          r2 = b;
          y2 = c;
          switch (t2.tag) {
            case 1:
              n2 = t2.payload;
              if ("function" === typeof n2) {
                q2 = n2.call(y2, q2, r2);
                break a;
              }
              q2 = n2;
              break a;
            case 3:
              n2.flags = n2.flags & -65537 | 128;
            case 0:
              n2 = t2.payload;
              r2 = "function" === typeof n2 ? n2.call(y2, q2, r2) : n2;
              if (null === r2 || void 0 === r2) break a;
              q2 = A({}, q2, r2);
              break a;
            case 2:
              jh = true;
          }
        }
        null !== h.callback && 0 !== h.lane && (a.flags |= 64, r2 = e.effects, null === r2 ? e.effects = [h] : r2.push(h));
      } else y2 = { eventTime: y2, lane: r2, tag: h.tag, payload: h.payload, callback: h.callback, next: null }, null === m2 ? (l2 = m2 = y2, k2 = q2) : m2 = m2.next = y2, g |= r2;
      h = h.next;
      if (null === h) if (h = e.shared.pending, null === h) break;
      else r2 = h, h = r2.next, r2.next = null, e.lastBaseUpdate = r2, e.shared.pending = null;
    } while (1);
    null === m2 && (k2 = q2);
    e.baseState = k2;
    e.firstBaseUpdate = l2;
    e.lastBaseUpdate = m2;
    b = e.shared.interleaved;
    if (null !== b) {
      e = b;
      do
        g |= e.lane, e = e.next;
      while (e !== b);
    } else null === f2 && (e.shared.lanes = 0);
    rh |= g;
    a.lanes = g;
    a.memoizedState = q2;
  }
}
function sh(a, b, c) {
  a = b.effects;
  b.effects = null;
  if (null !== a) for (b = 0; b < a.length; b++) {
    var d = a[b], e = d.callback;
    if (null !== e) {
      d.callback = null;
      d = c;
      if ("function" !== typeof e) throw Error(p(191, e));
      e.call(d);
    }
  }
}
var th$1 = {}, uh = Uf(th$1), vh = Uf(th$1), wh = Uf(th$1);
function xh(a) {
  if (a === th$1) throw Error(p(174));
  return a;
}
function yh(a, b) {
  G(wh, b);
  G(vh, a);
  G(uh, th$1);
  a = b.nodeType;
  switch (a) {
    case 9:
    case 11:
      b = (b = b.documentElement) ? b.namespaceURI : lb(null, "");
      break;
    default:
      a = 8 === a ? b.parentNode : b, b = a.namespaceURI || null, a = a.tagName, b = lb(b, a);
  }
  E(uh);
  G(uh, b);
}
function zh() {
  E(uh);
  E(vh);
  E(wh);
}
function Ah(a) {
  xh(wh.current);
  var b = xh(uh.current);
  var c = lb(b, a.type);
  b !== c && (G(vh, a), G(uh, c));
}
function Bh(a) {
  vh.current === a && (E(uh), E(vh));
}
var L = Uf(0);
function Ch(a) {
  for (var b = a; null !== b; ) {
    if (13 === b.tag) {
      var c = b.memoizedState;
      if (null !== c && (c = c.dehydrated, null === c || "$?" === c.data || "$!" === c.data)) return b;
    } else if (19 === b.tag && void 0 !== b.memoizedProps.revealOrder) {
      if (0 !== (b.flags & 128)) return b;
    } else if (null !== b.child) {
      b.child.return = b;
      b = b.child;
      continue;
    }
    if (b === a) break;
    for (; null === b.sibling; ) {
      if (null === b.return || b.return === a) return null;
      b = b.return;
    }
    b.sibling.return = b.return;
    b = b.sibling;
  }
  return null;
}
var Dh = [];
function Eh() {
  for (var a = 0; a < Dh.length; a++) Dh[a]._workInProgressVersionPrimary = null;
  Dh.length = 0;
}
var Fh = ua.ReactCurrentDispatcher, Gh = ua.ReactCurrentBatchConfig, Hh = 0, M = null, N = null, O = null, Ih = false, Jh = false, Kh = 0, Lh = 0;
function P$1() {
  throw Error(p(321));
}
function Mh(a, b) {
  if (null === b) return false;
  for (var c = 0; c < b.length && c < a.length; c++) if (!He(a[c], b[c])) return false;
  return true;
}
function Nh(a, b, c, d, e, f2) {
  Hh = f2;
  M = b;
  b.memoizedState = null;
  b.updateQueue = null;
  b.lanes = 0;
  Fh.current = null === a || null === a.memoizedState ? Oh : Ph;
  a = c(d, e);
  if (Jh) {
    f2 = 0;
    do {
      Jh = false;
      Kh = 0;
      if (25 <= f2) throw Error(p(301));
      f2 += 1;
      O = N = null;
      b.updateQueue = null;
      Fh.current = Qh;
      a = c(d, e);
    } while (Jh);
  }
  Fh.current = Rh;
  b = null !== N && null !== N.next;
  Hh = 0;
  O = N = M = null;
  Ih = false;
  if (b) throw Error(p(300));
  return a;
}
function Sh() {
  var a = 0 !== Kh;
  Kh = 0;
  return a;
}
function Th() {
  var a = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
  null === O ? M.memoizedState = O = a : O = O.next = a;
  return O;
}
function Uh() {
  if (null === N) {
    var a = M.alternate;
    a = null !== a ? a.memoizedState : null;
  } else a = N.next;
  var b = null === O ? M.memoizedState : O.next;
  if (null !== b) O = b, N = a;
  else {
    if (null === a) throw Error(p(310));
    N = a;
    a = { memoizedState: N.memoizedState, baseState: N.baseState, baseQueue: N.baseQueue, queue: N.queue, next: null };
    null === O ? M.memoizedState = O = a : O = O.next = a;
  }
  return O;
}
function Vh(a, b) {
  return "function" === typeof b ? b(a) : b;
}
function Wh(a) {
  var b = Uh(), c = b.queue;
  if (null === c) throw Error(p(311));
  c.lastRenderedReducer = a;
  var d = N, e = d.baseQueue, f2 = c.pending;
  if (null !== f2) {
    if (null !== e) {
      var g = e.next;
      e.next = f2.next;
      f2.next = g;
    }
    d.baseQueue = e = f2;
    c.pending = null;
  }
  if (null !== e) {
    f2 = e.next;
    d = d.baseState;
    var h = g = null, k2 = null, l2 = f2;
    do {
      var m2 = l2.lane;
      if ((Hh & m2) === m2) null !== k2 && (k2 = k2.next = { lane: 0, action: l2.action, hasEagerState: l2.hasEagerState, eagerState: l2.eagerState, next: null }), d = l2.hasEagerState ? l2.eagerState : a(d, l2.action);
      else {
        var q2 = {
          lane: m2,
          action: l2.action,
          hasEagerState: l2.hasEagerState,
          eagerState: l2.eagerState,
          next: null
        };
        null === k2 ? (h = k2 = q2, g = d) : k2 = k2.next = q2;
        M.lanes |= m2;
        rh |= m2;
      }
      l2 = l2.next;
    } while (null !== l2 && l2 !== f2);
    null === k2 ? g = d : k2.next = h;
    He(d, b.memoizedState) || (dh = true);
    b.memoizedState = d;
    b.baseState = g;
    b.baseQueue = k2;
    c.lastRenderedState = d;
  }
  a = c.interleaved;
  if (null !== a) {
    e = a;
    do
      f2 = e.lane, M.lanes |= f2, rh |= f2, e = e.next;
    while (e !== a);
  } else null === e && (c.lanes = 0);
  return [b.memoizedState, c.dispatch];
}
function Xh(a) {
  var b = Uh(), c = b.queue;
  if (null === c) throw Error(p(311));
  c.lastRenderedReducer = a;
  var d = c.dispatch, e = c.pending, f2 = b.memoizedState;
  if (null !== e) {
    c.pending = null;
    var g = e = e.next;
    do
      f2 = a(f2, g.action), g = g.next;
    while (g !== e);
    He(f2, b.memoizedState) || (dh = true);
    b.memoizedState = f2;
    null === b.baseQueue && (b.baseState = f2);
    c.lastRenderedState = f2;
  }
  return [f2, d];
}
function Yh() {
}
function Zh(a, b) {
  var c = M, d = Uh(), e = b(), f2 = !He(d.memoizedState, e);
  f2 && (d.memoizedState = e, dh = true);
  d = d.queue;
  $h(ai.bind(null, c, d, a), [a]);
  if (d.getSnapshot !== b || f2 || null !== O && O.memoizedState.tag & 1) {
    c.flags |= 2048;
    bi(9, ci.bind(null, c, d, e, b), void 0, null);
    if (null === Q) throw Error(p(349));
    0 !== (Hh & 30) || di(c, b, e);
  }
  return e;
}
function di(a, b, c) {
  a.flags |= 16384;
  a = { getSnapshot: b, value: c };
  b = M.updateQueue;
  null === b ? (b = { lastEffect: null, stores: null }, M.updateQueue = b, b.stores = [a]) : (c = b.stores, null === c ? b.stores = [a] : c.push(a));
}
function ci(a, b, c, d) {
  b.value = c;
  b.getSnapshot = d;
  ei(b) && fi(a);
}
function ai(a, b, c) {
  return c(function() {
    ei(b) && fi(a);
  });
}
function ei(a) {
  var b = a.getSnapshot;
  a = a.value;
  try {
    var c = b();
    return !He(a, c);
  } catch (d) {
    return true;
  }
}
function fi(a) {
  var b = ih(a, 1);
  null !== b && gi(b, a, 1, -1);
}
function hi(a) {
  var b = Th();
  "function" === typeof a && (a = a());
  b.memoizedState = b.baseState = a;
  a = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Vh, lastRenderedState: a };
  b.queue = a;
  a = a.dispatch = ii.bind(null, M, a);
  return [b.memoizedState, a];
}
function bi(a, b, c, d) {
  a = { tag: a, create: b, destroy: c, deps: d, next: null };
  b = M.updateQueue;
  null === b ? (b = { lastEffect: null, stores: null }, M.updateQueue = b, b.lastEffect = a.next = a) : (c = b.lastEffect, null === c ? b.lastEffect = a.next = a : (d = c.next, c.next = a, a.next = d, b.lastEffect = a));
  return a;
}
function ji() {
  return Uh().memoizedState;
}
function ki(a, b, c, d) {
  var e = Th();
  M.flags |= a;
  e.memoizedState = bi(1 | b, c, void 0, void 0 === d ? null : d);
}
function li(a, b, c, d) {
  var e = Uh();
  d = void 0 === d ? null : d;
  var f2 = void 0;
  if (null !== N) {
    var g = N.memoizedState;
    f2 = g.destroy;
    if (null !== d && Mh(d, g.deps)) {
      e.memoizedState = bi(b, c, f2, d);
      return;
    }
  }
  M.flags |= a;
  e.memoizedState = bi(1 | b, c, f2, d);
}
function mi(a, b) {
  return ki(8390656, 8, a, b);
}
function $h(a, b) {
  return li(2048, 8, a, b);
}
function ni(a, b) {
  return li(4, 2, a, b);
}
function oi(a, b) {
  return li(4, 4, a, b);
}
function pi(a, b) {
  if ("function" === typeof b) return a = a(), b(a), function() {
    b(null);
  };
  if (null !== b && void 0 !== b) return a = a(), b.current = a, function() {
    b.current = null;
  };
}
function qi(a, b, c) {
  c = null !== c && void 0 !== c ? c.concat([a]) : null;
  return li(4, 4, pi.bind(null, b, a), c);
}
function ri() {
}
function si(a, b) {
  var c = Uh();
  b = void 0 === b ? null : b;
  var d = c.memoizedState;
  if (null !== d && null !== b && Mh(b, d[1])) return d[0];
  c.memoizedState = [a, b];
  return a;
}
function ti(a, b) {
  var c = Uh();
  b = void 0 === b ? null : b;
  var d = c.memoizedState;
  if (null !== d && null !== b && Mh(b, d[1])) return d[0];
  a = a();
  c.memoizedState = [a, b];
  return a;
}
function ui(a, b, c) {
  if (0 === (Hh & 21)) return a.baseState && (a.baseState = false, dh = true), a.memoizedState = c;
  He(c, b) || (c = yc(), M.lanes |= c, rh |= c, a.baseState = true);
  return b;
}
function vi(a, b) {
  var c = C$1;
  C$1 = 0 !== c && 4 > c ? c : 4;
  a(true);
  var d = Gh.transition;
  Gh.transition = {};
  try {
    a(false), b();
  } finally {
    C$1 = c, Gh.transition = d;
  }
}
function wi() {
  return Uh().memoizedState;
}
function xi(a, b, c) {
  var d = yi(a);
  c = { lane: d, action: c, hasEagerState: false, eagerState: null, next: null };
  if (zi(a)) Ai(b, c);
  else if (c = hh(a, b, c, d), null !== c) {
    var e = R();
    gi(c, a, d, e);
    Bi(c, b, d);
  }
}
function ii(a, b, c) {
  var d = yi(a), e = { lane: d, action: c, hasEagerState: false, eagerState: null, next: null };
  if (zi(a)) Ai(b, e);
  else {
    var f2 = a.alternate;
    if (0 === a.lanes && (null === f2 || 0 === f2.lanes) && (f2 = b.lastRenderedReducer, null !== f2)) try {
      var g = b.lastRenderedState, h = f2(g, c);
      e.hasEagerState = true;
      e.eagerState = h;
      if (He(h, g)) {
        var k2 = b.interleaved;
        null === k2 ? (e.next = e, gh(b)) : (e.next = k2.next, k2.next = e);
        b.interleaved = e;
        return;
      }
    } catch (l2) {
    } finally {
    }
    c = hh(a, b, e, d);
    null !== c && (e = R(), gi(c, a, d, e), Bi(c, b, d));
  }
}
function zi(a) {
  var b = a.alternate;
  return a === M || null !== b && b === M;
}
function Ai(a, b) {
  Jh = Ih = true;
  var c = a.pending;
  null === c ? b.next = b : (b.next = c.next, c.next = b);
  a.pending = b;
}
function Bi(a, b, c) {
  if (0 !== (c & 4194240)) {
    var d = b.lanes;
    d &= a.pendingLanes;
    c |= d;
    b.lanes = c;
    Cc(a, c);
  }
}
var Rh = { readContext: eh, useCallback: P$1, useContext: P$1, useEffect: P$1, useImperativeHandle: P$1, useInsertionEffect: P$1, useLayoutEffect: P$1, useMemo: P$1, useReducer: P$1, useRef: P$1, useState: P$1, useDebugValue: P$1, useDeferredValue: P$1, useTransition: P$1, useMutableSource: P$1, useSyncExternalStore: P$1, useId: P$1, unstable_isNewReconciler: false }, Oh = { readContext: eh, useCallback: function(a, b) {
  Th().memoizedState = [a, void 0 === b ? null : b];
  return a;
}, useContext: eh, useEffect: mi, useImperativeHandle: function(a, b, c) {
  c = null !== c && void 0 !== c ? c.concat([a]) : null;
  return ki(
    4194308,
    4,
    pi.bind(null, b, a),
    c
  );
}, useLayoutEffect: function(a, b) {
  return ki(4194308, 4, a, b);
}, useInsertionEffect: function(a, b) {
  return ki(4, 2, a, b);
}, useMemo: function(a, b) {
  var c = Th();
  b = void 0 === b ? null : b;
  a = a();
  c.memoizedState = [a, b];
  return a;
}, useReducer: function(a, b, c) {
  var d = Th();
  b = void 0 !== c ? c(b) : b;
  d.memoizedState = d.baseState = b;
  a = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: a, lastRenderedState: b };
  d.queue = a;
  a = a.dispatch = xi.bind(null, M, a);
  return [d.memoizedState, a];
}, useRef: function(a) {
  var b = Th();
  a = { current: a };
  return b.memoizedState = a;
}, useState: hi, useDebugValue: ri, useDeferredValue: function(a) {
  return Th().memoizedState = a;
}, useTransition: function() {
  var a = hi(false), b = a[0];
  a = vi.bind(null, a[1]);
  Th().memoizedState = a;
  return [b, a];
}, useMutableSource: function() {
}, useSyncExternalStore: function(a, b, c) {
  var d = M, e = Th();
  if (I) {
    if (void 0 === c) throw Error(p(407));
    c = c();
  } else {
    c = b();
    if (null === Q) throw Error(p(349));
    0 !== (Hh & 30) || di(d, b, c);
  }
  e.memoizedState = c;
  var f2 = { value: c, getSnapshot: b };
  e.queue = f2;
  mi(ai.bind(
    null,
    d,
    f2,
    a
  ), [a]);
  d.flags |= 2048;
  bi(9, ci.bind(null, d, f2, c, b), void 0, null);
  return c;
}, useId: function() {
  var a = Th(), b = Q.identifierPrefix;
  if (I) {
    var c = sg;
    var d = rg;
    c = (d & ~(1 << 32 - oc(d) - 1)).toString(32) + c;
    b = ":" + b + "R" + c;
    c = Kh++;
    0 < c && (b += "H" + c.toString(32));
    b += ":";
  } else c = Lh++, b = ":" + b + "r" + c.toString(32) + ":";
  return a.memoizedState = b;
}, unstable_isNewReconciler: false }, Ph = {
  readContext: eh,
  useCallback: si,
  useContext: eh,
  useEffect: $h,
  useImperativeHandle: qi,
  useInsertionEffect: ni,
  useLayoutEffect: oi,
  useMemo: ti,
  useReducer: Wh,
  useRef: ji,
  useState: function() {
    return Wh(Vh);
  },
  useDebugValue: ri,
  useDeferredValue: function(a) {
    var b = Uh();
    return ui(b, N.memoizedState, a);
  },
  useTransition: function() {
    var a = Wh(Vh)[0], b = Uh().memoizedState;
    return [a, b];
  },
  useMutableSource: Yh,
  useSyncExternalStore: Zh,
  useId: wi,
  unstable_isNewReconciler: false
}, Qh = { readContext: eh, useCallback: si, useContext: eh, useEffect: $h, useImperativeHandle: qi, useInsertionEffect: ni, useLayoutEffect: oi, useMemo: ti, useReducer: Xh, useRef: ji, useState: function() {
  return Xh(Vh);
}, useDebugValue: ri, useDeferredValue: function(a) {
  var b = Uh();
  return null === N ? b.memoizedState = a : ui(b, N.memoizedState, a);
}, useTransition: function() {
  var a = Xh(Vh)[0], b = Uh().memoizedState;
  return [a, b];
}, useMutableSource: Yh, useSyncExternalStore: Zh, useId: wi, unstable_isNewReconciler: false };
function Ci(a, b) {
  if (a && a.defaultProps) {
    b = A({}, b);
    a = a.defaultProps;
    for (var c in a) void 0 === b[c] && (b[c] = a[c]);
    return b;
  }
  return b;
}
function Di(a, b, c, d) {
  b = a.memoizedState;
  c = c(d, b);
  c = null === c || void 0 === c ? b : A({}, b, c);
  a.memoizedState = c;
  0 === a.lanes && (a.updateQueue.baseState = c);
}
var Ei = { isMounted: function(a) {
  return (a = a._reactInternals) ? Vb(a) === a : false;
}, enqueueSetState: function(a, b, c) {
  a = a._reactInternals;
  var d = R(), e = yi(a), f2 = mh(d, e);
  f2.payload = b;
  void 0 !== c && null !== c && (f2.callback = c);
  b = nh(a, f2, e);
  null !== b && (gi(b, a, e, d), oh(b, a, e));
}, enqueueReplaceState: function(a, b, c) {
  a = a._reactInternals;
  var d = R(), e = yi(a), f2 = mh(d, e);
  f2.tag = 1;
  f2.payload = b;
  void 0 !== c && null !== c && (f2.callback = c);
  b = nh(a, f2, e);
  null !== b && (gi(b, a, e, d), oh(b, a, e));
}, enqueueForceUpdate: function(a, b) {
  a = a._reactInternals;
  var c = R(), d = yi(a), e = mh(c, d);
  e.tag = 2;
  void 0 !== b && null !== b && (e.callback = b);
  b = nh(a, e, d);
  null !== b && (gi(b, a, d, c), oh(b, a, d));
} };
function Fi(a, b, c, d, e, f2, g) {
  a = a.stateNode;
  return "function" === typeof a.shouldComponentUpdate ? a.shouldComponentUpdate(d, f2, g) : b.prototype && b.prototype.isPureReactComponent ? !Ie(c, d) || !Ie(e, f2) : true;
}
function Gi(a, b, c) {
  var d = false, e = Vf;
  var f2 = b.contextType;
  "object" === typeof f2 && null !== f2 ? f2 = eh(f2) : (e = Zf(b) ? Xf : H$5.current, d = b.contextTypes, f2 = (d = null !== d && void 0 !== d) ? Yf(a, e) : Vf);
  b = new b(c, f2);
  a.memoizedState = null !== b.state && void 0 !== b.state ? b.state : null;
  b.updater = Ei;
  a.stateNode = b;
  b._reactInternals = a;
  d && (a = a.stateNode, a.__reactInternalMemoizedUnmaskedChildContext = e, a.__reactInternalMemoizedMaskedChildContext = f2);
  return b;
}
function Hi(a, b, c, d) {
  a = b.state;
  "function" === typeof b.componentWillReceiveProps && b.componentWillReceiveProps(c, d);
  "function" === typeof b.UNSAFE_componentWillReceiveProps && b.UNSAFE_componentWillReceiveProps(c, d);
  b.state !== a && Ei.enqueueReplaceState(b, b.state, null);
}
function Ii(a, b, c, d) {
  var e = a.stateNode;
  e.props = c;
  e.state = a.memoizedState;
  e.refs = {};
  kh(a);
  var f2 = b.contextType;
  "object" === typeof f2 && null !== f2 ? e.context = eh(f2) : (f2 = Zf(b) ? Xf : H$5.current, e.context = Yf(a, f2));
  e.state = a.memoizedState;
  f2 = b.getDerivedStateFromProps;
  "function" === typeof f2 && (Di(a, b, f2, c), e.state = a.memoizedState);
  "function" === typeof b.getDerivedStateFromProps || "function" === typeof e.getSnapshotBeforeUpdate || "function" !== typeof e.UNSAFE_componentWillMount && "function" !== typeof e.componentWillMount || (b = e.state, "function" === typeof e.componentWillMount && e.componentWillMount(), "function" === typeof e.UNSAFE_componentWillMount && e.UNSAFE_componentWillMount(), b !== e.state && Ei.enqueueReplaceState(e, e.state, null), qh(a, c, e, d), e.state = a.memoizedState);
  "function" === typeof e.componentDidMount && (a.flags |= 4194308);
}
function Ji(a, b) {
  try {
    var c = "", d = b;
    do
      c += Pa(d), d = d.return;
    while (d);
    var e = c;
  } catch (f2) {
    e = "\nError generating stack: " + f2.message + "\n" + f2.stack;
  }
  return { value: a, source: b, stack: e, digest: null };
}
function Ki(a, b, c) {
  return { value: a, source: null, stack: null != c ? c : null, digest: null != b ? b : null };
}
function Li(a, b) {
  try {
    console.error(b.value);
  } catch (c) {
    setTimeout(function() {
      throw c;
    });
  }
}
var Mi = "function" === typeof WeakMap ? WeakMap : Map;
function Ni(a, b, c) {
  c = mh(-1, c);
  c.tag = 3;
  c.payload = { element: null };
  var d = b.value;
  c.callback = function() {
    Oi || (Oi = true, Pi = d);
    Li(a, b);
  };
  return c;
}
function Qi(a, b, c) {
  c = mh(-1, c);
  c.tag = 3;
  var d = a.type.getDerivedStateFromError;
  if ("function" === typeof d) {
    var e = b.value;
    c.payload = function() {
      return d(e);
    };
    c.callback = function() {
      Li(a, b);
    };
  }
  var f2 = a.stateNode;
  null !== f2 && "function" === typeof f2.componentDidCatch && (c.callback = function() {
    Li(a, b);
    "function" !== typeof d && (null === Ri ? Ri = /* @__PURE__ */ new Set([this]) : Ri.add(this));
    var c2 = b.stack;
    this.componentDidCatch(b.value, { componentStack: null !== c2 ? c2 : "" });
  });
  return c;
}
function Si(a, b, c) {
  var d = a.pingCache;
  if (null === d) {
    d = a.pingCache = new Mi();
    var e = /* @__PURE__ */ new Set();
    d.set(b, e);
  } else e = d.get(b), void 0 === e && (e = /* @__PURE__ */ new Set(), d.set(b, e));
  e.has(c) || (e.add(c), a = Ti.bind(null, a, b, c), b.then(a, a));
}
function Ui(a) {
  do {
    var b;
    if (b = 13 === a.tag) b = a.memoizedState, b = null !== b ? null !== b.dehydrated ? true : false : true;
    if (b) return a;
    a = a.return;
  } while (null !== a);
  return null;
}
function Vi(a, b, c, d, e) {
  if (0 === (a.mode & 1)) return a === b ? a.flags |= 65536 : (a.flags |= 128, c.flags |= 131072, c.flags &= -52805, 1 === c.tag && (null === c.alternate ? c.tag = 17 : (b = mh(-1, 1), b.tag = 2, nh(c, b, 1))), c.lanes |= 1), a;
  a.flags |= 65536;
  a.lanes = e;
  return a;
}
var Wi = ua.ReactCurrentOwner, dh = false;
function Xi(a, b, c, d) {
  b.child = null === a ? Vg(b, null, c, d) : Ug(b, a.child, c, d);
}
function Yi(a, b, c, d, e) {
  c = c.render;
  var f2 = b.ref;
  ch(b, e);
  d = Nh(a, b, c, d, f2, e);
  c = Sh();
  if (null !== a && !dh) return b.updateQueue = a.updateQueue, b.flags &= -2053, a.lanes &= ~e, Zi(a, b, e);
  I && c && vg(b);
  b.flags |= 1;
  Xi(a, b, d, e);
  return b.child;
}
function $i(a, b, c, d, e) {
  if (null === a) {
    var f2 = c.type;
    if ("function" === typeof f2 && !aj(f2) && void 0 === f2.defaultProps && null === c.compare && void 0 === c.defaultProps) return b.tag = 15, b.type = f2, bj(a, b, f2, d, e);
    a = Rg(c.type, null, d, b, b.mode, e);
    a.ref = b.ref;
    a.return = b;
    return b.child = a;
  }
  f2 = a.child;
  if (0 === (a.lanes & e)) {
    var g = f2.memoizedProps;
    c = c.compare;
    c = null !== c ? c : Ie;
    if (c(g, d) && a.ref === b.ref) return Zi(a, b, e);
  }
  b.flags |= 1;
  a = Pg(f2, d);
  a.ref = b.ref;
  a.return = b;
  return b.child = a;
}
function bj(a, b, c, d, e) {
  if (null !== a) {
    var f2 = a.memoizedProps;
    if (Ie(f2, d) && a.ref === b.ref) if (dh = false, b.pendingProps = d = f2, 0 !== (a.lanes & e)) 0 !== (a.flags & 131072) && (dh = true);
    else return b.lanes = a.lanes, Zi(a, b, e);
  }
  return cj(a, b, c, d, e);
}
function dj(a, b, c) {
  var d = b.pendingProps, e = d.children, f2 = null !== a ? a.memoizedState : null;
  if ("hidden" === d.mode) if (0 === (b.mode & 1)) b.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, G(ej, fj), fj |= c;
  else {
    if (0 === (c & 1073741824)) return a = null !== f2 ? f2.baseLanes | c : c, b.lanes = b.childLanes = 1073741824, b.memoizedState = { baseLanes: a, cachePool: null, transitions: null }, b.updateQueue = null, G(ej, fj), fj |= a, null;
    b.memoizedState = { baseLanes: 0, cachePool: null, transitions: null };
    d = null !== f2 ? f2.baseLanes : c;
    G(ej, fj);
    fj |= d;
  }
  else null !== f2 ? (d = f2.baseLanes | c, b.memoizedState = null) : d = c, G(ej, fj), fj |= d;
  Xi(a, b, e, c);
  return b.child;
}
function gj(a, b) {
  var c = b.ref;
  if (null === a && null !== c || null !== a && a.ref !== c) b.flags |= 512, b.flags |= 2097152;
}
function cj(a, b, c, d, e) {
  var f2 = Zf(c) ? Xf : H$5.current;
  f2 = Yf(b, f2);
  ch(b, e);
  c = Nh(a, b, c, d, f2, e);
  d = Sh();
  if (null !== a && !dh) return b.updateQueue = a.updateQueue, b.flags &= -2053, a.lanes &= ~e, Zi(a, b, e);
  I && d && vg(b);
  b.flags |= 1;
  Xi(a, b, c, e);
  return b.child;
}
function hj(a, b, c, d, e) {
  if (Zf(c)) {
    var f2 = true;
    cg(b);
  } else f2 = false;
  ch(b, e);
  if (null === b.stateNode) ij(a, b), Gi(b, c, d), Ii(b, c, d, e), d = true;
  else if (null === a) {
    var g = b.stateNode, h = b.memoizedProps;
    g.props = h;
    var k2 = g.context, l2 = c.contextType;
    "object" === typeof l2 && null !== l2 ? l2 = eh(l2) : (l2 = Zf(c) ? Xf : H$5.current, l2 = Yf(b, l2));
    var m2 = c.getDerivedStateFromProps, q2 = "function" === typeof m2 || "function" === typeof g.getSnapshotBeforeUpdate;
    q2 || "function" !== typeof g.UNSAFE_componentWillReceiveProps && "function" !== typeof g.componentWillReceiveProps || (h !== d || k2 !== l2) && Hi(b, g, d, l2);
    jh = false;
    var r2 = b.memoizedState;
    g.state = r2;
    qh(b, d, g, e);
    k2 = b.memoizedState;
    h !== d || r2 !== k2 || Wf.current || jh ? ("function" === typeof m2 && (Di(b, c, m2, d), k2 = b.memoizedState), (h = jh || Fi(b, c, h, d, r2, k2, l2)) ? (q2 || "function" !== typeof g.UNSAFE_componentWillMount && "function" !== typeof g.componentWillMount || ("function" === typeof g.componentWillMount && g.componentWillMount(), "function" === typeof g.UNSAFE_componentWillMount && g.UNSAFE_componentWillMount()), "function" === typeof g.componentDidMount && (b.flags |= 4194308)) : ("function" === typeof g.componentDidMount && (b.flags |= 4194308), b.memoizedProps = d, b.memoizedState = k2), g.props = d, g.state = k2, g.context = l2, d = h) : ("function" === typeof g.componentDidMount && (b.flags |= 4194308), d = false);
  } else {
    g = b.stateNode;
    lh(a, b);
    h = b.memoizedProps;
    l2 = b.type === b.elementType ? h : Ci(b.type, h);
    g.props = l2;
    q2 = b.pendingProps;
    r2 = g.context;
    k2 = c.contextType;
    "object" === typeof k2 && null !== k2 ? k2 = eh(k2) : (k2 = Zf(c) ? Xf : H$5.current, k2 = Yf(b, k2));
    var y2 = c.getDerivedStateFromProps;
    (m2 = "function" === typeof y2 || "function" === typeof g.getSnapshotBeforeUpdate) || "function" !== typeof g.UNSAFE_componentWillReceiveProps && "function" !== typeof g.componentWillReceiveProps || (h !== q2 || r2 !== k2) && Hi(b, g, d, k2);
    jh = false;
    r2 = b.memoizedState;
    g.state = r2;
    qh(b, d, g, e);
    var n2 = b.memoizedState;
    h !== q2 || r2 !== n2 || Wf.current || jh ? ("function" === typeof y2 && (Di(b, c, y2, d), n2 = b.memoizedState), (l2 = jh || Fi(b, c, l2, d, r2, n2, k2) || false) ? (m2 || "function" !== typeof g.UNSAFE_componentWillUpdate && "function" !== typeof g.componentWillUpdate || ("function" === typeof g.componentWillUpdate && g.componentWillUpdate(d, n2, k2), "function" === typeof g.UNSAFE_componentWillUpdate && g.UNSAFE_componentWillUpdate(d, n2, k2)), "function" === typeof g.componentDidUpdate && (b.flags |= 4), "function" === typeof g.getSnapshotBeforeUpdate && (b.flags |= 1024)) : ("function" !== typeof g.componentDidUpdate || h === a.memoizedProps && r2 === a.memoizedState || (b.flags |= 4), "function" !== typeof g.getSnapshotBeforeUpdate || h === a.memoizedProps && r2 === a.memoizedState || (b.flags |= 1024), b.memoizedProps = d, b.memoizedState = n2), g.props = d, g.state = n2, g.context = k2, d = l2) : ("function" !== typeof g.componentDidUpdate || h === a.memoizedProps && r2 === a.memoizedState || (b.flags |= 4), "function" !== typeof g.getSnapshotBeforeUpdate || h === a.memoizedProps && r2 === a.memoizedState || (b.flags |= 1024), d = false);
  }
  return jj(a, b, c, d, f2, e);
}
function jj(a, b, c, d, e, f2) {
  gj(a, b);
  var g = 0 !== (b.flags & 128);
  if (!d && !g) return e && dg(b, c, false), Zi(a, b, f2);
  d = b.stateNode;
  Wi.current = b;
  var h = g && "function" !== typeof c.getDerivedStateFromError ? null : d.render();
  b.flags |= 1;
  null !== a && g ? (b.child = Ug(b, a.child, null, f2), b.child = Ug(b, null, h, f2)) : Xi(a, b, h, f2);
  b.memoizedState = d.state;
  e && dg(b, c, true);
  return b.child;
}
function kj(a) {
  var b = a.stateNode;
  b.pendingContext ? ag(a, b.pendingContext, b.pendingContext !== b.context) : b.context && ag(a, b.context, false);
  yh(a, b.containerInfo);
}
function lj(a, b, c, d, e) {
  Ig();
  Jg(e);
  b.flags |= 256;
  Xi(a, b, c, d);
  return b.child;
}
var mj = { dehydrated: null, treeContext: null, retryLane: 0 };
function nj(a) {
  return { baseLanes: a, cachePool: null, transitions: null };
}
function oj(a, b, c) {
  var d = b.pendingProps, e = L.current, f2 = false, g = 0 !== (b.flags & 128), h;
  (h = g) || (h = null !== a && null === a.memoizedState ? false : 0 !== (e & 2));
  if (h) f2 = true, b.flags &= -129;
  else if (null === a || null !== a.memoizedState) e |= 1;
  G(L, e & 1);
  if (null === a) {
    Eg(b);
    a = b.memoizedState;
    if (null !== a && (a = a.dehydrated, null !== a)) return 0 === (b.mode & 1) ? b.lanes = 1 : "$!" === a.data ? b.lanes = 8 : b.lanes = 1073741824, null;
    g = d.children;
    a = d.fallback;
    return f2 ? (d = b.mode, f2 = b.child, g = { mode: "hidden", children: g }, 0 === (d & 1) && null !== f2 ? (f2.childLanes = 0, f2.pendingProps = g) : f2 = pj(g, d, 0, null), a = Tg(a, d, c, null), f2.return = b, a.return = b, f2.sibling = a, b.child = f2, b.child.memoizedState = nj(c), b.memoizedState = mj, a) : qj(b, g);
  }
  e = a.memoizedState;
  if (null !== e && (h = e.dehydrated, null !== h)) return rj(a, b, g, d, h, e, c);
  if (f2) {
    f2 = d.fallback;
    g = b.mode;
    e = a.child;
    h = e.sibling;
    var k2 = { mode: "hidden", children: d.children };
    0 === (g & 1) && b.child !== e ? (d = b.child, d.childLanes = 0, d.pendingProps = k2, b.deletions = null) : (d = Pg(e, k2), d.subtreeFlags = e.subtreeFlags & 14680064);
    null !== h ? f2 = Pg(h, f2) : (f2 = Tg(f2, g, c, null), f2.flags |= 2);
    f2.return = b;
    d.return = b;
    d.sibling = f2;
    b.child = d;
    d = f2;
    f2 = b.child;
    g = a.child.memoizedState;
    g = null === g ? nj(c) : { baseLanes: g.baseLanes | c, cachePool: null, transitions: g.transitions };
    f2.memoizedState = g;
    f2.childLanes = a.childLanes & ~c;
    b.memoizedState = mj;
    return d;
  }
  f2 = a.child;
  a = f2.sibling;
  d = Pg(f2, { mode: "visible", children: d.children });
  0 === (b.mode & 1) && (d.lanes = c);
  d.return = b;
  d.sibling = null;
  null !== a && (c = b.deletions, null === c ? (b.deletions = [a], b.flags |= 16) : c.push(a));
  b.child = d;
  b.memoizedState = null;
  return d;
}
function qj(a, b) {
  b = pj({ mode: "visible", children: b }, a.mode, 0, null);
  b.return = a;
  return a.child = b;
}
function sj(a, b, c, d) {
  null !== d && Jg(d);
  Ug(b, a.child, null, c);
  a = qj(b, b.pendingProps.children);
  a.flags |= 2;
  b.memoizedState = null;
  return a;
}
function rj(a, b, c, d, e, f2, g) {
  if (c) {
    if (b.flags & 256) return b.flags &= -257, d = Ki(Error(p(422))), sj(a, b, g, d);
    if (null !== b.memoizedState) return b.child = a.child, b.flags |= 128, null;
    f2 = d.fallback;
    e = b.mode;
    d = pj({ mode: "visible", children: d.children }, e, 0, null);
    f2 = Tg(f2, e, g, null);
    f2.flags |= 2;
    d.return = b;
    f2.return = b;
    d.sibling = f2;
    b.child = d;
    0 !== (b.mode & 1) && Ug(b, a.child, null, g);
    b.child.memoizedState = nj(g);
    b.memoizedState = mj;
    return f2;
  }
  if (0 === (b.mode & 1)) return sj(a, b, g, null);
  if ("$!" === e.data) {
    d = e.nextSibling && e.nextSibling.dataset;
    if (d) var h = d.dgst;
    d = h;
    f2 = Error(p(419));
    d = Ki(f2, d, void 0);
    return sj(a, b, g, d);
  }
  h = 0 !== (g & a.childLanes);
  if (dh || h) {
    d = Q;
    if (null !== d) {
      switch (g & -g) {
        case 4:
          e = 2;
          break;
        case 16:
          e = 8;
          break;
        case 64:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
        case 67108864:
          e = 32;
          break;
        case 536870912:
          e = 268435456;
          break;
        default:
          e = 0;
      }
      e = 0 !== (e & (d.suspendedLanes | g)) ? 0 : e;
      0 !== e && e !== f2.retryLane && (f2.retryLane = e, ih(a, e), gi(d, a, e, -1));
    }
    tj();
    d = Ki(Error(p(421)));
    return sj(a, b, g, d);
  }
  if ("$?" === e.data) return b.flags |= 128, b.child = a.child, b = uj.bind(null, a), e._reactRetry = b, null;
  a = f2.treeContext;
  yg = Lf(e.nextSibling);
  xg = b;
  I = true;
  zg = null;
  null !== a && (og[pg++] = rg, og[pg++] = sg, og[pg++] = qg, rg = a.id, sg = a.overflow, qg = b);
  b = qj(b, d.children);
  b.flags |= 4096;
  return b;
}
function vj(a, b, c) {
  a.lanes |= b;
  var d = a.alternate;
  null !== d && (d.lanes |= b);
  bh(a.return, b, c);
}
function wj(a, b, c, d, e) {
  var f2 = a.memoizedState;
  null === f2 ? a.memoizedState = { isBackwards: b, rendering: null, renderingStartTime: 0, last: d, tail: c, tailMode: e } : (f2.isBackwards = b, f2.rendering = null, f2.renderingStartTime = 0, f2.last = d, f2.tail = c, f2.tailMode = e);
}
function xj(a, b, c) {
  var d = b.pendingProps, e = d.revealOrder, f2 = d.tail;
  Xi(a, b, d.children, c);
  d = L.current;
  if (0 !== (d & 2)) d = d & 1 | 2, b.flags |= 128;
  else {
    if (null !== a && 0 !== (a.flags & 128)) a: for (a = b.child; null !== a; ) {
      if (13 === a.tag) null !== a.memoizedState && vj(a, c, b);
      else if (19 === a.tag) vj(a, c, b);
      else if (null !== a.child) {
        a.child.return = a;
        a = a.child;
        continue;
      }
      if (a === b) break a;
      for (; null === a.sibling; ) {
        if (null === a.return || a.return === b) break a;
        a = a.return;
      }
      a.sibling.return = a.return;
      a = a.sibling;
    }
    d &= 1;
  }
  G(L, d);
  if (0 === (b.mode & 1)) b.memoizedState = null;
  else switch (e) {
    case "forwards":
      c = b.child;
      for (e = null; null !== c; ) a = c.alternate, null !== a && null === Ch(a) && (e = c), c = c.sibling;
      c = e;
      null === c ? (e = b.child, b.child = null) : (e = c.sibling, c.sibling = null);
      wj(b, false, e, c, f2);
      break;
    case "backwards":
      c = null;
      e = b.child;
      for (b.child = null; null !== e; ) {
        a = e.alternate;
        if (null !== a && null === Ch(a)) {
          b.child = e;
          break;
        }
        a = e.sibling;
        e.sibling = c;
        c = e;
        e = a;
      }
      wj(b, true, c, null, f2);
      break;
    case "together":
      wj(b, false, null, null, void 0);
      break;
    default:
      b.memoizedState = null;
  }
  return b.child;
}
function ij(a, b) {
  0 === (b.mode & 1) && null !== a && (a.alternate = null, b.alternate = null, b.flags |= 2);
}
function Zi(a, b, c) {
  null !== a && (b.dependencies = a.dependencies);
  rh |= b.lanes;
  if (0 === (c & b.childLanes)) return null;
  if (null !== a && b.child !== a.child) throw Error(p(153));
  if (null !== b.child) {
    a = b.child;
    c = Pg(a, a.pendingProps);
    b.child = c;
    for (c.return = b; null !== a.sibling; ) a = a.sibling, c = c.sibling = Pg(a, a.pendingProps), c.return = b;
    c.sibling = null;
  }
  return b.child;
}
function yj(a, b, c) {
  switch (b.tag) {
    case 3:
      kj(b);
      Ig();
      break;
    case 5:
      Ah(b);
      break;
    case 1:
      Zf(b.type) && cg(b);
      break;
    case 4:
      yh(b, b.stateNode.containerInfo);
      break;
    case 10:
      var d = b.type._context, e = b.memoizedProps.value;
      G(Wg, d._currentValue);
      d._currentValue = e;
      break;
    case 13:
      d = b.memoizedState;
      if (null !== d) {
        if (null !== d.dehydrated) return G(L, L.current & 1), b.flags |= 128, null;
        if (0 !== (c & b.child.childLanes)) return oj(a, b, c);
        G(L, L.current & 1);
        a = Zi(a, b, c);
        return null !== a ? a.sibling : null;
      }
      G(L, L.current & 1);
      break;
    case 19:
      d = 0 !== (c & b.childLanes);
      if (0 !== (a.flags & 128)) {
        if (d) return xj(a, b, c);
        b.flags |= 128;
      }
      e = b.memoizedState;
      null !== e && (e.rendering = null, e.tail = null, e.lastEffect = null);
      G(L, L.current);
      if (d) break;
      else return null;
    case 22:
    case 23:
      return b.lanes = 0, dj(a, b, c);
  }
  return Zi(a, b, c);
}
var zj, Aj, Bj, Cj;
zj = function(a, b) {
  for (var c = b.child; null !== c; ) {
    if (5 === c.tag || 6 === c.tag) a.appendChild(c.stateNode);
    else if (4 !== c.tag && null !== c.child) {
      c.child.return = c;
      c = c.child;
      continue;
    }
    if (c === b) break;
    for (; null === c.sibling; ) {
      if (null === c.return || c.return === b) return;
      c = c.return;
    }
    c.sibling.return = c.return;
    c = c.sibling;
  }
};
Aj = function() {
};
Bj = function(a, b, c, d) {
  var e = a.memoizedProps;
  if (e !== d) {
    a = b.stateNode;
    xh(uh.current);
    var f2 = null;
    switch (c) {
      case "input":
        e = Ya(a, e);
        d = Ya(a, d);
        f2 = [];
        break;
      case "select":
        e = A({}, e, { value: void 0 });
        d = A({}, d, { value: void 0 });
        f2 = [];
        break;
      case "textarea":
        e = gb(a, e);
        d = gb(a, d);
        f2 = [];
        break;
      default:
        "function" !== typeof e.onClick && "function" === typeof d.onClick && (a.onclick = Bf);
    }
    ub(c, d);
    var g;
    c = null;
    for (l2 in e) if (!d.hasOwnProperty(l2) && e.hasOwnProperty(l2) && null != e[l2]) if ("style" === l2) {
      var h = e[l2];
      for (g in h) h.hasOwnProperty(g) && (c || (c = {}), c[g] = "");
    } else "dangerouslySetInnerHTML" !== l2 && "children" !== l2 && "suppressContentEditableWarning" !== l2 && "suppressHydrationWarning" !== l2 && "autoFocus" !== l2 && (ea.hasOwnProperty(l2) ? f2 || (f2 = []) : (f2 = f2 || []).push(l2, null));
    for (l2 in d) {
      var k2 = d[l2];
      h = null != e ? e[l2] : void 0;
      if (d.hasOwnProperty(l2) && k2 !== h && (null != k2 || null != h)) if ("style" === l2) if (h) {
        for (g in h) !h.hasOwnProperty(g) || k2 && k2.hasOwnProperty(g) || (c || (c = {}), c[g] = "");
        for (g in k2) k2.hasOwnProperty(g) && h[g] !== k2[g] && (c || (c = {}), c[g] = k2[g]);
      } else c || (f2 || (f2 = []), f2.push(
        l2,
        c
      )), c = k2;
      else "dangerouslySetInnerHTML" === l2 ? (k2 = k2 ? k2.__html : void 0, h = h ? h.__html : void 0, null != k2 && h !== k2 && (f2 = f2 || []).push(l2, k2)) : "children" === l2 ? "string" !== typeof k2 && "number" !== typeof k2 || (f2 = f2 || []).push(l2, "" + k2) : "suppressContentEditableWarning" !== l2 && "suppressHydrationWarning" !== l2 && (ea.hasOwnProperty(l2) ? (null != k2 && "onScroll" === l2 && D("scroll", a), f2 || h === k2 || (f2 = [])) : (f2 = f2 || []).push(l2, k2));
    }
    c && (f2 = f2 || []).push("style", c);
    var l2 = f2;
    if (b.updateQueue = l2) b.flags |= 4;
  }
};
Cj = function(a, b, c, d) {
  c !== d && (b.flags |= 4);
};
function Dj(a, b) {
  if (!I) switch (a.tailMode) {
    case "hidden":
      b = a.tail;
      for (var c = null; null !== b; ) null !== b.alternate && (c = b), b = b.sibling;
      null === c ? a.tail = null : c.sibling = null;
      break;
    case "collapsed":
      c = a.tail;
      for (var d = null; null !== c; ) null !== c.alternate && (d = c), c = c.sibling;
      null === d ? b || null === a.tail ? a.tail = null : a.tail.sibling = null : d.sibling = null;
  }
}
function S(a) {
  var b = null !== a.alternate && a.alternate.child === a.child, c = 0, d = 0;
  if (b) for (var e = a.child; null !== e; ) c |= e.lanes | e.childLanes, d |= e.subtreeFlags & 14680064, d |= e.flags & 14680064, e.return = a, e = e.sibling;
  else for (e = a.child; null !== e; ) c |= e.lanes | e.childLanes, d |= e.subtreeFlags, d |= e.flags, e.return = a, e = e.sibling;
  a.subtreeFlags |= d;
  a.childLanes = c;
  return b;
}
function Ej(a, b, c) {
  var d = b.pendingProps;
  wg(b);
  switch (b.tag) {
    case 2:
    case 16:
    case 15:
    case 0:
    case 11:
    case 7:
    case 8:
    case 12:
    case 9:
    case 14:
      return S(b), null;
    case 1:
      return Zf(b.type) && $f(), S(b), null;
    case 3:
      d = b.stateNode;
      zh();
      E(Wf);
      E(H$5);
      Eh();
      d.pendingContext && (d.context = d.pendingContext, d.pendingContext = null);
      if (null === a || null === a.child) Gg(b) ? b.flags |= 4 : null === a || a.memoizedState.isDehydrated && 0 === (b.flags & 256) || (b.flags |= 1024, null !== zg && (Fj(zg), zg = null));
      Aj(a, b);
      S(b);
      return null;
    case 5:
      Bh(b);
      var e = xh(wh.current);
      c = b.type;
      if (null !== a && null != b.stateNode) Bj(a, b, c, d, e), a.ref !== b.ref && (b.flags |= 512, b.flags |= 2097152);
      else {
        if (!d) {
          if (null === b.stateNode) throw Error(p(166));
          S(b);
          return null;
        }
        a = xh(uh.current);
        if (Gg(b)) {
          d = b.stateNode;
          c = b.type;
          var f2 = b.memoizedProps;
          d[Of] = b;
          d[Pf] = f2;
          a = 0 !== (b.mode & 1);
          switch (c) {
            case "dialog":
              D("cancel", d);
              D("close", d);
              break;
            case "iframe":
            case "object":
            case "embed":
              D("load", d);
              break;
            case "video":
            case "audio":
              for (e = 0; e < lf.length; e++) D(lf[e], d);
              break;
            case "source":
              D("error", d);
              break;
            case "img":
            case "image":
            case "link":
              D(
                "error",
                d
              );
              D("load", d);
              break;
            case "details":
              D("toggle", d);
              break;
            case "input":
              Za(d, f2);
              D("invalid", d);
              break;
            case "select":
              d._wrapperState = { wasMultiple: !!f2.multiple };
              D("invalid", d);
              break;
            case "textarea":
              hb(d, f2), D("invalid", d);
          }
          ub(c, f2);
          e = null;
          for (var g in f2) if (f2.hasOwnProperty(g)) {
            var h = f2[g];
            "children" === g ? "string" === typeof h ? d.textContent !== h && (true !== f2.suppressHydrationWarning && Af(d.textContent, h, a), e = ["children", h]) : "number" === typeof h && d.textContent !== "" + h && (true !== f2.suppressHydrationWarning && Af(
              d.textContent,
              h,
              a
            ), e = ["children", "" + h]) : ea.hasOwnProperty(g) && null != h && "onScroll" === g && D("scroll", d);
          }
          switch (c) {
            case "input":
              Va(d);
              db(d, f2, true);
              break;
            case "textarea":
              Va(d);
              jb(d);
              break;
            case "select":
            case "option":
              break;
            default:
              "function" === typeof f2.onClick && (d.onclick = Bf);
          }
          d = e;
          b.updateQueue = d;
          null !== d && (b.flags |= 4);
        } else {
          g = 9 === e.nodeType ? e : e.ownerDocument;
          "http://www.w3.org/1999/xhtml" === a && (a = kb(c));
          "http://www.w3.org/1999/xhtml" === a ? "script" === c ? (a = g.createElement("div"), a.innerHTML = "<script><\/script>", a = a.removeChild(a.firstChild)) : "string" === typeof d.is ? a = g.createElement(c, { is: d.is }) : (a = g.createElement(c), "select" === c && (g = a, d.multiple ? g.multiple = true : d.size && (g.size = d.size))) : a = g.createElementNS(a, c);
          a[Of] = b;
          a[Pf] = d;
          zj(a, b, false, false);
          b.stateNode = a;
          a: {
            g = vb(c, d);
            switch (c) {
              case "dialog":
                D("cancel", a);
                D("close", a);
                e = d;
                break;
              case "iframe":
              case "object":
              case "embed":
                D("load", a);
                e = d;
                break;
              case "video":
              case "audio":
                for (e = 0; e < lf.length; e++) D(lf[e], a);
                e = d;
                break;
              case "source":
                D("error", a);
                e = d;
                break;
              case "img":
              case "image":
              case "link":
                D(
                  "error",
                  a
                );
                D("load", a);
                e = d;
                break;
              case "details":
                D("toggle", a);
                e = d;
                break;
              case "input":
                Za(a, d);
                e = Ya(a, d);
                D("invalid", a);
                break;
              case "option":
                e = d;
                break;
              case "select":
                a._wrapperState = { wasMultiple: !!d.multiple };
                e = A({}, d, { value: void 0 });
                D("invalid", a);
                break;
              case "textarea":
                hb(a, d);
                e = gb(a, d);
                D("invalid", a);
                break;
              default:
                e = d;
            }
            ub(c, e);
            h = e;
            for (f2 in h) if (h.hasOwnProperty(f2)) {
              var k2 = h[f2];
              "style" === f2 ? sb(a, k2) : "dangerouslySetInnerHTML" === f2 ? (k2 = k2 ? k2.__html : void 0, null != k2 && nb(a, k2)) : "children" === f2 ? "string" === typeof k2 ? ("textarea" !== c || "" !== k2) && ob(a, k2) : "number" === typeof k2 && ob(a, "" + k2) : "suppressContentEditableWarning" !== f2 && "suppressHydrationWarning" !== f2 && "autoFocus" !== f2 && (ea.hasOwnProperty(f2) ? null != k2 && "onScroll" === f2 && D("scroll", a) : null != k2 && ta(a, f2, k2, g));
            }
            switch (c) {
              case "input":
                Va(a);
                db(a, d, false);
                break;
              case "textarea":
                Va(a);
                jb(a);
                break;
              case "option":
                null != d.value && a.setAttribute("value", "" + Sa(d.value));
                break;
              case "select":
                a.multiple = !!d.multiple;
                f2 = d.value;
                null != f2 ? fb(a, !!d.multiple, f2, false) : null != d.defaultValue && fb(
                  a,
                  !!d.multiple,
                  d.defaultValue,
                  true
                );
                break;
              default:
                "function" === typeof e.onClick && (a.onclick = Bf);
            }
            switch (c) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                d = !!d.autoFocus;
                break a;
              case "img":
                d = true;
                break a;
              default:
                d = false;
            }
          }
          d && (b.flags |= 4);
        }
        null !== b.ref && (b.flags |= 512, b.flags |= 2097152);
      }
      S(b);
      return null;
    case 6:
      if (a && null != b.stateNode) Cj(a, b, a.memoizedProps, d);
      else {
        if ("string" !== typeof d && null === b.stateNode) throw Error(p(166));
        c = xh(wh.current);
        xh(uh.current);
        if (Gg(b)) {
          d = b.stateNode;
          c = b.memoizedProps;
          d[Of] = b;
          if (f2 = d.nodeValue !== c) {
            if (a = xg, null !== a) switch (a.tag) {
              case 3:
                Af(d.nodeValue, c, 0 !== (a.mode & 1));
                break;
              case 5:
                true !== a.memoizedProps.suppressHydrationWarning && Af(d.nodeValue, c, 0 !== (a.mode & 1));
            }
          }
          f2 && (b.flags |= 4);
        } else d = (9 === c.nodeType ? c : c.ownerDocument).createTextNode(d), d[Of] = b, b.stateNode = d;
      }
      S(b);
      return null;
    case 13:
      E(L);
      d = b.memoizedState;
      if (null === a || null !== a.memoizedState && null !== a.memoizedState.dehydrated) {
        if (I && null !== yg && 0 !== (b.mode & 1) && 0 === (b.flags & 128)) Hg(), Ig(), b.flags |= 98560, f2 = false;
        else if (f2 = Gg(b), null !== d && null !== d.dehydrated) {
          if (null === a) {
            if (!f2) throw Error(p(318));
            f2 = b.memoizedState;
            f2 = null !== f2 ? f2.dehydrated : null;
            if (!f2) throw Error(p(317));
            f2[Of] = b;
          } else Ig(), 0 === (b.flags & 128) && (b.memoizedState = null), b.flags |= 4;
          S(b);
          f2 = false;
        } else null !== zg && (Fj(zg), zg = null), f2 = true;
        if (!f2) return b.flags & 65536 ? b : null;
      }
      if (0 !== (b.flags & 128)) return b.lanes = c, b;
      d = null !== d;
      d !== (null !== a && null !== a.memoizedState) && d && (b.child.flags |= 8192, 0 !== (b.mode & 1) && (null === a || 0 !== (L.current & 1) ? 0 === T && (T = 3) : tj()));
      null !== b.updateQueue && (b.flags |= 4);
      S(b);
      return null;
    case 4:
      return zh(), Aj(a, b), null === a && sf(b.stateNode.containerInfo), S(b), null;
    case 10:
      return ah(b.type._context), S(b), null;
    case 17:
      return Zf(b.type) && $f(), S(b), null;
    case 19:
      E(L);
      f2 = b.memoizedState;
      if (null === f2) return S(b), null;
      d = 0 !== (b.flags & 128);
      g = f2.rendering;
      if (null === g) if (d) Dj(f2, false);
      else {
        if (0 !== T || null !== a && 0 !== (a.flags & 128)) for (a = b.child; null !== a; ) {
          g = Ch(a);
          if (null !== g) {
            b.flags |= 128;
            Dj(f2, false);
            d = g.updateQueue;
            null !== d && (b.updateQueue = d, b.flags |= 4);
            b.subtreeFlags = 0;
            d = c;
            for (c = b.child; null !== c; ) f2 = c, a = d, f2.flags &= 14680066, g = f2.alternate, null === g ? (f2.childLanes = 0, f2.lanes = a, f2.child = null, f2.subtreeFlags = 0, f2.memoizedProps = null, f2.memoizedState = null, f2.updateQueue = null, f2.dependencies = null, f2.stateNode = null) : (f2.childLanes = g.childLanes, f2.lanes = g.lanes, f2.child = g.child, f2.subtreeFlags = 0, f2.deletions = null, f2.memoizedProps = g.memoizedProps, f2.memoizedState = g.memoizedState, f2.updateQueue = g.updateQueue, f2.type = g.type, a = g.dependencies, f2.dependencies = null === a ? null : { lanes: a.lanes, firstContext: a.firstContext }), c = c.sibling;
            G(L, L.current & 1 | 2);
            return b.child;
          }
          a = a.sibling;
        }
        null !== f2.tail && B() > Gj && (b.flags |= 128, d = true, Dj(f2, false), b.lanes = 4194304);
      }
      else {
        if (!d) if (a = Ch(g), null !== a) {
          if (b.flags |= 128, d = true, c = a.updateQueue, null !== c && (b.updateQueue = c, b.flags |= 4), Dj(f2, true), null === f2.tail && "hidden" === f2.tailMode && !g.alternate && !I) return S(b), null;
        } else 2 * B() - f2.renderingStartTime > Gj && 1073741824 !== c && (b.flags |= 128, d = true, Dj(f2, false), b.lanes = 4194304);
        f2.isBackwards ? (g.sibling = b.child, b.child = g) : (c = f2.last, null !== c ? c.sibling = g : b.child = g, f2.last = g);
      }
      if (null !== f2.tail) return b = f2.tail, f2.rendering = b, f2.tail = b.sibling, f2.renderingStartTime = B(), b.sibling = null, c = L.current, G(L, d ? c & 1 | 2 : c & 1), b;
      S(b);
      return null;
    case 22:
    case 23:
      return Hj(), d = null !== b.memoizedState, null !== a && null !== a.memoizedState !== d && (b.flags |= 8192), d && 0 !== (b.mode & 1) ? 0 !== (fj & 1073741824) && (S(b), b.subtreeFlags & 6 && (b.flags |= 8192)) : S(b), null;
    case 24:
      return null;
    case 25:
      return null;
  }
  throw Error(p(156, b.tag));
}
function Ij(a, b) {
  wg(b);
  switch (b.tag) {
    case 1:
      return Zf(b.type) && $f(), a = b.flags, a & 65536 ? (b.flags = a & -65537 | 128, b) : null;
    case 3:
      return zh(), E(Wf), E(H$5), Eh(), a = b.flags, 0 !== (a & 65536) && 0 === (a & 128) ? (b.flags = a & -65537 | 128, b) : null;
    case 5:
      return Bh(b), null;
    case 13:
      E(L);
      a = b.memoizedState;
      if (null !== a && null !== a.dehydrated) {
        if (null === b.alternate) throw Error(p(340));
        Ig();
      }
      a = b.flags;
      return a & 65536 ? (b.flags = a & -65537 | 128, b) : null;
    case 19:
      return E(L), null;
    case 4:
      return zh(), null;
    case 10:
      return ah(b.type._context), null;
    case 22:
    case 23:
      return Hj(), null;
    case 24:
      return null;
    default:
      return null;
  }
}
var Jj = false, U = false, Kj = "function" === typeof WeakSet ? WeakSet : Set, V = null;
function Lj(a, b) {
  var c = a.ref;
  if (null !== c) if ("function" === typeof c) try {
    c(null);
  } catch (d) {
    W(a, b, d);
  }
  else c.current = null;
}
function Mj(a, b, c) {
  try {
    c();
  } catch (d) {
    W(a, b, d);
  }
}
var Nj = false;
function Oj(a, b) {
  Cf = dd;
  a = Me();
  if (Ne(a)) {
    if ("selectionStart" in a) var c = { start: a.selectionStart, end: a.selectionEnd };
    else a: {
      c = (c = a.ownerDocument) && c.defaultView || window;
      var d = c.getSelection && c.getSelection();
      if (d && 0 !== d.rangeCount) {
        c = d.anchorNode;
        var e = d.anchorOffset, f2 = d.focusNode;
        d = d.focusOffset;
        try {
          c.nodeType, f2.nodeType;
        } catch (F2) {
          c = null;
          break a;
        }
        var g = 0, h = -1, k2 = -1, l2 = 0, m2 = 0, q2 = a, r2 = null;
        b: for (; ; ) {
          for (var y2; ; ) {
            q2 !== c || 0 !== e && 3 !== q2.nodeType || (h = g + e);
            q2 !== f2 || 0 !== d && 3 !== q2.nodeType || (k2 = g + d);
            3 === q2.nodeType && (g += q2.nodeValue.length);
            if (null === (y2 = q2.firstChild)) break;
            r2 = q2;
            q2 = y2;
          }
          for (; ; ) {
            if (q2 === a) break b;
            r2 === c && ++l2 === e && (h = g);
            r2 === f2 && ++m2 === d && (k2 = g);
            if (null !== (y2 = q2.nextSibling)) break;
            q2 = r2;
            r2 = q2.parentNode;
          }
          q2 = y2;
        }
        c = -1 === h || -1 === k2 ? null : { start: h, end: k2 };
      } else c = null;
    }
    c = c || { start: 0, end: 0 };
  } else c = null;
  Df = { focusedElem: a, selectionRange: c };
  dd = false;
  for (V = b; null !== V; ) if (b = V, a = b.child, 0 !== (b.subtreeFlags & 1028) && null !== a) a.return = b, V = a;
  else for (; null !== V; ) {
    b = V;
    try {
      var n2 = b.alternate;
      if (0 !== (b.flags & 1024)) switch (b.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if (null !== n2) {
            var t2 = n2.memoizedProps, J2 = n2.memoizedState, x2 = b.stateNode, w2 = x2.getSnapshotBeforeUpdate(b.elementType === b.type ? t2 : Ci(b.type, t2), J2);
            x2.__reactInternalSnapshotBeforeUpdate = w2;
          }
          break;
        case 3:
          var u2 = b.stateNode.containerInfo;
          1 === u2.nodeType ? u2.textContent = "" : 9 === u2.nodeType && u2.documentElement && u2.removeChild(u2.documentElement);
          break;
        case 5:
        case 6:
        case 4:
        case 17:
          break;
        default:
          throw Error(p(163));
      }
    } catch (F2) {
      W(b, b.return, F2);
    }
    a = b.sibling;
    if (null !== a) {
      a.return = b.return;
      V = a;
      break;
    }
    V = b.return;
  }
  n2 = Nj;
  Nj = false;
  return n2;
}
function Pj(a, b, c) {
  var d = b.updateQueue;
  d = null !== d ? d.lastEffect : null;
  if (null !== d) {
    var e = d = d.next;
    do {
      if ((e.tag & a) === a) {
        var f2 = e.destroy;
        e.destroy = void 0;
        void 0 !== f2 && Mj(b, c, f2);
      }
      e = e.next;
    } while (e !== d);
  }
}
function Qj(a, b) {
  b = b.updateQueue;
  b = null !== b ? b.lastEffect : null;
  if (null !== b) {
    var c = b = b.next;
    do {
      if ((c.tag & a) === a) {
        var d = c.create;
        c.destroy = d();
      }
      c = c.next;
    } while (c !== b);
  }
}
function Rj(a) {
  var b = a.ref;
  if (null !== b) {
    var c = a.stateNode;
    switch (a.tag) {
      case 5:
        a = c;
        break;
      default:
        a = c;
    }
    "function" === typeof b ? b(a) : b.current = a;
  }
}
function Sj(a) {
  var b = a.alternate;
  null !== b && (a.alternate = null, Sj(b));
  a.child = null;
  a.deletions = null;
  a.sibling = null;
  5 === a.tag && (b = a.stateNode, null !== b && (delete b[Of], delete b[Pf], delete b[of], delete b[Qf], delete b[Rf]));
  a.stateNode = null;
  a.return = null;
  a.dependencies = null;
  a.memoizedProps = null;
  a.memoizedState = null;
  a.pendingProps = null;
  a.stateNode = null;
  a.updateQueue = null;
}
function Tj(a) {
  return 5 === a.tag || 3 === a.tag || 4 === a.tag;
}
function Uj(a) {
  a: for (; ; ) {
    for (; null === a.sibling; ) {
      if (null === a.return || Tj(a.return)) return null;
      a = a.return;
    }
    a.sibling.return = a.return;
    for (a = a.sibling; 5 !== a.tag && 6 !== a.tag && 18 !== a.tag; ) {
      if (a.flags & 2) continue a;
      if (null === a.child || 4 === a.tag) continue a;
      else a.child.return = a, a = a.child;
    }
    if (!(a.flags & 2)) return a.stateNode;
  }
}
function Vj(a, b, c) {
  var d = a.tag;
  if (5 === d || 6 === d) a = a.stateNode, b ? 8 === c.nodeType ? c.parentNode.insertBefore(a, b) : c.insertBefore(a, b) : (8 === c.nodeType ? (b = c.parentNode, b.insertBefore(a, c)) : (b = c, b.appendChild(a)), c = c._reactRootContainer, null !== c && void 0 !== c || null !== b.onclick || (b.onclick = Bf));
  else if (4 !== d && (a = a.child, null !== a)) for (Vj(a, b, c), a = a.sibling; null !== a; ) Vj(a, b, c), a = a.sibling;
}
function Wj(a, b, c) {
  var d = a.tag;
  if (5 === d || 6 === d) a = a.stateNode, b ? c.insertBefore(a, b) : c.appendChild(a);
  else if (4 !== d && (a = a.child, null !== a)) for (Wj(a, b, c), a = a.sibling; null !== a; ) Wj(a, b, c), a = a.sibling;
}
var X = null, Xj = false;
function Yj(a, b, c) {
  for (c = c.child; null !== c; ) Zj(a, b, c), c = c.sibling;
}
function Zj(a, b, c) {
  if (lc && "function" === typeof lc.onCommitFiberUnmount) try {
    lc.onCommitFiberUnmount(kc, c);
  } catch (h) {
  }
  switch (c.tag) {
    case 5:
      U || Lj(c, b);
    case 6:
      var d = X, e = Xj;
      X = null;
      Yj(a, b, c);
      X = d;
      Xj = e;
      null !== X && (Xj ? (a = X, c = c.stateNode, 8 === a.nodeType ? a.parentNode.removeChild(c) : a.removeChild(c)) : X.removeChild(c.stateNode));
      break;
    case 18:
      null !== X && (Xj ? (a = X, c = c.stateNode, 8 === a.nodeType ? Kf(a.parentNode, c) : 1 === a.nodeType && Kf(a, c), bd(a)) : Kf(X, c.stateNode));
      break;
    case 4:
      d = X;
      e = Xj;
      X = c.stateNode.containerInfo;
      Xj = true;
      Yj(a, b, c);
      X = d;
      Xj = e;
      break;
    case 0:
    case 11:
    case 14:
    case 15:
      if (!U && (d = c.updateQueue, null !== d && (d = d.lastEffect, null !== d))) {
        e = d = d.next;
        do {
          var f2 = e, g = f2.destroy;
          f2 = f2.tag;
          void 0 !== g && (0 !== (f2 & 2) ? Mj(c, b, g) : 0 !== (f2 & 4) && Mj(c, b, g));
          e = e.next;
        } while (e !== d);
      }
      Yj(a, b, c);
      break;
    case 1:
      if (!U && (Lj(c, b), d = c.stateNode, "function" === typeof d.componentWillUnmount)) try {
        d.props = c.memoizedProps, d.state = c.memoizedState, d.componentWillUnmount();
      } catch (h) {
        W(c, b, h);
      }
      Yj(a, b, c);
      break;
    case 21:
      Yj(a, b, c);
      break;
    case 22:
      c.mode & 1 ? (U = (d = U) || null !== c.memoizedState, Yj(a, b, c), U = d) : Yj(a, b, c);
      break;
    default:
      Yj(a, b, c);
  }
}
function ak(a) {
  var b = a.updateQueue;
  if (null !== b) {
    a.updateQueue = null;
    var c = a.stateNode;
    null === c && (c = a.stateNode = new Kj());
    b.forEach(function(b2) {
      var d = bk.bind(null, a, b2);
      c.has(b2) || (c.add(b2), b2.then(d, d));
    });
  }
}
function ck(a, b) {
  var c = b.deletions;
  if (null !== c) for (var d = 0; d < c.length; d++) {
    var e = c[d];
    try {
      var f2 = a, g = b, h = g;
      a: for (; null !== h; ) {
        switch (h.tag) {
          case 5:
            X = h.stateNode;
            Xj = false;
            break a;
          case 3:
            X = h.stateNode.containerInfo;
            Xj = true;
            break a;
          case 4:
            X = h.stateNode.containerInfo;
            Xj = true;
            break a;
        }
        h = h.return;
      }
      if (null === X) throw Error(p(160));
      Zj(f2, g, e);
      X = null;
      Xj = false;
      var k2 = e.alternate;
      null !== k2 && (k2.return = null);
      e.return = null;
    } catch (l2) {
      W(e, b, l2);
    }
  }
  if (b.subtreeFlags & 12854) for (b = b.child; null !== b; ) dk(b, a), b = b.sibling;
}
function dk(a, b) {
  var c = a.alternate, d = a.flags;
  switch (a.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
      ck(b, a);
      ek(a);
      if (d & 4) {
        try {
          Pj(3, a, a.return), Qj(3, a);
        } catch (t2) {
          W(a, a.return, t2);
        }
        try {
          Pj(5, a, a.return);
        } catch (t2) {
          W(a, a.return, t2);
        }
      }
      break;
    case 1:
      ck(b, a);
      ek(a);
      d & 512 && null !== c && Lj(c, c.return);
      break;
    case 5:
      ck(b, a);
      ek(a);
      d & 512 && null !== c && Lj(c, c.return);
      if (a.flags & 32) {
        var e = a.stateNode;
        try {
          ob(e, "");
        } catch (t2) {
          W(a, a.return, t2);
        }
      }
      if (d & 4 && (e = a.stateNode, null != e)) {
        var f2 = a.memoizedProps, g = null !== c ? c.memoizedProps : f2, h = a.type, k2 = a.updateQueue;
        a.updateQueue = null;
        if (null !== k2) try {
          "input" === h && "radio" === f2.type && null != f2.name && ab(e, f2);
          vb(h, g);
          var l2 = vb(h, f2);
          for (g = 0; g < k2.length; g += 2) {
            var m2 = k2[g], q2 = k2[g + 1];
            "style" === m2 ? sb(e, q2) : "dangerouslySetInnerHTML" === m2 ? nb(e, q2) : "children" === m2 ? ob(e, q2) : ta(e, m2, q2, l2);
          }
          switch (h) {
            case "input":
              bb(e, f2);
              break;
            case "textarea":
              ib(e, f2);
              break;
            case "select":
              var r2 = e._wrapperState.wasMultiple;
              e._wrapperState.wasMultiple = !!f2.multiple;
              var y2 = f2.value;
              null != y2 ? fb(e, !!f2.multiple, y2, false) : r2 !== !!f2.multiple && (null != f2.defaultValue ? fb(
                e,
                !!f2.multiple,
                f2.defaultValue,
                true
              ) : fb(e, !!f2.multiple, f2.multiple ? [] : "", false));
          }
          e[Pf] = f2;
        } catch (t2) {
          W(a, a.return, t2);
        }
      }
      break;
    case 6:
      ck(b, a);
      ek(a);
      if (d & 4) {
        if (null === a.stateNode) throw Error(p(162));
        e = a.stateNode;
        f2 = a.memoizedProps;
        try {
          e.nodeValue = f2;
        } catch (t2) {
          W(a, a.return, t2);
        }
      }
      break;
    case 3:
      ck(b, a);
      ek(a);
      if (d & 4 && null !== c && c.memoizedState.isDehydrated) try {
        bd(b.containerInfo);
      } catch (t2) {
        W(a, a.return, t2);
      }
      break;
    case 4:
      ck(b, a);
      ek(a);
      break;
    case 13:
      ck(b, a);
      ek(a);
      e = a.child;
      e.flags & 8192 && (f2 = null !== e.memoizedState, e.stateNode.isHidden = f2, !f2 || null !== e.alternate && null !== e.alternate.memoizedState || (fk = B()));
      d & 4 && ak(a);
      break;
    case 22:
      m2 = null !== c && null !== c.memoizedState;
      a.mode & 1 ? (U = (l2 = U) || m2, ck(b, a), U = l2) : ck(b, a);
      ek(a);
      if (d & 8192) {
        l2 = null !== a.memoizedState;
        if ((a.stateNode.isHidden = l2) && !m2 && 0 !== (a.mode & 1)) for (V = a, m2 = a.child; null !== m2; ) {
          for (q2 = V = m2; null !== V; ) {
            r2 = V;
            y2 = r2.child;
            switch (r2.tag) {
              case 0:
              case 11:
              case 14:
              case 15:
                Pj(4, r2, r2.return);
                break;
              case 1:
                Lj(r2, r2.return);
                var n2 = r2.stateNode;
                if ("function" === typeof n2.componentWillUnmount) {
                  d = r2;
                  c = r2.return;
                  try {
                    b = d, n2.props = b.memoizedProps, n2.state = b.memoizedState, n2.componentWillUnmount();
                  } catch (t2) {
                    W(d, c, t2);
                  }
                }
                break;
              case 5:
                Lj(r2, r2.return);
                break;
              case 22:
                if (null !== r2.memoizedState) {
                  gk(q2);
                  continue;
                }
            }
            null !== y2 ? (y2.return = r2, V = y2) : gk(q2);
          }
          m2 = m2.sibling;
        }
        a: for (m2 = null, q2 = a; ; ) {
          if (5 === q2.tag) {
            if (null === m2) {
              m2 = q2;
              try {
                e = q2.stateNode, l2 ? (f2 = e.style, "function" === typeof f2.setProperty ? f2.setProperty("display", "none", "important") : f2.display = "none") : (h = q2.stateNode, k2 = q2.memoizedProps.style, g = void 0 !== k2 && null !== k2 && k2.hasOwnProperty("display") ? k2.display : null, h.style.display = rb("display", g));
              } catch (t2) {
                W(a, a.return, t2);
              }
            }
          } else if (6 === q2.tag) {
            if (null === m2) try {
              q2.stateNode.nodeValue = l2 ? "" : q2.memoizedProps;
            } catch (t2) {
              W(a, a.return, t2);
            }
          } else if ((22 !== q2.tag && 23 !== q2.tag || null === q2.memoizedState || q2 === a) && null !== q2.child) {
            q2.child.return = q2;
            q2 = q2.child;
            continue;
          }
          if (q2 === a) break a;
          for (; null === q2.sibling; ) {
            if (null === q2.return || q2.return === a) break a;
            m2 === q2 && (m2 = null);
            q2 = q2.return;
          }
          m2 === q2 && (m2 = null);
          q2.sibling.return = q2.return;
          q2 = q2.sibling;
        }
      }
      break;
    case 19:
      ck(b, a);
      ek(a);
      d & 4 && ak(a);
      break;
    case 21:
      break;
    default:
      ck(
        b,
        a
      ), ek(a);
  }
}
function ek(a) {
  var b = a.flags;
  if (b & 2) {
    try {
      a: {
        for (var c = a.return; null !== c; ) {
          if (Tj(c)) {
            var d = c;
            break a;
          }
          c = c.return;
        }
        throw Error(p(160));
      }
      switch (d.tag) {
        case 5:
          var e = d.stateNode;
          d.flags & 32 && (ob(e, ""), d.flags &= -33);
          var f2 = Uj(a);
          Wj(a, f2, e);
          break;
        case 3:
        case 4:
          var g = d.stateNode.containerInfo, h = Uj(a);
          Vj(a, h, g);
          break;
        default:
          throw Error(p(161));
      }
    } catch (k2) {
      W(a, a.return, k2);
    }
    a.flags &= -3;
  }
  b & 4096 && (a.flags &= -4097);
}
function hk(a, b, c) {
  V = a;
  ik(a);
}
function ik(a, b, c) {
  for (var d = 0 !== (a.mode & 1); null !== V; ) {
    var e = V, f2 = e.child;
    if (22 === e.tag && d) {
      var g = null !== e.memoizedState || Jj;
      if (!g) {
        var h = e.alternate, k2 = null !== h && null !== h.memoizedState || U;
        h = Jj;
        var l2 = U;
        Jj = g;
        if ((U = k2) && !l2) for (V = e; null !== V; ) g = V, k2 = g.child, 22 === g.tag && null !== g.memoizedState ? jk(e) : null !== k2 ? (k2.return = g, V = k2) : jk(e);
        for (; null !== f2; ) V = f2, ik(f2), f2 = f2.sibling;
        V = e;
        Jj = h;
        U = l2;
      }
      kk(a);
    } else 0 !== (e.subtreeFlags & 8772) && null !== f2 ? (f2.return = e, V = f2) : kk(a);
  }
}
function kk(a) {
  for (; null !== V; ) {
    var b = V;
    if (0 !== (b.flags & 8772)) {
      var c = b.alternate;
      try {
        if (0 !== (b.flags & 8772)) switch (b.tag) {
          case 0:
          case 11:
          case 15:
            U || Qj(5, b);
            break;
          case 1:
            var d = b.stateNode;
            if (b.flags & 4 && !U) if (null === c) d.componentDidMount();
            else {
              var e = b.elementType === b.type ? c.memoizedProps : Ci(b.type, c.memoizedProps);
              d.componentDidUpdate(e, c.memoizedState, d.__reactInternalSnapshotBeforeUpdate);
            }
            var f2 = b.updateQueue;
            null !== f2 && sh(b, f2, d);
            break;
          case 3:
            var g = b.updateQueue;
            if (null !== g) {
              c = null;
              if (null !== b.child) switch (b.child.tag) {
                case 5:
                  c = b.child.stateNode;
                  break;
                case 1:
                  c = b.child.stateNode;
              }
              sh(b, g, c);
            }
            break;
          case 5:
            var h = b.stateNode;
            if (null === c && b.flags & 4) {
              c = h;
              var k2 = b.memoizedProps;
              switch (b.type) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  k2.autoFocus && c.focus();
                  break;
                case "img":
                  k2.src && (c.src = k2.src);
              }
            }
            break;
          case 6:
            break;
          case 4:
            break;
          case 12:
            break;
          case 13:
            if (null === b.memoizedState) {
              var l2 = b.alternate;
              if (null !== l2) {
                var m2 = l2.memoizedState;
                if (null !== m2) {
                  var q2 = m2.dehydrated;
                  null !== q2 && bd(q2);
                }
              }
            }
            break;
          case 19:
          case 17:
          case 21:
          case 22:
          case 23:
          case 25:
            break;
          default:
            throw Error(p(163));
        }
        U || b.flags & 512 && Rj(b);
      } catch (r2) {
        W(b, b.return, r2);
      }
    }
    if (b === a) {
      V = null;
      break;
    }
    c = b.sibling;
    if (null !== c) {
      c.return = b.return;
      V = c;
      break;
    }
    V = b.return;
  }
}
function gk(a) {
  for (; null !== V; ) {
    var b = V;
    if (b === a) {
      V = null;
      break;
    }
    var c = b.sibling;
    if (null !== c) {
      c.return = b.return;
      V = c;
      break;
    }
    V = b.return;
  }
}
function jk(a) {
  for (; null !== V; ) {
    var b = V;
    try {
      switch (b.tag) {
        case 0:
        case 11:
        case 15:
          var c = b.return;
          try {
            Qj(4, b);
          } catch (k2) {
            W(b, c, k2);
          }
          break;
        case 1:
          var d = b.stateNode;
          if ("function" === typeof d.componentDidMount) {
            var e = b.return;
            try {
              d.componentDidMount();
            } catch (k2) {
              W(b, e, k2);
            }
          }
          var f2 = b.return;
          try {
            Rj(b);
          } catch (k2) {
            W(b, f2, k2);
          }
          break;
        case 5:
          var g = b.return;
          try {
            Rj(b);
          } catch (k2) {
            W(b, g, k2);
          }
      }
    } catch (k2) {
      W(b, b.return, k2);
    }
    if (b === a) {
      V = null;
      break;
    }
    var h = b.sibling;
    if (null !== h) {
      h.return = b.return;
      V = h;
      break;
    }
    V = b.return;
  }
}
var lk = Math.ceil, mk = ua.ReactCurrentDispatcher, nk = ua.ReactCurrentOwner, ok = ua.ReactCurrentBatchConfig, K$5 = 0, Q = null, Y = null, Z = 0, fj = 0, ej = Uf(0), T = 0, pk = null, rh = 0, qk = 0, rk = 0, sk = null, tk = null, fk = 0, Gj = Infinity, uk = null, Oi = false, Pi = null, Ri = null, vk = false, wk = null, xk = 0, yk = 0, zk = null, Ak = -1, Bk = 0;
function R() {
  return 0 !== (K$5 & 6) ? B() : -1 !== Ak ? Ak : Ak = B();
}
function yi(a) {
  if (0 === (a.mode & 1)) return 1;
  if (0 !== (K$5 & 2) && 0 !== Z) return Z & -Z;
  if (null !== Kg.transition) return 0 === Bk && (Bk = yc()), Bk;
  a = C$1;
  if (0 !== a) return a;
  a = window.event;
  a = void 0 === a ? 16 : jd(a.type);
  return a;
}
function gi(a, b, c, d) {
  if (50 < yk) throw yk = 0, zk = null, Error(p(185));
  Ac(a, c, d);
  if (0 === (K$5 & 2) || a !== Q) a === Q && (0 === (K$5 & 2) && (qk |= c), 4 === T && Ck(a, Z)), Dk(a, d), 1 === c && 0 === K$5 && 0 === (b.mode & 1) && (Gj = B() + 500, fg && jg());
}
function Dk(a, b) {
  var c = a.callbackNode;
  wc(a, b);
  var d = uc(a, a === Q ? Z : 0);
  if (0 === d) null !== c && bc(c), a.callbackNode = null, a.callbackPriority = 0;
  else if (b = d & -d, a.callbackPriority !== b) {
    null != c && bc(c);
    if (1 === b) 0 === a.tag ? ig(Ek.bind(null, a)) : hg(Ek.bind(null, a)), Jf(function() {
      0 === (K$5 & 6) && jg();
    }), c = null;
    else {
      switch (Dc(d)) {
        case 1:
          c = fc;
          break;
        case 4:
          c = gc;
          break;
        case 16:
          c = hc;
          break;
        case 536870912:
          c = jc;
          break;
        default:
          c = hc;
      }
      c = Fk(c, Gk.bind(null, a));
    }
    a.callbackPriority = b;
    a.callbackNode = c;
  }
}
function Gk(a, b) {
  Ak = -1;
  Bk = 0;
  if (0 !== (K$5 & 6)) throw Error(p(327));
  var c = a.callbackNode;
  if (Hk() && a.callbackNode !== c) return null;
  var d = uc(a, a === Q ? Z : 0);
  if (0 === d) return null;
  if (0 !== (d & 30) || 0 !== (d & a.expiredLanes) || b) b = Ik(a, d);
  else {
    b = d;
    var e = K$5;
    K$5 |= 2;
    var f2 = Jk();
    if (Q !== a || Z !== b) uk = null, Gj = B() + 500, Kk(a, b);
    do
      try {
        Lk();
        break;
      } catch (h) {
        Mk(a, h);
      }
    while (1);
    $g();
    mk.current = f2;
    K$5 = e;
    null !== Y ? b = 0 : (Q = null, Z = 0, b = T);
  }
  if (0 !== b) {
    2 === b && (e = xc(a), 0 !== e && (d = e, b = Nk(a, e)));
    if (1 === b) throw c = pk, Kk(a, 0), Ck(a, d), Dk(a, B()), c;
    if (6 === b) Ck(a, d);
    else {
      e = a.current.alternate;
      if (0 === (d & 30) && !Ok(e) && (b = Ik(a, d), 2 === b && (f2 = xc(a), 0 !== f2 && (d = f2, b = Nk(a, f2))), 1 === b)) throw c = pk, Kk(a, 0), Ck(a, d), Dk(a, B()), c;
      a.finishedWork = e;
      a.finishedLanes = d;
      switch (b) {
        case 0:
        case 1:
          throw Error(p(345));
        case 2:
          Pk(a, tk, uk);
          break;
        case 3:
          Ck(a, d);
          if ((d & 130023424) === d && (b = fk + 500 - B(), 10 < b)) {
            if (0 !== uc(a, 0)) break;
            e = a.suspendedLanes;
            if ((e & d) !== d) {
              R();
              a.pingedLanes |= a.suspendedLanes & e;
              break;
            }
            a.timeoutHandle = Ff(Pk.bind(null, a, tk, uk), b);
            break;
          }
          Pk(a, tk, uk);
          break;
        case 4:
          Ck(a, d);
          if ((d & 4194240) === d) break;
          b = a.eventTimes;
          for (e = -1; 0 < d; ) {
            var g = 31 - oc(d);
            f2 = 1 << g;
            g = b[g];
            g > e && (e = g);
            d &= ~f2;
          }
          d = e;
          d = B() - d;
          d = (120 > d ? 120 : 480 > d ? 480 : 1080 > d ? 1080 : 1920 > d ? 1920 : 3e3 > d ? 3e3 : 4320 > d ? 4320 : 1960 * lk(d / 1960)) - d;
          if (10 < d) {
            a.timeoutHandle = Ff(Pk.bind(null, a, tk, uk), d);
            break;
          }
          Pk(a, tk, uk);
          break;
        case 5:
          Pk(a, tk, uk);
          break;
        default:
          throw Error(p(329));
      }
    }
  }
  Dk(a, B());
  return a.callbackNode === c ? Gk.bind(null, a) : null;
}
function Nk(a, b) {
  var c = sk;
  a.current.memoizedState.isDehydrated && (Kk(a, b).flags |= 256);
  a = Ik(a, b);
  2 !== a && (b = tk, tk = c, null !== b && Fj(b));
  return a;
}
function Fj(a) {
  null === tk ? tk = a : tk.push.apply(tk, a);
}
function Ok(a) {
  for (var b = a; ; ) {
    if (b.flags & 16384) {
      var c = b.updateQueue;
      if (null !== c && (c = c.stores, null !== c)) for (var d = 0; d < c.length; d++) {
        var e = c[d], f2 = e.getSnapshot;
        e = e.value;
        try {
          if (!He(f2(), e)) return false;
        } catch (g) {
          return false;
        }
      }
    }
    c = b.child;
    if (b.subtreeFlags & 16384 && null !== c) c.return = b, b = c;
    else {
      if (b === a) break;
      for (; null === b.sibling; ) {
        if (null === b.return || b.return === a) return true;
        b = b.return;
      }
      b.sibling.return = b.return;
      b = b.sibling;
    }
  }
  return true;
}
function Ck(a, b) {
  b &= ~rk;
  b &= ~qk;
  a.suspendedLanes |= b;
  a.pingedLanes &= ~b;
  for (a = a.expirationTimes; 0 < b; ) {
    var c = 31 - oc(b), d = 1 << c;
    a[c] = -1;
    b &= ~d;
  }
}
function Ek(a) {
  if (0 !== (K$5 & 6)) throw Error(p(327));
  Hk();
  var b = uc(a, 0);
  if (0 === (b & 1)) return Dk(a, B()), null;
  var c = Ik(a, b);
  if (0 !== a.tag && 2 === c) {
    var d = xc(a);
    0 !== d && (b = d, c = Nk(a, d));
  }
  if (1 === c) throw c = pk, Kk(a, 0), Ck(a, b), Dk(a, B()), c;
  if (6 === c) throw Error(p(345));
  a.finishedWork = a.current.alternate;
  a.finishedLanes = b;
  Pk(a, tk, uk);
  Dk(a, B());
  return null;
}
function Qk(a, b) {
  var c = K$5;
  K$5 |= 1;
  try {
    return a(b);
  } finally {
    K$5 = c, 0 === K$5 && (Gj = B() + 500, fg && jg());
  }
}
function Rk(a) {
  null !== wk && 0 === wk.tag && 0 === (K$5 & 6) && Hk();
  var b = K$5;
  K$5 |= 1;
  var c = ok.transition, d = C$1;
  try {
    if (ok.transition = null, C$1 = 1, a) return a();
  } finally {
    C$1 = d, ok.transition = c, K$5 = b, 0 === (K$5 & 6) && jg();
  }
}
function Hj() {
  fj = ej.current;
  E(ej);
}
function Kk(a, b) {
  a.finishedWork = null;
  a.finishedLanes = 0;
  var c = a.timeoutHandle;
  -1 !== c && (a.timeoutHandle = -1, Gf(c));
  if (null !== Y) for (c = Y.return; null !== c; ) {
    var d = c;
    wg(d);
    switch (d.tag) {
      case 1:
        d = d.type.childContextTypes;
        null !== d && void 0 !== d && $f();
        break;
      case 3:
        zh();
        E(Wf);
        E(H$5);
        Eh();
        break;
      case 5:
        Bh(d);
        break;
      case 4:
        zh();
        break;
      case 13:
        E(L);
        break;
      case 19:
        E(L);
        break;
      case 10:
        ah(d.type._context);
        break;
      case 22:
      case 23:
        Hj();
    }
    c = c.return;
  }
  Q = a;
  Y = a = Pg(a.current, null);
  Z = fj = b;
  T = 0;
  pk = null;
  rk = qk = rh = 0;
  tk = sk = null;
  if (null !== fh) {
    for (b = 0; b < fh.length; b++) if (c = fh[b], d = c.interleaved, null !== d) {
      c.interleaved = null;
      var e = d.next, f2 = c.pending;
      if (null !== f2) {
        var g = f2.next;
        f2.next = e;
        d.next = g;
      }
      c.pending = d;
    }
    fh = null;
  }
  return a;
}
function Mk(a, b) {
  do {
    var c = Y;
    try {
      $g();
      Fh.current = Rh;
      if (Ih) {
        for (var d = M.memoizedState; null !== d; ) {
          var e = d.queue;
          null !== e && (e.pending = null);
          d = d.next;
        }
        Ih = false;
      }
      Hh = 0;
      O = N = M = null;
      Jh = false;
      Kh = 0;
      nk.current = null;
      if (null === c || null === c.return) {
        T = 1;
        pk = b;
        Y = null;
        break;
      }
      a: {
        var f2 = a, g = c.return, h = c, k2 = b;
        b = Z;
        h.flags |= 32768;
        if (null !== k2 && "object" === typeof k2 && "function" === typeof k2.then) {
          var l2 = k2, m2 = h, q2 = m2.tag;
          if (0 === (m2.mode & 1) && (0 === q2 || 11 === q2 || 15 === q2)) {
            var r2 = m2.alternate;
            r2 ? (m2.updateQueue = r2.updateQueue, m2.memoizedState = r2.memoizedState, m2.lanes = r2.lanes) : (m2.updateQueue = null, m2.memoizedState = null);
          }
          var y2 = Ui(g);
          if (null !== y2) {
            y2.flags &= -257;
            Vi(y2, g, h, f2, b);
            y2.mode & 1 && Si(f2, l2, b);
            b = y2;
            k2 = l2;
            var n2 = b.updateQueue;
            if (null === n2) {
              var t2 = /* @__PURE__ */ new Set();
              t2.add(k2);
              b.updateQueue = t2;
            } else n2.add(k2);
            break a;
          } else {
            if (0 === (b & 1)) {
              Si(f2, l2, b);
              tj();
              break a;
            }
            k2 = Error(p(426));
          }
        } else if (I && h.mode & 1) {
          var J2 = Ui(g);
          if (null !== J2) {
            0 === (J2.flags & 65536) && (J2.flags |= 256);
            Vi(J2, g, h, f2, b);
            Jg(Ji(k2, h));
            break a;
          }
        }
        f2 = k2 = Ji(k2, h);
        4 !== T && (T = 2);
        null === sk ? sk = [f2] : sk.push(f2);
        f2 = g;
        do {
          switch (f2.tag) {
            case 3:
              f2.flags |= 65536;
              b &= -b;
              f2.lanes |= b;
              var x2 = Ni(f2, k2, b);
              ph$1(f2, x2);
              break a;
            case 1:
              h = k2;
              var w2 = f2.type, u2 = f2.stateNode;
              if (0 === (f2.flags & 128) && ("function" === typeof w2.getDerivedStateFromError || null !== u2 && "function" === typeof u2.componentDidCatch && (null === Ri || !Ri.has(u2)))) {
                f2.flags |= 65536;
                b &= -b;
                f2.lanes |= b;
                var F2 = Qi(f2, h, b);
                ph$1(f2, F2);
                break a;
              }
          }
          f2 = f2.return;
        } while (null !== f2);
      }
      Sk(c);
    } catch (na) {
      b = na;
      Y === c && null !== c && (Y = c = c.return);
      continue;
    }
    break;
  } while (1);
}
function Jk() {
  var a = mk.current;
  mk.current = Rh;
  return null === a ? Rh : a;
}
function tj() {
  if (0 === T || 3 === T || 2 === T) T = 4;
  null === Q || 0 === (rh & 268435455) && 0 === (qk & 268435455) || Ck(Q, Z);
}
function Ik(a, b) {
  var c = K$5;
  K$5 |= 2;
  var d = Jk();
  if (Q !== a || Z !== b) uk = null, Kk(a, b);
  do
    try {
      Tk();
      break;
    } catch (e) {
      Mk(a, e);
    }
  while (1);
  $g();
  K$5 = c;
  mk.current = d;
  if (null !== Y) throw Error(p(261));
  Q = null;
  Z = 0;
  return T;
}
function Tk() {
  for (; null !== Y; ) Uk(Y);
}
function Lk() {
  for (; null !== Y && !cc(); ) Uk(Y);
}
function Uk(a) {
  var b = Vk(a.alternate, a, fj);
  a.memoizedProps = a.pendingProps;
  null === b ? Sk(a) : Y = b;
  nk.current = null;
}
function Sk(a) {
  var b = a;
  do {
    var c = b.alternate;
    a = b.return;
    if (0 === (b.flags & 32768)) {
      if (c = Ej(c, b, fj), null !== c) {
        Y = c;
        return;
      }
    } else {
      c = Ij(c, b);
      if (null !== c) {
        c.flags &= 32767;
        Y = c;
        return;
      }
      if (null !== a) a.flags |= 32768, a.subtreeFlags = 0, a.deletions = null;
      else {
        T = 6;
        Y = null;
        return;
      }
    }
    b = b.sibling;
    if (null !== b) {
      Y = b;
      return;
    }
    Y = b = a;
  } while (null !== b);
  0 === T && (T = 5);
}
function Pk(a, b, c) {
  var d = C$1, e = ok.transition;
  try {
    ok.transition = null, C$1 = 1, Wk(a, b, c, d);
  } finally {
    ok.transition = e, C$1 = d;
  }
  return null;
}
function Wk(a, b, c, d) {
  do
    Hk();
  while (null !== wk);
  if (0 !== (K$5 & 6)) throw Error(p(327));
  c = a.finishedWork;
  var e = a.finishedLanes;
  if (null === c) return null;
  a.finishedWork = null;
  a.finishedLanes = 0;
  if (c === a.current) throw Error(p(177));
  a.callbackNode = null;
  a.callbackPriority = 0;
  var f2 = c.lanes | c.childLanes;
  Bc(a, f2);
  a === Q && (Y = Q = null, Z = 0);
  0 === (c.subtreeFlags & 2064) && 0 === (c.flags & 2064) || vk || (vk = true, Fk(hc, function() {
    Hk();
    return null;
  }));
  f2 = 0 !== (c.flags & 15990);
  if (0 !== (c.subtreeFlags & 15990) || f2) {
    f2 = ok.transition;
    ok.transition = null;
    var g = C$1;
    C$1 = 1;
    var h = K$5;
    K$5 |= 4;
    nk.current = null;
    Oj(a, c);
    dk(c, a);
    Oe(Df);
    dd = !!Cf;
    Df = Cf = null;
    a.current = c;
    hk(c);
    dc();
    K$5 = h;
    C$1 = g;
    ok.transition = f2;
  } else a.current = c;
  vk && (vk = false, wk = a, xk = e);
  f2 = a.pendingLanes;
  0 === f2 && (Ri = null);
  mc(c.stateNode);
  Dk(a, B());
  if (null !== b) for (d = a.onRecoverableError, c = 0; c < b.length; c++) e = b[c], d(e.value, { componentStack: e.stack, digest: e.digest });
  if (Oi) throw Oi = false, a = Pi, Pi = null, a;
  0 !== (xk & 1) && 0 !== a.tag && Hk();
  f2 = a.pendingLanes;
  0 !== (f2 & 1) ? a === zk ? yk++ : (yk = 0, zk = a) : yk = 0;
  jg();
  return null;
}
function Hk() {
  if (null !== wk) {
    var a = Dc(xk), b = ok.transition, c = C$1;
    try {
      ok.transition = null;
      C$1 = 16 > a ? 16 : a;
      if (null === wk) var d = false;
      else {
        a = wk;
        wk = null;
        xk = 0;
        if (0 !== (K$5 & 6)) throw Error(p(331));
        var e = K$5;
        K$5 |= 4;
        for (V = a.current; null !== V; ) {
          var f2 = V, g = f2.child;
          if (0 !== (V.flags & 16)) {
            var h = f2.deletions;
            if (null !== h) {
              for (var k2 = 0; k2 < h.length; k2++) {
                var l2 = h[k2];
                for (V = l2; null !== V; ) {
                  var m2 = V;
                  switch (m2.tag) {
                    case 0:
                    case 11:
                    case 15:
                      Pj(8, m2, f2);
                  }
                  var q2 = m2.child;
                  if (null !== q2) q2.return = m2, V = q2;
                  else for (; null !== V; ) {
                    m2 = V;
                    var r2 = m2.sibling, y2 = m2.return;
                    Sj(m2);
                    if (m2 === l2) {
                      V = null;
                      break;
                    }
                    if (null !== r2) {
                      r2.return = y2;
                      V = r2;
                      break;
                    }
                    V = y2;
                  }
                }
              }
              var n2 = f2.alternate;
              if (null !== n2) {
                var t2 = n2.child;
                if (null !== t2) {
                  n2.child = null;
                  do {
                    var J2 = t2.sibling;
                    t2.sibling = null;
                    t2 = J2;
                  } while (null !== t2);
                }
              }
              V = f2;
            }
          }
          if (0 !== (f2.subtreeFlags & 2064) && null !== g) g.return = f2, V = g;
          else b: for (; null !== V; ) {
            f2 = V;
            if (0 !== (f2.flags & 2048)) switch (f2.tag) {
              case 0:
              case 11:
              case 15:
                Pj(9, f2, f2.return);
            }
            var x2 = f2.sibling;
            if (null !== x2) {
              x2.return = f2.return;
              V = x2;
              break b;
            }
            V = f2.return;
          }
        }
        var w2 = a.current;
        for (V = w2; null !== V; ) {
          g = V;
          var u2 = g.child;
          if (0 !== (g.subtreeFlags & 2064) && null !== u2) u2.return = g, V = u2;
          else b: for (g = w2; null !== V; ) {
            h = V;
            if (0 !== (h.flags & 2048)) try {
              switch (h.tag) {
                case 0:
                case 11:
                case 15:
                  Qj(9, h);
              }
            } catch (na) {
              W(h, h.return, na);
            }
            if (h === g) {
              V = null;
              break b;
            }
            var F2 = h.sibling;
            if (null !== F2) {
              F2.return = h.return;
              V = F2;
              break b;
            }
            V = h.return;
          }
        }
        K$5 = e;
        jg();
        if (lc && "function" === typeof lc.onPostCommitFiberRoot) try {
          lc.onPostCommitFiberRoot(kc, a);
        } catch (na) {
        }
        d = true;
      }
      return d;
    } finally {
      C$1 = c, ok.transition = b;
    }
  }
  return false;
}
function Xk(a, b, c) {
  b = Ji(c, b);
  b = Ni(a, b, 1);
  a = nh(a, b, 1);
  b = R();
  null !== a && (Ac(a, 1, b), Dk(a, b));
}
function W(a, b, c) {
  if (3 === a.tag) Xk(a, a, c);
  else for (; null !== b; ) {
    if (3 === b.tag) {
      Xk(b, a, c);
      break;
    } else if (1 === b.tag) {
      var d = b.stateNode;
      if ("function" === typeof b.type.getDerivedStateFromError || "function" === typeof d.componentDidCatch && (null === Ri || !Ri.has(d))) {
        a = Ji(c, a);
        a = Qi(b, a, 1);
        b = nh(b, a, 1);
        a = R();
        null !== b && (Ac(b, 1, a), Dk(b, a));
        break;
      }
    }
    b = b.return;
  }
}
function Ti(a, b, c) {
  var d = a.pingCache;
  null !== d && d.delete(b);
  b = R();
  a.pingedLanes |= a.suspendedLanes & c;
  Q === a && (Z & c) === c && (4 === T || 3 === T && (Z & 130023424) === Z && 500 > B() - fk ? Kk(a, 0) : rk |= c);
  Dk(a, b);
}
function Yk(a, b) {
  0 === b && (0 === (a.mode & 1) ? b = 1 : (b = sc, sc <<= 1, 0 === (sc & 130023424) && (sc = 4194304)));
  var c = R();
  a = ih(a, b);
  null !== a && (Ac(a, b, c), Dk(a, c));
}
function uj(a) {
  var b = a.memoizedState, c = 0;
  null !== b && (c = b.retryLane);
  Yk(a, c);
}
function bk(a, b) {
  var c = 0;
  switch (a.tag) {
    case 13:
      var d = a.stateNode;
      var e = a.memoizedState;
      null !== e && (c = e.retryLane);
      break;
    case 19:
      d = a.stateNode;
      break;
    default:
      throw Error(p(314));
  }
  null !== d && d.delete(b);
  Yk(a, c);
}
var Vk;
Vk = function(a, b, c) {
  if (null !== a) if (a.memoizedProps !== b.pendingProps || Wf.current) dh = true;
  else {
    if (0 === (a.lanes & c) && 0 === (b.flags & 128)) return dh = false, yj(a, b, c);
    dh = 0 !== (a.flags & 131072) ? true : false;
  }
  else dh = false, I && 0 !== (b.flags & 1048576) && ug(b, ng, b.index);
  b.lanes = 0;
  switch (b.tag) {
    case 2:
      var d = b.type;
      ij(a, b);
      a = b.pendingProps;
      var e = Yf(b, H$5.current);
      ch(b, c);
      e = Nh(null, b, d, a, e, c);
      var f2 = Sh();
      b.flags |= 1;
      "object" === typeof e && null !== e && "function" === typeof e.render && void 0 === e.$$typeof ? (b.tag = 1, b.memoizedState = null, b.updateQueue = null, Zf(d) ? (f2 = true, cg(b)) : f2 = false, b.memoizedState = null !== e.state && void 0 !== e.state ? e.state : null, kh(b), e.updater = Ei, b.stateNode = e, e._reactInternals = b, Ii(b, d, a, c), b = jj(null, b, d, true, f2, c)) : (b.tag = 0, I && f2 && vg(b), Xi(null, b, e, c), b = b.child);
      return b;
    case 16:
      d = b.elementType;
      a: {
        ij(a, b);
        a = b.pendingProps;
        e = d._init;
        d = e(d._payload);
        b.type = d;
        e = b.tag = Zk(d);
        a = Ci(d, a);
        switch (e) {
          case 0:
            b = cj(null, b, d, a, c);
            break a;
          case 1:
            b = hj(null, b, d, a, c);
            break a;
          case 11:
            b = Yi(null, b, d, a, c);
            break a;
          case 14:
            b = $i(null, b, d, Ci(d.type, a), c);
            break a;
        }
        throw Error(p(
          306,
          d,
          ""
        ));
      }
      return b;
    case 0:
      return d = b.type, e = b.pendingProps, e = b.elementType === d ? e : Ci(d, e), cj(a, b, d, e, c);
    case 1:
      return d = b.type, e = b.pendingProps, e = b.elementType === d ? e : Ci(d, e), hj(a, b, d, e, c);
    case 3:
      a: {
        kj(b);
        if (null === a) throw Error(p(387));
        d = b.pendingProps;
        f2 = b.memoizedState;
        e = f2.element;
        lh(a, b);
        qh(b, d, null, c);
        var g = b.memoizedState;
        d = g.element;
        if (f2.isDehydrated) if (f2 = { element: d, isDehydrated: false, cache: g.cache, pendingSuspenseBoundaries: g.pendingSuspenseBoundaries, transitions: g.transitions }, b.updateQueue.baseState = f2, b.memoizedState = f2, b.flags & 256) {
          e = Ji(Error(p(423)), b);
          b = lj(a, b, d, c, e);
          break a;
        } else if (d !== e) {
          e = Ji(Error(p(424)), b);
          b = lj(a, b, d, c, e);
          break a;
        } else for (yg = Lf(b.stateNode.containerInfo.firstChild), xg = b, I = true, zg = null, c = Vg(b, null, d, c), b.child = c; c; ) c.flags = c.flags & -3 | 4096, c = c.sibling;
        else {
          Ig();
          if (d === e) {
            b = Zi(a, b, c);
            break a;
          }
          Xi(a, b, d, c);
        }
        b = b.child;
      }
      return b;
    case 5:
      return Ah(b), null === a && Eg(b), d = b.type, e = b.pendingProps, f2 = null !== a ? a.memoizedProps : null, g = e.children, Ef(d, e) ? g = null : null !== f2 && Ef(d, f2) && (b.flags |= 32), gj(a, b), Xi(a, b, g, c), b.child;
    case 6:
      return null === a && Eg(b), null;
    case 13:
      return oj(a, b, c);
    case 4:
      return yh(b, b.stateNode.containerInfo), d = b.pendingProps, null === a ? b.child = Ug(b, null, d, c) : Xi(a, b, d, c), b.child;
    case 11:
      return d = b.type, e = b.pendingProps, e = b.elementType === d ? e : Ci(d, e), Yi(a, b, d, e, c);
    case 7:
      return Xi(a, b, b.pendingProps, c), b.child;
    case 8:
      return Xi(a, b, b.pendingProps.children, c), b.child;
    case 12:
      return Xi(a, b, b.pendingProps.children, c), b.child;
    case 10:
      a: {
        d = b.type._context;
        e = b.pendingProps;
        f2 = b.memoizedProps;
        g = e.value;
        G(Wg, d._currentValue);
        d._currentValue = g;
        if (null !== f2) if (He(f2.value, g)) {
          if (f2.children === e.children && !Wf.current) {
            b = Zi(a, b, c);
            break a;
          }
        } else for (f2 = b.child, null !== f2 && (f2.return = b); null !== f2; ) {
          var h = f2.dependencies;
          if (null !== h) {
            g = f2.child;
            for (var k2 = h.firstContext; null !== k2; ) {
              if (k2.context === d) {
                if (1 === f2.tag) {
                  k2 = mh(-1, c & -c);
                  k2.tag = 2;
                  var l2 = f2.updateQueue;
                  if (null !== l2) {
                    l2 = l2.shared;
                    var m2 = l2.pending;
                    null === m2 ? k2.next = k2 : (k2.next = m2.next, m2.next = k2);
                    l2.pending = k2;
                  }
                }
                f2.lanes |= c;
                k2 = f2.alternate;
                null !== k2 && (k2.lanes |= c);
                bh(
                  f2.return,
                  c,
                  b
                );
                h.lanes |= c;
                break;
              }
              k2 = k2.next;
            }
          } else if (10 === f2.tag) g = f2.type === b.type ? null : f2.child;
          else if (18 === f2.tag) {
            g = f2.return;
            if (null === g) throw Error(p(341));
            g.lanes |= c;
            h = g.alternate;
            null !== h && (h.lanes |= c);
            bh(g, c, b);
            g = f2.sibling;
          } else g = f2.child;
          if (null !== g) g.return = f2;
          else for (g = f2; null !== g; ) {
            if (g === b) {
              g = null;
              break;
            }
            f2 = g.sibling;
            if (null !== f2) {
              f2.return = g.return;
              g = f2;
              break;
            }
            g = g.return;
          }
          f2 = g;
        }
        Xi(a, b, e.children, c);
        b = b.child;
      }
      return b;
    case 9:
      return e = b.type, d = b.pendingProps.children, ch(b, c), e = eh(e), d = d(e), b.flags |= 1, Xi(a, b, d, c), b.child;
    case 14:
      return d = b.type, e = Ci(d, b.pendingProps), e = Ci(d.type, e), $i(a, b, d, e, c);
    case 15:
      return bj(a, b, b.type, b.pendingProps, c);
    case 17:
      return d = b.type, e = b.pendingProps, e = b.elementType === d ? e : Ci(d, e), ij(a, b), b.tag = 1, Zf(d) ? (a = true, cg(b)) : a = false, ch(b, c), Gi(b, d, e), Ii(b, d, e, c), jj(null, b, d, true, a, c);
    case 19:
      return xj(a, b, c);
    case 22:
      return dj(a, b, c);
  }
  throw Error(p(156, b.tag));
};
function Fk(a, b) {
  return ac(a, b);
}
function $k(a, b, c, d) {
  this.tag = a;
  this.key = c;
  this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null;
  this.index = 0;
  this.ref = null;
  this.pendingProps = b;
  this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null;
  this.mode = d;
  this.subtreeFlags = this.flags = 0;
  this.deletions = null;
  this.childLanes = this.lanes = 0;
  this.alternate = null;
}
function Bg(a, b, c, d) {
  return new $k(a, b, c, d);
}
function aj(a) {
  a = a.prototype;
  return !(!a || !a.isReactComponent);
}
function Zk(a) {
  if ("function" === typeof a) return aj(a) ? 1 : 0;
  if (void 0 !== a && null !== a) {
    a = a.$$typeof;
    if (a === Da) return 11;
    if (a === Ga) return 14;
  }
  return 2;
}
function Pg(a, b) {
  var c = a.alternate;
  null === c ? (c = Bg(a.tag, b, a.key, a.mode), c.elementType = a.elementType, c.type = a.type, c.stateNode = a.stateNode, c.alternate = a, a.alternate = c) : (c.pendingProps = b, c.type = a.type, c.flags = 0, c.subtreeFlags = 0, c.deletions = null);
  c.flags = a.flags & 14680064;
  c.childLanes = a.childLanes;
  c.lanes = a.lanes;
  c.child = a.child;
  c.memoizedProps = a.memoizedProps;
  c.memoizedState = a.memoizedState;
  c.updateQueue = a.updateQueue;
  b = a.dependencies;
  c.dependencies = null === b ? null : { lanes: b.lanes, firstContext: b.firstContext };
  c.sibling = a.sibling;
  c.index = a.index;
  c.ref = a.ref;
  return c;
}
function Rg(a, b, c, d, e, f2) {
  var g = 2;
  d = a;
  if ("function" === typeof a) aj(a) && (g = 1);
  else if ("string" === typeof a) g = 5;
  else a: switch (a) {
    case ya:
      return Tg(c.children, e, f2, b);
    case za:
      g = 8;
      e |= 8;
      break;
    case Aa:
      return a = Bg(12, c, b, e | 2), a.elementType = Aa, a.lanes = f2, a;
    case Ea:
      return a = Bg(13, c, b, e), a.elementType = Ea, a.lanes = f2, a;
    case Fa:
      return a = Bg(19, c, b, e), a.elementType = Fa, a.lanes = f2, a;
    case Ia:
      return pj(c, e, f2, b);
    default:
      if ("object" === typeof a && null !== a) switch (a.$$typeof) {
        case Ba:
          g = 10;
          break a;
        case Ca:
          g = 9;
          break a;
        case Da:
          g = 11;
          break a;
        case Ga:
          g = 14;
          break a;
        case Ha:
          g = 16;
          d = null;
          break a;
      }
      throw Error(p(130, null == a ? a : typeof a, ""));
  }
  b = Bg(g, c, b, e);
  b.elementType = a;
  b.type = d;
  b.lanes = f2;
  return b;
}
function Tg(a, b, c, d) {
  a = Bg(7, a, d, b);
  a.lanes = c;
  return a;
}
function pj(a, b, c, d) {
  a = Bg(22, a, d, b);
  a.elementType = Ia;
  a.lanes = c;
  a.stateNode = { isHidden: false };
  return a;
}
function Qg(a, b, c) {
  a = Bg(6, a, null, b);
  a.lanes = c;
  return a;
}
function Sg(a, b, c) {
  b = Bg(4, null !== a.children ? a.children : [], a.key, b);
  b.lanes = c;
  b.stateNode = { containerInfo: a.containerInfo, pendingChildren: null, implementation: a.implementation };
  return b;
}
function al(a, b, c, d, e) {
  this.tag = b;
  this.containerInfo = a;
  this.finishedWork = this.pingCache = this.current = this.pendingChildren = null;
  this.timeoutHandle = -1;
  this.callbackNode = this.pendingContext = this.context = null;
  this.callbackPriority = 0;
  this.eventTimes = zc(0);
  this.expirationTimes = zc(-1);
  this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0;
  this.entanglements = zc(0);
  this.identifierPrefix = d;
  this.onRecoverableError = e;
  this.mutableSourceEagerHydrationData = null;
}
function bl(a, b, c, d, e, f2, g, h, k2) {
  a = new al(a, b, c, h, k2);
  1 === b ? (b = 1, true === f2 && (b |= 8)) : b = 0;
  f2 = Bg(3, null, null, b);
  a.current = f2;
  f2.stateNode = a;
  f2.memoizedState = { element: d, isDehydrated: c, cache: null, transitions: null, pendingSuspenseBoundaries: null };
  kh(f2);
  return a;
}
function cl(a, b, c) {
  var d = 3 < arguments.length && void 0 !== arguments[3] ? arguments[3] : null;
  return { $$typeof: wa, key: null == d ? null : "" + d, children: a, containerInfo: b, implementation: c };
}
function dl(a) {
  if (!a) return Vf;
  a = a._reactInternals;
  a: {
    if (Vb(a) !== a || 1 !== a.tag) throw Error(p(170));
    var b = a;
    do {
      switch (b.tag) {
        case 3:
          b = b.stateNode.context;
          break a;
        case 1:
          if (Zf(b.type)) {
            b = b.stateNode.__reactInternalMemoizedMergedChildContext;
            break a;
          }
      }
      b = b.return;
    } while (null !== b);
    throw Error(p(171));
  }
  if (1 === a.tag) {
    var c = a.type;
    if (Zf(c)) return bg(a, c, b);
  }
  return b;
}
function el(a, b, c, d, e, f2, g, h, k2) {
  a = bl(c, d, true, a, e, f2, g, h, k2);
  a.context = dl(null);
  c = a.current;
  d = R();
  e = yi(c);
  f2 = mh(d, e);
  f2.callback = void 0 !== b && null !== b ? b : null;
  nh(c, f2, e);
  a.current.lanes = e;
  Ac(a, e, d);
  Dk(a, d);
  return a;
}
function fl(a, b, c, d) {
  var e = b.current, f2 = R(), g = yi(e);
  c = dl(c);
  null === b.context ? b.context = c : b.pendingContext = c;
  b = mh(f2, g);
  b.payload = { element: a };
  d = void 0 === d ? null : d;
  null !== d && (b.callback = d);
  a = nh(e, b, g);
  null !== a && (gi(a, e, g, f2), oh(a, e, g));
  return g;
}
function gl(a) {
  a = a.current;
  if (!a.child) return null;
  switch (a.child.tag) {
    case 5:
      return a.child.stateNode;
    default:
      return a.child.stateNode;
  }
}
function hl(a, b) {
  a = a.memoizedState;
  if (null !== a && null !== a.dehydrated) {
    var c = a.retryLane;
    a.retryLane = 0 !== c && c < b ? c : b;
  }
}
function il(a, b) {
  hl(a, b);
  (a = a.alternate) && hl(a, b);
}
function jl() {
  return null;
}
var kl = "function" === typeof reportError ? reportError : function(a) {
  console.error(a);
};
function ll(a) {
  this._internalRoot = a;
}
ml.prototype.render = ll.prototype.render = function(a) {
  var b = this._internalRoot;
  if (null === b) throw Error(p(409));
  fl(a, b, null, null);
};
ml.prototype.unmount = ll.prototype.unmount = function() {
  var a = this._internalRoot;
  if (null !== a) {
    this._internalRoot = null;
    var b = a.containerInfo;
    Rk(function() {
      fl(null, a, null, null);
    });
    b[uf] = null;
  }
};
function ml(a) {
  this._internalRoot = a;
}
ml.prototype.unstable_scheduleHydration = function(a) {
  if (a) {
    var b = Hc();
    a = { blockedOn: null, target: a, priority: b };
    for (var c = 0; c < Qc.length && 0 !== b && b < Qc[c].priority; c++) ;
    Qc.splice(c, 0, a);
    0 === c && Vc(a);
  }
};
function nl(a) {
  return !(!a || 1 !== a.nodeType && 9 !== a.nodeType && 11 !== a.nodeType);
}
function ol(a) {
  return !(!a || 1 !== a.nodeType && 9 !== a.nodeType && 11 !== a.nodeType && (8 !== a.nodeType || " react-mount-point-unstable " !== a.nodeValue));
}
function pl() {
}
function ql(a, b, c, d, e) {
  if (e) {
    if ("function" === typeof d) {
      var f2 = d;
      d = function() {
        var a2 = gl(g);
        f2.call(a2);
      };
    }
    var g = el(b, d, a, 0, null, false, false, "", pl);
    a._reactRootContainer = g;
    a[uf] = g.current;
    sf(8 === a.nodeType ? a.parentNode : a);
    Rk();
    return g;
  }
  for (; e = a.lastChild; ) a.removeChild(e);
  if ("function" === typeof d) {
    var h = d;
    d = function() {
      var a2 = gl(k2);
      h.call(a2);
    };
  }
  var k2 = bl(a, 0, false, null, null, false, false, "", pl);
  a._reactRootContainer = k2;
  a[uf] = k2.current;
  sf(8 === a.nodeType ? a.parentNode : a);
  Rk(function() {
    fl(b, k2, c, d);
  });
  return k2;
}
function rl(a, b, c, d, e) {
  var f2 = c._reactRootContainer;
  if (f2) {
    var g = f2;
    if ("function" === typeof e) {
      var h = e;
      e = function() {
        var a2 = gl(g);
        h.call(a2);
      };
    }
    fl(b, g, a, e);
  } else g = ql(c, b, a, e, d);
  return gl(g);
}
Ec = function(a) {
  switch (a.tag) {
    case 3:
      var b = a.stateNode;
      if (b.current.memoizedState.isDehydrated) {
        var c = tc(b.pendingLanes);
        0 !== c && (Cc(b, c | 1), Dk(b, B()), 0 === (K$5 & 6) && (Gj = B() + 500, jg()));
      }
      break;
    case 13:
      Rk(function() {
        var b2 = ih(a, 1);
        if (null !== b2) {
          var c2 = R();
          gi(b2, a, 1, c2);
        }
      }), il(a, 1);
  }
};
Fc = function(a) {
  if (13 === a.tag) {
    var b = ih(a, 134217728);
    if (null !== b) {
      var c = R();
      gi(b, a, 134217728, c);
    }
    il(a, 134217728);
  }
};
Gc = function(a) {
  if (13 === a.tag) {
    var b = yi(a), c = ih(a, b);
    if (null !== c) {
      var d = R();
      gi(c, a, b, d);
    }
    il(a, b);
  }
};
Hc = function() {
  return C$1;
};
Ic = function(a, b) {
  var c = C$1;
  try {
    return C$1 = a, b();
  } finally {
    C$1 = c;
  }
};
yb = function(a, b, c) {
  switch (b) {
    case "input":
      bb(a, c);
      b = c.name;
      if ("radio" === c.type && null != b) {
        for (c = a; c.parentNode; ) c = c.parentNode;
        c = c.querySelectorAll("input[name=" + JSON.stringify("" + b) + '][type="radio"]');
        for (b = 0; b < c.length; b++) {
          var d = c[b];
          if (d !== a && d.form === a.form) {
            var e = Db(d);
            if (!e) throw Error(p(90));
            Wa(d);
            bb(d, e);
          }
        }
      }
      break;
    case "textarea":
      ib(a, c);
      break;
    case "select":
      b = c.value, null != b && fb(a, !!c.multiple, b, false);
  }
};
Gb = Qk;
Hb = Rk;
var sl = { usingClientEntryPoint: false, Events: [Cb, ue, Db, Eb, Fb, Qk] }, tl = { findFiberByHostInstance: Wc, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" };
var ul = { bundleType: tl.bundleType, version: tl.version, rendererPackageName: tl.rendererPackageName, rendererConfig: tl.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: ua.ReactCurrentDispatcher, findHostInstanceByFiber: function(a) {
  a = Zb(a);
  return null === a ? null : a.stateNode;
}, findFiberByHostInstance: tl.findFiberByHostInstance || jl, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
if ("undefined" !== typeof __REACT_DEVTOOLS_GLOBAL_HOOK__) {
  var vl = __REACT_DEVTOOLS_GLOBAL_HOOK__;
  if (!vl.isDisabled && vl.supportsFiber) try {
    kc = vl.inject(ul), lc = vl;
  } catch (a) {
  }
}
reactDom_production_min.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = sl;
reactDom_production_min.createPortal = function(a, b) {
  var c = 2 < arguments.length && void 0 !== arguments[2] ? arguments[2] : null;
  if (!nl(b)) throw Error(p(200));
  return cl(a, b, null, c);
};
reactDom_production_min.createRoot = function(a, b) {
  if (!nl(a)) throw Error(p(299));
  var c = false, d = "", e = kl;
  null !== b && void 0 !== b && (true === b.unstable_strictMode && (c = true), void 0 !== b.identifierPrefix && (d = b.identifierPrefix), void 0 !== b.onRecoverableError && (e = b.onRecoverableError));
  b = bl(a, 1, false, null, null, c, false, d, e);
  a[uf] = b.current;
  sf(8 === a.nodeType ? a.parentNode : a);
  return new ll(b);
};
reactDom_production_min.findDOMNode = function(a) {
  if (null == a) return null;
  if (1 === a.nodeType) return a;
  var b = a._reactInternals;
  if (void 0 === b) {
    if ("function" === typeof a.render) throw Error(p(188));
    a = Object.keys(a).join(",");
    throw Error(p(268, a));
  }
  a = Zb(b);
  a = null === a ? null : a.stateNode;
  return a;
};
reactDom_production_min.flushSync = function(a) {
  return Rk(a);
};
reactDom_production_min.hydrate = function(a, b, c) {
  if (!ol(b)) throw Error(p(200));
  return rl(null, a, b, true, c);
};
reactDom_production_min.hydrateRoot = function(a, b, c) {
  if (!nl(a)) throw Error(p(405));
  var d = null != c && c.hydratedSources || null, e = false, f2 = "", g = kl;
  null !== c && void 0 !== c && (true === c.unstable_strictMode && (e = true), void 0 !== c.identifierPrefix && (f2 = c.identifierPrefix), void 0 !== c.onRecoverableError && (g = c.onRecoverableError));
  b = el(b, null, a, 1, null != c ? c : null, e, false, f2, g);
  a[uf] = b.current;
  sf(a);
  if (d) for (a = 0; a < d.length; a++) c = d[a], e = c._getVersion, e = e(c._source), null == b.mutableSourceEagerHydrationData ? b.mutableSourceEagerHydrationData = [c, e] : b.mutableSourceEagerHydrationData.push(
    c,
    e
  );
  return new ml(b);
};
reactDom_production_min.render = function(a, b, c) {
  if (!ol(b)) throw Error(p(200));
  return rl(null, a, b, false, c);
};
reactDom_production_min.unmountComponentAtNode = function(a) {
  if (!ol(a)) throw Error(p(40));
  return a._reactRootContainer ? (Rk(function() {
    rl(null, null, a, false, function() {
      a._reactRootContainer = null;
      a[uf] = null;
    });
  }), true) : false;
};
reactDom_production_min.unstable_batchedUpdates = Qk;
reactDom_production_min.unstable_renderSubtreeIntoContainer = function(a, b, c, d) {
  if (!ol(c)) throw Error(p(200));
  if (null == a || void 0 === a._reactInternals) throw Error(p(38));
  return rl(a, b, c, false, d);
};
reactDom_production_min.version = "18.3.1-next-f1338f8080-20240426";
function checkDCE() {
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ === "undefined" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE !== "function") {
    return;
  }
  try {
    __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(checkDCE);
  } catch (err) {
    console.error(err);
  }
}
{
  checkDCE();
  reactDom.exports = reactDom_production_min;
}
var reactDomExports = reactDom.exports;
var m = reactDomExports;
{
  client.createRoot = m.createRoot;
  client.hydrateRoot = m.hydrateRoot;
}
const __vite_import_meta_env__$1 = {};
const createStoreImpl = (createState) => {
  let state;
  const listeners = /* @__PURE__ */ new Set();
  const setState = (partial, replace) => {
    const nextState = typeof partial === "function" ? partial(state) : partial;
    if (!Object.is(nextState, state)) {
      const previousState = state;
      state = (replace != null ? replace : typeof nextState !== "object" || nextState === null) ? nextState : Object.assign({}, state, nextState);
      listeners.forEach((listener) => listener(state, previousState));
    }
  };
  const getState = () => state;
  const getInitialState = () => initialState;
  const subscribe = (listener) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
  };
  const destroy = () => {
    if ((__vite_import_meta_env__$1 ? "pages" : void 0) !== "production") {
      console.warn(
        "[DEPRECATED] The `destroy` method will be unsupported in a future version. Instead use unsubscribe function returned by subscribe. Everything will be garbage-collected if store is garbage-collected."
      );
    }
    listeners.clear();
  };
  const api = { setState, getState, getInitialState, subscribe, destroy };
  const initialState = state = createState(setState, getState, api);
  return api;
};
const createStore = (createState) => createState ? createStoreImpl(createState) : createStoreImpl;
var withSelector = { exports: {} };
var withSelector_production = {};
var shim$2 = { exports: {} };
var useSyncExternalStoreShim_production = {};
/**
 * @license React
 * use-sync-external-store-shim.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var React$1 = reactExports;
function is$1(x2, y2) {
  return x2 === y2 && (0 !== x2 || 1 / x2 === 1 / y2) || x2 !== x2 && y2 !== y2;
}
var objectIs$1 = "function" === typeof Object.is ? Object.is : is$1, useState = React$1.useState, useEffect$1 = React$1.useEffect, useLayoutEffect = React$1.useLayoutEffect, useDebugValue$2 = React$1.useDebugValue;
function useSyncExternalStore$2(subscribe, getSnapshot) {
  var value = getSnapshot(), _useState = useState({ inst: { value, getSnapshot } }), inst = _useState[0].inst, forceUpdate = _useState[1];
  useLayoutEffect(
    function() {
      inst.value = value;
      inst.getSnapshot = getSnapshot;
      checkIfSnapshotChanged(inst) && forceUpdate({ inst });
    },
    [subscribe, value, getSnapshot]
  );
  useEffect$1(
    function() {
      checkIfSnapshotChanged(inst) && forceUpdate({ inst });
      return subscribe(function() {
        checkIfSnapshotChanged(inst) && forceUpdate({ inst });
      });
    },
    [subscribe]
  );
  useDebugValue$2(value);
  return value;
}
function checkIfSnapshotChanged(inst) {
  var latestGetSnapshot = inst.getSnapshot;
  inst = inst.value;
  try {
    var nextValue = latestGetSnapshot();
    return !objectIs$1(inst, nextValue);
  } catch (error) {
    return true;
  }
}
function useSyncExternalStore$1(subscribe, getSnapshot) {
  return getSnapshot();
}
var shim$1 = "undefined" === typeof window || "undefined" === typeof window.document || "undefined" === typeof window.document.createElement ? useSyncExternalStore$1 : useSyncExternalStore$2;
useSyncExternalStoreShim_production.useSyncExternalStore = void 0 !== React$1.useSyncExternalStore ? React$1.useSyncExternalStore : shim$1;
{
  shim$2.exports = useSyncExternalStoreShim_production;
}
var shimExports = shim$2.exports;
/**
 * @license React
 * use-sync-external-store-shim/with-selector.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var React = reactExports, shim = shimExports;
function is(x2, y2) {
  return x2 === y2 && (0 !== x2 || 1 / x2 === 1 / y2) || x2 !== x2 && y2 !== y2;
}
var objectIs = "function" === typeof Object.is ? Object.is : is, useSyncExternalStore = shim.useSyncExternalStore, useRef = React.useRef, useEffect = React.useEffect, useMemo = React.useMemo, useDebugValue$1 = React.useDebugValue;
withSelector_production.useSyncExternalStoreWithSelector = function(subscribe, getSnapshot, getServerSnapshot, selector, isEqual) {
  var instRef = useRef(null);
  if (null === instRef.current) {
    var inst = { hasValue: false, value: null };
    instRef.current = inst;
  } else inst = instRef.current;
  instRef = useMemo(
    function() {
      function memoizedSelector(nextSnapshot) {
        if (!hasMemo) {
          hasMemo = true;
          memoizedSnapshot = nextSnapshot;
          nextSnapshot = selector(nextSnapshot);
          if (void 0 !== isEqual && inst.hasValue) {
            var currentSelection = inst.value;
            if (isEqual(currentSelection, nextSnapshot))
              return memoizedSelection = currentSelection;
          }
          return memoizedSelection = nextSnapshot;
        }
        currentSelection = memoizedSelection;
        if (objectIs(memoizedSnapshot, nextSnapshot)) return currentSelection;
        var nextSelection = selector(nextSnapshot);
        if (void 0 !== isEqual && isEqual(currentSelection, nextSelection))
          return memoizedSnapshot = nextSnapshot, currentSelection;
        memoizedSnapshot = nextSnapshot;
        return memoizedSelection = nextSelection;
      }
      var hasMemo = false, memoizedSnapshot, memoizedSelection, maybeGetServerSnapshot = void 0 === getServerSnapshot ? null : getServerSnapshot;
      return [
        function() {
          return memoizedSelector(getSnapshot());
        },
        null === maybeGetServerSnapshot ? void 0 : function() {
          return memoizedSelector(maybeGetServerSnapshot());
        }
      ];
    },
    [getSnapshot, getServerSnapshot, selector, isEqual]
  );
  var value = useSyncExternalStore(subscribe, instRef[0], instRef[1]);
  useEffect(
    function() {
      inst.hasValue = true;
      inst.value = value;
    },
    [value]
  );
  useDebugValue$1(value);
  return value;
};
{
  withSelector.exports = withSelector_production;
}
var withSelectorExports = withSelector.exports;
const useSyncExternalStoreExports = /* @__PURE__ */ getDefaultExportFromCjs(withSelectorExports);
const __vite_import_meta_env__ = {};
const { useDebugValue } = React$2;
const { useSyncExternalStoreWithSelector } = useSyncExternalStoreExports;
let didWarnAboutEqualityFn = false;
const identity = (arg) => arg;
function useStore(api, selector = identity, equalityFn) {
  if ((__vite_import_meta_env__ ? "pages" : void 0) !== "production" && equalityFn && !didWarnAboutEqualityFn) {
    console.warn(
      "[DEPRECATED] Use `createWithEqualityFn` instead of `create` or use `useStoreWithEqualityFn` instead of `useStore`. They can be imported from 'zustand/traditional'. https://github.com/pmndrs/zustand/discussions/1937"
    );
    didWarnAboutEqualityFn = true;
  }
  const slice = useSyncExternalStoreWithSelector(
    api.subscribe,
    api.getState,
    api.getServerState || api.getInitialState,
    selector,
    equalityFn
  );
  useDebugValue(slice);
  return slice;
}
const createImpl = (createState) => {
  if ((__vite_import_meta_env__ ? "pages" : void 0) !== "production" && typeof createState !== "function") {
    console.warn(
      "[DEPRECATED] Passing a vanilla store will be unsupported in a future version. Instead use `import { useStore } from 'zustand'`."
    );
  }
  const api = typeof createState === "function" ? createStore(createState) : createState;
  const useBoundStore = (selector, equalityFn) => useStore(api, selector, equalityFn);
  Object.assign(useBoundStore, api);
  return useBoundStore;
};
const create = (createState) => createState ? createImpl(createState) : createImpl;
const GAME_VERSION = "0.9.1-beta";
const VERSION_LABEL = `v${GAME_VERSION.replace("-beta", "")} β`;
const MEDICAL_DATA_VERSION = "dev-placeholder-0.1";
const BASE_YEAR = 2026;
function ph(id2, value, unit, endpoint, stage, opts = {}) {
  return {
    id: id2,
    disease: opts.disease ?? "prostate",
    stage,
    population: opts.population ?? "未定義（開発用）",
    treatment: opts.treatment ?? null,
    comparator: null,
    endpoint,
    value,
    unit,
    followUp: null,
    ci: null,
    conditions: opts.conditions ?? "開発用。適用条件未定義",
    design: null,
    source: null,
    doiOrPmid: null,
    year: null,
    retrievedAt: null,
    dataVersion: MEDICAL_DATA_VERSION,
    modeling: opts.modeling ?? "未定（Phase 2で決定）",
    limitations: opts.limitations ?? "開発用の仮値。実データではない",
    status: opts.status ?? "placeholder",
    ...opts
  };
}
const list$2 = [
  // ---- 疫学（患者生成） ----
  ph("PROS_EPI_AGE_MEAN", 72, "歳", "診断時年齢の平均", "全体", { modeling: "正規分布の平均として使用" }),
  ph("PROS_EPI_AGE_SD", 7, "歳", "診断時年齢の標準偏差", "全体", { modeling: "正規分布の標準偏差" }),
  ph("PROS_EPI_VISCERAL_IN_M1", 0.1, "割合", "遠隔転移例のうち内臓転移", "診断時M1"),
  ph("PROS_EPI_BRCA_PREV", 0.1, "割合", "BRCA1/2病的バリアント保有", "転移例", { modeling: "ベルヌーイ" }),
  ph("PROS_EPI_FAMHX", 0.1, "割合", "前立腺がんの家族歴", "全体"),
  // ---- Phase 2A：疾患状態・診断モデル ----
  ph("PROS_N1_NODE_COUNT_MAX", 4, "個", "N1 例の所属リンパ節転移の最大個数（一様分布）", "N1", { status: "assumption" }),
  ph("PROS_BONE_BEYOND_AXIAL_P_4PLUS", 0.6, "確率", "骨転移4個以上のとき椎体・骨盤以外にも転移がある", "M1"),
  ph("PROS_BONE_BEYOND_AXIAL_P_FEW", 0.2, "確率", "骨転移3個以下のとき椎体・骨盤以外にも転移がある", "M1"),
  ph("PROS_DISTANT_NODE_IN_M1", 0.4, "確率", "遠隔転移例の遠隔リンパ節転移", "M1"),
  ph("PROS_BRCA2_SHARE", 0.7, "割合", "BRCA 陽性のうち BRCA2 の割合", "全体"),
  ph("PROS_EPI_MSI_PREV", 0.03, "割合", "MSI-High / dMMR の割合", "進行例"),
  ph("PROS_PSMA_LOW_P", 0.1, "割合", "PSMA 発現が低い腫瘍の割合", "進行例"),
  ph("PROS_TESTO_BASELINE_MEAN", 450, "ng/dL", "未治療時のテストステロン平均", "全体", { modeling: "正規分布（SD 120）" }),
  ph("PROS_TESTO_ON_ADT", 20, "ng/dL", "ADT 中のテストステロン（典型値）", "ADT中", { modeling: "正規分布（SD 8）" }),
  ph("DX_INCIDENTAL_PER_YEAR", 0.15, "回/年", "他疾患の採血でPSAが測られる頻度", "診断前", { status: "assumption" }),
  ph("DX_CLINICAL_UNDERSTAGE_P", 0.25, "確率", "臨床T（直腸診・MRI）が真のTより1段階低く評価される", "診断", { modeling: "ベルヌーイ" }),
  ph("DX_BIOPSY_UNDERGRADE_P", 0.2, "確率", "生検の Grade Group が真の値より1段階低い（サンプリング誤差）", "診断"),
  ph("DX_CT_NODE_SENS", 0.5, "確率", "CT で所属リンパ節転移が検出される", "診断", { limitations: "個数依存は未実装" }),
  ph("DX_BONESCAN_SENS_SINGLE", 0.7, "確率", "骨シンチで骨転移1個が検出される", "診断", { limitations: "病変個数が多い場合は必ず検出とする仮定" }),
  ph("PATH_MARGIN_POS_T2", 0.15, "確率", "全摘標本の断端陽性（pT2）", "根治"),
  ph("PATH_MARGIN_POS_T3", 0.4, "確率", "全摘標本の断端陽性（pT3以上）", "根治"),
  ph("PATH_PLND_NODES_EXAMINED", 12, "個", "リンパ節郭清で検索される個数（典型値）", "根治", { status: "assumption" }),
  ph("PATH_PLND_MIN_RISK", 0, "区分", "リンパ節郭清を行う最低リスク（0=中間以上で実施）", "根治", { status: "assumption", limitations: "ノモグラムによる判断は未実装" }),
  ph("ORG_HB_MEAN", 13.8, "g/dL", "ヘモグロビン平均（CKDなし）", "全体", { disease: "general", modeling: "正規分布（SD 1.0）" }),
  ph("ORG_HB_MEAN_CKD", 12.2, "g/dL", "ヘモグロビン平均（CKDあり）", "全体", { disease: "general" }),
  ph("ORG_PLT_MEAN", 22, "×10^4/μL", "血小板数平均", "全体", { disease: "general", modeling: "正規分布（SD 5）" }),
  ph("ORG_LIVER_ABN_P", 0.05, "確率", "肝機能異常（AST/ALT上昇）", "全体", { disease: "general" }),
  ph("PROS_PSADT_MIN_MEASURES", 3, "回", "PSA倍加時間の計算に必要な測定回数", "全般", { status: "assumption" }),
  // ---- PSA動態 ----
  ph("PROS_PSA_DT_LOCAL_MONTHS", 36, "月", "限局性のPSA倍加時間（中央値）", "限局性", { modeling: "対数正規分布の中央値" }),
  ph("PROS_PSA_DT_ADV_MONTHS", 12, "月", "進行例のPSA倍加時間（中央値）", "進行例"),
  ph("PROS_PSA_DT_CRPC_MONTHS", 4, "月", "CRPCのPSA倍加時間（中央値）", "CRPC"),
  // ---- 診断 ----
  ph("DX_PSA_CUTOFF", 4, "ng/mL", "PSA精査基準値", "検診", { modeling: "閾値", limitations: "年齢階層別基準値は未実装" }),
  ph("DX_SCREEN_OFFER_PER_YEAR", 0.55, "回/年", "健診でPSA検査を勧められる頻度", "診断前", { status: "assumption", modeling: "ゲーム演出上の仮定" }),
  ph("DX_LUTS_PER_YEAR", 0.25, "回/年", "排尿症状が気になる頻度", "診断前", { status: "assumption" }),
  ph("DX_METS_SYMPTOM_DELAY_MONTHS", 8, "月", "骨転移から痛みの自覚までの期間（中央値）", "転移", { modeling: "指数分布" }),
  ph("DX_BCR_RP_THRESHOLD", 0.2, "ng/mL", "全摘後の生化学的再発の判定値（再検で確認）", "根治後", { modeling: "閾値。0.2以上が2回続いたら再発", status: "assumption", limitations: "開発責任者の方針（2026-12-09）で採用した定義。出典の記入が必要" }),
  ph("DX_BCR_RT_NADIR_PLUS", 2, "ng/mL", "放射線後の生化学的再発（最低値＋）", "根治後", { modeling: "閾値（Phoenix 定義）", status: "assumption", limitations: "開発責任者の方針（2026-12-09）で採用した定義。出典の記入が必要" }),
  ph("DX_IMAGING_DETECT_PSA", 2, "ng/mL", "従来画像で転移が見つかりやすくなるPSA", "再発", { status: "assumption" }),
  // ---- 自然経過（無治療） ----
  ph("PROS_NH_TTM_LOW_YEARS", 100, "年", "無治療での転移までの期間（低リスク）", "限局性・低", { status: "assumption", modeling: "指数分布の中央値", limitations: "医学的に検証されていない仮定（Phase 5B-2 で 18年→100年。Grade Group 1 の転移能が低いことを反映し、監視療法群の転移・がん死が ProtecT の active monitoring 群（全リスク、医師確認済みの較正参考データ）を下回るよう設定）" }),
  ph("PROS_NH_TTM_INT_YEARS", 25, "年", "無治療での転移までの期間（中間リスク）", "限局性・中間", { status: "assumption", modeling: "指数分布の中央値", limitations: "医学的に検証されていない仮定（Phase 5B-2 で 10年→25年）。無治療の中間・高リスクで15年のがん死が、PSA 検診以前の臨床的に見つかったがんを対象とした試験の水準を明らかに超えていたため、緩やかにした。出典での確認は今後のアップデート" }),
  ph("PROS_NH_TTM_HIGH_YEARS", 10, "年", "無治療での転移までの期間（高リスク）", "限局性・高", { status: "assumption", modeling: "指数分布の中央値", limitations: "医学的に検証されていない仮定（Phase 5B-2 で 5年→10年）。無治療の中間・高リスクで15年のがん死が、PSA 検診以前の臨床的に見つかったがんを対象とした試験の水準を明らかに超えていたため、緩やかにした。出典での確認は今後のアップデート" }),
  ph("PROS_NH_TTM_N1_YEARS", 2.5, "年", "無治療での遠隔転移までの期間（N1）", "N1"),
  ph("PROS_AS_RECLASS_YEARS", 5, "年", "監視療法中の再分類・治療移行（中央値）", "監視療法", { treatment: "監視療法" }),
  // ---- 根治治療 ----
  ph("PROS_CUR_CURE_LOW", 0.92, "割合", "根治治療後に長期無再発（低リスク）", "限局性・低", { modeling: "Mixture cure modelの治癒割合" }),
  ph("PROS_CUR_CURE_INT", 0.8, "割合", "根治治療後に長期無再発（中間リスク）", "限局性・中間"),
  ph("PROS_CUR_CURE_HIGH", 0.6, "割合", "根治治療後に長期無再発（高リスク）", "高リスク・局所進行"),
  ph("PROS_CUR_CURE_N1", 0.4, "割合", "根治治療後に長期無再発（N1）", "N1"),
  ph("PROS_CUR_RT_EXTRA_CONTROL", 0.55, "割合", "照射の非治癒例のうち、手術後の救済照射で治る分に相当して長期制御とみなす割合", "根治", { status: "assumption", modeling: "照射の治癒割合 = 基本の治癒割合 + (1 − 基本) × この値。手術にだけ救済照射の治癒があるため生じる根拠のない差を打ち消す", limitations: "医学的に検証されていない仮定（Phase 5B-2）。ProtecT（手術と照射で追跡期間中の転移・がん死が同程度、医師確認済みの較正参考データ）に合わせて設定" }),
  ph("PROS_CUR_BCR_MEDIAN_YEARS", 3, "年", "非治癒例の生化学的再発までの期間", "根治後", { modeling: "対数正規分布の中央値" }),
  ph("PROS_BCR_TO_METS_YEARS", 6, "年", "生化学的再発から転移まで（無治療）", "BCR"),
  ph("PROS_SALVAGE_CURE", 0.5, "割合", "救済治療後に長期無再発", "BCR", { treatment: "救済照射" }),
  ph("PROS_M0_ADT_TTCRPC_YEARS", 5, "年", "非転移例でADTを行った場合の去勢抵抗性化まで", "M0", { treatment: "ADT" }),
  ph("PROS_BCR_ADT_TTM_YEARS", 9, "年", "BCRにADTを行った場合の転移まで", "BCR", { treatment: "ADT" }),
  // ---- mHSPC ----
  ph("PROS_MHSPC_TTCRPC_ADT_YEARS", 1.3, "年", "去勢抵抗性化まで（ADT単独）", "mHSPC", { treatment: "ADT" }),
  ph("PROS_MHSPC_TTCRPC_ARPI_YEARS", 3, "年", "去勢抵抗性化まで（ADT+ARPI）", "mHSPC", { treatment: "ADT+ARPI" }),
  ph("PROS_MHSPC_TTCRPC_TRIPLET_YEARS", 3.5, "年", "去勢抵抗性化まで（ADT+ARPI+ドセタキセル）", "mHSPC", { treatment: "Triplet" }),
  ph("PROS_MHSPC_HIGHVOL_FACTOR", 0.6, "倍", "High volumeで期間を短縮する係数", "mHSPC", { status: "assumption" }),
  ph("PROS_UNTREATED_METS_DEATH_YEARS", 1.5, "年", "転移例で治療を受けない場合のがん死まで", "転移"),
  // ---- nmCRPC ----
  ph("PROS_NMCRPC_TTM_ARPI_YEARS", 3.3, "年", "転移出現まで（ARPI）", "nmCRPC", { treatment: "ARPI" }),
  ph("PROS_NMCRPC_TTM_ADT_YEARS", 1.5, "年", "転移出現まで（ADT継続のみ）", "nmCRPC"),
  // ---- mCRPC ----
  ph("PROS_MCRPC_PFS_DOC_MONTHS", 8, "月", "病勢進行まで（ドセタキセル）", "mCRPC", { treatment: "Docetaxel" }),
  ph("PROS_MCRPC_PFS_ARPI_MONTHS", 9, "月", "病勢進行まで（ARPI）", "mCRPC", { treatment: "ARPI" }),
  ph("PROS_MCRPC_PFS_CABA_MONTHS", 6, "月", "病勢進行まで（カバジタキセル）", "mCRPC", { treatment: "Cabazitaxel" }),
  ph("PROS_MCRPC_PFS_RA_MONTHS", 6, "月", "病勢進行まで（Ra-223）", "mCRPC", { treatment: "Radium-223" }),
  ph("PROS_MCRPC_PFS_ICI_MONTHS", 6, "月", "病勢進行まで（免疫チェックポイント阻害薬・MSI-High）", "mCRPC", { treatment: "Pembrolizumab", limitations: "MSI-High 例はまれで、データが限られる" }),
  ph("PROS_MCRPC_PFS_PARP_MONTHS", 7, "月", "病勢進行まで（PARP阻害薬）", "mCRPC", { treatment: "Olaparib" }),
  ph("PROS_MCRPC_RAPID_DECLINE_P", 0.15, "確率", "病勢進行時に急速に全身状態が悪化する", "mCRPC", { status: "assumption" }),
  ph("PROS_MCRPC_PS_WORSEN_P", 0.4, "確率", "病勢進行時にPSが1段階悪化する", "mCRPC", { status: "assumption" }),
  ph("PROS_MCRPC_BSC_SURVIVAL_MONTHS", 7, "月", "積極的治療終了後のがん死まで", "mCRPC", { modeling: "指数分布の中央値" }),
  ph("PROS_TERMINAL_WINDOW_DAYS", 60, "日", "終末期として描写を開始する期間", "終末期", { status: "assumption", modeling: "演出上の区切り" }),
  // ---- 他病死（競合リスク） ----
  // ---- Phase 2C：治療効果・進行モデル（すべて仮データ） ----
  ph("RESP_MHSPC_DEEP_P", 0.6, "確率", "mHSPC 治療で PSA が十分に下がる（0.2未満）", "mHSPC", { modeling: "治療開始時に1回抽選" }),
  ph("RESP_MHSPC_NONE_P", 0.05, "確率", "mHSPC 治療で PSA がほとんど下がらない", "mHSPC"),
  ph("RESP_MHSPC_FACTOR_DEEP", 1.25, "倍", "PSA が十分に下がった場合の去勢抵抗性化までの期間の倍率", "mHSPC", { modeling: "平均がほぼ1になるよう設定" }),
  ph("RESP_MHSPC_FACTOR_PARTIAL", 0.6, "倍", "PSA の低下が部分的な場合の倍率", "mHSPC"),
  ph("RESP_MHSPC_FACTOR_NONE", 0.3, "倍", "PSA が下がらない場合の倍率", "mHSPC"),
  ph("RESP_MCRPC_DEEP_P", 0.4, "確率", "mCRPC 治療で PSA が50%以上下がる", "mCRPC", { modeling: "治療ラインごとに1回抽選。薬剤差は未実装" }),
  ph("RESP_MCRPC_NONE_P", 0.25, "確率", "mCRPC 治療で PSA が下がらない（一次抵抗性）", "mCRPC"),
  ph("RESP_MCRPC_FACTOR_DEEP", 1.35, "倍", "PSA 反応良好時の病勢進行までの期間の倍率", "mCRPC"),
  ph("RESP_MCRPC_FACTOR_PARTIAL", 1, "倍", "PSA 反応が部分的な場合の倍率", "mCRPC"),
  ph("RESP_MCRPC_FACTOR_NONE", 0.5, "倍", "PSA 反応なしの場合の倍率", "mCRPC"),
  ph("PROG_PSA_FIRST_P", 0.55, "確率", "進行が PSA 上昇から始まる（画像での進行は数か月後）", "mCRPC", { modeling: "進行の型を1回抽選" }),
  ph("PROG_RADIO_ONLY_P", 0.3, "確率", "PSA が上がらずに画像で進行する", "mCRPC", { limitations: "残り（1−2つの和）は症状で気づく臨床的進行" }),
  ph("PROG_PSA_LEAD_MONTHS", 4, "月", "PSA 上昇から画像での進行までの期間（中央値）", "mCRPC"),
  ph("IMG_INTERVAL_MCRPC_MONTHS", 3, "月", "mCRPC 治療中の定期画像検査の間隔", "経過観察", { status: "assumption" }),
  ph("IMG_INTERVAL_MHSPC_MONTHS", 6, "月", "mHSPC 治療中の定期画像検査の間隔", "経過観察", { status: "assumption" }),
  ph("IMG_INTERVAL_NMCRPC_MONTHS", 6, "月", "nmCRPC の定期画像検査の間隔", "経過観察", { status: "assumption" }),
  ph("SRE_RATE_PER_YEAR", 0.3, "回/年", "骨関連事象の発生率（去勢抵抗性・骨転移あり）", "骨転移"),
  ph("SRE_HS_FACTOR", 0.4, "倍", "ホルモン感受性の時期の骨関連事象の倍率", "骨転移"),
  ph("BMA_SRE_RR", 0.65, "倍", "骨修飾薬による骨関連事象の減少（相対リスク）", "骨転移", { treatment: "Denosumab/Zoledronic acid" }),
  ph("SRE_TYPE_FRACTURE_P", 0.45, "確率", "骨関連事象のうち病的骨折", "骨転移"),
  ph("SRE_TYPE_SCC_P", 0.1, "確率", "骨関連事象のうち脊髄圧迫", "骨転移", { limitations: "残りは痛みに対する放射線治療" }),
  ph("TX_ZOL_MIN_EGFR", 35, "mL/min", "ゾレドロン酸を提示する eGFR の下限", "治療適応", { status: "assumption", disease: "treatmentSelection" }),
  ph("AE_BMA_ONJ", 0.03, "確率", "顎骨壊死", "全般", { treatment: "骨修飾薬" }),
  ph("AE_DMAB_HYPOCA", 0.05, "確率", "低カルシウム血症", "全般", { treatment: "Denosumab" }),
  ph("COST_BMA_MONTH", 45e3, "円/月", "骨修飾薬", "全般", { disease: "economy" }),
  ph("COST_SRE_FRACTURE", 12e5, "円", "病的骨折の治療（入院・手術）", "骨転移", { disease: "economy" }),
  ph("COST_SRE_SCC", 15e5, "円", "脊髄圧迫の緊急治療（入院・照射）", "骨転移", { disease: "economy" }),
  ph("PROS_ADJ_RT_CURE_P", 0.4, "確率", "術後補助照射で残存病変が制御される", "根治後"),
  ph("PROS_ADJ_N1_CURE_P", 0.3, "確率", "pN1 に対する術後照射＋ADTで制御される", "根治後"),
  ph("PROS_SALVAGE_LOWPSA_FACTOR", 1.3, "倍", "救済照射時のPSAが0.5未満の場合の制御率の倍率", "根治後"),
  ph("PROS_SALVAGE_HIGHPSA_FACTOR", 0.6, "倍", "救済照射時のPSAが1.0超の場合の制御率の倍率", "根治後"),
  ph("PROS_MHSPC_LV_RT_FACTOR", 1.25, "倍", "低転移量 mHSPC で前立腺照射を加えた場合の去勢抵抗性化までの期間の倍率", "mHSPC"),
  ph("COST_PROSTATE_RT_MHSPC", 9e5, "円", "低転移量 mHSPC の前立腺照射一式", "mHSPC", { disease: "economy" }),
  // ---- 治療適応の判定に使う閾値（Phase 2B。開発責任者の方針（2026-12-09）で採用した定義を数値化した仮の値） ----
  ph("TX_LE_CURATIVE_MIN_YEARS", 10, "年", "根治を目指す治療（手術）・監視療法を検討する予測余命の目安", "治療適応", { status: "assumption", disease: "treatmentSelection" }),
  ph("TX_LE_RT_MIN_YEARS", 5, "年", "放射線治療（根治目的）を検討する予測余命の目安", "治療適応", { status: "assumption", disease: "treatmentSelection" }),
  ph("TX_LE_TRIPLET_MIN_YEARS", 5, "年", "Triplet 療法を検討する予測余命の目安", "治療適応", { status: "assumption", disease: "treatmentSelection" }),
  ph("TX_RP_MAX_COMORB", 2, "個", "手術を提示する併存疾患数の上限（簡略化）", "治療適応", { status: "assumption", disease: "treatmentSelection", limitations: "疾患の重さを考慮していない" }),
  ph("TX_CHEMO_MIN_PLT", 10, "×10^4/μL", "抗がん剤・Ra-223 を提示する血小板の下限", "治療適応", { status: "assumption", disease: "treatmentSelection" }),
  ph("TX_CHEMO_MIN_HB", 9, "g/dL", "抗がん剤・PARP阻害薬を提示するHbの下限", "治療適応", { status: "assumption", disease: "treatmentSelection" }),
  ph("TX_RA_MIN_HB", 10, "g/dL", "Ra-223 を提示するHbの下限", "治療適応", { status: "assumption", disease: "treatmentSelection" }),
  ph("TX_BCR_HIGHRISK_PSADT_MONTHS", 12, "月", "生化学的再発で早めのADTを勧めるPSA倍加時間の目安", "治療適応", { status: "assumption", disease: "treatmentSelection" }),
  ph("TX_NMCRPC_PSADT_MAX_MONTHS", 10, "月", "nmCRPC で新規ホルモン薬の追加を勧めるPSA倍加時間の目安", "治療適応", { status: "assumption", disease: "treatmentSelection" }),
  ph("OTH_GOMPERTZ_A", 4e-5, "/年", "他病死ハザード Gompertz a", "全体", { disease: "general", modeling: "h(age)=a·exp(b·age)", limitations: "日本の生命表から推定していない仮値" }),
  ph("OTH_GOMPERTZ_B", 0.095, "/歳", "他病死ハザード Gompertz b", "全体", { disease: "general" }),
  ph("OTH_COMORB_HR", 1.3, "倍", "併存疾患1つあたりの他病死ハザード比", "全体", { disease: "general", limitations: "根拠未確認の仮データ。疾患別の重み付けは未実装" }),
  ph("OTH_MODEL", 1, "区分", "他病死モデルの選択（0=Gompertz、1=生命表）", "全体", { disease: "general", status: "accepted", modeling: "1=生命表（令和7年簡易生命表（男）、TAB_LIFETABLE_QX_MALE）。医師の方針（2026-12-09）により切り替え", limitations: "生命表は全死因（前立腺がん死を含む）の一般人口の値。併存疾患の倍率は OTH_COMORB_NORMALIZE により患者全体の平均が生命表と一致するよう調整" }),
  ph("OTH_COMORB_NORMALIZE", 1, "区分", "生命表使用時、併存疾患の倍率を年齢ごとの平均で割って患者全体の平均を生命表に合わせる（1=する、0=しない）", "全体", { disease: "general", status: "accepted", modeling: "倍率の平均は TAB_COMORB_BY_AGE（仮データ）の有病割合から計算。医師の判断（2026-12-09）", limitations: "有病割合の表が仮データのため、平均の計算も仮。疾患ごとの重み付けは未実装" }),
  ph("OTH_PS2_HR", 2, "倍", "PS2 の他病死ハザード比（予測余命の計算用）", "全体", { disease: "general" }),
  ph("OTH_PS3_HR", 4, "倍", "PS3以上の他病死ハザード比（予測余命の計算用）", "全体", { disease: "general" }),
  // ---- 有害事象（発生確率） ----
  ph("AE_RP_INCONT", 0.5, "確率", "全摘後の尿失禁（一時的なものを含む）", "根治", { treatment: "前立腺全摘" }),
  ph("AE_RP_INCONT_CHRONIC", 0.12, "確率", "全摘後の尿失禁が1年以上続く", "根治", { treatment: "前立腺全摘" }),
  ph("AE_RP_ED", 0.6, "確率", "全摘後の勃起障害", "根治", { treatment: "前立腺全摘" }),
  ph("AE_RT_FREQ", 0.5, "確率", "照射中の頻尿・排尿時痛", "根治", { treatment: "外部照射" }),
  ph("AE_RT_RECTAL_LATE", 0.08, "確率", "晩期の放射線性直腸炎（血便）", "根治", { treatment: "外部照射", limitations: "開発用の仮値。発生率は後から医学データを投入する（開発責任者の方針 2026-12-09）" }),
  ph("AE_RT_CYSTITIS_LATE", 0.05, "確率", "晩期の放射線性膀胱炎（血尿）", "根治", { treatment: "外部照射", modeling: "照射後1〜6年で発現（仮）。持続1〜8か月（仮）", limitations: "開発用の仮値。発生率・発現時期は後から医学データを投入する（開発責任者の方針 2026-12-09）" }),
  ph("AE_RT_ED", 0.35, "確率", "照射後の勃起機能低下", "根治", { treatment: "外部照射" }),
  ph("AE_ADT_HOTFLASH", 0.6, "確率", "ホットフラッシュ", "全般", { treatment: "ADT" }),
  ph("AE_ADT_LIBIDO", 0.7, "確率", "性欲低下", "全般", { treatment: "ADT" }),
  ph("AE_ADT_FATIGUE", 0.4, "確率", "倦怠感", "全般", { treatment: "ADT" }),
  ph("AE_ADT_MUSCLE", 0.3, "確率", "筋力低下", "全般", { treatment: "ADT" }),
  ph("AE_ADT_BONE", 0.15, "確率", "骨粗鬆症（長期）", "全般", { treatment: "ADT" }),
  ph("AE_ADT_GYNECO", 0.1, "確率", "女性化乳房", "全般", { treatment: "ADT" }),
  ph("AE_ARPI_FATIGUE", 0.3, "確率", "倦怠感（ARPI上乗せ）", "全般", { treatment: "ARPI" }),
  ph("AE_ARPI_FALL", 0.08, "確率", "転倒・ふらつき", "全般", { treatment: "ARPI" }),
  ph("AE_DOC_FATIGUE", 0.7, "確率", "倦怠感", "全般", { treatment: "Docetaxel" }),
  ph("AE_DOC_NEURO", 0.3, "確率", "末梢神経障害", "全般", { treatment: "Docetaxel" }),
  ph("AE_DOC_FN", 0.1, "確率", "発熱性好中球減少", "全般", { treatment: "Docetaxel" }),
  ph("AE_DOC_ALOPECIA", 0.6, "確率", "脱毛", "全般", { treatment: "Docetaxel" }),
  ph("AE_DOC_NAIL", 0.3, "確率", "爪の変化・味覚の変化", "全般", { treatment: "Docetaxel" }),
  ph("AE_CABA_NEUTRO", 0.3, "確率", "好中球減少・感染", "全般", { treatment: "Cabazitaxel" }),
  ph("AE_CABA_DIARRHEA", 0.3, "確率", "下痢", "全般", { treatment: "Cabazitaxel" }),
  ph("AE_ICI_IRAE", 0.15, "確率", "免疫関連有害事象（甲状腺機能障害・皮疹など）", "全般", { treatment: "Pembrolizumab" }),
  ph("AE_PARP_ANEMIA", 0.3, "確率", "貧血", "全般", { treatment: "Olaparib" }),
  ph("AE_PARP_NAUSEA", 0.4, "確率", "悪心・食欲低下", "全般", { treatment: "Olaparib" }),
  ph("AE_RA_MARROW", 0.2, "確率", "骨髄抑制", "全般", { treatment: "Radium-223" }),
  ph("AE_PALRT_FLARE", 0.2, "確率", "緩和照射後の一時的な痛みの増強", "転移", { treatment: "緩和照射" }),
  // ---- 医療費（10割の月額） ----
  ph("COST_RP_TOTAL", 15e5, "円", "前立腺全摘（入院一式）", "根治", { disease: "economy" }),
  ph("COST_RT_HYPO_TOTAL", 15e5, "円", "外部照射（中等度寡分割）一式", "根治", { disease: "economy" }),
  ph("COST_RT_SBRT_TOTAL", 13e5, "円", "SBRT一式", "根治", { disease: "economy" }),
  ph("COST_SALVAGE_RT_TOTAL", 15e5, "円", "救済照射一式", "BCR", { disease: "economy" }),
  ph("COST_PAL_RT_TOTAL", 3e5, "円", "緩和照射一式", "転移", { disease: "economy" }),
  ph("COST_ADT_MONTH", 25e3, "円/月", "ADT", "全般", { disease: "economy" }),
  ph("COST_ARPI_MONTH", 35e4, "円/月", "ARPI", "全般", { disease: "economy" }),
  ph("COST_DOC_MONTH", 25e4, "円/月", "ドセタキセル", "全般", { disease: "economy" }),
  ph("COST_CABA_MONTH", 6e5, "円/月", "カバジタキセル", "全般", { disease: "economy" }),
  ph("COST_RA_MONTH", 7e5, "円/月", "Ra-223", "全般", { disease: "economy" }),
  ph("COST_ICI_MONTH", 75e4, "円/月", "免疫チェックポイント阻害薬", "全般", { disease: "economy" }),
  ph("COST_PARP_MONTH", 7e5, "円/月", "PARP阻害薬", "全般", { disease: "economy" }),
  ph("COST_FOLLOWUP_MONTH", 8e3, "円/月", "経過観察（受診・採血の月割）", "全般", { disease: "economy" }),
  ph("COST_PALLIATIVE_MONTH", 15e4, "円/月", "緩和ケア中心の療養", "終末期", { disease: "economy" }),
  ph("COST_WORKUP_TOTAL", 2e5, "円", "精密検査（MRI・生検・病期診断）一式", "診断", { disease: "economy" }),
  ph("COST_ALT_CLINIC", 2e6, "円", "架空の自由診療クリニックの費用", "全般", { disease: "economy", status: "assumption", limitations: "架空の金額。実在のクリニックを示さない" }),
  // ---- 社会保障（基準年の制度。未確認） ----
  ph("SS_COPAY_UNDER70", 0.3, "割合", "窓口負担（70歳未満）", "制度", { disease: "socialSecurity", limitations: "基準年の制度確認が必要" }),
  ph("SS_COPAY_70_74", 0.2, "割合", "窓口負担（70〜74歳・一般）", "制度", { disease: "socialSecurity" }),
  ph("SS_COPAY_75", 0.1, "割合", "窓口負担（75歳以上・一般）", "制度", { disease: "socialSecurity", limitations: "所得区分による2割負担等は未実装" }),
  ph("SS_SICKPAY_RATE", 0.667, "割合", "傷病手当金の支給割合", "制度", { disease: "socialSecurity" }),
  ph("SS_SICKPAY_MAX_MONTHS", 18, "月", "傷病手当金の支給期間", "制度", { disease: "socialSecurity" }),
  ph("ECON_PENSION_EMPLOYEE", 165e3, "円/月", "厚生年金受給者の年金額（男性の平均的な受給額・代表値）", "制度", { disease: "economy", status: "accepted", limitations: "おおよその代表値として採用（開発責任者の判断 2026-12-09）。出典候補：日本年金機構・厚生労働省" }),
  ph("ECON_PENSION_NATIONAL", 7e4, "円/月", "国民年金のみの年金額（満額・代表値）", "制度", { disease: "economy", status: "accepted", limitations: "おおよその代表値として採用（開発責任者の判断 2026-12-09）。出典候補：日本年金機構・厚生労働省" }),
  ph("ECON_PENSION_START_AGE", 65, "歳", "老齢年金の受給開始年齢（原則）", "制度", { disease: "economy", status: "accepted", year: 2026, modeling: "これより前に退職した場合、この年齢まで年金収入なし", limitations: "繰上げ・繰下げ受給、特別支給の老齢厚生年金は未実装。出典候補：日本年金機構" }),
  // ---- Phase 3：生活と連動する経済の代表値（すべて仮。出典候補・基準年・簡略化を明記） ----
  ph("ECON_CANCER_INSURANCE_LUMP", 1e6, "円", "がん保険の診断給付金（加入者の場合の一時金・代表値）", "経済", { disease: "economy", year: 2026, modeling: "加入の有無は患者ごとに抽選（ECON_CANCER_INSURANCE_RATE）。給付は診断後1回のみ", limitations: "出典候補：生命保険文化センター「生活保障に関する調査」等。商品により50万〜300万円と幅が大きい。基準年2026の仮値" }),
  ph("ECON_CANCER_INSURANCE_RATE", 0.4, "割合", "がん保険（特約含む）に加入している人の割合（代表値）", "経済", { disease: "economy", year: 2026, modeling: "ベルヌーイ抽選", limitations: "出典候補：生命保険文化センター「生命保険に関する全国実態調査」。年齢・性別による差は未反映" }),
  ph("ECON_PAD_MONTHLY", 4e3, "円/月", "尿もれパッドの月額（代表値）", "経済", { disease: "economy", year: 2026, modeling: "尿失禁のエピソード時に半年分をまとめて計上", limitations: "出典なし（市販価格からの概算）。使用量で大きく変わる" }),
  ph("ECON_HOSPITAL_TAXI_ROUND", 5e3, "円", "通院のタクシー代（1往復・代表値）", "経済", { disease: "economy", year: 2026, modeling: "体調不良時の通院エピソードで数回分を計上", limitations: "出典なし（地域・距離で大きく異なる）。医療費控除等は未反映" }),
  ph("ECON_HOME_MOD", 2e5, "円", "手すり設置など住宅改修費（総額・代表値）", "経済", { disease: "economy", year: 2026, modeling: "介護保険を使う場合は自己負担割合のみ計上（ECON_CARE_COPAY）", limitations: "出典候補：介護保険の住宅改修費支給（支給限度基準額20万円）。要介護認定の有無・時期は簡略化" }),
  ph("ECON_CARE_SERVICE_MONTH", 25e3, "円/月", "在宅介護サービスの自己負担（月額・代表値）", "経済", { disease: "economy", year: 2026, modeling: "介護サービスを使い始めたときに3か月分を計上", limitations: "出典候補：厚生労働省 介護給付費等実態統計。要介護度・所得区分による差は未反映" }),
  ph("ECON_CARE_COPAY", 0.1, "割合", "介護保険サービスの自己負担割合（一般）", "経済", { disease: "economy", year: 2026, modeling: "一律1割として計算", limitations: "出典候補：厚生労働省。所得により2〜3割負担となる区分は未反映" }),
  ph("ECON_CARE_LEAVE_RATE", 0.67, "割合", "家族が介護休業をとった場合の給付割合（休業前賃金に対する）", "経済", { disease: "economy", year: 2026, modeling: "子どもが介護休業をとる場面の説明文にのみ使用（患者の家計には計上しない）", limitations: "出典候補：厚生労働省 介護休業給付金。上限額・期間（通算93日）は文章で説明するのみ" }),
  ph("ECON_TRIP_COST", 15e4, "円", "家族旅行1回の費用（代表値）", "経済", { disease: "economy", year: 2026, modeling: "旅行エピソードで一回計上", limitations: "出典なし（ゲーム用の概算）" }),
  ph("ECON_WIG_COST", 4e4, "円", "医療用ウィッグ・帽子など（代表値）", "経済", { disease: "economy", year: 2026, modeling: "脱毛のエピソードで選んだ場合に計上", limitations: "出典なし（市販価格からの概算）。自治体の助成は未反映" }),
  // ---- v0.8：家計の困窮と支援 ----
  // (1) 架空の患者における代表的な金額（制度上の一律の支給額ではない）
  ph("ECON_LOAN_AMOUNT", 3e5, "円", "困窮時の借入額（架空の患者における代表的な金額）", "経済", { disease: "economy", status: "assumption", year: 2026, modeling: "プレイヤーが借入（社会福祉協議会の貸付・子どもからの借入）を選んだときに1回だけ計上", limitations: "架空の患者における代表的な金額として暫定採用（開発責任者の判断 2026-12-10）。制度上の一律の貸付額ではない。実際の生活福祉資金貸付の金額・条件・据置期間・利子は世帯の状況で異なる（出典候補：全国社会福祉協議会）" }),
  ph("ECON_LOAN_REPAY", 1e4, "円/月", "借入の毎月の返済額（架空の患者における代表的な金額）", "経済", { disease: "economy", status: "assumption", year: 2026, modeling: "借入残高がなくなるまで毎月計上。生活保護の受給中は計上しない（簡略化）", limitations: "架空の患者における代表的な金額として暫定採用（開発責任者の判断 2026-12-10）。制度上の一律の返済額ではない" }),
  ph("ECON_FAMILY_AID_MONTHLY", 3e4, "円/月", "離れて暮らす子どもからの毎月の援助（架空の患者における代表的な金額）", "経済", { disease: "economy", status: "assumption", year: 2026, modeling: "子どもに相談し、援助を受けると決めた場合のみ", limitations: "架空の患者における代表的な金額として暫定採用（開発責任者の判断 2026-12-10）" }),
  ph("ECON_SPOUSE_PARTTIME", 6e4, "円/月", "配偶者がパートで働き始めた場合の収入（額面・架空の患者における代表的な金額）", "経済", { disease: "economy", status: "assumption", year: 2026, modeling: "人生イベントで選んだ場合のみ。配偶者が65歳になったらパートは終わり、年金に切り替わる（簡略化）", limitations: "架空の患者における代表的な金額として暫定採用" }),
  ph("ECON_CAR_MONTHLY", 2e4, "円/月", "車の維持費（保険・税・燃料などの月額・架空の患者における代表的な金額）", "経済", { disease: "economy", status: "assumption", year: 2026, modeling: "車を手放した場合、生活費からこの額を差し引く（最低限の生活費は下回らない）", limitations: "架空の患者における代表的な金額。地域で大きく異なる" }),
  // (2) ゲームの仕組みとしての仮定
  ph("ECON_UNPAID_CAP_MONTHS", 3, "か月分", "未払い金として先送りできる目安（生活費の何か月分まで）", "経済", { disease: "economy", status: "assumption", year: 2026, modeling: "所持金が0円になった後の不足は、まずこの範囲で未払い金にする。超えた分は生活費・趣味の支出を実際に減らして（最低限の生活費まで）しのぐ。それでも足りない分は未払い金に残り、困窮が続くと支援の相談につなぐ", limitations: "ゲームの仕組みとしての仮定。実際の滞納の扱いとは異なる" }),
  ph("ECON_ARREARS_CRISIS_MONTHS", 12, "か月分", "最低限まで切り詰めても積み上がった未払いが、生活の行き詰まりとなる目安（最低限の生活費の何か月分）", "経済", { disease: "economy", status: "assumption", year: 2026, modeling: "未払い金が「先送りの目安＋この月数分」に達したら、生活の行き詰まりの出来事が起き、生活保護・債務整理の相談・家族の援助のいずれかで立て直す（未払いを無限には増やさない）", limitations: "ゲームの仕組みとしての仮定" }),
  ph("ECON_MOVE_RENT_FACTOR", 0.75, "倍", "家賃の安い住まいに移った場合の家賃の倍率", "経済", { disease: "economy", status: "assumption", year: 2026, modeling: "賃貸の患者が住み替えを選んだ場合のみ", limitations: "出典なし（ゲーム用の仮定）" }),
  ph("ECON_LIVING_REVIEW_FACTOR", 0.9, "倍", "生活費を見直した後の生活費の倍率", "経済", { disease: "economy", status: "assumption", year: 2026, modeling: "1回だけ適用（重複しない）。最低限の生活費は下回らない", limitations: "出典なし（ゲーム用の仮定）" }),
  ph("ECON_DISABILITY_WAIT_MONTHS", 4, "か月", "障害年金を申請してから決定・支給が始まるまでの期間（ゲーム上の目安）", "制度", { disease: "socialSecurity", status: "assumption", year: 2026, modeling: "申請時に、この月数後に審査結果が出る（その時点でも日常生活の制限が続いていれば支給）", limitations: "ゲームの仕組みとしての仮定。実際の審査期間は人により異なる" }),
  ph("ECON_RETIREE_DRAWDOWN_MONTHS", 240, "か月", "年金生活者が貯蓄を取り崩して生活費に充てる目安の期間", "経済", { disease: "economy", status: "assumption", year: 2026, modeling: "病気の前の暮らし向き（生活費の水準）を決めるときだけ使う：年金生活者は「貯蓄÷この月数」を毎月の生活費に上乗せできるとする", limitations: "ゲームの仕組みとしての仮定（20年）。家計調査で高齢無職世帯の消費支出が可処分所得を上回る（取り崩しがある）ことに対応させた" }),
  // (3) 無料公開資料から取った値（制度の値・統計。基準年に注意）
  ph("ECON_MIN_LIVING_SINGLE", 73e3, "円/月", "最低限の生活費（単身・住居費を除く）", "制度", { disease: "economy", status: "placeholder", year: 2026, source: "厚生労働省「生活扶助基準額について」生活扶助額の例（令和7年4月1日現在）：高齢者単身世帯（68歳）東京都区部等77,980円・地方郡部等68,450円", modeling: "両者の中間を丸めた値。生活費を切り詰めるときの下限、生活保護の最低生活費（生活扶助相当）に使う", limitations: "無料公開資料から取った値（出典欄）。開発責任者・医師の確認前のため仮値として管理。級地・年齢・加算・冬季加算の違いは未反映（ゲーム用の簡略化）" }),
  ph("ECON_MIN_LIVING_ADD", 42e3, "円/月", "最低限の生活費（世帯員1人増えるごとの加算・住居費を除く）", "制度", { disease: "economy", status: "placeholder", year: 2026, source: "厚生労働省「生活扶助基準額について」生活扶助額の例（令和7年4月1日現在）：高齢者夫婦世帯（68歳・65歳）東京都区部等122,460円・地方郡部等108,720円", modeling: "夫婦世帯の中間（約11.6万円）と単身の差を丸めた値", limitations: "無料公開資料から取った値（出典欄）。開発責任者・医師の確認前のため仮値として管理。子どもの年齢別の基準・児童養育加算などは未反映" }),
  ph("ECON_WAGE_NET_RATE", 0.82, "割合", "給与の手取り割合（税・社会保険料を除いた割合）", "経済", { disease: "economy", status: "placeholder", year: 2026, source: "総務省「家計調査報告（家計収支編）2024年」勤労者世帯：実収入636,155円・可処分所得522,569円（月平均）", modeling: "可処分所得÷実収入。給与（本人・配偶者）を家計に入れるときに掛ける。高額療養費の区分判定は額面で行う", limitations: "無料公開資料から取った値（出典欄）。開発責任者・医師の確認前のため仮値として管理。収入・家族構成による違いは未反映" }),
  ph("ECON_PENSION_NET_RATE", 0.88, "割合", "年金の手取り割合（税・社会保険料を除いた割合）", "経済", { disease: "economy", status: "placeholder", year: 2026, source: "総務省「家計調査報告（家計収支編）2024年」65歳以上の夫婦のみの無職世帯：実収入252,818円・可処分所得222,462円（月平均）", modeling: "可処分所得÷実収入。年金（本人・配偶者・障害年金）を家計に入れるときに掛ける", limitations: "無料公開資料から取った値（出典欄）。開発責任者・医師の確認前のため仮値として管理。年金額による違い（低い年金では税がかからない等）は未反映" }),
  ph("ECON_DISABILITY_BASIC_2", 70600, "円/月", "障害基礎年金2級の月額（年額847,300円÷12）", "制度", { disease: "socialSecurity", status: "placeholder", year: 2026, source: "日本年金機構「障害基礎年金の受給要件・請求時期・年金額」令和8年4月分から：2級 847,300円（昭和31年4月2日以後生まれ）、1級 1,059,125円", modeling: "2級はこの額、1級は1.25倍（1,059,125÷847,300）。子の加算・障害厚生年金（報酬比例）は未計算", limitations: "無料公開資料から取った値（出典欄）。開発責任者・医師の確認前のため仮値として管理。障害厚生年金の部分を計算しないため、会社員だった患者では実際より少なめ" }),
  ph("PROS_UNTREATED_SYMPTOM_PS_WORSEN_P", 0.5, "確率", "治療を受けていない時期に骨転移の症状が出たとき、PSが1段階下がる確率", "転移", { modeling: "骨の痛みの出現時に1回だけ判定（ADT・治療なしの場合のみ）。PS低下は次の治療の適応（予測余命・全身状態）に影響する", limitations: "開発用の仮値。根拠未確認" }),
  ph("PROS_DOSE_REDUCTION_EFFECT_FACTOR", 1, "倍", "減量したときの治療効果（効果の持続期間）の係数", "全身治療", { status: "assumption", modeling: "初期版では簡略化し、効果は変わらない（係数1）。副作用のみ軽くなる", limitations: "医学的に検証されていない仮定（開発責任者の方針 2026-12-09）。薬剤ごとの減量時の効果データで要検討" }),
  ph("PROS_TREATMENT_HOLD_EFFECT_FACTOR", 1, "倍", "3〜4週間の休薬をしたときの治療効果（効果の持続期間）の係数", "全身治療", { status: "assumption", modeling: "初期版では簡略化し、効果は変わらない（係数1）。副作用のみ回復する", limitations: "医学的に検証されていない仮定（開発責任者の方針 2026-12-09）" }),
  // ---- Phase 5B-1：簡易な内部腫瘍量（転移がんの病勢の時計）。すべて仮定 ----
  ph("PROS_BURDEN_CRPC_GROWTH_FACTOR", 1.4, "倍", "去勢抵抗性になった後の腫瘍量の増える速さ（無治療・ホルモン感受性の時期に対する倍率）", "転移・CRPC", { status: "assumption", modeling: "腫瘍量は 0（転移出現時）〜1（がん死）の相対値。無治療時の増える速さは、患者ごとに抽選した無治療時の生存期間（PROS_UNTREATED_METS_DEATH_YEARS）から決める", limitations: "医学的に検証されていない仮定（Phase 5B-1 で導入。Phase 5B-2 で 1.7→1.4：TAX 327・TROPIC・COU-AA-302 の OS（医師確認済みの較正参考データ）に対する mCRPC の生存の過小評価を修正）" }),
  ph("PROS_BURDEN_HS_DROP_DEEP", 0.35, "腫瘍量", "mHSPC の治療開始時に腫瘍量が減る量（PSA 反応が十分）", "転移", { status: "assumption", modeling: "治療開始時点の腫瘍量から差し引く（0未満にはしない）。治療前に増えた分はそのまま引き継ぐ", limitations: "医学的に検証されていない仮定（Phase 5B-1 で導入。Phase 5B-2 で臨床試験の PFS・OS に合わせて較正する）" }),
  ph("PROS_BURDEN_HS_DROP_PARTIAL", 0.2, "腫瘍量", "mHSPC の治療開始時に腫瘍量が減る量（PSA 反応が部分的）", "転移", { status: "assumption", limitations: "医学的に検証されていない仮定（Phase 5B-1 で導入。Phase 5B-2 で臨床試験の PFS・OS に合わせて較正する）" }),
  ph("PROS_BURDEN_HS_DROP_NONE", 0.05, "腫瘍量", "mHSPC の治療開始時に腫瘍量が減る量（PSA 反応なし）", "転移", { status: "assumption", limitations: "医学的に検証されていない仮定（Phase 5B-1 で導入。Phase 5B-2 で臨床試験の PFS・OS に合わせて較正する）" }),
  ph("PROS_BURDEN_HS_RESIDUAL_GROWTH", 0, "倍", "ホルモン感受性の時期に ADT が効いている間の腫瘍量の増える速さ（無治療時に対する倍率）", "転移", { status: "assumption", modeling: "0 = 去勢抵抗性になるまで腫瘍量は増えない", limitations: "医学的に検証されていない仮定（Phase 5B-1 で導入。Phase 5B-2 で臨床試験の PFS・OS に合わせて較正する）" }),
  ph("PROS_BURDEN_MCRPC_DROP_DEEP", 0.25, "腫瘍量", "mCRPC の治療開始時に腫瘍量が減る量（PSA 反応が良好）", "mCRPC", { status: "assumption", limitations: "医学的に検証されていない仮定（Phase 5B-1 で導入。Phase 5B-2 で臨床試験の PFS・OS に合わせて較正する）" }),
  ph("PROS_BURDEN_MCRPC_DROP_PARTIAL", 0.1, "腫瘍量", "mCRPC の治療開始時に腫瘍量が減る量（PSA 反応が部分的）", "mCRPC", { status: "assumption", limitations: "医学的に検証されていない仮定（Phase 5B-1 で導入。Phase 5B-2 で臨床試験の PFS・OS に合わせて較正する）" }),
  ph("PROS_BURDEN_MCRPC_DROP_NONE", 0, "腫瘍量", "mCRPC の治療開始時に腫瘍量が減る量（PSA 反応なし）", "mCRPC", { status: "assumption", limitations: "医学的に検証されていない仮定（Phase 5B-1 で導入。Phase 5B-2 で臨床試験の PFS・OS に合わせて較正する）" }),
  ph("PROS_BURDEN_MCRPC_RESIDUAL_GROWTH", 0.3, "倍", "mCRPC の治療が効いている間（病勢進行まで）の腫瘍量の増える速さ（去勢抵抗性の無治療時に対する倍率）", "mCRPC", { status: "assumption", modeling: "治療中も腫瘍量はゆっくり増え続ける。効果の持続期間（PROS_MCRPC_PFS_*）を足し合わせるだけでは全生存が決まらない", limitations: "医学的に検証されていない仮定（Phase 5B-1 で導入。Phase 5B-2 で臨床試験の PFS・OS に合わせて較正する）" }),
  ph("PROS_BURDEN_LINE_DROP_DECAY", 0.8, "倍", "mCRPC の治療ラインを重ねるごとに、腫瘍量が減る量が小さくなる倍率（交差耐性）", "mCRPC", { status: "assumption", modeling: "減る量 × この値^(それまでの mCRPC ライン数)", limitations: "医学的に検証されていない仮定（Phase 5B-1 で導入。Phase 5B-2 で臨床試験の PFS・OS に合わせて較正する）" }),
  ph("PROS_BURDEN_PS_THRESHOLD_1", 0.7, "腫瘍量", "この腫瘍量を超えると全身状態（PS）が1段階下がる", "転移", { status: "assumption", modeling: "1回だけ判定。PS は次の治療の適応に影響する", limitations: "医学的に検証されていない仮定（Phase 5B-1 で導入。Phase 5B-2 で臨床試験の PFS・OS に合わせて較正する）" }),
  ph("PROS_BURDEN_PS_THRESHOLD_2", 0.9, "腫瘍量", "この腫瘍量を超えると PS がさらに1段階下がる", "転移", { status: "assumption", limitations: "医学的に検証されていない仮定（Phase 5B-1 で導入。Phase 5B-2 で臨床試験の PFS・OS に合わせて較正する）" }),
  ph("PROS_BURDEN_LESION_STEP", 0.2, "腫瘍量", "腫瘍量がこの量だけ（これまでの最大値を超えて）増えるごとに、骨転移の個数を増やす", "転移", { status: "assumption", modeling: "骨転移4個以上になったら椎体・骨盤以外にもあると扱い、転移量（CHAARTED）を判定し直す", limitations: "医学的に検証されていない仮定（Phase 5B-1 で導入。Phase 5B-2 で臨床試験の PFS・OS に合わせて較正する）" }),
  ph("PROS_BURDEN_LESION_GROWTH", 0.3, "割合", "1段階ごとに増える骨転移の個数（今の個数に対する割合、最低1個）", "転移", { status: "assumption", limitations: "医学的に検証されていない仮定（Phase 5B-1 で導入。Phase 5B-2 で臨床試験の PFS・OS に合わせて較正する）" }),
  ph("PROS_BURDEN_METACHRONOUS_FACTOR", 0.5, "倍", "非転移がんの治療後・経過観察中に出た転移（異時性転移、ホルモン感受性）の腫瘍量の増える速さ（初診時転移に対する倍率）", "転移", { status: "assumption", modeling: "異時性転移は初診時転移より進行が緩やかな傾向を、腫瘍量の増える速さの倍率で表す。去勢抵抗性になってからの転移には使わない", limitations: "医学的に検証されていない仮定（Phase 5B-2）。ProtecT の追跡期間中の転移割合と前立腺がん死割合の比（医師確認済みの較正参考データ）に近づけるよう設定" }),
  ph("PROS_AE_STOP_GIVEN_G3", 0.4, "確率", "薬物療法中にグレード3以上の副作用が出たとき、主治医の判断で治療を中止する確率（mCRPC の治療、nmCRPC の新規ホルモン薬）", "全身治療", { status: "assumption", modeling: "中止は本人の選択によらない。病勢の経過は変えない（臨床試験の OS・PFS は中止例を含む ITT 解析のため）。中止率 = グレード3以上の副作用の発生割合 × この確率", limitations: "医学的に検証されていない仮定（Phase 5B-2）。各試験の「有害事象による投与中止の割合」（無料公開の抄録で確認できたもの）に近づけるのは今後のアップデート" }),
  ph("PROS_BURDEN_VISCERAL_NEW_P", 0, "確率", "骨転移が増える段階ごとに内臓転移（肺・肝）が新たに出現する確率", "転移", { status: "assumption", modeling: "初期値 0（無効）。0 のときは乱数を消費せず既存の結果は変わらない。出現すると M1c・High volume として扱われ、画像検査で判明する", limitations: "医学的に検証されていない仮定（Phase 5B-2 で準備。値はまだ入れていない）。較正の候補：mCRPC 臨床試験の登録時に内臓転移を持つ患者の割合（論文の確認後に設定）" }),
  ph("PROS_BURDEN_RAPID_DECLINE_GROWTH", 2, "倍", "全身状態が急速に悪化した場合の腫瘍量の増える速さの倍率", "mCRPC", { status: "assumption", modeling: "旧仕様の「緩和ケアの生存期間を半分にする」に相当", limitations: "医学的に検証されていない仮定（Phase 5B-1 で導入。Phase 5B-2 で臨床試験の PFS・OS に合わせて較正する）" }),
  // ---- Phase 4：医療情報・民間療法の費用（すべて仮。架空のクリニック・商品を想定） ----
  ph("ECON_SUPPLEMENT_MONTH", 15e3, "円/月", "健康食品・サプリメントの月額（代表値）", "経済", { disease: "economy", year: 2026, modeling: "購入を選んだ場合に半年分を計上", limitations: "出典なし（市販価格からの概算）。商品により数千円〜数万円" }),
  ph("ECON_ALT_HYPERTHERMIA_COURSE", 3e5, "円", "自費の温熱療法など1クール（代表値）", "経済", { disease: "economy", year: 2026, modeling: "家族に勧められて受けた場合に計上", limitations: "出典なし（架空の施設を想定した概算）" }),
  ph("ECON_ALT_DIET_MONTH", 3e4, "円/月", "特別な食事療法の食材・指導料（代表値）", "経済", { disease: "economy", year: 2026, modeling: "選んだ場合に半年分を計上", limitations: "出典なし（ゲーム用の概算）" }),
  ph("ECON_ALT_CLINIC_EXTRA", 8e5, "円", "自由診療の追加コース（代表値）", "経済", { disease: "economy", year: 2026, modeling: "追加の勧誘を受け入れた場合に計上", limitations: "出典なし（架空のクリニックを想定した概算）" }),
  ph("ECON_SECOND_OPINION_FEE", 3e4, "円", "セカンドオピニオン外来の相談料（自費・代表値）", "経済", { disease: "economy", year: 2026, modeling: "受けた場合に計上", limitations: "出典候補：各病院の料金表（多くは自費で1〜5万円程度）。施設により異なる" }),
  ph("ECON_ACUPUNCTURE_SESSION", 5e3, "円/回", "鍼灸1回（自費・代表値）", "経済", { disease: "economy", year: 2026, modeling: "選んだ場合に10回分を計上", limitations: "出典なし（市中の料金からの概算）。療養費の対象となる場合は未反映" }),
  ph("ECON_TRIAL_TRAVEL", 2e4, "円", "治験の説明・検査のための交通費（代表値）", "経済", { disease: "economy", year: 2026, modeling: "遠方の病院で説明を受けた場合に計上", limitations: "出典なし。治験によっては交通費の負担軽減費が支払われる（未反映）" })
];
const MEDICAL_DATA = Object.fromEntries(list$2.map((d) => [d.id, d]));
const MEDICAL_DATA_LIST = list$2;
function P(s, id2) {
  const d = MEDICAL_DATA[id2];
  if (!d) throw new Error(`医学データ ${id2} がレジストリにありません`);
  if (s && !s.usedDataIds.includes(id2)) s.usedDataIds.push(id2);
  return d.value;
}
function nextRandom(stateRef) {
  let t2 = stateRef.value = stateRef.value + 1831565813 | 0;
  t2 = Math.imul(t2 ^ t2 >>> 15, t2 | 1);
  t2 ^= t2 + Math.imul(t2 ^ t2 >>> 7, t2 | 61);
  return ((t2 ^ t2 >>> 14) >>> 0) / 4294967296;
}
class Rng {
  constructor(seed) {
    this.ref = { value: seed | 0 };
  }
  get state() {
    return this.ref.value;
  }
  next() {
    return nextRandom(this.ref);
  }
  int(min, max) {
    return min + Math.floor(this.next() * (max - min + 1));
  }
  chance(p2) {
    return this.next() < p2;
  }
  pick(arr) {
    return arr[Math.floor(this.next() * arr.length)];
  }
  weighted(items) {
    const total = items.reduce((a, b) => a + b.weight, 0);
    let r2 = this.next() * total;
    for (const it of items) {
      r2 -= it.weight;
      if (r2 <= 0) return it.value;
    }
    return items[items.length - 1].value;
  }
  normal(mean = 0, sd2 = 1) {
    const u2 = Math.max(this.next(), 1e-12);
    const v2 = this.next();
    return mean + sd2 * Math.sqrt(-2 * Math.log(u2)) * Math.cos(2 * Math.PI * v2);
  }
  /** 中央値を指定した指数分布（日数）。 */
  expMedian(median) {
    const u2 = Math.max(this.next(), 1e-12);
    return -Math.log(u2) * median / Math.LN2;
  }
  /** 中央値と対数標準偏差を指定した対数正規分布。 */
  logNormalMedian(median, sigma) {
    return median * Math.exp(this.normal(0, sigma));
  }
}
function randomSeed() {
  return Math.random() * 2 ** 31 | 0;
}
function withRngs(s, fn) {
  const r2 = { med: new Rng(s.rng.med), life: new Rng(s.rng.life) };
  const out = fn(r2);
  s.rng.med = r2.med.state;
  s.rng.life = r2.life.state;
  return out;
}
function addLog(s, category, title2, text, opts = {}) {
  const entry = {
    id: ++s.logCounter,
    day: opts.day ?? s.day,
    category,
    title: title2,
    text,
    important: opts.important ?? false,
    memory: opts.memory,
    decision: opts.decision,
    topics: opts.topics && opts.topics.length ? opts.topics : void 0
  };
  s.log.push(entry);
  return entry;
}
function addHidden(s, text, day = s.day) {
  s.hiddenTimeline.push({ day, text });
}
const MS = 864e5;
function dayFromYMD(y2, m2, d) {
  return Math.floor(Date.UTC(y2, m2 - 1, d) / MS);
}
function ymd(day) {
  const dt = new Date(day * MS);
  return { y: dt.getUTCFullYear(), m: dt.getUTCMonth() + 1, d: dt.getUTCDate() };
}
function formatDate(day) {
  const { y: y2, m: m2, d } = ymd(day);
  return `${y2}年${m2}月${d}日`;
}
function formatYM(day) {
  const { y: y2, m: m2 } = ymd(day);
  return `${y2}年${m2}月`;
}
function monthIndex(day) {
  const { y: y2, m: m2 } = ymd(day);
  return y2 * 12 + (m2 - 1);
}
function firstDayOfMonthIndex(mi2) {
  return dayFromYMD(Math.floor(mi2 / 12), mi2 % 12 + 1, 1);
}
function ageAt(birthDay, day) {
  const b = ymd(birthDay);
  const n2 = ymd(day);
  let age2 = n2.y - b.y;
  if (n2.m < b.m || n2.m === b.m && n2.d < b.d) age2 -= 1;
  return age2;
}
function formatDuration(days) {
  if (days < 31) return `${Math.max(0, Math.round(days))}日`;
  const months2 = Math.floor(days / 30.4375);
  if (months2 < 12) return `${months2}か月`;
  const y2 = Math.floor(months2 / 12);
  const m2 = months2 % 12;
  return m2 ? `${y2}年${m2}か月` : `${y2}年`;
}
const DAYS_PER_YEAR = 365.25;
const DAYS_PER_MONTH = 30.4375;
function initialPsych() {
  return {
    anxiety: 20,
    fear: 10,
    hope: 60,
    depression: 10,
    loneliness: 20,
    anger: 5,
    guilt: 5,
    selfEfficacy: 60,
    trustInDoctors: 60,
    fearOfDeath: 15,
    acceptance: 30,
    wellbeing: 65,
    treatmentExpectation: 50,
    fearOfSideEffects: 30
  };
}
function adjust(s, delta) {
  for (const [k2, v2] of Object.entries(delta)) {
    s.psych[k2] = Math.max(0, Math.min(100, s.psych[k2] + v2));
  }
}
function innerVoice(s, options) {
  if (s.psych.depression > 60 && options.low) return options.low;
  if (s.psych.anxiety > 55) return options.anxious;
  return options.calm;
}
function relaxOverTime(s, days) {
  const f2 = Math.min(1, days / 180);
  s.psych.anxiety += (25 - s.psych.anxiety) * 0.3 * f2;
  s.psych.fear += (10 - s.psych.fear) * 0.3 * f2;
  s.psych.anger += (5 - s.psych.anger) * 0.3 * f2;
}
function story(s) {
  if (!s.story) s.story = { memories: [], scheduled: [] };
  return s.story;
}
function remember(s, key, text) {
  const st = story(s);
  st.memories = st.memories.filter((m2) => m2.key !== key);
  st.memories.push({ key, day: s.day, text });
}
function recall(s, key) {
  var _a;
  return (_a = s.story) == null ? void 0 : _a.memories.find((m2) => m2.key === key);
}
function hasMemory(s, key) {
  return !!recall(s, key);
}
function agoText(s, key) {
  const m2 = recall(s, key);
  if (!m2) return "";
  const d = s.day - m2.day;
  if (d < 60) return "ついこの間";
  if (d < 365) return `${Math.max(2, Math.round(d / 30.4))}か月前`;
  return `${Math.floor(d / 365.25)}年前`;
}
function scheduleStory(s, id2, minDays, maxDays = minDays, rnd = 0.5) {
  const st = story(s);
  if (st.scheduled.some((x2) => x2.id === id2)) return;
  st.scheduled.push({ id: id2, day: s.day + Math.round(minDays + (maxDays - minDays) * rnd) });
}
function tickStory(s) {
  const st = s.story;
  if (!st) return;
  const due = st.scheduled.filter((x2) => x2.day <= s.day);
  if (!due.length) return;
  st.scheduled = st.scheduled.filter((x2) => x2.day > s.day);
  for (const d of due) s.queue.push(d.id);
}
function trait(s) {
  const p2 = s.patient.personality;
  if (p2.includes("心配")) return "worrier";
  if (p2.includes("楽観")) return "optimist";
  if (p2.includes("無口")) return "quiet";
  if (p2.includes("人付き合い")) return "social";
  if (p2.includes("頑固")) return "stubborn";
  return "researcher";
}
function byTrait(s, m2) {
  return m2[trait(s)] ?? m2.default;
}
function valueKey(s) {
  const v2 = s.patient.values;
  if (v2.includes("家族")) return "family";
  if (v2.includes("仕事")) return "work";
  if (v2.includes("迷惑")) return "burden";
  if (v2.includes("好きな場所")) return "freedom";
  if (v2.includes("長く")) return "longevity";
  return "comfort";
}
function dominantEmotion(s) {
  const p2 = s.psych;
  const c = [
    ["anxiety", p2.anxiety - 50],
    ["anger", p2.anger - 35],
    ["loneliness", p2.loneliness - 45],
    ["guilt", p2.guilt - 35],
    ["distrust", 40 - p2.trustInDoctors],
    ["low", p2.depression - 50],
    ["hope", p2.hope - 70]
  ];
  c.sort((a, b) => b[1] - a[1]);
  return c[0][1] > 0 ? c[0][0] : "calm";
}
function voice(s, m2) {
  return m2[dominantEmotion(s)] ?? m2.calm;
}
function nth(s, eventId, variants) {
  const n2 = Math.max(1, s.fired[eventId] ?? 1) - 1;
  return variants[n2 % variants.length];
}
const RELATION_LABEL = {
  spouse: "妻",
  son: "息子",
  daughter: "娘",
  grandchild: "孫",
  sibling: "きょうだい",
  parent: "親",
  friend: "友人"
};
function spouse(s) {
  return s.family.find((f2) => f2.relation === "spouse" && f2.alive);
}
function children(s) {
  return s.family.filter((f2) => (f2.relation === "son" || f2.relation === "daughter") && f2.alive);
}
function grandchildren(s) {
  return s.family.filter((f2) => f2.relation === "grandchild" && f2.alive);
}
function familyAge(f2, day) {
  return ageAt(f2.birthDay, f2.alive ? day : f2.deathDay ?? day);
}
function tickFamily(s) {
  for (const f2 of s.family) {
    if (f2.alive && f2.deathDay !== null && s.day >= f2.deathDay) {
      f2.alive = false;
      f2.deathDay = s.day;
      const rel = RELATION_LABEL[f2.relation];
      addLog(s, "family", `${rel}・${f2.name}の死`, f2.relation === "spouse" ? `妻の${f2.name}が亡くなった。自分が先だと思っていた。台所に立つ後ろ姿が、まだそこにある気がする。` : `${rel}の${f2.name}が亡くなった。思い出す顔は、なぜか若い頃のものばかりだった。`, { important: true, memory: true });
      adjust(s, { loneliness: f2.relation === "spouse" ? 35 : 10, depression: f2.relation === "spouse" ? 25 : 5, wellbeing: -15 });
      if (f2.relation === "spouse") f2.livesWith = false;
    }
    if (f2.alive && (f2.relation === "son" || f2.relation === "daughter") && (f2.job === "大学生" || f2.job === "学生") && ageAt(f2.birthDay, s.day) >= 23) {
      f2.job = "会社員";
      addLog(s, "family", `${f2.name}の就職`, `${f2.name}が社会人になった。スーツ姿が少しぎこちない。`, { memory: true });
    }
    if (f2.alive && f2.relation === "grandchild") {
      const a = ageAt(f2.birthDay, s.day);
      f2.job = a < 6 ? "未就学" : a < 12 ? "小学生" : a < 15 ? "中学生" : a < 18 ? "高校生" : a < 22 ? "学生" : "社会人";
    }
  }
}
const nm = (s) => s.patient.givenName;
const age = (s) => ageAt(s.patient.birthDay, s.day);
const wife = (s) => spouse(s);
const kids = (s) => children(s);
const grands = (s) => grandchildren(s);
const hobby = (s) => s.patient.hobby;
const working = (s) => s.patient.workStatus === "working" || s.patient.workStatus === "shortHours";
const hasSymptom = (s, id2) => s.symptoms.some((x2) => x2.id === id2 && x2.startDay <= s.day && (x2.endDay === null || x2.endDay > s.day));
const heavySymptoms = (s) => s.symptoms.some((x2) => x2.grade >= 2 && x2.startDay <= s.day && (x2.endDay === null || x2.endDay > s.day));
const diagnosed = (s) => s.disease.known.diagnosed;
const metastaticKnown = (s) => s.disease.known.metsKnown.length > 0;
function closeOne(s) {
  const w2 = wife(s);
  if (w2) return `妻の${w2.name}`;
  const c = kids(s)[0];
  if (c) return `${c.relation === "son" ? "息子" : "娘"}の${c.name}`;
  const f2 = s.family.find((x2) => x2.alive && x2.relation === "friend");
  return f2 ? `友人の${f2.name}` : "誰か";
}
function grandOrFamily(s) {
  const g = grands(s)[0];
  if (g) return `孫の${g.name}`;
  const c = kids(s)[0];
  if (c) return `${c.relation === "son" ? "息子" : "娘"}の${c.name}`;
  const w2 = wife(s);
  return w2 ? `妻の${w2.name}` : "古い友人";
}
const notTerminal$4 = ["pre", "workup", "deciding", "treatment", "post", "surveillance", "remission", "progression"];
const month$1 = (s) => ymd(s.day).m;
const partner = (s) => wife(s) ? wife(s).name : closeOne(s) !== "誰か" ? closeOne(s).replace(/^.+の/, "") : "古い友人";
const P_ = [
  { key: "ゴルフ", scenes: ["早朝の河川敷の練習場で、200球打った。最後の一球だけ、昔のようにまっすぐ飛んだ。", "仲間と月例のラウンド。スコアはさっぱりだったが、18番のパーで全部帳消しになった。", "パターマットを居間に敷いて、夜な夜な転がしている。家族には不評だ。"], gentle: "ラウンドは無理をせず、ハーフだけ回ってカートに乗った。仲間は何も言わずにペースを合わせてくれた。", challenge: { title: "ゴルフコンペの誘い", text: "昔の職場のゴルフコンペに誘われた。", go: "参加する", goResult: "ブービー賞の米五キロを抱えて帰った。打ち上げの席で、久しぶりに腹の底から笑った。", skip: "今回は見送る" } },
  { key: "釣り", scenes: ["夜明け前の堤防で糸を垂らした。釣果はアジが三匹。朝焼けを見られただけで十分だった。", "川の上流まで車を走らせ、渓流でヤマメを狙った。一匹も釣れなかったが、水の音で頭が空っぽになった。", "仕掛けを作り直す夜。細い糸を結ぶ指先に、集中が戻ってくる。"], gentle: "遠出はやめて、近くの釣り公園で折りたたみ椅子に座って糸を垂らした。釣れなくても、海を見ているだけでよかった。", challenge: { title: "船釣りの誘い", text: "釣り仲間から「今度の日曜、乗合船でタイを狙わないか」と誘いが来た。", go: "乗る", goResult: "船酔いと戦いながら、六十センチの真鯛を上げた。写真を家族に送ると、すぐに既読がついた。", skip: "陸から釣ることにする" } },
  { key: "菜園", scenes: ["畑のトマトが赤くなり始めた。カラスとの知恵比べが今年も始まる。", "冬に向けて大根の種をまいた。土の匂いをかぐと、なぜか落ち着く。", "近所の畑仲間と、ナスの育て方で三十分も立ち話をした。"], gentle: "腰をかがめるのがつらくなり、畑を半分にした。プランターの野菜は、ベランダで椅子に座ったまま世話ができる。", challenge: { title: "品評会", text: "市の農業祭で、家庭菜園の野菜の品評会があるらしい。", go: "自慢のナスを出品する", goResult: "佳作の札がついた。審査員に「つやがいい」と褒められ、一日中機嫌がよかった。", skip: "見に行くだけにする" } },
  { key: "将棋", scenes: ["新聞の詰将棋を、朝食の前に解いた。今日は三分で解けた。", "近所の将棋クラブで三局指した。二勝一敗。負けた一局を夜まで並べ直した。", "スマートフォンのネット対局を覚えた。相手は九州の小学生だった。"], gentle: "外に出るのがつらい日は、ネット対局で一局だけ指す。画面の向こうの誰かと、黙って向き合う時間がいい。", challenge: { title: "地域の将棋大会", text: "市民将棋大会のシニアの部の案内が届いた。", go: "出場する", goResult: "三回戦で敗れたが、相手は高校生だった。「また来年も来てください」と頭を下げられた。", skip: "観戦だけにする" } },
  { key: "囲碁", scenes: ["碁会所で、いつもの相手と打った。互先で半目勝ち。", "棋譜並べをしていたら、あっという間に夕方になった。", "囲碁番組を録画して、休日にまとめて見た。"], gentle: "長い対局は疲れるので、九路盤の早碁を楽しむようになった。小さな盤でも奥は深い。", challenge: { title: "囲碁大会", text: "地域の囲碁大会への参加を誘われた。", go: "出場する", goResult: "段級位の部で三位に入った。賞状を額に入れて、仏壇の横に飾った。", skip: "今回は見送る" } },
  { key: "写真", scenes: ["朝の公園で、カワセミを撮った。ピントは甘いが、青い羽がはっきり写っている。", "古い商店街を歩いて、閉店した店のシャッターを撮った。この町の記録になればいい。", "撮りためた写真を整理して、一枚だけプリントした。"], gentle: "遠くへは行けない日も、庭の花や窓の外の雲を撮る。同じ景色が毎日違うことに、今さら気づいた。", challenge: { title: "写真コンテスト", text: "市の広報誌が、町の風景写真を募集している。", go: "応募する", goResult: "入選して、表紙の裏に小さく載った。近所の人に「見たよ」と言われるのが照れくさい。", skip: "自分のアルバムに貼っておく" } },
  { key: "登山", scenes: ["近くの低山に登った。山頂のベンチでおにぎりを食べた。", "登山靴の紐を新しくした。次はどの山に行こうか、地図を広げる。", "山仲間と、昔登った山の写真を見ながら一杯やった。"], gentle: "高い山は控えて、ロープウェイで上がって尾根を少しだけ歩いた。風の匂いは、昔と同じだった。", challenge: { title: "久しぶりの縦走", text: "山仲間から、二泊三日の縦走に誘われた。", go: "体力と相談して、一泊の行程で参加する", goResult: "途中で何度も休んだが、仲間の背中を追って山小屋にたどり着いた。満天の星だった。", skip: "日帰りの山にしておく" } },
  { key: "盆栽", scenes: ["朝一番に盆栽の水やりをする。黒松の新芽が伸びてきた。", "針金をかけ直して、枝ぶりを整えた。十年後の姿を思い浮かべながら。", "盆栽仲間が、自分の真柏を見に来た。「いい幹になった」と言われてうれしかった。"], gentle: "鉢の数を減らし、手入れのしやすい小品盆栽を手元に置いた。", challenge: { title: "盆栽展", text: "地域の盆栽展に出品しないかと声がかかった。", go: "出品する", goResult: "会場で、見知らぬ若者が長いこと自分の鉢の前に立っていた。それで十分だった。", skip: "見に行くだけにする" } },
  { key: "旅行", scenes: ["青春18きっぷで、各駅停車の旅に出た。知らない駅で降りて、駅前の食堂に入った。", "旅行雑誌を読み比べて、次の行き先に付箋を貼った。", "日帰りで城下町を歩いた。古い町並みに、足が自然と遅くなった。"], gentle: "長旅は控え、近場の宿に一泊した。部屋の窓から見る景色だけで、旅をした気分になれた。", challenge: { title: "旅の計画", text: `ずっと行きたかった土地への旅を、計画してみようかと思った。`, go: "宿を予約する", goResult: "旅先の朝市で、見知らぬおばあさんにみかんをもらった。旅の思い出は、いつも人だ。", skip: "計画だけ立てて、楽しむ" } },
  { key: "カラオケ", scenes: ["友人とカラオケに行った。十八番の演歌で、採点は九十点を超えた。", "カラオケ喫茶で、常連さんと歌を回した。知らない歌を覚えるのも楽しい。", "新しい歌を覚えようと、車の中で何度も聴いている。"], gentle: "声が出にくい日は、聞き役に回った。手拍子を打っているだけで、気分は晴れる。", challenge: { title: "のど自慢大会", text: "町内会ののど自慢大会に出てみないかと誘われた。", go: "出場する", goResult: "緊張で歌詞を一行飛ばしたが、会場から大きな拍手が来た。", skip: "応援に回る" } },
  { key: "寺社", scenes: ["朝の散歩で近くの神社に寄った。境内の掃除をしている宮司さんと挨拶を交わした。", "御朱印帳が一冊いっぱいになった。二冊目を買った。", "少し足をのばして古いお寺を訪ねた。庭の苔が雨に濡れて光っていた。"], gentle: "長い石段は避けて、平らな境内のお寺を選んで歩く。ゆっくり歩くほど、見えるものが増えた。", challenge: { title: "古寺めぐり", text: "友人から、京都の古寺をめぐる旅に誘われた。", go: "行く", goResult: "朝早い寺の縁側に座って、しばらく庭を眺めた。言葉はいらなかった。", skip: "近所の寺社を回る" } },
  { key: "書道", scenes: ["朝、墨をする時間が好きだ。今日は「和」の一字を何枚も書いた。", "書道教室で、先生に「線に迷いがなくなった」と言われた。", "年賀状の宛名を全部筆で書いた。家族に頼まれた分も。"], gentle: "大きな字は腕が疲れるので、はがきに小さな字を書く。短い言葉を、丁寧に。", challenge: { title: "書道展", text: "教室の先生から、市の書道展への出品を勧められた。", go: "出品する", goResult: "「一期一会」の四文字が、会場の壁にかかった。家族が写真を撮ってくれた。", skip: "今回は見送る" } },
  { key: "俳句", scenes: ["散歩の途中で、季語を探す癖がついた。今日は「秋の蚊」で一句。", "句会で、自分の句に二点入った。選んでくれた人の名前を手帳に書いた。", "歳時記をめくりながら、昔の夏を思い出した。"], gentle: "外に出られない日も、窓から見える空で一句ひねる。病院の待合室でも句は作れる。", challenge: { title: "新聞の俳壇", text: "新聞の俳壇に投句してみようかと思った。", go: "はがきで投句する", goResult: "三か月後、自分の句が新聞に載った。切り抜いて、財布に入れて持ち歩いている。", skip: "句帳にしまっておく" } },
  { key: "陶芸", scenes: ["陶芸教室で湯のみを作った。少しゆがんだが、手になじむ。", "窯出しの日。釉薬の色が思った以上にきれいに出た。", "自分で作った茶碗でご飯を食べると、少しおいしく感じる。"], gentle: "ろくろは腕が疲れるので、手びねりで小皿を作る。形が不ぞろいなのも味だ。", challenge: { title: "家族の器", text: "家族一人ひとりに、自分の手で湯のみを作ろうと思い立った。", go: "作り始める", goResult: "名前を彫った湯のみを、一つずつ手渡した。「使うのがもったいない」と言われた。", skip: "まずは自分用から" } },
  { key: "ギター", scenes: ["押し入れから古いフォークギターを出して、弦を張り替えた。", "若い頃に覚えた曲を、指が覚えていた。", "動画を見ながら、新しい曲のコードを練習した。"], gentle: "長く弾くと指先がつらいので、一日一曲と決めた。それで十分楽しい。", challenge: { title: "ライブ喫茶", text: "行きつけの喫茶店で、常連が演奏できる夜があるらしい。", go: "一曲だけ弾く", goResult: "手が震えたが、最後まで弾き切った。マスターがコーヒーを一杯おごってくれた。", skip: "聴く側に回る" } },
  { key: "鉄道", scenes: ["ローカル線に乗りに行った。一両編成の列車が、田んぼの中をゆっくり走った。", "時刻表をめくりながら、乗りつぶしの計画を立てた。", "駅のホームで、引退間近の車両を撮影した。"], gentle: "乗り換えの少ないルートを選んで、車窓を楽しむだけの日帰りにした。", challenge: { title: "廃線の跡", text: "廃線になった路線の跡を歩くツアーがあるらしい。", go: "参加する", goResult: "草に埋もれたホームの跡に立った。昔の時刻表の話で、参加者と盛り上がった。", skip: "資料を取り寄せて読む" } },
  { key: "野球", scenes: ["地元球団のナイター中継を見ながら、晩酌をした。逆転勝ちだった。", "球場に足を運んだ。外野席で、隣の親子と一緒に応援歌を歌った。", "ラジオの野球中継を聞きながら、庭の草むしりをした。"], gentle: "球場までは遠いので、テレビの前で応援する。勝った日は、それだけで一日が明るい。", challenge: { title: "球場へ", text: "家族から「今度、一緒に球場へ野球を見に行こう」と誘われた。", go: "行く", goResult: "ホームランボールは飛んでこなかったが、隣で跳びはねる姿を見ていられた。", skip: "テレビで一緒に見る" } },
  { key: "大工", scenes: ["ガレージで本棚を作った。釘を打つ音が心地いい。", "近所の家の網戸の修理を頼まれた。道具を持って出かけるのは悪くない。", "ホームセンターで、新しい鉋を見ているだけで一時間たった。"], gentle: "重いものは持てないので、小さな踏み台やまな板を作っている。", challenge: { title: "孫の机", text: "家族のために、何か大きなものを作ろうと思い立った。", go: "机を作る", goResult: "家族のための小さな机ができた。角は全部、丸く削った。", skip: "小物を作る" } },
  { key: "料理", scenes: ["休日に、出汁から味噌汁を作った。かつお節の香りが台所に広がった。", "近所の魚屋で丸ごとの鯵を買って、三枚におろした。", "新しいレシピに挑戦した。家族の反応は、まあまあだった。"], gentle: "長く台所に立つのはつらいので、下ごしらえは座ってする。味見の役は譲らない。", challenge: { title: "料理をふるまう", text: "親戚の集まりで、料理を一品担当することになった。", go: "腕をふるう", goResult: "大皿の煮物が、真っ先になくなった。作り方を聞かれて、少し得意になった。", skip: "買ってきたものを持っていく" } },
  { key: "水彩", scenes: ["スケッチブックを持って川べりに座った。水の色を出すのが難しい。", "絵手紙を描いて、遠くの友人に送った。", "家の窓から見える景色を、季節ごとに描いている。"], gentle: "外に出られない日は、食卓の果物を描く。リンゴ一つでも、光の当たり方は毎日違う。", challenge: { title: "小さな展示", text: "公民館のロビーで、作品を展示できるらしい。", go: "展示する", goResult: "「この川、どこですか」と声をかけられた。自分の絵で、知らない人と話ができた。", skip: "家族に見せるだけにする" } },
  { key: "合唱", scenes: ["週に一度の男声合唱の練習。低音のパートで、声を合わせる気持ちよさ。", "新しい曲の楽譜をもらった。音取りに苦戦している。", "練習のあとの喫茶店で、仲間と歌の話をした。"], gentle: "長く立っていられない日は、椅子に座って歌わせてもらう。声を出すと、胸のつかえが少し取れる。", challenge: { title: "定期演奏会", text: "合唱団の定期演奏会が近づいてきた。", go: "舞台に立つ", goResult: "客席に家族の顔が見えた。最後の和音が会場に響いたとき、少し泣いた。", skip: "客席で聴く" } },
  { key: "サイクリング", scenes: ["川沿いのサイクリングロードを走った。風が気持ちいい。", "自転車の整備をした。チェーンに油をさすと、音が軽くなった。", "隣町のパン屋まで自転車で行った。"], gentle: "長い距離はやめて、近所の公園まで。電動アシストの自転車に乗り換えるか、迷っている。", challenge: { title: "湖を一周", text: "仲間から、湖を一周するサイクリングに誘われた。", go: "参加する", goResult: "ゆっくりのペースで、なんとか一周した。湖畔で食べたソフトクリームがうまかった。", skip: "半周で引き返すコースにする" } },
  { key: "読書", scenes: ["図書館で歴史小説の上巻を借りた。下巻の予約は三人待ちだ。", "夜更かしして、一冊を読み切った。", "古本屋で、若い頃に読んだ文庫本を見つけた。"], gentle: "細かい字が読みにくい日は、朗読の録音を聴いている。物語は耳からでも入ってくる。", challenge: { title: "長編に挑む", text: "ずっと積んであった全十巻の大河小説を、読み始めようかと思った。", go: "一巻目を開く", goResult: "気がつけば五巻目に入っていた。登場人物の行く末が、毎晩気になる。", skip: "短編集にしておく" } },
  { key: "散歩", scenes: ["いつもの散歩道で、新しいパン屋ができているのに気づいた。", "朝の散歩で、毎日同じ犬とすれ違う。最近は尻尾を振ってくれる。", "少し遠回りして、川沿いの桜並木を歩いた。"], gentle: "距離を半分にして、途中のベンチで休む。急がない散歩も、いいものだ。", challenge: { title: "街道歩き", text: "旧街道を何回かに分けて歩くという、地域のウォーキングの会がある。", go: "参加する", goResult: "一日目の宿場町まで歩き切った。足は棒のようだが、気分は晴れやかだ。", skip: "近所の道を歩く" } }
];
P_.map((p2) => p2.key);
function hobbyProfile(s) {
  const h = hobby(s);
  return P_.find((p2) => h.includes(p2.key)) ?? null;
}
function hobbyScene(s, eventId) {
  const p2 = hobbyProfile(s);
  if (!p2) return `休日は${hobby(s)}を楽しんだ。`;
  if (heavySymptoms(s)) return p2.gentle;
  return nth(s, eventId, p2.scenes);
}
const EXTRA_DREAMS = [
  { dream: "自分史を一冊の本にまとめること", steps: (s) => ({ start: "原稿用紙を買ってきた。一行目に、生まれた町の名前を書いた。", progress: "子どもの頃から就職までを書き終えた。思い出すたびに、忘れていた人の顔が浮かぶ。", done: "印刷所から、自分史が五十冊届いた。表紙には若い頃の写真を使った。", handover: `書きかけの原稿を、${grandOrFamily(s)}に預けた。「続きは、あなたから見た私を書いてくれ」` }) },
  { dream: "もう一度富士山に登ること", steps: (s) => ({ start: "近所の坂道を毎朝歩き始めた。目標は、夏の富士山だ。", progress: "五合目まで行って、体を慣らした。頂上は雲の上に見えた。", done: "山頂でご来光を見た。何十年ぶりかの景色に、言葉が出なかった。", handover: `${grandOrFamily(s)}に、昔の登山の写真を渡した。「いつか、この景色を見てきてくれ」` }) },
  { dream: "妻とヨーロッパを旅すること", needs: "wife", steps: (s) => {
    var _a, _b, _c;
    return { start: `${((_a = wife(s)) == null ? void 0 : _a.name) ?? "妻"}と、旅行会社のパンフレットを広げた。行きたい街に印をつける。`, progress: "パスポートを二人分取った。写真の自分は、少し緊張した顔をしている。", done: `石畳の広場で、${((_b = wife(s)) == null ? void 0 : _b.name) ?? "妻"}と並んでコーヒーを飲んだ。新婚旅行は熱海だったな、と笑い合った。`, handover: `${((_c = wife(s)) == null ? void 0 : _c.name) ?? "妻"}に「代わりに行ってきてくれ。写真をたくさん頼む」と言った。` };
  } },
  { dream: "故郷の祭りにもう一度帰ること", steps: (s) => ({ start: "故郷の同級生に電話をかけた。「今年の祭り、帰ってこいよ」と言われた。", progress: "祭りの日程に合わせて、宿を取った。法被はまだ押し入れにある。", done: "故郷の祭りで、昔の仲間と神輿の後ろを歩いた。太鼓の音が、体の芯まで響いた。", handover: `${grandOrFamily(s)}に、故郷の祭りの話をした。「いつか、連れて行ってやりたかった」` }) },
  { dream: "昔のバンド仲間ともう一度演奏すること", steps: (s) => ({ start: "学生時代のバンド仲間に連絡を取った。三人が「やろう」と返事をくれた。", progress: "貸しスタジオで、四十年ぶりに音を合わせた。ひどい演奏だったが、全員笑っていた。", done: "商店街の小さなライブハウスで、一夜だけの再結成ライブをした。客席に家族の顔があった。", handover: `録音した練習の音源を、${grandOrFamily(s)}に渡した。` }) },
  { dream: "日本百名城をめぐること", steps: (s) => ({ start: "スタンプ帳を買った。まずは近くの城から。", progress: "スタンプが三十を超えた。城ごとに石垣の積み方が違うのが面白い。", done: "最後の城でスタンプを押した。帳面はすっかり手垢で黒くなっていた。", handover: `スタンプ帳を${grandOrFamily(s)}に渡した。「残りの城は、あとを頼む」` }) },
  { dream: "自分で打ったそばを家族にふるまうこと", steps: (s) => ({ start: "そば打ち教室に申し込んだ。最初のそばは、ぶつぶつに切れた。", progress: "細く切れるようになってきた。試食係は、いつも近所の人だ。", done: `${kids(s).length ? "子どもや孫が集まった日に" : "親しい人を招いて"}、打ちたてのそばをふるまった。「店のよりうまい」と言われた。`, handover: `${grandOrFamily(s)}に、そば打ちの道具を一式ゆずった。` }) },
  { dream: "写真の個展を開くこと", steps: (s) => ({ start: "これまで撮った写真から、個展に出す候補を選び始めた。", progress: "小さなギャラリーに相談すると、一週間なら貸してくれるという。", done: "個展の初日、知らない人が芳名帳に名前を書いてくれた。何十年分の写真が、壁に並んでいた。", handover: `写真の整理を、${grandOrFamily(s)}が手伝ってくれた。「いつか、代わりに個展を開くよ」` }) },
  { dream: "若い人に仕事の技術を伝えること", steps: (s) => ({ start: "昔の職場に連絡すると、若手向けの勉強会で話をしてほしいと言われた。", progress: "若手が質問を持って、家まで訪ねてくるようになった。", done: "教えた若手が、一人前の仕事をやり遂げたと報告に来た。自分の仕事が、次へつながった。", handover: `自分の仕事のこつをノートにまとめ、${grandOrFamily(s)}に託した。` }) },
  { dream: "孫と一緒に甲子園で野球を観ること", needs: "grands", steps: (s) => {
    var _a, _b, _c, _d;
    return { start: `${((_a = grands(s)[0]) == null ? void 0 : _a.name) ?? "孫"}に野球のルールを教え始めた。`, progress: `${((_b = grands(s)[0]) == null ? void 0 : _b.name) ?? "孫"}が、少年野球のチームに入った。`, done: `甲子園のスタンドで、${((_c = grands(s)[0]) == null ? void 0 : _c.name) ?? "孫"}と並んでかち割り氷を食べた。`, handover: `${((_d = grands(s)[0]) == null ? void 0 : _d.name) ?? "孫"}に、使い込んだグローブを渡した。` };
  } }
];
function compatibleDream(dream, all, fam) {
  const ok2 = (d) => {
    if (d.includes("妻") && !fam.wife) return false;
    if (d.includes("孫") && !fam.grands) return false;
    if (d.includes("家族に野菜") && !fam.kids && !fam.wife) return false;
    return true;
  };
  if (ok2(dream)) return dream;
  const i = all.indexOf(dream);
  for (let k2 = 1; k2 <= all.length; k2++) {
    const d = all[(i + k2) % all.length];
    if (ok2(d)) return d;
  }
  return dream;
}
function extraDreamStep(s, stage) {
  const d = EXTRA_DREAMS.find((x2) => s.patient.dream === x2.dream);
  return d ? d.steps(s)[stage] : null;
}
const WISHES = [
  { id: "school", label: "母校をもう一度訪ねる", done: () => "母校の校庭に立った。校舎は建て替わっていたが、正門の桜は同じ場所にあった。" },
  { id: "town", label: "若い頃に住んだ町を歩く", done: () => "昔住んでいたアパートは駐車場になっていた。角の銭湯だけが、まだ営業していた。" },
  { id: "photo", label: "家族写真を写真館で撮る", done: (s) => `写真館で${kids(s).length || wife(s) ? "家族全員" : "一人"}の写真を撮った。カメラマンに「もっと笑って」と三回言われた。` },
  { id: "sunrise", label: "初日の出を見に行く", done: (s) => `元日の朝、海辺で初日の出を待った。${wife(s) ? `${wife(s).name}と分けた魔法瓶のお茶が温かかった。` : "水平線が赤く染まっていった。"}` },
  { id: "letter", label: "世話になった人にお礼の手紙を書く", done: () => "昔の上司と恩師に、お礼の手紙を書いた。一週間後、震える字の返事が届いた。" },
  { id: "cook", label: "母の味の料理を再現する", done: () => "記憶をたどって、母の煮しめを作った。七回目で、ようやくあの味に近づいた。" },
  { id: "sea", label: "船に乗って島へ渡る", done: () => "小さな連絡船で島へ渡った。島の食堂の刺身定食は、忘れられない味になった。" },
  { id: "stars", label: "満天の星を見に行く", done: () => "山あいの村で、夜空を見上げた。天の川が、こんなにはっきり見えるとは知らなかった。" },
  { id: "reunion", label: "疎遠になった友人に連絡する", done: () => "何年も連絡していなかった友人に電話をかけた。「おう、元気か」と、昔と同じ声がした。" },
  { id: "plant", label: "記念の木を植える", done: (s) => `庭に小さな柿の木を植えた。${grandOrFamily(s)}が「実がなったら一緒に食べよう」と言った。` }
];
function wishOptions(s) {
  var _a;
  const seed = (((_a = s.seeds) == null ? void 0 : _a.patient) ?? 0) + s.patient.birthDay;
  const n2 = WISHES.length;
  const a = Math.abs(seed) % n2;
  return [WISHES[a], WISHES[(a + 3) % n2], WISHES[(a + 7) % n2]];
}
const HOBBY_LIFE_EVENTS = [
  {
    id: "hobby_challenge",
    category: "hobby",
    trigger: "random",
    ratePerYear: 0.45,
    cooldownDays: 400,
    phases: notTerminal$4,
    verification: "narrative",
    condition: (s) => !!hobbyProfile(s),
    title: (s) => hobbyProfile(s).challenge.title,
    text: (s) => `${hobbyProfile(s).challenge.text}${heavySymptoms(s) ? "体調のことを考えると、少し迷う。" : ""}`,
    choices: (s) => {
      const c = hobbyProfile(s).challenge;
      return [
        { id: "go", label: c.go, apply: (st) => {
          adjust(st, { wellbeing: 7, selfEfficacy: 6, hope: 4 });
          remember(st, "hobbyChallenge", c.goResult);
          return heavySymptoms(st) ? `体と相談しながら、休み休み参加した。${c.goResult}` : c.goResult;
        } },
        { id: "skip", label: c.skip, apply: (st) => {
          adjust(st, { wellbeing: 2 });
          return "無理をしないのも、続けるための工夫だ。";
        } }
      ];
    }
  },
  {
    id: "hobby_adapt",
    category: "hobby",
    trigger: "random",
    ratePerYear: 1,
    once: true,
    phases: ["treatment", "progression", "post"],
    verification: "narrative",
    condition: (s) => diagnosed(s) && heavySymptoms(s) && !!hobbyProfile(s),
    title: (s) => `${hobby(s)}との付き合い方`,
    text: (s) => `体調の波があって、以前のように${hobby(s)}を楽しめなくなってきた。`,
    choices: (s) => [
      { id: "adapt", label: "やり方を変えて続ける", apply: (st) => {
        adjust(st, { wellbeing: 6, selfEfficacy: 5 });
        remember(st, "hobbyAdapt", `${hobby(st)}を、やり方を変えて続けた`);
        return hobbyProfile(st).gentle;
      } },
      { id: "friend", label: "仲間に事情を話して、ペースを合わせてもらう", apply: (st) => {
        adjust(st, { loneliness: -8, wellbeing: 4 });
        return `${hobby(s)}仲間は「来られるときに来ればいい」と言ってくれた。その一言で、また行く気になれた。`;
      } },
      { id: "rest", label: "しばらく休む", apply: (st) => {
        adjust(st, { wellbeing: -3 });
        return "道具を押し入れにしまった。いつかまた出せる日が来るだろうか。";
      } }
    ]
  },
  // ---------- 季節 ----------
  {
    id: "day_rainy",
    category: "daily",
    trigger: "random",
    ratePerYear: 3,
    cooldownDays: 300,
    phases: notTerminal$4,
    verification: "narrative",
    condition: (s) => month$1(s) === 6,
    title: "梅雨の一日",
    text: () => "雨が三日続いている。押し入れの奥から、古いアルバムが出てきた。",
    choices: (s) => [
      { id: "send", label: kids(s).length ? "子どもたちの小さい頃の写真を送る" : "昔の仲間に写真を送る", apply: (st) => {
        adjust(st, { loneliness: -6, wellbeing: 3 });
        return kids(st).length ? `${kids(st)[0].name}から「こんな時代があったんだ」と返信が来た。` : "「懐かしいなあ」と電話がかかってきた。";
      } },
      { id: "alone", label: "一人でゆっくり眺める", apply: (st) => {
        adjust(st, { acceptance: 3 });
        return "若い自分の顔を見て、よくここまで来たものだと思った。";
      } }
    ]
  },
  {
    id: "day_autumn",
    category: "daily",
    trigger: "random",
    ratePerYear: 3,
    cooldownDays: 300,
    phases: notTerminal$4,
    verification: "narrative",
    condition: (s) => month$1(s) === 11,
    title: "紅葉",
    text: (s) => `${wife(s) ? `${wife(s).name}に誘われて` : "思い立って"}、近くの公園の紅葉を見に行った。${nth(s, "day_autumn", ["イチョウの葉が、道を黄色く染めていた。", "池に映った紅葉が、風で揺れていた。", "落ち葉を踏む音を、子どもの頃と同じように楽しんだ。"])}${heavySymptoms(s) ? "ベンチで休みながらの散歩だった。" : ""}`,
    onFire: (s) => adjust(s, { wellbeing: 4 })
  },
  {
    id: "day_moon",
    category: "daily",
    trigger: "random",
    ratePerYear: 3,
    cooldownDays: 300,
    phases: notTerminal$4,
    verification: "narrative",
    condition: (s) => month$1(s) === 9,
    title: "お月見",
    text: (s) => `縁側にすすきを飾って、月を見上げた。${grands(s).length ? `${grands(s)[0].name}が月見団子を三つも食べた。` : "団子を一つ、月に供えた。"}`,
    onFire: (s) => adjust(s, { wellbeing: 3, acceptance: 2 })
  },
  {
    id: "day_cleaning",
    category: "daily",
    trigger: "random",
    ratePerYear: 3,
    cooldownDays: 300,
    phases: notTerminal$4,
    verification: "narrative",
    condition: (s) => month$1(s) === 12,
    title: "年末の大掃除",
    text: (s) => `物置の片づけをしていたら、${nth(s, "day_cleaning", ["少年野球で使っていたグローブ", "新入社員のころの名刺の束", "子どもが小学校で作った父の日の工作"])}が出てきた。`,
    choices: () => [
      { id: "keep", label: "とっておく", apply: (st) => {
        adjust(st, { wellbeing: 2 });
        return "捨てられないものが、また一つ増えた。";
      } },
      { id: "let", label: "写真に撮って手放す", apply: (st) => {
        adjust(st, { acceptance: 4 });
        return "写真に残して、手放した。少し身軽になった気がした。";
      } }
    ]
  },
  // ---------- 近所・人付き合い ----------
  {
    id: "day_radio_exercise",
    category: "daily",
    trigger: "random",
    ratePerYear: 0.5,
    once: true,
    phases: notTerminal$4,
    verification: "narrative",
    title: "朝のラジオ体操",
    text: () => "早朝の公園で、ラジオ体操の輪ができていた。",
    choices: (s) => [
      { id: "join", label: "輪に加わる", apply: (st) => {
        adjust(st, { loneliness: -6, wellbeing: 4 });
        remember(st, "radioExercise", "公園のラジオ体操仲間");
        return byTrait(st, { social: "三日目には、もう出席カードのはんこ係になっていた。", default: "毎朝顔を合わせるうちに、名前も知らない仲間ができた。" });
      } },
      { id: "watch", label: heavySymptoms(s) ? "体がつらいので、ベンチから眺める" : "見ているだけにする", apply: () => "体操の音楽を聞いていると、夏休みの朝を思い出した。" }
    ]
  },
  {
    id: "day_volunteer",
    category: "daily",
    trigger: "random",
    ratePerYear: 0.4,
    once: true,
    phases: ["pre", "post", "surveillance", "remission", "treatment"],
    verification: "narrative",
    title: "見守りボランティア",
    text: () => "自治会から、小学生の登校を見守るボランティアをしないかと声をかけられた。",
    choices: () => [
      { id: "yes", label: "引き受ける", apply: (st, r2) => {
        adjust(st, { selfEfficacy: 6, loneliness: -6 });
        remember(st, "volunteer", "通学路の見守り");
        scheduleStory(st, "day_volunteer_thanks", 300, 600, r2.life.next());
        return "黄色い旗を持って、交差点に立った。「おはようございます」の声が、朝の空気に響いた。";
      } },
      { id: "no", label: "今回は断る", apply: () => "「また今度ね」と言われた。" }
    ]
  },
  {
    id: "day_volunteer_thanks",
    category: "daily",
    trigger: "queue",
    title: "小さな手紙",
    memory: true,
    verification: "narrative",
    condition: (s) => hasMemory(s, "volunteer") && s.phase !== "dead",
    text: (s) => `見守りを始めて${agoText(s, "volunteer")}。卒業する六年生から、「毎朝ありがとうございました」と書いた手紙をもらった。${heavySymptoms(s) ? "最近は体調で休みがちだったのに、覚えていてくれた。" : ""}`,
    onFire: (s) => adjust(s, { hope: 6, wellbeing: 6, selfEfficacy: 4 })
  },
  {
    id: "day_colleague_call",
    category: "daily",
    trigger: "random",
    ratePerYear: 0.5,
    cooldownDays: 500,
    phases: notTerminal$4,
    verification: "narrative",
    title: "昔の同僚から",
    text: (s) => `昔の同僚から、久しぶりに電話があった。${nth(s, "day_colleague_call", ["「定年祝いの飲み会、やろうって話になってさ」", "「あのときの現場、覚えてるか」と、三十年前の失敗談で盛り上がった。", "「体、大丈夫か」と、誰かから病気のことを聞いたらしい。"])}`,
    onFire: (s) => adjust(s, { loneliness: -5, wellbeing: 3 })
  },
  {
    id: "day_hometown_rice",
    category: "daily",
    trigger: "random",
    ratePerYear: 0.5,
    cooldownDays: 365,
    phases: notTerminal$4,
    verification: "narrative",
    title: "故郷から",
    text: (s) => `故郷の同級生から、新米が送られてきた。${nth(s, "day_hometown_rice", ["箱の底に、手書きの短い手紙が入っていた。", "炊きたてのご飯に、思わず「うまい」と声が出た。", "お返しに、地元の菓子を送った。"])}`,
    onFire: (s) => adjust(s, { loneliness: -4, wellbeing: 3 })
  },
  {
    id: "day_cafe",
    category: "daily",
    trigger: "random",
    ratePerYear: 0.6,
    cooldownDays: 300,
    phases: notTerminal$4,
    verification: "narrative",
    title: "なじみの喫茶店",
    text: (s) => `駅前の喫茶店で、いつものブレンドを頼んだ。${nth(s, "day_cafe", ["マスターが黙って新聞を置いていった。", "隣の席の常連さんと、天気の話から孫の話までした。", "ナポリタンを頼んだら、昔と同じ味がした。"])}${diagnosed(s) ? "病気のことは、ここでは誰も知らない。それが少し楽だった。" : ""}`,
    onFire: (s) => adjust(s, { anxiety: -3, wellbeing: 3 })
  },
  {
    id: "day_neighborhood_role",
    category: "daily",
    trigger: "random",
    ratePerYear: 0.4,
    once: true,
    phases: notTerminal$4,
    verification: "narrative",
    title: "自治会の当番",
    text: () => "自治会の班長の順番が回ってきた。回覧板やごみ当番のとりまとめがある。",
    choices: (s) => [
      { id: "accept", label: "引き受ける", apply: (st) => {
        adjust(st, { selfEfficacy: 4, loneliness: -4 });
        return "一軒一軒あいさつに回ると、知らなかった近所の人の顔と名前が一致した。";
      } },
      { id: "explain", label: diagnosed(s) ? "治療中であることを話して、代わってもらう" : "事情を話して、代わってもらう", apply: (st) => {
        adjust(st, { anxiety: -2 });
        return "隣の家の人が「うちがやりますよ。お大事に」と言ってくれた。";
      } }
    ]
  },
  {
    id: "day_birds",
    category: "daily",
    trigger: "random",
    ratePerYear: 0.6,
    cooldownDays: 300,
    phases: [...notTerminal$4, "terminal"],
    verification: "narrative",
    title: "庭の小鳥",
    text: (s) => `${nth(s, "day_birds", ["庭の柿の木に、メジロがつがいで来ていた。", "ベランダに置いたみかんを、ヒヨドリが独り占めしている。", "朝、窓の外でウグイスが鳴いた。まだ下手な鳴き方だった。"])}${s.phase === "terminal" ? "ベッドの上から、しばらく耳をすませた。" : ""}`,
    onFire: (s) => adjust(s, { wellbeing: 2, acceptance: 2 })
  },
  {
    id: "day_tv_drama",
    category: "daily",
    trigger: "random",
    ratePerYear: 0.5,
    cooldownDays: 400,
    phases: notTerminal$4,
    verification: "narrative",
    title: "朝の連続ドラマ",
    text: (s) => `朝の連続ドラマにすっかりはまっている。${wife(s) ? `${wife(s).name}と、主人公の今後について朝食のたびに議論している。` : "続きが気になって、朝起きるのが楽しみになった。"}`,
    onFire: (s) => adjust(s, { wellbeing: 2, hope: 2 })
  },
  // ---------- 新しいことに挑戦 ----------
  {
    id: "day_new_thing",
    category: "hobby",
    trigger: "random",
    ratePerYear: 0.5,
    once: true,
    phases: ["pre", "post", "surveillance", "remission", "treatment"],
    verification: "narrative",
    title: "新しいこと",
    text: (s) => `公民館の掲示板に、講座の案内が並んでいた。${hobby(s)}以外にも、何か始めてみようか。`,
    choices: () => [
      { id: "ukulele", label: "ウクレレ教室", apply: (st, r2) => newThing(st, r2.life.next(), "ウクレレ", "小さな楽器なのに、コードを押さえる指がつりそうになった。") },
      { id: "haiku", label: "俳句の会", apply: (st, r2) => newThing(st, r2.life.next(), "俳句", "初めて作った句は、先生に「季語が二つ入っています」と言われた。") },
      { id: "pc", label: "パソコン・スマートフォン教室", apply: (st, r2) => newThing(st, r2.life.next(), "スマートフォン", "家族とのビデオ通話のやり方を覚えた。最初の通話は、画面いっぱいに自分の鼻が映った。") },
      { id: "none", label: "今は今のままでいい", apply: () => "掲示板の前を通り過ぎた。今の楽しみで、十分だ。" }
    ]
  },
  {
    id: "day_new_thing_after",
    category: "hobby",
    trigger: "queue",
    title: "続けてみて",
    memory: true,
    verification: "narrative",
    condition: (s) => hasMemory(s, "newThing") && s.phase !== "dead",
    text: (s) => {
      const t2 = recall(s, "newThing").text;
      const body = t2.includes("ウクレレ") ? "教室の発表会で、「ふるさと」を弾いた。家族が客席でスマートフォンを構えていた。" : t2.includes("俳句") ? "句会で初めて、自分の句が「特選」に選ばれた。" : "孫に絵文字の使い方を教わり、今では毎日、家族のグループに写真を送っている。";
      return `${t2}を始めて${agoText(s, "newThing")}。${body}${heavySymptoms(s) ? "体調の合間の、いい息抜きになっている。" : ""}`;
    },
    onFire: (s) => adjust(s, { wellbeing: 6, selfEfficacy: 5, loneliness: -4 })
  },
  // ---------- やりたいことリスト ----------
  {
    id: "wish_list",
    category: "hobby",
    trigger: "random",
    ratePerYear: 1,
    once: true,
    phases: ["post", "surveillance", "remission", "treatment", "progression"],
    verification: "narrative",
    memory: true,
    condition: (s) => diagnosed(s) && !!s.fired.dream_start,
    title: "やりたいことリスト",
    text: (s) => `${s.patient.dream}のほかにも、やっておきたい小さなことがある。${nm(s)}は手帳に「やりたいことリスト」を書き始めた。まずは一つ、選んでみる。`,
    choices: (s) => wishOptions(s).map((w2) => ({
      id: w2.id,
      label: w2.label,
      apply: (st, r2) => {
        st.flags.wishId = w2.id;
        remember(st, "wish", w2.label);
        scheduleStory(st, "wish_done", 60, 240, r2.life.next());
        adjust(st, { hope: 5 });
        return `手帳に「${w2.label}」と書いて、丸で囲んだ。`;
      }
    }))
  },
  {
    id: "wish_done",
    category: "hobby",
    trigger: "queue",
    title: "リストの一つ目",
    memory: true,
    verification: "narrative",
    condition: (s) => !!s.flags.wishId && s.phase !== "dead",
    text: (s) => {
      const w2 = WISHES.find((x2) => x2.id === s.flags.wishId);
      if (!w2) return "";
      if (s.phase === "terminal") return `「${w2.label}」は、まだ果たせていない。${closeOne(s) !== "誰か" ? `${closeOne(s)}が「代わりに行ってくるね」と言ってくれた。` : ""}`;
      return `${w2.done(s)}
手帳のリストの一行目に、線を引いた。${partner(s) !== "古い友人" ? `${partner(s)}が「次は何にする？」と聞いた。` : ""}`;
    },
    onFire: (s) => {
      adjust(s, { hope: 6, wellbeing: 6, acceptance: 4 });
      remember(s, "wishDone", String(s.flags.wishId));
    }
  }
];
function newThing(s, _r, what, first) {
  adjust(s, { selfEfficacy: 6, hope: 4 });
  remember(s, "newThing", what);
  scheduleStory(s, "day_new_thing_after", 200, 500, _r);
  return first;
}
const REGIONS = [
  { value: "北海道", weight: 4 },
  { value: "宮城県", weight: 2 },
  { value: "新潟県", weight: 2 },
  { value: "東京都", weight: 11 },
  { value: "神奈川県", weight: 7 },
  { value: "埼玉県", weight: 6 },
  { value: "千葉県", weight: 5 },
  { value: "静岡県", weight: 3 },
  { value: "愛知県", weight: 6 },
  { value: "大阪府", weight: 7 },
  { value: "兵庫県", weight: 4 },
  { value: "京都府", weight: 2 },
  { value: "広島県", weight: 2 },
  { value: "岡山県", weight: 2 },
  { value: "福岡県", weight: 4 },
  { value: "熊本県", weight: 1 },
  { value: "長野県", weight: 2 },
  { value: "石川県", weight: 1 }
];
const OCCUPATIONS = [
  { name: "会社員（営業）", employment: "employed", salary: [35e4, 55e4], retireAge: 65 },
  { name: "会社員（技術職）", employment: "employed", salary: [38e4, 6e5], retireAge: 65 },
  { name: "地方公務員", employment: "employed", salary: [38e4, 52e4], retireAge: 65 },
  { name: "工場勤務", employment: "employed", salary: [28e4, 4e5], retireAge: 65 },
  { name: "タクシー運転手", employment: "employed", salary: [23e4, 33e4], retireAge: 70 },
  { name: "個人商店の店主", employment: "selfEmployed", salary: [2e5, 4e5], retireAge: null },
  { name: "農業", employment: "selfEmployed", salary: [15e4, 3e5], retireAge: null },
  { name: "大工", employment: "selfEmployed", salary: [25e4, 4e5], retireAge: null },
  { name: "マンション管理員（嘱託）", employment: "partTime", salary: [15e4, 2e5], retireAge: 75 },
  { name: "警備員（パート）", employment: "partTime", salary: [12e4, 18e4], retireAge: 75 }
];
const RETIRED_PAST_JOBS = ["元会社員", "元教員", "元銀行員", "元自営業", "元公務員", "元工場勤務", "元商社勤務"];
const HOBBIES = [
  "ゴルフ",
  "釣り",
  "家庭菜園",
  "将棋",
  "写真",
  "登山",
  "囲碁",
  "盆栽",
  "旅行",
  "魚釣りと料理",
  "カラオケ",
  "散歩と寺社巡り",
  "書道",
  "俳句",
  "陶芸",
  "ギター",
  "鉄道の旅",
  "野球観戦",
  "日曜大工",
  "料理",
  "水彩画",
  "合唱",
  "サイクリング",
  "読書（歴史小説）"
];
const PERSONALITIES = ["几帳面で心配性", "おおらかで楽観的", "無口だが情に厚い", "人付き合いが好き", "頑固で一本気", "慎重で調べものが好き"];
const VALUES = ["家族と過ごす時間を大切にしたい", "最後まで仕事を続けたい", "人に迷惑をかけたくない", "自分の足で好きな場所へ行きたい", "できるだけ長く生きたい", "苦痛の少ない生活を優先したい"];
const DREAMS = [
  "孫の成人式を見届けること",
  "妻と北海道を一周すること",
  "定年後に小さな店を開くこと",
  "百名山を全部登ること",
  "自分の畑で家族に野菜を送り続けること",
  "古い友人たちと四国を巡ること",
  "自分史を一冊の本にまとめること",
  "もう一度富士山に登ること",
  "妻とヨーロッパを旅すること",
  "故郷の祭りにもう一度帰ること",
  "昔のバンド仲間ともう一度演奏すること",
  "日本百名城をめぐること",
  "自分で打ったそばを家族にふるまうこと",
  "写真の個展を開くこと",
  "若い人に仕事の技術を伝えること",
  "孫と一緒に甲子園で野球を観ること"
];
const MARITAL_WEIGHTS = [
  { value: "married", weight: 0.68 },
  { value: "widowed", weight: 0.08 },
  { value: "divorced", weight: 0.08 },
  { value: "never", weight: 0.16 }
];
const CHILDREN_WEIGHTS = [
  { value: 0, weight: 0.15 },
  { value: 1, weight: 0.25 },
  { value: 2, weight: 0.45 },
  { value: 3, weight: 0.15 }
];
const FAMILY_NAMES = ["佐藤", "鈴木", "高橋", "田中", "伊藤", "渡辺", "山本", "中村", "小林", "加藤", "吉田", "山田", "佐々木", "松本", "井上", "木村", "清水", "森", "池田", "橋本", "石川", "前田", "藤田", "岡田", "長谷川", "村上", "近藤", "坂本", "遠藤", "青木"];
const MALE_GIVEN_OLD = ["博", "茂", "進", "清", "勝", "隆", "誠", "修", "明", "実", "弘", "浩二", "和夫", "昭夫", "正明", "義雄", "健一", "幸雄", "敏夫", "秀樹", "哲也", "康弘", "裕之", "信二"];
const FEMALE_GIVEN_OLD = ["恵子", "洋子", "幸子", "和子", "節子", "京子", "典子", "美智子", "久美子", "由美子", "直美", "順子", "真由美", "裕子", "明美"];
const MALE_GIVEN_YOUNG = ["大輔", "拓也", "健太", "翔太", "亮", "直樹", "和也", "雄太", "達也", "慎吾"];
const FEMALE_GIVEN_YOUNG = ["愛", "舞", "彩", "麻衣", "美穂", "沙織", "恵", "香織", "由佳", "真理"];
const CHILD_GIVEN = ["陽向", "蓮", "結衣", "湊", "葵", "陽菜", "悠真", "凛", "紬", "大和", "さくら", "芽依"];
const description = "男性の年齢別年間死亡率 qx（1歳刻み、0〜104歳）";
const status = "verified";
const source = "厚生労働省 令和7年（2025年）簡易生命表（男）第1表";
const doiOrUrl = "https://www.e-stat.go.jp/stat-search/files?layout=dataset&stat_infid=000040477173";
const note = "厚生労働省 令和7年（2025年）簡易生命表（男）第1表（2025年）から取り込み。0〜104歳、105行。105歳以上（開放区間、qx=1）は除外し、104歳を超える年齢は104歳の qx を使う。生命表は全死因（前立腺がん死を含む）の死亡率。2026-12-09 開発責任者（医師）が提供した e-Stat の Excel から取り込み";
const ages = [
  0,
  1,
  2,
  3,
  4,
  5,
  6,
  7,
  8,
  9,
  10,
  11,
  12,
  13,
  14,
  15,
  16,
  17,
  18,
  19,
  20,
  21,
  22,
  23,
  24,
  25,
  26,
  27,
  28,
  29,
  30,
  31,
  32,
  33,
  34,
  35,
  36,
  37,
  38,
  39,
  40,
  41,
  42,
  43,
  44,
  45,
  46,
  47,
  48,
  49,
  50,
  51,
  52,
  53,
  54,
  55,
  56,
  57,
  58,
  59,
  60,
  61,
  62,
  63,
  64,
  65,
  66,
  67,
  68,
  69,
  70,
  71,
  72,
  73,
  74,
  75,
  76,
  77,
  78,
  79,
  80,
  81,
  82,
  83,
  84,
  85,
  86,
  87,
  88,
  89,
  90,
  91,
  92,
  93,
  94,
  95,
  96,
  97,
  98,
  99,
  100,
  101,
  102,
  103,
  104
];
const qx = [
  2e-3,
  31e-5,
  22e-5,
  15e-5,
  11e-5,
  9e-5,
  8e-5,
  7e-5,
  6e-5,
  6e-5,
  6e-5,
  7e-5,
  9e-5,
  12e-5,
  15e-5,
  18e-5,
  22e-5,
  26e-5,
  31e-5,
  36e-5,
  41e-5,
  45e-5,
  47e-5,
  48e-5,
  47e-5,
  47e-5,
  47e-5,
  48e-5,
  5e-4,
  51e-5,
  51e-5,
  54e-5,
  57e-5,
  61e-5,
  64e-5,
  68e-5,
  71e-5,
  75e-5,
  81e-5,
  88e-5,
  95e-5,
  102e-5,
  111e-5,
  12e-4,
  131e-5,
  142e-5,
  155e-5,
  17e-4,
  189e-5,
  21e-4,
  234e-5,
  259e-5,
  285e-5,
  311e-5,
  343e-5,
  379e-5,
  418e-5,
  464e-5,
  514e-5,
  565e-5,
  617e-5,
  677e-5,
  747e-5,
  832e-5,
  928e-5,
  0.01024,
  0.01121,
  0.01224,
  0.01343,
  0.01489,
  0.0166,
  0.01854,
  0.0207,
  0.02303,
  0.02558,
  0.02836,
  0.03122,
  0.03428,
  0.0379,
  0.04228,
  0.04745,
  0.05318,
  0.05926,
  0.0655,
  0.07279,
  0.08168,
  0.09237,
  0.10473,
  0.11823,
  0.13267,
  0.14814,
  0.16146,
  0.1777,
  0.19569,
  0.21558,
  0.2375,
  0.26156,
  0.28787,
  0.31652,
  0.34754,
  0.38096,
  0.41672,
  0.45469,
  0.49469,
  0.53643
];
const LIFE_TABLE_JSON = {
  description,
  status,
  source,
  doiOrUrl,
  note,
  ages,
  qx
};
const LIFE_TABLE = LIFE_TABLE_JSON;
const base = { source: null, doiOrPmid: null, dataVersion: MEDICAL_DATA_VERSION, status: "placeholder", limitations: "開発用の仮値。実データではない" };
const list$1 = [
  {
    ...base,
    id: "TAB_STAGE_BY_AGE",
    description: "診断時病期の分布（年齢階級別）",
    conditionedOn: ["年齢階級"],
    outcomes: ["localized", "locallyAdvanced", "node", "metastatic"],
    valueType: "weights",
    modeling: "カテゴリ分布",
    rows: { "<65": [0.74, 0.14, 0.05, 0.07], "65-74": [0.7, 0.14, 0.05, 0.11], "75-84": [0.62, 0.15, 0.05, 0.18], "85+": [0.5, 0.15, 0.05, 0.3] }
  },
  {
    ...base,
    id: "TAB_GG_BY_STAGE",
    description: "真の Grade Group の分布（病期別）",
    conditionedOn: ["病期"],
    outcomes: ["GG1", "GG2", "GG3", "GG4", "GG5"],
    valueType: "weights",
    modeling: "カテゴリ分布",
    rows: { localized: [0.3, 0.3, 0.2, 0.1, 0.1], locallyAdvanced: [0.05, 0.15, 0.25, 0.25, 0.3], node: [0, 0.1, 0.2, 0.3, 0.4], metastatic: [0, 0.05, 0.15, 0.3, 0.5] }
  },
  {
    ...base,
    id: "TAB_PSA_RANGE_BY_STAGE",
    description: "診断相当時点のPSA範囲 [最小, 最大] ng/mL（病期別）",
    conditionedOn: ["病期"],
    outcomes: ["min", "max"],
    valueType: "range",
    modeling: "対数一様分布",
    rows: { localized: [4.2, 18], locallyAdvanced: [10, 80], node: [15, 120], metastatic: [25, 800] }
  },
  {
    ...base,
    id: "TAB_PSA_GG_FACTOR",
    description: "Grade Group によるPSAの補正係数",
    conditionedOn: ["Grade Group"],
    outcomes: ["factor"],
    valueType: "scalar-by-row",
    modeling: "乗数",
    rows: { "1": [0.85], "2": [0.95], "3": [1], "4": [1.1], "5": [1.2] }
  },
  {
    ...base,
    id: "TAB_TRUE_T_BY_STAGE",
    description: "真の局所進展（T）の分布（病期別）",
    conditionedOn: ["病期"],
    outcomes: ["T1c", "T2a", "T2b", "T2c", "T3a", "T3b", "T4"],
    valueType: "weights",
    modeling: "カテゴリ分布",
    rows: { localized: [0.45, 0.2, 0.15, 0.2, 0, 0, 0], locallyAdvanced: [0, 0, 0, 0, 0.6, 0.35, 0.05], node: [0, 0, 0, 0.2, 0.4, 0.3, 0.1], metastatic: [0, 0, 0, 0.2, 0.3, 0.35, 0.15] }
  },
  {
    ...base,
    id: "TAB_BONE_LESIONS_M1",
    description: "遠隔転移例の骨転移個数",
    conditionedOn: ["遠隔転移あり"],
    outcomes: ["0", "1", "2-3", "4-9", "10+"],
    valueType: "weights",
    modeling: "カテゴリ分布",
    rows: { all: [0.05, 0.2, 0.25, 0.3, 0.2] }
  },
  {
    ...base,
    id: "TAB_COMORB_BY_AGE",
    description: "併存疾患の有病割合（年齢階級別）",
    conditionedOn: ["年齢階級"],
    outcomes: ["高血圧", "糖尿病", "脂質異常症", "狭心症", "慢性腎臓病", "COPD"],
    valueType: "probabilities",
    modeling: "独立ベルヌーイ（相関は未実装）",
    rows: { "<65": [0.35, 0.15, 0.3, 0.03, 0.04, 0.03], "65-74": [0.48, 0.2, 0.32, 0.06, 0.08, 0.05], "75-84": [0.58, 0.22, 0.3, 0.1, 0.14, 0.08], "85+": [0.62, 0.2, 0.25, 0.14, 0.22, 0.1] }
  },
  {
    ...base,
    id: "TAB_ECOG_BY_AGE_COMORB",
    description: "ECOG PS の分布（年齢階級×併存疾患数）",
    conditionedOn: ["年齢階級", "併存疾患2つ以上"],
    outcomes: ["PS0", "PS1", "PS2"],
    valueType: "weights",
    modeling: "カテゴリ分布",
    rows: {
      "<65|few": [0.8, 0.18, 0.02],
      "<65|multi": [0.6, 0.33, 0.07],
      "65-74|few": [0.68, 0.28, 0.04],
      "65-74|multi": [0.5, 0.4, 0.1],
      "75-84|few": [0.5, 0.4, 0.1],
      "75-84|multi": [0.35, 0.45, 0.2],
      "85+|few": [0.3, 0.5, 0.2],
      "85+|multi": [0.2, 0.5, 0.3]
    }
  },
  {
    ...base,
    id: "TAB_EGFR_BY_AGE",
    description: "eGFR の中央値 [CKDなし, CKDあり]（年齢階級別）",
    conditionedOn: ["年齢階級", "慢性腎臓病"],
    outcomes: ["noCKD", "CKD"],
    valueType: "scalar-by-row",
    modeling: "正規分布の平均（SD 10）",
    rows: { "<65": [85, 50], "65-74": [75, 45], "75-84": [65, 40], "85+": [55, 35] }
  },
  {
    ...base,
    id: "TAB_LIFETABLE_QX_MALE",
    description: LIFE_TABLE.description,
    conditionedOn: ["性別", "年齢"],
    outcomes: LIFE_TABLE.ages.map(String),
    valueType: "scalar-by-row",
    modeling: "年齢の間は対数線形補間（1歳刻みの表ならそのまま使う）。表の最小年齢未満・最大年齢以上は端の値。OTH_MODEL=1 のとき使用",
    limitations: LIFE_TABLE.note,
    source: LIFE_TABLE.source,
    doiOrPmid: LIFE_TABLE.doiOrUrl,
    status: LIFE_TABLE.status,
    rows: { male: LIFE_TABLE.qx }
  },
  {
    ...base,
    id: "TAB_HRR_OTHER",
    description: "BRCA 以外の HRR 関連遺伝子の病的バリアント",
    conditionedOn: ["全体"],
    outcomes: ["なし", "ATM", "CDK12", "PALB2", "CHEK2"],
    valueType: "weights",
    modeling: "カテゴリ分布",
    rows: { all: [0.9, 0.04, 0.04, 0.01, 0.01] }
  }
];
const MEDICAL_TABLES = Object.fromEntries(list$1.map((t2) => [t2.id, t2]));
const MEDICAL_TABLE_LIST = list$1;
function ageBand(age2) {
  return age2 < 65 ? "<65" : age2 < 75 ? "65-74" : age2 < 85 ? "75-84" : "85+";
}
function tableRow(s, id2, key) {
  const t2 = MEDICAL_TABLES[id2];
  if (!t2) throw new Error(`表 ${id2} がありません`);
  const row2 = t2.rows[key];
  if (!row2) throw new Error(`表 ${id2} に行 ${key} がありません`);
  if (s && !s.usedDataIds.includes(id2)) s.usedDataIds.push(id2);
  return row2;
}
const GOMPERTZ_MODEL = {
  cumulativeHazard(s, age2, t2) {
    const a = P(s, "OTH_GOMPERTZ_A");
    const b = P(s, "OTH_GOMPERTZ_B");
    return a / b * Math.exp(b * age2) * (Math.exp(b * t2) - 1);
  }
};
function qxAt(s, x2) {
  const row2 = tableRow(s, "TAB_LIFETABLE_QX_MALE", "male");
  const ages2 = MEDICAL_TABLES.TAB_LIFETABLE_QX_MALE.outcomes.map(Number);
  if (x2 <= ages2[0]) return row2[0];
  if (x2 >= ages2[ages2.length - 1]) return row2[row2.length - 1];
  let i = 0;
  while (i < ages2.length - 2 && ages2[i + 1] <= x2) i++;
  const f2 = (x2 - ages2[i]) / (ages2[i + 1] - ages2[i]);
  return Math.exp(Math.log(row2[i]) * (1 - f2) + Math.log(row2[i + 1]) * f2);
}
const LIFE_TABLE_MODEL = {
  cumulativeHazard(s, age2, t2) {
    let h = 0;
    let y2 = 0;
    while (y2 < t2) {
      const step = Math.min(1, t2 - y2);
      h += -Math.log(1 - Math.min(0.99, qxAt(s, age2 + y2))) * step;
      y2 += step;
    }
    return h;
  }
};
function currentModel(s) {
  return P(s, "OTH_MODEL") === 1 ? LIFE_TABLE_MODEL : GOMPERTZ_MODEL;
}
function solveYears(s, model, age2, mult, target) {
  let lo = 0, hi2 = 60;
  if (model.cumulativeHazard(s, age2, hi2) * mult < target) return hi2;
  for (let i = 0; i < 40; i++) {
    const mid = (lo + hi2) / 2;
    if (model.cumulativeHazard(s, age2, mid) * mult < target) lo = mid;
    else hi2 = mid;
  }
  return (lo + hi2) / 2;
}
function comorbidityMultiplier(s, comorbidities, ageYears) {
  if (comorbidities === null) return 1;
  const hr = P(s, "OTH_COMORB_HR");
  const raw = Math.pow(hr, comorbidities);
  if (P(s, "OTH_MODEL") !== 1 || P(s, "OTH_COMORB_NORMALIZE") !== 1) return raw;
  const mean = tableRow(s, "TAB_COMORB_BY_AGE", ageBand(ageYears)).reduce((m2, p2) => m2 * (1 - p2 + p2 * hr), 1);
  return raw / mean;
}
const multiplier = (s, comorbidities, factor, age2) => factor * comorbidityMultiplier(s, comorbidities, age2);
function sampleOtherCauseDeath(s, rng, fromDay, ageYears, comorbidities, femaleFactor = 1) {
  const u2 = Math.max(rng.next(), 1e-12);
  const t2 = solveYears(s, currentModel(s), ageYears, multiplier(s, comorbidities, femaleFactor, ageYears), -Math.log(u2));
  return Math.round(fromDay + Math.min(t2, 45) * DAYS_PER_YEAR);
}
function estimatedLifeExpectancy(s, ageYears, comorbidities, ecog2) {
  const psFactor = ecog2 >= 3 ? P(s, "OTH_PS3_HR") : ecog2 === 2 ? P(s, "OTH_PS2_HR") : 1;
  return solveYears(s, currentModel(s), ageYears, multiplier(s, comorbidities, psFactor, ageYears), Math.LN2);
}
const OTHER_CAUSES = ["心不全", "肺炎", "脳梗塞", "心筋梗塞", "老衰", "誤嚥性肺炎", "腎不全"];
function birthFromAge(rng, age2, onDay) {
  return Math.round(onDay - age2 * DAYS_PER_YEAR - rng.int(0, 364));
}
function generatePatient(s, rng, dxDay2, setup) {
  const ageAtDx = setup.age ?? Math.round(Math.min(90, Math.max(50, rng.normal(P(s, "PROS_EPI_AGE_MEAN"), P(s, "PROS_EPI_AGE_SD")))));
  const birthDay = birthFromAge(rng, ageAtDx, dxDay2);
  const age2 = ageAt(birthDay, dxDay2);
  const familyName = rng.pick(FAMILY_NAMES);
  const givenName = rng.pick(MALE_GIVEN_OLD);
  let occupation;
  let employment;
  let salary = 0;
  let retireAge = null;
  if (age2 < 65 || age2 < 75 && rng.chance(0.3)) {
    const occ = rng.pick(OCCUPATIONS.filter((o) => age2 < 65 || o.employment !== "employed" || (o.retireAge ?? 99) > age2));
    occupation = occ.name;
    employment = occ.employment;
    salary = Math.round(rng.int(occ.salary[0], occ.salary[1]) / 1e3) * 1e3;
    retireAge = occ.retireAge;
  } else {
    occupation = `無職（${rng.pick(RETIRED_PAST_JOBS)}）`;
    employment = "retired";
  }
  const pensionEmployee = !occupation.includes("自営業") && !occupation.includes("農業");
  const monthlyPension = employment === "retired" ? pensionEmployee ? P(s, "ECON_PENSION_EMPLOYEE") : P(s, "ECON_PENSION_NATIONAL") : 0;
  const band = ageBand(age2);
  const comorbTable = MEDICAL_TABLES.TAB_COMORB_BY_AGE;
  const prev = tableRow(s, "TAB_COMORB_BY_AGE", band);
  const comorbidities = comorbTable.outcomes.filter((_, i) => rng.chance(prev[i]));
  const ecogW = tableRow(s, "TAB_ECOG_BY_AGE_COMORB", `${band}|${comorbidities.length >= 2 ? "multi" : "few"}`);
  const ecog2 = setup.ecog ?? rng.weighted(ecogW.map((w2, i) => ({ value: i, weight: w2 })));
  const ckd = comorbidities.includes("慢性腎臓病");
  const egfrMed = tableRow(s, "TAB_EGFR_BY_AGE", band)[ckd ? 1 : 0];
  const egfr = Math.round(Math.min(ckd ? 59 : 120, Math.max(ckd ? 15 : 60, rng.normal(egfrMed, 10))));
  const organ = {
    egfr,
    astAltElevated: rng.chance(P(s, "ORG_LIVER_ABN_P")),
    hb: Math.round(rng.normal(P(s, ckd ? "ORG_HB_MEAN_CKD" : "ORG_HB_MEAN"), 1) * 10) / 10,
    plt: Math.round(Math.max(5, rng.normal(P(s, "ORG_PLT_MEAN"), 5)) * 10) / 10
  };
  const patient = {
    familyName,
    givenName,
    sex: "male",
    birthDay,
    region: rng.weighted(REGIONS),
    heightCm: Math.round(rng.normal(166, 6)),
    weightKg: Math.round(rng.normal(64, 9)),
    occupation,
    employment,
    workStatus: employment === "retired" ? "retired" : "working",
    retireAge,
    monthlySalary: salary,
    monthlyPension,
    hobby: rng.pick(HOBBIES),
    personality: rng.pick(PERSONALITIES),
    values: rng.pick(VALUES),
    dream: rng.pick(DREAMS),
    smoking: rng.weighted([{ value: "never", weight: 0.35 }, { value: "former", weight: 0.45 }, { value: "current", weight: 0.2 }]),
    alcohol: rng.weighted([{ value: "none", weight: 0.3 }, { value: "social", weight: 0.45 }, { value: "daily", weight: 0.25 }]),
    exercise: rng.weighted([{ value: "none", weight: 0.35 }, { value: "some", weight: 0.4 }, { value: "regular", weight: 0.25 }]),
    comorbidities,
    ecog: ecog2,
    organ,
    frailty: age2 >= 80 && rng.chance(0.3),
    familyHistoryProstate: rng.chance(P(s, "PROS_EPI_FAMHX"))
  };
  const preset = setup.family ?? "auto";
  let marital = rng.weighted(MARITAL_WEIGHTS);
  if (preset === "spouseChildren" || preset === "spouseOnly") marital = "married";
  if (preset === "single") marital = "never";
  if (preset === "livingAlone") marital = rng.chance(0.5) ? "widowed" : "divorced";
  let nChildren = marital === "never" ? rng.chance(0.05) ? 1 : 0 : rng.weighted(CHILDREN_WEIGHTS);
  if (preset === "spouseChildren") nChildren = Math.max(1, nChildren);
  if (preset === "spouseOnly" || preset === "single") nChildren = 0;
  const family = [];
  let idc = 0;
  const id2 = () => `f${++idc}`;
  let spouseAge = age2;
  if (marital === "married") {
    spouseAge = Math.max(40, age2 - rng.int(0, 6));
    const spouseBirth = birthFromAge(rng, spouseAge, dxDay2);
    const working2 = spouseAge < 65 && rng.chance(0.5);
    family.push({
      id: id2(),
      relation: "spouse",
      name: rng.pick(FEMALE_GIVEN_OLD),
      birthDay: spouseBirth,
      alive: true,
      deathDay: null,
      job: working2 ? "パート勤務" : spouseAge >= 65 ? "年金生活" : "主婦",
      livesWith: true,
      // 働いて得る収入と年金を分ける。年金は本人が受給開始年齢になったら家計に入る（economy.ts）。
      // 年金額は老齢基礎年金のみの代表値（厚生年金の加入歴・加給年金・振替加算は未反映）
      monthlyIncome: working2 ? rng.int(8, 14) * 1e4 : 0,
      pension: P(s, "ECON_PENSION_NATIONAL"),
      closeness: rng.int(45, 85),
      burden: 0
    });
  }
  for (let i = 0; i < nChildren; i++) {
    const cAge = Math.max(8, spouseAge - rng.int(25, 36) - i * rng.int(1, 4));
    const male = rng.chance(0.5);
    const married = cAge >= 27 && rng.chance(0.6);
    const livesWith = preset === "livingAlone" ? false : cAge < 23 || rng.chance(0.15);
    const childName = rng.pick(male ? MALE_GIVEN_YOUNG : FEMALE_GIVEN_YOUNG);
    family.push({
      id: id2(),
      relation: male ? "son" : "daughter",
      name: childName,
      birthDay: birthFromAge(rng, cAge, dxDay2),
      alive: true,
      deathDay: null,
      job: cAge < 18 ? "学生" : cAge < 23 ? "大学生" : rng.pick(["会社員", "看護師", "公務員", "会社員", "教員", "自営業"]),
      livesWith,
      monthlyIncome: livesWith && cAge >= 23 ? 5e4 : 0,
      closeness: rng.int(marital === "divorced" ? 10 : 35, 85),
      burden: 0,
      married
    });
    if (married) {
      const nGrand = rng.int(0, 2);
      for (let g = 0; g < nGrand; g++) {
        const gAge = Math.max(0, cAge - rng.int(25, 34) + g);
        if (gAge < 0) continue;
        family.push({
          id: id2(),
          relation: "grandchild",
          name: rng.pick(CHILD_GIVEN),
          birthDay: birthFromAge(rng, gAge, dxDay2),
          alive: true,
          deathDay: null,
          job: gAge < 6 ? "未就学" : gAge < 18 ? "学生" : "社会人",
          livesWith: false,
          monthlyIncome: 0,
          closeness: rng.int(50, 90),
          burden: 0,
          note: `${childName}の子`
        });
      }
    }
  }
  const nSib = rng.int(0, 2);
  for (let i = 0; i < nSib; i++) {
    const sAge = age2 + rng.int(-8, 8);
    const male = rng.chance(0.5);
    const pool = male ? MALE_GIVEN_OLD : FEMALE_GIVEN_OLD;
    let sibName = rng.pick(pool);
    if (family.some((f2) => f2.name === sibName)) sibName = pool.find((n2) => !family.some((f2) => f2.name === n2)) ?? sibName;
    family.push({
      id: id2(),
      relation: "sibling",
      name: sibName,
      birthDay: birthFromAge(rng, Math.max(40, sAge), dxDay2),
      alive: true,
      deathDay: null,
      job: male ? "兄弟" : "姉妹",
      livesWith: false,
      monthlyIncome: 0,
      closeness: rng.int(20, 70),
      burden: 0
    });
  }
  family.push({
    id: id2(),
    relation: "friend",
    name: `${rng.pick(FAMILY_NAMES)}${rng.pick(["さん", "くん"])}`,
    birthDay: birthFromAge(rng, age2 + rng.int(-2, 2), dxDay2),
    alive: true,
    deathDay: null,
    job: "古くからの友人",
    livesWith: false,
    monthlyIncome: 0,
    closeness: rng.int(40, 80),
    burden: 0
  });
  for (const f2 of family) {
    if (f2.relation === "spouse" || f2.relation === "sibling" || f2.relation === "friend") {
      f2.deathDay = sampleOtherCauseDeath(s, rng, dxDay2, ageAt(f2.birthDay, dxDay2), null, f2.relation === "spouse" ? 0.55 : 1);
    }
  }
  patient.dream = compatibleDream(patient.dream, DREAMS, {
    wife: family.some((f2) => f2.relation === "spouse"),
    kids: family.some((f2) => f2.relation === "son" || f2.relation === "daughter"),
    grands: family.some((f2) => f2.relation === "grandchild")
  });
  const household = 1 + family.filter((f2) => f2.livesWith).length;
  const housing = rng.weighted([{ value: "own", weight: 0.7 }, { value: "loan", weight: age2 < 65 ? 0.2 : 0.05 }, { value: "rent", weight: 0.2 }]);
  const economy = {
    savings: Math.round(rng.logNormalMedian(age2 >= 65 ? 12e6 : 5e6, 0.8) / 1e4) * 1e4,
    debt: housing === "loan" ? rng.int(300, 1500) * 1e4 : 0,
    housing,
    housingMonthly: housing === "own" ? 15e3 : housing === "loan" ? 85e3 : 7e4,
    baseLivingMonthly: 14e4 + 55e3 * (household - 1),
    hobbyMonthly: rng.int(1, 3) * 1e4,
    lastMonth: null,
    ledger: [],
    lastProcessedMonth: 0,
    sickLeaveStartDay: null,
    insurance: age2 >= 75 ? "lateElderly" : employment === "employed" ? "employee" : "national"
  };
  return { patient, family, economy };
}
function defaultStartYearDay(rng) {
  return dayFromYMD(2026, 1, 1) + rng.int(0, 200);
}
function tickLife(s, prevDay) {
  const p2 = s.patient;
  const prevAge = ageAt(p2.birthDay, prevDay);
  const age2 = ageAt(p2.birthDay, s.day);
  if (age2 > prevAge) {
    addLog(s, "aging", `${age2}歳の誕生日`, age2 % 10 === 0 ? `${age2}歳になった。節目の歳だ。` : `${age2}歳になった。`);
    if (age2 >= 75 && s.economy.insurance !== "lateElderly") {
      s.economy.insurance = "lateElderly";
      addLog(s, "economy", "後期高齢者医療制度へ", "75歳になり、医療保険が後期高齢者医療制度に切り替わった。");
    }
  }
  for (const f2 of s.family) {
    if (f2.relation !== "spouse" || !f2.alive) continue;
    const fa2 = ageAt(f2.birthDay, s.day);
    if (fa2 >= P(s, "ECON_PENSION_START_AGE") && ageAt(f2.birthDay, prevDay) < P(s, "ECON_PENSION_START_AGE")) {
      const worked = f2.monthlyIncome > 0;
      f2.monthlyIncome = 0;
      f2.job = "年金生活";
      addLog(s, "economy", `${f2.name}の年金`, `${f2.name}が${fa2}歳になり、${worked ? "仕事を辞めて、" : ""}年金の受給が始まった（ゲーム内の代表値）。`);
    }
  }
  if (p2.workStatus === "retired" && typeof s.flags.pensionPending === "number" && age2 >= P(s, "ECON_PENSION_START_AGE")) {
    p2.monthlyPension = s.flags.pensionPending;
    delete s.flags.pensionPending;
    addLog(s, "economy", "年金の受給開始", `${age2}歳になり、年金の受給が始まった（ゲーム内の代表値）。`);
  }
  if (p2.workStatus !== "retired" && p2.retireAge !== null && age2 >= p2.retireAge) {
    retire(s, "定年退職", `${age2}歳で定年を迎え、長年勤めた職場を離れた。花束を抱えて帰る電車は、いつもより静かだった。`);
  } else if (p2.workStatus !== "retired" && p2.employment === "selfEmployed" && age2 >= 78) {
    retire(s, "引退", `${age2}歳で仕事を引退した。`);
  }
}
function retire(s, title2, text) {
  const p2 = s.patient;
  p2.workStatus = "retired";
  p2.employment = "retired";
  const employee = !p2.occupation.includes("自営") && !p2.occupation.includes("農業") && !p2.occupation.includes("店主") && !p2.occupation.includes("大工");
  const pension = employee ? P(s, "ECON_PENSION_EMPLOYEE") : P(s, "ECON_PENSION_NATIONAL");
  if (ageAt(p2.birthDay, s.day) < P(s, "ECON_PENSION_START_AGE")) {
    p2.monthlyPension = 0;
    s.flags.pensionPending = pension;
  } else p2.monthlyPension = pension;
  p2.occupation = p2.occupation.startsWith("無職") ? p2.occupation : `無職（元${p2.occupation.replace(/（.*）/, "")}）`;
  s.economy.sickLeaveStartDay = null;
  addLog(s, "work", title2, text, { important: true });
}
const STAGE_LABEL = {
  stable: "安定",
  declining: "貯蓄が減っている",
  hardship: "生活が苦しい",
  shortage: "お金が足りない",
  rebuilding: "生活を立て直し中"
};
const STAGE_RANK = { stable: 0, rebuilding: 1, declining: 2, hardship: 3, shortage: 4 };
function stageRank(st) {
  return STAGE_RANK[st];
}
function mswOf(e) {
  if (!e.msw) e.msw = { consulted: false, day: null, reviews: [], offered: [] };
  return e.msw;
}
function computeStage(e, prev, avgNet, monthlyExpense) {
  const exp = Math.max(1, monthlyExpense);
  const unpaid = e.unpaid ?? 0;
  if (e.welfare) return "rebuilding";
  if (e.savings <= 0 && (unpaid > 0 || avgNet < 0)) return "shortage";
  if (e.savings < 3 * exp && avgNet < 0) return "hardship";
  if ((prev === "shortage" || prev === "hardship" || prev === "rebuilding") && (e.savings < 6 * exp || unpaid > 0)) return "rebuilding";
  if (avgNet < 0 && e.savings < 12 * exp) return "declining";
  return "stable";
}
function dxDay(s) {
  return s.disease.known.diagnosisDay ?? null;
}
function dailyLifeLimited(s) {
  return s.patient.ecog >= 2 || s.symptoms.some((x2) => x2.grade >= 2 && x2.startDay <= s.day && (x2.endDay === null || x2.endDay > s.day));
}
function disabilityCheck(s) {
  const e = s.economy;
  if (e.disabilityPension) return e.disabilityPension.decided && e.disabilityPension.monthly === 0 ? "denied" : "already";
  const dx = dxDay(s);
  if (dx === null) return "none";
  if (ageAt(s.patient.birthDay, dx) >= 65) return e.insurance === "employee" && s.patient.workStatus !== "retired" ? "employeeOnly" : "age";
  if (s.patient.monthlyPension > 0) return "oldAge";
  if (!dailyLifeLimited(s)) return "condition";
  if (s.day - dx < 548) return "wait";
  return "eligible";
}
function aidChild(s) {
  return s.family.find((f2) => f2.alive && (f2.relation === "son" || f2.relation === "daughter") && ageAt(f2.birthDay, s.day) >= 25 && f2.closeness > 40);
}
function welfareNeed(s) {
  const e = s.economy;
  const m2 = e.lastMonth;
  const n2 = 1 + householdDependents(s, s.day).length;
  const sum = (re2) => -((m2 == null ? void 0 : m2.items.filter((i) => i.kind === "expense" && re2.test(i.label)).reduce((a, b) => a + b.amount, 0)) ?? 0);
  return minLiving(s, n2) + e.housingMonthly + sum(/^教育費/) + sum(/^医療費/);
}
function welfareEligible(s, inCrisis = false) {
  const e = s.economy;
  if (e.welfare || !e.lastMonth) return false;
  const need = welfareNeed(s);
  return e.savings < need && (e.recurringIncome ?? 0) < need * (inCrisis ? 1.1 : 1);
}
function sickPayMonthsLeft(s) {
  const p2 = s.patient;
  if (p2.workStatus !== "sickLeave" || p2.employment !== "employed" || s.economy.sickLeaveStartDay === null) return null;
  const used2 = (s.day - s.economy.sickLeaveStartDay) / 30.4;
  const left = Math.floor(P(null, "SS_SICKPAY_MAX_MONTHS") - used2);
  return left > 0 ? left : 0;
}
const yenMan = (n2) => `${Math.round(n2 / 1e4).toLocaleString("ja-JP")}万円`;
function householdDependents(s, day) {
  return s.family.filter((f2) => f2.alive && f2.livesWith && (f2.relation === "spouse" || f2.monthlyIncome === 0 || ageAt(f2.birthDay, day) < 23));
}
function standardLiving(n2) {
  return 14e4 + 55e3 * (n2 - 1);
}
function minLiving(s, n2) {
  return P(s, "ECON_MIN_LIVING_SINGLE") + P(s, "ECON_MIN_LIVING_ADD") * (n2 - 1);
}
function spousePensionStarted(s, f2, day) {
  return f2.relation === "spouse" && (f2.pension ?? 0) > 0 && ageAt(f2.birthDay, day) >= P(s, "ECON_PENSION_START_AGE");
}
const KOGAKU_TABLE = {
  // 70歳未満（ア〜オ）
  u70_a: { label: "区分ア（標準報酬月額 83万円以上）", base: 252600, threshold: 842e3, rate: 0.01, tasu: 140100 },
  u70_i: { label: "区分イ（標準報酬月額 53万〜79万円）", base: 167400, threshold: 558e3, rate: 0.01, tasu: 93e3 },
  u70_u: { label: "区分ウ（標準報酬月額 28万〜50万円）", base: 80100, threshold: 267e3, rate: 0.01, tasu: 44400 },
  u70_e: { label: "区分エ（標準報酬月額 26万円以下）", base: 57600, threshold: null, rate: 0, tasu: 44400 },
  u70_o: { label: "区分オ（住民税非課税）", base: 35400, threshold: null, rate: 0, tasu: 24600 },
  // 70歳以上
  o70_gen3: { label: "現役並み所得III", base: 252600, threshold: 842e3, rate: 0.01, tasu: 140100 },
  o70_gen2: { label: "現役並み所得II", base: 167400, threshold: 558e3, rate: 0.01, tasu: 93e3 },
  o70_gen1: { label: "現役並み所得I", base: 80100, threshold: 267e3, rate: 0.01, tasu: 44400 },
  o70_ippan: { label: "一般", base: 57600, threshold: null, rate: 0, tasu: 44400, outpatient: 18e3 },
  o70_low2: { label: "低所得II（住民税非課税）", base: 24600, threshold: null, rate: 0, tasu: null, outpatient: 8e3 },
  o70_low1: { label: "低所得I（年金収入が少ない住民税非課税世帯）", base: 15e3, threshold: null, rate: 0, tasu: null, outpatient: 8e3 }
};
const KOGAKU_INCOME_RULES = {
  /** 標準報酬月額の区切り（円） */
  monthlyA: 83e4,
  monthlyI: 53e4,
  monthlyU: 28e4,
  /** 住民税非課税とみなす年収の目安（年金のみ・単身の簡略化） */
  nonTaxableAnnual: 155e4,
  /** 低所得I とみなす年金年額の目安 */
  low1Annual: 8e5
};
function kogakuBracket(age2, monthlyWage, monthlyPension) {
  const r2 = KOGAKU_INCOME_RULES;
  const annual = (monthlyWage + monthlyPension) * 12;
  if (age2 < 70) {
    if (monthlyWage >= r2.monthlyA) return "u70_a";
    if (monthlyWage >= r2.monthlyI) return "u70_i";
    if (monthlyWage >= r2.monthlyU) return "u70_u";
    if (monthlyWage === 0 && annual <= r2.nonTaxableAnnual) return "u70_o";
    return "u70_e";
  }
  if (monthlyWage >= r2.monthlyA) return "o70_gen3";
  if (monthlyWage >= r2.monthlyI) return "o70_gen2";
  if (monthlyWage >= r2.monthlyU) return "o70_gen1";
  if (monthlyWage === 0 && annual <= r2.low1Annual) return "o70_low1";
  if (monthlyWage === 0 && annual <= r2.nonTaxableAnnual) return "o70_low2";
  return "o70_ippan";
}
function kogakuLimit(bracket, totalMedicalCost, manyTimes = false, outpatientOnly = false) {
  const row2 = KOGAKU_TABLE[bracket];
  let cap = Math.round(row2.base + (row2.threshold !== null ? Math.max(0, totalMedicalCost - row2.threshold) * row2.rate : 0));
  if (manyTimes && row2.tasu !== null) cap = Math.min(cap, row2.tasu);
  if (outpatientOnly && row2.outpatient !== void 0) cap = Math.min(cap, row2.outpatient);
  return cap;
}
const SICKPAY_RULES = {
  /** 支給対象となる就労形態（被用者保険の被保険者を想定） */
  eligibleEmployment: ["employed"],
  /** パート・アルバイトは被用者保険に加入している場合のみ対象。ゲームでは加入していないものとして扱う */
  partTimeCovered: false
};
function sickPayEligible(employment, workStatus) {
  if (workStatus !== "sickLeave") return false;
  return SICKPAY_RULES.eligibleEmployment.includes(employment) || employment === "partTime" && SICKPAY_RULES.partTimeCovered;
}
const rec = (id2, title2, sourceCandidate, note2, status2 = "unverified") => ({ id: id2, title: title2, baseYear: BASE_YEAR, source: null, sourceCandidate, status: status2, note: note2 });
const SOCIAL_SECURITY_RULES = Object.fromEntries([
  rec("SS_RULE_KOGAKU_TABLE", "高額療養費の所得区分と自己負担限度額", "厚生労働省「高額療養費制度を利用される皆さまへ」（平成30年8月診療分から）", "開発責任者の判断で見直し前の値を採用。v0.8.1 で多数回該当（過去12か月に3回以上上限に達したら4回目から）と70歳以上の外来特例（一般18,000円・住民税非課税8,000円。年間上限144,000円は未実装）を追加。外来特例は、その月に手術・入院などの一回限りの医療費がない月を「外来のみ」とみなす簡略化。世帯合算は未実装", "accepted"),
  rec("SS_RULE_KOGAKU_INCOME", "高額療養費の所得区分の判定方法", "厚生労働省・各保険者の案内", "本人の月収・年金のみで判定する簡略化（ゲーム用の簡略化として採用）", "accepted"),
  rec("SS_RULE_SICKPAY", "傷病手当金の適格条件", "全国健康保険協会（協会けんぽ）", "被用者保険の被保険者のみ。待期3日、通算1年6か月"),
  rec("SS_RULE_DISABILITY", "障害年金（障害基礎年金2級相当として簡略化）", "日本年金機構「障害年金」", "初診日が65歳未満・初診日から1年6か月経過・日常生活に制限がある状態（ゲームではPS2以上で代用）を条件とする簡略化。金額は国民年金（満額）の代表値と同額とし、障害厚生年金・子の加算・等級の審査は未実装。老齢年金が始まったら障害年金は止める（選択受給の簡略化）。傷病手当金と同時期は、傷病手当金から障害年金の額を差し引く（併給調整の簡略化）"),
  rec("SS_RULE_WELFARE", "生活保護（簡略化）", "厚生労働省「生活保護制度」", "所持金がほぼない・収入が支出に届かない場合に申請を選べる。ほかの収入（年金・手当・家族の援助）を先に使い、足りない分だけを保護費として補う（補足性）。医療費は医療扶助で自己負担なし。資産・扶養照会・地域の基準額は未実装"),
  rec("SS_RULE_SHAKYO_LOAN", "生活福祉資金貸付（社会福祉協議会）", "全国社会福祉協議会", "金額・返済額はゲーム用の仮定（ECON_LOAN_AMOUNT・ECON_LOAN_REPAY）。据置期間・利子・審査は未実装"),
  rec("SS_RULE_PENSION", "年金額の代表値", "日本年金機構「令和8年4月分からの年金額等について」", "国民年金（満額）と厚生年金の平均的な受給額を、おおよその代表値として採用（開発責任者の判断）", "accepted")
].map((r2) => [r2.id, r2]));
function copayRate(s, age2) {
  if (age2 >= 75) return P(s, "SS_COPAY_75");
  if (age2 >= 70) return P(s, "SS_COPAY_70_74");
  return P(s, "SS_COPAY_UNDER70");
}
function kogakuCap(s, age2, totalMedicalCost, mi2, outpatientOnly = false) {
  const p2 = s.patient;
  const wage = p2.workStatus === "working" || p2.workStatus === "shortHours" || p2.workStatus === "sickLeave" ? p2.monthlySalary : 0;
  const bracket = kogakuBracket(age2, wage, p2.monthlyPension);
  s.economy.kogakuBracket = KOGAKU_TABLE[bracket].label;
  const hits = mi2 === void 0 ? 0 : (s.economy.kogakuHits ?? []).filter((m2) => m2 >= mi2 - 12 && m2 < mi2).length;
  return kogakuLimit(bracket, totalMedicalCost, hits >= 3, outpatientOnly && age2 >= 70);
}
function medicalCostForMonth(s, mi2) {
  const start = firstDayOfMonthIndex(mi2);
  const end = firstDayOfMonthIndex(mi2 + 1) - 1;
  let raw = 0;
  const labels = [];
  for (const t2 of s.treatment.history) {
    const tEnd = t2.endDay ?? t2.plannedEndDay ?? Number.MAX_SAFE_INTEGER;
    if (t2.startDay <= end && tEnd >= start && t2.monthlyCost > 0) {
      raw += t2.monthlyCost;
      labels.push(t2.name);
    }
  }
  if (s.treatment.adtActive) {
    raw += P(s, "COST_ADT_MONTH");
    labels.push("ADT");
  }
  if (s.disease.known.diagnosed) raw += P(s, "COST_FOLLOWUP_MONTH");
  if (s.flags.bma && s.disease.known.status !== "bsc") {
    raw += P(s, "COST_BMA_MONTH");
    labels.push("骨修飾薬");
  }
  if (s.flags.palliativeCare || s.phase === "terminal") {
    raw += P(s, "COST_PALLIATIVE_MONTH");
    labels.push("緩和ケア");
  }
  for (const o of s.oneOffCosts) {
    if (o.monthIndex === mi2 && o.medical) {
      raw += o.amount;
      labels.push(o.label);
    }
  }
  return { raw, labels };
}
function recurringNetAt(s, day) {
  const p2 = s.patient;
  const wageNet = P(s, "ECON_WAGE_NET_RATE");
  const penNet = P(s, "ECON_PENSION_NET_RATE");
  let x2 = 0;
  if (p2.workStatus === "working") x2 += p2.monthlySalary * wageNet;
  else if (p2.workStatus === "shortHours") x2 += p2.monthlySalary * 0.7 * wageNet;
  else if (p2.workStatus === "sickLeave" && sickPayEligible(p2.employment, p2.workStatus)) x2 += p2.monthlySalary * P(s, "SS_SICKPAY_RATE");
  else if (p2.workStatus === "retired") x2 += p2.monthlyPension * penNet;
  for (const f2 of s.family) {
    if (f2.relation !== "spouse" || !f2.alive || !f2.livesWith) continue;
    x2 += f2.monthlyIncome * wageNet + (spousePensionStarted(s, f2, day) ? f2.pension * penNet : 0);
  }
  return x2;
}
function initLivingLevel(s, day) {
  const e = s.economy;
  const n2 = 1 + householdDependents(s, day).length;
  const retiree = s.patient.workStatus === "retired" || s.patient.workStatus === "notWorking";
  const students = s.family.filter((f2) => f2.alive && (f2.relation === "son" || f2.relation === "daughter") && ageAt(f2.birthDay, day) < 22 && ageAt(f2.birthDay, day) >= 6).length;
  const available = recurringNetAt(s, day) - e.housingMonthly - students * 4e4 + (retiree ? e.savings / P(s, "ECON_RETIREE_DRAWDOWN_MONTHS") : 0);
  const std = standardLiving(n2);
  const floor = minLiving(s, n2);
  const spare = available - floor;
  if (spare < e.hobbyMonthly) e.hobbyMonthly = Math.max(0, Math.floor(spare / 1e4) * 1e4);
  e.livingLevel = Math.round(Math.min(1, Math.max(floor / std, (available - e.hobbyMonthly) / std)) * 1e3) / 1e3;
}
function processMonth(s, mi2) {
  const mid = firstDayOfMonthIndex(mi2) + 14;
  const age2 = ageAt(s.patient.birthDay, mid);
  const p2 = s.patient;
  const e = s.economy;
  const items = [];
  const inc = (label, amount) => amount > 0 && items.push({ label, amount: Math.round(amount), kind: "income" });
  const exp = (label, amount) => amount > 0 && items.push({ label, amount: -Math.round(amount), kind: "expense" });
  const supports = /* @__PURE__ */ new Set();
  const wageNet = P(s, "ECON_WAGE_NET_RATE");
  const penNet = P(s, "ECON_PENSION_NET_RATE");
  const dp = e.disabilityPension;
  if (dp && !dp.decided && mi2 >= dp.startMonth) {
    dp.decided = true;
    if (dailyLifeLimited(s)) {
      dp.grade = p2.ecog >= 3 ? 1 : 2;
      dp.monthly = Math.round(P(s, "ECON_DISABILITY_BASIC_2") * (dp.grade === 1 ? 1.25 : 1));
      addLog(s, "economy", "障害年金の決定", `障害年金（障害基礎年金${dp.grade}級相当）の支給が決まった。
※認定は書類審査で決まります。ゲームでは、決定の時点でも日常生活の制限が続いていれば支給とする簡略化です。障害厚生年金・子の加算は計算していません。`);
    } else {
      dp.monthly = 0;
      addLog(s, "economy", "障害年金の結果", "障害年金は「不支給」という通知が届いた。今の体の状態では、等級に当たらないと判断されたらしい。\n※ゲームでは、決定の時点で日常生活の制限が続いていない場合を不支給とする簡略化です。");
    }
  }
  const dis = dp && dp.decided && dp.monthly > 0 && !(p2.workStatus === "retired" && p2.monthlyPension > 0) ? dp.monthly : 0;
  let sickPayEnded = false;
  switch (p2.workStatus) {
    case "working":
      inc("給与（手取り）", p2.monthlySalary * wageNet);
      break;
    case "shortHours":
      inc("給与（時短勤務・手取り）", p2.monthlySalary * 0.7 * wageNet);
      break;
    case "sickLeave": {
      const since = e.sickLeaveStartDay ?? mid;
      const monthsOn = (mid - since) / 30.4;
      const max = P(s, "SS_SICKPAY_MAX_MONTHS");
      if (sickPayEligible(p2.employment, p2.workStatus)) {
        if (monthsOn < max) {
          const pay = Math.max(0, p2.monthlySalary * P(s, "SS_SICKPAY_RATE") - dis);
          if (pay > 0) {
            inc(dis > 0 ? "傷病手当金（障害年金との差額）" : "傷病手当金", pay);
            supports.add("傷病手当金");
          }
        } else if (monthsOn - 1 < max) sickPayEnded = true;
      }
      break;
    }
    case "retired":
      inc("年金（手取り）", p2.monthlyPension * penNet);
      break;
  }
  if (dis > 0) {
    inc("障害年金", dis * penNet);
    supports.add("障害年金");
  }
  for (const f2 of s.family) {
    if (!f2.alive || !f2.livesWith) continue;
    if (f2.relation === "spouse") {
      if (f2.monthlyIncome > 0) inc("配偶者の給与（手取り）", f2.monthlyIncome * wageNet);
      if (spousePensionStarted(s, f2, mid)) inc("配偶者の年金（手取り）", f2.pension * penNet);
    }
  }
  if (e.familyAid) {
    const giver = s.family.find((f2) => f2.name === e.familyAid.from);
    if (giver && !giver.alive) e.familyAid = null;
    else {
      inc(`${e.familyAid.from}からの援助`, e.familyAid.monthly);
      supports.add("家族からの援助");
    }
  }
  const recurringIncome = items.reduce((a, b) => a + b.amount, 0);
  const n2 = 1 + householdDependents(s, mid).length;
  if (e.livingLevel === void 0) initLivingLevel(s, mid);
  const floor = minLiving(s, n2);
  const living = e.welfare ? floor : Math.max(floor, standardLiving(n2) * (e.livingLevel ?? 1) * (e.livingFactor ?? 1) - (e.carSold ? P(s, "ECON_CAR_MONTHLY") : 0));
  exp(e.welfare ? "生活費（生活保護の基準で）" : e.livingFactor && e.livingFactor < 1 ? "生活費（見直し後）" : "生活費（食費・光熱費・通信費など）", living);
  exp(e.housing === "own" ? "住居費（固定資産税・修繕）" : e.housing === "loan" ? "住宅ローン" : "家賃", e.housingMonthly);
  const students = s.family.filter((f2) => f2.alive && (f2.relation === "son" || f2.relation === "daughter") && ageAt(f2.birthDay, mid) < 22 && ageAt(f2.birthDay, mid) >= 6);
  exp("教育費", students.length * 4e4);
  const heavySymptoms2 = s.symptoms.some((x2) => x2.grade >= 2 && x2.startDay <= mid && (x2.endDay === null || x2.endDay > mid));
  exp("趣味・交際費", s.phase === "terminal" || e.welfare ? 0 : heavySymptoms2 ? e.hobbyMonthly * 0.5 : e.hobbyMonthly);
  const med = medicalCostForMonth(s, mi2);
  if (med.raw > 0) {
    if (e.welfare) {
      supports.add("医療扶助（生活保護）");
    } else {
      const copay = med.raw * copayRate(s, age2);
      const outpatientOnly = !s.oneOffCosts.some((o) => o.monthIndex === mi2 && o.medical);
      const cap = kogakuCap(s, age2, med.raw, mi2, outpatientOnly);
      const paid = Math.min(copay, cap);
      exp(copay > cap ? "医療費（高額療養費の上限まで）" : "医療費（自己負担）", paid);
      if (copay > cap) {
        (e.kogakuHits ?? (e.kogakuHits = [])).push(mi2);
        if (e.kogakuHits.length > 24) e.kogakuHits.shift();
        supports.add("高額療養費制度");
        if (!s.flags.kogakuInformed) {
          s.flags.kogakuInformed = true;
          s.queue.push("econ_kogaku");
        }
      }
    }
  }
  if ((e.loan ?? 0) > 0 && !e.welfare) {
    const pay = Math.min(e.loan, e.loanMonthly ?? P(s, "ECON_LOAN_REPAY"));
    exp(`借入の返済（${e.loanFrom ?? "借入"}）`, pay);
    e.loan = e.loan - pay;
  }
  for (const o of s.oneOffCosts) {
    if (o.monthIndex !== mi2 || o.medical) continue;
    if (o.amount < 0) inc(o.label, -o.amount);
    else exp(o.label, o.amount);
  }
  if (e.welfare) {
    const before = items.reduce((a, b) => a + b.amount, 0);
    if (before < 0) {
      inc("生活保護費（不足分）", -before);
      e.welfare.zeroMonths = 0;
    } else e.welfare.zeroMonths += 1;
    supports.add("生活保護");
  }
  const startSavings = e.savings;
  let net = items.reduce((a, b) => a + b.amount, 0);
  const ledger = { monthIndex: mi2, startSavings, endSavings: 0, items };
  let unpaid = e.unpaid ?? 0;
  let cutThisMonth = false;
  if (net >= 0) {
    const pay = Math.round(Math.min(unpaid, net));
    unpaid -= pay;
    if (pay > 0) ledger.unpaidPaid = pay;
    e.savings = startSavings + net - pay;
  } else if (startSavings + net >= 0) {
    e.savings = startSavings + net;
  } else {
    let shortfall = -(startSavings + net);
    const cap = P(s, "ECON_UNPAID_CAP_MONTHS") * floor;
    const add = Math.round(Math.max(0, Math.min(shortfall, cap - unpaid)));
    unpaid += add;
    shortfall -= add;
    if (shortfall > 0) {
      let cut = 0;
      for (const label of ["趣味・交際費", "生活費"]) {
        const it = items.find((x2) => x2.label.startsWith(label));
        if (!it || shortfall <= 0) continue;
        const room = label === "生活費" ? -it.amount - floor : -it.amount;
        const c = Math.round(Math.max(0, Math.min(room, shortfall)));
        if (c > 0) {
          it.amount += c;
          cut += c;
          shortfall -= c;
        }
      }
      if (cut > 0) {
        ledger.cut = cut;
        cutThisMonth = true;
      }
    }
    const over = Math.round(Math.max(0, shortfall));
    unpaid += over;
    if (over > 0) {
      ledger.overFloor = over;
      cutThisMonth = true;
    }
    if (unpaid >= (P(s, "ECON_UNPAID_CAP_MONTHS") + P(s, "ECON_ARREARS_CRISIS_MONTHS")) * floor) s.queue.push("econ_crisis");
    ledger.unpaidAdded = add + over;
    if (!ledger.unpaidAdded) delete ledger.unpaidAdded;
    net = items.reduce((a, b) => a + b.amount, 0);
    e.savings = 0;
  }
  e.unpaid = Math.round(unpaid);
  ledger.endSavings = e.savings;
  if (e.unpaid > 0) ledger.unpaidEnd = e.unpaid;
  e.ledger.push(ledger);
  if (e.ledger.length > 600) e.ledger.shift();
  e.lastMonth = ledger;
  e.supportsNow = [...supports];
  if (cutThisMonth) {
    e.cutMonths = (e.cutMonths ?? 0) + 1;
    if (e.cutMonths === 1 && !s.flags.econCutback) {
      s.flags.econCutback = true;
      s.queue.push("econ_cutback");
    }
    if (e.cutMonths === 6 && !s.flags.econProlonged) {
      s.flags.econProlonged = true;
      const m2 = mswOf(e);
      if (!s.flags.welfareReoffered) {
        s.flags.welfareReoffered = true;
        m2.offered = m2.offered.filter((x2) => x2 !== "welfare");
      }
      s.flags.econMswReason = "prolonged";
      s.queue.push(m2.consulted ? "econ_msw_review" : "econ_msw");
    } else if (e.cutMonths > 6 && (e.cutMonths - 6) % 12 === 0 && welfareEligible(s)) {
      const m2 = mswOf(e);
      m2.offered = m2.offered.filter((x2) => x2 !== "welfare");
      s.queue.push("econ_welfare_apply");
    }
  } else e.cutMonths = 0;
  if (e.welfare && e.welfare.zeroMonths >= 6) {
    e.welfare = null;
    const m2 = mswOf(e);
    if (!s.flags.welfareEndedOnce) {
      s.flags.welfareEndedOnce = true;
      m2.offered = m2.offered.filter((x2) => x2 !== "welfare");
    }
    if (m2.consulted) {
      s.flags.econMswReason = "welfare_end";
      s.queue.push("econ_msw_review");
    }
    addLog(s, "economy", "生活保護の終了", "収入で暮らせる月が続き、生活保護は終わりになった。ケースワーカーに「よく頑張りましたね」と言われた。");
  }
  updateStage(s, sickPayEnded, recurringIncome);
  return ledger;
}
function updateStage(s, sickPayEnded, recurring) {
  const e = s.economy;
  const recent = e.ledger.slice(-3);
  const avgNet = recent.reduce((a, m22) => a + m22.items.reduce((x2, i) => x2 + i.amount, 0), 0) / Math.max(1, recent.length);
  const m2 = e.lastMonth;
  const expense = -m2.items.filter((i) => i.kind === "expense").reduce((a, b) => a + b.amount, 0);
  const prev = e.stage ?? "stable";
  const next = computeStage(e, prev, avgNet, expense);
  e.stage = next;
  const seen = e.stageSeen ?? (e.stageSeen = ["stable"]);
  if (next !== prev && !seen.includes(next)) {
    seen.push(next);
    const ev = { declining: "econ_declining", hardship: "econ_hardship", shortage: "econ_shortage", rebuilding: "econ_rebuild" };
    if (ev[next] && (next === "rebuilding" || stageRank(next) > stageRank(prev))) s.queue.push(ev[next]);
    if (next === "hardship" || next === "shortage") {
      scheduleStory(s, "econ_spouse_work", 30);
      scheduleStory(s, "econ_car", 75);
      scheduleStory(s, "econ_move", 150);
    }
  }
  const before = e.recurringIncome;
  e.recurringIncome = recurring;
  if (sickPayEnded && !s.flags.econSickPayEnd) {
    s.flags.econSickPayEnd = true;
    s.queue.push("econ_sickpay_end");
    return;
  }
  const msw = mswOf(e);
  if (msw.consulted && before !== void 0 && before > 0 && recurring < before * 0.7) {
    s.flags.econMswReason = "income";
    s.queue.push("econ_msw_review");
  }
  if (msw.consulted && msw.disabilityWatch && !msw.offered.includes("disability") && disabilityCheck(s) === "eligible") {
    s.queue.push("econ_disability_apply");
  }
}
function processEconomy(s, targetDay) {
  const until = monthIndex(targetDay) - 1;
  if (s.economy.lastProcessedMonth === 0) s.economy.lastProcessedMonth = monthIndex(s.startDay) - 1;
  if (s.economy.livingLevel === void 0) initLivingLevel(s, s.day);
  while (s.economy.lastProcessedMonth < until) {
    s.economy.lastProcessedMonth += 1;
    processMonth(s, s.economy.lastProcessedMonth);
  }
}
function monthlyEstimate(s) {
  const m2 = s.economy.lastMonth;
  if (!m2) return { income: 0, expense: 0 };
  return {
    income: m2.items.filter((i) => i.kind === "income").reduce((a, b) => a + b.amount, 0),
    expense: -m2.items.filter((i) => i.kind === "expense").reduce((a, b) => a + b.amount, 0)
  };
}
const AE$1 = {
  rp_incont: {
    id: "rp_incont",
    dataId: "AE_RP_INCONT",
    name: "尿失禁",
    lifeText: "咳やくしゃみのたびに尿が漏れる。長時間の電車移動が不安になった。",
    grade: [1, 2],
    onsetDays: [10, 15],
    durationDays: [60, 300],
    chronicDataId: "AE_RP_INCONT_CHRONIC",
    eventId: "ae_incontinence"
  },
  rp_ed: {
    id: "rp_ed",
    dataId: "AE_RP_ED",
    name: "勃起障害",
    lifeText: "手術のあと、性機能が戻らない。誰にも言えずにいる。",
    grade: [1, 2],
    onsetDays: [10, 15],
    durationDays: null,
    eventId: "ae_sexual"
  },
  rt_freq: {
    id: "rt_freq",
    dataId: "AE_RT_FREQ",
    name: "頻尿・排尿時の痛み",
    lifeText: "夜中に何度もトイレに起きる。照射に通う電車の中でもトイレの場所が気になる。",
    grade: [1, 2],
    onsetDays: [10, 20],
    durationDays: [30, 90]
  },
  rt_rectal: {
    id: "rt_rectal",
    dataId: "AE_RT_RECTAL_LATE",
    name: "血便（放射線性直腸炎）",
    lifeText: "便に血が混じっていて驚いた。照射から時間が経っているのに、なぜだろう。",
    grade: [1, 2],
    onsetDays: [300, 900],
    durationDays: [60, 240],
    eventId: "ae_rectal"
  },
  rt_cystitis: {
    id: "rt_cystitis",
    dataId: "AE_RT_CYSTITIS_LATE",
    name: "血尿（放射線性膀胱炎）",
    lifeText: "トイレで、尿が赤く染まっているのに気づいた。照射が終わって何年もたつのに。",
    grade: [1, 2],
    onsetDays: [365, 2200],
    durationDays: [30, 240],
    eventId: "ae_hematuria"
  },
  rt_ed: {
    id: "rt_ed",
    dataId: "AE_RT_ED",
    name: "勃起機能の低下",
    lifeText: "少しずつ性機能が落ちてきた。年齢のせいなのか、治療のせいなのか分からない。",
    grade: [1, 1],
    onsetDays: [180, 500],
    durationDays: null,
    eventId: "ae_sexual"
  },
  adt_hotflash: {
    id: "adt_hotflash",
    dataId: "AE_ADT_HOTFLASH",
    name: "ホットフラッシュ",
    lifeText: "急に顔がほてって汗が噴き出す。夜中に何度も目が覚める。",
    grade: [1, 2],
    onsetDays: [20, 60],
    durationDays: null,
    eventId: "ae_hotflash"
  },
  adt_libido: {
    id: "adt_libido",
    dataId: "AE_ADT_LIBIDO",
    name: "性欲低下",
    lifeText: "性への関心が薄れた。自分が自分でなくなっていくようで、言葉にしにくい。",
    grade: [1, 1],
    onsetDays: [30, 90],
    durationDays: null,
    eventId: "ae_sexual"
  },
  adt_fatigue: {
    id: "adt_fatigue",
    dataId: "AE_ADT_FATIGUE",
    name: "倦怠感",
    lifeText: "昼過ぎになると体が重い。以前ほど長く起きていられない。",
    grade: [1, 2],
    onsetDays: [30, 120],
    durationDays: null,
    eventId: "ae_fatigue"
  },
  adt_muscle: {
    id: "adt_muscle",
    dataId: "AE_ADT_MUSCLE",
    name: "筋力低下",
    lifeText: "階段で息が切れる。腕や脚が細くなった気がする。",
    grade: [1, 2],
    onsetDays: [120, 360],
    durationDays: null,
    eventId: "ae_muscle"
  },
  adt_bone: {
    id: "adt_bone",
    dataId: "AE_ADT_BONE",
    name: "骨粗しょう症",
    lifeText: "骨密度が下がっていると言われた。転ばないよう気をつけて歩くようになった。",
    grade: [1, 2],
    onsetDays: [365, 900],
    durationDays: null
  },
  adt_gyneco: {
    id: "adt_gyneco",
    dataId: "AE_ADT_GYNECO",
    name: "女性化乳房",
    lifeText: "胸が張って痛む。温泉に行くのをためらうようになった。",
    grade: [1, 1],
    onsetDays: [90, 240],
    durationDays: null
  },
  arpi_fatigue: {
    id: "arpi_fatigue",
    dataId: "AE_ARPI_FATIGUE",
    name: "倦怠感",
    lifeText: "新しい飲み薬を始めてから、だるさが増した気がする。",
    grade: [1, 2],
    onsetDays: [14, 60],
    durationDays: null,
    eventId: "ae_fatigue"
  },
  arpi_fall: {
    id: "arpi_fall",
    dataId: "AE_ARPI_FALL",
    name: "ふらつき・転倒",
    lifeText: "玄関の段差でつまずいた。足元が少しおぼつかない。",
    grade: [1, 2],
    onsetDays: [60, 300],
    durationDays: [30, 120]
  },
  doc_fatigue: {
    id: "doc_fatigue",
    dataId: "AE_DOC_FATIGUE",
    name: "強い倦怠感",
    lifeText: "点滴のあと数日は、布団から出るのもつらい。",
    grade: [1, 3],
    onsetDays: [3, 10],
    durationDays: null,
    eventId: "ae_fatigue"
  },
  doc_neuro: {
    id: "doc_neuro",
    dataId: "AE_DOC_NEURO",
    name: "手足のしびれ",
    lifeText: "ボタンが留めにくい。指先がじんじんする。",
    grade: [1, 2],
    onsetDays: [60, 120],
    durationDays: [120, 400],
    eventId: "ae_neuropathy"
  },
  doc_fn: {
    id: "doc_fn",
    dataId: "AE_DOC_FN",
    name: "発熱（白血球減少時）",
    lifeText: "抗がん剤のあと、夜に寒気と高い熱が出た。",
    grade: [3, 3],
    onsetDays: [7, 14],
    durationDays: [5, 10],
    eventId: "ae_fever"
  },
  doc_alopecia: {
    id: "doc_alopecia",
    dataId: "AE_DOC_ALOPECIA",
    name: "脱毛",
    lifeText: "枕に髪の毛がたくさん落ちていた。帽子を買いに行った。",
    grade: [1, 2],
    onsetDays: [14, 30],
    durationDays: [150, 240]
  },
  doc_nail: {
    id: "doc_nail",
    dataId: "AE_DOC_NAIL",
    name: "爪や味覚の変化",
    lifeText: "好きだったお茶の味が変わってしまった。",
    grade: [1, 1],
    onsetDays: [30, 90],
    durationDays: [90, 200]
  },
  caba_neutro: {
    id: "caba_neutro",
    dataId: "AE_CABA_NEUTRO",
    name: "白血球減少・感染",
    lifeText: "人混みを避けるように言われ、孫の運動会を見に行けなかった。",
    grade: [2, 3],
    onsetDays: [7, 14],
    durationDays: [10, 30],
    eventId: "ae_fever"
  },
  caba_diarrhea: {
    id: "caba_diarrhea",
    dataId: "AE_CABA_DIARRHEA",
    name: "下痢",
    lifeText: "お腹がゆるく、外出前は何度もトイレに行く。",
    grade: [1, 2],
    onsetDays: [3, 10],
    durationDays: [14, 60]
  },
  bma_onj: {
    id: "bma_onj",
    dataId: "AE_BMA_ONJ",
    name: "顎の骨の痛み（顎骨壊死）",
    lifeText: "歯ぐきが腫れて、あごの骨が見えていると歯科医に言われた。食べるときに痛む。",
    grade: [2, 3],
    onsetDays: [180, 720],
    durationDays: null
  },
  dmab_hypoca: {
    id: "dmab_hypoca",
    dataId: "AE_DMAB_HYPOCA",
    name: "低カルシウム血症",
    lifeText: "手足がしびれ、口のまわりがぴりぴりする。採血でカルシウムが低いと言われた。",
    grade: [1, 3],
    onsetDays: [14, 90],
    durationDays: [14, 60]
  },
  ici_irae: {
    id: "ici_irae",
    dataId: "AE_ICI_IRAE",
    name: "免疫の副作用",
    lifeText: "だるさが抜けず、採血で甲状腺の値が変わっていると言われた。薬を足して様子を見ることになった。",
    grade: [1, 3],
    onsetDays: [30, 150],
    durationDays: null,
    eventId: "ae_fatigue"
  },
  parp_anemia: {
    id: "parp_anemia",
    dataId: "AE_PARP_ANEMIA",
    name: "貧血",
    lifeText: "少し歩くと息が上がる。顔色が悪いと家族に言われた。",
    grade: [1, 3],
    onsetDays: [30, 120],
    durationDays: null,
    eventId: "ae_fatigue"
  },
  parp_nausea: {
    id: "parp_nausea",
    dataId: "AE_PARP_NAUSEA",
    name: "吐き気・食欲低下",
    lifeText: "食事の匂いで気分が悪くなる。好物も喉を通らない。",
    grade: [1, 2],
    onsetDays: [7, 30],
    durationDays: [30, 120]
  },
  ra_marrow: {
    id: "ra_marrow",
    dataId: "AE_RA_MARROW",
    name: "血球の減少",
    lifeText: "血液検査の数値が下がっていて、次の注射が延期になった。",
    grade: [1, 3],
    onsetDays: [30, 90],
    durationDays: [30, 90]
  }
};
const START_TEXT = {
  rp: "手術の日。麻酔から覚めると、家族の顔が見えた。お腹に小さな傷がいくつか残った。尿道カテーテルが抜けるまで数日かかった。",
  rt_hypo: "放射線治療が始まった。毎朝決まった時間に病院へ行き、寝台の上で数分じっとしているだけ。痛みはない。膀胱に尿をためておくのが意外と難しい。",
  rt_hypo_sadt: "ホルモン療法の注射を受けてから、放射線治療が始まった。毎朝決まった時間に病院へ通う日々。",
  rt_sbrt: "高精度の放射線治療が始まった。照射は5回だけ。あっけないほど静かな時間だった。",
  rt_ladt: "ホルモン療法の注射を受けてから、放射線治療が始まった。長い付き合いになる注射だと説明された。",
  salvage_rt: "救済照射が始まった。また毎朝病院へ通う日々。待合室には見覚えのある顔もあった。"
};
function endCurrentTreatment(s, reason) {
  const cur = s.treatment.current;
  if (!cur) return;
  const rec2 = s.treatment.history.find((h) => h.startDay === cur.startDay && h.id === cur.id);
  if (rec2) {
    rec2.endDay = s.day;
    rec2.endReason = reason;
  }
  s.treatment.current = null;
}
function beginTreatment(s, t2) {
  endCurrentTreatment(s, "治療変更");
  const cur = { ...t2, startDay: s.day };
  s.treatment.current = cur;
  s.treatment.history.push({ ...cur, endDay: null, endReason: null });
  addLog(s, "treatmentStart", `治療開始：${cur.name}`, START_TEXT[cur.id] ?? `${cur.name}（${cur.detail}）を始めた。`, { important: true, topics: [`tx_${cur.id}`] });
  return cur;
}
function startAdt(s) {
  if (!s.treatment.adtActive) {
    s.treatment.adtActive = true;
    s.treatment.adtStartDay = s.day;
  }
}
function stopAdt(s) {
  s.treatment.adtActive = false;
}
function bookOneOff(s, amount, label, medical) {
  s.oneOffCosts.push({ monthIndex: monthIndex(s.day), amount, label, medical });
}
function rollAdverseEvents(s, ids, r2, source2, courseEndDay) {
  for (const id2 of ids) {
    const def = AE$1[id2];
    if (!def) continue;
    if (s.symptoms.some((x2) => x2.id === id2 && (x2.endDay === null || x2.endDay > s.day))) continue;
    if (!r2.chance(P(s, def.dataId))) continue;
    const start = s.day + r2.int(def.onsetDays[0], def.onsetDays[1]);
    let end = null;
    let chronic = false;
    if (def.durationDays) {
      if (def.chronicDataId && r2.chance(P(s, def.chronicDataId) / P(s, def.dataId))) {
        chronic = true;
      } else {
        end = start + r2.int(def.durationDays[0], def.durationDays[1]);
      }
    } else {
      end = courseEndDay !== null && !["rp_ed", "rt_ed", "adt_bone"].includes(id2) ? courseEndDay + r2.int(30, 120) : null;
      chronic = end === null;
    }
    const sym = {
      id: id2,
      name: def.name,
      lifeText: def.lifeText,
      grade: r2.int(def.grade[0], def.grade[1]),
      source: source2,
      startDay: start,
      endDay: end,
      chronic
    };
    s.symptoms.push(sym);
  }
}
function resolveOngoingSymptoms(s, sourcePrefix, r2) {
  for (const sym of s.symptoms) {
    if (sym.endDay === null && sym.source.startsWith(sourcePrefix) && !["rp_ed", "rt_ed", "adt_bone"].includes(sym.id)) {
      sym.endDay = Math.max(s.day, sym.startDay) + r2.int(60, 180);
      sym.chronic = false;
    }
  }
}
function addDiseaseSymptom(s, id2, name, lifeText, grade) {
  if (s.symptoms.some((x2) => x2.id === id2)) return;
  s.symptoms.push({ id: id2, name, lifeText, grade, source: "病状", startDay: s.day, endDay: null, chronic: true });
  addLog(s, "symptom", name, lifeText);
}
const NO_CHANGE = 1e9;
function psaAt(h, day) {
  const { refDay, refValue, dtDays, floor } = h.psa;
  const v2 = refValue * Math.pow(2, (day - refDay) / dtDays);
  return Math.min(5e3, Math.max(floor, v2));
}
function setPsa(h, day, value, dtDays, floor) {
  h.psa = { refDay: day, refValue: value, dtDays, floor };
}
function formatPsa(v2) {
  if (v2 < 0.01) return "0.01未満";
  if (v2 < 1) return v2.toFixed(2);
  if (v2 < 100) return v2.toFixed(1);
  return Math.round(v2).toString();
}
const T_ORDER = ["T1c", "T2a", "T2b", "T2c", "T3a", "T3b", "T4"];
const tIndex = (t2) => T_ORDER.indexOf(t2);
function gradeGroupFromGleason(primary, secondary) {
  const sum = primary + secondary;
  if (sum <= 6) return 1;
  if (sum === 7) return primary === 3 ? 2 : 3;
  if (sum === 8) return 4;
  return 5;
}
const GLEASON_PATTERNS = {
  1: [[3, 3]],
  2: [[3, 4]],
  3: [[4, 3]],
  4: [[4, 4], [3, 5], [5, 3]],
  5: [[4, 5], [5, 4], [5, 5]]
};
function formatGleason(p2) {
  return `${p2[0]}+${p2[1]}=${p2[0] + p2[1]}`;
}
function riskApplicable(cN, cM) {
  return cN === "N0" && cM === "M0";
}
function riskGroup(gg2, psa, cT) {
  const t2 = cT;
  if (t2 === "T3b" || t2 === "T4" || gg2 >= 4 && (t2 === "T3a" || psa > 40)) return "veryHigh";
  if (t2 === "T3a" || gg2 >= 4 || psa > 20) return "high";
  if (gg2 >= 2 || psa >= 10 || t2 === "T2b" || t2 === "T2c") return "intermediate";
  return "low";
}
const RISK_LABEL = {
  low: "低リスク",
  intermediate: "中間リスク",
  high: "高リスク",
  veryHigh: "超高リスク"
};
function intermediateSubgroup(gg2, psa, cT, positiveCoreFraction) {
  const irf = (cT === "T2b" || cT === "T2c" ? 1 : 0) + (gg2 === 2 || gg2 === 3 ? 1 : 0) + (psa >= 10 && psa <= 20 ? 1 : 0);
  if (irf >= 2 || gg2 === 3 || positiveCoreFraction !== null && positiveCoreFraction >= 0.5) return "unfavorable";
  return "favorable";
}
function riskLabel(risk, sub) {
  if (!risk) return "";
  if (risk === "intermediate" && sub) return sub === "favorable" ? "中間リスク（予後良好群）" : "中間リスク（予後不良群）";
  return RISK_LABEL[risk];
}
function stageLabel(cT, cN, cM) {
  if (cM === "M1") return "ステージIV（遠隔転移あり）";
  if (cN === "N1") return "ステージIV（リンパ節転移あり）";
  if (tIndex(cT) >= tIndex("T3a")) return "ステージIII（局所進行）";
  return "ステージI〜II（限局性）";
}
function mSubcategory(m2) {
  if (m2.visceral > 0) return "M1c";
  if (m2.boneLesions > 0) return "M1b";
  if (m2.distantNodes) return "M1a";
  return "M0";
}
function chaartedVolume(m2) {
  return m2.visceral > 0 || m2.boneLesions >= 4 && m2.boneBeyondAxial ? "high" : "low";
}
function latitudeRisk(m2) {
  const n2 = (m2.gleasonSum >= 8 ? 1 : 0) + (m2.boneLesions >= 3 ? 1 : 0) + (m2.visceral > 0 ? 1 : 0);
  return n2 >= 2 ? "high" : "low";
}
const CASTRATE_TESTOSTERONE_NG_DL = 50;
function isCastrateLevel(t2) {
  return t2 < CASTRATE_TESTOSTERONE_NG_DL;
}
function meetsCrpc(input) {
  if (!input.castrate) return false;
  if (input.radiographicProgression) return true;
  const xs = input.psaSeries;
  if (xs.length < 3) return false;
  const nadir = Math.min(...xs.slice(0, -2));
  const [a, b] = xs.slice(-2);
  return a > nadir && b > a && b > 2;
}
const CATEGORY_LABEL = {
  undiagnosed: "未診断",
  localized: "限局性",
  locallyAdvanced: "局所進行",
  regionalNode: "所属リンパ節転移",
  noEvidence: "病変なし（根治治療後）",
  biochemicalRecurrence: "生化学的再発",
  nmHSPC: "非転移性・ホルモン感受性（治療中）",
  mHSPC: "転移性ホルモン感受性（mHSPC）",
  nmCRPC: "非転移性去勢抵抗性（nmCRPC）",
  mCRPC: "転移性去勢抵抗性（mCRPC）"
};
function classifyCategory(x2) {
  if (!x2.diagnosed) return "undiagnosed";
  if (x2.castrationResistant) return x2.metastatic ? "mCRPC" : "nmCRPC";
  if (x2.metastatic) return "mHSPC";
  if (x2.localTherapyDone) {
    if (x2.psaRecurrence) return x2.onOrAfterAdt ? "nmHSPC" : "biochemicalRecurrence";
    return "noEvidence";
  }
  if (x2.onOrAfterAdt) return "nmHSPC";
  if (x2.regionalNodes) return "regionalNode";
  if (x2.t && tIndex(x2.t) >= tIndex("T3a")) return "locallyAdvanced";
  return "localized";
}
const MET_LABEL = { bone: "骨", node: "遠隔リンパ節", visceral: "内臓（肺・肝など）" };
function sampleLineResponse(s, rng, setting) {
  const pre = setting === "mhspc" ? "RESP_MHSPC" : "RESP_MCRPC";
  const u2 = rng.next();
  const deep = P(s, `${pre}_DEEP_P`);
  const none = P(s, `${pre}_NONE_P`);
  const psa = u2 < deep ? "deep" : u2 < deep + none ? "none" : "partial";
  const factor = P(s, `${pre}_FACTOR_${psa.toUpperCase()}`);
  s.disease.hidden.lineResponse = { setting, psa };
  return { psa, factor };
}
function nadirFor(rng, psa, current, setting) {
  if (setting === "mhspc") {
    if (psa === "deep") return 0.02 + rng.next() * 0.15;
    if (psa === "partial") return Math.min(current * 0.8, 0.3 + rng.next() * 2);
    return current * 0.8;
  }
  if (psa === "deep") return Math.max(0.1, current * (0.1 + rng.next() * 0.3));
  if (psa === "partial") return Math.max(0.2, current * (0.5 + rng.next() * 0.3));
  return current * 0.95;
}
function sampleProgressionType(s, rng) {
  const u2 = rng.next();
  const a = P(s, "PROG_PSA_FIRST_P");
  const b = P(s, "PROG_RADIO_ONLY_P");
  return u2 < a ? "psaFirst" : u2 < a + b ? "radiographic" : "clinical";
}
function psaLeadDays(s, rng) {
  return Math.round(P(s, "PROG_PSA_LEAD_MONTHS") * DAYS_PER_MONTH * (0.5 + rng.next()));
}
function scheduleImaging(s, setting) {
  const id2 = setting === "mcrpc" ? "IMG_INTERVAL_MCRPC_MONTHS" : setting === "mhspc" ? "IMG_INTERVAL_MHSPC_MONTHS" : "IMG_INTERVAL_NMCRPC_MONTHS";
  s.flags.imagingSetting = setting;
  s.flags.nextImagingDay = s.day + Math.round(P(s, id2) * DAYS_PER_MONTH);
}
function sreProbability(s, stepDays) {
  const h = s.disease.hidden;
  if (h.boneLesions <= 0 || !h.metSites.includes("bone")) return 0;
  const rate = P(s, "SRE_RATE_PER_YEAR") * (h.castrationResistant ? 1 : P(s, "SRE_HS_FACTOR")) * (s.flags.bma ? P(s, "BMA_SRE_RR") : 1);
  return 1 - Math.exp(-rate * stepDays / 365.25);
}
function sampleSreType(s, rng) {
  const u2 = rng.next();
  const f2 = P(s, "SRE_TYPE_FRACTURE_P");
  const c = P(s, "SRE_TYPE_SCC_P");
  return u2 < f2 ? "fracture" : u2 < f2 + c ? "scc" : "rt";
}
const BURDEN_LETHAL = 1;
const H$4 = (s) => s.disease.hidden;
function burdenAt(b, day) {
  return Math.max(0, b.refB + b.rate * (day - b.refDay));
}
function initBurden(s, onsetDay, g) {
  const h = H$4(s);
  const b0 = Math.max(0, (s.day - onsetDay) * g);
  h.burden = { refDay: s.day, refB: b0, rate: 0, g, lesionRefB: b0, psSteps: 0 };
  syncBurden(s);
}
function currentRate(s, h, b) {
  var _a;
  const crpc = b.g * P(s, "PROS_BURDEN_CRPC_GROWTH_FACTOR");
  if (h.castrationResistant) {
    if (((_a = h.next) == null ? void 0 : _a.kind) === "lineProgression") return crpc * P(s, "PROS_BURDEN_MCRPC_RESIDUAL_GROWTH");
    return s.flags.rapidDecline ? crpc * P(s, "PROS_BURDEN_RAPID_DECLINE_GROWTH") : crpc;
  }
  if (s.treatment.adtActive) return b.g * P(s, "PROS_BURDEN_HS_RESIDUAL_GROWTH");
  return b.g;
}
function syncBurden(s) {
  const h = H$4(s);
  const b = h.burden;
  if (!b) return;
  const now = burdenAt(b, s.day);
  b.refB = now;
  b.refDay = s.day;
  b.rate = currentRate(s, h, b);
  h.cancerDeathDay = b.rate > 0 ? s.day + Math.max(1, Math.ceil((BURDEN_LETHAL - now) / b.rate)) : null;
}
function applyTreatmentDrop(s, setting, psa, priorLines = 0) {
  const h = H$4(s);
  const b = h.burden;
  if (!b) return;
  const id2 = setting === "mhspc" ? `PROS_BURDEN_HS_DROP_${psa.toUpperCase()}` : `PROS_BURDEN_MCRPC_DROP_${psa.toUpperCase()}`;
  const decay = setting === "mcrpc" ? Math.pow(P(s, "PROS_BURDEN_LINE_DROP_DECAY"), priorLines) : 1;
  const before = burdenAt(b, s.day);
  b.refB = Math.max(0, before - P(s, id2) * decay);
  b.refDay = s.day;
  syncBurden(s);
  addHidden(s, `内部腫瘍量 ${before.toFixed(2)} → ${b.refB.toFixed(2)}（治療による低下）`);
}
function tickBurden(s, rng) {
  const h = H$4(s);
  const b = h.burden;
  if (!b) return;
  const now = burdenAt(b, s.day);
  const step = P(s, "PROS_BURDEN_LESION_STEP");
  let grew = false;
  while (h.metSites.includes("bone") && now >= b.lesionRefB + step) {
    b.lesionRefB += step;
    h.boneLesions += Math.max(1, Math.round(h.boneLesions * P(s, "PROS_BURDEN_LESION_GROWTH")));
    if (h.boneLesions >= 4) h.boneBeyondAxial = true;
    grew = true;
    const pv = P(s, "PROS_BURDEN_VISCERAL_NEW_P");
    if (rng && pv > 0 && h.visceralSites.length === 0 && rng.chance(pv)) {
      h.visceralSites.push(rng.chance(0.6) ? "lung" : "liver");
      h.metSites.push("visceral");
      addHidden(s, `腫瘍量の増加で内臓転移（${h.visceralSites[0] === "lung" ? "肺" : "肝"}）が新たに出現`);
    }
  }
  if (grew) {
    const hv = chaartedVolume({ boneLesions: h.boneLesions, boneBeyondAxial: h.boneBeyondAxial, visceral: h.visceralSites.length }) === "high";
    if (hv && !h.highVolume) addHidden(s, `腫瘍量の増加で転移量が High volume になった（骨転移${h.boneLesions}個）`);
    h.highVolume = hv;
  }
  const th2 = [P(s, "PROS_BURDEN_PS_THRESHOLD_1"), P(s, "PROS_BURDEN_PS_THRESHOLD_2")];
  while (b.psSteps < th2.length && now >= th2[b.psSteps]) {
    b.psSteps++;
    s.patient.ecog = Math.min(4, s.patient.ecog + 1);
    addHidden(s, `腫瘍量の増加により全身状態（PS）が1段階低下（PS${s.patient.ecog}）`);
  }
}
function buildTxContext(s) {
  const k2 = s.disease.known;
  const f2 = k2.findings;
  const age2 = ageAt(s.patient.birthDay, s.day);
  const ecog2 = s.patient.ecog;
  const comorb = s.patient.comorbidities.length;
  const bx = f2.biopsy.value;
  return {
    age: age2,
    lifeExpectancy: estimatedLifeExpectancy(s, age2, comorb, ecog2),
    ecog: ecog2,
    comorbidityCount: comorb,
    frail: s.patient.frailty,
    organ: f2.organ.value,
    risk: k2.risk,
    riskSub: k2.riskSub ?? null,
    gg: k2.gg,
    psa: k2.psaHistory.length ? k2.psaHistory[k2.psaHistory.length - 1].value : null,
    positiveCoreFraction: bx ? bx.positiveCores / bx.cores : null,
    cT: k2.cT,
    nodePositive: k2.cN === "N1",
    metastatic: k2.cM === "M1" || k2.metsKnown.length > 0,
    metSites: [...k2.metsKnown],
    highVolume: f2.chaarted.value === null ? null : f2.chaarted.value === "high",
    used: [...k2.usedTreatments],
    adtActive: s.treatment.adtActive,
    lastLocalTx: s.disease.hidden.lastLocalTx,
    // 治療歴（本人・主治医が知っている情報）
    brca: f2.brca.value === null ? null : f2.brca.value === "positive",
    hrr: f2.hrr.value === null ? null : f2.hrr.value === "positive",
    msiHigh: f2.msi.value === null ? null : f2.msi.value === "msiHigh",
    psaDoublingTimeMonths: f2.psaDoublingTime.value,
    secondOpinionDone: k2.secondOpinionDone
  };
}
function assess(checks, opts = {}) {
  const excludedBecause = checks.filter(([ok2]) => !ok2).map(([, why]) => why);
  return {
    eligible: excludedBecause.length === 0,
    excludedBecause,
    preferred: excludedBecause.length === 0 && !!opts.preferred,
    notes: (opts.notes ?? []).filter((x2) => !!x2)
  };
}
const th = {
  leCurative: (s) => P(s, "TX_LE_CURATIVE_MIN_YEARS"),
  leRt: (s) => P(s, "TX_LE_RT_MIN_YEARS"),
  leTriplet: (s) => P(s, "TX_LE_TRIPLET_MIN_YEARS"),
  comorbRp: (s) => P(s, "TX_RP_MAX_COMORB")
};
const fmtYears = (y2) => `${Math.round(y2)}年`;
const isNonMet = (c) => !c.metastatic;
const isLowOrFavInt = (c) => c.risk === "low" || c.risk === "intermediate" && c.riskSub === "favorable";
const isUnfavInt = (c) => c.risk === "intermediate" && c.riskSub !== "favorable";
const isHighOrN1 = (c) => c.risk === "high" || c.risk === "veryHigh" || c.nodePositive;
const cTAtMost = (c, t2) => c.cT !== null && tIndex(c.cT) <= tIndex(t2);
function chemoOrganOk(s, c) {
  const o = c.organ;
  if (!o) return [[true, ""]];
  return [
    [!o.astAltElevated, "肝機能の異常がある"],
    [o.plt >= P(s, "TX_CHEMO_MIN_PLT"), "血小板が少ない"],
    [o.hb >= P(s, "TX_CHEMO_MIN_HB"), "貧血が強い"]
  ];
}
function marrowOk(s, c) {
  const o = c.organ;
  if (!o) return [[true, ""]];
  return [
    [o.plt >= P(s, "TX_CHEMO_MIN_PLT"), "血小板が少ない"],
    [o.hb >= P(s, "TX_RA_MIN_HB"), "貧血が強い"]
  ];
}
const H$3 = (s) => s.disease.hidden;
const K$4 = (s) => s.disease.known;
const years$1 = (y2) => y2 * DAYS_PER_YEAR;
const months$1 = (m2) => m2 * DAYS_PER_MONTH;
const used$1 = (s, id2) => K$4(s).usedTreatments.includes(id2);
const markUsed$1 = (s, id2) => {
  if (!used$1(s, id2)) K$4(s).usedTreatments.push(id2);
};
function cureFraction(s) {
  const h = H$3(s);
  if (h.cN === 1) return P(s, "PROS_CUR_CURE_N1");
  const risk = riskGroup(h.gg, h.psaAtDx, h.cT);
  if (risk === "low") return P(s, "PROS_CUR_CURE_LOW");
  if (risk === "intermediate") return P(s, "PROS_CUR_CURE_INT");
  return P(s, "PROS_CUR_CURE_HIGH");
}
function setCurativeOutcome(s, r2, tx, courseDays) {
  const h = H$3(s);
  h.lastLocalTx = tx;
  if (h.metSites.length > 0) {
    h.cured = false;
    const endDay2 = s.day + courseDays;
    const nadir = tx === "rp" ? 0.1 + r2.med.next() * 0.3 : 0.5 + r2.med.next();
    setPsa(h, endDay2, nadir, Math.max(60, r2.med.logNormalMedian(months$1(P(s, "PROS_PSA_DT_ADV_MONTHS")), 0.4)), nadir);
    h.psaNadir = nadir;
    addHidden(s, `${tx === "rp" ? "手術" : "放射線治療"}の時点で、画像で見えない遠隔転移が既にあった（局所治療では治癒しない）`);
    return;
  }
  h.cancerDeathDay = null;
  const base2 = cureFraction(s);
  const cured = r2.med.chance(tx === "rt" ? base2 + (1 - base2) * P(s, "PROS_CUR_RT_EXTRA_CONTROL") : base2);
  h.cured = cured;
  h.status = "noEvidence";
  const endDay = s.day + courseDays;
  if (tx === "rp") {
    setPsa(h, endDay, 0.01, NO_CHANGE, 5e-3);
    h.psaNadir = 0.01;
  } else {
    const nadir = 0.2 + r2.med.next() * 0.8;
    setPsa(h, s.day, psaAt(h, s.day), -150, nadir);
    h.psaNadir = nadir;
  }
  if (cured) {
    h.next = null;
    addHidden(s, `${tx === "rp" ? "手術" : "放射線治療"}で病変は制御された（内部判定：長期無再発群）`);
  } else {
    const t2 = Math.max(180, r2.med.logNormalMedian(years$1(P(s, "PROS_CUR_BCR_MEDIAN_YEARS")), 0.6));
    h.next = { day: Math.round(endDay + t2), kind: "bcr" };
    addHidden(s, `微小ながん細胞が残存（内部判定：非治癒群）。生化学的再発は約${(t2 / DAYS_PER_YEAR).toFixed(1)}年後に予定`);
  }
}
function hsAdtResponse(s, r2, ttcrpcYears, label) {
  const h = H$3(s);
  startAdt(s);
  h.onAdt = true;
  h.boneSymptomDay = null;
  const resp = sampleLineResponse(s, r2.med, "mhspc");
  applyTreatmentDrop(s, "mhspc", resp.psa);
  const nadir = h.metSites.length ? nadirFor(r2.med, resp.psa, psaAt(h, s.day), "mhspc") : 0.02 + r2.med.next() * 0.3;
  setPsa(h, s.day, psaAt(h, s.day), -30, nadir);
  const factor = h.highVolume && h.metSites.length ? P(s, "PROS_MHSPC_HIGHVOL_FACTOR") : 1;
  const t2 = Math.max(120, r2.med.logNormalMedian(years$1(ttcrpcYears * factor * (h.metSites.length ? resp.factor : 1)), 0.6));
  h.next = { day: Math.round(s.day + t2), kind: "castrationResistance" };
  h.radiographicProgressionDay = null;
  syncBurden(s);
  if (K$4(s).metsKnown.length) {
    scheduleImaging(s, "mhspc");
    if (K$4(s).findings.chaarted.value === "low" && K$4(s).metsKnownDay === K$4(s).diagnosisDay && !used$1(s, "prostate_rt")) s.queue.push("mhspc_rt_offer");
  }
  addHidden(s, `${label}：PSA反応「${resp.psa === "deep" ? "十分" : resp.psa === "partial" ? "部分的" : "なし"}」、去勢抵抗性化は約${(t2 / DAYS_PER_YEAR).toFixed(1)}年後に予定`);
}
function mcrpcLine(s, r2, pfsDataId, label) {
  const h = H$3(s);
  const resp = sampleLineResponse(s, r2.med, "mcrpc");
  applyTreatmentDrop(s, "mcrpc", resp.psa, Math.max(0, (s.flags.mcrpcLines ?? 1) - 1));
  const t2 = Math.max(45, r2.med.logNormalMedian(months$1(P(s, pfsDataId) * resp.factor), 0.5));
  const cur = psaAt(h, s.day);
  if (resp.psa === "none") setPsa(h, s.day, cur, Math.max(60, r2.med.logNormalMedian(months$1(P(s, "PROS_PSA_DT_CRPC_MONTHS")) * 1.5, 0.3)), cur);
  else setPsa(h, s.day, cur, -45, nadirFor(r2.med, resp.psa, cur, "mcrpc"));
  h.next = { day: Math.round(s.day + t2), kind: "lineProgression" };
  syncBurden(s);
  h.radiographicProgressionDay = null;
  h.progressionType = null;
  s.flags.lineFailed = false;
  scheduleImaging(s, "mcrpc");
  addHidden(s, `${label}：PSA反応「${resp.psa === "deep" ? "50%以上低下" : resp.psa === "partial" ? "部分的" : "なし"}」、病勢進行は約${Math.round(t2 / DAYS_PER_MONTH)}か月後に予定`);
}
function scheduleBscDeath(s, r2, medianMonths) {
  const h = H$3(s);
  h.next = null;
  if (h.burden) {
    syncBurden(s);
    addHidden(s, `積極的治療なし：がんによる死亡は約${h.cancerDeathDay === null ? "—" : Math.round((h.cancerDeathDay - s.day) / DAYS_PER_MONTH)}か月後と内部計算`);
    return;
  }
  const t2 = Math.max(30, r2.med.expMedian(months$1(medianMonths)));
  h.cancerDeathDay = Math.round(s.day + t2);
  addHidden(s, `積極的治療なし：がんによる死亡は約${Math.round(t2 / DAYS_PER_MONTH)}か月後と内部設定`);
}
const isLocalOrN1 = (s) => ["localized", "locallyAdvanced", "node"].includes(K$4(s).status) || K$4(s).status === "surveillance" || K$4(s).status === "watchful" || K$4(s).status === "untreated";
const DEFS = [
  // ---------- 初回治療（非転移） ----------
  {
    id: "as",
    name: "監視療法（アクティブサーベイランス）",
    approval: "unverified",
    contexts: ["initial"],
    explain: "すぐには治療せず、PSA検査や再生検で定期的に確認し、進行の兆しがあれば治療に移ります。",
    assess: (s, c) => assess([[isNonMet(c), "転移がある"], [!c.nodePositive, "リンパ節転移がある"], [c.risk === "low" || c.risk === "intermediate" && c.riskSub === "favorable" && (c.gg ?? 9) <= 2 && (c.psa ?? 99) < 10 && (c.positiveCoreFraction ?? 1) < 0.5, "低リスク、または条件を満たす予後良好な中間リスクではない"], [c.lifeExpectancy >= th.leCurative(s), `予測余命が${fmtYears(th.leCurative(s))}未満（症状に合わせた経過観察が中心）`], [!c.used.includes("as"), "すでに監視療法を行った"]], { preferred: c.risk === "low", notes: [c.risk === "intermediate" && "中間リスクでの監視療法は、一部の方に限って検討される"] }),
    start: (s, r2) => {
      endCurrentTreatment(s, "方針変更");
      K$4(s).status = "surveillance";
      markUsed$1(s, "as");
      const t2 = Math.max(180, r2.med.expMedian(years$1(P(s, "PROS_AS_RECLASS_YEARS"))));
      s.flags.asReclassDay = Math.round(s.day + t2);
      addHidden(s, `監視療法：再分類（グレード上昇）は約${(t2 / DAYS_PER_YEAR).toFixed(1)}年後に予定`);
      s.nextVisit = { day: s.day + 90, label: "PSA検査（監視療法）" };
    }
  },
  {
    id: "ww",
    name: "経過観察（ウォッチフル・ウェイティング）",
    approval: "unverified",
    contexts: ["initial"],
    explain: "根治を目指す治療は行わず、症状が出たときに症状を和らげる治療を行います。年齢や持病を考えて選ばれることがあります。",
    assess: (s, c) => assess([[isNonMet(c), "転移がある"], [c.lifeExpectancy < th.leCurative(s) || c.ecog >= 2, "予測余命が長く全身状態もよい（根治を目指す治療や監視療法が検討される）"]], { preferred: c.lifeExpectancy < th.leRt(s) }),
    start: (s) => {
      K$4(s).status = "watchful";
      markUsed$1(s, "ww");
      s.nextVisit = { day: s.day + 180, label: "定期受診（経過観察）" };
    }
  },
  {
    id: "rp",
    name: "手術（ロボット支援前立腺全摘除術）",
    approval: "unverified",
    contexts: ["initial"],
    explain: "前立腺を摘出します。入院は1〜2週間程度（例）。尿失禁や勃起障害が起こることがあります。",
    assess: (s, c) => assess([[isNonMet(c), "転移がある"], [!c.nodePositive, "リンパ節転移がある"], [cTAtMost(c, "T3a"), "局所の広がりが大きい（T3b以上）"], [c.ecog <= 1, "全身状態（PS）が手術に適さない"], [c.lifeExpectancy >= th.leCurative(s), `予測余命が${fmtYears(th.leCurative(s))}未満`], [c.comorbidityCount <= th.comorbRp(s), "持病が多く、手術の負担が大きい"], [!c.frail, "体力の低下（フレイル）がある"]], { notes: [c.risk === "low" && "低リスクでは監視療法も選べる"] }),
    start: (s, r2) => {
      beginTreatment(s, { id: "rp", name: "前立腺全摘除術", detail: "ロボット支援手術（入院）", line: "curative", monthlyCost: 0, continuous: false, plannedEndDay: s.day + 12 });
      bookOneOff(s, P(s, "COST_RP_TOTAL"), "手術・入院", true);
      markUsed$1(s, "rp");
      setCurativeOutcome(s, r2, "rp", 12);
      s.flags.pathologyDay = s.day + 14;
      rollAdverseEvents(s, ["rp_incont", "rp_ed"], r2.med, "手術", null);
      K$4(s).status = "postCurative";
    }
  },
  {
    id: "rt_hypo",
    name: "放射線治療（外部照射・中等度寡分割）",
    approval: "unverified",
    contexts: ["initial"],
    explain: "通院で約4週間、平日に照射します（例：60Gy/20回）。頻尿や、まれに後から直腸出血が起こることがあります。",
    assess: (s, c) => assess([[isNonMet(c), "転移がある"], [!c.nodePositive, "リンパ節転移がある"], [isLowOrFavInt(c), "リスクに対して照射単独では不十分（ホルモン療法の併用が検討される）"], [c.ecog <= 2, "全身状態（PS）が通院照射に適さない"], [c.lifeExpectancy >= th.leRt(s), `予測余命が${fmtYears(th.leRt(s))}未満`]], { preferred: c.riskSub === "favorable" }),
    start: (s, r2) => rtStart(s, r2, "rt_hypo", "外部照射 60Gy/20回（例）", 28, 0)
  },
  {
    id: "rt_hypo_sadt",
    name: "放射線治療（外部照射）＋短期ホルモン療法",
    approval: "unverified",
    contexts: ["initial"],
    explain: "外部照射に、約6か月（例）のホルモン療法を組み合わせます。ホルモン療法中はほてりやだるさが出ることがあります。",
    assess: (s, c) => assess([[isNonMet(c), "転移がある"], [!c.nodePositive, "リンパ節転移がある"], [isUnfavInt(c), "予後不良な中間リスクではない（ADTは不要または長期が必要）"], [c.ecog <= 2, "全身状態（PS）が通院照射に適さない"], [c.lifeExpectancy >= th.leRt(s), `予測余命が${fmtYears(th.leRt(s))}未満`]], { preferred: true }),
    start: (s, r2) => rtStart(s, r2, "rt_hypo_sadt", "外部照射 60Gy/20回＋ADT 6か月（例）", 28, 6)
  },
  {
    id: "rt_sbrt",
    name: "放射線治療（体幹部定位放射線治療：SBRT）",
    approval: "unverified",
    contexts: ["initial"],
    explain: "高精度の照射を5回程度（例：36.25Gy/5回）で行います。通院回数が少ないのが特徴です。",
    assess: (s, c) => assess([[isNonMet(c), "転移がある"], [!c.nodePositive, "リンパ節転移がある"], [isLowOrFavInt(c), "リスクに対して照射単独では不十分"], [c.ecog <= 2, "全身状態（PS）が適さない"], [c.lifeExpectancy >= th.leRt(s), `予測余命が${fmtYears(th.leRt(s))}未満`]]),
    start: (s, r2) => rtStart(s, r2, "rt_sbrt", "SBRT 36.25Gy/5回（例）", 14, 0)
  },
  {
    id: "rt_ladt",
    name: "放射線治療（外部照射）＋長期ホルモン療法",
    approval: "unverified",
    contexts: ["initial"],
    explain: "外部照射に、約2年（例）のホルモン療法を組み合わせます。高リスクや局所進行の場合に検討されます。",
    assess: (s, c) => assess([[isNonMet(c), "転移がある"], [isHighOrN1(c), "高リスク・リンパ節転移ではない（長期ADTは不要）"], [c.ecog <= 2, "全身状態（PS）が通院照射に適さない"], [c.lifeExpectancy >= th.leRt(s), `予測余命が${fmtYears(th.leRt(s))}未満`]], { preferred: true }),
    start: (s, r2) => rtStart(s, r2, "rt_ladt", K$4(s).cN === "N1" ? "骨盤照射＋前立腺照射＋ADT 2年（例）" : "外部照射＋ADT 2年（例）", K$4(s).cN === "N1" ? 49 : 35, 24)
  },
  {
    id: "adt_only",
    name: "ホルモン療法（ADT）単独",
    approval: "unverified",
    contexts: ["initial"],
    explain: "注射などで男性ホルモンを抑え、がんの勢いを抑えます。根治を目指す治療ではありません。",
    assess: (s, c) => assess([[isNonMet(c), "転移がある"], [isHighOrN1(c), "高リスク・リンパ節転移ではない"], [c.lifeExpectancy < th.leCurative(s) || c.ecog >= 2, "予測余命が長く全身状態もよい（根治を目指す治療が検討される）"]], { preferred: c.lifeExpectancy < th.leRt(s) || c.ecog >= 3 }),
    start: (s, r2) => m0AdtStart(s, r2, "adt_only")
  },
  {
    id: "second_opinion",
    name: "セカンドオピニオンを受けてから決める",
    approval: "unverified",
    contexts: ["initial"],
    explain: "別の医療機関の医師に意見を聞きます。結論が出るまで1か月ほどかかります。",
    assess: (_s, c) => assess([[!c.secondOpinionDone, "すでにセカンドオピニオンを受けた"]]),
    start: (s) => {
      K$4(s).secondOpinionDone = true;
      s.flags.secondOpinionDay = s.day + 30;
      adjust(s, { trustInDoctors: 5, anxiety: -5 });
      s.nextVisit = { day: s.day + 30, label: "セカンドオピニオン外来" };
    }
  },
  {
    id: "decline",
    name: "今は治療を受けない（自分の意思で）",
    approval: "unverified",
    contexts: ["initial"],
    explain: "治療を受けないことも本人の選択肢のひとつです。気持ちが変わったら、いつでも主治医に相談できます。",
    assess: (s, c) => assess([[isNonMet(c), "転移がある"], [isLocalOrN1(s), "対象となる病状ではない"]]),
    start: (s) => {
      K$4(s).status = "untreated";
      markUsed$1(s, "decline");
      s.nextVisit = { day: s.day + 180, label: "定期受診" };
    }
  },
  // ---------- 生化学的再発 ----------
  {
    id: "salvage_rt",
    name: "救済放射線治療",
    approval: "unverified",
    contexts: ["salvage"],
    explain: "手術後にPSAが上がってきた場合に、前立腺があった場所へ照射します（例：66Gy/33回、約7週間）。",
    assess: (_s, c) => assess([[c.lastLocalTx === "rp", "手術を受けていない（照射後の再発には別の方法を検討）"], [!c.used.includes("salvage_rt"), "すでに救済照射を受けた"], [!c.metastatic, "転移がある"], [c.ecog <= 2, "全身状態（PS）が適さない"]], { preferred: true }),
    start: (s, r2) => {
      const h = H$3(s);
      beginTreatment(s, { id: "salvage_rt", name: "救済放射線治療", detail: "66Gy/33回（例）", line: "salvage", monthlyCost: P(s, "COST_SALVAGE_RT_TOTAL") / 2, continuous: false, plannedEndDay: s.day + 46 });
      markUsed$1(s, "salvage_rt");
      rollAdverseEvents(s, ["rt_freq", "rt_rectal", "rt_cystitis"], r2.med, "救済照射", s.day + 46);
      K$4(s).status = "postCurative";
      const lastPsa2 = K$4(s).psaHistory.length ? K$4(s).psaHistory[K$4(s).psaHistory.length - 1].value : 1;
      const psaFactor = lastPsa2 < 0.5 ? P(s, "PROS_SALVAGE_LOWPSA_FACTOR") : lastPsa2 > 1 ? P(s, "PROS_SALVAGE_HIGHPSA_FACTOR") : 1;
      if (h.status === "bcr" && r2.med.chance(Math.min(0.95, P(s, "PROS_SALVAGE_CURE") * psaFactor))) {
        h.status = "noEvidence";
        h.cured = true;
        h.next = null;
        setPsa(h, s.day + 60, 0.01, NO_CHANGE, 5e-3);
        addHidden(s, "救済照射で再発病変は制御された（内部判定）");
      } else {
        setPsa(h, s.day, psaAt(h, s.day), -60, 0.05);
        const restart = s.day + 240;
        h.psa = { refDay: restart, refValue: 0.08, dtDays: months$1(P(s, "PROS_PSA_DT_ADV_MONTHS")), floor: 0.05 };
        h.psaNadir = 0.01;
        addHidden(s, "救済照射後も微小病変が残存（内部判定）");
      }
    }
  },
  {
    id: "bcr_adt",
    name: "ホルモン療法（ADT）を始める",
    approval: "unverified",
    contexts: ["salvage"],
    explain: "男性ホルモンを抑えてPSAの上昇を抑えます。ほてりや筋力低下などが起こることがあります。",
    assess: (s, c) => assess([[!c.metastatic, "転移がある"], [!c.adtActive, "すでにホルモン療法中"]], { preferred: c.psaDoublingTimeMonths !== null && c.psaDoublingTimeMonths <= P(s, "TX_BCR_HIGHRISK_PSADT_MONTHS") && c.lastLocalTx !== "rp", notes: [c.psaDoublingTimeMonths === null && "PSA倍加時間はまだ計算できていない"] }),
    start: (s, r2) => m0AdtStart(s, r2, "bcr_adt")
  },
  {
    id: "bcr_observe",
    name: "PSAを見ながら経過観察を続ける",
    approval: "unverified",
    contexts: ["salvage"],
    explain: "すぐには治療せず、PSAの推移や画像検査で様子を見ます。",
    assess: (s, c) => assess([[!c.metastatic, "転移がある"]], { preferred: c.psaDoublingTimeMonths !== null && c.psaDoublingTimeMonths > P(s, "TX_BCR_HIGHRISK_PSADT_MONTHS") }),
    start: (s) => {
      K$4(s).status = "bcr";
      s.nextVisit = { day: s.day + 90, label: "PSA検査" };
    }
  },
  // ---------- mHSPC ----------
  {
    id: "mhspc_arpi",
    name: "ADT＋新規ホルモン薬（アパルタミド等）",
    approval: "unverified",
    contexts: ["mhspc"],
    explain: "注射のホルモン療法に、飲み薬の新しいホルモン薬を組み合わせます。だるさや転倒などに注意が必要です。",
    assess: (_s, c) => assess([[c.metastatic, "転移がない"], [c.ecog <= 2, "全身状態（PS）が適さない"]], { preferred: c.highVolume !== true || c.ecog >= 2 }),
    start: (s, r2) => {
      const drug = r2.med.pick(["アパルタミド", "エンザルタミド", "アビラテロン＋プレドニゾロン"]);
      beginTreatment(s, { id: "mhspc_arpi", name: `ADT＋${drug}`, detail: "継続治療", line: "mHSPC", monthlyCost: P(s, "COST_ARPI_MONTH"), continuous: true, plannedEndDay: null });
      markUsed$1(s, "arpi");
      hsAdtResponse(s, r2, P(s, "PROS_MHSPC_TTCRPC_ARPI_YEARS"), `ADT＋${drug}`);
      rollAdverseEvents(s, ["adt_hotflash", "adt_libido", "adt_fatigue", "adt_muscle", "adt_bone", "arpi_fatigue", "arpi_fall"], r2.med, "ホルモン療法", null);
      K$4(s).status = "mhspc";
      s.nextVisit = { day: s.day + 30, label: "診察・PSA検査" };
    }
  },
  {
    id: "mhspc_triplet",
    name: "ADT＋新規ホルモン薬＋抗がん剤（ドセタキセル）",
    approval: "unverified",
    contexts: ["mhspc"],
    explain: "3種類を組み合わせる治療です。抗がん剤の期間（約4〜5か月、例）は副作用が強めに出ることがあります。",
    assess: (s, c) => assess([[c.metastatic, "転移がない"], [c.ecog <= 1, "全身状態（PS）が抗がん剤の併用に適さない"], [c.lifeExpectancy >= th.leTriplet(s), `予測余命が${fmtYears(th.leTriplet(s))}未満`], [!c.frail, "体力の低下（フレイル）がある"], ...chemoOrganOk(s, c)], { preferred: c.highVolume === true, notes: [c.highVolume === false && "転移量が少ない（Low volume）場合、抗がん剤を加える利益は限られる可能性がある"] }),
    start: (s, r2) => {
      beginTreatment(s, { id: "mhspc_triplet", name: "ADT＋ダロルタミド＋ドセタキセル", detail: "ドセタキセル6回（例）の後はADT＋ダロルタミド継続", line: "mHSPC", monthlyCost: P(s, "COST_ARPI_MONTH") + P(s, "COST_DOC_MONTH"), continuous: true, plannedEndDay: null });
      s.flags.chemoUntil = s.day + 126;
      markUsed$1(s, "arpi");
      markUsed$1(s, "docetaxel");
      hsAdtResponse(s, r2, P(s, "PROS_MHSPC_TTCRPC_TRIPLET_YEARS"), "Triplet療法");
      rollAdverseEvents(s, ["adt_hotflash", "adt_libido", "adt_muscle", "adt_bone"], r2.med, "ホルモン療法", null);
      rollAdverseEvents(s, ["doc_fatigue", "doc_neuro", "doc_fn", "doc_alopecia", "doc_nail"], r2.med, "抗がん剤", s.day + 126);
      K$4(s).status = "mhspc";
      s.nextVisit = { day: s.day + 21, label: "抗がん剤（2コース目）" };
    }
  },
  {
    id: "mhspc_adt",
    name: "ADT単独",
    approval: "unverified",
    contexts: ["mhspc"],
    explain: "注射などのホルモン療法だけを行います。体への負担を抑えたい場合などに選ばれます。",
    assess: (s, c) => assess([[c.metastatic, "転移がない"]], { preferred: c.ecog >= 3 || c.lifeExpectancy < 2 }),
    start: (s, r2) => {
      beginTreatment(s, { id: "mhspc_adt", name: "ADT（ホルモン療法）", detail: "継続治療", line: "mHSPC", monthlyCost: 0, continuous: true, plannedEndDay: null });
      hsAdtResponse(s, r2, P(s, "PROS_MHSPC_TTCRPC_ADT_YEARS"), "ADT単独");
      rollAdverseEvents(s, ["adt_hotflash", "adt_libido", "adt_fatigue", "adt_muscle", "adt_bone", "adt_gyneco"], r2.med, "ホルモン療法", null);
      K$4(s).status = "mhspc";
      s.nextVisit = { day: s.day + 30, label: "診察・PSA検査" };
    }
  },
  // ---------- nmCRPC ----------
  {
    id: "nmcrpc_arpi",
    name: "新規ホルモン薬を追加（ダロルタミド等）",
    approval: "unverified",
    contexts: ["nmcrpc"],
    explain: "画像で転移がない段階でPSAが上がってきた場合に、飲み薬を追加して転移が出るのを遅らせることを目指します。",
    assess: (s, c) => assess([[!c.used.includes("arpi"), "すでに新規ホルモン薬を使用した"], [c.ecog <= 2, "全身状態（PS）が適さない"]], { preferred: c.psaDoublingTimeMonths !== null && c.psaDoublingTimeMonths <= P(s, "TX_NMCRPC_PSADT_MAX_MONTHS"), notes: [c.psaDoublingTimeMonths === null && "PSA倍加時間はまだ計算できていない", c.psaDoublingTimeMonths !== null && c.psaDoublingTimeMonths > P(s, "TX_NMCRPC_PSADT_MAX_MONTHS") && "PSA倍加時間が長く、急いで追加する利益は小さい可能性がある"] }),
    start: (s, r2) => {
      const drug = r2.med.pick(["ダロルタミド", "アパルタミド", "エンザルタミド"]);
      beginTreatment(s, { id: "nmcrpc_arpi", name: `ADT＋${drug}`, detail: "継続治療", line: "nmCRPC", monthlyCost: P(s, "COST_ARPI_MONTH"), continuous: true, plannedEndDay: null });
      markUsed$1(s, "arpi");
      const t2 = Math.max(120, r2.med.logNormalMedian(years$1(P(s, "PROS_NMCRPC_TTM_ARPI_YEARS")), 0.6));
      H$3(s).next = { day: Math.round(s.day + t2), kind: "mets" };
      addHidden(s, `nmCRPC＋ARPI：転移出現は約${(t2 / DAYS_PER_YEAR).toFixed(1)}年後に予定`);
      rollAdverseEvents(s, ["arpi_fatigue", "arpi_fall"], r2.med, "ホルモン療法", null);
      K$4(s).status = "nmcrpc";
      scheduleImaging(s, "nmcrpc");
      s.nextVisit = { day: s.day + 90, label: "診察・PSA検査" };
    }
  },
  {
    id: "nmcrpc_adt",
    name: "ADTを続けて経過を見る",
    approval: "unverified",
    contexts: ["nmcrpc"],
    explain: "今のホルモン療法を続け、定期的に検査をします。",
    assess: () => assess([]),
    start: (s, r2) => {
      const t2 = Math.max(90, r2.med.logNormalMedian(years$1(P(s, "PROS_NMCRPC_TTM_ADT_YEARS")), 0.6));
      H$3(s).next = { day: Math.round(s.day + t2), kind: "mets" };
      addHidden(s, `nmCRPC（ADT継続）：転移出現は約${(t2 / DAYS_PER_YEAR).toFixed(1)}年後に予定`);
      K$4(s).status = "nmcrpc";
      scheduleImaging(s, "nmcrpc");
      s.nextVisit = { day: s.day + 90, label: "診察・PSA検査" };
    }
  },
  // ---------- mCRPC ----------
  {
    id: "mcrpc_doc",
    name: "抗がん剤（ドセタキセル）",
    approval: "unverified",
    contexts: ["mcrpc"],
    explain: "3週間ごとの点滴です（例）。だるさ、手足のしびれ、脱毛、発熱などに注意が必要です。",
    assess: (s, c) => assess([[!c.used.includes("docetaxel"), "すでにドセタキセルを使用した"], [c.ecog <= 2, "全身状態（PS）が抗がん剤に適さない"], ...chemoOrganOk(s, c)], { preferred: c.metSites.includes("visceral") || c.used.includes("arpi") }),
    start: (s, r2) => mcrpcStart(s, r2, "mcrpc_doc", "docetaxel", "ドセタキセル", "3週ごと点滴×10回（例）", 210, "COST_DOC_MONTH", "PROS_MCRPC_PFS_DOC_MONTHS", ["doc_fatigue", "doc_neuro", "doc_fn", "doc_alopecia", "doc_nail"])
  },
  {
    id: "mcrpc_arpi",
    name: "新規ホルモン薬（エンザルタミド等）",
    approval: "unverified",
    contexts: ["mcrpc"],
    explain: "飲み薬の新しいホルモン薬です。これまでに使っていない場合に検討されます。",
    assess: (_s, c) => assess([[!c.used.includes("arpi"), "すでに新規ホルモン薬を使用した（同系統への切り替えは効果が限られる）"], [c.ecog <= 2, "全身状態（PS）が適さない"]], { preferred: !c.used.includes("arpi") && !c.metSites.includes("visceral") }),
    start: (s, r2) => mcrpcStart(s, r2, "mcrpc_arpi", "arpi", "エンザルタミド", "連日内服（例）", null, "COST_ARPI_MONTH", "PROS_MCRPC_PFS_ARPI_MONTHS", ["arpi_fatigue", "arpi_fall"])
  },
  {
    id: "mcrpc_caba",
    name: "抗がん剤（カバジタキセル）",
    approval: "unverified",
    contexts: ["mcrpc"],
    explain: "ドセタキセルの後に検討される点滴の抗がん剤です。白血球減少や下痢に注意が必要です。",
    assess: (s, c) => assess([[c.used.includes("docetaxel"), "ドセタキセルの治療歴がない"], [!c.used.includes("cabazitaxel"), "すでにカバジタキセルを使用した"], [c.ecog <= 2, "全身状態（PS）が抗がん剤に適さない"], ...chemoOrganOk(s, c)], { preferred: c.used.includes("docetaxel") && c.used.includes("arpi") }),
    start: (s, r2) => mcrpcStart(s, r2, "mcrpc_caba", "cabazitaxel", "カバジタキセル", "3週ごと点滴×10回（例）", 210, "COST_CABA_MONTH", "PROS_MCRPC_PFS_CABA_MONTHS", ["caba_neutro", "caba_diarrhea", "doc_fatigue"])
  },
  {
    id: "mcrpc_ra",
    name: "放射性医薬品（ラジウム-223）",
    approval: "unverified",
    contexts: ["mcrpc"],
    explain: "骨の転移に集まる放射性の注射です。4週ごとに6回（例）。内臓に転移がある場合は対象外です。",
    assess: (s, c) => assess([[c.metSites.includes("bone"), "骨転移がない"], [!c.metSites.includes("visceral"), "内臓転移がある"], [!c.used.includes("ra223"), "すでに使用した"], [c.ecog <= 2, "全身状態（PS）が適さない"], ...marrowOk(s, c)], { notes: ["本来は症状のある骨転移が対象（ゲームでは簡略化）"] }),
    start: (s, r2) => mcrpcStart(s, r2, "mcrpc_ra", "ra223", "ラジウム-223", "4週ごと注射×6回（例）", 168, "COST_RA_MONTH", "PROS_MCRPC_PFS_RA_MONTHS", ["ra_marrow"])
  },
  {
    id: "mcrpc_parp",
    name: "PARP阻害薬（オラパリブ）",
    approval: "unverified",
    contexts: ["mcrpc"],
    explain: "遺伝子検査でBRCA遺伝子の変化が見つかった場合に検討される飲み薬です。貧血や吐き気に注意が必要です。",
    assess: (s, c) => assess([[c.brca === true, c.brca === null ? "BRCA遺伝子の検査を受けていない" : "BRCA遺伝子の変化がない"], [c.used.includes("arpi"), "新規ホルモン薬の治療歴がない"], [!c.used.includes("parp"), "すでに使用した"], [c.ecog <= 2, "全身状態（PS）が適さない"], [!c.organ || c.organ.hb >= P(s, "TX_CHEMO_MIN_HB"), "貧血が強い"]], { preferred: true, notes: [c.hrr === true && c.brca !== true && "BRCA以外の修復遺伝子変化での使用は承認条件の確認が必要"] }),
    start: (s, r2) => mcrpcStart(s, r2, "mcrpc_parp", "parp", "オラパリブ", "連日内服（例）", null, "COST_PARP_MONTH", "PROS_MCRPC_PFS_PARP_MONTHS", ["parp_anemia", "parp_nausea"])
  },
  {
    id: "mcrpc_pembro",
    name: "免疫チェックポイント阻害薬（ペムブロリズマブ）",
    approval: "unverified",
    contexts: ["mcrpc"],
    explain: "遺伝子検査で MSI-High が分かった場合に検討される点滴の薬です（3週ごと、例）。",
    assess: (_s, c) => assess([[c.msiHigh === true, c.msiHigh === null ? "MSI検査を受けていない" : "MSI-High ではない"], [c.used.includes("arpi") || c.used.includes("docetaxel"), "標準的な治療の治療歴がない"], [!c.used.includes("ici"), "すでに使用した"], [c.ecog <= 2, "全身状態（PS）が適さない"]], { preferred: true }),
    start: (s, r2) => mcrpcStart(s, r2, "mcrpc_pembro", "ici", "ペムブロリズマブ", "3週ごと点滴（例）", null, "COST_ICI_MONTH", "PROS_MCRPC_PFS_ICI_MONTHS", ["ici_irae"])
  },
  // ---------- 転移例に共通：緩和ケア中心 ----------
  {
    id: "bsc",
    name: "がんを抑える治療は行わず、緩和ケアに専念する",
    approval: "unverified",
    contexts: ["mhspc", "mcrpc", "mcrpcRapid"],
    explain: "痛みやつらさを和らげる治療と、生活の支えに力を注ぎます。緩和ケアは、どの時期でも受けられます。",
    assess: (_s, c) => assess([], { preferred: c.ecog >= 3 }),
    start: (s, r2) => {
      endCurrentTreatment(s, "緩和ケア中心へ");
      resolveOngoingSymptoms(s, "抗がん剤", r2.med);
      K$4(s).status = "bsc";
      markUsed$1(s, "bsc");
      s.flags.palliativeCare = true;
      const h = H$3(s);
      const median = h.castrationResistant ? P(s, "PROS_MCRPC_BSC_SURVIVAL_MONTHS") : P(s, "PROS_UNTREATED_METS_DEATH_YEARS") * 12;
      if (h.burden) scheduleBscDeath(s, r2, median);
      else if (h.cancerDeathDay === null || s.flags.rapidDecline) scheduleBscDeath(s, r2, s.flags.rapidDecline ? median / 2 : median);
      s.nextVisit = { day: s.day + 28, label: "緩和ケア外来" };
    }
  }
];
const TREATMENTS = DEFS.map((d) => ({ ...d, indication: (s) => d.assess(s, buildTxContext(s)).eligible }));
function rtStart(s, r2, id2, detail, courseDays, adtMonths) {
  const total = id2 === "rt_sbrt" ? P(s, "COST_RT_SBRT_TOTAL") : P(s, "COST_RT_HYPO_TOTAL");
  const end = s.day + Math.max(courseDays, Math.round(adtMonths * DAYS_PER_MONTH));
  beginTreatment(s, { id: id2, name: "放射線治療", detail, line: "curative", monthlyCost: total / Math.max(1, Math.ceil(courseDays / 30)), continuous: false, plannedEndDay: end });
  s.flags.rtCourseEnd = s.day + courseDays;
  markUsed$1(s, "rt");
  setCurativeOutcome(s, r2, "rt", courseDays);
  rollAdverseEvents(s, ["rt_freq", "rt_rectal", "rt_cystitis", "rt_ed"], r2.med, "放射線治療", s.day + courseDays);
  if (adtMonths > 0) {
    startAdt(s);
    s.flags.adtUntil = s.day + Math.round(adtMonths * DAYS_PER_MONTH);
    rollAdverseEvents(s, ["adt_hotflash", "adt_libido", "adt_fatigue", adtMonths > 12 ? "adt_muscle" : ""], r2.med, "ホルモン療法", s.flags.adtUntil);
  }
  K$4(s).status = "postCurative";
  s.nextVisit = { day: s.day + 7, label: "照射中の診察" };
}
function m0AdtStart(s, r2, id2) {
  beginTreatment(s, { id: id2, name: "ADT（ホルモン療法）", detail: "3か月ごとの注射（例）", line: "M0-ADT", monthlyCost: 0, continuous: true, plannedEndDay: null });
  const h = H$3(s);
  startAdt(s);
  h.onAdt = true;
  setPsa(h, s.day, psaAt(h, s.day), -30, 0.03 + r2.med.next() * 0.3);
  const t2 = Math.max(180, r2.med.logNormalMedian(years$1(P(s, "PROS_M0_ADT_TTCRPC_YEARS")), 0.6));
  h.next = { day: Math.round(s.day + t2), kind: "castrationResistance" };
  if (h.burden && !h.castrationResistant) applyTreatmentDrop(s, "mhspc", "partial");
  addHidden(s, `ADT（非転移）：去勢抵抗性化は約${(t2 / DAYS_PER_YEAR).toFixed(1)}年後に予定`);
  rollAdverseEvents(s, ["adt_hotflash", "adt_libido", "adt_fatigue", "adt_muscle", "adt_bone", "adt_gyneco"], r2.med, "ホルモン療法", null);
  K$4(s).status = id2 === "bcr_adt" ? "bcrAdt" : "m0Adt";
  markUsed$1(s, "adt");
  s.nextVisit = { day: s.day + 90, label: "注射・PSA検査" };
}
function mcrpcStart(s, r2, id2, usedKey, drug, detail, courseDays, costId, pfsId, aes) {
  beginTreatment(s, { id: id2, name: drug, detail, line: "mCRPC", monthlyCost: P(s, costId), continuous: courseDays === null, plannedEndDay: courseDays === null ? null : s.day + courseDays });
  markUsed$1(s, usedKey);
  s.flags.mcrpcLines = (s.flags.mcrpcLines ?? 0) + 1;
  mcrpcLine(s, r2, pfsId, drug);
  rollAdverseEvents(s, aes, r2.med, drug.includes("タキセル") ? "抗がん剤" : drug, courseDays === null ? null : s.day + courseDays);
  K$4(s).status = "mcrpc";
  s.nextVisit = { day: s.day + 28, label: "診察・PSA検査" };
}
function assessAll(s, ctx) {
  const c = buildTxContext(s);
  return TREATMENTS.filter((t2) => t2.contexts.includes(ctx)).map((option) => {
    const a = option.assess(s, c);
    if ((ctx === "mcrpcRapid" || ctx === "mcrpc" && c.ecog >= 3) && option.id !== "bsc") {
      return { option, assessment: { ...a, eligible: false, preferred: false, excludedBecause: [...a.excludedBecause, "全身状態が大きく低下している"] } };
    }
    return { option, assessment: a };
  });
}
function optionsFor(s, ctx) {
  const all = assessAll(s, ctx).filter((x2) => x2.assessment.eligible);
  return [...all.filter((x2) => x2.assessment.preferred), ...all.filter((x2) => !x2.assessment.preferred)].map((x2) => x2.option);
}
function treatmentById(id2) {
  return TREATMENTS.find((t2) => t2.id === id2);
}
const EXPLANATIONS = {
  // ---------- 検査・診断 ----------
  psa: {
    title: "PSA検査とは",
    body: "PSA（前立腺特異抗原）は前立腺から出るたんぱく質で、血液検査で測ります。前立腺がんで高くなることが多い一方、前立腺肥大症や炎症、年齢でも上がるため、PSAが高い＝がん、ではありません。基準値を超えた場合は、再検査やMRIで詳しく調べます。",
    notes: ["検診で受けるかどうかは、メリット（早く見つかる可能性）とデメリット（治療の必要がないがんまで見つかる「過剰診断」など）を知ったうえで選ぶものとされています。", "治療後は、再発がないかを確かめる目安としてもPSAを定期的に測ります。"]
  },
  luts: {
    title: "排尿の症状と前立腺",
    body: "夜中に何度もトイレに起きる、尿の勢いが弱いなどの症状は、多くは前立腺肥大症など、がん以外の原因で起こります。ただし症状がきっかけで受診し、検査でがんが見つかることもあります。気になる症状は泌尿器科で相談できます。"
  },
  mri: {
    title: "前立腺MRIとPI-RADS",
    body: "MRIで前立腺の中にがんが疑われる部分があるかを調べます。疑わしさは「PI-RADS」という1〜5の段階で表され、数字が大きいほどがんの可能性が高いと考えます。MRIの結果は、生検でどこから組織を採るかを決めるのにも役立ちます。"
  },
  biopsy: {
    title: "前立腺生検",
    body: "細い針で前立腺の組織を何か所か採り、顕微鏡でがん細胞があるかを調べる検査です。がんの診断を確定できるのは、基本的にこの検査です。",
    notes: ["しばらく尿や便、精液に血が混じることがあります。", "まれに発熱（感染）が起こることがあり、熱が出たら病院に連絡するよう説明されます。"]
  },
  gleason: {
    title: "グリーソンスコアとグレードグループ",
    body: "生検で採ったがん細胞の「顔つき（悪性度）」を表す指標です。グリーソンスコアは6〜10で表され、数字が大きいほど進行しやすい性質とされます。これを1〜5の「グレードグループ（ISUP）」に整理した表し方もあります。"
  },
  stage: {
    title: "病期（ステージ）とTNM分類",
    body: "がんの広がりを表します。T（前立腺の中か、外に広がっているか）、N（近くのリンパ節への転移）、M（骨など離れた場所への転移）の組み合わせで決まります。CTや骨シンチグラフィなどの画像検査で調べます。",
    notes: ["前立腺の中にとどまる「限局性」、前立腺の外に少し広がる「局所進行」、リンパ節や骨などに転移がある場合に分けて治療を考えます。"]
  },
  risk: {
    title: "リスク分類",
    body: "転移のない前立腺がんでは、PSAの値、グリーソンスコア（グレードグループ）、Tの広がりを組み合わせて、低・中間・高リスクなどに分けます。リスクによって、勧められる治療の選択肢が変わります。",
    notes: ["このゲームのリスク分類は簡略版で、監修前です。"]
  },
  pathology: {
    title: "手術の病理結果（病理病期）",
    body: "手術で取り出した前立腺を顕微鏡で詳しく調べた結果です。がんが前立腺の外に出ていたか（pT）、取ったリンパ節に転移があったか（pN）、切り口にがんが接していたか（切除断端）、前立腺全体での悪性度が分かります。生検は前立腺の一部しか見ていないため、手術後に悪性度や広がりの評価が変わることがあります。",
    notes: ["切除断端が陽性でも、必ず再発するわけではありません。その後のPSAの推移を見ながら、追加の治療を考えます。"]
  },
  imagingFollowup: {
    title: "治療中の画像検査と「進行」の判断",
    body: "転移のある前立腺がんの治療中は、PSAに加えて、数か月ごとにCTや骨シンチグラフィで病変の大きさや数を確認します。PSAが上がっても画像で進行していなければ、すぐには治療を変えないことが多く、逆にPSAが上がらないまま画像で進行することもあります。"
  },
  sre: {
    title: "骨の転移で起こること（骨関連事象）",
    body: "骨に転移があると、骨折しやすくなったり、背骨の転移が神経を圧迫したりすることがあります。脚のしびれや力が入りにくい、尿や便が出にくいといった症状は、急いで治療が必要なサインです。すぐに病院へ連絡してください。"
  },
  bma: {
    title: "骨を守る薬（骨修飾薬）",
    body: "骨の転移による骨折などを起こりにくくする薬（デノスマブ、ゾレドロン酸など）です。",
    merits: ["骨折などの骨のトラブルを減らすことが期待できる"],
    demerits: ["まれに顎の骨のトラブル（顎骨壊死）が起こるため、始める前と使用中の歯科チェックが大切", "デノスマブは低カルシウム血症に注意。ゾレドロン酸は腎臓の働きに注意"]
  },
  doseMod: {
    title: "副作用が強いときの治療の調整",
    body: "副作用が強いときは、量を減らす（減量）、しばらく休む（休薬）、中止して別の治療に変える、といった調整をします。我慢しすぎず、つらい症状は早めに伝えることが大切です。"
  },
  adjuvant: {
    title: "手術のあとの追加治療",
    body: "手術の病理結果で、切り口にがんが接していた（断端陽性）、前立腺の外に広がっていた、リンパ節に転移があった、などの場合は再発に注意が必要です。すぐに放射線治療を追加する方法（補助照射）と、PSAをこまめに測って上がり始めたら早めに照射する方法（早期救済照射）があります。",
    merits: ["早期救済照射：照射が不要な人は照射を受けずに済む", "補助照射：再発を減らすことを目指せる"],
    demerits: ["早期救済照射：PSAをこまめに測る必要がある", "補助照射：結果的に不要だった照射の副作用を受ける可能性"]
  },
  mhspcRt: {
    title: "転移が少ない場合の前立腺への放射線治療",
    body: "転移の量が少ないタイプ（Low volume）の場合、薬の治療に加えて、前立腺そのものに放射線を当てることで、病気の進行を遅らせる効果が期待されることがあります。",
    merits: ["病気の進行を遅らせる効果が期待される"],
    demerits: ["通院が必要", "頻尿などの副作用"]
  },
  findings: {
    title: "「未検査」「判定不能」「陰性」の違い",
    body: "「未検査」はまだ調べていないこと、「結果待ち」は検査を受けて結果が出ていないこと、「判定不能」は調べたけれど情報が足りず判断できないこと、「陰性」は調べて見つからなかったことを表します。調べていないことは「ない」ことの証明にはなりません。"
  },
  mets: {
    title: "転移があるということ",
    body: "前立腺がんは骨やリンパ節に転移しやすいがんです。転移がある場合、手術や放射線でがんを取りきることは難しくなり、ホルモン療法などで「がんの勢いを抑えながら生活を続ける」ことが治療の目標になります。経過は人によって大きく異なります。"
  },
  txChoice: {
    title: "治療の選び方",
    body: "前立腺がんは、同じ病期でも複数の治療法が同じくらい勧められることが多いがんです。治療の効果だけでなく、副作用の種類、通院の負担、仕事や趣味、年齢や持病、本人が何を大切にしたいかによって、選ぶ治療は変わります。「正解」は一つではありません。",
    notes: ["迷ったときは、主治医に質問したり、セカンドオピニオンを受けたりすることができます。", "治療を受けないことも、本人の選択として尊重されます。"]
  },
  secondOpinion: {
    title: "セカンドオピニオン",
    body: "今の主治医とは別の医療機関の医師に、診断や治療方針について意見を聞くことです。主治医に紹介状と検査結果を用意してもらって受けます。主治医を替えることではなく、納得して治療を選ぶための仕組みです。",
    notes: ["結論が出るまで時間がかかり、自費になることが多いです。"]
  },
  decline: {
    title: "治療を受けないという選択",
    body: "治療を受けない、または今は受けないと決めることも、本人の大切な選択です。前立腺がんは進み方がゆっくりなことも多く、年齢や持病によっては積極的な治療をしない方針がとられることもあります。気持ちが変わったときは、いつでも主治医に相談できます。"
  },
  // ---------- 再発・進行 ----------
  bcr: {
    title: "生化学的再発（PSA再発）",
    body: "手術や放射線治療のあと、画像では何も見えないのにPSAだけが上がってくる状態です。すぐに体に症状が出るわけではなく、PSAの上がり方などを見ながら、救済治療、ホルモン療法、経過観察などを相談します。"
  },
  adt: {
    title: "ホルモン療法（ADT）",
    body: "前立腺がんの多くは男性ホルモンを栄養にして増えます。注射や飲み薬で男性ホルモンを抑え、がんの勢いを抑える治療がホルモン療法（アンドロゲン除去療法）です。",
    notes: ["よくある副作用：ほてり・発汗（ホットフラッシュ）、性欲低下、勃起障害、だるさ、筋力低下、体重増加、骨が弱くなる（骨粗しょう症）など。", "運動や骨の検査など、副作用への対策も一緒に行います。"]
  },
  mhspc: {
    title: "転移のある前立腺がんの初回治療",
    body: "ホルモン療法（ADT）を土台に、新しいホルモン薬（ARPI）や抗がん剤（ドセタキセル）を組み合わせる方法があります。組み合わせる薬が増えるほど効果が期待される一方、副作用や通院、費用の負担も増えることがあります。体の状態や価値観に合わせて選びます。"
  },
  crpc: {
    title: "去勢抵抗性前立腺がん（CRPC）",
    body: "ホルモン療法を続けて男性ホルモンが十分に下がっているのに、PSAが上がったりがんが大きくなったりする状態です。治療が効かなくなったという意味ではなく、別の種類の治療（新しいホルモン薬、抗がん剤、放射性医薬品など）を順番に検討していく段階です。"
  },
  brca: {
    title: "がんの遺伝子検査（BRCAなど）",
    body: "がんの組織や血液を調べ、BRCA1/2などの遺伝子に変化があるかを確認します。変化が見つかると、PARP阻害薬など使える薬が増えることがあります。生まれつきの変化の場合は、血のつながった家族にも関わる情報になるため、遺伝カウンセリングを受けることができます。"
  },
  palliative: {
    title: "緩和ケア",
    body: "緩和ケアは「終末期の医療」ではありません。病気のどの時期でも、痛みや息苦しさなどの体のつらさ、不安や落ち込みなどの心のつらさ、仕事やお金の悩みを和らげるためのケアで、がんの治療と並行して受けられます。"
  },
  painRt: {
    title: "骨転移の痛みへの放射線治療",
    body: "骨に転移したがんの痛みを和らげる目的で、痛む場所に放射線を当てる治療です。1回〜数回で終わることも多く、効果が出るまで数週間かかることがあります。痛み止めの薬と組み合わせて使います。"
  },
  // ---------- 社会・情報 ----------
  kogaku: {
    title: "高額療養費制度",
    body: "同じ月にかかった医療費の自己負担が一定額を超えた場合、超えた分が払い戻される（または窓口での支払いが上限までになる）公的な制度です。上限額は年齢や所得によって異なります。",
    notes: ["このゲームでは制度を簡略化した開発用の設定で計算しています。実際の金額は加入している保険や病院の相談窓口で確認できます。"]
  },
  msw: {
    title: "医療ソーシャルワーカー",
    body: "病院にいる、お金・仕事・介護・制度などの相談に乗る専門職です。傷病手当金、障害年金、介護保険など、使える制度を一緒に整理してくれます。多くのがん診療病院には「がん相談支援センター」もあり、その病院にかかっていなくても相談できます。"
  },
  altMedicine: {
    title: "自由診療・民間療法の情報との付き合い方",
    body: "自由診療（公的医療保険が使えない診療）にはさまざまなものがあり、そのすべてが根拠のない治療というわけではありません。注意が必要なのは、効果を確かめた信頼できる研究結果が十分にないのに「副作用がない」「がん細胞だけを狙う」などと効果を大きくうたうものや、根拠のある治療をやめるように勧めるものです。費用が高額になること、標準治療の開始や継続が遅れること、薬の飲み合わせの問題が起こることがあります。",
    notes: ["こうした治療にひかれる背景には、不安や希望、副作用への恐れ、情報の少なさ、家族のすすめなど、誰にでもある自然な気持ちがあります。", "気になる治療があるときは、主治医や薬剤師、がん相談支援センターに相談すると、一緒に考えてもらえます。", "つらさを和らげるための補完的なケアや緩和ケアとは区別して考えます。"]
  },
  complementary: {
    title: "補完療法と代替療法のちがい",
    body: "標準治療と「一緒に」行って、つらさを和らげたり生活の質を保ったりするものを補完療法と呼びます（運動、鍼灸、リラクセーション、漢方薬など）。一方、標準治療の「代わりに」行うものを代替療法と呼びます。補完療法の中には、運動のように役立つことが研究で示されているものもあります。代替療法でがんそのものが治ることを示した信頼できる研究結果はありません。",
    notes: ["補完療法でも、薬との飲み合わせや体への負担があるものがあります。始める前に主治医や薬剤師に伝えると安心です。", "代替療法を選んで標準治療を始めるのが遅れると、その間に病気が進むことがあります。気持ちが変わったら、いつでも主治医に相談できます。"]
  },
  infoQuality: {
    title: "医療情報の見分け方",
    body: "インターネットやSNSには、役に立つ情報と、根拠の乏しい情報が混ざっています。公的機関やがん診療の拠点病院、学会が出している情報は、専門家が根拠を確かめて書いています。体験談は気持ちの支えになりますが、ひとりの経過がほかの人にも当てはまるとは限りません。",
    notes: ["「必ず治る」「副作用ゼロ」「医者が隠している」といった強い言葉は、慎重に受け止めるサインです。", "劇的に良くなった体験談ほど広まりやすく、そうでなかった人の話は表に出にくいことも知っておくと役に立ちます。", "調べて分からなくなったら、質問をメモにして主治医やがん相談支援センターに持っていきましょう。"]
  },
  supplement: {
    title: "サプリメント・健康食品と薬",
    body: "健康食品やサプリメントの中には、薬の効き方を強めたり弱めたり、肝臓に負担をかけたりするものがあります。前立腺がんの治療薬（新規ホルモン薬など）も、ほかの薬や食品の影響を受けることがあります。",
    notes: ["飲んでいるものは、商品名がわかるようにして主治医や薬剤師に伝えましょう。", "「天然成分だから安全」とは限りません。"]
  },
  clinicalTrial: {
    title: "治験・臨床試験",
    body: "新しい薬や治療法の効果と安全性を確かめるための研究です。参加するには、病状や前に受けた治療、体の状態などの条件を満たす必要があります。新しい治療を受けられる可能性がある一方、効果や副作用はまだ確かめている途中で、比べる治療に割り当てられることもあります。",
    notes: ["国内の治験は、公的な臨床研究のデータベースで探すことができます。まず主治医に相談するのが近道です。", "参加は自由意思で、途中でやめることもできます。"]
  },
  discontinue: {
    title: "治療を休む・減らす・やめるという選択",
    body: "副作用や生活への影響がつらいとき、治療は「続けるか、やめるか」の二択ではありません。量を減らす、しばらく休む、別の治療に変える、がんを抑える治療をやめて緩和ケアに専念するなど、いくつかの道があります。どれを選んでも、痛みやつらさを和らげる治療と生活の支えは続きます。",
    notes: ["治療をやめることは失敗ではなく、自分の大切にしたいことに沿った選択の一つです。", "気持ちが変われば、また治療について相談することもできます。"]
  },
  // ---------- 各治療のメリット・デメリット ----------
  tx_as: {
    title: "監視療法（アクティブサーベイランス）",
    body: "すぐに治療はせず、PSA検査や再度の生検などで定期的に様子を確認し、進行の兆しがあれば治療に移る方法です。進行がゆっくりと考えられる低リスクのがんなどで選ばれます。",
    merits: ["治療による副作用（尿失禁・性機能の低下など）がない", "今の生活をそのまま続けやすい", "必要になった時点で治療に移れる"],
    demerits: ["定期的な検査（再生検を含む）が必要", "「がんがあるのに治療していない」ことへの不安を感じる人もいる", "経過の途中で治療が必要になることがある"]
  },
  tx_ww: {
    title: "経過観察（ウォッチフル・ウェイティング）",
    body: "根治を目指す治療は行わず、症状が出たときにそれを和らげる治療を行う方法です。高齢の方や持病がある方などで選ばれることがあります。",
    merits: ["治療の負担や副作用がない", "検査の回数も比較的少ない"],
    demerits: ["がんが進行した場合、症状が出てから対処することになる"]
  },
  tx_rp: {
    title: "手術（前立腺全摘除術）",
    body: "前立腺と精のうを取り除く手術です。ロボット支援手術が広く行われています。入院が必要です。",
    merits: ["がんを取り除くことができる", "摘出した組織を詳しく調べ、がんの広がりを正確に知ることができる", "治療は一度の入院で終わる"],
    demerits: ["手術直後は尿失禁が起こりやすい（多くは時間とともに改善するが、続くこともある）", "勃起障害が起こりやすい", "麻酔や手術そのものによる体への負担がある"]
  },
  tx_rt_hypo: {
    title: "放射線治療（外部照射）",
    body: "体の外から前立腺に放射線を当てる治療です。平日に通院して、毎回数分〜十数分の照射を数週間続けます。痛みはありません。",
    merits: ["入院や手術をせず、通院で受けられる", "仕事を続けながら受けている人も多い", "手術が難しい年齢や持病がある場合も選びやすい"],
    demerits: ["数週間の通院が必要", "照射中〜直後に頻尿や排尿時の痛み、便の回数が増えるなどの症状が出ることがある", "まれに数か月〜数年後に直腸や膀胱からの出血（晩期の副作用）が起こることがある", "性機能が少しずつ低下することがある"]
  },
  tx_rt_hypo_sadt: {
    title: "放射線治療＋短期ホルモン療法",
    body: "外部照射に、数か月間のホルモン療法を組み合わせる方法です。中間リスクの一部で、放射線の効果を高める目的で行われます。",
    merits: ["放射線治療単独よりも再発を抑える効果が期待される場合がある", "通院で受けられる"],
    demerits: ["ホルモン療法の副作用（ほてり、だるさ、性欲低下など）が期間中に出ることがある", "放射線治療の副作用もある"]
  },
  tx_rt_sbrt: {
    title: "体幹部定位放射線治療（SBRT）",
    body: "高い精度で、1回に多めの線量を数回（例えば5回程度）に分けて当てる外部照射です。",
    merits: ["通院回数が少なく、短期間で終わる", "入院や手術が不要"],
    demerits: ["実施できる施設が限られる", "頻尿や排尿時の痛み、直腸の副作用などは通常の照射と同様に起こりうる"]
  },
  tx_rt_ladt: {
    title: "放射線治療＋長期ホルモン療法",
    body: "高リスクや局所進行、リンパ節転移がある場合に、外部照射と年単位のホルモン療法を組み合わせる方法です。",
    merits: ["根治を目指せる", "手術が難しい広がりでも選択できることがある"],
    demerits: ["ホルモン療法が長期間になるため、ほてり、筋力低下、骨が弱くなるなどの副作用が続きやすい", "放射線治療の副作用もある"]
  },
  tx_adt_only: {
    title: "ホルモン療法（ADT）単独",
    body: "男性ホルモンを抑える治療だけを行います。根治を目指す治療ではなく、がんの勢いを抑えることが目的です。高齢の方や体の負担を抑えたい場合などに選ばれます。",
    merits: ["手術や放射線治療の負担がない", "多くの場合、PSAが下がりがんの勢いが抑えられる"],
    demerits: ["根治は目指せない", "ホルモン療法の副作用（ほてり、筋力低下、骨粗しょう症など）がある", "長く続けると効きにくくなる（去勢抵抗性）ことがある"]
  },
  tx_salvage_rt: {
    title: "救済放射線治療",
    body: "手術のあとにPSAが上がってきた場合に、前立腺があった場所に放射線を当てる治療です。PSAが低いうちに行うほうがよいとされています。",
    merits: ["再び根治を目指せる可能性がある", "通院で受けられる"],
    demerits: ["数週間の通院が必要", "排尿や排便に関する副作用が出ることがある", "効果が十分でない場合もある"]
  },
  tx_bcr_adt: {
    title: "PSA再発に対するホルモン療法",
    body: "画像で転移が見えない段階で、PSAの上昇を抑えるためにホルモン療法を始める方法です。",
    merits: ["PSAの上昇を抑え、安心感が得られることがある"],
    demerits: ["副作用のある治療を長く続けることになる", "始める時期については、PSAの上がり方などを見て相談する"]
  },
  tx_bcr_observe: {
    title: "PSAを見ながら経過観察",
    body: "PSAの上がり方がゆっくりな場合などに、すぐには治療を始めず、PSAや画像検査で様子を見る方法です。",
    merits: ["治療による副作用がない", "生活への影響が少ない"],
    demerits: ["PSAが上がっていくことへの不安を感じることがある", "定期的な検査が必要"]
  },
  tx_mhspc_arpi: {
    title: "ADT＋新規ホルモン薬（ARPI）",
    body: "注射などのホルモン療法に、アパルタミド、エンザルタミド、アビラテロンなどの飲み薬を組み合わせます。",
    merits: ["ADT単独よりも効果が期待される", "飲み薬なので通院の負担は比較的少ない"],
    demerits: ["だるさ、ふらつき・転倒、高血圧、皮疹など、薬ごとの副作用がある", "薬の費用が高い（高額療養費制度の対象になる）", "ほかの薬との飲み合わせに注意が必要"]
  },
  tx_mhspc_triplet: {
    title: "ADT＋新規ホルモン薬＋抗がん剤（トリプレット）",
    body: "ホルモン療法、新しいホルモン薬、抗がん剤（ドセタキセル）の3つを組み合わせる治療です。体力のある方で検討されます。",
    merits: ["より強力にがんを抑えることが期待される"],
    demerits: ["抗がん剤の期間は、だるさ、脱毛、しびれ、白血球減少による感染などの副作用が強めに出ることがある", "通院や体への負担が大きい"]
  },
  tx_mhspc_adt: {
    title: "ADT単独（転移がある場合）",
    body: "ホルモン療法だけを行う方法です。",
    merits: ["副作用や通院の負担が比較的少ない", "費用が比較的少ない"],
    demerits: ["薬を組み合わせる方法に比べ、効果が短くなる可能性がある"]
  },
  tx_nmcrpc_arpi: {
    title: "新規ホルモン薬の追加（nmCRPC）",
    body: "画像で転移が見えない段階でPSAが上がってきた去勢抵抗性前立腺がんに対し、飲み薬を追加して転移が出るのを遅らせることを目指します。",
    merits: ["転移の出現を遅らせることが期待される"],
    demerits: ["症状がない段階から副作用のある薬を飲み続けることになる", "費用がかかる"]
  },
  tx_nmcrpc_adt: {
    title: "ADTを続けて経過を見る（nmCRPC）",
    body: "今のホルモン療法を続けながら、PSAや画像で様子を見ます。",
    merits: ["新たな副作用や費用が増えない"],
    demerits: ["薬を追加する場合に比べ、転移が早く出る可能性がある"]
  },
  tx_mcrpc_doc: {
    title: "抗がん剤（ドセタキセル）",
    body: "数週間ごとに点滴で行う抗がん剤治療です。ホルモン療法は続けたまま行います。",
    merits: ["がんの進行を抑え、痛みなどの症状を和らげることが期待される"],
    demerits: ["だるさ、脱毛、手足のしびれ、爪の変化、むくみなどの副作用", "白血球が減る時期に発熱した場合は、すぐ病院に連絡が必要"]
  },
  tx_mcrpc_arpi: {
    title: "新規ホルモン薬（mCRPC）",
    body: "これまで使っていない場合に、飲み薬の新しいホルモン薬を使います。",
    merits: ["飲み薬で、通院や体への負担が比較的少ない"],
    demerits: ["だるさ、ふらつきなどの副作用", "同じ系統の薬を以前に使っている場合は効果が限られることがある"]
  },
  tx_mcrpc_caba: {
    title: "抗がん剤（カバジタキセル）",
    body: "ドセタキセルの後に検討される、点滴の抗がん剤です。",
    merits: ["ドセタキセルが効かなくなった後でも、効果が期待できることがある"],
    demerits: ["白血球減少による感染、下痢、だるさなどの副作用", "白血球を増やす注射などの予防策を併用することが多い"]
  },
  tx_mcrpc_ra: {
    title: "放射性医薬品（ラジウム-223）",
    body: "骨に集まる性質をもつ放射性物質を注射し、骨の転移に内側から放射線を当てる治療です。骨にだけ転移があり、内臓に転移がない場合が対象です。",
    merits: ["骨転移による症状の悪化を遅らせることが期待される", "注射のため、外来で受けられる"],
    demerits: ["血液を作る力が落ち、貧血や白血球・血小板の減少が起こることがある", "内臓に転移がある場合は使えない"]
  },
  tx_mcrpc_parp: {
    title: "PARP阻害薬（オラパリブ）",
    body: "BRCA遺伝子などに変化がある場合に効果が期待される飲み薬です。遺伝子検査の結果によって使えるかどうかが決まります。",
    merits: ["遺伝子の変化がある人では、効果が期待される", "飲み薬で受けられる"],
    demerits: ["貧血、吐き気、だるさなどの副作用", "遺伝子検査が必要"]
  },
  tx_mcrpc_pembro: {
    title: "免疫チェックポイント阻害薬（MSI-High の場合）",
    body: "遺伝子検査で「MSI-High」という珍しい性質が分かった場合に検討される点滴の薬です。体の免疫の力を使ってがんを攻撃します。前立腺がんで対象になる人はごく一部です。",
    merits: ["対象となる性質があれば、効果が長く続く人もいる", "3週ごと（例）の点滴で通院治療ができる"],
    demerits: ["甲状腺・皮膚・腸・肺などに、免疫による副作用が出ることがある", "対象となる人が限られる"]
  },
  tx_bsc: {
    title: "緩和ケアに専念する",
    body: "がんを抑える治療は行わず、痛みやつらさを和らげる治療と、生活の支えに力を注ぐ方法です。痛みの治療、骨転移への放射線治療、在宅医療や介護サービスの調整なども含まれます。",
    merits: ["抗がん治療の副作用や通院の負担がなくなる", "過ごしたい場所や時間の使い方を優先しやすい"],
    demerits: ["がんの進行を抑える効果は期待できない"],
    notes: ["緩和ケアは、治療をあきらめることではありません。がんの治療中から受けることもできます。", "このゲームに登場する治療は一部です。実際の医療では、ゲームに登場しない治療や臨床試験（治験）などが検討できる場合があります。"]
  },
  tx_second_opinion: {
    title: "セカンドオピニオン",
    body: "別の医療機関の医師に、診断や治療方針について意見を聞くことです。",
    merits: ["納得して治療を選びやすくなる", "別の選択肢を知ることができる場合がある"],
    demerits: ["結論が出るまで時間がかかる", "費用（自費）がかかることが多い"]
  },
  tx_decline: {
    title: "今は治療を受けない",
    body: "治療を受けないことも本人の選択肢のひとつです。定期的な受診を続けることで、状況が変わったときに相談できます。",
    merits: ["治療の副作用や負担がない", "自分の生活や価値観を優先できる"],
    demerits: ["がんが進行した場合、選べる治療が限られることがある"]
  }
};
const K$3 = (s) => s.disease.known;
function phaseOf(s, ctx) {
  const k2 = K$3(s);
  const c = ctx ?? k2.awaitingDecision;
  if (c === "mcrpcRapid") return "rapid";
  if (c === "mcrpc") return "mcrpc";
  if (c === "nmcrpc") return "nmcrpc";
  if (c === "mhspc") return "mhspc";
  if (c === "salvage") return "bcr";
  if (c === "initial") return k2.cN === "N1" ? "node" : "localized";
  switch (k2.status) {
    case "mcrpc":
      return "mcrpc";
    case "bsc":
      return k2.crpcKnownDay !== null ? "mcrpc" : "mhspc";
    case "nmcrpc":
      return "nmcrpc";
    case "mhspc":
      return "mhspc";
    case "bcr":
    case "bcrAdt":
      return "bcr";
    case "node":
      return "node";
    default:
      return k2.metsKnown.length ? "mhspc" : "localized";
  }
}
const lastPsa = (s) => {
  const h = K$3(s).psaHistory;
  return h.length ? h[h.length - 1].value : K$3(s).lastVisitPsa;
};
const psaStr = (s) => {
  const v2 = lastPsa(s);
  return v2 === null ? "" : `PSA（前立腺から出るたんぱく質の血液検査の値）は ${formatPsa(v2)} ng/mL`;
};
const metsStr = (s) => K$3(s).metsKnown.map((m2) => MET_LABEL[m2]).join("と");
const lowRisk = (s) => K$3(s).risk === "low" || K$3(s).risk === "intermediate" && K$3(s).riskSub === "favorable";
const highRisk = (s) => K$3(s).risk === "high" || K$3(s).risk === "veryHigh";
const visceral = (s) => K$3(s).metsKnown.includes("visceral");
const highVolume = (s) => {
  var _a;
  return ((_a = K$3(s).findings.chaarted) == null ? void 0 : _a.value) === "high";
};
const ecog = (s) => {
  var _a;
  return ((_a = K$3(s).findings.ecog) == null ? void 0 : _a.value) ?? null;
};
const comorbs = (s) => s.patient.comorbidities.filter(Boolean);
const lastLocal = (s) => [...s.treatment.history].reverse().find((t2) => t2.line === "curative" || t2.line === "salvage");
const usedNames = (s) => [...new Set(s.treatment.history.map((t2) => t2.name))];
function bodyNote(s) {
  const cm = comorbs(s);
  const ps = ecog(s);
  const psText = ps === null ? "" : ps <= 1 ? "日常生活は普段どおり送れている" : ps === 2 ? "体力が少し落ちてきている" : "体力がかなり落ちている";
  return `${age(s)}歳${cm.length ? `で、${cm.join("・")}の持病がある` : ""}${psText ? `こと、${psText}こと` : "こと"}`;
}
function stateBody(s, p2) {
  var _a;
  const k2 = K$3(s);
  const gs = k2.gleason ? `グリーソンスコア（がん細胞の顔つき＝悪性度の目安。数字が大きいほど進みやすい性質）は ${k2.gleason}` : "";
  const stage = k2.stageLabel ? `病期（がんの広がりの段階）は ${k2.stageLabel}（${k2.cT ?? ""}${k2.cN ?? ""}${k2.cM ?? ""}）` : "";
  const hist = usedNames(s);
  const histText = hist.length ? `これまでに受けた治療：${hist.join("、")}。` : "";
  const parts = [psaStr(s), gs, stage].filter(Boolean).join("。");
  switch (p2) {
    case "localized":
      return `${parts}。
${k2.risk ? `これらを合わせると「${riskLabel(k2.risk, k2.riskSub ?? null)}」に分類されます（リスク分類＝治療後の再発のしやすさなどの目安）。` : ""}CTや骨シンチグラフィ（骨への転移を調べる検査）では、離れた場所への転移は見つかっていません。`;
    case "node":
      return `${parts}。
骨盤のリンパ節（がん細胞が流れ着きやすい関所のような場所）に転移が疑われますが、骨や内臓など離れた場所への転移は見つかっていません。`;
    case "bcr": {
      const loc = lastLocal(s);
      return `${histText}
${psaStr(s)}。${(loc == null ? void 0 : loc.id) === "rp" ? "手術のあとは、PSAはほとんど測れないくらいまで下がるのが普通です。" : "放射線治療のあとは、PSAはゆっくり下がり、いちばん低い値からの上がり方で判断します。"}今回、PSAが基準を超えて上がってきました。これを「生化学的再発」（画像には写らないが、血液検査でがんの再燃が分かる状態）と呼びます。`;
    }
    case "mhspc":
      return `${psaStr(s)}。${gs ? `${gs}。` : ""}
${metsStr(s)}への転移があります${highVolume(s) ? "。転移の数や場所から、病変の量は「多い」タイプと考えられます" : ((_a = k2.findings.chaarted) == null ? void 0 : _a.value) === "low" ? "。転移の数や場所から、病変の量は「少ない」タイプと考えられます" : ""}。ホルモン療法（男性ホルモンを抑える治療）がまだ効く段階で、「転移性ホルモン感受性前立腺がん」と呼ばれます。${histText}`;
    case "nmcrpc":
      return `${histText}
${psaStr(s)}。ホルモン療法を続けて男性ホルモンは十分に下がっているのに、PSAが上がってきています。これを「去勢抵抗性」（ホルモン療法が効きにくくなった状態）と呼びます。画像検査では、まだ転移は見つかっていません。`;
    case "mcrpc":
      return `${histText}
${psaStr(s)}。${metsStr(s) ? `${metsStr(s)}への転移があり、` : ""}ホルモン療法が効きにくい状態（去勢抵抗性）です。${s.treatment.history.some((t2) => t2.line.startsWith("mCRPC")) ? "直前の治療の効き目が弱くなり、がんが再び大きくなってきています。" : ""}`;
    case "rapid":
      return `${histText}
${psaStr(s)}。${metsStr(s) ? `${metsStr(s)}への転移があり、` : ""}がんが進んでいます。最近は、体力の落ち込みが目立ってきました${comorbs(s).length ? `（持病：${comorbs(s).join("・")}）` : ""}。`;
  }
}
function stateBrief(s, p2) {
  const k2 = K$3(s);
  switch (p2) {
    case "localized":
      return `前にお話ししたとおり、${k2.risk ? riskLabel(k2.risk, k2.riskSub ?? null) : ""}の、転移のない前立腺がんです。`;
    case "node":
      return "前にお話ししたとおり、骨盤のリンパ節に転移が疑われ、離れた場所への転移はない状態です。";
    case "bcr":
      return "PSAだけが上がってきている「生化学的再発」の状態です。";
    case "mhspc":
      return `${metsStr(s)}に転移があり、ホルモン療法が効く段階です。${psaStr(s)}。`;
    case "nmcrpc":
      return `転移は見えていませんが、ホルモン療法が効きにくくなっています。${psaStr(s)}。`;
    case "mcrpc":
      return `転移があり、ホルモン療法が効きにくい状態です。${psaStr(s)}。`;
    case "rapid":
      return `がんが進み、体力が落ちてきています。`;
  }
}
function meaningBody(s, p2) {
  switch (p2) {
    case "localized":
      return lowRisk(s) ? "進行がゆっくりなタイプと考えられる結果です。すぐに命に関わる可能性は低いと考えられており、すぐに治療をせず、定期的な検査で様子を見る方法（監視療法）も選べます。" : highRisk(s) ? "前立腺の中にとどまっていても、治療をしなければ広がりやすい性質をもつ可能性がある結果です。だからこそ、治すことを目指す治療をしっかり検討する意味があります。" : "進み方は「中くらい」と考えられる結果です。治すことを目指す治療の対象になりますが、どの方法にも利点と負担があります。";
    case "node":
      return "リンパ節に転移があると、前立腺の中だけにとどまる場合に比べて再発しやすいと考えられています。それでも、放射線治療と長めのホルモン療法などを組み合わせて、治すことを目指す場合があります。";
    case "bcr":
      return "PSAが上がっていても、すぐに体の症状が出るわけではありません。PSAの上がる速さ（倍になるまでの期間）や、前の治療の種類、最初の病理の結果などから、次の対応を考えます。";
    case "mhspc":
      return `転移があるということは、がん細胞が血液やリンパの流れに乗って全身に広がっていることを意味します。そのため、手術や放射線のように一か所を治療する方法だけでなく、全身に効く薬の治療が中心になります。${visceral(s) ? "内臓への転移は、骨だけの場合よりも注意して経過を見る必要があります。" : ""}`;
    case "nmcrpc":
      return "PSAが上がっていても、画像に写る転移がまだない段階です。PSAが倍になる速さが速いほど、転移が出やすいと考えられています。今は症状がないことが多い時期です。";
    case "mcrpc":
      return "これまでの治療の効き目が弱くなったという意味で、「もう治療法がない」という意味ではありません。まだ使っていない薬や、別の仕組みで効く治療があります。";
    case "rapid":
      return "がんを抑える治療の負担に、体が耐えにくくなってきている状態です。治療を強めるよりも、つらさを和らげ、過ごし方を整えることがいちばん役に立つ時期かもしれません。";
  }
}
const wwFits = (s) => K$3(s).awaitingDecision === "initial" && optionsFor(s, "initial").some((o) => o.id === "ww");
function goalBody(s, p2) {
  var _a;
  switch (p2) {
    case "localized":
      if (wwFits(s)) return `転移のない段階なので、一般には「根治」（がんを治しきること）を目指す治療が検討されます。ただ、${bodyNote(s)}を考えると、治すことよりも、体への負担を少なくし、症状が出たときに対処することを優先する考え方が合うかもしれません。`;
      return `治療の目的は「根治」（がんを治しきること）です。${lowRisk(s) ? "ただ、このタイプでは、すぐに治療をしないで見守ることも、十分に考えられる選択です。" : ""}`;
    case "node":
      return "治療の目的は、できれば「根治」、それが難しい場合でも、がんを長く抑えることです。";
    case "bcr":
      return ((_a = lastLocal(s)) == null ? void 0 : _a.id) === "rp" ? "手術のあとの再発では、前立腺があった場所への放射線治療（救済放射線治療）で、もう一度根治を目指せることがあります。PSAが低いうちに行うほうがよいとされています。" : "すぐに体に影響が出る状態ではないため、急いで強い治療をするより、PSAの上がり方を見ながら、がんの勢いを抑える時期を考えることが多いです。";
    case "mhspc":
      return "治療の目的は「病勢制御」（がんの勢いを抑え込むこと）です。がんを抑えて、痛みなどの症状が出るのを防ぎ、普段の生活をできるだけ長く続けることを目指します。";
    case "nmcrpc":
      return "治療の目的は、転移が出てくるのを遅らせ、症状のない時間を長く保つことです。";
    case "mcrpc":
      return "治療の目的は、がんの勢いを抑え、痛みなどの症状を和らげ、生活の質を保つことです。効き目と副作用のバランスを、これまで以上に大切にします。";
    case "rapid":
      return "目的は「症状緩和」（痛みや息苦しさ、だるさなどのつらさを和らげること）と、残された時間を本人らしく過ごすことです。がんを抑える治療をやめても、医療が終わるわけではありません。";
  }
}
function optionsBody(s, ctx) {
  const assessed = new Map(assessAll(s, ctx).map((x2) => [x2.option.id, x2.assessment]));
  const opts = optionsFor(s, ctx).filter((o) => o.id !== "second_opinion");
  return opts.map((o) => {
    var _a, _b, _c;
    const ex = EXPLANATIONS[`tx_${o.id}`];
    const pref = ((_a = assessed.get(o.id)) == null ? void 0 : _a.preferred) ? "（この病状でよく勧められる方法）" : "";
    const m2 = ((_b = ex == null ? void 0 : ex.merits) == null ? void 0 : _b.slice(0, 2).join("／")) ?? "";
    const d = ((_c = ex == null ? void 0 : ex.demerits) == null ? void 0 : _c.slice(0, 2).join("／")) ?? "";
    return `■ ${o.name}${pref}
　よい点：${m2 || o.explain}
　負担：${d || "主治医に確認"}`;
  }).join("\n");
}
const ADT_AE = "ほてり、だるさ、性欲の低下、筋力の低下、骨が弱くなる";
const AE = {
  rp: "尿もれ（多くは時間とともに改善するが、続くこともある）、勃起障害",
  rt_hypo: "照射中〜直後の頻尿・排尿時の痛み・便の回数の増加、まれに数か月〜数年後の直腸や膀胱からの出血、性機能の低下",
  rt_sbrt: "頻尿・排尿時の痛み、直腸の症状（通常の照射と同様）",
  rt_hypo_sadt: `放射線治療の副作用に加え、ホルモン療法の期間中の${ADT_AE}`,
  rt_ladt: `放射線治療の副作用に加え、長く続くホルモン療法の${ADT_AE}`,
  adt_only: ADT_AE,
  salvage_rt: "排尿や排便に関する症状",
  bcr_adt: ADT_AE,
  mhspc_adt: ADT_AE,
  mhspc_arpi: `ホルモン療法の副作用に加え、だるさ、ふらつき・転倒、高血圧、皮疹（薬によって異なる）`,
  mhspc_triplet: "上記に加え、抗がん剤の期間の脱毛、しびれ、白血球の減少による感染",
  nmcrpc_arpi: "だるさ、ふらつき・転倒など",
  mcrpc_doc: "だるさ、脱毛、手足のしびれ、爪の変化、むくみ、白血球が減る時期の発熱",
  mcrpc_caba: "白血球の減少による感染、下痢、だるさ",
  mcrpc_arpi: "だるさ、ふらつきなど",
  mcrpc_ra: "貧血、白血球や血小板の減少",
  mcrpc_parp: "貧血、吐き気、だるさ",
  mcrpc_pembro: "甲状腺・皮膚・腸・肺などに出る、免疫による副作用"
};
function sideEffectsAnswer(s, ctx) {
  if (!ctx) {
    return "治療によって、出やすい副作用はまったく違います。治療を選ぶときに、一つずつ説明します。どの治療でも、副作用には個人差が大きく、出たときは薬の量を調整したり、休んだり、症状を和らげる薬を使ったりして対処します。";
  }
  const opts = optionsFor(s, ctx).filter((o) => !["second_opinion", "decline", "bsc", "as", "ww", "bcr_observe", "nmcrpc_adt"].includes(o.id));
  const lines = opts.map((o) => AE[o.id] ? `・${o.name}：${AE[o.id]}` : "").filter(Boolean);
  const cm = comorbs(s);
  if (!lines.length) return `今回は、副作用の大きい治療は選択肢に入っていません。${ctx === "mcrpcRapid" || opts.length === 0 ? "つらさを和らげる薬（痛み止めなど）でも、眠気や便秘などが出ることがありますが、薬の種類や量を調整して対処します。" : ""}気になることがあれば、いつでも伝えてください。`;
  return `代表的なものを挙げます。
${lines.join("\n")}
副作用の出方には個人差が大きく、すべての人に起こるわけではありません。${cm.length ? `${cm.join("・")}の持病があるので、その治療との兼ね合いも見ながら進めます。` : ""}つらいときは、我慢せずに伝えてください。量を減らす、休む、別の治療に変えるといった調整ができます。`;
}
function lifeBody(s, p2) {
  const job = working(s) ? `${s.patient.occupation}のお仕事` : `${hobby(s)}などの普段の生活`;
  switch (p2) {
    case "localized":
    case "node":
      return `${job}への影響は、選ぶ治療で変わります。手術は入院と自宅での回復期間が必要で、しばらく尿もれが続くことがあります。放射線治療は平日の通院が数週間続きますが、続けながら働く人も多い治療です。ホルモン療法を組み合わせると、ほてりやだるさが出ることがあります。監視療法では、普段の生活はほとんど変わりません。`;
    case "bcr":
      return `経過観察なら、生活はほとんど変わりません。放射線治療なら平日の通院が数週間続きます。ホルモン療法は注射が中心で通院の負担は小さめですが、ほてり、だるさ、筋力や骨の衰えなどが少しずつ出ることがあり、${job}の工夫が必要になることがあります。`;
    case "mhspc":
    case "nmcrpc":
      return `ホルモン療法と飲み薬の治療は通院でできるので、${job}を続けている人も多くいます。だるさやほてり、ふらつきなどが出たら、無理をせず予定を調整しましょう。抗がん剤を組み合わせる場合は、点滴の前後に体調が落ちやすい時期があります。`;
    case "mcrpc":
      return `治療によって通院の頻度や体調への影響が違います。抗がん剤の点滴では、投与のあとしばらくだるさが出やすく、${job}の調整が必要になることがあります。飲み薬の治療は通院の負担が比較的少なめです。やりたいことや大切な予定があれば、治療の日程を合わせられることもあるので教えてください。`;
    case "rapid":
      return `通院そのものが負担になってきたら、訪問診療（医師や看護師が家に来る診療）や介護サービスを使って、家で過ごすこともできます。${hobby(s)}や、会いたい人との時間など、大切にしたいことを優先できるよう一緒に考えます。`;
  }
}
function untreatedBody(s, p2) {
  switch (p2) {
    case "localized":
      return lowRisk(s) ? "このタイプは進行がゆっくりなことが多く、治療をしなくても長いあいだ症状が出ないことが少なくありません。ただし、年月とともに性質が変わったり広がったりすることはあるので、治療をしない場合でも、定期的な検査を続けることが大切です。" : "時間がたつにつれて、前立腺の外へ広がったり、骨などに転移したりする可能性が高くなると考えられます。転移すると、骨の痛みや排尿のトラブルが出ることがあります。進み方は人によって大きく違い、いつ、どのくらい進むかを前もって言い当てることはできません。";
    case "node":
      return "治療をしない場合、リンパ節や骨など、ほかの場所へ広がっていく可能性があると考えられます。進み方には個人差があります。";
    case "bcr":
      return "PSAが上がってから、画像で転移が見えるようになるまでには、長い時間がかかることも多いとされます。ただ、PSAが倍になる速さが速い人ほど、早めに進む傾向があると考えられています。治療をしない場合でも、PSAと画像で見守ることが大切です。";
    case "mhspc":
      return "ホルモン療法などをしない場合、がんが大きくなり、骨の痛み、骨折、排尿のトラブル、脚のしびれなどが起こりやすくなると考えられます。治療をしない選択をした場合でも、痛みなどを和らげる治療は受けられます。";
    case "nmcrpc":
      return "飲み薬を追加しない場合でも、今のホルモン療法は続けます。追加した場合に比べ、転移が早めに出てくる可能性がありますが、症状がない時期を副作用なく過ごせるという面もあります。";
    case "mcrpc":
      return "がんを抑える治療をしない場合、がんは少しずつ進むと考えられ、骨の痛み、だるさ、食欲の低下などが出てくることがあります。その場合でも、痛みやつらさを和らげる治療と、生活の支えは続けます。";
    case "rapid":
      return "がんを抑える治療をしなくても、痛みやつらさを和らげる治療は最後まで続けます。抗がん治療をやめたことで、副作用から解放され、かえって穏やかに過ごせる人もいます。";
  }
}
const UNCERTAIN = "統計は大勢の人の平均で、あなた一人の未来を決めるものではありません。";
function outlookBody(s, p2) {
  const body = bodyNote(s);
  switch (p2) {
    case "localized":
      return `転移のない前立腺がんは進み方がゆっくりなことが多く、前立腺がん以外の理由で寿命を迎える人も多い病気です。${body}も、これからの見通しに大きく関わります。${UNCERTAIN}`;
    case "node":
      return `治療後も、PSAを定期的に測って再発がないかを確認していきます。再発した場合にも、次の治療があります。${UNCERTAIN}`;
    case "bcr":
      return `生化学的再発があっても、その後長く症状なく過ごす人は少なくありません。どのくらいのペースで進むかは、PSAの動きを追いながら少しずつ分かってきます。${UNCERTAIN}`;
    case "mhspc":
      return `転移があっても、治療でがんを抑えながら年単位で生活を続ける人も少なくありません。ただし、治療の効き方や、効いている期間は人によって大きく異なります。治療が効きにくくなった場合にも、次の治療があります。${UNCERTAIN}`;
    case "nmcrpc":
      return `症状のない時期をできるだけ長く保つことを目標に、PSAと画像を定期的に確認していきます。転移が出てきた場合も、次の治療があります。${UNCERTAIN}`;
    case "mcrpc":
      return `治療の効き方は人によって違い、使ってみないと分からない面があります。効いているかどうかはPSA、画像、症状を合わせて判断し、効かなくなれば次の方法を相談します。どの段階でも、つらさを和らげる治療は並行して受けられます。${UNCERTAIN}`;
    case "rapid":
      return `どのくらいの時間が残されているかを、正確に言うことはできません。調子のよい日と悪い日を繰り返しながら、少しずつ体力が落ちていくことが多いです。会っておきたい人、伝えておきたいことがあれば、体調のよいときに少しずつ準備しておくと安心です。`;
  }
}
function qCure(s, p2) {
  var _a;
  switch (p2) {
    case "localized":
      return `転移は見つかっておらず、根治（がんを治しきること）を目指せる段階です。${lowRisk(s) ? "監視療法を選んだ場合も、必要になった時点で根治を目指す治療に移ることができます。" : "手術や放射線治療が、その方法です。"}ただし、治療後に再発する人もいるので、治療のあともPSAを測り続けます。`;
    case "node":
      return "治すことを目指す治療を検討できる段階です。ただ、前立腺の中だけにとどまっている場合と比べると再発しやすいと考えられているので、治療後も慎重に経過を見ていきます。";
    case "bcr":
      return ((_a = lastLocal(s)) == null ? void 0 : _a.id) === "rp" ? "手術のあとの再発なら、救済放射線治療で再び根治を目指せる可能性があります。PSAが低いうちのほうが効果が期待しやすいとされています。" : "放射線治療のあとの再発では、もう一度根治を目指せる人は限られます。多くの場合、がんの勢いを抑えながら、長くうまく付き合っていくことを目指します。";
    case "mhspc":
      return "正直にお伝えすると、離れた場所に転移した前立腺がんを完全に治すことは、今の医学では難しいとされています。ただ、「治らない」と「すぐに命に関わる」は違います。治療でがんを抑えながら、長く生活を続けることを目指します。";
    case "nmcrpc":
      return "完全に治すことは難しい段階です。ただ、今は転移も症状もありません。この状態をできるだけ長く保つことを目指します。";
    case "mcrpc":
      return "治すことは難しい段階ですが、がんを抑えたり、症状を和らげたりする治療はまだあります。何を大切にしたいかによって、治療の選び方も変わってきます。";
    case "rapid":
      return "がんを治すことは難しい状態です。ただ、つらさを和らげ、穏やかに過ごすための医療は、たくさんできることがあります。";
  }
}
function qHowLong(s, p2) {
  const note2 = "\n（このゲームでは、予後の具体的な数値や、残された時間は表示しません）";
  const lead = "はっきりとした期間をお伝えすることはできません。それは、ごまかしているのではなく、本当に人によって大きく違うからです。";
  switch (p2) {
    case "localized":
    case "node":
      return `${lead}転移のない段階では、前立腺がんよりも、年齢やほかの病気のほうが寿命に関わることも多いです。そうしたことも考えに入れて、治療を一緒に選びましょう。${note2}`;
    case "bcr":
      return `${lead}PSAが上がってきたからといって、すぐに命に関わるわけではありません。PSAの上がる速さなどを見ながら、少しずつ見通しを確かめていきます。${note2}`;
    case "mhspc":
    case "nmcrpc":
      return `${lead}治療が効けば、年単位で生活を続けている人も少なくありません。治療の効き方を見ながら、そのつど見通しをお話しします。${note2}`;
    case "mcrpc":
      return `${lead}これからは、治療がどのくらい効くかを確かめながら、節目ごとに見通しを話し合っていきましょう。大切な予定ややりたいことがあれば、早めに教えてください。治療の計画に組み込めることがあります。${note2}`;
    case "rapid":
      return `${lead}ただ、体力が落ちてきていることを考えると、会いたい人に会うこと、やっておきたいことは、先延ばしにしないほうがよいと思います。${closeOne(s) !== "誰か" ? `${closeOne(s).replace(/^.+の/, "")}さんとも、` : ""}これからの過ごし方を話しておくと安心です。${note2}`;
  }
}
function qWork(s, p2, ctx) {
  if (!working(s)) {
    return `${hobby(s)}や普段の生活は、体調に合わせて続けられます。${p2 === "rapid" ? "体力に合わせて、短い時間でも楽しめるやり方を探しましょう。" : "治療を理由に、好きなことを全部あきらめる必要はありません。"}`;
  }
  const base2 = lifeBody(s, p2);
  const leave = s.patient.employment === "employed" ? "会社員の場合、休職や時短勤務の制度、傷病手当金などが使えることがあります。病院の相談窓口（がん相談支援センター）でも相談できます。" : "自営などの場合も、病院の相談窓口（がん相談支援センター）で、使える制度を一緒に探せます。";
  return `${ctx ? "" : "これから選ぶ治療によって変わりますが、"}${base2}
${leave}`;
}
function softReason(r2) {
  return /余命.*(未満|短)/.test(r2) ? "年齢や体の状態を考えると、治療の負担が、得られる利益を上回る可能性が高いと考えられるため" : r2;
}
function qOthers(s, ctx, so = false) {
  if (ctx === "mcrpcRapid") return "今の体力では、がんを抑える治療は、体への負担のほうが大きくなるおそれがあります。もし体調が持ち直せば、そのときにもう一度、がんを抑える治療を検討することもできます。痛みの強い骨への放射線治療など、つらさを和らげるための治療は、これからも受けられます。";
  if (!ctx) return "まだ治療の話の前ですが、どの段階でも、複数の選択肢を一緒に検討します。別の病院の医師の意見を聞く「セカンドオピニオン」も、いつでも遠慮なく言ってください。";
  const ex = assessAll(s, ctx).filter((x2) => !x2.assessment.eligible && !["second_opinion", "decline", "bsc"].includes(x2.option.id));
  const exText = ex.length ? `ほかにも治療法はありますが、今回は次の理由で対象にしていません。
${ex.slice(0, 4).map((x2) => `・${x2.option.name}：${softReason(x2.assessment.excludedBecause[0] ?? "")}`).join("\n")}
` : "この病状で一般的に検討される治療は、今回の選択肢にほぼ入っています。";
  if (so) return `${exText}臨床試験（新しい治療の効果を確かめる研究）に参加できる場合もあるので、主治医の先生にも聞いてみてください。`;
  return `${exText}臨床試験（新しい治療の効果を確かめる研究）に参加できる場合もありますが、対象になるかどうかには条件があります。別の病院の医師の意見を聞く「セカンドオピニオン」も、遠慮なく利用してください。${K$3(s).secondOpinionDone ? "" : "紹介状はこちらで用意します。"}`;
}
function qFamily(s, p2) {
  const who = closeOne(s) !== "誰か" ? `${closeOne(s).replace(/^.+の/, "")}さん` : "ご家族や身近な方";
  const urgent = p2 === "rapid" || p2 === "mcrpc" && (ecog(s) ?? 0) >= 2 || p2 === "mhspc" && visceral(s);
  if (p2 === "rapid") return `もちろんです。${who}と話し合うのはとても大切です。ただ、体調が変わりやすい時期なので、話す時間は早めにもってください。次回は一緒に来ていただいても構いませんし、ご家族だけで相談に来ていただくこともできます。`;
  return urgent ? `もちろんです。${who}と話し合うのはとても大切です。ただ、今は治療の開始や方針の切り替えが遅れないほうがよい状態なので、できれば次の受診までに考えを聞かせてください。次回は一緒に来ていただいても構いません。` : `もちろんです。${p2 === "localized" && lowRisk(s) ? "急いで決めなければならない状態ではありません。" : "あまり長く間を空けないほうがよいですが、一度持ち帰って考えて大丈夫です。"}${who}と一緒に、もう一度説明を聞きに来ていただくこともできます。`;
}
function qUntreated(s, p2) {
  return `${untreatedBody(s, p2)}
治療を受けないことも、${nm(s)}さんが選べる選択肢の一つです。その場合でも、定期的な受診は続けてください。気持ちが変われば、いつでも相談できます。`;
}
function standardQuestions(s, p2, ctx, only) {
  const all = [
    { id: "cure", label: "治る可能性はありますか？", answer: qCure(s, p2) },
    { id: "howlong", label: "あとどれくらい生きられるのでしょうか？", answer: qHowLong(s, p2) },
    { id: "untreated", label: "治療しないとどうなりますか？", answer: qUntreated(s, p2) },
    { id: "side", label: "副作用はどれくらいありますか？", answer: sideEffectsAnswer(s, ctx) },
    { id: "work", label: working(s) ? "仕事は続けられますか？" : "今の生活は続けられますか？", answer: qWork(s, p2, ctx) },
    { id: "others", label: "他の治療法はありませんか？", answer: qOthers(s, ctx) },
    { id: "family", label: "家族と相談してから決めてもいいですか？", answer: qFamily(s, p2) }
  ];
  return only ? all.filter((q2) => only.includes(q2.id)) : all;
}
const sec = (key, heading, body, brief) => ({ key, heading, body, brief });
function announceTalk(s, p2, scene) {
  const ctxKey = scene;
  return {
    sections: [
      sec(`state:${p2}`, "今の病状", stateBody(s, p2), stateBrief(s, p2)),
      sec(`meaning:${p2}`, "検査結果が意味すること", meaningBody(s, p2), ""),
      sec(`goal:${p2}`, "これからの治療の目的", goalBody(s, p2), ""),
      sec(`outlook:${p2}`, "今後の見通しと、分からないこと", outlookBody(s, p2), ""),
      ...scene === "dx" ? [sec("next:dx", "このあとの流れ", "次に、治療の選択肢を一つずつ説明します。その場で決めなくても大丈夫です。分からないことは、何度でも聞いてください。", "")] : [],
      ...ctxKey === "crpc" || ctxKey === "mets" ? [sec("next:support", "治療と並行してできること", "痛みや気持ちのつらさ、お金や仕事の心配は、治療とは別に相談できます。緩和ケア（つらさを和らげる医療）は、終末期だけのものではありません。", "")] : []
    ],
    questions: standardQuestions(s, p2, null, ["cure", "howlong", "untreated", "work", "family"])
  };
}
function txSelectTalk(s, ctx) {
  const p2 = phaseOf(s, ctx);
  const ids = optionsFor(s, ctx).map((o) => o.id).sort().join(",");
  return {
    sections: [
      sec(`state:${p2}`, "今の病状", stateBody(s, p2), stateBrief(s, p2)),
      sec(`goal:${p2}`, "治療の目的", goalBody(s, p2), wwFits(s) ? goalBody(s, p2) : goalBody(s, p2).split("。")[0] + "。"),
      sec(`opts:${ctx}:${ids}`, "治療の選択肢と、よい点・負担", optionsBody(s, ctx), "前回と同じ選択肢です。それぞれの「よい点と負担」ボタンで、もう一度確認できます。"),
      sec(`life:${p2}`, "仕事や日常生活への影響", lifeBody(s, p2), ""),
      sec(`untreated:${p2}`, "治療をしなかった場合", untreatedBody(s, p2), ""),
      sec(`outlook:${p2}`, "今後の見通しと、分からないこと", outlookBody(s, p2), "")
    ],
    questions: standardQuestions(s, p2, ctx)
  };
}
function workupTalk(s) {
  const v2 = lastPsa(s);
  return {
    sections: [
      sec("workup:state", "今の状態", `${v2 !== null ? `PSA（前立腺から出るたんぱく質の血液検査の値）は ${formatPsa(v2)} ng/mL で、` : ""}基準を超えていました。ただし、PSAが高い＝がん、ではありません。前立腺肥大症（年齢とともに前立腺が大きくなること）や炎症でも上がります。今は「がんの可能性があるので、詳しく調べる」段階です。`),
      sec("workup:flow", "これからの検査", "①もう一度PSAを測る → ②MRI（磁気で前立腺の中を写す検査。がんが疑われる場所を探す）→ ③必要なら生検（細い針で組織を採り、顕微鏡でがん細胞を確かめる検査）→ ④がんだった場合は、CTや骨シンチグラフィ（骨への転移を調べる検査）で広がりを調べます。途中で「がんの可能性は低い」と分かれば、そこで終わることもあります。"),
      sec("workup:burden", "検査の負担", "MRIはしばらく横になっているだけで、痛みはありません。生検は麻酔をして行いますが、しばらく尿や便、精液に血が混じることがあります。まれに熱が出ること（感染）があるので、そのときはすぐ病院に連絡してください。")
    ],
    questions: [
      { id: "cancer", label: "がんなのでしょうか？", answer: "まだ分かりません。PSAはがん以外でも上がります。値が高いほどがんの可能性は高くなりますが、がんかどうかを確かめられるのは、生検で組織を調べたときだけです。" },
      { id: "biopsy", label: "生検は痛いですか？", answer: "麻酔をして行うので、強い痛みを感じることは多くありません。検査のあと、しばらく出血が混じることがあります。発熱したらすぐ連絡してください。病院によっては短い入院で行います。" },
      { id: "skip", label: "検査を受けないとどうなりますか？", answer: "受けるかどうかは、ご自身で決めてかまいません。ただ、もしがんだった場合、見つかるのが遅れると、治すことを目指せる時期を逃す可能性があります。受けない場合でも、PSAの定期的な測定は続けることをお勧めします。" },
      { id: "work", label: working(s) ? "仕事は休む必要がありますか？" : "普段の生活に影響はありますか？", answer: `MRIや採血は外来で済みます。生検の日と、その後しばらくは無理をしないほうがよいので、${working(s) ? "休みを取れるよう調整しておくと安心です。" : "予定は空けておくと安心です。"}` },
      { id: "family", label: "家族と相談してから決めてもいいですか？", answer: "もちろんです。検査の予定は、ご家族と話し合ってから決めていただいて大丈夫です。" }
    ]
  };
}
function prestartText(s, txId) {
  const job = working(s) ? "仕事" : "普段の予定";
  const common = "つらい症状が出たら、次の受診を待たずに連絡してください。";
  const m2 = {
    rp: `手術の前に、麻酔の説明と、尿もれに備えた骨盤底筋の体操（尿道を締める筋肉の練習）を教わった。「入院と、そのあと自宅での回復期間が必要です。${job}は余裕をもって調整しておきましょう。手術直後は尿もれが起こりやすいですが、多くは時間とともに改善します」。`,
    rt_hypo: `放射線治療の計画のためにCTを撮り、皮膚に照射の目印をつけた。「平日に通って、毎回の照射は短時間で痛みはありません。途中から頻尿や排尿時のしみる感じ、便の回数が増えるなどが出ることがありますが、多くは治療が終わると落ち着きます。${job}と両立している人も多いですよ」。`,
    rt_sbrt: `放射線治療の計画のためにCTを撮った。「照射の回数は少なく、短期間で終わります。頻尿や排尿時の痛み、直腸の症状が出ることがあります」。`,
    rt_hypo_sadt: `放射線治療の計画と、ホルモン療法の注射について説明を受けた。「ホルモン療法の期間中は、ほてり、だるさ、性欲の低下などが出ることがあります。放射線の副作用は、頻尿や排便の変化などです」。`,
    rt_ladt: `放射線治療の計画と、長期間のホルモン療法について説明を受けた。「ホルモン療法が長く続くので、筋力や骨の衰えを防ぐために、無理のない運動を続けましょう。骨の検査も定期的に行います」。`,
    salvage_rt: `救済放射線治療の計画のためにCTを撮った。「平日の通院が数週間続きます。排尿や排便の変化が出ることがあります」。`,
    adt_only: `ホルモン療法の注射について説明を受けた。「ほてり、だるさ、筋力の低下、骨が弱くなるなどが、少しずつ出ることがあります。体を動かす習慣が、副作用の予防にも役立ちます」。`,
    bcr_adt: `ホルモン療法の注射について説明を受けた。「ほてり、だるさ、筋力や骨の衰えなどが出ることがあります。PSAの下がり方を見ながら続けます」。`,
    mhspc_adt: `ホルモン療法について説明を受けた。「始めてしばらくすると、PSAが下がるかどうかで効き目の目安が分かります。ほてりやだるさ、筋力や骨の衰えには、運動や骨を守る薬で対処します」。`,
    mhspc_arpi: `注射のホルモン療法と、毎日の飲み薬について説明を受けた。「飲み忘れに注意してください。だるさ、ふらつき・転倒、高血圧、皮疹などが出ることがあります。ほかの薬を飲むときは、飲み合わせを確認してください」。`,
    mhspc_triplet: `ホルモン療法、飲み薬、抗がん剤の点滴の予定表を受け取った。「抗がん剤の期間は、白血球が減る時期があります。熱が出たら、すぐに連絡してください。脱毛やしびれ、だるさも出やすいので、${job}は調整しておきましょう」。`,
    nmcrpc_arpi: `追加する飲み薬について説明を受けた。「今は症状がない時期なので、副作用でつらくなっては本末転倒です。だるさ、ふらつきなどが出たら、早めに教えてください」。`,
    mcrpc_doc: `抗がん剤の点滴の予定表を受け取った。「投与のあとしばらくは、白血球が減りやすい時期があります。熱が出たら、すぐに連絡してください。だるさ、脱毛、手足のしびれ、むくみなども出ることがあります」。`,
    mcrpc_caba: `抗がん剤の点滴について説明を受けた。「白血球が減りやすい薬なので、予防の注射を使うことがあります。熱や下痢が続くときは、すぐに連絡してください」。`,
    mcrpc_arpi: `新しい飲み薬について説明を受けた。「だるさ、ふらつきなどに注意してください。効いているかは、PSAや画像で確認していきます」。`,
    mcrpc_ra: `放射性医薬品の注射について説明を受けた。「外来で、決まった間隔で注射します。血液を作る力が落ちることがあるので、毎回採血で確認します」。`,
    mcrpc_parp: `PARP阻害薬の飲み方について説明を受けた。「貧血や吐き気、だるさが出ることがあるので、定期的に採血をします」。`,
    mcrpc_pembro: `免疫の薬について説明を受けた。「免疫の副作用は、甲状腺、皮膚、腸、肺など、思わぬところに出ることがあります。下痢、息切れ、強いだるさなどは早めに教えてください」。`
  };
  const body = m2[txId];
  return body ? `${body}
${common}` : "";
}
function effectReviewText(s) {
  var _a;
  const k2 = K$3(s);
  const cur = s.treatment.current ?? lastLocal(s);
  if (!cur) return "";
  const before = ((_a = [...k2.psaHistory].reverse().find((x2) => x2.day <= cur.startDay)) == null ? void 0 : _a.value) ?? null;
  const now = lastPsa(s);
  if (now === null) return "";
  const trend = before === null ? "unknown" : now < before * 0.5 ? "down" : now > before * 1.2 ? "up" : "flat";
  const name = cur.name;
  if (cur.id === "rp") {
    return `「PSAは ${formatPsa(now)} ng/mL です。手術で前立腺を取ったあとは、PSAがほとんど測れないくらいまで下がるのが目安です。${trend === "down" ? "順調に下がっています。" : "下がり方を、もう少し見ていきましょう。"}これからも定期的にPSAを測り、上がってこないかを確認します。再発の兆しが見えても、早めに分かれば次の治療があります」`;
  }
  if (cur.line === "curative" || cur.line === "salvage") {
    return `${name}のあとの最初の節目。
「PSAは ${formatPsa(now)} ng/mL です。放射線治療のあとのPSAは、時間をかけてゆっくり下がっていきます。途中で一時的に少し上がること（PSAバウンス）もあるので、一回の値だけで判断はしません。いちばん低い値からの動きを見ていきます」`;
  }
  if (cur.id === "as") {
    return `「PSAは ${formatPsa(now)} ng/mL です。監視療法では、PSAの動きと、必要に応じたMRIや再生検で、性質が変わっていないかを確かめます。何もしていないのではなく、『必要なときに治療に移るために見張っている』状態です」`;
  }
  const verdict = trend === "down" ? "PSAは治療前より下がっていて、治療が効いているサインと考えられます。" : trend === "flat" ? "PSAは大きくは変わっていません。下がり方には個人差があり、PSAだけで判断せず、症状や画像検査も合わせて見ていきます。" : "PSAは下がっていません。ただ、治療を始めてすぐの時期はPSAが一時的に上下することもあるので、PSAだけで判断せず、症状や画像検査を合わせて効き目を判断します。";
  return `${name}を始めてからの最初の効果判定。
「PSAは ${formatPsa(now)} ng/mL です。${verdict}どのくらい効き続けるかは人によって違うので、これからも定期的に確認していきます」`;
}
function secondOpinionTalk(s) {
  var _a;
  const ctx = K$3(s).awaitingDecision ?? "initial";
  const p2 = phaseOf(s, ctx);
  const opts = optionsFor(s, ctx).filter((o) => o.id !== "second_opinion");
  const has = (id2) => opts.some((o) => o.id === id2);
  let who = "別の病院の泌尿器科医";
  let view = "";
  let tip = "";
  if (p2 === "localized" || p2 === "node") {
    if (has("rp") && (has("rt_hypo") || has("rt_hypo_sadt") || has("rt_ladt"))) {
      who = "別の病院の放射線治療医";
      view = "「手術と放射線治療は、治すことを目指すという点では、どちらも確かな方法です。違いは、副作用の出方と生活への影響です。手術は尿もれが、放射線治療は排便や排尿の症状が出やすいという違いがあります。放射線治療は通院で受けられる一方、あとで手術を選び直すのは難しくなります」";
      tip = "「どちらの副作用なら受け入れやすいか」「入院できるか、通院が続けられるか」を比べると、自分に合う方法が見えやすくなります。";
    } else if (has("as")) {
      view = "「このタイプのがんで、すぐに治療しない（監視療法）という選択は、決して治療から逃げることではありません。治療による尿もれや性機能の低下を避けながら、必要になった時点で治療に移れます」";
      tip = "「がんがあるのに治療しない」不安と、「治療の副作用」の不安の、どちらが自分にとって大きいかを考えてみてください。";
    } else {
      view = "「病状の見立ては主治医の先生と同じです。年齢や持病を考えると、治療の負担と、得られる利益のバランスを丁寧に考えることが大切です」";
      tip = "何を大切にしたいか（長く生きること、生活の質、家族との時間など）を言葉にしてみると、選びやすくなります。";
    }
  } else if (p2 === "bcr") {
    who = "別の病院の放射線治療医";
    view = ((_a = lastLocal(s)) == null ? void 0 : _a.id) === "rp" ? "「PSAが低いうちの救済放射線治療は、もう一度治すことを目指せる数少ない方法です。一方、PSAの上がり方がゆっくりなら、すぐに治療せず見守るという考え方もあります」" : "「放射線治療のあとの再発では、どの時期にホルモン療法を始めるかが大切です。早く始めれば安心感はありますが、副作用のある時期も長くなります」";
    tip = "PSAが倍になる速さは、判断の大切な材料です。次の検査でも確認してみてください。";
  } else if (p2 === "mhspc" || p2 === "nmcrpc") {
    who = "別の病院の腫瘍内科医（がんの薬物療法の専門医）";
    view = p2 === "mhspc" ? `「全身に効く薬を組み合わせることで、ホルモン療法だけよりも効果が期待できるという考え方が、今の標準になってきています。${highVolume(s) ? "病変が多いタイプなので、しっかりした治療を検討する価値があると思います。" : "病変が少ないタイプでは、前立腺への放射線治療を加えることが検討される場合もあります。"}」` : "「症状のない時期に薬を追加するかどうかは、PSAの上がる速さと、副作用への考え方で決まります。追加しない選択も、きちんとした考え方です」";
    tip = "薬の副作用や費用（高額療養費制度の対象になります）、通院の負担も含めて考えてみてください。";
  } else {
    who = p2 === "rapid" ? "別の病院の緩和ケア医" : "別の病院の腫瘍内科医（がんの薬物療法の専門医）";
    view = p2 === "rapid" ? "「今の体力で強い治療を続けると、副作用で過ごせる時間の質が下がってしまうおそれがあります。治療をやめることは、あきらめることではなく、過ごし方を選ぶことです」" : `「次の治療は、これまで何を使ってきたかで選び方が変わります。${K$3(s).brcaTested ? "" : "遺伝子の検査をまだ受けていなければ、使える薬が増える可能性もあります。"}臨床試験に参加できるかどうかも、確かめてみる価値があります」`;
    tip = "効果だけでなく、通院の頻度や副作用、過ごしたい場所も含めて比べてみてください。";
  }
  return {
    text: `${who}は、紹介状と検査結果をひと通り見たうえで、主治医とは少し違う角度から話してくれた。
${view}
「病状の見立てそのものは、主治医の先生の説明と大きくは変わりません。最終的には、${nm(s)}さんが納得できる方法を選ぶことがいちばん大切です」`,
    talk: {
      sections: [sec(`so:tip:${p2}`, "考えるときのヒント", tip, tip)],
      questions: standardQuestions(s, p2, ctx, ["cure", "others", "side"]).map((q2) => ({ ...q2, id: `so_${q2.id}`, answer: q2.id === "others" ? qOthers(s, ctx, true) : q2.answer }))
    }
  };
}
function continueTalk(s) {
  const p2 = phaseOf(s);
  const cur = s.treatment.current;
  return {
    sections: [
      sec(`cont:goal:${(cur == null ? void 0 : cur.id) ?? ""}`, "今の治療の目的", `${cur ? `${cur.name}を続けている理由を、もう一度整理します。` : ""}${goalBody(s, p2)}`, ""),
      sec("cont:options", "続ける・調整する・やめる", "副作用を抑える工夫をしながら続ける、量を減らす、しばらく休む、別の治療に変える、がんを抑える治療をやめる、という道があります。量を減らしたり休んだりしても、それだけで治療が台無しになるわけではありません。", "続ける・減らす・休む・変える・やめる、のどれも選べます。"),
      sec(`untreated:${p2}`, "やめた場合に考えられること", untreatedBody(s, p2), "")
    ],
    questions: [
      ...standardQuestions(s, p2, null, ["untreated", "family"]).map((q2) => q2.id === "untreated" ? { ...q2, label: "治療をやめたらどうなりますか？" } : q2),
      { id: "regret", label: "やめたら後悔しませんか？", answer: "迷うのは当然です。治療をやめることは失敗ではなく、自分の大切にしたいことに沿った選択の一つです。気持ちが変われば、また相談してください。どちらを選んでも、つらさを和らげる治療と生活の支えは続けます。" }
    ]
  };
}
function palliativeTalk(s) {
  return {
    sections: [
      sec("pal:what", "緩和ケアとは", "病気に伴う体のつらさ（痛み、息苦しさ、だるさなど）や、気持ちのつらさ、生活やお金の困りごとを和らげる医療です。がんの治療と同時に受けることができます。"),
      sec("pal:who", "誰が関わるか", "医師、看護師、薬剤師、ソーシャルワーカー（生活や制度の相談員）などのチームが関わります。外来、入院、自宅への訪問など、受け方もいろいろあります。")
    ],
    questions: [
      { id: "pal_end", label: "緩和ケアは、最期が近い人のためのものではないのですか？", answer: "以前はそう思われていましたが、今は、診断されたときから、治療と並行して受けることが勧められています。早めに関わることで、治療を続けやすくなる人もいます。" },
      { id: "pal_stop", label: "緩和ケアを受けたら、がんの治療はやめるのですか？", answer: "いいえ。がんの治療を続けながら、つらさを和らげる治療を受けることができます。" },
      { id: "pal_family", label: "家族も一緒に話を聞けますか？", answer: `もちろんです。${closeOne(s) !== "誰か" ? `${closeOne(s).replace(/^.+の/, "")}さんにも、` : "ご家族にも、"}一緒に話を聞いていただけます。ご家族自身のつらさや心配も、相談の対象です。` }
    ]
  };
}
function doseModTalk() {
  return {
    sections: [
      sec("dose:why", "なぜ調整するのか", "副作用が強いまま治療を続けると、体が弱って、かえって治療を続けられなくなることがあります。量を減らしたり休んだりして体を回復させることも、治療の一部です。", "副作用が強いときは、調整も治療の一部です。")
    ],
    questions: [
      { id: "dose_effect", label: "量を減らすと、効かなくなりませんか？", answer: "量を減らしても、効き目を保てる場合は少なくありません。効いているかどうかは、PSAや画像で引き続き確認します。" },
      { id: "dose_back", label: "また元の量に戻せますか？", answer: "副作用が落ち着けば、量を戻せることもあります。体の状態を見ながら相談しましょう。" }
    ]
  };
}
function treatmentCard(o, a, group) {
  const ex = EXPLANATIONS[`tx_${o.id}`];
  const tier = o.id === "second_opinion" ? "consult" : o.id === "decline" ? "none" : "standard";
  return {
    tier,
    preferred: !!(a == null ? void 0 : a.preferred),
    summary: o.explain,
    merits: (ex == null ? void 0 : ex.merits) ?? [],
    burdens: (ex == null ? void 0 : ex.demerits) ?? [],
    sideEffects: AE[o.id] ?? "",
    more: (ex == null ? void 0 : ex.body) ?? "",
    notes: [...(a == null ? void 0 : a.notes) ?? [], ...(ex == null ? void 0 : ex.notes) ?? []]
  };
}
function altCard(detail) {
  const ex = EXPLANATIONS.altMedicine;
  return {
    tier: "nonstandard",
    preferred: false,
    summary: "食事療法や自由診療など、標準治療の代わりに自分で選んだ方法を試す",
    merits: [],
    burdens: ["効果を確かめた信頼できる研究結果がない", "その間も病気は自然の経過で進む可能性がある", "自費のため費用がかかることが多い"],
    sideEffects: "",
    more: `${detail}${ex ? `
${ex.body}` : ""}`,
    notes: []
  };
}
const K$2 = (s) => s.disease.known;
const H$2 = (s) => s.disease.hidden;
const used = (s, id2) => K$2(s).usedTreatments.includes(id2);
const markUsed = (s, id2) => {
  if (!used(s, id2)) K$2(s).usedTreatments.push(id2);
};
const worsenPs = (s, n2) => {
  s.patient.ecog = Math.min(4, s.patient.ecog + n2);
  K$2(s).findings.ecog = { status: "resulted", value: s.patient.ecog, day: s.day, method: "問診・診察" };
};
const SYSTEMIC_SOURCES = ["抗がん剤", "オラパリブ", "ペムブロリズマブ", "ラジウム-223", "エンザルタミド"];
const PROGRESSION_EVENTS = [
  // ---------- 骨関連事象 ----------
  {
    id: "sre_fracture",
    category: "symptom",
    trigger: "queue",
    title: "骨折",
    important: true,
    topics: ["sre"],
    verification: "placeholder",
    sources: ["SRE_RATE_PER_YEAR", "SRE_TYPE_FRACTURE_P", "COST_SRE_FRACTURE"],
    text: () => "台所で少しよろけただけなのに、太ももに激しい痛みが走り、立ち上がれなくなった。救急車で運ばれ、転移のある骨が折れていると言われた。",
    choices: () => [
      { id: "surgery", label: "手術で骨を固定する", detail: "入院してリハビリを行う", apply: (st) => {
        bookOneOff(st, P(st, "COST_SRE_FRACTURE"), "骨折の手術・入院", true);
        worsenPs(st, 1);
        addDiseaseSymptom(st, "fracture_rehab", "歩きにくさ", "杖をついて歩くようになった。階段がこわい。", 2);
        st.queue.push("bma_offer");
        return "金属で骨を固定する手術を受け、リハビリを続けた。杖があれば歩けるようになった。";
      } },
      { id: "rt", label: "手術はせず、安静と放射線治療で痛みを抑える", apply: (st) => {
        bookOneOff(st, P(st, "COST_SRE_FRACTURE") * 0.5, "骨折の治療・照射", true);
        worsenPs(st, 2);
        addDiseaseSymptom(st, "fracture_rehab", "歩きにくさ", "ほとんどの時間をベッドの上で過ごすようになった。", 3);
        st.queue.push("bma_offer");
        return "痛みは和らいだが、以前のようには歩けなくなった。";
      } }
    ]
  },
  {
    id: "sre_scc",
    category: "symptom",
    trigger: "queue",
    title: "脚のしびれ",
    important: true,
    topics: ["sre"],
    verification: "placeholder",
    sources: ["SRE_TYPE_SCC_P", "COST_SRE_SCC"],
    text: () => "数日前から背中が痛かったが、今朝は両脚がしびれて力が入りにくい。トイレも間に合わなくなりそうだ。\n（骨転移で背骨の中の神経が圧迫されると、急いで治療が必要になることがあります）",
    choices: (s) => [
      { id: "now", label: "すぐに病院へ連絡して受診する", apply: (st) => {
        bookOneOff(st, P(st, "COST_SRE_SCC"), "緊急入院・照射", true);
        worsenPs(st, 1);
        st.queue.push("bma_offer");
        adjust(st, { trustInDoctors: 5 });
        return "すぐにMRIを撮り、その日のうちにステロイドと放射線治療が始まった。脚の力は少しずつ戻ってきた。";
      } },
      { id: "wait", label: `ひと晩様子を見る${closeOne(s) !== "誰か" ? `（${closeOne(s)}には言わずに）` : ""}`, apply: (st) => {
        bookOneOff(st, P(st, "COST_SRE_SCC"), "緊急入院・照射", true);
        worsenPs(st, 2);
        addDiseaseSymptom(st, "paralysis", "脚のまひ", "脚に力が入らず、車いすで過ごすようになった。", 3);
        st.queue.push("bma_offer");
        adjust(st, { guilt: 10, depression: 10 });
        return "翌朝には立てなくなっていた。緊急で治療を受けたが、脚の力は十分には戻らなかった。「次からはすぐ連絡してください」と言われた。";
      } }
    ]
  },
  {
    id: "bma_offer",
    category: "treatmentChoice",
    trigger: "queue",
    title: "骨を守る薬",
    topics: ["bma"],
    once: true,
    verification: "placeholder",
    sources: ["BMA_SRE_RR", "AE_BMA_ONJ", "TX_ZOL_MIN_EGFR"],
    condition: (s) => K$2(s).metsKnown.includes("bone") && !s.flags.bma && K$2(s).status !== "bsc",
    text: (s) => {
      var _a;
      return `「骨の転移による骨折などを起こりにくくする薬があります。始める前に歯科で口の中を確認してもらいます」${(((_a = K$2(s).findings.organ.value) == null ? void 0 : _a.egfr) ?? 99) < P(s, "TX_ZOL_MIN_EGFR") ? "\n腎臓の働きが落ちているため、点滴の薬（ゾレドロン酸）は今回は使いにくいと説明された。" : ""}`;
    },
    choices: (s) => {
      var _a;
      const egfrOk = (((_a = K$2(s).findings.organ.value) == null ? void 0 : _a.egfr) ?? 99) >= P(s, "TX_ZOL_MIN_EGFR");
      const start = (st, r2, kind) => {
        st.flags.bma = kind;
        rollAdverseEvents(st, kind === "denosumab" ? ["bma_onj", "dmab_hypoca"] : ["bma_onj"], r2.med, "骨修飾薬", null);
        return kind === "denosumab" ? "4週ごとの皮下注射（例）と、カルシウムの飲み薬を始めた。" : "4週ごとの点滴（例）を始めた。";
      };
      return [
        { id: "dmab", label: "デノスマブ（皮下注射）を始める", detail: "低カルシウム血症の予防にカルシウム剤などを併用", apply: (st, r2) => start(st, r2, "denosumab") },
        ...egfrOk ? [{ id: "zol", label: "ゾレドロン酸（点滴）を始める", detail: "腎臓の働きを見ながら使う", apply: (st, r2) => start(st, r2, "zoledronate") }] : [],
        { id: "no", label: "今は使わない", apply: () => "「また考えます」と答えた。" }
      ];
    }
  },
  // ---------- 副作用による減量・休薬・中止 ----------
  {
    id: "ae_dose_mod",
    category: "adverse",
    trigger: "queue",
    title: "治療の調整",
    topics: ["doseMod"],
    verification: "placeholder",
    cooldownDays: 60,
    talk: () => doseModTalk(),
    condition: (s) => !!s.treatment.current && typeof s.flags.doseModSymptom === "string",
    text: (s) => s.flags.doseModMustStop === true ? `${s.flags.doseModSymptom}が重い。主治医は「この副作用では、今の治療を続けるのは危険です。中止しましょう」と言った。` : `${s.flags.doseModSymptom}がつらい。主治医は「副作用が強いので、治療を調整しましょう」と言った。`,
    choices: (s) => {
      const name = s.flags.doseModSymptom;
      const sym = () => s.symptoms.find((x2) => x2.name === name);
      const cur = s.treatment.current;
      const opts = [
        { id: "reduce", label: "量を減らして続ける", detail: "効果を保ちながら副作用を抑えることを目指す", apply: (st) => {
          const x2 = st.symptoms.find((y2) => y2.name === name);
          if (x2) {
            x2.grade = Math.min(x2.grade, 2);
            if (!x2.chronic && x2.endDay !== null) x2.endDay = Math.min(x2.endDay, st.day + 30);
          }
          delete st.flags.doseModSymptom;
          P(st, "PROS_DOSE_REDUCTION_EFFECT_FACTOR");
          return "次の回から量を減らした。少し楽になった。";
        } },
        { id: "hold", label: "しばらく休薬して回復を待つ", apply: (st) => {
          const x2 = st.symptoms.find((y2) => y2.name === name);
          if (x2 && x2.endDay !== null) x2.endDay = Math.min(x2.endDay, st.day + 21);
          delete st.flags.doseModSymptom;
          P(st, "PROS_TREATMENT_HOLD_EFFECT_FACTOR");
          return "3週間ほど薬を休んだ。体が少し回復してから再開した。";
        } }
      ];
      const mustStop = s.flags.doseModMustStop === true;
      if (mustStop && cur.id === "nmcrpc_arpi") {
        return [{ id: "stop", label: "主治医の判断で飲み薬を中止する", detail: "ホルモン注射は続ける", apply: (st, r2) => {
          var _a;
          endCurrentTreatment(st, "副作用のため中止");
          resolveOngoingSymptoms(st, ((_a = sym()) == null ? void 0 : _a.source) ?? "エンザルタミド", r2.med);
          delete st.flags.doseModSymptom;
          delete st.flags.doseModMustStop;
          addHidden(st, "副作用のため新規ホルモン薬を中止（主治医の判断）。病勢の経過は変えない（臨床試験の ITT 解析に中止例が含まれるため）");
          return "副作用が重く、主治医から「この薬は続けないほうがよい」と言われた。飲み薬はやめ、ホルモン注射は続ける。";
        } }];
      }
      if (cur.line === "mCRPC") {
        if (mustStop) opts.length = 0;
        opts.push({ id: "stop", label: mustStop ? "主治医の判断でこの治療を中止する" : "この治療は中止する", detail: "次の治療を相談する", apply: (st, r2) => {
          var _a, _b;
          const forced = st.flags.doseModMustStop === true;
          delete st.flags.doseModMustStop;
          endCurrentTreatment(st, "副作用のため中止");
          resolveOngoingSymptoms(st, ((_a = sym()) == null ? void 0 : _a.source) ?? "抗がん剤", r2.med);
          const h = H$2(st);
          if (!forced && ((_b = h.next) == null ? void 0 : _b.kind) === "lineProgression") h.next.day = Math.min(h.next.day, st.day + r2.med.int(45, 120));
          delete st.flags.doseModSymptom;
          K$2(st).awaitingDecision = "mcrpc";
          st.queue.push("tx_select");
          return "副作用がつらく、この治療は中止することにした。";
        } });
      }
      return opts;
    }
  },
  // ---------- 全摘後の方針 ----------
  {
    id: "postop_decision",
    category: "treatmentChoice",
    trigger: "queue",
    title: "手術のあとの方針",
    topics: ["adjuvant"],
    once: true,
    verification: "placeholder",
    sources: ["PROS_ADJ_RT_CURE_P", "PROS_ADJ_N1_CURE_P", "PROS_SALVAGE_LOWPSA_FACTOR"],
    text: (s) => {
      const p2 = K$2(s).findings.pathology.value;
      return p2.pN === "N1" ? "「取ったリンパ節にがんがありました。追加の治療（放射線とホルモン療法）を行う方法と、PSAを見ながら判断する方法があります」" : "「病理の結果から、再発に注意が必要です。今すぐ放射線治療を追加する方法（補助照射）と、PSAをこまめに測り、上がり始めたら早めに照射する方法（早期救済照射）があります。最近は後者が選ばれることが多くなっています」";
    },
    choices: (s) => {
      const p2 = K$2(s).findings.pathology.value;
      const adjuvant = (st, r2, withAdt) => {
        const h = H$2(st);
        beginTreatment(st, { id: withAdt ? "adjuvant_rt_adt" : "adjuvant_rt", name: withAdt ? "術後照射＋ホルモン療法" : "術後補助照射", detail: "66Gy/33回（例）", line: "salvage", monthlyCost: P(st, "COST_SALVAGE_RT_TOTAL") / 2, continuous: false, plannedEndDay: st.day + 46 });
        markUsed(st, "salvage_rt");
        rollAdverseEvents(st, ["rt_freq", "rt_rectal", "rt_cystitis"], r2.med, "術後照射", st.day + 46);
        if (withAdt) {
          startAdt(st);
          st.flags.adtUntil = st.day + Math.round(24 * DAYS_PER_MONTH);
          rollAdverseEvents(st, ["adt_hotflash", "adt_libido", "adt_fatigue"], r2.med, "ホルモン療法", st.flags.adtUntil);
        }
        if (!h.cured && h.metSites.length === 0 && r2.med.chance(P(st, withAdt ? "PROS_ADJ_N1_CURE_P" : "PROS_ADJ_RT_CURE_P"))) {
          h.cured = true;
          h.next = null;
          setPsa(h, st.day + 60, 0.01, NO_CHANGE, 5e-3);
          addHidden(st, "術後照射で残存病変が制御された（内部判定）");
        }
        return "通院で術後の照射を受けた。";
      };
      return p2.pN === "N1" ? [
        { id: "adt_rt", label: "放射線治療とホルモン療法（2年、例）を追加する", apply: (st, r2) => adjuvant(st, r2, true) },
        { id: "observe", label: "PSAを見ながら判断する", apply: (st) => {
          st.flags.earlySalvage = true;
          return "PSAを3か月ごとに測ることになった。";
        } }
      ] : [
        { id: "observe", label: "PSAを見ながら、上がり始めたら早めに照射する", detail: "照射が不要な人に照射しなくて済む", apply: (st) => {
          st.flags.earlySalvage = true;
          return "PSAを3か月ごとに測ることになった。";
        } },
        { id: "adj", label: "今すぐ補助照射を受ける", detail: "再発を減らすことを目指すが、不要な照射になる可能性もある", apply: (st, r2) => adjuvant(st, r2, false) }
      ];
    }
  },
  // ---------- 低転移量 mHSPC の前立腺照射 ----------
  {
    id: "mhspc_rt_offer",
    category: "treatmentChoice",
    trigger: "queue",
    title: "前立腺への放射線治療",
    topics: ["mhspcRt"],
    once: true,
    verification: "placeholder",
    sources: ["PROS_MHSPC_LV_RT_FACTOR", "COST_PROSTATE_RT_MHSPC"],
    text: () => "「転移の量が少ないタイプ（Low volume）なので、薬の治療に加えて、前立腺そのものに放射線を当てる方法もあります」",
    choices: () => [
      { id: "add", label: "前立腺への照射を追加する", detail: "通院で数週間（例）", apply: (st, r2) => {
        var _a;
        bookOneOff(st, P(st, "COST_PROSTATE_RT_MHSPC"), "前立腺照射", true);
        markUsed(st, "prostate_rt");
        rollAdverseEvents(st, ["rt_freq"], r2.med, "前立腺照射", st.day + 42);
        const h = H$2(st);
        if (((_a = h.next) == null ? void 0 : _a.kind) === "castrationResistance") h.next.day = Math.round(st.day + (h.next.day - st.day) * P(st, "PROS_MHSPC_LV_RT_FACTOR"));
        return "薬の治療を続けながら、前立腺への照射を受けた。";
      } },
      { id: "no", label: "薬の治療だけを続ける", apply: (st) => {
        markUsed(st, "prostate_rt_declined");
        return "今の治療を続けることにした。";
      } }
    ]
  }
];
function maybeQueueDoseMod(s, symptom, rng) {
  if (symptom.grade < 3 || !s.treatment.current) return;
  if (!SYSTEMIC_SOURCES.includes(symptom.source)) return;
  s.flags.doseModSymptom = symptom.name;
  const cur = s.treatment.current;
  const stoppable = cur.line === "mCRPC" || cur.id === "nmcrpc_arpi";
  if (rng && stoppable && rng.chance(P(s, "PROS_AE_STOP_GIVEN_G3"))) s.flags.doseModMustStop = true;
  s.queue.push("ae_dose_mod");
  const o = s.patient.organ;
  if (/貧血/.test(symptom.name)) o.hb = Math.min(o.hb, 8);
  if (/白血球|骨髄/.test(symptom.name)) o.plt = Math.min(o.plt, 9);
  K$2(s).findings.organ = { status: "resulted", value: { ...o }, day: s.day, method: "血液検査" };
}
const pickRow = (rng, outcomes, weights) => rng.weighted(outcomes.map((o, i) => ({ value: o, weight: weights[i] })));
function sampleTrueTumor(s, rng, age2, cfg) {
  const stage = cfg.stageGroup ?? pickRow(rng, MEDICAL_TABLES.TAB_STAGE_BY_AGE.outcomes, tableRow(s, "TAB_STAGE_BY_AGE", ageBand(age2)));
  let gg2 = 1, psa = 5, t2 = "T1c";
  let gleason = [3, 3];
  for (let i = 0; i < 300; i++) {
    gg2 = cfg.gg ?? pickRow(rng, ["1", "2", "3", "4", "5"], tableRow(s, "TAB_GG_BY_STAGE", stage)).valueOf();
    gg2 = Number(gg2);
    gleason = rng.pick(GLEASON_PATTERNS[gg2]);
    t2 = pickRow(rng, T_ORDER, tableRow(s, "TAB_TRUE_T_BY_STAGE", stage));
    const [lo, hi2] = tableRow(s, "TAB_PSA_RANGE_BY_STAGE", stage);
    const f2 = tableRow(s, "TAB_PSA_GG_FACTOR", String(gg2))[0];
    psa = cfg.psa ?? Math.exp(Math.log(lo) + rng.next() * (Math.log(hi2) - Math.log(lo))) * f2;
    if (!cfg.risk || stage !== "localized" || riskGroup(gg2, psa, t2) === cfg.risk) break;
  }
  const met = stage === "metastatic" ? sampleMetPattern(s, rng, 1) : { metSites: [], boneLesions: 0, boneBeyondAxial: false, visceralSites: [] };
  const { metSites, boneLesions, boneBeyondAxial, visceralSites } = met;
  const cN = stage === "node" ? 1 : stage === "metastatic" && rng.chance(0.5) ? 1 : 0;
  const regionalNodeCount = cN ? rng.int(1, P(s, "PROS_N1_NODE_COUNT_MAX")) : 0;
  const brcaPos = cfg.brca === "positive" ? true : cfg.brca === "negative" ? false : rng.chance(P(s, "PROS_EPI_BRCA_PREV"));
  const hrrOut = pickRow(rng, ["なし", "ATM", "CDK12", "PALB2", "CHEK2"], tableRow(s, "TAB_HRR_OTHER", "all"));
  const dtMonths = stage === "localized" ? P(s, "PROS_PSA_DT_LOCAL_MONTHS") : P(s, "PROS_PSA_DT_ADV_MONTHS");
  return {
    stage,
    histology: "adenocarcinoma",
    gleason,
    gg: gradeGroupFromGleason(gleason[0], gleason[1]),
    cT: t2,
    cN,
    regionalNodeCount,
    cM: metSites.length ? 1 : 0,
    psaAtDx: psa,
    metSites,
    boneLesions,
    boneBeyondAxial,
    visceralSites,
    highVolume: chaartedVolume({ boneLesions, boneBeyondAxial, visceral: visceralSites.length }) === "high",
    tumorBurden: stage === "localized" ? 1 : stage === "locallyAdvanced" ? 2 : stage === "node" ? 3 : 4 + boneLesions / 5,
    brca: brcaPos,
    genomics: {
      brcaGene: brcaPos ? rng.chance(P(s, "PROS_BRCA2_SHARE")) ? "BRCA2" : "BRCA1" : null,
      hrrOther: hrrOut === "なし" ? null : hrrOut,
      msiHigh: rng.chance(P(s, "PROS_EPI_MSI_PREV")),
      psmaExpression: rng.chance(P(s, "PROS_PSMA_LOW_P")) ? "low" : "high"
    },
    baselineTestosterone: Math.round(Math.min(900, Math.max(200, rng.normal(P(s, "PROS_TESTO_BASELINE_MEAN"), 120)))),
    psaDtDays: Math.max(60, rng.logNormalMedian(dtMonths * DAYS_PER_MONTH, 0.4))
  };
}
function sampleMetPattern(s, rng, visceralFactor) {
  const metSites = [];
  const cat = pickRow(rng, ["0", "1", "2-3", "4-9", "10+"], tableRow(s, "TAB_BONE_LESIONS_M1", "all"));
  const boneLesions = cat === "0" ? 0 : cat === "1" ? 1 : cat === "2-3" ? rng.int(2, 3) : cat === "4-9" ? rng.int(4, 9) : rng.int(10, 25);
  const boneBeyondAxial = boneLesions > 0 && rng.chance(P(s, boneLesions >= 4 ? "PROS_BONE_BEYOND_AXIAL_P_4PLUS" : "PROS_BONE_BEYOND_AXIAL_P_FEW"));
  if (boneLesions > 0) metSites.push("bone");
  const visceralSites = [];
  const visceral2 = rng.chance(Math.min(1, P(s, "PROS_EPI_VISCERAL_IN_M1") * visceralFactor));
  if (rng.chance(P(s, "PROS_DISTANT_NODE_IN_M1")) || boneLesions === 0 && !visceral2) metSites.push("node");
  if (visceral2) {
    visceralSites.push(rng.chance(0.6) ? "lung" : "liver");
    metSites.push("visceral");
  }
  return { metSites, boneLesions, boneBeyondAxial, visceralSites };
}
function validateTumor(h) {
  const e = [];
  if (gradeGroupFromGleason(h.gleason[0], h.gleason[1]) !== h.gg) e.push("Gleason と Grade Group が不一致");
  if (tIndex(h.cT) < 0) e.push(`不明なT: ${h.cT}`);
  if (h.cM === 1 !== h.metSites.length > 0) e.push("M と転移部位が不一致");
  if (h.boneLesions > 0 !== h.metSites.includes("bone")) e.push("骨転移個数と転移部位が不一致");
  if (h.visceralSites.length > 0 !== h.metSites.includes("visceral")) e.push("内臓転移と転移部位が不一致");
  if (h.boneBeyondAxial && h.boneLesions === 0) e.push("骨転移なしで椎体・骨盤以外の骨転移あり");
  if (h.cN === 1 !== h.regionalNodeCount > 0) e.push("N と所属リンパ節転移個数が不一致");
  if (h.metSites.length && h.highVolume !== (chaartedVolume({ boneLesions: h.boneLesions, boneBeyondAxial: h.boneBeyondAxial, visceral: h.visceralSites.length }) === "high")) e.push("High volume の判定が定義と不一致");
  if (!(h.psaAtDx > 0)) e.push("PSA が正でない");
  if (h.brca !== (h.genomics.brcaGene !== null)) e.push("BRCA と遺伝子名が不一致");
  return e;
}
const notTested = (note2) => ({ status: "notTested", value: null, day: null, note: note2 });
function emptyFindings() {
  return {
    psaDoublingTime: notTested(),
    piRads: notTested(),
    biopsy: notTested(),
    imaging: notTested(),
    pathology: notTested("手術を受けた場合のみ"),
    chaarted: notTested(),
    latitude: notTested(),
    testosterone: notTested(),
    hormoneStatus: notTested(),
    brca: notTested(),
    hrr: notTested(),
    msi: notTested(),
    psma: notTested("PSMA-PET の国内での扱いは要確認のため、このゲームでは実施しない"),
    ecog: notTested(),
    organ: notTested(),
    response: notTested(),
    radiographic: notTested()
  };
}
const resulted = (value, day, method, note2) => ({ status: "resulted", value, day, method, note: note2 });
const notApplicable = (note2) => ({ status: "notApplicable", value: null, day: null, note: note2 });
function performMri(s, rng) {
  const h = s.disease.hidden;
  const v2 = h.gg >= 2 ? rng.int(4, 5) : rng.int(3, 4);
  s.disease.known.findings.piRads = resulted(v2, s.day, "MRI（PI-RADS）");
  s.disease.known.piRads = v2;
  return v2;
}
function biopsyTaken(s) {
  s.disease.known.findings.biopsy = { status: "pending", value: null, day: s.day, method: "経会陰／経直腸生検（12本）" };
}
function resultBiopsy(s, rng, accurate) {
  const h = s.disease.hidden;
  const k2 = s.disease.known;
  let gg2 = h.gg;
  let gleason = [...h.gleason];
  if (!accurate && h.gg >= 2 && rng.chance(P(s, "DX_BIOPSY_UNDERGRADE_P"))) {
    gg2 = h.gg - 1;
    gleason = [...rng.pick(GLEASON_PATTERNS[gg2])];
  }
  const cores = 12;
  const positiveCores = Math.min(cores, Math.max(1, Math.round(h.gg * 1.6 + rng.int(0, 4))));
  k2.findings.biopsy = resulted({ cores, positiveCores, gleason, gg: gradeGroupFromGleason(gleason[0], gleason[1]) }, s.day, "生検病理");
}
function stagingTaken(s) {
  const f2 = s.disease.known.findings;
  f2.imaging = { status: "pending", value: null, day: s.day, method: "CT・骨シンチグラフィ" };
  f2.organ = { status: "pending", value: null, day: s.day, method: "血液検査" };
}
function performStaging(s, rng, accurate) {
  const h = s.disease.hidden;
  const k2 = s.disease.known;
  let ti2 = tIndex(h.cT);
  if (!accurate && ti2 > 0 && rng.chance(P(s, "DX_CLINICAL_UNDERSTAGE_P"))) ti2 = ti2 >= tIndex("T3a") ? tIndex("T2c") : ti2 - 1;
  const cT = T_ORDER[ti2];
  const nodeSens = P(s, "DX_CT_NODE_SENS");
  const cN = h.cN === 1 && (accurate || rng.chance(nodeSens)) ? "N1" : "N0";
  const boneSeen = h.boneLesions > 1 || h.boneLesions === 1 && (accurate || rng.chance(P(s, "DX_BONESCAN_SENS_SINGLE")));
  const boneLesions = boneSeen ? h.boneLesions : 0;
  const distantNodes = h.metSites.includes("node") && (accurate || boneSeen || h.visceralSites.length > 0 || rng.chance(nodeSens));
  const visceral2 = h.visceralSites.length;
  const m2 = mSubcategory({ distantNodes, boneLesions, visceral: visceral2 });
  const img = { method: "CT・骨シンチグラフィ", cT, cN, boneLesions, boneBeyondAxial: boneSeen && h.boneBeyondAxial, distantNodes, visceral: visceral2, m: m2 };
  k2.findings.imaging = resulted(img, s.day, img.method);
  k2.findings.organ = resulted({ ...s.patient.organ }, s.day, "血液検査");
  k2.findings.ecog = resulted(s.patient.ecog, s.day, "問診・診察");
}
function knownMetSites(img) {
  const out = [];
  if (img.boneLesions > 0) out.push("bone");
  if (img.distantNodes) out.push("node");
  if (img.visceral > 0) out.push("visceral");
  return out;
}
function deriveClassifications(s) {
  const k2 = s.disease.known;
  const f2 = k2.findings;
  const img = f2.imaging.value;
  const bx = f2.biopsy.value;
  if (!img || !bx) return;
  const cM = img.m === "M0" ? "M0" : "M1";
  const psa = k2.psaHistory.length ? k2.psaHistory[k2.psaHistory.length - 1].value : s.disease.hidden.psaAtDx;
  k2.risk = riskApplicable(img.cN, cM) ? riskGroup(bx.gg, psa, img.cT) : null;
  k2.riskSub = k2.risk === "intermediate" ? intermediateSubgroup(bx.gg, psa, img.cT, bx.positiveCores / bx.cores) : null;
  if (cM === "M1") {
    f2.chaarted = resulted(chaartedVolume({ boneLesions: img.boneLesions, boneBeyondAxial: img.boneBeyondAxial, visceral: img.visceral }), s.day, "画像所見から判定");
    f2.latitude = resulted(latitudeRisk({ gleasonSum: bx.gleason[0] + bx.gleason[1], boneLesions: img.boneLesions, visceral: img.visceral }), s.day, "画像・病理所見から判定");
  } else {
    f2.chaarted = notApplicable("遠隔転移がない場合は対象外");
    f2.latitude = notApplicable("遠隔転移がない場合は対象外");
  }
}
function syncLegacyKnown(s) {
  const k2 = s.disease.known;
  const bx = k2.findings.biopsy.value;
  const img = k2.findings.imaging.value;
  if (bx) {
    k2.gg = bx.gg;
    k2.gleason = formatGleason(bx.gleason);
    k2.positiveCores = `${bx.cores}本中${bx.positiveCores}本`;
  }
  if (img) {
    k2.cT = img.cT;
    k2.cN = img.cN;
    if (k2.cM !== "M1") k2.cM = img.m === "M0" ? "M0" : "M1";
    if (!k2.metsKnown.length) k2.metsKnown = knownMetSites(img);
    k2.stageLabel = stageLabel(k2.cT, k2.cN, k2.cM);
  }
  k2.piRads = k2.findings.piRads.value;
}
function recordMetastasisImaging(s) {
  const h = s.disease.hidden;
  const k2 = s.disease.known;
  const prev = k2.findings.imaging.value;
  const distantNodes = h.metSites.includes("node");
  const img = {
    method: "CT・骨シンチグラフィ",
    cT: (prev == null ? void 0 : prev.cT) ?? h.cT,
    cN: (prev == null ? void 0 : prev.cN) ?? (h.cN ? "N1" : "N0"),
    boneLesions: h.boneLesions,
    boneBeyondAxial: h.boneBeyondAxial,
    distantNodes,
    visceral: h.visceralSites.length,
    m: mSubcategory({ distantNodes, boneLesions: h.boneLesions, visceral: h.visceralSites.length })
  };
  k2.findings.imaging = resulted(img, s.day, img.method, "転移の評価");
  const f2 = k2.findings;
  f2.chaarted = resulted(chaartedVolume({ boneLesions: img.boneLesions, boneBeyondAxial: img.boneBeyondAxial, visceral: img.visceral }), s.day, "画像所見から判定");
  const bx = f2.biopsy.value;
  if (bx) f2.latitude = resulted(latitudeRisk({ gleasonSum: bx.gleason[0] + bx.gleason[1], boneLesions: img.boneLesions, visceral: img.visceral }), s.day, "画像・病理所見から判定");
  if (k2.diagnosisDay !== null && s.day - k2.diagnosisDay > 120) f2.latitude = { ...f2.latitude, note: "本来は新規診断の転移例の分類（再発後の適用は要確認）" };
}
function resultPathology(s, rng) {
  const h = s.disease.hidden;
  const k2 = s.disease.known;
  const pT = tIndex(h.cT) < tIndex("T3a") ? "T2" : h.cT;
  const marginP = pT === "T2" ? P(s, "PATH_MARGIN_POS_T2") : P(s, "PATH_MARGIN_POS_T3");
  const minRisk = P(s, "PATH_PLND_MIN_RISK");
  const doPlnd = k2.cN === "N1" || k2.risk !== null && k2.risk !== "low" || k2.risk === "low" && minRisk < 0;
  const examined = doPlnd ? Math.max(1, Math.round(rng.normal(P(s, "PATH_PLND_NODES_EXAMINED"), 4))) : 0;
  const positive = doPlnd ? Math.min(examined, h.regionalNodeCount) : 0;
  const pN = doPlnd ? positive > 0 ? "N1" : "N0" : "NX";
  const result = {
    pT,
    pN,
    nodesExamined: examined,
    nodesPositive: positive,
    margin: rng.chance(marginP) ? "positive" : "negative",
    gleason: [...h.gleason],
    gg: h.gg
  };
  k2.findings.pathology = resulted(result, s.day, "前立腺全摘標本", doPlnd ? void 0 : "リンパ節郭清なし（NX）");
  return result;
}
function updatePsaDoublingTime(s) {
  const k2 = s.disease.known;
  const xs = k2.psaHistory;
  let start = xs.length - 1;
  while (start > 0 && xs[start - 1].value < xs[start].value) start--;
  const run = xs.slice(start).filter((p2) => p2.value > 0);
  const min = P(s, "PROS_PSADT_MIN_MEASURES");
  if (run.length < 2) return;
  if (run.length < min) {
    k2.findings.psaDoublingTime = { status: "indeterminate", value: null, day: s.day, note: `連続して上昇した測定が${min}回未満のため計算できない` };
    return;
  }
  const n2 = run.length;
  const mx = run.reduce((a, p2) => a + p2.day, 0) / n2;
  const my = run.reduce((a, p2) => a + Math.log2(p2.value), 0) / n2;
  let num = 0, den = 0;
  for (const p2 of run) {
    num += (p2.day - mx) * (Math.log2(p2.value) - my);
    den += (p2.day - mx) ** 2;
  }
  const slope = den > 0 ? num / den : 0;
  if (slope <= 0) {
    k2.findings.psaDoublingTime = { status: "indeterminate", value: null, day: s.day, note: "PSAが上昇していない" };
    return;
  }
  const months2 = Math.round(1 / slope / 30.44 * 10) / 10;
  k2.findings.psaDoublingTime = resulted(months2, s.day, `直近${n2}回のPSAから計算`);
}
function measureTestosterone(s, rng) {
  const h = s.disease.hidden;
  const v2 = s.treatment.adtActive ? Math.max(3, Math.round(rng.normal(P(s, "PROS_TESTO_ON_ADT"), 8))) : h.baselineTestosterone;
  s.disease.known.findings.testosterone = resulted(v2, s.day, "血液検査", `去勢レベルの目安：${CASTRATE_TESTOSTERONE_NG_DL} ng/dL 未満（定義は要確認）`);
  return v2;
}
function evaluateHormoneStatus(s, radiographicProgression) {
  const k2 = s.disease.known;
  const adtStart = s.treatment.adtStartDay;
  if (adtStart === null) {
    k2.findings.hormoneStatus = notApplicable("ホルモン療法を受けていない");
    return null;
  }
  const t2 = k2.findings.testosterone.value;
  const castrate = t2 !== null && isCastrateLevel(t2);
  const series = k2.psaHistory.filter((p2) => p2.day >= adtStart).map((p2) => p2.value);
  const res = meetsCrpc({ castrate, psaSeries: series, radiographicProgression }) ? "resistant" : "sensitive";
  if (k2.findings.hormoneStatus.value !== "resistant") k2.findings.hormoneStatus = resulted(res, s.day, "テストステロン値とPSA推移から判定");
  return k2.findings.hormoneStatus.value;
}
function updateResponse(s) {
  const k2 = s.disease.known;
  if (!s.treatment.current && !s.treatment.adtActive) {
    k2.findings.response = notApplicable("治療中ではない");
    return;
  }
  const xs = k2.psaHistory;
  if (xs.length < 2) return;
  const [a, b] = [xs[xs.length - 2].value, xs[xs.length - 1].value];
  const v2 = b < a * 0.9 ? "responding" : b > a * 1.1 ? "progressing" : "stable";
  k2.findings.response = resulted(v2, s.day, "PSA推移（前回比）");
}
function performGeneticTest(s) {
  const h = s.disease.hidden;
  const k2 = s.disease.known;
  const g = h.genomics;
  k2.findings.brca = resulted(h.brca ? "positive" : "negative", s.day, "遺伝子検査", g.brcaGene ?? void 0);
  k2.findings.hrr = resulted(g.hrrOther ? "positive" : "negative", s.day, "遺伝子検査（BRCA以外のHRR関連遺伝子）", g.hrrOther ?? void 0);
  k2.findings.msi = resulted(g.msiHigh ? "msiHigh" : "mss", s.day, "MSI検査");
  k2.brcaTested = true;
  k2.brcaPositive = h.brca;
}
const years = (y2) => y2 * DAYS_PER_YEAR;
const months = (m2) => m2 * DAYS_PER_MONTH;
function emptyKnown() {
  return {
    findings: emptyFindings(),
    diagnosed: false,
    diagnosisDay: null,
    route: null,
    psaHistory: [],
    workup: null,
    gg: null,
    gleason: null,
    positiveCores: null,
    piRads: null,
    cT: null,
    cN: null,
    cM: null,
    stageLabel: null,
    risk: null,
    metsKnown: [],
    status: "none",
    brcaTested: false,
    brcaPositive: null,
    usedTreatments: [],
    awaitingDecision: null,
    secondOpinionDone: false,
    bcrKnownDay: null,
    metsKnownDay: null,
    crpcKnownDay: null,
    lastVisitPsa: null
  };
}
function generateHidden(s, rng, dxDay2, startDay, cfg) {
  const age2 = ageAt(s.patient.birthDay, dxDay2);
  let t2 = sampleTrueTumor(s, rng, age2, cfg);
  for (let i = 0; i < 20 && validateTumor(t2).length; i++) t2 = sampleTrueTumor(s, rng, age2, cfg);
  const errors = validateTumor(t2);
  if (errors.length) throw new Error(`患者生成で矛盾が解消できません: ${errors.join(" / ")}`);
  const { stage, psaDtDays, ...tumor } = t2;
  const status2 = stage === "localized" ? "localized" : stage === "locallyAdvanced" ? "locallyAdvanced" : stage === "node" ? "node" : "mhspc";
  const h = {
    ...tumor,
    status: status2,
    castrationResistant: false,
    onAdt: false,
    psa: { refDay: dxDay2, refValue: tumor.psaAtDx, dtDays: psaDtDays, floor: 0.3 },
    cured: false,
    next: null,
    cancerDeathDay: null,
    boneSymptomDay: null,
    metsOnsetDay: null,
    psaNadir: null,
    lastLocalTx: null,
    plannedDetectDay: dxDay2
  };
  const gg2 = h.gg, cT = h.cT, psa = h.psaAtDx;
  if (status2 === "mhspc") {
    h.metsOnsetDay = startDay - rng.int(30, 365);
    h.boneSymptomDay = Math.max(startDay + 60, Math.round(h.metsOnsetDay + rng.expMedian(months(P(s, "DX_METS_SYMPTOM_DELAY_MONTHS")))));
    const untreatedDeath = Math.max(dxDay2 + 365, Math.round(h.metsOnsetDay + rng.logNormalMedian(years(P(s, "PROS_UNTREATED_METS_DEATH_YEARS")), 0.5)));
    h.burden = { refDay: startDay, refB: (startDay - h.metsOnsetDay) / (untreatedDeath - h.metsOnsetDay), rate: 1 / (untreatedDeath - h.metsOnsetDay), g: 1 / (untreatedDeath - h.metsOnsetDay), lesionRefB: 0, psSteps: 0 };
    h.burden.lesionRefB = h.burden.refB;
    h.cancerDeathDay = untreatedDeath;
    h.plannedDetectDay = Math.min(dxDay2, h.boneSymptomDay);
  } else {
    scheduleNaturalMets(s, h, rng, dxDay2);
  }
  const metDetail = h.metSites.length ? `（骨転移${h.boneLesions}個${h.visceralSites.length ? "・内臓転移あり" : ""}）` : "";
  addHidden(s, `真の病態：${stage === "metastatic" ? "遠隔転移あり" : stage === "node" ? "リンパ節転移あり" : stage === "locallyAdvanced" ? "局所進行" : "限局性"}${metDetail}、Gleason ${formatGleason(h.gleason)}（Grade Group ${gg2}）、${cT}${h.cN ? `N1（${h.regionalNodeCount}個）` : "N0"}、PSA ${formatPsa(psa)}（診断相当時点）`, startDay);
  return h;
}
function scheduleNaturalMets(s, h, rng, from) {
  const risk = riskGroup(h.gg, h.psaAtDx, h.cT);
  const id2 = h.cN === 1 ? "PROS_NH_TTM_N1_YEARS" : risk === "low" ? "PROS_NH_TTM_LOW_YEARS" : risk === "intermediate" ? "PROS_NH_TTM_INT_YEARS" : "PROS_NH_TTM_HIGH_YEARS";
  const t2 = Math.max(120, rng.expMedian(years(P(s, id2))));
  h.next = { day: Math.round(from + t2), kind: "mets" };
}
function measurePsa(s) {
  const v2 = psaAt(s.disease.hidden, s.day);
  const rounded = Math.round(v2 * 100) / 100;
  s.disease.known.psaHistory.push({ day: s.day, value: rounded });
  s.disease.known.lastVisitPsa = rounded;
  return rounded;
}
function startWorkup(s, route) {
  const k2 = s.disease.known;
  if (k2.diagnosed || k2.workup) return;
  k2.route = route;
  k2.workup = { step: "psaRecheck", day: s.day + 14 };
  s.nextVisit = { day: s.day + 14, label: "泌尿器科：PSA再検査" };
  bookOneOff(s, P(s, "COST_WORKUP_TOTAL"), "精密検査", true);
}
function processWorkup(s, r2) {
  const k2 = s.disease.known;
  const h = s.disease.hidden;
  if (!k2.workup || s.day < k2.workup.day) return;
  const step = k2.workup.step;
  if (step === "psaRecheck") {
    const v2 = measurePsa(s);
    if (v2 < P(s, "DX_PSA_CUTOFF") && h.status !== "mhspc") {
      addLog(s, "exam", "PSA再検査", `再検査のPSAは ${formatPsa(v2)} ng/mL。「今回は基準値未満です。半年後にもう一度測りましょう」と言われた。`, { topics: ["psa"] });
      k2.workup = null;
      k2.route = null;
      h.plannedDetectDay = s.day + 180;
      s.nextVisit = { day: s.day + 180, label: "PSA再検査" };
      return;
    }
    addLog(s, "exam", "PSA再検査", `再検査のPSAは ${formatPsa(v2)} ng/mL。「念のためMRIで前立腺を詳しく見ましょう」`, { topics: ["psa", "mri"] });
    k2.workup = { step: "mri", day: s.day + 21 };
    s.nextVisit = { day: s.day + 21, label: "前立腺MRI" };
  } else if (step === "mri") {
    performMri(s, r2.med);
    addLog(s, "exam", "MRI検査", `狭い筒の中で30分ほどじっとしていた。結果は「がんの疑いがある部分があります（PI-RADS ${k2.piRads}）」。生検を勧められた。`, { topics: ["mri", "biopsy"] });
    k2.workup = { step: "biopsy", day: s.day + 14 };
    s.nextVisit = { day: s.day + 14, label: "前立腺生検（1泊入院）" };
  } else if (step === "biopsy") {
    biopsyTaken(s);
    addLog(s, "exam", "前立腺生検", "麻酔をして、前立腺に細い針を刺して組織を採った。しばらく尿や精液に血が混じった。結果は2週間後。", { topics: ["biopsy"] });
    adjust(s, { anxiety: 10 });
    k2.workup = { step: "pathology", day: s.day + 14 };
    s.nextVisit = { day: s.day + 14, label: "生検結果の説明" };
  } else if (step === "pathology") {
    resultBiopsy(s, r2.med, false);
    syncLegacyKnown(s);
    addLog(s, "exam", "生検の結果", `「採った組織からがん細胞が見つかりました」。前立腺がん（腺がん）、グリーソンスコア ${k2.gleason}、陽性 ${k2.positiveCores}。頭が真っ白になり、その後の説明はあまり覚えていない。`, { important: true, topics: ["gleason"] });
    adjust(s, { anxiety: 25, fear: 20, hope: -10 });
    k2.workup = { step: "staging", day: s.day + 14 };
    s.nextVisit = { day: s.day + 14, label: "CT・骨シンチグラフィ" };
  } else if (step === "staging") {
    stagingTaken(s);
    addLog(s, "exam", "病期診断", "CTと骨シンチグラフィで、ほかの場所に広がっていないか調べた。血液検査で腎臓・肝臓の働きや貧血の有無も確認した。結果は次回の説明で。", { topics: ["stage"] });
    k2.workup = { step: "explanation", day: s.day + 7 };
    s.nextVisit = { day: s.day + 7, label: "診断結果と治療方針の説明" };
  } else if (step === "explanation") {
    finalizeDiagnosis(s, r2.med);
  }
}
function finalizeDiagnosis(s, rng) {
  const k2 = s.disease.known;
  const h = s.disease.hidden;
  const accurate = s.flags.presetExact === true;
  if (k2.findings.piRads.status === "notTested") performMri(s, rng);
  if (k2.findings.biopsy.status !== "resulted") resultBiopsy(s, rng, accurate);
  if (k2.findings.imaging.status !== "resulted") performStaging(s, rng, accurate);
  k2.workup = null;
  k2.diagnosed = true;
  k2.diagnosisDay = s.day;
  if (!k2.psaHistory.length) k2.psaHistory.push({ day: s.day, value: Math.round(psaAt(h, s.day) * 100) / 100 });
  deriveClassifications(s);
  syncLegacyKnown(s);
  const metastatic = k2.cM === "M1";
  if (metastatic) k2.metsKnownDay = s.day;
  k2.status = metastatic ? "mhspc" : k2.cN === "N1" ? "node" : (k2.cT ?? "").startsWith("T3") || k2.cT === "T4" ? "locallyAdvanced" : "localized";
  k2.awaitingDecision = metastatic ? "mhspc" : "initial";
  s.nextVisit = null;
  s.queue.push("dx_explanation");
}
function tickProstate(s, r2, prevDay) {
  const h = s.disease.hidden;
  const k2 = s.disease.known;
  if (h.next && s.day >= h.next.day) {
    const kind = h.next.kind;
    h.next = null;
    applyTransition(s, r2, kind);
  }
  if (typeof s.flags.asReclassDay === "number" && s.day >= s.flags.asReclassDay) {
    delete s.flags.asReclassDay;
    if (k2.status === "surveillance") {
      h.gg = Math.min(5, Math.max(h.gg + 1, 2));
      h.gleason = [...r2.med.pick(GLEASON_PATTERNS[h.gg])];
      s.flags.asReclassified = true;
      addHidden(s, `監視療法中にがんの性質が変化（Grade Group ${h.gg}）`);
    }
  }
  if (typeof s.flags.adtUntil === "number" && s.day >= s.flags.adtUntil) {
    delete s.flags.adtUntil;
    stopAdt(s);
    syncBurden(s);
    resolveOngoingSymptoms(s, "ホルモン療法", r2.med);
    addLog(s, "treatmentStart", "ホルモン療法の終了", "予定していたホルモン療法の注射が終わった。ほてりは少しずつ落ち着くと言われた。");
  }
  if (typeof s.flags.rtCourseEnd === "number" && s.day >= s.flags.rtCourseEnd) {
    delete s.flags.rtCourseEnd;
    addLog(s, "treatmentStart", "照射の終了", "最後の照射を終えた。スタッフに「お疲れさまでした」と声をかけられた。", { important: true });
  }
  if (typeof s.flags.chemoUntil === "number" && s.day >= s.flags.chemoUntil) {
    delete s.flags.chemoUntil;
    resolveOngoingSymptoms(s, "抗がん剤", r2.med);
    const cur2 = s.treatment.current;
    if (cur2 && cur2.id === "mhspc_triplet") cur2.monthlyCost = P(s, "COST_ARPI_MONTH");
    addLog(s, "treatmentStart", "抗がん剤の終了", "予定していた抗がん剤の点滴が終わった。飲み薬とホルモン療法は続ける。");
  }
  const cur = s.treatment.current;
  if (cur && cur.plannedEndDay !== null && s.day >= cur.plannedEndDay) {
    endCurrentTreatment(s, "予定どおり終了");
    if (cur.line === "curative" || cur.line === "salvage") {
      s.nextVisit = { day: s.day + 90, label: "治療後の定期受診（PSA）" };
      s.flags.curativeEndDay = s.day;
      s.queue.push("work_return");
    }
    if (cur.line === "mCRPC") addLog(s, "treatmentStart", "治療コースの終了", `${cur.name}の予定回数を終えた。ホルモン療法は続けながら経過を見る。`);
  }
  tickBurden(s, r2.med);
  if (h.boneSymptomDay !== null && s.day >= h.boneSymptomDay) {
    h.boneSymptomDay = null;
    if (!k2.diagnosed) {
      s.queue.push("pre_bone_pain");
    } else {
      addDiseaseSymptom(s, "bone_pain", "骨の痛み", "腰や背中が重く痛む。夜、寝返りを打つのもつらい。", 2);
      if (!s.treatment.adtActive && !s.treatment.current && r2.med.chance(P(s, "PROS_UNTREATED_SYMPTOM_PS_WORSEN_P"))) {
        s.patient.ecog = Math.min(4, s.patient.ecog + 1);
        addHidden(s, "無治療の時期に骨転移の症状が出現し、全身状態（PS）が1段階低下");
      }
      if (k2.metsKnown.length === 0) {
        detectMetastasis(s, "痛みの原因を調べるための画像検査");
      } else {
        s.queue.push("met_bone_pain");
      }
    }
  }
  processWorkup(s, r2);
  if (!k2.diagnosed && !k2.workup && h.plannedDetectDay !== null && s.day >= h.plannedDetectDay) {
    h.plannedDetectDay = null;
    s.queue.push(h.status === "localized" && r2.life.chance(0.3) ? "pre_luts" : "pre_health_check");
  }
  if (typeof s.flags.nextImagingDay === "number" && s.day >= s.flags.nextImagingDay) followupImaging(s, r2);
  tickSre(s, r2, prevDay);
  if (s.nextVisit && s.day >= s.nextVisit.day && k2.diagnosed) {
    doVisit(s, r2);
  }
  if (typeof s.flags.pathologyDay === "number" && s.day >= s.flags.pathologyDay) {
    delete s.flags.pathologyDay;
    reportPathology(s, r2);
  }
  if (typeof s.flags.secondOpinionDay === "number" && s.day >= s.flags.secondOpinionDay) {
    delete s.flags.secondOpinionDay;
    s.queue.push("second_opinion_result");
  }
}
function reportPathology(s, r2) {
  const k2 = s.disease.known;
  const bx = k2.findings.biopsy.value;
  const p2 = resultPathology(s, r2.med);
  const upgraded = bx && p2.gg > bx.gg;
  const nodeText = p2.pN === "NX" ? "リンパ節は取っていない" : p2.pN === "N1" ? `取ったリンパ節${p2.nodesExamined}個のうち${p2.nodesPositive}個にがんがあった` : `取ったリンパ節${p2.nodesExamined}個にがんはなかった`;
  addLog(
    s,
    "exam",
    "手術の病理結果",
    `摘出した前立腺を詳しく調べた結果の説明を受けた。病理病期 p${p2.pT}${p2.pN}、グリーソンスコア ${formatGleason(p2.gleason)}、切除断端${p2.margin === "positive" ? "陽性（切り口にがんが接している）" : "陰性"}。${nodeText}。${upgraded ? "生検の時より悪性度が高い部分があった。" : ""}${p2.margin === "positive" || p2.pN === "N1" || p2.pT !== "T2" ? "「再発に注意して、PSAを定期的に測っていきましょう」" : "「予定どおりの手術でした」"}`,
    { important: p2.margin === "positive" || p2.pN === "N1", topics: ["pathology"] }
  );
  if (p2.margin === "positive" || p2.pT !== "T2" || p2.pN === "N1") s.queue.push("postop_decision");
}
function applyTransition(s, r2, kind) {
  const h = s.disease.hidden;
  if (kind === "bcr") {
    h.status = "bcr";
    const base2 = h.lastLocalTx === "rt" ? (h.psaNadir ?? 0.5) + P(s, "DX_BCR_RT_NADIR_PLUS") * 0.5 : 0.1;
    setPsa(h, s.day, base2, Math.max(90, r2.med.logNormalMedian(months(P(s, "PROS_PSA_DT_ADV_MONTHS")), 0.4)), 0.01);
    const t2 = Math.max(180, r2.med.logNormalMedian(years(P(s, "PROS_BCR_TO_METS_YEARS")), 0.6));
    h.next = { day: Math.round(s.day + t2), kind: "mets" };
    addHidden(s, `生化学的再発が始まった（画像では見えない微小病変）。転移は約${(t2 / DAYS_PER_YEAR).toFixed(1)}年後に予定`);
  } else if (kind === "mets") {
    const m2 = sampleMetPattern(s, r2.med, 0.5);
    if (m2.boneLesions === 0) {
      m2.boneLesions = 1;
      m2.metSites = ["bone", ...m2.metSites.filter((x2) => x2 !== "bone")];
    }
    h.metSites = m2.metSites;
    h.boneLesions = m2.boneLesions;
    h.boneBeyondAxial = m2.boneBeyondAxial;
    h.visceralSites = m2.visceralSites;
    h.cM = 1;
    h.highVolume = chaartedVolume({ boneLesions: h.boneLesions, boneBeyondAxial: h.boneBeyondAxial, visceral: h.visceralSites.length }) === "high";
    h.metsOnsetDay = s.day;
    h.status = h.castrationResistant ? "mcrpc" : "mhspc";
    const cur = psaAt(h, s.day);
    setPsa(h, s.day, Math.max(cur, 1), Math.max(45, r2.med.logNormalMedian(months(h.castrationResistant ? P(s, "PROS_PSA_DT_CRPC_MONTHS") : P(s, "PROS_PSA_DT_ADV_MONTHS")), 0.4)), 0.05);
    h.boneSymptomDay = Math.round(s.day + Math.max(30, r2.med.expMedian(months(P(s, "DX_METS_SYMPTOM_DELAY_MONTHS")))));
    if (!s.treatment.adtActive || h.castrationResistant) {
      const median = h.castrationResistant ? P(s, "PROS_MCRPC_BSC_SURVIVAL_MONTHS") * 1.5 : P(s, "PROS_UNTREATED_METS_DEATH_YEARS") * 12;
      const t2 = Math.max(120, r2.med.logNormalMedian(months(median), 0.5));
      initBurden(s, s.day, h.castrationResistant ? 1 / (t2 * P(s, "PROS_BURDEN_CRPC_GROWTH_FACTOR")) : P(s, "PROS_BURDEN_METACHRONOUS_FACTOR") / t2);
    } else {
      initBurden(s, s.day, P(s, "PROS_BURDEN_METACHRONOUS_FACTOR") / years(P(s, "PROS_UNTREATED_METS_DEATH_YEARS")));
    }
    addHidden(s, `遠隔転移が出現（${h.metSites.map((m22) => MET_LABEL[m22]).join("・")}）。まだ見つかっていない`);
  } else if (kind === "castrationResistance") {
    h.castrationResistant = true;
    h.status = h.metSites.length ? "mcrpc" : "nmcrpc";
    setPsa(h, s.day, Math.max(psaAt(h, s.day), h.psa.floor), Math.max(45, r2.med.logNormalMedian(months(P(s, "PROS_PSA_DT_CRPC_MONTHS")), 0.4)), 0.05);
    if (h.status === "nmcrpc") {
      const t2 = Math.max(90, r2.med.logNormalMedian(years(P(s, "PROS_NMCRPC_TTM_ADT_YEARS")), 0.6));
      h.next = { day: Math.round(s.day + t2), kind: "mets" };
    } else {
      syncBurden(s);
      h.radiographicProgressionDay = Math.round(s.day + psaLeadDays(s, r2.med));
    }
    addHidden(s, `去勢抵抗性になった（${h.status === "mcrpc" ? "mCRPC" : "nmCRPC"}）。ホルモン療法の効果が弱まりつつある`);
  } else if (kind === "lineProgression") {
    const type = sampleProgressionType(s, r2.med);
    h.progressionType = type;
    if (type !== "radiographic") setPsa(h, s.day, Math.max(psaAt(h, s.day), 1), Math.max(30, r2.med.logNormalMedian(months(P(s, "PROS_PSA_DT_CRPC_MONTHS")), 0.4)), 0.5);
    h.radiographicProgressionDay = type === "psaFirst" ? Math.round(s.day + psaLeadDays(s, r2.med)) : s.day;
    if (h.boneLesions > 0) h.boneLesions += r2.med.int(1, 3);
    if (type === "clinical") {
      s.flags.lineFailed = true;
      s.flags.lineFailedHow = "clinical";
      if (h.metSites.includes("bone")) addDiseaseSymptom(s, "bone_pain", "骨の痛み", "腰や背中が重く痛む。夜、寝返りを打つのもつらい。", 2);
      else addDiseaseSymptom(s, "cachexia", "食欲の低下", "食事の量が減り、体重が少しずつ落ちてきた。", 2);
    }
    if (r2.med.chance(P(s, "PROS_MCRPC_PS_WORSEN_P"))) s.patient.ecog = Math.min(4, s.patient.ecog + 1);
    if (r2.med.chance(P(s, "PROS_MCRPC_RAPID_DECLINE_P"))) {
      s.flags.rapidDecline = true;
      s.patient.ecog = Math.max(3, s.patient.ecog);
    }
    syncBurden(s);
    addHidden(s, `現在の治療に対して病勢が進行（${{ psaFirst: "PSAが先に上昇", radiographic: "画像のみで進行", clinical: "症状を伴う進行" }[type]}）${s.flags.rapidDecline ? "（全身状態が急速に悪化）" : ""}`);
  }
}
function detectMetastasis(s, how) {
  const h = s.disease.hidden;
  const k2 = s.disease.known;
  k2.metsKnown = [...h.metSites];
  k2.metsKnownDay = s.day;
  k2.cM = "M1";
  recordMetastasisImaging(s);
  endCurrentTreatmentIfCurative(s);
  if (h.castrationResistant) {
    k2.status = "mcrpc";
    k2.crpcKnownDay = k2.crpcKnownDay ?? s.day;
    k2.awaitingDecision = "mcrpc";
  } else {
    k2.status = "mhspc";
    k2.awaitingDecision = "mhspc";
  }
  s.flags.metsFoundHow = how;
  s.queue.push("met_found");
  s.nextVisit = null;
}
function endCurrentTreatmentIfCurative(s) {
  const cur = s.treatment.current;
  if (cur && cur.line !== "mHSPC" && cur.line !== "mCRPC") endCurrentTreatment(s, "病状の変化");
}
function doVisit(s, r2) {
  var _a, _b;
  const h = s.disease.hidden;
  const k2 = s.disease.known;
  const label = ((_a = s.nextVisit) == null ? void 0 : _a.label) ?? "受診";
  s.nextVisit = null;
  if (k2.awaitingDecision) return;
  if (k2.status === "none" || k2.status === "localized" || k2.status === "locallyAdvanced" || k2.status === "node") return;
  if (k2.status === "bsc") {
    addLog(s, "palliative", label, r2.life.pick(["痛みや眠りの具合を相談し、薬を少し調整してもらった。", "看護師と、家での過ごし方について話した。", "「今いちばん困っていることは何ですか」と聞かれ、少し考えてから答えた。"]));
    s.nextVisit = { day: s.day + 28, label: "緩和ケア外来" };
    return;
  }
  const v2 = measurePsa(s);
  updatePsaDoublingTime(s);
  updateResponse(s);
  if (k2.findings.ecog.value !== s.patient.ecog) k2.findings.ecog = { status: "resulted", value: s.patient.ecog, day: s.day, method: "問診・診察" };
  const imagingPsa = P(s, "DX_IMAGING_DETECT_PSA");
  const interval = visitInterval(s);
  const psaText = `PSA ${formatPsa(v2)} ng/mL`;
  if (h.metSites.length > 0 && k2.metsKnown.length === 0 && v2 >= imagingPsa) {
    addLog(s, "exam", label, `${psaText}。PSAの上昇が続くため、画像検査を受けた。`);
    detectMetastasis(s, "PSA上昇に伴う画像検査");
    return;
  }
  switch (k2.status) {
    case "surveillance":
      if (s.flags.asReclassified) {
        delete s.flags.asReclassified;
        const prevBx = k2.findings.biopsy.value;
        k2.findings.biopsy = { status: "resulted", value: { cores: 12, positiveCores: Math.max((prevBx == null ? void 0 : prevBx.positiveCores) ?? 1, 2), gleason: [...h.gleason], gg: h.gg }, day: s.day, method: "再生検（監視療法）" };
        syncLegacyKnown(s);
        k2.risk = riskGroup(h.gg, v2, k2.cT ?? h.cT);
        k2.riskSub = k2.risk === "intermediate" ? intermediateSubgroup(h.gg, v2, k2.cT ?? h.cT, null) : null;
        addLog(s, "exam", "再生検の結果", `${psaText}。再生検でグリーソンスコア ${k2.gleason} の部分が見つかった。「治療を考える時期かもしれません」`, { important: true, topics: ["gleason", "tx_as"] });
        k2.status = "localized";
        k2.awaitingDecision = "initial";
        s.queue.push("tx_select");
        return;
      }
      addLog(s, "exam", label, `${psaText}。「大きな変化はありません。このまま監視を続けましょう」`);
      break;
    case "postCurative": {
      const local = [...s.treatment.history].reverse().find((t2) => t2.line === "curative" || t2.line === "salvage");
      const post = k2.psaHistory.filter((p2) => p2.day > ((local == null ? void 0 : local.startDay) ?? 0));
      const afterRp = h.lastLocalTx === "rp";
      let bcr = false;
      if (afterRp) {
        const thr = P(s, "DX_BCR_RP_THRESHOLD");
        if (v2 >= thr && s.flags.bcrRecheck) bcr = true;
        else if (v2 >= thr) {
          s.flags.bcrRecheck = true;
          addLog(s, "exam", label, `${psaText}。「わずかに上がっています。1か月後にもう一度測って確かめましょう」`, { topics: ["bcr"] });
          s.nextVisit = { day: s.day + 30, label: "PSA再検査" };
          return;
        } else delete s.flags.bcrRecheck;
      } else {
        const nadir = post.length > 1 ? Math.min(...post.slice(0, -1).map((p2) => p2.value)) : v2;
        bcr = v2 >= nadir + P(s, "DX_BCR_RT_NADIR_PLUS");
      }
      if (bcr) {
        delete s.flags.bcrRecheck;
        k2.status = "bcr";
        k2.bcrKnownDay = s.day;
        k2.awaitingDecision = "salvage";
        addLog(s, "recurrence", label, `${psaText}。${afterRp ? "再検査でも上がっていた。" : "治療後のいちばん低い値から、はっきり上がっている。"}`, { important: true });
        s.queue.push("rec_bcr");
        return;
      }
      addLog(s, "exam", label, `${psaText}。「順調です」と言われ、帰り道の足取りが少し軽かった。`);
      break;
    }
    case "bcrAdt":
    case "m0Adt":
      if (crpcDetected(s, r2)) {
        k2.status = "nmcrpc";
        k2.crpcKnownDay = s.day;
        k2.awaitingDecision = "nmcrpc";
        addLog(s, "recurrence", label, `${psaText}。ホルモン療法を続けているのに、PSAが上がってきた。画像では転移は見つからなかった。`, { important: true });
        s.queue.push("crpc_found");
        return;
      }
      addLog(s, "exam", label, `${psaText}。注射を続ける。`);
      break;
    case "mhspc":
      if (crpcDetected(s, r2)) {
        declareMcrpc(s, r2, label, `${psaText}。「今の治療の効き目が弱くなってきたようです」`);
        return;
      }
      addLog(s, "exam", label, `${psaText}。治療を続ける。`);
      break;
    case "mcrpc":
      if (s.flags.lineFailed) {
        s.flags.lineFailed = false;
        endCurrentTreatment(s, "病勢進行");
        resolveOngoingSymptoms(s, "抗がん剤", r2.med);
        k2.awaitingDecision = s.flags.rapidDecline ? "mcrpcRapid" : "mcrpc";
        const how = s.flags.lineFailedHow === "clinical" ? "症状が強くなり、検査で、がんが再び大きくなっていることが分かった。" : "画像検査で、がんが再び大きくなっていることが分かった。";
        delete s.flags.lineFailedHow;
        addLog(s, "recurrence", label, `${psaText}。${how}`, { important: true });
        s.queue.push("tx_select");
        return;
      }
      if (k2.findings.response.value === "progressing" && k2.psaHistory.length >= 3) {
        addLog(s, "exam", label, `${psaText}。PSAは上がってきているが、画像で進行が確認されるまでは今の治療を続ける（PSAの上昇だけでは治療を変えないことが多い）。`, { topics: ["imagingFollowup"] });
        break;
      }
      addLog(s, "exam", label, `${psaText}。治療を続ける。`);
      break;
    case "nmcrpc": {
      const prev = ((_b = k2.psaHistory[k2.psaHistory.length - 2]) == null ? void 0 : _b.value) ?? v2;
      addLog(s, "exam", label, v2 > prev * 1.2 ? `${psaText}。少しずつ上がっている。画像では転移はまだ見つかっていない。` : `${psaText}。大きな変化はない。`);
      break;
    }
    case "watchful":
    case "untreated":
    case "bcr":
      addLog(s, "exam", label, `${psaText}。今のところ大きな症状はない。`);
      break;
    default:
      addLog(s, "exam", label, `${psaText}。`);
  }
  queueEffectReview(s);
  s.nextVisit = { day: s.day + interval, label: visitLabel(s) };
}
const EFFECT_REVIEW_AFTER_DAYS = 60;
function queueEffectReview(s) {
  const k2 = s.disease.known;
  if (!["postCurative", "bcrAdt", "m0Adt", "mhspc", "nmcrpc", "mcrpc", "surveillance"].includes(k2.status)) return;
  const cur = s.treatment.current ?? [...s.treatment.history].reverse().find((t2) => t2.line === "curative" || t2.line === "salvage");
  if (!cur) return;
  const key = `${cur.id}@${cur.startDay}`;
  if (s.flags.effectReviewed === key || s.day - cur.startDay < EFFECT_REVIEW_AFTER_DAYS) return;
  s.flags.effectReviewed = key;
  s.queue.push("tx_effect_review");
}
function declareMcrpc(s, r2, label, text) {
  const k2 = s.disease.known;
  k2.status = "mcrpc";
  k2.crpcKnownDay = s.day;
  k2.awaitingDecision = "mcrpc";
  endCurrentTreatment(s, "効果減弱");
  resolveOngoingSymptoms(s, "ホルモン療法", r2.med);
  addLog(s, "recurrence", label, text, { important: true });
  s.queue.push("crpc_found");
}
function followupImaging(s, r2) {
  var _a, _b;
  const h = s.disease.hidden;
  const k2 = s.disease.known;
  delete s.flags.nextImagingDay;
  if (!k2.diagnosed || k2.status === "bsc" || k2.awaitingDecision) return;
  const label = "定期の画像検査（CT・骨シンチ）";
  const setting = s.flags.imagingSetting;
  if (h.metSites.length > 0 && k2.metsKnown.length === 0) {
    addLog(s, "exam", label, "定期の画像検査で、新しい影が見つかった。", { topics: ["imagingFollowup"] });
    detectMetastasis(s, "定期の画像検査");
    return;
  }
  const progressed = h.radiographicProgressionDay != null && s.day >= h.radiographicProgressionDay;
  const rad = (v2) => {
    k2.findings.radiographic = { status: "resulted", value: v2, day: s.day, method: "CT・骨シンチグラフィ" };
  };
  if (progressed) {
    rad("progression");
    recordMetastasisImaging(s);
    if (k2.status === "mcrpc" && !s.flags.lineFailed) {
      s.flags.lineFailed = true;
      addLog(s, "exam", label, "画像で、骨や他の場所の病変が増えていることが分かった。次の受診で今後の治療を相談することになった。", { important: true, topics: ["imagingFollowup"] });
      s.nextVisit = { day: s.day + 7, label: "診察（画像検査の結果）" };
      return;
    }
    if (k2.status === "mhspc" && s.treatment.adtActive) {
      measureTestosterone(s, r2.med);
      if (evaluateHormoneStatus(s, true) === "resistant") {
        declareMcrpc(s, r2, label, "画像で病変が増えていた。テストステロンは十分に下がっているため、ホルモン療法が効きにくい状態（去勢抵抗性）と判断された。");
        return;
      }
    }
  } else {
    rad(k2.findings.response.value === "responding" || ((_a = h.lineResponse) == null ? void 0 : _a.psa) === "deep" && setting !== "nmcrpc" ? "response" : "stable");
    addLog(s, "exam", label, ((_b = k2.findings.radiographic) == null ? void 0 : _b.value) === "response" ? "画像では病変が小さくなっていた。" : "画像では大きな変化はなかった。", { topics: ["imagingFollowup"] });
  }
  if (setting) scheduleImaging(s, setting);
}
function tickSre(s, r2, prevDay) {
  const k2 = s.disease.known;
  if (!k2.diagnosed || !k2.metsKnown.includes("bone") || s.pending) return;
  const p2 = sreProbability(s, s.day - prevDay);
  if (p2 <= 0 || !r2.med.chance(p2)) return;
  const type = sampleSreType(s, r2.med);
  if (type === "rt") addDiseaseSymptom(s, "bone_pain", "骨の痛み", "骨の痛みが強くなってきた。痛み止めを飲んでも、夜に目が覚める。", 2);
  s.queue.push(type === "fracture" ? "sre_fracture" : type === "scc" ? "sre_scc" : "met_bone_pain");
  addHidden(s, `骨関連事象が発生（${{ fracture: "病的骨折", scc: "脊髄圧迫", rt: "痛みの増強" }[type]}）`);
}
function crpcDetected(s, r2) {
  if (!s.treatment.adtActive) return false;
  measureTestosterone(s, r2.med);
  return evaluateHormoneStatus(s, false) === "resistant";
}
function visitInterval(s) {
  const k2 = s.disease.known;
  switch (k2.status) {
    case "surveillance":
      return 180;
    case "watchful":
    case "untreated":
      return 180;
    case "postCurative": {
      const since = s.day - (s.flags.curativeEndDay ?? s.day);
      return since < 730 ? 91 : since < 1826 ? 182 : 365;
    }
    case "bcr":
    case "bcrAdt":
    case "m0Adt":
    case "nmcrpc":
      return 91;
    case "mhspc":
      return 61;
    case "mcrpc":
      return 28;
    case "bsc":
      return 28;
    default:
      return 91;
  }
}
function visitLabel(s) {
  const k2 = s.disease.known;
  if (k2.status === "bsc") return "緩和ケア外来";
  if (k2.status === "surveillance") return "PSA検査（監視療法）";
  if (k2.status === "postCurative") return "定期受診（PSA）";
  return "診察・PSA検査";
}
function scheduledDays(s) {
  var _a;
  const h = s.disease.hidden;
  const k2 = s.disease.known;
  const out = [];
  if (h.next) out.push(h.next.day);
  if (h.boneSymptomDay !== null) out.push(h.boneSymptomDay);
  if (h.cancerDeathDay !== null) {
    out.push(h.cancerDeathDay);
    out.push(h.cancerDeathDay - P(null, "PROS_TERMINAL_WINDOW_DAYS"));
  }
  if (!k2.diagnosed && h.plannedDetectDay !== null) out.push(h.plannedDetectDay);
  if (k2.workup) out.push(k2.workup.day);
  if (s.nextVisit) out.push(s.nextVisit.day);
  for (const f2 of ["nextImagingDay", "pathologyDay", "asReclassDay", "adtUntil", "rtCourseEnd", "chemoUntil", "secondOpinionDay"]) {
    if (typeof s.flags[f2] === "number") out.push(s.flags[f2]);
  }
  if (((_a = s.treatment.current) == null ? void 0 : _a.plannedEndDay) != null) out.push(s.treatment.current.plannedEndDay);
  return out;
}
const K$1 = (s) => s.disease.known;
const H$1 = (s) => s.disease.hidden;
const DRUG_LINES = ["mHSPC", "nmCRPC", "mCRPC"];
function discontinueOptions(s) {
  const cur = s.treatment.current;
  if (!cur) return { reduce: false, hold: false, change: false, stop: null };
  const drug = DRUG_LINES.some((l2) => cur.line.startsWith(l2));
  const metastatic = K$1(s).metsKnown.length > 0;
  let stop = null;
  if (metastatic && (cur.line.startsWith("mHSPC") || cur.line.startsWith("mCRPC"))) stop = "bsc";
  else if (cur.id === "bcr_adt") stop = "adtOffBcr";
  else if (cur.id === "nmcrpc_arpi") stop = "arpiOffNmcrpc";
  else if (cur.line === "curative" && typeof s.flags.adtUntil === "number") stop = "adtShorten";
  return {
    reduce: drug && cur.id !== "mhspc_adt" && cur.id !== "mcrpc_ra",
    hold: drug || cur.id === "bcr_adt",
    change: cur.line.startsWith("mCRPC"),
    stop
  };
}
function applyReduce(s) {
  for (const x2 of s.symptoms) if (x2.endDay === null || x2.endDay > s.day) x2.grade = Math.min(x2.grade, 1);
  s.flags.doseReducedByChoice = s.day;
  addHidden(s, `本人の希望と相談で減量。効果の係数 ${P(s, "PROS_DOSE_REDUCTION_EFFECT_FACTOR")}（未検証の仮定）`);
  return "次の回から薬の量を減らした。数週間で、だるさが少し軽くなった。";
}
function applyHold(s) {
  for (const x2 of s.symptoms) if (x2.endDay !== null && x2.endDay > s.day) x2.endDay = Math.min(x2.endDay, s.day + 21);
  s.flags.holdByChoice = s.day;
  addHidden(s, `本人の希望と相談で3〜4週間の休薬。効果の係数 ${P(s, "PROS_TREATMENT_HOLD_EFFECT_FACTOR")}（未検証の仮定）`);
  return "3〜4週間、薬を休むことにした。体が少し楽になり、次の受診で再開を相談することになった。";
}
function applyChange(s, r2) {
  var _a;
  endCurrentTreatment(s, "副作用と生活を考えて変更（本人の希望）");
  resolveOngoingSymptoms(s, "抗がん剤", r2.med);
  resolveOngoingSymptoms(s, "エンザルタミド", r2.med);
  const h = H$1(s);
  if (((_a = h.next) == null ? void 0 : _a.kind) === "lineProgression") h.next.day = Math.min(h.next.day, s.day + r2.med.int(60, 150));
  K$1(s).awaitingDecision = "mcrpc";
  s.queue.push("tx_select");
  return "この治療は区切りをつけ、別の治療について話を聞くことにした。";
}
function applyStop(s, r2) {
  const kind = discontinueOptions(s).stop;
  const h = H$1(s);
  s.flags.stoppedByChoice = s.day;
  if (kind === "bsc") {
    if (!h.castrationResistant) {
      stopAdt(s);
      h.onAdt = false;
      resolveOngoingSymptoms(s, "ホルモン療法", r2.med);
      if (!h.burden) h.cancerDeathDay = null;
    }
    treatmentById("bsc").start(s, r2);
    resolveOngoingSymptoms(s, "エンザルタミド", r2.med);
    s.queue.push("palliative_intro", "supportive_after_stop");
    return h.castrationResistant ? "がんを抑える薬はやめ、痛みやつらさを和らげる治療と生活の支えに力を注ぐことにした。ホルモン注射は、主治医と相談して続けることにした（去勢抵抗性の時期は続けるのが一般的）。" : "ホルモン療法を含め、がんを抑える治療はやめることにした。痛みやつらさを和らげる治療と、生活の支えは続く。";
  }
  if (kind === "adtOffBcr") {
    endCurrentTreatment(s, "本人の希望で中止（PSAを見ながら経過観察）");
    stopAdt(s);
    h.onAdt = false;
    resolveOngoingSymptoms(s, "ホルモン療法", r2.med);
    h.status = h.castrationResistant ? h.status : "bcr";
    syncBurden(s);
    if (!h.castrationResistant) {
      setPsa(h, s.day, Math.max(psaAt(h, s.day), 0.05), Math.max(90, r2.med.logNormalMedian(P(s, "PROS_PSA_DT_ADV_MONTHS") * DAYS_PER_MONTH, 0.4)), 0.01);
      const t2 = Math.max(180, r2.med.logNormalMedian(P(s, "PROS_BCR_TO_METS_YEARS") * DAYS_PER_YEAR, 0.6));
      h.next = { day: Math.round(s.day + t2), kind: "mets" };
      addHidden(s, `ADTを中止（本人の希望）。PSAは再び上昇へ。転移は約${(t2 / DAYS_PER_YEAR).toFixed(1)}年後に予定（ADT期間の効果は簡略化のため繰り越さない）`);
    }
    K$1(s).status = "bcr";
    s.nextVisit = { day: s.day + 90, label: "PSA検査" };
    return "ホルモン療法をやめ、PSAを見ながら経過を見ることにした。必要になれば、また再開を相談できる。ほてりや疲れは、数か月かけて和らいでいくと説明を受けた。";
  }
  if (kind === "arpiOffNmcrpc") {
    endCurrentTreatment(s, "本人の希望で新規ホルモン薬を中止（ADTは継続）");
    resolveOngoingSymptoms(s, "ホルモン療法", r2.med);
    treatmentById("nmcrpc_adt").start(s, r2);
    return "追加していた飲み薬はやめ、ホルモン注射だけを続けることにした。画像検査は今まで通り続ける。";
  }
  if (kind === "adtShorten") {
    s.flags.adtUntil = s.day;
    addHidden(s, "照射と併用のADTを予定より早く終了（本人の希望）。治癒確率への影響は医学モデル上なし（仮定：MEDICAL_DATA_GAPS 1-5）");
    return "放射線と一緒に続けていたホルモン療法を、予定より早く終えることにした。";
  }
  return "";
}
function altInsteadAvailable(ctx) {
  return ctx === "initial" || ctx === "mhspc" || ctx === "salvage";
}
function chooseAlternativeInstead(s, r2, ctx) {
  K$1(s).awaitingDecision = null;
  if (ctx === "initial") treatmentById("decline").start(s, r2);
  else if (ctx === "salvage") treatmentById("bcr_observe").start(s, r2);
  else treatmentById("bsc").start(s, r2);
  if (ctx === "mhspc") s.flags.palliativeCare = false;
  s.nextVisit = { day: s.day + 90, label: "定期受診（検査）" };
  s.flags.altInstead = s.day;
  addHidden(s, "標準治療の代わりに代替療法を選択。医学モデル上は「標準治療なし」の自然経過として扱う（代替療法の効果は数値化しない）");
}
function returnToStandard(s) {
  const k2 = K$1(s);
  const ctx = k2.metsKnown.length ? k2.crpcKnownDay !== null ? "mcrpc" : "mhspc" : k2.crpcKnownDay !== null ? "nmcrpc" : s.treatment.history.some((t2) => ["rp", "salvage_rt"].includes(t2.id) || t2.id.startsWith("rt_")) ? "salvage" : "initial";
  k2.awaitingDecision = ctx;
  delete s.flags.altInstead;
  s.flags.returnedToStandard = s.day;
  s.queue.push("tx_select");
  return ctx;
}
const K = (s) => s.disease.known;
const H = (s) => s.disease.hidden;
function psaCheck(s, route) {
  const v2 = measurePsa(s);
  const cutoff = P(s, "DX_PSA_CUTOFF");
  if (v2 >= cutoff || H(s).status === "mhspc") {
    startWorkup(s, route);
    s.queue.push("workup_explain");
    adjust(s, { anxiety: 15 });
    return `PSAは ${formatPsa(v2)} ng/mL。基準値（ゲーム用の仮の値：${cutoff}）を超えていた。泌尿器科で詳しい検査を受けることになった。`;
  }
  H(s).plannedDetectDay = s.day + 365;
  return `PSAは ${formatPsa(v2)} ng/mL。「基準値未満ですね」と言われ、ほっとした。`;
}
const CONTEXT_TITLE = {
  initial: "治療方針を決める",
  salvage: "PSA再上昇への対応",
  mhspc: "転移がある前立腺がんの治療",
  nmcrpc: "ホルモン療法の効果が弱まってきた",
  mcrpc: "次の治療を考える",
  mcrpcRapid: "これからの過ごし方"
};
function txText(s, ctx, opts) {
  const k2 = K(s);
  const lead = {
    initial: `主治医は紙に図を描きながら、いくつかの選択肢を説明してくれた。「${k2.risk ? riskLabel(k2.risk, k2.riskSub ?? null) : ""}の前立腺がんでは、どの方法にも利点と負担があります。${nm(s)}さんが大切にしたいことを教えてください」`,
    salvage: "「手術や放射線治療のあと、PSAだけが上がってくる状態を『生化学的再発』と呼びます。画像ではまだ見えないことが多いです」",
    mhspc: "「転移があっても、がんの勢いを抑えながら生活を続けることを目指す治療があります。いくつか組み合わせ方があります」",
    nmcrpc: "「ホルモン療法を続けているのにPSAが上がってきました。画像では転移は見えていません」",
    mcrpc: "「今の治療は効き目が弱くなっています。次の治療にはいくつかの選択肢があります。体の状態と、どう過ごしたいかを一緒に考えましょう」",
    mcrpcRapid: "「体力がかなり落ちています。今は、がんを抑える治療よりも、つらさを和らげることを優先した方がよいと考えます」"
  };
  const voice2 = innerVoice(s, {
    calm: "（自分で決めていいと言われても、何が正しいのか分からない）",
    anxious: "（説明を聞くほど、頭の中がいっぱいになっていく）",
    low: "（もう何を選んでも同じなのではないか、という考えが頭をよぎる）"
  });
  const excluded = assessAll(s, ctx).filter((x2) => !x2.assessment.eligible && !["second_opinion", "decline", "bsc"].includes(x2.option.id));
  const ex = excluded.length ? `
※今回は対象外とした治療
${excluded.map((x2) => `・${x2.option.name}：${x2.assessment.excludedBecause[0]}`).join("\n")}` : "";
  return `${lead[ctx]}
${voice2}
※選択肢は、病状・予測余命・体の状態・これまでの治療に応じて絞り込まれています（${opts.length}件）。「主治医のおすすめ」は、この病状で一般的に勧められることが多い方法です（ゲーム内の簡略化した判断）。${ex}`;
}
function altTrigger(s) {
  const k2 = K(s);
  const infoContact = !!(s.fired.alt_ad || s.fired.info_sns_good || s.fired.info_video_distrust || s.fired.alt_diet || s.flags.snsExposure > 0 || s.flags.altCurious);
  const anxiety = s.psych.anxiety > 60 || s.psych.fearOfSideEffects > 60;
  const sideEffects = s.symptoms.some((x2) => x2.grade >= 2 && x2.startDay <= s.day && (x2.endDay === null || x2.endDay > s.day)) || s.pastSymptoms.some((x2) => x2.grade >= 2);
  const progression = k2.bcrKnownDay !== null || k2.metsKnown.length > 0 || k2.crpcKnownDay !== null;
  const familyProposal = !!(s.fired.info_family_folk || s.fired.info_neighbor_supp || s.fired.alt_supplement);
  return infoContact || anxiety || sideEffects && progression || familyProposal;
}
function recordDecision(s, ctx, chosen) {
  const all = assessAll(s, ctx);
  (s.decisionRecords ?? (s.decisionRecords = [])).push({
    day: s.day,
    context: ctx,
    chosen,
    offered: all.filter((x2) => x2.assessment.eligible).map((x2) => ({ id: x2.option.id, name: x2.option.name, preferred: x2.assessment.preferred, notes: x2.assessment.notes })),
    excluded: all.filter((x2) => !x2.assessment.eligible).map((x2) => ({ id: x2.option.id, name: x2.option.name, reasons: x2.assessment.excludedBecause }))
  });
}
const MEDICAL_EVENTS = [
  // ==================== 診断前 ====================
  {
    id: "pre_health_check",
    category: "exam",
    trigger: "random",
    ratePerYear: 0.5,
    phases: ["pre"],
    cooldownDays: 200,
    condition: (s) => !K(s).diagnosed && !K(s).workup,
    title: "健康診断",
    topics: ["psa"],
    verification: "assumption",
    sources: ["DX_SCREEN_OFFER_PER_YEAR", "DX_PSA_CUTOFF"],
    text: (s) => `${working(s) ? "会社" : "市"}の健康診断の案内が届いた。オプションに「PSA検査（前立腺がん）」の欄がある。${s.patient.familyHistoryProstate ? "父も前立腺の病気をしていたことを思い出した。" : ""}`,
    choices: () => [
      { id: "take", label: "PSA検査も受ける", apply: (s) => psaCheck(s, "screening") },
      { id: "skip", label: "今回は見送る", detail: "特に症状もないので", apply: (s) => {
        H(s).plannedDetectDay = s.day + 270;
        return "「元気だし、またの機会に」とチェックを入れなかった。";
      } }
    ]
  },
  {
    id: "pre_luts",
    category: "symptom",
    trigger: "random",
    ratePerYear: 0.3,
    phases: ["pre"],
    cooldownDays: 240,
    condition: (s) => !K(s).diagnosed && !K(s).workup,
    title: "夜中のトイレ",
    topics: ["luts", "psa"],
    verification: "assumption",
    sources: ["DX_LUTS_PER_YEAR"],
    text: () => "最近、夜中に2回、3回とトイレに起きる。尿の勢いも弱くなった気がする。",
    choices: () => [
      { id: "visit", label: "泌尿器科を受診する", apply: (s) => `近所の泌尿器科で尿検査と採血を受けた。${psaCheck(s, "symptom")}` },
      { id: "wait", label: "年のせいだと様子を見る", apply: (s) => {
        H(s).plannedDetectDay = s.day + 240;
        return "同年代の友人もみんな同じようなことを言っている。気にしないことにした。";
      } }
    ]
  },
  {
    id: "pre_incidental",
    category: "exam",
    trigger: "random",
    ratePerYear: P(null, "DX_INCIDENTAL_PER_YEAR"),
    phases: ["pre"],
    cooldownDays: 300,
    condition: (s) => !K(s).diagnosed && !K(s).workup && s.patient.comorbidities.length > 0,
    title: "かかりつけ医の採血",
    topics: ["psa"],
    verification: "assumption",
    sources: ["DX_INCIDENTAL_PER_YEAR", "DX_PSA_CUTOFF"],
    text: (s) => `${s.patient.comorbidities[0]}の薬をもらいに、かかりつけのクリニックへ。「年齢的に、今回の採血でPSAも測っておきましょうか」と聞かれた。`,
    choices: () => [
      { id: "take", label: "ついでに測ってもらう", apply: (s) => psaCheck(s, "incidental") },
      { id: "skip", label: "今回はやめておく", apply: (s) => {
        H(s).plannedDetectDay = s.day + 300;
        return "「また今度で」と答えた。";
      } }
    ]
  },
  {
    id: "pre_bone_pain",
    category: "symptom",
    trigger: "queue",
    title: "腰の痛み",
    verification: "placeholder",
    sources: ["DX_METS_SYMPTOM_DELAY_MONTHS"],
    condition: (s) => !K(s).diagnosed && !K(s).workup,
    text: (s) => `${s.flags.bonePainDeclined ? "まだ腰が痛む。" : ""}腰から背中にかけて、重い痛みが続いている。湿布を貼っても良くならない。夜中に痛みで目が覚めることもある。`,
    choices: (s) => {
      const declined = s.flags.bonePainDeclined ?? 0;
      const go = { id: "visit", label: "病院で診てもらう", apply: (st) => `整形外科でレントゲンを撮ったあと、「念のため」と採血を追加された。${psaCheck(st, "symptom")}` };
      if (declined >= 2) return [{ ...go, label: `${closeOne(s)}に付き添われて病院へ行く` }];
      return [go, {
        id: "wait",
        label: "湿布で様子を見る",
        apply: (st) => {
          st.flags.bonePainDeclined = declined + 1;
          H(st).boneSymptomDay = st.day + 30;
          return "「寝違えたのかもしれない」と自分に言い聞かせた。";
        }
      }];
    }
  },
  // ==================== 診断 ====================
  {
    id: "dx_explanation",
    category: "diagnosis",
    trigger: "queue",
    title: "診断の説明",
    important: true,
    verification: "narrative",
    ack: "説明を聞いた（治療の選択肢の説明へ）",
    talk: (s) => announceTalk(s, phaseOf(s), "dx"),
    topics: (s) => K(s).metsKnown.length ? ["stage", "gleason", "mets"] : ["stage", "gleason", "risk"],
    text: (s) => {
      const k2 = K(s);
      const mets = k2.metsKnown.length ? `骨シンチグラフィとCTで、${k2.metsKnown.map((m2) => MET_LABEL[m2]).join("と")}への転移が見つかりました。` : "今回の検査では、離れた臓器への転移は見つかりませんでした。";
      return `${formatDate(s.day)}、${closeOne(s) !== "誰か" ? `${closeOne(s)}と一緒に` : "一人で"}診察室に入った。
「前立腺がんです。${k2.stageLabel}、${k2.cT}${k2.cN}${k2.cM}、グリーソンスコア ${k2.gleason}${k2.cM !== "M1" && k2.risk ? `、${riskLabel(k2.risk, k2.riskSub ?? null)}` : ""}と考えられます」
${mets}
主治医は、一つずつ順番に説明を始めた。
※ゲーム内では、予後の具体的な数値は表示しません（ゲーム内の数値は医学的に未検証の仮の値のため）。`;
    },
    onFire: (s) => {
      adjust(s, { anxiety: 20, fear: 15, fearOfDeath: 15, hope: -5 });
      s.queue.push("dx_tell_family", "tx_select");
    }
  },
  {
    id: "workup_explain",
    category: "exam",
    trigger: "queue",
    title: "精密検査の説明",
    important: true,
    verification: "narrative",
    topics: ["psa", "mri", "biopsy"],
    condition: (s) => !!K(s).workup,
    text: (s) => `泌尿器科の医師が、検査の結果とこれからの流れを説明してくれた。${closeOne(s) !== "誰か" ? `（${closeOne(s)}には、まだ詳しく話していない）` : ""}`,
    talk: (s) => workupTalk(s),
    ack: "説明を聞いて、検査を予約する"
  },
  {
    id: "tx_prestart",
    category: "treatmentStart",
    trigger: "queue",
    title: "治療を始める前に",
    verification: "narrative",
    text: (s) => prestartText(s, String(s.flags.prestartTx ?? "")),
    onFire: (s) => {
      delete s.flags.prestartTx;
    }
  },
  {
    id: "tx_effect_review",
    category: "exam",
    trigger: "queue",
    title: "治療の効果の説明",
    verification: "narrative",
    topics: ["imagingFollowup"],
    text: (s) => effectReviewText(s)
  },
  {
    id: "dx_tell_family",
    category: "family",
    trigger: "queue",
    title: "家族に伝える",
    verification: "narrative",
    condition: (s) => s.family.some((f2) => f2.alive && f2.relation !== "friend"),
    text: (s) => `帰りの車の中で、どう伝えようか考えていた。${kids(s).length ? `${kids(s).map((c) => c.name).join("や")}にも話さなければならない。` : ""}`,
    choices: (s) => [
      { id: "all", label: "すべて正直に話す", apply: (st) => {
        adjust(st, { loneliness: -15, anxiety: -5 });
        st.family.forEach((f2) => {
          if (f2.relation !== "friend") f2.closeness = Math.min(100, f2.closeness + 8);
        });
        return `${closeOne(s)}は黙って聞いて、最後に「一緒に考えよう」と言った。`;
      } },
      { id: "part", label: "心配させないよう、一部だけ話す", apply: (st) => {
        adjust(st, { loneliness: 5 });
        return "「ちょっと前立腺の治療をすることになった」とだけ伝えた。";
      } },
      { id: "none", label: "まだ誰にも話さない", apply: (st) => {
        adjust(st, { loneliness: 15, anxiety: 5 });
        st.flags.secretDiagnosis = true;
        return "一人で抱えることにした。食卓ではいつも通りに振る舞った。";
      } }
    ]
  },
  {
    id: "tx_select",
    category: "treatmentChoice",
    important: true,
    verification: "placeholder",
    trigger: "queue",
    condition: (s) => !!K(s).awaitingDecision,
    topics: (s) => ({ initial: ["txChoice"], salvage: ["bcr"], mhspc: ["mhspc", "adt"], nmcrpc: ["crpc"], mcrpc: ["crpc"], mcrpcRapid: ["palliative"] })[K(s).awaitingDecision ?? "initial"],
    title: (s) => CONTEXT_TITLE[K(s).awaitingDecision ?? "initial"],
    talk: (s) => txSelectTalk(s, K(s).awaitingDecision ?? "initial"),
    text: (s) => {
      const ctx = K(s).awaitingDecision ?? "initial";
      return txText(s, ctx, optionsFor(s, ctx));
    },
    choices: (s) => {
      const ctx = K(s).awaitingDecision ?? "initial";
      const assessed = new Map(assessAll(s, ctx).map((x2) => [x2.option.id, x2.assessment]));
      return optionsFor(s, ctx).map((o) => {
        var _a, _b;
        return {
          id: o.id,
          label: o.name,
          topic: `tx_${o.id}`,
          detail: `${((_a = assessed.get(o.id)) == null ? void 0 : _a.preferred) ? "【主治医のおすすめ】" : ""}${o.explain}${((_b = assessed.get(o.id)) == null ? void 0 : _b.notes.length) ? `（注意：${assessed.get(o.id).notes.join("。")}）` : ""}`,
          group: o.id === "second_opinion" ? "consult" : ["decline", "bsc", "ww", "bcr_observe"].includes(o.id) ? "decline" : "treatment",
          card: treatmentCard(o, assessed.get(o.id), o.id === "second_opinion" ? "consult" : ["decline", "bsc", "ww", "bcr_observe"].includes(o.id) ? "decline" : "treatment"),
          apply: (st, r2) => {
            recordDecision(st, ctx, o.id);
            if (o.id !== "second_opinion") K(st).awaitingDecision = null;
            o.start(st, r2);
            const heavy = !["as", "ww", "decline", "second_opinion", "bcr_observe", "nmcrpc_adt", "bsc"].includes(o.id);
            if (prestartText(st, o.id)) {
              st.flags.prestartTx = o.id;
              st.queue.push("tx_prestart");
            }
            if (heavy && working(st)) st.queue.push("work_leave");
            if (o.id === "second_opinion") return "紹介状を書いてもらい、別の病院の予約を取った。";
            if (o.id === "decline" || o.id === "bsc") {
              adjust(st, { acceptance: 10 });
              return "主治医は少し考えてから、「わかりました。いつでも相談してください」と言った。";
            }
            adjust(st, { treatmentExpectation: 10, anxiety: -5 });
            return `${o.name}を受けることに決めた。`;
          }
        };
      }).concat(altInsteadAvailable(ctx) && altTrigger(s) ? [{
        id: "alt_instead",
        label: "標準治療の代わりに、食事療法やほかの方法を試したい（代替療法）",
        group: "decline",
        topic: "altMedicine",
        detail: "主治医は「効果を確かめた信頼できる研究結果はありません。その間も病気は自然の経過で進む可能性があります。気持ちが変われば、いつでも戻ってきてください」と説明した",
        card: altCard("主治医は「効果を確かめた信頼できる研究結果はありません。その間も病気は自然の経過で進む可能性があります。気持ちが変われば、いつでも戻ってきてください」と説明した。"),
        apply: (st, r2) => {
          recordDecision(st, ctx, "alt_instead");
          chooseAlternativeInstead(st, r2, ctx);
          bookOneOff(st, P(st, "COST_ALT_CLINIC"), "自由診療（代替療法・架空のクリニック）", false);
          scheduleStory(st, "alt_return", 120, 300, r2.life.next());
          adjust(st, { hope: 8, trustInDoctors: -8, guilt: 3 });
          return "標準治療はいったん見送り、自分で調べた方法を試すことにした。主治医は「定期的な検査だけは続けましょう」と言った。";
        }
      }] : []);
    }
  },
  {
    id: "second_opinion_result",
    category: "info",
    trigger: "queue",
    title: "セカンドオピニオン",
    topics: ["secondOpinion"],
    verification: "narrative",
    important: true,
    text: (s) => secondOpinionTalk(s).text,
    talk: (s) => secondOpinionTalk(s).talk,
    ack: "話を聞いて、主治医のもとに戻る",
    onFire: (s) => {
      adjust(s, { trustInDoctors: 10, anxiety: -10 });
      s.queue.push("tx_select");
    }
  },
  {
    id: "work_leave",
    category: "work",
    trigger: "queue",
    title: "仕事をどうするか",
    verification: "narrative",
    condition: (s) => working(s),
    text: (s) => s.patient.employment === "employed" ? "上司に病気のことを伝えなければならない。治療の間、仕事をどうしようか。" : "治療の間、仕事をどうしようか。自営業なので、休めばその分の収入がなくなる。",
    choices: (s) => [
      { id: "leave", label: "休職する", detail: s.patient.employment === "employed" ? "傷病手当金（ゲーム用の簡略設定）を受け取りながら休む" : "休んでいる間の収入はなくなる", apply: (st) => {
        st.patient.workStatus = "sickLeave";
        st.economy.sickLeaveStartDay = st.day;
        adjust(st, { selfEfficacy: -5 });
        return "治療に専念することにした。机の私物を少しだけ持ち帰った。";
      } },
      { id: "short", label: "時短勤務にする", apply: (st) => {
        st.patient.workStatus = "shortHours";
        return "勤務時間を短くしてもらった。同僚の気遣いがありがたく、少し申し訳なかった。";
      } },
      { id: "keep", label: "これまで通り働く", apply: (st) => {
        adjust(st, { selfEfficacy: 5, anxiety: 5 });
        return "仕事を続けることで、普段の自分でいられる気がした。";
      } }
    ]
  },
  {
    id: "work_return",
    category: "work",
    trigger: "queue",
    title: "職場への復帰",
    verification: "narrative",
    condition: (s) => s.patient.workStatus === "sickLeave" || s.patient.workStatus === "shortHours",
    text: () => "治療がひと区切りついた。職場から「体調はどうですか」と連絡があった。",
    choices: () => [
      { id: "back", label: "元の勤務に戻る", apply: (st) => {
        st.patient.workStatus = "working";
        st.economy.sickLeaveStartDay = null;
        adjust(st, { selfEfficacy: 10, wellbeing: 5 });
        return "久しぶりの通勤電車。いつもの景色が少し違って見えた。";
      } },
      { id: "short", label: "時短勤務で戻る", apply: (st) => {
        st.patient.workStatus = "shortHours";
        st.economy.sickLeaveStartDay = null;
        return "体と相談しながら、少しずつ戻ることにした。";
      } },
      { id: "quit", label: "これを機に仕事を辞める", apply: (st) => {
        retire(st, "退職", "残りの時間の使い方を考え、退職を決めた。");
        adjust(st, { selfEfficacy: -5, wellbeing: 5 });
        return "";
      } }
    ]
  },
  // ==================== 有害事象 ====================
  {
    id: "ae_incontinence",
    category: "adverse",
    trigger: "queue",
    title: "尿もれ",
    verification: "placeholder",
    sources: ["AE_RP_INCONT"],
    text: () => "咳をした拍子に尿が漏れた。パッドを当てているが、外出先のトイレの場所ばかり気にしている。長時間の電車移動を避けるようになった。",
    choices: () => [
      { id: "nurse", label: "看護師に相談し、骨盤底筋の体操を教わる", apply: (st) => {
        adjust(st, { selfEfficacy: 10, anxiety: -5 });
        return "毎日、テレビを見ながら体操を続けることにした。";
      } },
      { id: "pad", label: "パッドを使いながら外出は続ける", apply: (st) => {
        adjust(st, { wellbeing: 2 });
        return "替えのパッドを鞄に入れて、いつも通り出かけた。";
      } },
      { id: "stay", label: "しばらく外出を控える", apply: (st) => {
        adjust(st, { loneliness: 10, wellbeing: -5 });
        return "家にいる時間が長くなった。";
      } }
    ]
  },
  {
    id: "ae_sexual",
    category: "adverse",
    trigger: "queue",
    title: "言いにくい変化",
    verification: "placeholder",
    once: true,
    text: (s) => `性機能の変化について、${wife(s) ? `妻の${wife(s).name}にどう話せばよいか分からない` : "誰にも話せずにいる"}。`,
    choices: (s) => [
      ...wife(s) ? [{ id: "talk", label: "妻に正直に話してみる", apply: (st) => {
        const w2 = wife(st);
        if (w2) w2.closeness = Math.min(100, w2.closeness + 10);
        adjust(st, { loneliness: -10 });
        return "妻は「そんなこと気にしてたの」と笑い、それから少し黙って手を握った。";
      } }] : [],
      { id: "doctor", label: "主治医に相談する", detail: "治療や相談窓口について聞く", apply: (st) => {
        adjust(st, { trustInDoctors: 5 });
        return "思い切って聞くと、主治医は当たり前のことのように説明してくれた。少し気が楽になった。";
      } },
      { id: "keep", label: "自分の中にしまっておく", apply: (st) => {
        adjust(st, { loneliness: 8 });
        return "";
      } }
    ]
  },
  {
    id: "ae_hotflash",
    category: "adverse",
    trigger: "queue",
    title: "ほてり",
    topics: ["adt"],
    verification: "placeholder",
    sources: ["AE_ADT_HOTFLASH"],
    once: true,
    text: () => "急に顔がかっと熱くなり、汗が噴き出す。夜中に何度も目が覚める。",
    choices: () => [
      { id: "doctor", label: "主治医に相談する", apply: (st) => {
        adjust(st, { trustInDoctors: 5, anxiety: -5 });
        return "「ホルモン療法でよく起こる症状です」と説明された。対処法を一緒に考えてもらった。";
      } },
      { id: "endure", label: "薬のせいだから我慢する", apply: (st) => {
        adjust(st, { wellbeing: -5 });
        return "扇子を持ち歩くようになった。";
      } }
    ]
  },
  {
    id: "ae_fatigue",
    category: "adverse",
    trigger: "queue",
    title: "だるさ",
    verification: "placeholder",
    cooldownDays: 365,
    text: (s) => `体が重く、昼過ぎには横になりたくなる。${hobby(s)}に出かける気力もわかない。`,
    choices: (s) => [
      { id: "walk", label: "短い散歩から体を動かしてみる", apply: (st) => {
        adjust(st, { selfEfficacy: 8, wellbeing: 3 });
        return "近所を15分だけ歩いた。空が高かった。";
      } },
      { id: "rest", label: "無理せず休む", apply: (st) => {
        adjust(st, { wellbeing: -2 });
        return "昼寝の時間が増えた。";
      } },
      ...working(s) ? [{ id: "work", label: "仕事の量を減らしてもらう", apply: (st) => {
        st.patient.workStatus = "shortHours";
        return "上司に相談し、時短勤務にしてもらった。";
      } }] : []
    ]
  },
  {
    id: "ae_muscle",
    category: "adverse",
    trigger: "queue",
    title: "衰えていく体",
    verification: "placeholder",
    sources: ["AE_ADT_MUSCLE"],
    once: true,
    text: (s) => `筋力が落ちて、${hobby(s)}が以前のように楽しめなくなった。腕や脚が細くなった気がする。`,
    choices: (s) => [
      { id: "exercise", label: "運動について主治医やリハビリ担当に相談する", apply: (st) => {
        adjust(st, { selfEfficacy: 10 });
        return "無理のない筋力トレーニングを教わった。";
      } },
      { id: "adapt", label: `${hobby(s)}のやり方を変えて続ける`, apply: (st) => {
        adjust(st, { wellbeing: 5 });
        return "以前の半分の時間で切り上げることにした。それでも楽しかった。";
      } },
      { id: "quit", label: `${hobby(s)}はしばらく休む`, apply: (st) => {
        adjust(st, { wellbeing: -8, loneliness: 5 });
        st.economy.hobbyMonthly = Math.round(st.economy.hobbyMonthly / 2);
        return "";
      } }
    ]
  },
  {
    id: "ae_rectal",
    category: "adverse",
    trigger: "queue",
    title: "便に血が",
    verification: "placeholder",
    sources: ["AE_RT_RECTAL_LATE"],
    text: () => "便に血が混じっていた。照射から時間が経っているのに、なぜだろう。",
    choices: () => [
      { id: "visit", label: "早めに受診して相談する", apply: (st) => {
        adjust(st, { anxiety: -5 });
        return "内視鏡の検査で、ほかの病気でないことを確かめたうえで「放射線による直腸炎（晩期の影響）と考えられます」と説明を受けた。坐薬などで様子を見ることになった。";
      } },
      { id: "wait", label: "しばらく様子を見る", apply: (st) => {
        adjust(st, { anxiety: 8 });
        return "やはり気になり、次の定期受診で伝えることにした。";
      } }
    ]
  },
  {
    id: "ae_hematuria",
    category: "adverse",
    trigger: "queue",
    title: "赤い尿",
    verification: "placeholder",
    sources: ["AE_RT_CYSTITIS_LATE"],
    text: () => "尿が赤い。痛みはないが、照射から何年もたっているので、がんが戻ってきたのではと胸がざわついた。",
    choices: () => [
      { id: "visit", label: "早めに泌尿器科を受診する", apply: (st) => {
        adjust(st, { anxiety: -6, trustInDoctors: 4 });
        return "膀胱の内視鏡などで、ほかの原因（膀胱がんや結石など）がないかを確かめてもらった。「放射線による膀胱炎（晩期の影響）と考えられます」。水分を多めにとり、様子を見ることになった。出血が続く場合の治療もあると聞いた。";
      } },
      { id: "wait", label: "次の定期受診まで様子を見る", apply: (st) => {
        adjust(st, { anxiety: 8 });
        return "数日で色は薄くなったが、不安は消えなかった。次の受診で伝えると、「血尿は、出たら早めに教えてください」と言われた。";
      } }
    ]
  },
  {
    id: "ae_neuropathy",
    category: "adverse",
    trigger: "queue",
    title: "指先のしびれ",
    verification: "placeholder",
    sources: ["AE_DOC_NEURO"],
    text: () => "指先がじんじんして、シャツのボタンが留めにくい。",
    choices: () => [
      { id: "tell", label: "主治医に伝える", detail: "投与量の調整などを相談", apply: (st) => {
        adjust(st, { trustInDoctors: 5 });
        return "「次回から量を調整しましょう」と言われた。";
      } },
      { id: "endure", label: "治療を止めたくないので黙っている", apply: (st) => {
        adjust(st, { anxiety: 5 });
        return "";
      } }
    ]
  },
  {
    id: "ae_fever",
    category: "adverse",
    trigger: "queue",
    title: "夜の発熱",
    verification: "placeholder",
    sources: ["AE_DOC_FN"],
    text: () => "夜になって寒気がし、熱を測ると38.6℃あった。抗がん剤の治療中は、熱が出たらすぐに連絡するよう言われていた。",
    choices: () => [
      { id: "call", label: "すぐに病院へ連絡する", apply: (st) => {
        adjust(st, { trustInDoctors: 5 });
        addLog(st, "adverse", "緊急入院", "白血球が減っている時期の発熱と診断され、数日入院して点滴の抗菌薬を受けた。");
        return "";
      } },
      { id: "wait", label: "解熱剤を飲んで朝まで様子を見る", apply: (st) => {
        adjust(st, { anxiety: 10, guilt: 5 });
        addLog(st, "adverse", "緊急入院", "朝になっても熱は下がらず、家族に付き添われて病院へ。そのまま入院になった。「次からはすぐ連絡してくださいね」と看護師に言われた。");
        return "";
      } }
    ]
  },
  // ==================== 再発・転移 ====================
  {
    id: "rec_bcr",
    category: "recurrence",
    trigger: "queue",
    title: "PSAの再上昇",
    topics: ["bcr"],
    important: true,
    verification: "placeholder",
    sources: ["DX_BCR_RP_THRESHOLD", "DX_BCR_RT_NADIR_PLUS"],
    ack: "説明を聞いた（次の対応の相談へ）",
    talk: (s) => announceTalk(s, "bcr", "bcr"),
    text: () => "「PSAが少しずつ上がってきています。生化学的再発と考えられます」\n画像には何も写っていない。それでも、終わったと思っていたものが、まだ終わっていなかった。",
    onFire: (s) => {
      adjust(s, { anxiety: 20, hope: -10, fearOfDeath: 10 });
      s.queue.push("tx_select");
    }
  },
  {
    id: "met_found",
    category: "metastasis",
    trigger: "queue",
    title: "転移が見つかった",
    topics: ["mets"],
    important: true,
    verification: "narrative",
    ack: "説明を聞いた（治療の相談へ）",
    talk: (s) => announceTalk(s, phaseOf(s), "mets"),
    text: (s) => `${s.flags.metsFoundHow ?? "画像検査"}で、${K(s).metsKnown.map((m2) => MET_LABEL[m2]).join("と")}への転移が見つかった。
「治療の目標が変わります。がんの勢いを抑えながら、生活をできるだけ保つことを目指しましょう」`,
    onFire: (s) => {
      adjust(s, { anxiety: 25, fear: 20, hope: -15, fearOfDeath: 20 });
      s.queue.push("tx_select", "palliative_intro");
    }
  },
  {
    id: "crpc_found",
    category: "recurrence",
    trigger: "queue",
    title: "効き目が弱まる",
    topics: ["crpc"],
    important: true,
    verification: "narrative",
    ack: "説明を聞いた（次の治療の相談へ）",
    talk: (s) => announceTalk(s, phaseOf(s), "crpc"),
    text: () => "「ホルモン療法が効きにくい状態（去勢抵抗性）になってきています。次の治療を相談しましょう」",
    onFire: (s) => {
      adjust(s, { anxiety: 15, hope: -10 });
      if (K(s).metsKnown.length) s.queue.push("genetic_test");
      s.queue.push("tx_select");
      if (K(s).metsKnown.includes("bone")) s.queue.push("bma_offer");
    }
  },
  {
    id: "genetic_test",
    category: "exam",
    trigger: "queue",
    title: "遺伝子の検査",
    topics: ["brca"],
    once: true,
    verification: "placeholder",
    sources: ["PROS_EPI_BRCA_PREV"],
    text: () => "「がんの遺伝子の変化を調べる検査があります。結果によっては使える薬が増える可能性があります。ご家族に関わる情報が分かることもあります」",
    choices: () => [
      {
        id: "yes",
        label: "検査を受ける",
        apply: (st) => {
          performGeneticTest(st);
          const f2 = K(st).findings;
          const extra = [f2.hrr.value === "positive" ? "BRCA以外の修復遺伝子にも変化があった。" : "", f2.msi.value === "msiHigh" ? "「MSI-High」という珍しい性質も分かった。" : ""].join("");
          return K(st).brcaPositive ? `結果：BRCA遺伝子に変化が見つかった。使える薬の選択肢が増えた。家族にも関わる情報について、遺伝カウンセリングを紹介された。${extra}` : `結果：BRCA遺伝子の変化は見つからなかった。${extra || "治療に関わるほかの変化も見つからなかった。"}`;
        }
      },
      { id: "no", label: "今は受けない", apply: (st) => {
        K(st).brcaTested = false;
        return "";
      } }
    ]
  },
  {
    id: "met_bone_pain",
    category: "symptom",
    trigger: "queue",
    title: "骨の痛み",
    topics: ["painRt", "palliative"],
    verification: "placeholder",
    cooldownDays: 120,
    sources: ["COST_PAL_RT_TOTAL", "AE_PALRT_FLARE"],
    text: (s) => `骨の痛みで、${grandOrFamily(s)}を抱き上げることができなかった。`,
    choices: () => [
      { id: "rt", label: "痛む場所に緩和照射を受ける", detail: "例：8Gy/1回 など。痛みを和らげる目的の照射", apply: (st) => {
        bookOneOff(st, P(st, "COST_PAL_RT_TOTAL"), "緩和照射", true);
        const sym = st.symptoms.find((x2) => x2.id === "bone_pain");
        if (sym) {
          sym.endDay = st.day + 30;
          sym.chronic = false;
        }
        adjust(st, { wellbeing: 10, trustInDoctors: 5 });
        return "数回の通院で照射を受けた。2〜3週間ほどで、痛みがだいぶ和らいだ。";
      } },
      { id: "drug", label: "痛み止めの薬を調整してもらう", apply: (st) => {
        const sym = st.symptoms.find((x2) => x2.id === "bone_pain");
        if (sym) sym.grade = 1;
        adjust(st, { wellbeing: 5 });
        return "医療用麻薬を含む痛み止めを処方された。最初は抵抗があったが、夜眠れるようになった。";
      } },
      { id: "endure", label: "我慢する", apply: (st) => {
        adjust(st, { wellbeing: -10, depression: 5 });
        return "痛みをこらえて過ごした。";
      } }
    ]
  },
  {
    id: "palliative_intro",
    category: "palliative",
    trigger: "queue",
    title: "緩和ケアチーム",
    topics: ["palliative"],
    once: true,
    verification: "narrative",
    talk: (s) => palliativeTalk(s),
    text: () => "「緩和ケアは終末期だけのものではありません。痛みや気持ちのつらさ、生活の困りごとを、治療と並行して相談できます」",
    choices: () => [
      { id: "yes", label: "一度話を聞いてみる", apply: (st) => {
        st.flags.palliativeConsult = true;
        adjust(st, { anxiety: -10, loneliness: -5, trustInDoctors: 5 });
        return "緩和ケアの看護師が、治療とは関係のない話まで聞いてくれた。";
      } },
      { id: "later", label: "まだ必要ないと思う", apply: (st) => {
        adjust(st, { acceptance: -5 });
        return "「緩和」という言葉に、まだ向き合いたくなかった。";
      } }
    ]
  },
  // ==================== 終末期 ====================
  {
    id: "term_enter",
    category: "terminal",
    trigger: "queue",
    title: "体の変化",
    verification: "narrative",
    text: () => "食事の量が減り、一日の大半を横になって過ごすようになった。\nここから先は、終末期の描写が続きます。\n最期の場面を見ずに終えたいときは、画面下のメニュー（≡）の「ここで終えて医学的振り返りを見る」から、いつでも終了できます。",
    choices: (s) => [
      { id: "live", label: "このまま体験する", apply: () => "" },
      { id: "skip", label: s.settings.gentleTerminal ? "描写を簡潔にして最期まで進める（推奨設定）" : "描写を簡潔にして最期まで進める", apply: (st) => {
        st.flags.skipTerminal = true;
        return "";
      } }
    ]
  },
  {
    id: "term_place",
    category: "terminal",
    trigger: "queue",
    title: "過ごす場所",
    verification: "narrative",
    condition: (s) => !s.flags.skipTerminal,
    text: (s) => `訪問診療の医師と看護師が、これからの過ごし方について話しに来た。${closeOne(s) !== "誰か" ? `${closeOne(s)}も同席している。` : ""}`,
    choices: () => [
      { id: "home", label: "自宅で過ごしたい", apply: (st) => {
        st.flags.terminalPlace = "自宅";
        return "住み慣れた家で過ごすことにした。介護用のベッドが居間に置かれた。";
      } },
      { id: "hospice", label: "緩和ケア病棟で過ごしたい", apply: (st) => {
        st.flags.terminalPlace = "緩和ケア病棟";
        return "家族の負担を考え、緩和ケア病棟に入ることにした。窓から木が見える部屋だった。";
      } },
      { id: "talk", label: "家族と話し合って決める", apply: (st) => {
        st.flags.terminalPlace = "自宅";
        st.family.forEach((f2) => {
          if (f2.alive) f2.closeness = Math.min(100, f2.closeness + 5);
        });
        return "家族とゆっくり話し合い、できる限り家で過ごすことにした。";
      } }
    ]
  },
  {
    id: "term_message",
    category: "terminal",
    trigger: "random",
    ratePerYear: 6,
    phases: ["terminal"],
    once: true,
    title: "伝えたいこと",
    memory: true,
    verification: "narrative",
    condition: (s) => !s.flags.skipTerminal && s.family.some((f2) => f2.alive && f2.relation !== "friend"),
    text: () => "調子の良い午後、家族が枕元に集まっていた。",
    choices: (s) => [
      { id: "thanks", label: "ありがとう、と伝える", apply: (st) => {
        adjust(st, { acceptance: 10 });
        return `「ありがとう」と言うと、${closeOne(s)}が泣き笑いのような顔をした。`;
      } },
      { id: "letter", label: "手紙を書く", apply: (st) => {
        st.flags.wroteLetter = true;
        return "震える字で、一人ひとりに短い手紙を書いた。";
      } },
      { id: "usual", label: "いつも通りの話をする", apply: () => "テレビの野球中継の話をした。それで十分だった。" }
    ]
  },
  {
    id: "term_moment",
    category: "terminal",
    trigger: "random",
    ratePerYear: 8,
    phases: ["terminal"],
    cooldownDays: 10,
    title: "穏やかな時間",
    memory: true,
    verification: "narrative",
    condition: (s) => !s.flags.skipTerminal,
    text: (s) => s.patient.hobby.includes("将棋") || s.patient.hobby.includes("囲碁") ? "見舞いに来た友人と、盤を挟んで向かい合った。一局を指し終える前に眠ってしまった。" : `${grandOrFamily(s)}が、${s.patient.hobby}の写真を持ってきてくれた。昔話をしているうちに、うとうとと眠った。`
  }
];
const onActiveTx = (s) => !!s.treatment.current && s.treatment.current.line !== "curative";
const sns = (s) => s.flags.snsExposure ?? 0;
const bumpSns = (s) => {
  s.flags.snsExposure = sns(s) + 1;
};
const infoPhases = ["deciding", "treatment", "post", "surveillance", "progression", "remission"];
const DUR_6M = 6;
function switchToAlternative(st, r2, label) {
  const txt = applyStop(st, r2);
  st.flags.altInstead = st.day;
  st.flags.stoppedStandard = st.day;
  addHidden(st, `${label}のため標準治療を中止。以後は医学モデルの「治療中止」の経過として扱う（代替療法の効果は数値化しない）`);
  scheduleStory(st, "alt_return", 90, 240, r2.life.next());
  const c = st.family.find((f2) => f2.alive && f2.relation !== "friend");
  if (c) c.closeness = Math.max(0, c.closeness - 8);
  return `${txt}
主治医は「いつでも戻ってきてください。検査だけは続けましょう」と言った。`;
}
const INFO_EVENTS = [
  // ==================== インターネット・SNS ====================
  {
    id: "info_search",
    category: "info",
    trigger: "random",
    ratePerYear: 0.8,
    cooldownDays: 300,
    verification: "narrative",
    topics: ["infoQuality"],
    phases: ["deciding", "treatment", "post", "surveillance", "progression"],
    condition: (s) => diagnosed(s),
    title: "夜の検索",
    text: (s) => `眠れない夜、スマートフォンで「前立腺がん ${s.disease.known.metsKnown.length ? "転移 余命" : "治療 後遺症"}」と検索した。`,
    choices: () => [
      { id: "official", label: "公的機関のがん情報サイトを読む", apply: (st) => {
        st.flags.infoOfficial = true;
        adjust(st, { anxiety: -5, selfEfficacy: 5 });
        return "治療の選択肢や副作用について、落ち着いた言葉で書かれたページを読んだ。主治医に聞きたいことをメモした。";
      } },
      { id: "sns", label: "SNSの体験談を読みあさる", apply: (st) => {
        adjust(st, { anxiety: 10 });
        bumpSns(st);
        return "劇的に良くなった話と、つらい経過の話が交互に流れてくる。気がつくと朝4時だった。";
      } },
      { id: "stop", label: "検索をやめて寝る", apply: () => "画面を伏せて目を閉じた。" }
    ]
  },
  {
    id: "info_sns_good",
    category: "info",
    trigger: "random",
    ratePerYear: 0.8,
    once: true,
    verification: "narrative",
    topics: ["infoQuality"],
    phases: infoPhases,
    condition: (s) => diagnosed(s),
    title: "「ステージ4から完全復活」",
    text: () => "SNSで、ある男性の投稿が何万回も共有されていた。「医者に見放されたけど、食事を変えて、がんが消えました」。写真の笑顔がまぶしい。コメント欄には「勇気をもらいました」が並ぶ。\n（この投稿と人物は架空です）",
    choices: () => [
      { id: "hope", label: "自分もこうなりたいと思い、詳しく調べる", apply: (st) => {
        bumpSns(st);
        adjust(st, { hope: 8 });
        st.flags.altCurious = true;
        return "男性のブログには、有料の食事指導の案内があった。";
      } },
      { id: "doubt", label: "「本当だろうか」と少し距離を置く", apply: (st) => {
        adjust(st, { selfEfficacy: 3 });
        remember(st, "infoLiteracy", "体験談をうのみにしなかった");
        return "よく読むと、その男性が同時に病院の治療も受けていたのかは書かれていなかった。うまくいかなかった人の話は、そもそも投稿されにくいのかもしれない。";
      } },
      { id: "ask", label: "次の診察で主治医に見せてみる", apply: (st) => {
        adjust(st, { trustInDoctors: 5 });
        st.queue.push("info_ask_doctor");
        return "";
      } }
    ]
  },
  {
    id: "info_sns_hard",
    category: "info",
    trigger: "random",
    ratePerYear: 0.6,
    once: true,
    verification: "narrative",
    phases: infoPhases,
    condition: (s) => diagnosed(s) && sns(s) > 0,
    title: "闘病ブログの更新",
    text: () => "毎日読んでいた闘病ブログの更新が、ひと月前から止まっている。最後の記事は「明日からまた入院です」。\n（このブログは架空です）",
    choices: () => [
      { id: "close", label: "しばらくSNSから離れる", apply: (st) => {
        st.flags.snsExposure = 0;
        adjust(st, { anxiety: -6 });
        return "アプリを消した。夜、少しよく眠れるようになった。";
      } },
      { id: "comment", label: "「待っています」とコメントを残す", apply: (st) => {
        adjust(st, { loneliness: -3, fearOfDeath: 4 });
        return "同じようなコメントが、ほかにもたくさん並んでいた。";
      } }
    ]
  },
  {
    id: "info_video_distrust",
    category: "info",
    trigger: "random",
    ratePerYear: 0.5,
    once: true,
    verification: "narrative",
    topics: ["infoQuality"],
    phases: infoPhases,
    condition: (s) => diagnosed(s) && (sns(s) > 0 || s.psych.trustInDoctors < 50),
    title: "「医者が言わない本当のこと」",
    text: (s) => `動画サイトのおすすめに、白衣の男性が出てきた。「抗がん剤も、ホルモン療法も、製薬会社が儲けるための治療です」。再生回数は100万回を超えている。${voice(s, { distrust: "自分の主治医も、本当のことを言っていないのだろうか。", calm: "" })}
（この動画と人物は架空です）`,
    choices: () => [
      { id: "check", label: "発信者の経歴や、主張の根拠を確かめる", apply: (st) => {
        adjust(st, { selfEfficacy: 5, trustInDoctors: 3 });
        remember(st, "infoLiteracy", "動画の主張の根拠を確かめた");
        return "男性はがん治療の専門家ではなく、動画の最後には高額な講座の案内があった。";
      } },
      { id: "believe", label: "言われてみれば、と思う", apply: (st) => {
        adjust(st, { trustInDoctors: -10, anger: 5 });
        st.flags.distrustStandard = true;
        return "病院でもらった説明書を、疑いの目で読み返した。";
      } },
      { id: "skip", label: "見るのをやめる", apply: () => "" }
    ]
  },
  // ==================== 標準治療への不信感 ====================
  {
    id: "info_distrust",
    category: "info",
    trigger: "random",
    ratePerYear: 1.5,
    once: true,
    verification: "narrative",
    topics: ["altMedicine", "crpc"],
    phases: ["treatment", "progression", "post"],
    condition: (s) => diagnosed(s) && (!!s.flags.distrustStandard || s.disease.known.crpcKnownDay !== null && s.psych.trustInDoctors < 60),
    title: "言われた通りにしてきたのに",
    text: (s) => `${s.disease.known.crpcKnownDay !== null ? "主治医の勧める治療をきちんと続けてきたのに、「薬が効きにくくなってきました」と言われた。" : "ネットの言葉が頭から離れない。"}${byTrait(s, { stubborn: "病院の言う通りにしてきた自分が、ばかみたいに思える。", researcher: "標準治療とは何なのか、もう一度調べ直したくなった。", default: "この治療を続ける意味はあるのだろうか。" })}`,
    choices: (s) => [
      { id: "talk", label: "その気持ちを、そのまま主治医に伝える", apply: (st) => {
        adjust(st, { trustInDoctors: 10, anger: -8 });
        remember(st, "distrustTalk", "標準治療への不信感を主治医に打ち明けた");
        return "主治医はうなずいて言った。「標準治療は、今わかっている中でいちばん良い結果が期待できる方法ですが、それでも効かなくなることはあります。あなたが何かを間違えたからではありません。次にできることを一緒に考えましょう」";
      } },
      { id: "so", label: "ほかの医師の意見も聞いてみたい", apply: (st) => {
        st.queue.push("info_second_opinion");
        return "";
      } },
      ...onActiveTx(s) && discontinueOptions(s).stop ? [{ id: "quit", label: "標準治療をやめて、自分で選んだ方法に切り替える", detail: "代替療法。費用は自費。病状は「治療を中止した」経過になる", apply: (st, r2) => {
        bookOneOff(st, P(st, "COST_ALT_CLINIC"), "自由診療（代替療法・架空のクリニック）", false);
        st.flags.altClinic = true;
        adjust(st, { hope: 6, trustInDoctors: -12 });
        return switchToAlternative(st, r2, "不信感から代替療法を選択");
      } }] : []
    ]
  },
  // ==================== 主治医に相談する ====================
  {
    id: "info_ask_doctor",
    category: "info",
    trigger: "queue",
    title: "主治医に聞いてみる",
    topics: ["infoQuality"],
    verification: "narrative",
    text: () => "調べてきた情報をプリントして持っていくと、主治医は老眼鏡をかけて最後まで読んでくれた。",
    choices: () => [
      { id: "listen", label: "説明を聞く", apply: (st) => {
        adjust(st, { trustInDoctors: 8, anxiety: -5 });
        remember(st, "askedDoctor", "調べた情報を主治医に見せた");
        return "「この方が良くなったのは本当かもしれません。でも、同じ方法で良くならなかった人の話は載らないんです。気になる方法があれば、今の治療の邪魔にならないかを一緒に確かめましょう」";
      } }
    ]
  },
  {
    id: "info_question_memo",
    category: "info",
    trigger: "random",
    ratePerYear: 0.6,
    once: true,
    verification: "narrative",
    topics: ["infoQuality"],
    phases: ["deciding", "treatment", "progression"],
    condition: (s) => diagnosed(s) && !!s.flags.infoOfficial,
    title: "質問メモ",
    text: () => "公的機関のサイトで読んだことを元に、聞きたいことをメモ帳に書き出した。「治療の目的は」「副作用はいつまで続くか」「仕事は続けられるか」「費用はどれくらいか」。",
    choices: () => [
      { id: "bring", label: "次の診察に持っていく", apply: (st) => {
        adjust(st, { trustInDoctors: 8, selfEfficacy: 6 });
        remember(st, "questionMemo", "質問メモを持って診察に行った");
        return "主治医はメモを見ながら、一つずつ答えてくれた。最後の「費用」については、相談支援センターを紹介してくれた。";
      } },
      { id: "family", label: "家族にも見てもらってから持っていく", apply: (st) => {
        adjust(st, { loneliness: -4, trustInDoctors: 5 });
        return `${closeOne(st)}が「これも聞いて」と2つ書き足した。`;
      } }
    ]
  },
  {
    id: "info_cancer_center",
    category: "info",
    trigger: "random",
    ratePerYear: 0.4,
    once: true,
    verification: "narrative",
    topics: ["msw"],
    phases: infoPhases,
    condition: (s) => diagnosed(s),
    title: "がん相談支援センター",
    text: () => "病院の1階に「がん相談支援センター」の看板があった。予約なしで、無料で相談できるらしい。",
    choices: () => [
      { id: "visit", label: "立ち寄ってみる", apply: (st) => {
        adjust(st, { loneliness: -6, anxiety: -6 });
        st.flags.cancerCenter = true;
        return "相談員は、治療の情報の探し方、仕事のこと、お金のこと、患者会のことまで、何でも聞いてくれた。「ほかの病院にかかっている方も相談できますよ」。";
      } },
      { id: "later", label: "今は通り過ぎる", apply: () => "" }
    ]
  },
  // ==================== 家族・知人から勧められる民間療法 ====================
  {
    id: "info_family_folk",
    category: "alternative",
    trigger: "random",
    ratePerYear: 0.6,
    once: true,
    verification: "placeholder",
    sources: ["ECON_ALT_HYPERTHERMIA_COURSE"],
    topics: ["complementary"],
    phases: infoPhases,
    condition: (s) => diagnosed(s) && (!!wife(s) || kids(s).length > 0) && !s.flags.secretDiagnosis,
    title: "家族のすすめ",
    text: (s) => `${wife(s) ? `${wife(s).name}が` : `${kids(s)[0].name}が`}、知人に聞いたという「体を温めるとがんが弱る」温熱施設のパンフレットを持ってきた。1クール${Math.round(P(null, "ECON_ALT_HYPERTHERMIA_COURSE") / 1e4)}万円（ゲーム内の仮の金額）。「少しでもできることをしてあげたくて」。
（この施設は架空です）`,
    choices: (s) => [
      { id: "together", label: "今の治療と一緒に（補完的に）受けてみる", detail: "標準治療は続ける。費用は自費", apply: (st) => {
        bookOneOff(st, P(st, "ECON_ALT_HYPERTHERMIA_COURSE"), "温熱施設（自費・架空）", false);
        st.flags.complementary = true;
        adjust(st, { loneliness: -4, wellbeing: 3 });
        remember(st, "familyFolk", "家族に勧められた温熱施設に通った");
        addHidden(st, "民間の温熱施設（補完的に利用）。病状への影響は医学モデル上なし");
        return "体が温まって気持ちはよかった。家族が「行ってよかったね」と言うので、それでいいと思った。費用のことは、あまり考えないようにした。";
      } },
      { id: "thank", label: "気持ちに感謝しつつ、主治医に相談してからにする", apply: (st) => {
        adjust(st, { trustInDoctors: 4, loneliness: -3 });
        return `主治医は「体を温めて気持ちが楽になるのは悪いことではありません。ただ、がんが小さくなる効果は確かめられていません。費用に見合うかどうか、ご家族と話してみてください」と言った。${closeOne(st)}は少しほっとした顔をした。`;
      } },
      { id: "decline", label: byTrait(s, { stubborn: "「そんなものに頼るか」と断る", default: "やんわりと断る" }), apply: (st) => {
        const c = wife(st) ?? kids(st)[0];
        if (c) c.closeness = Math.max(0, c.closeness - 3);
        return "「そう……」と言って、パンフレットは引き出しにしまわれた。";
      } }
    ]
  },
  {
    id: "alt_supplement",
    category: "alternative",
    trigger: "random",
    ratePerYear: 0.3,
    once: true,
    verification: "narrative",
    topics: ["supplement"],
    phases: ["treatment", "post", "surveillance", "progression"],
    condition: (s) => diagnosed(s) && s.family.some((f2) => f2.alive && f2.relation === "sibling"),
    title: "親戚からのサプリメント",
    text: (s) => {
      var _a;
      return `${(_a = s.family.find((f2) => f2.relation === "sibling")) == null ? void 0 : _a.name}から、「がんに効く」というサプリメントが一箱送られてきた。手紙には心配する気持ちが綴られていた。`;
    },
    choices: () => [
      { id: "check", label: "飲む前に主治医・薬剤師に確認する", apply: (st) => {
        adjust(st, { trustInDoctors: 5 });
        return "薬剤師は成分表を見て、「今の薬との飲み合わせが心配な成分が入っています」と教えてくれた。気持ちだけありがたく受け取ることにした。";
      } },
      { id: "take", label: "気持ちを無下にできず飲む", apply: (st, r2) => {
        adjust(st, { guilt: 3 });
        st.flags.supplement = true;
        scheduleStory(st, "info_supp_check", 60, 180, r2.life.next());
        return "毎朝一粒ずつ飲んだ。主治医には言いそびれている。";
      } },
      { id: "decline", label: "お礼を言って断る", apply: () => "電話でお礼を言い、「主治医と相談している治療を続けるよ」と伝えた。" }
    ]
  },
  {
    id: "info_neighbor_supp",
    category: "alternative",
    trigger: "random",
    ratePerYear: 0.4,
    once: true,
    verification: "placeholder",
    sources: ["ECON_SUPPLEMENT_MONTH"],
    topics: ["supplement"],
    phases: infoPhases,
    condition: (s) => diagnosed(s) && !s.flags.secretDiagnosis,
    title: "キノコのエキス",
    text: () => `病気のことを聞きつけた近所の人が、「うちの主人はこれで元気になった」とキノコのエキスを勧めてきた。月${Math.round(P(null, "ECON_SUPPLEMENT_MONTH") / 1e3)}千円ほど（ゲーム内の仮の金額）。
（この商品は架空です）`,
    choices: () => [
      { id: "buy", label: "買って飲んでみる（治療は続ける）", detail: "補完的な利用。費用は自費", apply: (st, r2) => {
        bookOneOff(st, P(st, "ECON_SUPPLEMENT_MONTH") * DUR_6M, "健康食品（半年分）", false);
        st.flags.supplement = true;
        st.flags.complementary = true;
        scheduleStory(st, "info_supp_check", 60, 180, r2.life.next());
        addHidden(st, "健康食品を補完的に利用。病状への影響は医学モデル上なし");
        return "毎朝、苦いエキスを飲むのが日課になった。効いているのかどうかは分からない。";
      } },
      { id: "pharm", label: "薬剤師に成分を見てもらう", apply: (st) => {
        adjust(st, { trustInDoctors: 4 });
        return "「今の薬と一緒に飲んで問題になる成分は見当たりませんが、がんに効くという根拠もありません。続けるなら、お財布と相談してくださいね」";
      } },
      { id: "no", label: "丁寧に断る", apply: () => "「気持ちだけ、ありがとう」と言った。" }
    ]
  },
  {
    id: "info_supp_check",
    category: "alternative",
    trigger: "queue",
    title: "飲んでいるもの、ありますか",
    topics: ["supplement"],
    verification: "narrative",
    condition: (s) => !!s.flags.supplement,
    text: () => "診察の終わりに、薬剤師から「ほかに飲んでいるお薬やサプリメントはありますか」と聞かれた。",
    choices: () => [
      { id: "tell", label: "正直に伝える", apply: (st) => {
        adjust(st, { trustInDoctors: 6, guilt: -4 });
        remember(st, "suppTold", "飲んでいたサプリメントを正直に伝えた");
        return "責められるかと思ったが、薬剤師は「教えてくださってありがとうございます」と言い、飲み合わせを調べてくれた。一つだけ、今の薬と一緒には避けたほうがいいものがあった。";
      } },
      { id: "hide", label: "「特にありません」と答える", apply: (st) => {
        adjust(st, { guilt: 4 });
        return "なぜ言えなかったのか、自分でもよく分からない。";
      } }
    ]
  },
  // ==================== 根拠の乏しい高額な自由診療 ====================
  {
    id: "alt_ad",
    category: "alternative",
    trigger: "random",
    ratePerYear: 0.5,
    cooldownDays: 365,
    verification: "assumption",
    sources: ["COST_ALT_CLINIC"],
    phases: ["treatment", "post", "surveillance", "progression"],
    condition: (s) => diagnosed(s) && (sns(s) > 0 || heavySymptoms(s) || s.psych.anxiety > 50 || !!s.flags.altCurious) && !s.flags.altClinic,
    title: "「切らない・副作用のない治療」",
    topics: ["altMedicine", "complementary"],
    text: () => "SNSに広告が流れてきた。「最新の◯◯免疫療法で、がん細胞だけを狙い撃ち。副作用ゼロ」。架空の「◯◯統合医療クリニック」の広告だ。体験談が何件も並び、初回カウンセリングは無料だという。\n（このクリニックと治療法は架空のものです）",
    choices: (s) => [
      { id: "ask", label: "主治医に相談してみる", apply: (st) => {
        adjust(st, { trustInDoctors: 8 });
        st.flags.altAsked = true;
        return "主治医は否定せずに話を聞き、「その治療は、効果を確かめた信頼できる研究結果がまだありません。費用や、今の治療との飲み合わせも心配です」と説明した。";
      } },
      { id: "buy", label: "申し込む（今の治療は続ける）", detail: "標準治療と併用。高額な自費の治療", apply: (st, r2) => {
        bookOneOff(st, P(st, "COST_ALT_CLINIC"), "自由診療（架空クリニック）", false);
        st.flags.altClinic = true;
        st.flags.complementary = true;
        adjust(st, { hope: 5, guilt: 5 });
        scheduleStory(st, "alt_clinic_upsell", 90, 200, r2.life.next());
        addHidden(st, "自由診療を受けたが、病状への影響は医学モデル上「なし」として扱った（効果を示す根拠がないため数値化しない）");
        return `${Math.round(P(st, "COST_ALT_CLINIC") / 1e4)}万円（架空の金額）を支払った。点滴を受けるたびに「効いている気がする」と思おうとした。`;
      } },
      ...onActiveTx(s) && discontinueOptions(s).stop ? [{ id: "switch", label: "今の治療をやめて切り替える", detail: "代替療法。標準治療を中止する", apply: (st, r2) => {
        bookOneOff(st, P(st, "COST_ALT_CLINIC"), "自由診療（架空クリニック）", false);
        st.flags.altClinic = true;
        adjust(st, { trustInDoctors: -15, hope: 10 });
        scheduleStory(st, "alt_clinic_upsell", 90, 200, r2.life.next());
        return switchToAlternative(st, r2, "自由診療への切り替え");
      } }] : [],
      { id: "ignore", label: "広告を閉じる", apply: () => "" }
    ]
  },
  {
    id: "alt_clinic_upsell",
    category: "alternative",
    trigger: "queue",
    title: "追加コースのご案内",
    verification: "placeholder",
    sources: ["ECON_ALT_CLINIC_EXTRA"],
    topics: ["altMedicine"],
    condition: (s) => !!s.flags.altClinic && s.phase !== "terminal",
    text: () => `クリニックから電話があった。「効果をより確かなものにするために、追加コースをおすすめします」。${Math.round(P(null, "ECON_ALT_CLINIC_EXTRA") / 1e4)}万円（ゲーム内の仮の金額）。通帳の残高が頭をよぎる。`,
    choices: (s) => [
      { id: "pay", label: "追加コースを申し込む", apply: (st) => {
        bookOneOff(st, P(st, "ECON_ALT_CLINIC_EXTRA"), "自由診療（追加コース）", false);
        adjust(st, { anxiety: 5, hope: 3 });
        return "振り込みを済ませた。家族には、金額を少なめに伝えた。";
      } },
      { id: "family", label: `${closeOne(s) !== "誰か" ? closeOne(s) : "家族"}に相談する`, apply: (st) => {
        adjust(st, { loneliness: -5 });
        remember(st, "clinicStop", "家族と話して、自由診療をやめた");
        return "「お金のことより、あなたが後悔しない方を」と言われ、二人で話し合って、もうやめることにした。";
      } },
      { id: "stop", label: "もうやめると伝える", apply: (st) => {
        adjust(st, { selfEfficacy: 5 });
        return "電話口の声が急に事務的になった。";
      } }
    ]
  },
  {
    id: "alt_diet",
    category: "alternative",
    trigger: "random",
    ratePerYear: 0.4,
    once: true,
    verification: "placeholder",
    sources: ["ECON_ALT_DIET_MONTH"],
    topics: ["complementary"],
    phases: infoPhases,
    condition: (s) => diagnosed(s) && (sns(s) > 0 || !!s.flags.altCurious),
    title: "「がんが消える食事」",
    text: () => "本屋の健康コーナーに「この食事で、がんが消える」という本が平積みになっていた。肉も砂糖も一切とらず、特定の野菜ジュースを1日2リットル。",
    choices: () => [
      { id: "balance", label: "バランスのよい食事と、体を動かす習慣を見直す", detail: "補完的な生活習慣の改善", apply: (st) => {
        adjust(st, { selfEfficacy: 6, wellbeing: 4 });
        st.flags.complementary = true;
        return "極端なことはやめて、野菜を一品増やし、毎日少し歩くことにした。栄養士にも相談した。";
      } },
      { id: "strict", label: "本の通りに徹底する", detail: "費用は自費。体重が減ることがある", apply: (st) => {
        bookOneOff(st, P(st, "ECON_ALT_DIET_MONTH") * DUR_6M, "特別な食事療法（半年分）", false);
        adjust(st, { hope: 4, wellbeing: -4 });
        remember(st, "strictDiet", "極端な食事療法を試した");
        addHidden(st, "極端な食事療法。病勢への影響は医学モデル上なし（体重減少・筋力低下は描写のみ）");
        return "3か月で体重が6キロ減った。家族と同じものを食べられないのが、思ったよりつらい。主治医には「体力が落ちると治療が続けにくくなります。栄養士と相談しましょう」と言われた。";
      } },
      { id: "pass", label: "手に取らずに通り過ぎる", apply: () => "" }
    ]
  },
  {
    id: "alt_return",
    category: "alternative",
    trigger: "queue",
    title: "戻ってもいいですか",
    topics: ["altMedicine", "complementary"],
    important: true,
    verification: "narrative",
    condition: (s) => !!s.flags.altInstead && s.phase !== "terminal",
    text: (s) => `標準治療を受けずに、しばらくたった。${heavySymptoms(s) ? "体のつらさが増えてきた。" : metastaticKnown(s) ? "検査の数字が、少しずつ上がっている。" : "体調は変わらないが、検査のたびにPSAの数字が気になる。"}定期受診の日、主治医が「今の治療について、もう一度お話ししませんか」と切り出した。`,
    choices: () => [
      { id: "return", label: "標準治療をもう一度考えたい", apply: (st) => {
        returnToStandard(st);
        adjust(st, { trustInDoctors: 10, guilt: -5, hope: 5 });
        remember(st, "altReturn", "代替療法から標準治療に戻った");
        return "「戻ってきてくださってうれしいです」。主治医はそれ以上何も言わず、今の病状をもとに選択肢を説明し始めた。";
      } },
      { id: "continue", label: "今の方法を続けたい", apply: (st, r2) => {
        adjust(st, { acceptance: 4 });
        scheduleStory(st, "alt_return", 180, 360, r2.life.next());
        return "主治医は「わかりました。検査は続けましょう。いつでも気持ちが変わったら言ってください」と言った。";
      } }
    ]
  },
  // ==================== 補完療法（標準治療と一緒に行う） ====================
  {
    id: "comp_exercise",
    category: "supportive",
    trigger: "random",
    ratePerYear: 0.8,
    once: true,
    verification: "narrative",
    topics: ["complementary", "adt"],
    phases: ["treatment", "post", "progression"],
    condition: (s) => s.treatment.adtActive,
    title: "運動療法",
    text: () => "ホルモン療法を続けている人向けの運動教室の案内をもらった。「ホルモン療法による筋力や骨の衰え、疲れやすさに、運動が役立つことが分かってきています」と看護師は言う。",
    choices: () => [
      { id: "join", label: "参加する", apply: (st) => {
        adjust(st, { selfEfficacy: 8, wellbeing: 5, loneliness: -4 });
        st.flags.complementary = true;
        remember(st, "exerciseClass", "運動教室に通った");
        return "週2回の教室に通い始めた。最初はゴムバンド1本で息が上がったが、3か月で階段が楽になった。";
      } },
      { id: "home", label: "家で散歩から始める", apply: (st) => {
        adjust(st, { selfEfficacy: 4 });
        return "毎朝20分歩くことにした。";
      } }
    ]
  },
  {
    id: "comp_kampo_acu",
    category: "supportive",
    trigger: "random",
    ratePerYear: 0.6,
    once: true,
    verification: "placeholder",
    sources: ["ECON_ACUPUNCTURE_SESSION"],
    topics: ["complementary", "supplement"],
    phases: ["treatment", "post", "progression"],
    condition: (s) => heavySymptoms(s),
    title: "漢方と鍼",
    text: (s) => {
      var _a;
      return `${((_a = s.symptoms.find((x2) => x2.grade >= 2)) == null ? void 0 : _a.name) ?? "副作用"}がつらい。知人から「漢方や鍼で楽になった」と聞いた。`;
    },
    choices: () => [
      { id: "doctor", label: "主治医に相談して、漢方薬を処方してもらう", apply: (st) => {
        adjust(st, { trustInDoctors: 5, anxiety: -3 });
        st.flags.complementary = true;
        return "主治医は今の薬との飲み合わせを確かめたうえで、症状に合わせた漢方薬を処方してくれた（保険診療）。少し楽になった気がする。";
      } },
      { id: "acu", label: "鍼灸院に通ってみる（治療は続ける）", detail: `自費・1回${Math.round(P(null, "ECON_ACUPUNCTURE_SESSION") / 1e3)}千円ほど（仮）`, apply: (st) => {
        bookOneOff(st, P(st, "ECON_ACUPUNCTURE_SESSION") * 10, "鍼灸（10回）", false);
        adjust(st, { wellbeing: 5, anxiety: -4 });
        st.flags.complementary = true;
        return "施術のあとは体が軽く、よく眠れた。がんの治療をしていることは鍼灸師にも伝えた。";
      } },
      { id: "no", label: "今はいい", apply: () => "" }
    ]
  },
  {
    id: "comp_salon",
    category: "supportive",
    trigger: "random",
    ratePerYear: 0.4,
    once: true,
    verification: "narrative",
    topics: ["complementary"],
    phases: infoPhases,
    condition: (s) => diagnosed(s) && s.psych.anxiety > 35,
    title: "がんサロンのリラクセーション",
    text: () => "病院のがんサロンで、呼吸法とストレッチの会があると聞いた。",
    choices: () => [
      { id: "join", label: "参加する", apply: (st) => {
        adjust(st, { anxiety: -8, loneliness: -6 });
        st.flags.complementary = true;
        return byTrait(st, { stubborn: "ばかばかしいと思っていたが、終わるころには肩の力が抜けていた。", default: "ゆっくり息を吐くと、胸のつかえが少し下りた気がした。" });
      } },
      { id: "no", label: "自分には合わない", apply: () => "" }
    ]
  },
  // ==================== セカンドオピニオン・患者会・治験 ====================
  {
    id: "info_second_opinion",
    category: "info",
    trigger: "queue",
    title: "セカンドオピニオン外来",
    topics: ["secondOpinion"],
    verification: "placeholder",
    sources: ["ECON_SECOND_OPINION_FEE"],
    once: true,
    condition: (s) => diagnosed(s),
    text: () => `主治医に「ほかの先生の意見も聞きたい」と伝えると、嫌な顔ひとつせず紹介状と検査データを用意してくれた。がん診療の拠点病院のセカンドオピニオン外来の相談料は、${Math.round(P(null, "ECON_SECOND_OPINION_FEE") / 1e4)}万円ほど（自費・仮の金額）。
別の病院の医師は「主治医の先生の方針は、今の病状に合った妥当なものだと思います」と話し、治療の目的と見通しを、少し違う言葉でもう一度説明してくれた。`,
    onFire: (s, r2) => {
      bookOneOff(s, P(s, "ECON_SECOND_OPINION_FEE"), "セカンドオピニオン相談料", false);
      adjust(s, { trustInDoctors: 10, anxiety: -6 });
      remember(s, "secondOpinion", "セカンドオピニオンを受けた");
      if (s.disease.known.crpcKnownDay !== null && r2.life.next() < 0.4) s.queue.push("info_trial");
    }
  },
  {
    id: "patient_group",
    category: "info",
    trigger: "random",
    ratePerYear: 0.3,
    once: true,
    verification: "narrative",
    phases: ["post", "surveillance", "remission", "progression"],
    condition: (s) => diagnosed(s),
    title: "患者会の案内",
    text: () => "病院の掲示板に、前立腺がんの患者会の案内が貼ってあった。",
    choices: () => [
      { id: "join", label: "参加してみる", apply: (st, r2) => {
        adjust(st, { loneliness: -15, hope: 5 });
        st.flags.patientGroup = true;
        scheduleStory(st, "patient_group_talk", 90, 300, r2.life.next());
        return "同じ病気の人たちと話した。尿もれパッドの話で笑い合えるとは思わなかった。";
      } },
      { id: "no", label: "今はやめておく", apply: () => "" }
    ]
  },
  {
    id: "patient_group_talk",
    category: "info",
    trigger: "queue",
    title: "患者会で聞いた話",
    topics: ["clinicalTrial", "infoQuality"],
    verification: "narrative",
    condition: (s) => !!s.flags.patientGroup && s.phase !== "dead" && s.phase !== "terminal",
    text: () => "患者会の例会。ある人は治験に参加した経験を、ある人は高い健康食品をやめた話をした。「結局、いちばん役に立ったのは、主治医に何でも聞けるようになったことかな」と誰かが笑った。",
    choices: (s) => [
      { id: "trial", label: "治験の話をもっと詳しく聞く", apply: (st) => {
        st.queue.push("info_trial");
        return "";
      } },
      { id: "share", label: byTrait(s, { quiet: "黙って聞いている", default: "自分の経験も話す" }), apply: (st) => {
        adjust(st, { loneliness: -8, selfEfficacy: 4 });
        remember(st, "groupShare", "患者会で経験を分かち合った");
        return "帰り道、「また来月」と手を振った。";
      } }
    ]
  },
  {
    id: "info_trial",
    category: "info",
    trigger: "queue",
    title: "治験という選択肢",
    topics: ["clinicalTrial"],
    once: true,
    verification: "placeholder",
    sources: ["ECON_TRIAL_TRAVEL"],
    condition: (s) => diagnosed(s) && s.phase !== "terminal",
    text: () => "新しい薬を試す「治験」があると知った。公的な臨床研究のデータベースで検索すると、前立腺がんの治験がいくつか見つかった。参加には、病状・前に受けた治療・体の状態などの条件がある。",
    choices: (s) => [
      { id: "ask", label: "主治医に相談し、実施している病院で説明を聞く", apply: (st, r2) => {
        bookOneOff(st, P(st, "ECON_TRIAL_TRAVEL"), "治験の説明を聞くための交通費", false);
        const eligible2 = st.patient.ecog <= 1 && st.disease.known.crpcKnownDay !== null && r2.life.next() < 0.35;
        remember(st, "trialAsked", "治験の説明を聞きに行った");
        if (eligible2) {
          st.flags.trialCandidate = true;
          adjust(st, { hope: 8 });
          return "「条件を満たす可能性があります」。ただし、新しい薬に割り当てられるかどうかは選べず、効果も副作用も確かめている途中だと説明された。次に治療を変えるときに、候補の一つとして主治医と相談することになった。\n（このゲームでは、治験薬そのものの効果は扱いません）";
        }
        adjust(st, { hope: -2 });
        return "説明を聞いたが、今の病状や、これまでに受けた治療の条件が合わず、今回は対象にならなかった。「条件は治験ごとに違うので、また新しいものが出たら探しましょう」。";
      } },
      { id: "no", label: byTrait(s, { worrier: "実験台になるようで怖い。今はやめておく", default: "今は今の治療に集中する" }), apply: () => "" }
    ]
  },
  {
    id: "info_news_drug",
    category: "info",
    trigger: "random",
    ratePerYear: 0.4,
    once: true,
    verification: "narrative",
    topics: ["clinicalTrial", "infoQuality"],
    phases: ["treatment", "progression", "surveillance"],
    condition: (s) => diagnosed(s),
    title: "「夢の新薬」のニュース",
    text: () => "朝のニュースで「前立腺がんに夢の新薬、海外で好成績」と報じていた。",
    choices: () => [
      { id: "ask", label: "次の診察で、自分に使えるのか聞いてみる", apply: (st) => {
        adjust(st, { trustInDoctors: 4 });
        return "主治医は記事を見て、「海外の研究の段階で、日本で使えるかはまだ決まっていません。対象になる人の条件もあります。動きがあったらお知らせしますね」と言った。";
      } },
      { id: "hope", label: "少し希望を持つ", apply: (st) => {
        adjust(st, { hope: 5 });
        return "新聞の切り抜きを手帳に挟んだ。";
      } }
    ]
  },
  // ==================== 緩和ケアについて知る ====================
  {
    id: "info_palliative_myth",
    category: "palliative",
    trigger: "random",
    ratePerYear: 0.8,
    once: true,
    verification: "narrative",
    topics: ["palliative"],
    phases: ["progression", "treatment"],
    condition: (s) => metastaticKnown(s) && !s.flags.palliativeConsult,
    title: "緩和ケアは最期の場所？",
    text: (s) => `「緩和ケア」と聞くと、${byTrait(s, { worrier: "もう治療はできない、という宣告のように聞こえる。", default: "人生の最期に入る場所、という印象しかない。" })}がん相談支援センターのパンフレットには「診断されたときから、治療と一緒に受けられます」と書いてあった。`,
    choices: () => [
      { id: "learn", label: "外来で話だけ聞いてみる", apply: (st) => {
        st.flags.palliativeConsult = true;
        adjust(st, { anxiety: -8, trustInDoctors: 4, loneliness: -4 });
        remember(st, "palliativeEarly", "治療中から緩和ケア外来に通った");
        return "痛み止めの使い方を見直し、夜眠れるようになった。「がんの治療は主治医と、つらさのことは私たちと。両方で支えます」と言われた。";
      } },
      { id: "later", label: "まだ自分には早いと思う", apply: (st) => {
        adjust(st, { acceptance: -2 });
        return "";
      } }
    ]
  }
];
const notTerminal$3 = ["pre", "workup", "deciding", "treatment", "post", "surveillance", "remission", "progression"];
const LIFE_EVENTS = [
  {
    id: "pre_intro",
    category: "daily",
    trigger: "queue",
    title: "いつもの朝",
    verification: "narrative",
    text: (s) => {
      const p2 = s.patient;
      const fam = wife(s) ? `妻の${wife(s).name}と` : kids(s).length ? "" : "一人で";
      return `${nm(s)}、${age(s)}歳。${p2.region}で${fam}暮らしている。${p2.workStatus === "retired" ? "仕事は退職し、" : `${p2.occupation}として働き、`}休日は${hobby(s)}が楽しみだ。
性格は${p2.personality}。口癖のように「${p2.values}」と言う。
いつか叶えたいのは、${p2.dream}。`;
    },
    onFire: (s) => {
      s.queue.push("pre_promise");
    }
  },
  {
    id: "pre_promise",
    category: "family",
    trigger: "queue",
    title: "約束",
    memory: true,
    verification: "narrative",
    text: (s) => grands(s).length ? `孫の${grands(s)[0].name}が「じいじ、今度いっしょに旅行に行こうよ」と言った。` : `${closeOne(s) !== "誰か" ? closeOne(s) : "古い友人"}と、昔行った温泉の話になった。「もう一度行こう」と盛り上がった。`,
    choices: () => [
      { id: "promise", label: "「よし、約束だ」と指切りする", apply: (st) => {
        st.flags.promiseTrip = st.day;
        st.flags.promiseWith = grands(st).length ? `孫の${grands(st)[0].name}` : closeOne(st) !== "誰か" ? closeOne(st) : "古い友人";
        remember(st, "promise", `${st.flags.promiseWith}との旅行の約束`);
        adjust(st, { hope: 5, wellbeing: 5 });
        return "カレンダーに丸をつけた。";
      } },
      { id: "later", label: "「そのうちな」と笑ってごまかす", apply: () => "" }
    ]
  },
  {
    id: "daily_hobby",
    category: "hobby",
    trigger: "random",
    ratePerYear: 1.2,
    cooldownDays: 150,
    phases: notTerminal$3,
    verification: "narrative",
    title: (s) => `${hobby(s)}`,
    text: (s) => heavySymptoms(s) ? `${hobbyScene(s, "daily_hobby")}${innerVoice(s, { calm: "少しだけ以前の自分に戻れた気がした。", anxious: "心から楽しむことはできなかった。", low: "何をしても気持ちが晴れない。" })}` : `${hobbyScene(s, "daily_hobby")}${innerVoice(s, { calm: "", anxious: "楽しいはずなのに、ふと病院のことが頭をよぎる。", low: "以前ほど心が弾まない。" })}`,
    onFire: (s) => adjust(s, { wellbeing: 4, anxiety: -3 })
  },
  {
    id: "daily_dinner",
    category: "family",
    trigger: "random",
    ratePerYear: 0.8,
    cooldownDays: 200,
    phases: notTerminal$3,
    verification: "narrative",
    condition: (s) => s.family.some((f2) => f2.alive && (f2.relation === "son" || f2.relation === "daughter")),
    title: "家族の食卓",
    memory: true,
    text: (s) => `${kids(s)[0].name}が${grands(s).length ? "孫を連れて" : ""}帰ってきた。${diagnosed(s) ? "病気の話は少しだけして、あとはいつものように笑った。" : "にぎやかな夕食になった。"}`,
    onFire: (s) => adjust(s, { loneliness: -8, wellbeing: 5 })
  },
  {
    id: "daily_birthday",
    category: "family",
    trigger: "random",
    ratePerYear: 0.6,
    cooldownDays: 300,
    phases: notTerminal$3,
    verification: "narrative",
    condition: (s) => !!wife(s),
    title: "妻の誕生日",
    memory: true,
    text: (s) => `妻の${wife(s).name}の${ageAt(wife(s).birthDay, s.day)}歳の誕生日。${s.patient.personality.includes("無口") ? "照れくさくて、黙ってケーキを買って帰った。" : "近所の店で小さなお祝いをした。"}`,
    onFire: (s) => {
      const w2 = wife(s);
      if (w2) w2.closeness = Math.min(100, w2.closeness + 3);
      adjust(s, { wellbeing: 3 });
    }
  },
  {
    id: "daily_reunion",
    category: "daily",
    trigger: "random",
    ratePerYear: 0.35,
    cooldownDays: 500,
    phases: notTerminal$3,
    verification: "narrative",
    title: "同窓会の知らせ",
    text: () => "高校の同窓会の案内が届いた。",
    choices: (s) => [
      { id: "go", label: "参加する", apply: (st) => {
        adjust(st, { loneliness: -10, wellbeing: 5 });
        return diagnosed(st) ? "病気のことを話すと、二人が「実は自分も」と打ち明けた。みんな何かを抱えていた。" : "昔の仲間と朝まで語り合った。";
      } },
      { id: "skip", label: heavySymptoms(s) ? "体調が心配なので欠席する" : "今回は欠席する", apply: (st) => {
        adjust(st, { loneliness: 5 });
        return "";
      } }
    ]
  },
  {
    id: "work_busy",
    category: "work",
    trigger: "random",
    ratePerYear: 0.6,
    cooldownDays: 300,
    phases: ["pre", "post", "remission", "surveillance"],
    verification: "narrative",
    condition: (s) => working(s),
    title: "仕事の日々",
    text: (s) => s.patient.employment === "selfEmployed" ? "繁忙期で、朝から晩まで働いた。常連さんに「元気だねえ」と言われた。" : "大きな案件が終わり、同僚と打ち上げに行った。若い同僚に頼られるのは悪くない。",
    onFire: (s) => adjust(s, { selfEfficacy: 3 })
  },
  {
    id: "trip_conflict",
    category: "family",
    trigger: "random",
    ratePerYear: 3,
    once: true,
    phases: ["treatment", "post", "progression"],
    verification: "narrative",
    condition: (s) => !!s.flags.promiseTrip && !s.flags.tripDone && heavySymptoms(s),
    title: "約束の旅行",
    text: (s) => `${s.flags.promiseWith ?? grandOrFamily(s)}と約束した旅行の日が近づいてきた。でも今の体調で、長い移動ができるだろうか。`,
    choices: () => [
      { id: "postpone", label: "延期してもらう", apply: (st) => {
        st.flags.tripPostponed = true;
        adjust(st, { guilt: 8 });
        return "「元気になったら必ず行こう」と約束し直した。";
      } },
      { id: "near", label: "近場の日帰り旅行に変更する", apply: (st) => {
        st.flags.tripDone = true;
        remember(st, "tripDone", "約束の旅行の代わりに行った海辺の日帰り旅行");
        adjust(st, { wellbeing: 8 });
        addLog(st, "family", "近場への小旅行", "電車で1時間の海辺の町へ。トイレの場所を事前に調べておいた。波打ち際ではしゃぐ声を、ベンチから眺めた。", { memory: true });
        return "";
      } },
      { id: "talk", label: "家族と相談して予定通り行く", apply: (st) => {
        st.flags.tripDone = true;
        remember(st, "tripDone", "体調をおして出かけた約束の旅行");
        adjust(st, { wellbeing: 10, selfEfficacy: 5 });
        addLog(st, "family", "約束の旅行", "休憩を多めにとる計画を家族が立ててくれた。疲れたけれど、行ってよかった。", { memory: true });
        return "";
      } }
    ]
  },
  {
    id: "trip_fulfilled",
    category: "family",
    trigger: "random",
    ratePerYear: 1.5,
    once: true,
    phases: ["remission", "surveillance", "post", "pre"],
    verification: "narrative",
    memory: true,
    condition: (s) => !!s.flags.promiseTrip && !s.flags.tripDone && !heavySymptoms(s) && s.day - s.flags.promiseTrip > 200,
    title: "約束の旅行",
    text: (s) => `${formatYM(s.day)}、${s.flags.promiseWith ?? grandOrFamily(s)}との約束の旅行に出かけた。${s.flags.tripPostponed ? "一度は延期した旅だった。" : ""}写真をたくさん撮った。`,
    onFire: (s) => {
      s.flags.tripDone = true;
      remember(s, "tripDone", `${s.flags.promiseWith ?? "家族"}と行った約束の旅行`);
      adjust(s, { wellbeing: 10, hope: 5 });
    }
  },
  {
    id: "fam_marriage",
    category: "family",
    trigger: "random",
    ratePerYear: 0.15,
    phases: notTerminal$3,
    verification: "narrative",
    memory: true,
    condition: (s) => kids(s).some((c) => !c.married && ageAt(c.birthDay, s.day) >= 26 && ageAt(c.birthDay, s.day) <= 42),
    title: (s) => {
      var _a;
      return `${(_a = kids(s).find((c) => !c.married && ageAt(c.birthDay, s.day) >= 26)) == null ? void 0 : _a.name}の結婚`;
    },
    text: (s) => {
      const c = kids(s).find((x2) => !x2.married && ageAt(x2.birthDay, s.day) >= 26);
      return `${c.name}が結婚相手を連れてきた。${diagnosed(s) ? "「式には絶対出てね」と言われた。" : ""}`;
    },
    onFire: (s) => {
      const c = kids(s).find((x2) => !x2.married && ageAt(x2.birthDay, s.day) >= 26);
      if (c) {
        c.married = true;
        c.livesWith = false;
      }
      adjust(s, { hope: 8, wellbeing: 8 });
      scheduleStory(s, "fam_wedding", 120, 270, 0.5);
    }
  },
  {
    id: "fam_grandchild",
    category: "family",
    trigger: "random",
    ratePerYear: 0.2,
    phases: notTerminal$3,
    verification: "narrative",
    memory: true,
    cooldownDays: 500,
    condition: (s) => kids(s).some((c) => c.married && ageAt(c.birthDay, s.day) <= 42),
    title: "孫の誕生",
    important: true,
    text: (s) => {
      const c = kids(s).find((x2) => x2.married && ageAt(x2.birthDay, s.day) <= 42);
      return `${c.name}のところに赤ちゃんが生まれた。小さな手が、指をぎゅっと握った。`;
    },
    onFire: (s, r2) => {
      const c = kids(s).find((x2) => x2.married && ageAt(x2.birthDay, s.day) <= 42);
      let gName = r2.life.pick(CHILD_GIVEN);
      if (s.family.some((f2) => f2.name === gName)) gName = CHILD_GIVEN.find((n2) => !s.family.some((f2) => f2.name === n2)) ?? gName;
      s.family.push({ id: `g${s.day}`, relation: "grandchild", name: gName, birthDay: s.day, alive: true, deathDay: null, job: "未就学", livesWith: false, monthlyIncome: 0, closeness: 70, burden: 0, note: `${c.name}の子` });
      adjust(s, { hope: 12, wellbeing: 10 });
    }
  },
  {
    id: "fam_quarrel",
    category: "family",
    trigger: "random",
    ratePerYear: 0.5,
    cooldownDays: 300,
    phases: notTerminal$3,
    verification: "narrative",
    condition: (s) => diagnosed(s) && s.psych.anxiety > 45 && s.family.some((f2) => f2.alive && f2.livesWith),
    title: "小さな衝突",
    text: (s) => `${closeOne(s)}に「もっと体のことを考えて」と言われ、つい声を荒らげてしまった。`,
    choices: () => [
      { id: "sorry", label: "後で謝る", apply: (st) => {
        adjust(st, { anger: -10, guilt: -5 });
        const c = st.family.find((f2) => f2.alive && f2.livesWith);
        if (c) c.closeness = Math.min(100, c.closeness + 5);
        return "「心配してくれてたんだよな」。それだけ言うのが精一杯だった。";
      } },
      { id: "silent", label: "黙って部屋にこもる", apply: (st) => {
        adjust(st, { loneliness: 10, anger: 5 });
        const c = st.family.find((f2) => f2.alive && f2.livesWith);
        if (c) c.closeness = Math.max(0, c.closeness - 5);
        return "";
      } }
    ]
  },
  {
    id: "fam_spouse_ill",
    category: "family",
    trigger: "random",
    ratePerYear: 0.06,
    once: true,
    phases: notTerminal$3,
    verification: "narrative",
    condition: (s) => !!wife(s) && ageAt(wife(s).birthDay, s.day) >= 65,
    title: "妻の入院",
    text: (s) => `妻の${wife(s).name}が転んで足を骨折し、入院した。家のことを全部自分でやるのは初めてだ。`,
    choices: () => [
      { id: "care", label: "毎日見舞いに行き、家事も覚える", apply: (st) => {
        const w2 = wife(st);
        if (w2) w2.closeness = Math.min(100, w2.closeness + 10);
        adjust(st, { selfEfficacy: 5 });
        return "味噌汁の作り方を、電話で教わった。";
      } },
      { id: "help", label: "子どもや地域のサービスに助けを求める", apply: (st) => {
        adjust(st, { loneliness: -5 });
        return "介護保険の相談窓口に電話をした。";
      } }
    ]
  },
  {
    id: "econ_kogaku",
    category: "economy",
    trigger: "queue",
    title: "高額療養費制度",
    topics: ["kogaku"],
    once: true,
    verification: "placeholder",
    sources: [],
    text: (s) => `会計窓口で「高額療養費制度の対象になります」と説明を受けた。ひと月の医療費の自己負担には、収入に応じた上限があるらしい。${s.economy.kogakuBracket ? `（ゲーム内の区分：${s.economy.kogakuBracket}）` : ""}
※ゲーム内の区分と上限額は簡略化した仮データです（令和8年8月の見直しは未反映）。`,
    onFire: (s) => adjust(s, { anxiety: -5 })
  },
  {
    id: "remission_5y",
    category: "aging",
    trigger: "random",
    ratePerYear: 4,
    once: true,
    phases: ["remission"],
    verification: "narrative",
    memory: true,
    condition: (s) => typeof s.flags.curativeEndDay === "number" && s.day - s.flags.curativeEndDay > 1826,
    title: "5年目の診察",
    text: () => "「治療から5年が経ちました。PSAも落ち着いています。これからは年に1回の受診にしましょう」\n病院を出ると、春の風が吹いていた。",
    onFire: (s) => adjust(s, { hope: 15, anxiety: -15, wellbeing: 10 })
  },
  {
    id: "aging_reflection",
    category: "aging",
    trigger: "random",
    ratePerYear: 0.25,
    cooldownDays: 900,
    phases: ["remission", "surveillance", "pre"],
    verification: "narrative",
    title: "年を重ねる",
    text: (s) => `${age(s)}歳。${s.patient.dream}――${innerVoice(s, { calm: "まだ諦めたわけではない。", anxious: "あとどれくらい時間があるのだろう。", low: "そんな夢を持っていたことも、忘れかけていた。" })}`
  },
  {
    id: "grand_school",
    category: "family",
    trigger: "random",
    ratePerYear: 0.4,
    cooldownDays: 365,
    phases: notTerminal$3,
    verification: "narrative",
    memory: true,
    condition: (s) => grands(s).some((g) => {
      const a = ageAt(g.birthDay, s.day);
      return a === 6 || a === 12 || a === 18;
    }),
    title: (s) => {
      const g = grands(s).find((x2) => [6, 12, 18].includes(ageAt(x2.birthDay, s.day)));
      const a = ageAt(g.birthDay, s.day);
      return `${g.name}の${a === 6 ? "入学" : a === 12 ? "卒業" : "高校卒業"}`;
    },
    text: (s) => {
      const g = grands(s).find((x2) => [6, 12, 18].includes(ageAt(x2.birthDay, s.day)));
      return `${g.name}の${ageAt(g.birthDay, s.day) === 6 ? "ランドセル姿" : "晴れ姿"}を見た。${diagnosed(s) ? "見られてよかった、と心から思った。" : ""}`;
    },
    onFire: (s) => adjust(s, { hope: 5, wellbeing: 6 })
  }
];
const anySymptom = (s, ids) => ids.some((id2) => hasSymptom(s, id2));
const hadTx = (s, ids) => s.treatment.history.some((t2) => ids.some((id2) => t2.id === id2 || t2.id.startsWith(id2)));
const chemoOn = (s) => !!s.treatment.current && ["mcrpc_doc", "mcrpc_caba", "mhspc_triplet"].includes(s.treatment.current.id);
const yearsSinceTx = (s, ids) => {
  const t2 = s.treatment.history.find((x2) => ids.some((id2) => x2.id === id2 || x2.id.startsWith(id2)));
  return t2 ? (s.day - t2.startDay) / 365.25 : 0;
};
const active = ["treatment", "post", "surveillance", "remission", "progression"];
function hobbyStrain(h) {
  if (h.includes("ゴルフ")) return "ドライバーの飛距離が、去年より30ヤードも落ちた。仲間の打球を見送るばかりだ。";
  if (h.includes("登山")) return "いつもの低山で、途中の休憩所から先へ進めなかった。下りの膝が笑う。";
  if (h.includes("釣り")) return "クーラーボックスを持ち上げるのがひと苦労だ。堤防の階段で何度も立ち止まった。";
  if (h.includes("菜園") || h.includes("畑")) return "鍬を振るうと、すぐに腕が上がらなくなる。畝を一本作るのに半日かかった。";
  if (h.includes("盆栽")) return "鉢を棚から下ろすだけで息が上がる。大きな鉢は妻に手伝ってもらった。";
  if (h.includes("写真")) return "重いレンズを提げて歩くと、肩と腕がすぐに疲れる。三脚を置いて出かけるようになった。";
  if (h.includes("散歩") || h.includes("寺社")) return "お寺の長い石段の前で、しばらく見上げていた。";
  if (h.includes("カラオケ")) return "立って歌うと足がふらつく。座って歌うと声が出ない。";
  return `${h}を続ける体力が、少しずつ落ちている。`;
}
function chemoCourse(s) {
  const seed = Math.abs(s.seeds.patient) >>> 0;
  const peakDay = 2 + seed % 5;
  const recoveryDays = 5 + (seed >>> 3) % 10;
  const severe = (seed >>> 7) % 3 === 0;
  const peakText = peakDay <= 2 ? "点滴の翌々日には、もう体が重くなる" : peakDay >= 5 ? `点滴の直後は平気なのに、${peakDay}日目ごろにどっと疲れが来る` : `点滴から${peakDay}日目が一番つらい`;
  const recoveryText = recoveryDays <= 7 ? "一週間もすると、けろりと食欲が戻ってくる。" : recoveryDays >= 12 ? "回復に2週間近くかかり、元気な日は次の点滴の直前の数日だけだ。" : "10日ほどで、少しずつ食欲が戻ってくる。";
  return { peakDay, recoveryDays, severe, peakText, recoveryText };
}
const SIDE_EFFECT_LIFE_EVENTS = [
  // ---- 尿失禁と外出・旅行 ----
  {
    id: "ael_incont_outing",
    category: "adverse",
    trigger: "random",
    ratePerYear: 2,
    cooldownDays: 240,
    phases: active,
    verification: "narrative",
    condition: (s) => hasSymptom(s, "rp_incont"),
    title: (s) => nth(s, "ael_incont_outing", ["親戚の法事", "孫の発表会", "友人の還暦祝い"]),
    text: (s) => `${nth(s, "ael_incont_outing", ["親戚の法事に呼ばれた。読経が1時間、そのあと会食が2時間。", "孫の発表会。客席に座ったら、終わるまで2時間は動けない。", "友人の祝いの席。乾杯のビールを、どれだけ飲んでいいものか迷う。"])}${byTrait(s, { worrier: "会場のトイレの位置を、地図アプリで何度も確かめた。", optimist: "「まあ何とかなるさ」と思いつつ、念のため替えのパッドを2枚鞄に入れた。", default: "途中で席を立つことになるだろうか。" })}`,
    choices: () => [
      { id: "prepare", label: "通路側の席にしてもらい、準備して出席する", apply: (st) => {
        bookOneOff(st, P(st, "ECON_PAD_MONTHLY") * 6, "尿もれパッド（半年分）", false);
        adjust(st, { selfEfficacy: 6, anxiety: -3 });
        remember(st, "incontOuting", "準備をして法事に出た");
        return "途中で一度だけ席を外した。誰も気にしていなかった。帰りの車で、ほっと息をついた。";
      } },
      { id: "tell", label: `${"事情を話して"}会食だけ早めに失礼する`, apply: (st) => {
        adjust(st, { loneliness: -3 });
        remember(st, "incontOuting", "事情を話して早めに帰った");
        return "従兄弟が「うちの親父も手術のあと同じだったよ」と小声で言った。";
      } },
      { id: "skip", label: "体調を理由に欠席する", apply: (st) => {
        adjust(st, { loneliness: 8, guilt: 4 });
        remember(st, "incontOuting", "法事を欠席した");
        return "お供えだけ送った。電話口の叔母の声が少し寂しそうだった。";
      } }
    ]
  },
  {
    id: "ael_incont_trip",
    category: "adverse",
    trigger: "random",
    ratePerYear: 1.5,
    once: true,
    phases: ["post", "surveillance", "remission"],
    verification: "narrative",
    condition: (s) => hasSymptom(s, "rp_incont") && !s.flags.tripDone,
    title: "バス旅行の誘い",
    text: (s) => `${s.flags.promiseWith ? `${s.flags.promiseWith}との約束の旅行の話も気になっている。そんな折、` : ""}町内会の日帰りバス旅行に誘われた。サービスエリアまでは2時間。${recall(s, "incontOuting") ? `（${recall(s, "incontOuting").text}ときのことを思い出す）` : ""}`,
    choices: () => [
      { id: "go", label: "前の席を確保して参加する", apply: (st) => {
        adjust(st, { selfEfficacy: 8, wellbeing: 6 });
        remember(st, "busTrip", "バス旅行に参加できた");
        return "運転手さんに事情を話すと「遠慮なく言ってください」と言ってくれた。久しぶりの遠出は、思っていたよりずっと楽しかった。";
      } },
      { id: "car", label: "家族の車で、自分のペースで行く", apply: (st) => {
        adjust(st, { wellbeing: 5 });
        remember(st, "busTrip", "家族の車で出かけた");
        return `${closeOne(st)}が運転してくれた。コンビニに寄るたびに笑われた。`;
      } },
      { id: "no", label: "まだ自信がないので断る", apply: (st) => {
        adjust(st, { loneliness: 5, selfEfficacy: -3 });
        return "";
      } }
    ]
  },
  // ---- 性機能障害と夫婦関係 ----
  {
    id: "ael_couple",
    category: "family",
    trigger: "random",
    ratePerYear: 1.2,
    once: true,
    phases: active,
    verification: "narrative",
    condition: (s) => !!wife(s) && anySymptom(s, ["rp_ed", "rt_ed", "adt_libido"]) && !!s.fired.ae_sexual,
    title: "夫婦の夜",
    text: (s) => {
      const talked = s.choices.some((c) => c.eventId === "ae_sexual" && c.choiceId === "talk");
      return talked ? `あの日正直に話してから、${wife(s).name}とは前より話すようになった。それでも、隣の布団で背中を向けて眠る夜、何かが変わってしまったと感じる。` : `${wife(s).name}には、まだきちんと話せていない。夜になると、なんとなく先に寝たふりをしてしまう。${voice(s, { guilt: "自分のせいで寂しい思いをさせている気がする。", loneliness: "同じ部屋にいるのに、ひとりのようだ。", calm: "" })}`;
    },
    choices: (s) => [
      { id: "date", label: "昔よく行った喫茶店に二人で出かける", apply: (st) => {
        const w2 = wife(st);
        if (w2) w2.closeness = Math.min(100, w2.closeness + 8);
        adjust(st, { loneliness: -8, wellbeing: 5 });
        remember(st, "coupleDate", `${w2 == null ? void 0 : w2.name}と昔の喫茶店に行った`);
        scheduleStory(st, "ael_couple_later", 300, 500, 0.5);
        return "店はリフォームされていたが、ナポリタンの味は同じだった。帰り道、どちらからともなく手をつないだ。";
      } },
      { id: "doctor", label: "夫婦で一度、主治医や看護師に相談してみる", apply: (st) => {
        adjust(st, { trustInDoctors: 6, loneliness: -5 });
        remember(st, "coupleDate", "夫婦で相談外来に行った");
        scheduleStory(st, "ael_couple_later", 300, 500, 0.5);
        return "「こういう相談はよくあります」と看護師は言った。妻は帰り道、「来てよかった」と言った。";
      } },
      { id: "silent", label: byTrait(s, { quiet: "言葉にできないまま、いつも通り過ごす", default: "触れないまま、いつも通り過ごす" }), apply: (st) => {
        adjust(st, { loneliness: 6 });
        scheduleStory(st, "ael_couple_later", 300, 500, 0.5);
        return "";
      } }
    ]
  },
  {
    id: "ael_couple_later",
    category: "family",
    trigger: "queue",
    title: "形の変わった夫婦",
    memory: true,
    verification: "narrative",
    condition: (s) => !!wife(s) && s.phase !== "dead",
    text: (s) => recall(s, "coupleDate") ? `${recall(s, "coupleDate").text}あの日から、夫婦の形は少し変わった。夜の散歩が日課になり、${wife(s).name}は道端の花の名前をよく教えてくれる。` : `結局、あのことはきちんと話さないままだった。ある夜、${wife(s).name}がぽつりと「私はあなたが元気でいてくれたらそれでいいのよ」と言った。`,
    onFire: (s) => {
      adjust(s, { loneliness: -6, wellbeing: 4 });
      remember(s, "coupleWalk", "夜の散歩");
    }
  },
  // ---- ホットフラッシュと睡眠 ----
  {
    id: "ael_hotflash_sleep",
    category: "adverse",
    trigger: "random",
    ratePerYear: 2,
    cooldownDays: 300,
    phases: active,
    verification: "narrative",
    condition: (s) => hasSymptom(s, "adt_hotflash"),
    title: "眠れない夜",
    text: (s) => `${nth(s, "ael_hotflash_sleep", ["午前2時、また汗びっしょりで目が覚めた。パジャマを着替えるのは今夜2回目だ。", "真冬なのに、布団をはねのけて目が覚めた。窓を少し開けて、冷たい空気を吸った。", "ほてりの波にも慣れてきたが、眠りの浅さだけは変わらない。"])}${wife(s) ? `隣で${wife(s).name}も目を覚ましてしまった。` : ""}昼間はぼんやりして、${working(s) ? "会議中にあくびを噛み殺した。" : "テレビの前でうたた寝ばかりしている。"}`,
    choices: (s) => [
      { id: "cool", label: "枕を冷感素材に替え、寝室の温度を下げる", apply: (st) => {
        adjust(st, { selfEfficacy: 4 });
        return "少しはましになった。工夫できることがあるのは救いだ。";
      } },
      ...wife(s) ? [{ id: "separate", label: `${wife(s).name}を起こさないよう、しばらく部屋を分ける`, apply: (st) => {
        adjust(st, { loneliness: 6 });
        return "妻は「たまにはいびきの聞こえない夜もいいわね」と笑ったが、廊下越しの「おやすみ」が少し遠かった。";
      } }] : [],
      { id: "doctor", label: "次の診察で睡眠のことも相談する", apply: (st) => {
        adjust(st, { trustInDoctors: 4, anxiety: -3 });
        return "主治医は生活の工夫や、必要なら使える薬について説明してくれた。";
      } }
    ]
  },
  // ---- 倦怠感と仕事 ----
  {
    id: "ael_fatigue_work",
    category: "work",
    trigger: "random",
    ratePerYear: 2,
    cooldownDays: 300,
    phases: active,
    verification: "narrative",
    condition: (s) => working(s) && anySymptom(s, ["adt_fatigue", "arpi_fatigue", "doc_fatigue"]),
    title: "午後3時の壁",
    text: (s) => s.patient.employment === "selfEmployed" ? `昼過ぎになると体が鉛のように重くなる。${s.patient.occupation}の仕事は自分が休めば止まってしまう。常連さんに「顔色悪いよ」と言われた。` : `午後の会議で、気がつくと資料の同じ行を何度も読んでいた。${voice(s, { anxiety: "周りに気づかれていないだろうか。", anger: "こんな体になったことに、無性に腹が立つ。", calm: "体が「休め」と言っている。" })}`,
    choices: (s) => [
      { id: "tell", label: "上司（取引先）に体調を正直に伝える", apply: (st) => {
        adjust(st, { loneliness: -5, anxiety: -4 });
        remember(st, "workTold", "職場に体調を打ち明けた");
        return "「言ってくれてよかった」と言われ、急ぎでない仕事を若手に振ってもらえた。";
      } },
      { id: "short", label: "時短勤務にしてもらう（収入は減る）", apply: (st) => {
        st.patient.workStatus = "shortHours";
        adjust(st, { selfEfficacy: -3 });
        return "給料は減るが、夕方には家に帰れるようになった。";
      } },
      { id: "hide", label: byTrait(s, { stubborn: "弱音は吐かない。いつも通り働く", default: "何も言わず、いつも通り働く" }), apply: (st) => {
        adjust(st, { anxiety: 5, selfEfficacy: 3 });
        if (valueKey(st) === "work") adjust(st, { wellbeing: 3 });
        return "帰りの電車で、乗り過ごしそうになった。";
      } },
      ...s.patient.employment !== "selfEmployed" ? [{ id: "retire", label: "早期退職について考え始める", apply: (st) => {
        st.queue.push("work_early_retire");
        return "";
      } }] : []
    ]
  },
  // ---- 筋力低下と趣味 ----
  {
    id: "ael_muscle_hobby",
    category: "hobby",
    trigger: "random",
    ratePerYear: 1.5,
    cooldownDays: 365,
    phases: active,
    verification: "narrative",
    condition: (s) => hasSymptom(s, "adt_muscle") || hasSymptom(s, "adt_fatigue") && !!s.fired.ae_muscle,
    title: (s) => `${hobby(s)}と体力`,
    text: (s) => `${hobbyStrain(hobby(s))}${voice(s, { low: "好きだったことまで奪われていく気がする。", anger: "薬のせいだと分かっていても、悔しい。", calm: "" })}`,
    choices: (s) => [
      { id: "adapt", label: "楽しみ方を変える（時間・道具・場所）", apply: (st) => {
        adjust(st, { wellbeing: 5, selfEfficacy: 5 });
        remember(st, "hobbyAdapt", `${hobby(st)}のやり方を変えて続けた`);
        return "「できること」を探すと、意外に残っていた。";
      } },
      { id: "train", label: "週2回、近所の体操教室に通い始める", apply: (st) => {
        adjust(st, { selfEfficacy: 8, loneliness: -4 });
        remember(st, "gym", "体操教室に通った");
        return "同年代の仲間ができた。先生の掛け声が妙に元気だ。";
      } },
      { id: "pause", label: `${hobby(s)}はしばらく休む`, apply: (st) => {
        adjust(st, { wellbeing: -6 });
        return "";
      } }
    ]
  },
  {
    id: "ael_gyneco",
    category: "adverse",
    trigger: "random",
    ratePerYear: 1.5,
    once: true,
    phases: active,
    verification: "narrative",
    condition: (s) => hasSymptom(s, "adt_gyneco"),
    title: "温泉の脱衣所",
    text: () => "胸がふくらんで、張るように痛む。友人に誘われた温泉の脱衣所で、思わずタオルで隠した。",
    choices: () => [
      { id: "laugh", label: "「薬の副作用でな」と笑って話す", apply: (st) => {
        adjust(st, { loneliness: -5 });
        return "友人は少し驚いたあと、「俺は腹の方がふくらんでるよ」と言って笑わせた。";
      } },
      { id: "avoid", label: "しばらく温泉は控える", apply: (st) => {
        adjust(st, { loneliness: 5, wellbeing: -3 });
        return "";
      } },
      { id: "doctor", label: "主治医に相談する", apply: (st) => {
        adjust(st, { trustInDoctors: 4 });
        return "ホルモン療法でよく見られる変化だと説明を受けた。";
      } }
    ]
  },
  // ---- 骨転移の痛みと日常生活 ----
  {
    id: "ael_bonepain_daily",
    category: "symptom",
    trigger: "random",
    ratePerYear: 2.5,
    cooldownDays: 200,
    phases: ["progression", "treatment", "post"],
    verification: "narrative",
    condition: (s) => hasSymptom(s, "bone_pain"),
    title: "靴下と階段",
    text: (s) => `朝、靴下を履こうと前かがみになっただけで腰に痛みが走る。2階の寝室への階段が、毎晩の小さな登山になった。${grands(s).length ? `${grands(s)[0].name}が「じいじ、手つないであげる」と言った。` : ""}`,
    choices: (s) => [
      { id: "rail", label: "手すりをつけ、寝室を1階に移す", detail: `住宅改修（概算${Math.round(P(null, "ECON_HOME_MOD") / 1e4)}万円・介護保険利用時は自己負担のみ。ゲーム用の仮の値）`, apply: (st) => {
        bookOneOff(st, P(st, "ECON_HOME_MOD") * P(st, "ECON_CARE_COPAY"), "住宅改修（手すり・自己負担分）", false);
        adjust(st, { selfEfficacy: 5, anxiety: -3 });
        remember(st, "homeMod", "居間の隣に寝室を移した");
        return "居間の隣の和室が寝室になった。テレビの音と家族の声が聞こえる。";
      } },
      { id: "diary", label: "痛みの記録をつけて、次の診察で伝える", apply: (st) => {
        adjust(st, { trustInDoctors: 5 });
        st.queue.push("met_bone_pain");
        return "カレンダーに痛みの強さを書き込むようにした。";
      } },
      { id: "endure", label: byTrait(s, { stubborn: "弱音を吐かず我慢する", default: "もう少し我慢してみる" }), apply: (st) => {
        adjust(st, { anxiety: 5, wellbeing: -5 });
        return "";
      } }
    ]
  },
  // ---- 化学療法による体調不良 ----
  {
    id: "ael_chemo_days",
    category: "adverse",
    trigger: "random",
    ratePerYear: 4,
    cooldownDays: 90,
    phases: ["treatment", "progression"],
    verification: "narrative",
    condition: (s) => chemoOn(s),
    title: "点滴のあとの1週間",
    text: (s) => {
      const c = chemoCourse(s);
      return `${c.peakText}。${c.severe ? "食卓の匂いがだめで、" : "食欲は落ちるが、"}${wife(s) ? `${wife(s).name}が作ってくれたおかゆ` : "コンビニのゼリー"}を${c.severe ? "少しだけ" : "いつもの半分ほど"}口にした。${byTrait(s, { researcher: `体調の波をノートに記録すると、毎回だいたい${c.peakDay}日目に底が来ることが分かった。`, default: c.recoveryText })}`;
    },
    choices: (s) => [
      { id: "plan", label: "つらい日に予定を入れず、楽な日に楽しみを入れる", apply: (st) => {
        adjust(st, { selfEfficacy: 6, wellbeing: 3 });
        remember(st, "chemoGoodDay", "点滴の合間の「いい日」");
        return `「いい日」には${hobby(st)}を少しだけ。それが次の点滴までの目標になった。`;
      } },
      { id: "taxi", label: "通院はタクシーにして、体力を温存する", apply: (st) => {
        bookOneOff(st, P(st, "ECON_HOSPITAL_TAXI_ROUND") * 4, "通院のタクシー代", false);
        adjust(st, { anxiety: -3 });
        return "出費は痛いが、帰ってすぐに横になれるのはありがたい。";
      } },
      ...kids(s).length ? [{ id: "kids", label: `${kids(s)[0].name}に送り迎えを頼む`, apply: (st) => {
        const c = kids(st)[0];
        c.burden = Math.min(100, c.burden + 8);
        c.closeness = Math.min(100, c.closeness + 5);
        adjust(st, { guilt: 4, loneliness: -5 });
        return `車の中で、${c.name}と子どもの頃の話をした。こんなに話したのは何年ぶりだろう。`;
      } }] : []
    ]
  },
  {
    id: "ael_alopecia",
    category: "adverse",
    trigger: "random",
    ratePerYear: 4,
    once: true,
    phases: ["treatment", "progression"],
    verification: "narrative",
    condition: (s) => hasSymptom(s, "doc_alopecia"),
    title: "枕の髪",
    text: () => "朝起きると、枕に髪の毛がたくさん落ちていた。鏡の中の自分が、急に病人の顔に見えた。",
    choices: (s) => [
      { id: "shave", label: grands(s).length ? `${grands(s)[0].name}にバリカンを入れてもらう` : "思い切って坊主にする", apply: (st) => {
        adjust(st, { selfEfficacy: 5, wellbeing: 3 });
        remember(st, "shaved", grands(st).length ? `${grands(st)[0].name}に髪を刈ってもらった` : "坊主にした");
        return grands(st).length ? `${grands(st)[0].name}は最初こわごわ、最後は大笑いしながら刈ってくれた。「じいじ、お坊さんみたい」` : "頭がすうすうする。案外、似合っている気もした。";
      } },
      { id: "wig", label: "帽子やウィッグを用意する", detail: `概算${Math.round(P(null, "ECON_WIG_COST") / 1e4)}万円（ゲーム用の仮の値）`, apply: (st) => {
        bookOneOff(st, P(st, "ECON_WIG_COST"), "帽子・ウィッグ", false);
        adjust(st, { anxiety: -3 });
        return "ニット帽を3つ買った。色違いで気分を変えている。";
      } },
      { id: "hide", label: "しばらく人に会わない", apply: (st) => {
        adjust(st, { loneliness: 8 });
        return "";
      } }
    ]
  },
  {
    id: "ael_taste",
    category: "adverse",
    trigger: "random",
    ratePerYear: 3,
    once: true,
    phases: ["treatment", "progression"],
    verification: "narrative",
    condition: (s) => hasSymptom(s, "doc_nail") || hasSymptom(s, "caba_diarrhea"),
    title: "好物の味",
    text: (s) => `${s.patient.hobby.includes("料理") ? "自分で作った煮物" : "大好きだったはずのうなぎ"}が、砂を噛むような味しかしない。食卓で黙り込んでしまった。`,
    choices: () => [
      { id: "cold", label: "冷たいもの・酸味のあるものを試す", apply: (st) => {
        adjust(st, { selfEfficacy: 4 });
        return "冷やしたトマトと、梅干しのおにぎりだけはおいしかった。";
      } },
      { id: "family", label: "家族と同じものを少しだけ食べる", apply: (st) => {
        adjust(st, { loneliness: -4 });
        return "味はしなくても、みんなと同じ皿をつつく時間が大事だと思った。";
      } }
    ]
  },
  {
    id: "ael_neuro_hobby",
    category: "hobby",
    trigger: "random",
    ratePerYear: 2,
    once: true,
    phases: ["treatment", "progression", "post"],
    verification: "narrative",
    condition: (s) => hasSymptom(s, "doc_neuro"),
    title: "指先の感覚",
    text: (s) => `指先のしびれで、${s.patient.hobby.includes("将棋") || s.patient.hobby.includes("囲碁") ? "駒（石）をつまみ損ねて盤の上に落とした" : s.patient.hobby.includes("釣り") ? "釣り糸の結び目が作れない" : s.patient.hobby.includes("写真") ? "カメラの小さなダイヤルが回せない" : "箸で豆がつまめない"}。`,
    choices: () => [
      { id: "help", label: "人に手伝ってもらいながら続ける", apply: (st) => {
        adjust(st, { loneliness: -4, wellbeing: 3 });
        return "手伝ってもらうのは悔しいが、ひとりでやめてしまうよりずっといい。";
      } },
      { id: "tools", label: "道具を工夫する", apply: (st) => {
        adjust(st, { selfEfficacy: 5 });
        return "太い持ち手のスプーンや、大きなボタンのリモコンを探した。";
      } }
    ]
  },
  {
    id: "ael_frequency",
    category: "adverse",
    trigger: "random",
    ratePerYear: 2,
    once: true,
    phases: ["treatment", "post"],
    verification: "narrative",
    condition: (s) => hasSymptom(s, "rt_freq"),
    title: "映画館の通路側",
    text: () => "照射が始まってから、トイレが近い。久しぶりの映画は、いちばん端の通路側の席をとった。",
    choices: () => [
      { id: "go", label: "それでも観に行く", apply: (st) => {
        adjust(st, { wellbeing: 4 });
        return "2回席を立ったが、結末にはちゃんと間に合った。";
      } },
      { id: "home", label: "配信で観ることにする", apply: () => "居間で妻と観た。一時停止ボタンのありがたさを知った。" }
    ]
  },
  // ---- 晩期有害事象・長期の後遺症 ----
  {
    id: "ael_late_incont",
    category: "adverse",
    trigger: "random",
    ratePerYear: 0.8,
    once: true,
    phases: ["remission", "surveillance", "post"],
    verification: "narrative",
    condition: (s) => hadTx(s, ["rp"]) && yearsSinceTx(s, ["rp"]) > 3 && (hasSymptom(s, "rp_incont") || s.pastSymptoms.some((x2) => x2.id === "rp_incont")),
    title: "運動会のテント",
    text: (s) => `手術から${Math.floor(yearsSinceTx(s, ["rp"]))}年。${grandOrFamily(s)}の運動会に来た。${hasSymptom(s, "rp_incont") ? "尿もれとはもう長い付き合いだ。今日もパッドの替えを持っている。" : "尿もれのことを、もうほとんど忘れている自分に気づいた。"}`,
    onFire: (s) => {
      adjust(s, { wellbeing: 5 });
      remember(s, "sportsDay", `${grandOrFamily(s)}の運動会`);
    }
  },
  {
    id: "ael_late_rt",
    category: "adverse",
    trigger: "random",
    ratePerYear: 0.6,
    once: true,
    phases: ["remission", "surveillance", "post"],
    verification: "narrative",
    condition: (s) => hadTx(s, ["rt_", "salvage_rt"]) && yearsSinceTx(s, ["rt_", "salvage_rt"]) > 2,
    title: "照射から数年",
    text: (s) => `放射線治療から${Math.floor(yearsSinceTx(s, ["rt_", "salvage_rt"]))}年。${["rt_rectal", "rt_cystitis"].some((id2) => s.pastSymptoms.some((x2) => x2.id === id2) || hasSymptom(s, id2)) ? "一度出た血便や血尿のことが、今でもトイレのたびに頭をよぎる。" : "体はすっかり元通りに思える。"}地域の検診で大腸の検査を受けることになり、問診票の「治療歴」の欄で手が止まった。`,
    choices: () => [
      { id: "write", label: "放射線治療を受けたことを書いて伝える", apply: (st) => {
        adjust(st, { trustInDoctors: 3 });
        return "検査の医師は「教えてくださって助かります」と言った。治療歴は、これからも伝えていこうと思った。";
      } },
      { id: "skip", label: "関係ないと思い、書かない", apply: (st) => {
        adjust(st, { anxiety: 3 });
        return "帰り道、やはり伝えればよかったかと少し気になった。";
      } }
    ]
  },
  // ---- 副作用による治療継続への葛藤 ----
  {
    id: "ael_continue_conflict",
    category: "treatmentChoice",
    trigger: "random",
    ratePerYear: 1.2,
    cooldownDays: 400,
    phases: ["treatment", "progression"],
    verification: "narrative",
    condition: (s) => {
      var _a;
      return !!((_a = s.treatment.current) == null ? void 0 : _a.continuous) && heavySymptoms(s);
    },
    title: "この薬を、いつまで",
    text: (s) => {
      const v2 = valueKey(s);
      const why = v2 === "comfort" ? "苦しい思いをしてまで続ける意味があるのだろうか。" : v2 === "longevity" ? "少しでも長く生きるためだ、と自分に言い聞かせる。" : v2 === "freedom" ? "好きな場所へ行ける体でいたいのに、薬がそれを奪っていく。" : v2 === "burden" ? "副作用で家族に世話をかけるくらいなら、と考えてしまう。" : v2 === "work" ? "この体で、仕事を続けられるだろうか。" : "家族と過ごす時間のために続けているはずなのに、その時間を副作用が削っていく。";
      return `${s.treatment.current.name}を続けて${Math.max(1, Math.round((s.day - s.treatment.current.startDay) / 30.4))}か月。${why}${voice(s, { distrust: "主治医は本当に自分のことを考えてくれているのだろうか。", anxiety: "やめたらどうなるのか、考えるのが怖い。", calm: "" })}`;
    },
    choices: (s) => [
      { id: "doctor", label: "主治医に本音を話す（やめたい気持ちも含めて）", detail: "休薬・減量・治療の変更・中止を含めて相談できる", apply: (st) => {
        adjust(st, { trustInDoctors: 8, anxiety: -6, loneliness: -4 });
        remember(st, "honestTalk", "主治医に本音を話した");
        st.queue.push("tx_talk");
        return "次の診察で、思い切って「正直、やめたいと思うことがある」と打ち明けた。";
      } },
      { id: "family", label: `${closeOne(s)}に弱音を吐く`, apply: (st) => {
        adjust(st, { loneliness: -6 });
        return "「つらいなら、つらいって言っていいんだよ」と言われた。";
      } },
      { id: "endure", label: "黙って続ける", apply: (st) => {
        adjust(st, { anxiety: 4, selfEfficacy: 2 });
        return "";
      } }
    ]
  },
  {
    id: "econ_pads_cost",
    category: "economy",
    trigger: "random",
    ratePerYear: 1,
    cooldownDays: 365,
    phases: active,
    verification: "placeholder",
    sources: ["ECON_PAD_MONTHLY"],
    condition: (s) => hasSymptom(s, "rp_incont") && !!s.fired.ael_incont_outing,
    title: "ドラッグストアのレシート",
    text: () => `尿もれパッドのレシートが溜まっていた。1か月で${Math.round(P(null, "ECON_PAD_MONTHLY") / 100) * 100}円ほど（ゲーム内の仮の目安）。小さな出費だが、終わりが見えないのが堪える。`,
    onFire: (s) => {
      bookOneOff(s, P(s, "ECON_PAD_MONTHLY") * 6, "尿もれパッド（半年分）", false);
      adjust(s, { anxiety: 2 });
    }
  },
  {
    id: "ael_diagnosed_walk",
    category: "daily",
    trigger: "random",
    ratePerYear: 0.8,
    cooldownDays: 365,
    phases: ["surveillance", "remission"],
    verification: "narrative",
    condition: (s) => diagnosed(s) && !heavySymptoms(s),
    title: "体と相談する日々",
    text: (s) => `${nm(s)}は最近、朝の散歩を日課にしている。${voice(s, { hope: "同じ道でも、季節ごとに違う顔を見せる。", anxiety: "歩きながら、次の検査の日を指折り数えてしまう。", calm: "体の調子を確かめるように、ゆっくり歩く。" })}`,
    onFire: (s) => adjust(s, { wellbeing: 3, anxiety: -2 })
  }
];
const notTerminal$2 = ["pre", "workup", "deciding", "treatment", "post", "surveillance", "remission", "progression"];
const kidLabel = (c) => c.relation === "son" ? "息子" : "娘";
const fAge = (f2, s) => ageAt(f2.birthDay, s.day);
const sibling = (s) => s.family.find((f2) => f2.alive && f2.relation === "sibling");
const friend = (s) => s.family.find((f2) => f2.alive && f2.relation === "friend");
const FAMILY_STORY_EVENTS = [
  // ---- 子どもの人生 ----
  {
    id: "fam_child_transfer",
    category: "family",
    trigger: "random",
    ratePerYear: 0.12,
    once: true,
    phases: notTerminal$2,
    verification: "narrative",
    condition: (s) => kids(s).some((c) => fAge(c, s) >= 25 && fAge(c, s) <= 50 && c.job !== "大学生" && c.job !== "学生"),
    title: (s) => `${kids(s).find((c) => fAge(c, s) >= 25).name}の転勤`,
    text: (s) => {
      const c = kids(s).find((x2) => fAge(x2, s) >= 25);
      return `${kidLabel(c)}の${c.name}から電話があった。「来月から福岡に転勤になった」。${diagnosed(s) ? `少し間があって、「父さんの体のこと、遠くて心配だ」と付け加えた。` : ""}`;
    },
    choices: (s) => [
      { id: "cheer", label: "「行ってこい。こっちは大丈夫だ」と背中を押す", apply: (st) => {
        var _a;
        adjust(st, { loneliness: 5, selfEfficacy: 4 });
        const c = kids(st).find((x2) => fAge(x2, st) >= 25);
        if (c) {
          c.livesWith = false;
          c.note = "福岡に転勤";
        }
        remember(st, "childTransfer", `${(_a = kids(st).find((x2) => fAge(x2, st) >= 25)) == null ? void 0 : _a.name}を福岡へ送り出した`);
        return "電話を切ってから、しばらく窓の外を見ていた。";
      } },
      { id: "honest", label: diagnosed(s) ? "「正直、少し心細い」と本音を言う" : "「寂しくなるな」と言う", apply: (st) => {
        adjust(st, { loneliness: -3 });
        const c = kids(st).find((x2) => fAge(x2, st) >= 25);
        if (c) {
          c.closeness = Math.min(100, c.closeness + 6);
          c.livesWith = false;
          c.note = "福岡に転勤";
        }
        remember(st, "childTransfer", `${c == null ? void 0 : c.name}の転勤。「毎週ビデオ通話する」と約束した`);
        return "「毎週日曜にビデオ通話しよう」と約束した。";
      } }
    ]
  },
  {
    id: "fam_video_call",
    category: "family",
    trigger: "random",
    ratePerYear: 1.5,
    cooldownDays: 150,
    phases: notTerminal$2,
    verification: "narrative",
    condition: (s) => !!recall(s, "childTransfer") && kids(s).length > 0,
    title: "日曜日のビデオ通話",
    text: (s) => nth(s, "fam_video_call", [
      `画面の向こうで${grands(s).length ? `${grands(s)[0].name}が変顔をしている` : `${kids(s)[0].name}が博多ラーメンの話をしている`}。${byTrait(s, { quiet: "何を話せばいいか分からず、つい「元気か」ばかり言ってしまう。", social: "こちらも負けじと近所の噂話を披露した。", default: "画面越しでも、顔が見えると安心する。" })}`,
      `${kids(s)[0].name}の部屋の後ろに、見慣れない観葉植物が増えていた。「向こうの暮らしにも慣れたよ」と言う。${diagnosed(s) ? "検査の結果を聞かれ、「変わりない」と答えた。" : ""}`,
      `通話の途中で画面が固まり、${kids(s)[0].name}の顔が変なところで止まった。二人で笑いが止まらなくなった。`,
      `今日は${wife(s) ? `${wife(s).name}がほとんど話していた` : "話すことが特になく、天気の話ばかりした"}。それでも、日曜日のこの時間が一週間の区切りになっている。`
    ]),
    onFire: (s) => adjust(s, { loneliness: -6, wellbeing: 3 })
  },
  {
    id: "fam_wedding",
    category: "family",
    trigger: "queue",
    title: "結婚式",
    memory: true,
    important: true,
    verification: "narrative",
    condition: (s) => kids(s).some((c) => c.married) && s.phase !== "terminal",
    text: (s) => {
      const c = kids(s).find((x2) => x2.married);
      return `${c.name}の結婚式の日。${heavySymptoms(s) ? "体調は万全ではないが、この日のために体を整えてきた。" : ""}${s.flags.weddingSpeech ? "" : "新郎（新婦）の父として、最後に挨拶を頼まれている。"}`;
    },
    choices: (s) => [
      { id: "speech", label: "短い挨拶をする", apply: (st) => {
        var _a;
        adjust(st, { wellbeing: 10, hope: 6 });
        remember(st, "wedding", `${(_a = kids(st).find((x2) => x2.married)) == null ? void 0 : _a.name}の結婚式で挨拶をした`);
        return byTrait(st, { quiet: "紙を持つ手が震えた。用意した言葉の半分も言えなかったが、会場は温かい拍手で包まれた。", social: "笑いを二つ取った。最後に「どうか、仲良く」と言ったら、声が詰まった。", default: "「どうか、仲良く」。それだけはちゃんと言えた。" });
      } },
      { id: "watch", label: "挨拶は辞退し、一番うしろの席から見守る", apply: (st) => {
        var _a;
        adjust(st, { wellbeing: 8 });
        remember(st, "wedding", `${(_a = kids(st).find((x2) => x2.married)) == null ? void 0 : _a.name}の結婚式を見届けた`);
        return `ベールの向こうの横顔に、生まれた日の${kidLabel(kids(st).find((x2) => x2.married))}が重なった。`;
      } }
    ]
  },
  {
    id: "fam_pregnancy",
    category: "family",
    trigger: "random",
    ratePerYear: 0.25,
    cooldownDays: 700,
    phases: notTerminal$2,
    verification: "narrative",
    condition: (s) => kids(s).some((c) => c.married && fAge(c, s) <= 42),
    title: "うれしい知らせ",
    text: (s) => `${kids(s).find((c) => c.married && fAge(c, s) <= 42).name}から「赤ちゃんができた」と知らせがあった。${diagnosed(s) ? voice(s, { anxiety: "生まれてくる顔を見られるだろうか。", hope: "目標がひとつ増えた。", calm: "春には生まれるらしい。" }) : ""}`,
    onFire: (s, r2) => {
      adjust(s, { hope: 10 });
      remember(s, "pregnancy", "孫ができると知った日");
      scheduleStory(s, "fam_grandchild", 150, 240, r2.life.next());
    }
  },
  {
    id: "fam_grand_adult",
    category: "family",
    trigger: "random",
    ratePerYear: 2,
    cooldownDays: 365,
    phases: notTerminal$2,
    verification: "narrative",
    memory: true,
    important: true,
    condition: (s) => grands(s).some((g) => fAge(g, s) === 20) && !s.flags.grandAdultSeen,
    title: "孫の成人式",
    text: (s) => {
      const g = grands(s).find((x2) => fAge(x2, s) === 20);
      const dream = s.patient.dream.includes("成人式");
      return `${g.name}が二十歳になった。振袖（スーツ）姿で「じいじ、見て」と玄関に立っている。${dream ? `――${s.patient.dream}。ずっと胸にしまっていた夢が、今日叶った。` : ""}`;
    },
    onFire: (s) => {
      s.flags.grandAdultSeen = true;
      if (s.patient.dream.includes("成人式")) {
        s.flags.dreamDone = true;
        remember(s, "dreamDone", s.patient.dream);
      }
      adjust(s, { hope: 10, wellbeing: 10, acceptance: 5 });
    }
  },
  {
    id: "fam_spouse_retire",
    category: "family",
    trigger: "random",
    ratePerYear: 0.5,
    once: true,
    phases: notTerminal$2,
    verification: "narrative",
    condition: (s) => !!wife(s) && wife(s).monthlyIncome > 0 && fAge(wife(s), s) >= 63,
    title: (s) => `${wife(s).name}の退職`,
    text: (s) => `${wife(s).name}がパートを辞めることにした。「これからは家にいるから」と言う。${diagnosed(s) ? "自分の病気のためだろうか、と思うと胸が痛む。" : ""}家計の収入は少し減る。`,
    choices: (s) => [
      { id: "thanks", label: "「ありがとう。これからは二人で出かけよう」", apply: (st) => {
        const w2 = wife(st);
        if (w2) {
          w2.monthlyIncome = 0;
          w2.job = "無職";
          w2.closeness = Math.min(100, w2.closeness + 6);
        }
        adjust(st, { loneliness: -5 });
        remember(st, "spouseRetire", `${w2 == null ? void 0 : w2.name}が仕事を辞め、二人の時間が増えた`);
        return "二人で地図を広げて、行きたい場所に印をつけた。";
      } },
      { id: "keep", label: diagnosed(s) ? "「俺のために辞めなくていい」と止める" : "「好きにすればいい」と言う", apply: (st) => {
        const w2 = wife(st);
        if (w2) {
          w2.monthlyIncome = Math.round(w2.monthlyIncome * 0.5);
          w2.job = "パート（週2日）";
        }
        adjust(st, { guilt: -2 });
        return "結局、週2日だけ続けることになった。";
      } }
    ]
  },
  // ---- きょうだい・友人の病気と死別 ----
  {
    id: "fam_sibling_ill",
    category: "family",
    trigger: "random",
    ratePerYear: 0.12,
    once: true,
    phases: notTerminal$2,
    verification: "narrative",
    condition: (s) => !!sibling(s) && fAge(sibling(s), s) >= 65,
    title: "きょうだいの入院",
    text: (s) => `${sibling(s).name}が脳梗塞で倒れたと連絡があった。${diagnosed(s) ? "自分のことで精一杯だったのに、と思いながら、" : ""}すぐに病院へ向かうべきか迷った。`,
    choices: (s) => [
      { id: "visit", label: heavySymptoms(s) ? "体調をおして見舞いに行く" : "すぐに見舞いに行く", apply: (st, r2) => {
        const sb2 = sibling(st);
        adjust(st, { loneliness: -3 });
        remember(st, "siblingVisit", `${sb2 == null ? void 0 : sb2.name}を見舞った`);
        if (sb2 && r2.life.next() < 0.35) {
          sb2.deathDay = st.day + r2.life.int(30, 300);
        }
        return "病室で手を握ると、弱い力で握り返してきた。子どもの頃、二人で川に落ちた話をした。";
      } },
      { id: "phone", label: "電話と手紙で励ます", apply: (st, r2) => {
        const sb2 = sibling(st);
        adjust(st, { guilt: 4 });
        if (sb2 && r2.life.next() < 0.35) {
          sb2.deathDay = st.day + r2.life.int(30, 300);
        }
        return "便箋3枚の手紙を書いた。";
      } }
    ]
  },
  {
    id: "fam_friend_funeral",
    category: "family",
    trigger: "random",
    ratePerYear: 0.25,
    cooldownDays: 900,
    phases: notTerminal$2,
    verification: "narrative",
    memory: true,
    condition: (s) => ageAt(s.patient.birthDay, s.day) >= 65,
    title: "同級生の訃報",
    text: (s) => `高校の同級生の訃報が届いた。${ageAt(s.patient.birthDay, s.day)}歳になると、こういう知らせが増える。${voice(s, { anxiety: "次は自分の番だろうか、と考えてしまう。", low: "通夜の帰り道、足取りが重かった。", calm: "通夜の席で、久しぶりの顔ぶれと思い出話をした。" })}`,
    onFire: (s) => {
      adjust(s, { fearOfDeath: 4, loneliness: 3 });
    }
  },
  {
    id: "fam_friend_drink",
    category: "daily",
    trigger: "random",
    ratePerYear: 0.8,
    cooldownDays: 200,
    phases: notTerminal$2,
    verification: "narrative",
    condition: (s) => !!friend(s),
    title: "古い友人と",
    text: (s) => `${friend(s).name}に誘われて、${nth(s, "fam_friend_drink", ["いつもの焼き鳥屋へ", "駅前の新しい居酒屋へ", "近所の銭湯の帰りに、缶ビールを一本だけ"])}。${diagnosed(s) ? byTrait(s, { stubborn: "「病人扱いするな」と言って、ねぎまを3本頼んだ。", quiet: "病気の話はほとんどしなかった。それがありがたかった。", default: "病気の話を少しして、あとは昔の失敗談で笑った。" }) : "昔の失敗談で、腹がよじれるほど笑った。"}`,
    onFire: (s) => {
      var _a;
      adjust(s, { loneliness: -8, wellbeing: 5 });
      remember(s, "friendDrink", `${(_a = friend(s)) == null ? void 0 : _a.name}と焼き鳥屋で笑った夜`);
    }
  },
  // ---- 告知の余波と、治療への意見の違い ----
  {
    id: "fam_secret_found",
    category: "family",
    trigger: "random",
    ratePerYear: 1.5,
    once: true,
    phases: ["treatment", "post", "surveillance", "remission", "progression"],
    verification: "narrative",
    important: true,
    condition: (s) => diagnosed(s) && (!!s.flags.secretDiagnosis || s.choices.some((c) => c.eventId === "dx_tell_family" && c.choiceId === "part")) && s.family.some((f2) => f2.alive && f2.relation !== "friend"),
    title: "見つかった薬の袋",
    text: (s) => `${closeOne(s)}が、棚の奥の薬の袋と病院の説明書を見つけてしまった。「どうして言ってくれなかったの」。${voice(s, { guilt: "責められるより、悲しそうな顔をされるほうがこたえる。", anger: "放っておいてほしかった、という気持ちも正直ある。", calm: "" })}`,
    choices: (s) => [
      { id: "all", label: "すべて話して謝る", apply: (st) => {
        st.flags.secretDiagnosis = false;
        st.family.forEach((f2) => {
          if (f2.alive && f2.relation !== "friend") f2.closeness = Math.min(100, f2.closeness + 4);
        });
        adjust(st, { loneliness: -12, guilt: -6, anxiety: -4 });
        remember(st, "secretOpened", `${closeOne(st)}に隠していた病気のことを話した`);
        return "話し終えると、肩の荷が下りた気がした。「これからは一緒に病院に行く」と言われた。";
      } },
      { id: "why", label: valueKey(s) === "burden" ? "「心配をかけたくなかった」と気持ちを伝える" : "「自分で整理したかった」と気持ちを伝える", apply: (st) => {
        st.flags.secretDiagnosis = false;
        adjust(st, { loneliness: -6, guilt: 3 });
        remember(st, "secretOpened", "病気を隠していた理由を伝えた");
        return "「それでも、知っていたかった」と言われた。その言葉が、しばらく耳に残った。";
      } }
    ]
  },
  {
    id: "fam_tx_opinion",
    category: "family",
    trigger: "random",
    ratePerYear: 3,
    once: true,
    phases: ["deciding", "treatment"],
    verification: "narrative",
    condition: (s) => diagnosed(s) && kids(s).length > 0 && !s.flags.secretDiagnosis,
    title: "家族会議",
    text: (s) => {
      var _a;
      const c = kids(s)[0];
      const cur = ((_a = s.treatment.current) == null ? void 0 : _a.name) ?? "主治医の提案した治療";
      return `週末、${c.name}が実家に来た。ネットで調べてきたらしい。「本当に${cur}でいいの？ ほかの方法も聞いたほうがいいんじゃない」。${wife(s) ? `${wife(s).name}は「お父さんが決めたことだから」と言い、二人の意見が食い違った。` : ""}`;
    },
    choices: (s) => [
      { id: "explain", label: "自分がそう決めた理由を、順を追って話す", apply: (st) => {
        adjust(st, { selfEfficacy: 6, loneliness: -4 });
        kids(st).forEach((c) => c.closeness = Math.min(100, c.closeness + 4));
        remember(st, "familyMeeting", "家族会議で、治療を選んだ理由を話した");
        return `${kids(st)[0].name}は最後に「父さんが納得してるなら」と言った。話してみて、自分でも考えが整理された。`;
      } },
      { id: "listen", label: "心配してくれる気持ちを受け止め、次の診察に同席してもらう", apply: (st) => {
        adjust(st, { trustInDoctors: 3, loneliness: -6 });
        remember(st, "familyMeeting", `${kids(st)[0].name}が診察に同席した`);
        return "診察室で、子どもが質問を3つした。主治医は一つずつ丁寧に答えてくれた。";
      } },
      { id: "angry", label: byTrait(s, { stubborn: "「俺の体だ、口を出すな」と言ってしまう", default: "「もう決めたんだ」と話を打ち切る" }), apply: (st) => {
        adjust(st, { anger: 8, loneliness: 6 });
        kids(st).forEach((c) => c.closeness = Math.max(0, c.closeness - 5));
        scheduleStory(st, "fam_reconcile", 60, 150, 0.5);
        return "気まずい沈黙のまま、子どもは帰っていった。";
      } }
    ]
  },
  {
    id: "fam_reconcile",
    category: "family",
    trigger: "queue",
    title: "仲直りの電話",
    memory: true,
    verification: "narrative",
    condition: (s) => kids(s).length > 0,
    text: (s) => `家族会議で言い過ぎてから${agoText(s, "familyMeeting") || "しばらくたった"}。${kids(s)[0].name}から電話があった。「この前はごめん。心配だっただけなんだ」。`,
    onFire: (s) => {
      adjust(s, { anger: -8, loneliness: -6, guilt: -3 });
      kids(s).forEach((c) => c.closeness = Math.min(100, c.closeness + 6));
      remember(s, "familyMeeting", "言い争いのあと、子どもと仲直りした");
    }
  },
  // ---- 介護負担 ----
  {
    id: "fam_care_burden",
    category: "family",
    trigger: "random",
    ratePerYear: 1.5,
    once: true,
    phases: ["progression", "terminal"],
    verification: "narrative",
    condition: (s) => !!wife(s) && heavySymptoms(s) && metastaticKnown(s) && !s.flags.skipTerminal,
    title: "台所の背中",
    text: (s) => `夜中、台所で${wife(s).name}が一人で座り込んでいるのを見た。通院の付き添い、食事、夜中のトイレの介助。${fAge(wife(s), s)}歳の体には、きっと重すぎる。`,
    choices: (s) => [
      { id: "kaigo", label: "介護保険を申請し、サービスを使う", detail: `ヘルパー・デイサービス等（自己負担 月${Math.round(P(null, "ECON_CARE_SERVICE_MONTH") / 1e4 * 10) / 10}万円ほど・ゲーム用の仮の値）`, apply: (st) => {
        bookOneOff(st, P(st, "ECON_CARE_SERVICE_MONTH") * 3, "介護サービス自己負担（3か月分）", false);
        const w2 = wife(st);
        if (w2) w2.burden = Math.max(0, w2.burden - 20);
        adjust(st, { guilt: -4 });
        st.flags.careService = true;
        remember(st, "careService", "介護サービスを使い始めた");
        return "ケアマネジャーが来て、週2回のヘルパーと入浴サービスが決まった。妻が昼寝をしているのを、久しぶりに見た。";
      } },
      ...kids(s).length ? [{ id: "child", label: `${kids(s)[0].name}に助けを頼む`, apply: (st) => {
        st.queue.push("fam_care_leave");
        return "";
      } }] : [],
      { id: "together", label: byTrait(s, { stubborn: "他人の手は借りない。二人で何とかする", default: "もう少し二人でがんばってみる" }), apply: (st) => {
        const w2 = wife(st);
        if (w2) w2.burden = Math.min(100, w2.burden + 15);
        adjust(st, { guilt: 6 });
        scheduleStory(st, "fam_care_breakdown", 40, 120, 0.5);
        return "";
      } }
    ]
  },
  {
    id: "fam_care_leave",
    category: "family",
    trigger: "queue",
    title: "子どもの介護休業",
    verification: "placeholder",
    sources: ["ECON_CARE_LEAVE_RATE"],
    condition: (s) => kids(s).length > 0,
    text: (s) => {
      const c = kids(s)[0];
      return `${c.name}が「会社に介護休業を申請した」と言う。休業中は雇用保険から給付金が出るらしいが、${c.name}の収入は休業前の${Math.round(P(s, "ECON_CARE_LEAVE_RATE") * 100)}%ほどになる（ゲーム内の仮の目安。上限額・日数の条件あり）。`;
    },
    choices: () => [
      { id: "accept", label: "「ありがとう」と甘える", apply: (st) => {
        const c = kids(st)[0];
        c.burden = Math.min(100, c.burden + 15);
        c.closeness = Math.min(100, c.closeness + 8);
        const w2 = wife(st);
        if (w2) w2.burden = Math.max(0, w2.burden - 15);
        adjust(st, { loneliness: -8, guilt: 4 });
        remember(st, "childCare", `${c.name}が介護休業をとって来てくれた`);
        return `${c.name}が作る卵焼きは、妻の味とは違う、少し甘い味だった。`;
      } },
      { id: "refuse", label: "「仕事を大事にしろ」と断る", apply: (st) => {
        adjust(st, { guilt: -2, loneliness: 4 });
        return "週末だけ手伝いに来てもらうことになった。";
      } }
    ]
  },
  {
    id: "fam_care_breakdown",
    category: "family",
    trigger: "queue",
    title: "妻が倒れた",
    important: true,
    verification: "narrative",
    condition: (s) => !!wife(s) && s.phase !== "dead",
    text: (s) => `${wife(s).name}が、買い物の途中でめまいを起こして倒れた。疲れがたまっていたのだと医師に言われた。`,
    choices: () => [
      { id: "respite", label: "短期入所（ショートステイ）を使い、妻を休ませる", apply: (st) => {
        bookOneOff(st, P(st, "ECON_CARE_SERVICE_MONTH"), "ショートステイ等", false);
        const w2 = wife(st);
        if (w2) w2.burden = Math.max(0, w2.burden - 25);
        adjust(st, { guilt: -3 });
        st.flags.careService = true;
        return "一週間、施設に泊まった。妻は電話で「ぐっすり眠れた」と言った。";
      } },
      { id: "kids", label: "子どもたちに集まってもらい、役割を分ける", apply: (st) => {
        kids(st).forEach((c) => c.burden = Math.min(100, c.burden + 8));
        adjust(st, { loneliness: -5 });
        return "カレンダーに当番表が貼られた。";
      } }
    ]
  },
  // ---- 家族との思い出 ----
  {
    id: "fam_photo",
    category: "family",
    trigger: "random",
    ratePerYear: 0.6,
    once: true,
    phases: ["post", "surveillance", "remission", "progression"],
    verification: "narrative",
    memory: true,
    condition: (s) => diagnosed(s) && s.family.filter((f2) => f2.alive && f2.relation !== "friend").length >= 2,
    title: "家族写真",
    text: (s) => {
      var _a;
      return `${((_a = kids(s)[0]) == null ? void 0 : _a.name) ?? closeOne(s)}の提案で、写真館で家族写真を撮ることになった。${byTrait(s, { quiet: "「笑ってください」と言われても、どうにも顔がこわばる。", optimist: "一番ふざけたポーズをとって、カメラマンに注意された。", default: "ネクタイを締めるのは久しぶりだ。" })}`;
    },
    onFire: (s) => {
      adjust(s, { wellbeing: 6, loneliness: -5 });
      remember(s, "familyPhoto", "写真館で撮った家族写真");
    }
  },
  {
    id: "fam_anniversary",
    category: "family",
    trigger: "random",
    ratePerYear: 0.5,
    cooldownDays: 365,
    phases: notTerminal$2,
    verification: "narrative",
    condition: (s) => !!wife(s),
    title: "結婚記念日",
    text: (s) => `結婚記念日。${recall(s, "coupleWalk") ? "今年もいつもの夜の散歩道を、少し遠回りした。" : byTrait(s, { quiet: "何も言わずに、駅前で花を一輪買って帰った。", social: "近所の小料理屋を予約して、乾杯した。", default: "二人で近くの店に食事に行った。" })}${diagnosed(s) ? voice(s, { anxiety: "来年もこうしていられるだろうか。", hope: "「来年は温泉にしよう」と約束した。", calm: "" }) : ""}`,
    onFire: (s) => {
      const w2 = wife(s);
      if (w2) w2.closeness = Math.min(100, w2.closeness + 3);
      adjust(s, { wellbeing: 4 });
    }
  },
  {
    id: "fam_grand_summer",
    category: "family",
    trigger: "random",
    ratePerYear: 5,
    cooldownDays: 300,
    phases: notTerminal$2,
    verification: "narrative",
    memory: true,
    condition: (s) => grands(s).some((g) => fAge(g, s) >= 4 && fAge(g, s) <= 14) && (ymd(s.day).m === 7 || ymd(s.day).m === 8),
    title: "夏休みの孫",
    text: (s) => {
      const g = grands(s).find((x2) => fAge(x2, s) >= 4 && fAge(x2, s) <= 14);
      return `夏休み、${g.name}が泊まりに来た。${nth(s, "fam_grand_summer", [hobby(s).includes("釣り") ? "朝5時に起こされて、堤防へ釣りに行った。" : hobby(s).includes("菜園") ? "畑でとったスイカを、縁側で一緒に食べた。" : "セミ捕りに付き合わされ、二人で汗だくになった。", `${fAge(g, s)}歳になって、宿題を見てほしいと言う。算数の文章題に、二人で頭を抱えた。`, "去年より背が伸びて、布団からはみ出しそうだ。夜遅くまで怖い話をせがまれた。"])}${heavySymptoms(s) ? "体はきつかったが、笑い声に救われた。" : "夜は花火をした。"}`;
    },
    onFire: (s) => {
      var _a;
      adjust(s, { wellbeing: 8, loneliness: -8, hope: 3 });
      remember(s, "grandSummer", `${(_a = grands(s)[0]) == null ? void 0 : _a.name}と過ごした夏休み`);
    }
  },
  {
    id: "fam_child_worry",
    category: "family",
    trigger: "random",
    ratePerYear: 1,
    cooldownDays: 300,
    phases: ["treatment", "post", "surveillance", "progression"],
    verification: "narrative",
    condition: (s) => diagnosed(s) && kids(s).length > 0 && !s.flags.secretDiagnosis,
    title: "子どもからの電話",
    text: (s) => `${kids(s)[0].name}から電話。「検査の結果どうだった？」。最近は電話のたびにそれを聞かれる。${byTrait(s, { stubborn: "「大丈夫だって言ってるだろう」とつい素っ気なく返してしまう。", worrier: "結果の数字を細かく説明しているうちに、自分のほうが不安になってきた。", default: "心配してくれるのはありがたいが、病気以外の話もしたい。" })}`,
    choices: () => [
      { id: "other", label: "「たまには病気以外の話をしよう」と言う", apply: (st) => {
        adjust(st, { loneliness: -4, wellbeing: 3 });
        return "子どもの職場のおかしな上司の話で、30分笑った。";
      } },
      { id: "report", label: "きちんと結果を伝える", apply: (st) => {
        adjust(st, { loneliness: -3 });
        return "「よかった」と電話の向こうで息をつくのが聞こえた。";
      } }
    ]
  },
  {
    id: "fam_new_year",
    category: "family",
    trigger: "random",
    ratePerYear: 5,
    cooldownDays: 330,
    phases: notTerminal$2,
    verification: "narrative",
    condition: (s) => s.family.some((f2) => f2.alive && f2.relation !== "friend") && (ymd(s.day).m === 1 || ymd(s.day).m === 12),
    title: "年末年始",
    text: (s) => `${ymd(s.day).m === 12 ? "年の暮れ" : "正月"}、${kids(s).length ? "子どもたちが帰ってきて" : "親戚が集まって"}、家がにぎやかになった。${nth(s, "fam_new_year", [grands(s).length ? `${grands(s)[0].name}にお年玉をせがまれた。` : "大掃除で古いアルバムが出てきた。", "餅つき機の前で、誰がこねるかで揉めた。", "みんなで初詣に行き、おみくじは「中吉」だった。"])}${diagnosed(s) ? voice(s, { hope: "今年もこうして迎えられた。", anxiety: "「来年も」と言いかけて、言葉を飲み込んだ。", calm: "おせちの黒豆が、今年はやけにおいしい。" }) : "おせちをつまみながら、駅伝を見た。"}`,
    onFire: (s) => adjust(s, { loneliness: -6, wellbeing: 5 })
  }
];
const notTerminal$1 = ["pre", "workup", "deciding", "treatment", "post", "surveillance", "remission", "progression"];
const month = (s) => ymd(s.day).m;
function dreamStep(s, stage) {
  var _a, _b, _c, _d;
  const d = s.patient.dream;
  const who = grandOrFamily(s);
  if (d.includes("北海道")) return { start: "北海道の地図を買ってきて、居間の壁に貼った。行きたい場所に赤い丸をつけていく。", progress: "第一弾として、函館と小樽を回った。朝市のイカが透き通っていた。地図の赤丸が三つ、青丸に変わった。", done: "最後の宗谷岬に立った。風が強くて、妻の帽子が飛ばされそうになった。地図の丸は、全部青になった。", handover: `壁の地図を見ながら、${who}に「残りの赤丸は、お前たちが行ってくれ」と頼んだ。` }[stage];
  if (d.includes("店")) return { start: "小さな店の物件情報を眺める日々が始まった。まずは週末だけ、知り合いの店先を借りてみることにした。", progress: "週末だけの店に、常連さんが二人できた。売上は微々たるものだが、「また来るよ」の一言がうれしい。", done: "商店街の一角に、六畳ほどの店を開いた。開店の日、家族が花を持って来てくれた。", handover: `店のことを、${who}が「手伝うよ」と言ってくれた。看板の文字だけは自分で書いた。` }[stage];
  if (d.includes("百名山")) return { start: "登った山のリストを数えると、百名山のうち38座。残りを計画表にした。", progress: "今年は3座登った。若い頃のようにはいかないが、頂上の空は同じだった。", done: "最後の一座の山頂で、記念の写真を撮った。何十年もかけた夢だった。", handover: `残りの山の計画表を、${who}に渡した。「いつか一つでいいから登ってくれ」` }[stage];
  if (d.includes("畑") || d.includes("野菜")) return { start: "畑の一角に、家族に送る野菜専用の畝を作った。", progress: `段ボールいっぱいの野菜を${((_a = kids(s)[0]) == null ? void 0 : _a.name) ?? "親戚"}に送った。「トマトが甘い」と電話が来た。`, done: "今年も家族全員に野菜を送り届けた。送り状を書くのが、一年でいちばん好きな仕事だ。", handover: `${who}に、畑の土の作り方を一から教えた。来年の種まきは任せることにした。` }[stage];
  if (d.includes("四国")) return { start: "古い友人たちに電話をかけて、四国を巡る計画を持ちかけた。「よし、行こう」と三人が手を挙げた。", progress: "一回目は徳島の札所を回った。宿で夜中まで昔話をした。", done: "四国をぐるりと巡り終えた。結願の寺で、友人たちと黙って手を合わせた。", handover: "友人たちが「お前の分も回ってくる」と言って、納経帳を持っていった。" }[stage];
  if (d.includes("成人式")) return { start: `${((_b = grands(s)[0]) == null ? void 0 : _b.name) ?? "孫"}の成人式まで、あと何年か指折り数えた。`, progress: `${((_c = grands(s)[0]) == null ? void 0 : _c.name) ?? "孫"}の背が、また伸びた。`, done: "晴れ着姿を見届けた。", handover: `${((_d = grands(s)[0]) == null ? void 0 : _d.name) ?? "孫"}に、成人式の日に読んでほしい手紙を書いた。` }[stage];
  const extra = extraDreamStep(s, stage);
  if (extra) return extra;
  return { start: `${d}――そのための一歩を踏み出した。`, progress: "少しずつ、夢に近づいている。", done: `${d}。ついに叶った。`, handover: `夢のことを${who}に託した。` }[stage];
}
const LIFE_STORY_EVENTS = [
  // ================= 心理（数値は出さず、文章で表す） =================
  {
    id: "psy_night",
    category: "daily",
    trigger: "random",
    ratePerYear: 1.2,
    cooldownDays: 200,
    phases: ["workup", "deciding", "treatment", "post", "surveillance", "progression"],
    verification: "narrative",
    condition: (s) => diagnosed(s) || s.phase === "workup",
    title: "眠れない夜に",
    text: (s) => `夜中に目が覚めて、天井を見ていた。${voice(s, {
      anxiety: "次の検査の数字が頭から離れない。悪い想像ばかりが膨らんでいく。",
      anger: "「なぜ自分が」。真面目に生きてきたつもりなのに、と何かに腹を立てている。",
      loneliness: "家族はすぐ隣の部屋にいるのに、この気持ちは誰にも分からない気がする。",
      guilt: "家族の予定を、自分の病気が全部変えてしまった。申し訳なさで胸が詰まる。",
      distrust: "主治医の言葉を思い出しては、本当にそうなのかと疑ってしまう。",
      low: "何をする気も起きない。朝が来るのが少し怖い。",
      hope: "不思議と気持ちは落ち着いている。明日は何をしようか。",
      calm: "時計の音を聞きながら、昔のことをぼんやり思い出した。"
    })}`,
    choices: (s) => [
      { id: "write", label: "ノートに気持ちを書き出す", apply: (st) => {
        adjust(st, { anxiety: -6, anger: -4 });
        remember(st, "journal", "眠れない夜に書いたノート");
        return "ノートに書くと、頭の中の渦が少しだけ静かになった。";
      } },
      ...wife(s) ? [{ id: "wake", label: `${wife(s).name}に話しかける`, apply: (st) => {
        var _a;
        adjust(st, { loneliness: -10, anxiety: -4 });
        return `「起きてるよ」と${(_a = wife(st)) == null ? void 0 : _a.name}が言った。二人で温かいお茶を飲んだ。`;
      } }] : [],
      { id: "radio", label: "ラジオをつけて、気をまぎらわす", apply: (st) => {
        adjust(st, { anxiety: -3 });
        return "深夜放送のリスナーの投稿に、思わず吹き出した。";
      } }
    ]
  },
  {
    id: "psy_waiting_room",
    category: "exam",
    trigger: "random",
    ratePerYear: 1,
    cooldownDays: 365,
    phases: ["workup", "treatment", "surveillance", "progression", "post"],
    verification: "narrative",
    condition: (s) => diagnosed(s) || s.phase === "workup",
    title: "3時間待ち",
    text: (s) => `予約時間を2時間過ぎても名前が呼ばれない。${byTrait(s, { stubborn: "受付に何度も「まだか」と聞きに行きたくなる。", researcher: "待ち時間に、病院の掲示物を全部読んでしまった。", social: "隣の席の同年代の男性と、いつの間にか話し込んでいた。", default: "待合室のテレビは、同じニュースを何度も流している。" })}${voice(s, { anger: "3分の診察のために、なぜ半日が潰れるのか。", calm: "" })}`,
    choices: (s) => [
      { id: "talk", label: "隣の患者さんと話してみる", apply: (st) => {
        adjust(st, { loneliness: -8, anger: -4 });
        remember(st, "peerFriend", "待合室で知り合った患者仲間の大野さん");
        scheduleStory(st, "psy_peer_news", 200, 500, 0.5);
        return "同じ病気で治療中の大野さんだった。「次の診察日も同じですね」と笑い合った。";
      } },
      { id: "complain", label: "受付に苛立ちをぶつける", apply: (st) => {
        adjust(st, { anger: 3, guilt: 4 });
        return "受付の若い職員が深々と頭を下げた。言ったあとで、少し後悔した。";
      } },
      { id: "book", label: byTrait(s, { default: "文庫本を読んで待つ" }), apply: (st) => {
        adjust(st, { anger: -3 });
        return "時代小説の主人公が、やけに頼もしく見えた。";
      } }
    ]
  },
  {
    id: "psy_peer_news",
    category: "daily",
    trigger: "queue",
    title: "患者仲間の知らせ",
    memory: true,
    verification: "narrative",
    condition: (s) => hasMemory(s, "peerFriend") && s.phase !== "dead",
    text: (s) => `${agoText(s, "peerFriend")}に待合室で知り合った大野さん。${s.day % 3 === 0 ? "最近、姿を見かけないと思っていたら、看護師さんから入院中だと聞いた。" : "今日の待合室で、「数値が落ち着いたよ」と嬉しそうに教えてくれた。"}`,
    choices: (s) => [
      { id: "letter", label: s.day % 3 === 0 ? "お見舞いの手紙を書く" : "一緒に喜ぶ", apply: (st) => {
        adjust(st, { loneliness: -5 });
        remember(st, "peerFriend", "患者仲間の大野さんとの交流");
        return st.day % 3 === 0 ? "返事が来た。「お互い、もうひとふんばり」と震える字で書いてあった。" : "病院の売店で缶コーヒーを買って、ささやかに乾杯した。";
      } },
      { id: "self", label: "自分と重ねてしまい、少し距離を置く", apply: (st) => {
        adjust(st, { anxiety: 4, loneliness: 3 });
        return "";
      } }
    ]
  },
  {
    id: "psy_guilt",
    category: "family",
    trigger: "random",
    ratePerYear: 1,
    cooldownDays: 365,
    phases: ["treatment", "post", "progression"],
    verification: "narrative",
    condition: (s) => diagnosed(s) && (s.psych.guilt > 25 || valueKey(s) === "burden") && s.family.some((f2) => f2.alive && f2.relation !== "friend"),
    title: "迷惑をかけている",
    text: (s) => `${closeOne(s)}が、自分の通院のために予定を断っているのを知ってしまった。${valueKey(s) === "burden" ? "人に迷惑をかけないことが、ずっと自分の生き方だったのに。" : ""}`,
    choices: () => [
      { id: "say", label: "「自分の予定を優先してくれ」と伝える", apply: (st) => {
        adjust(st, { guilt: -5 });
        return "「迷惑なんて思ってない。行きたいから行くの」と返された。";
      } },
      { id: "thanks", label: "申し訳ない、ではなく「ありがとう」と言うことにする", apply: (st) => {
        adjust(st, { guilt: -10, loneliness: -5, acceptance: 5 });
        remember(st, "thanks", "「ごめん」を「ありがとう」に言い換えた");
        return "言い慣れない言葉だった。でも、相手の顔がふっとゆるんだ。";
      } }
    ]
  },
  {
    id: "psy_hope",
    category: "daily",
    trigger: "random",
    ratePerYear: 0.8,
    cooldownDays: 300,
    phases: ["post", "surveillance", "remission", "treatment"],
    verification: "narrative",
    condition: (s) => diagnosed(s) && dominantEmotion(s) !== "low",
    title: "小さな楽しみ",
    text: (s) => `来月の楽しみを手帳に書き出してみた。${grands(s).length ? `${grands(s)[0].name}の発表会、` : ""}${hobby(s)}、新しくできたパン屋。${voice(s, { anxiety: "先のことを考えるのは怖いが、来月くらいなら大丈夫だ。", calm: "書いてみると、案外たくさんある。" })}`,
    onFire: (s) => adjust(s, { hope: 6, wellbeing: 3 })
  },
  {
    id: "psy_trust",
    category: "exam",
    trigger: "random",
    ratePerYear: 1,
    cooldownDays: 365,
    phases: ["treatment", "post", "surveillance", "progression"],
    verification: "narrative",
    condition: (s) => diagnosed(s) && s.psych.trustInDoctors < 45,
    title: "パソコンの画面ばかり",
    text: () => "診察中、主治医はずっと電子カルテの画面を見ていた。聞きたいことがあったのに、「何かありますか」と言われた時にはもう立ち上がりかけていた。",
    choices: () => [
      { id: "memo", label: "次回は質問をメモに書いて渡す", apply: (st) => {
        adjust(st, { trustInDoctors: 10, selfEfficacy: 5 });
        remember(st, "questionMemo", "質問メモを主治医に渡した");
        return "次の診察でメモを渡すと、主治医は一つずつ答えてくれた。「書いてきてもらえると助かります」。";
      } },
      { id: "nurse", label: "がん相談支援センターで話を聞いてもらう", apply: (st) => {
        adjust(st, { trustInDoctors: 5, loneliness: -5 });
        return "相談員は、主治医に聞き直すコツを教えてくれた。";
      } },
      { id: "endure", label: "忙しいのだろうと諦める", apply: (st) => {
        adjust(st, { trustInDoctors: -3, loneliness: 3 });
        return "";
      } }
    ]
  },
  // ================= 日常（がんと関係のない日々） =================
  {
    id: "day_sakura",
    category: "daily",
    trigger: "random",
    ratePerYear: 4,
    cooldownDays: 300,
    phases: notTerminal$1,
    verification: "narrative",
    condition: (s) => month(s) === 3 || month(s) === 4,
    title: "桜",
    text: (s) => {
      const last = recall(s, "sakura");
      const prev = last ? `${agoText(s, "sakura")}の桜は、${last.text}だった。` : "";
      return `近所の川沿いの桜が満開だ。${prev}${diagnosed(s) ? voice(s, { anxiety: "来年もこの桜を見られるだろうか。", hope: "今年も見られた。それで十分だ。", low: "きれいだと思う気持ちが、少し遠い。", calm: "毎年同じように咲くことが、ありがたい。" }) : "ベンチで缶ビールを開けた。"}`;
    },
    onFire: (s) => {
      adjust(s, { wellbeing: 4 });
      remember(s, "sakura", diagnosed(s) ? `診断のあとに見た${ageAt(s.patient.birthDay, s.day)}歳の春の桜` : `${closeOne(s) !== "誰か" ? closeOne(s) + "と" : ""}缶ビールを片手に見た桜`);
    }
  },
  {
    id: "day_festival",
    category: "daily",
    trigger: "random",
    ratePerYear: 4,
    cooldownDays: 300,
    phases: notTerminal$1,
    verification: "narrative",
    condition: (s) => month(s) === 7 || month(s) === 8,
    title: "夏祭り",
    text: (s) => `町内の夏祭り。${nth(s, "day_festival", ["", "今年は盆踊りの輪に入ってみた。", "夜店のくじ引きで、外れの水鉄砲をもらった。"])}${byTrait(s, { social: "今年も焼きそばの屋台を任された。鉄板の前は暑いが、行列ができるのは悪くない。", quiet: "人混みは苦手だが、太鼓の音に誘われて少しだけ顔を出した。", default: "浴衣姿の子どもたちが、金魚すくいに夢中だ。" })}${heavySymptoms(s) ? "体がきつく、早めに引き上げた。" : ""}`,
    onFire: (s) => adjust(s, { wellbeing: 4, loneliness: -3 })
  },
  {
    id: "day_cooking",
    category: "daily",
    trigger: "random",
    ratePerYear: 0.6,
    once: true,
    phases: ["post", "surveillance", "remission", "pre"],
    verification: "narrative",
    condition: (s) => !s.patient.hobby.includes("料理"),
    title: "台所に立つ",
    text: (s) => `${wife(s) ? `${wife(s).name}が風邪で寝込んだ` : "一人の夕食が続いた"}。冷蔵庫を開けて、途方に暮れた。この年まで、ろくに料理をしたことがない。`,
    choices: () => [
      { id: "learn", label: "料理教室に通ってみる", apply: (st, r2) => {
        adjust(st, { selfEfficacy: 8 });
        remember(st, "cooking", "男の料理教室に通い始めた");
        scheduleStory(st, "day_cooking_dinner", 200, 400, r2.life.next());
        return "「男の料理教室」の生徒は、全員60歳以上だった。最初の課題は肉じゃが。";
      } },
      { id: "buy", label: "しばらくは総菜で乗り切る", apply: () => "スーパーの総菜売り場に詳しくなった。" }
    ]
  },
  {
    id: "day_cooking_dinner",
    category: "family",
    trigger: "queue",
    title: "手料理",
    memory: true,
    verification: "narrative",
    condition: (s) => s.phase !== "terminal" && s.phase !== "dead",
    text: (s) => `料理教室に通い始めて${agoText(s, "cooking")}。${kids(s).length ? "子どもたちが帰ってきた日に" : "日曜日の夕食に"}、覚えた料理を並べた。${heavySymptoms(s) ? "体調の合間に少しずつ下ごしらえをした。" : ""}${wife(s) ? `${wife(s).name}は「味付けが私より上手」と悔しそうに笑った。` : "我ながら、なかなかの出来だった。"}`,
    onFire: (s) => {
      adjust(s, { selfEfficacy: 6, wellbeing: 6, loneliness: -5 });
      remember(s, "cookingDinner", "家族にふるまった手料理");
    }
  },
  {
    id: "day_dog",
    category: "daily",
    trigger: "random",
    ratePerYear: 0.3,
    once: true,
    phases: ["pre", "post", "surveillance", "remission"],
    verification: "narrative",
    title: "保護犬",
    text: (s) => `${grandOrFamily(s)}に誘われて、保護犬の譲渡会をのぞいた。隅のケージの、片耳の折れた雑種がじっとこちらを見ている。${diagnosed(s) ? "自分の体のことを考えると、最後まで世話ができるだろうか。" : ""}`,
    choices: (s) => [
      { id: "adopt", label: "引き取る", apply: (st, r2) => {
        adjust(st, { wellbeing: 10, loneliness: -12 });
        remember(st, "dog", "片耳の折れた保護犬「ハチ」");
        st.flags.dog = true;
        st.economy.hobbyMonthly += 8e3;
        scheduleStory(st, "day_dog_walk", 120, 300, r2.life.next());
        return diagnosed(st) ? `「もしもの時は私が」と${closeOne(st)}が言ってくれた。名前はハチにした。` : "名前はハチにした。";
      } },
      { id: "no", label: diagnosed(s) ? "責任を持てないので見送る" : "今回は見送る", apply: () => "帰り道、あの目が少し気になった。" }
    ]
  },
  {
    id: "day_dog_walk",
    category: "daily",
    trigger: "queue",
    title: "ハチとの散歩",
    memory: true,
    verification: "narrative",
    condition: (s) => !!s.flags.dog && s.phase !== "dead",
    text: (s) => heavySymptoms(s) ? `体調が悪い日は、ハチが布団の横で丸くなっている。散歩は${closeOne(s)}が代わりに行ってくれる。ハチは玄関で振り返って、こちらを見てから出ていく。` : "ハチとの朝の散歩が日課になった。犬仲間の顔なじみが増え、「ハチのお父さん」と呼ばれている。",
    onFire: (s) => {
      adjust(s, { loneliness: -8, wellbeing: 5 });
      s.queue.push("day_dog_walk_repeat");
    }
  },
  {
    id: "day_dog_walk_repeat",
    category: "daily",
    trigger: "random",
    ratePerYear: 0.8,
    cooldownDays: 300,
    phases: notTerminal$1,
    verification: "narrative",
    condition: (s) => !!s.flags.dog && !!s.fired.day_dog_walk,
    title: "ハチ",
    text: (s) => `ハチが来て${agoText(s, "dog")}。${voice(s, { anxiety: "不安な夜も、ハチの寝息を聞くと落ち着く。", loneliness: "誰とも話さなかった日も、ハチだけは話を聞いてくれる。", calm: "最近は、ハチのほうが散歩の時間を覚えている。" })}`,
    onFire: (s) => adjust(s, { loneliness: -4 })
  },
  {
    id: "day_neighbor",
    category: "daily",
    trigger: "random",
    ratePerYear: 0.3,
    once: true,
    phases: ["pre", "post", "surveillance", "remission"],
    verification: "narrative",
    title: "町内会の役",
    text: () => "町内会の班長の順番が回ってきた。回覧板、ゴミ当番、秋祭りの準備。",
    choices: (s) => [
      { id: "accept", label: "引き受ける", apply: (st) => {
        adjust(st, { selfEfficacy: 5, loneliness: -6 });
        remember(st, "neighborhood", "町内会の班長を務めた");
        return byTrait(st, { social: "近所の人の名前を全部覚えた。立ち話が長くなるのが玉にきずだ。", default: "近所に顔見知りが増えた。" });
      } },
      { id: "decline", label: diagnosed(s) ? "体調を理由に辞退する" : "今年は辞退する", apply: () => "隣の奥さんが代わってくれた。お礼にみかんを持っていった。" }
    ]
  },
  {
    id: "day_baseball",
    category: "daily",
    trigger: "random",
    ratePerYear: 0.8,
    cooldownDays: 200,
    phases: notTerminal$1,
    verification: "narrative",
    title: "野球中継",
    text: (s) => nth(s, "day_baseball", [
      `ひいきの球団が9回裏に逆転サヨナラ勝ち。${wife(s) ? `思わず立ち上がって叫び、${wife(s).name}に「近所迷惑」と叱られた。` : "一人で叫んで、あとで少し恥ずかしくなった。"}`,
      "ひいきの球団が10連敗。ラジオを消して、ふて寝した。",
      `${grands(s).length ? `${grands(s)[0].name}と` : ""}球場まで観に行った。外野席で食べたカレーが、妙にうまかった。`,
      "高校野球の地元代表が初戦で負けた。泣いている球児たちに、なぜかこちらまで泣けてきた。"
    ]),
    onFire: (s) => adjust(s, { wellbeing: 4, anger: -2 })
  },
  {
    id: "day_smartphone",
    category: "family",
    trigger: "random",
    ratePerYear: 0.5,
    once: true,
    phases: notTerminal$1,
    verification: "narrative",
    condition: (s) => grands(s).some((g) => ageAt(g.birthDay, s.day) >= 10),
    title: "スマホ教室",
    text: (s) => `${grands(s).find((g) => ageAt(g.birthDay, s.day) >= 10).name}にスマホの使い方を教わった。「じいじ、それ電源ボタン」。スタンプを送れるようになった。`,
    onFire: (s) => {
      var _a;
      adjust(s, { loneliness: -5, wellbeing: 4 });
      remember(s, "stamp", `${(_a = grands(s)[0]) == null ? void 0 : _a.name}に教わったスタンプ`);
    }
  },
  {
    id: "day_grave",
    category: "daily",
    trigger: "random",
    ratePerYear: 4,
    cooldownDays: 330,
    phases: notTerminal$1,
    verification: "narrative",
    condition: (s) => month(s) === 8 || month(s) === 9,
    title: "お墓参り",
    text: (s) => `お盆（お彼岸）に、故郷の両親の墓へ参った。${diagnosed(s) ? voice(s, { anxiety: "「まだそっちには行かないよ」と、心の中で手を合わせた。", calm: "病気のことを報告した。墓石は何も言わないが、少し気が楽になった。" }) : "墓石を磨きながら、父の背中を思い出した。"}`,
    onFire: (s) => adjust(s, { acceptance: 3 })
  },
  {
    id: "day_shukatsu",
    category: "aging",
    trigger: "random",
    ratePerYear: 0.4,
    once: true,
    phases: ["post", "surveillance", "remission", "progression", "pre"],
    verification: "narrative",
    condition: (s) => age(s) >= 68,
    title: "エンディングノート",
    text: (s) => `区役所でもらったエンディングノートが、引き出しに入ったままになっている。${metastaticKnown(s) ? "今のうちに、と思う。" : "まだ早い気もするが。"}`,
    choices: () => [
      { id: "write", label: "少しずつ書き始める", apply: (st) => {
        adjust(st, { acceptance: 8, anxiety: -3 });
        remember(st, "endingNote", "エンディングノート");
        st.flags.endingNote = true;
        return "最初のページは「好きな食べ物」。書いてみると、案外楽しい。";
      } },
      { id: "family", label: "家族と一緒に書く", apply: (st) => {
        adjust(st, { acceptance: 10, loneliness: -5 });
        remember(st, "endingNote", "家族と一緒に書いたエンディングノート");
        st.flags.endingNote = true;
        return `「延命治療は」の欄で手が止まった。${closeOne(st)}と夜遅くまで話した。`;
      } },
      { id: "later", label: "まだいい", apply: () => "" }
    ]
  },
  {
    id: "day_retire_life",
    category: "aging",
    trigger: "random",
    ratePerYear: 0.5,
    cooldownDays: 700,
    phases: ["pre", "post", "surveillance", "remission"],
    verification: "narrative",
    condition: (s) => s.patient.workStatus === "retired",
    title: "定年後の毎日",
    text: (s) => `退職してからの毎日は、思っていたより短い。${hobby(s)}、図書館、昼寝。${byTrait(s, { stubborn: "妻には「家にいすぎ」と言われる。", worrier: "時間があると、つい体のことを考えてしまう。", default: "平凡だが、悪くない。" })}`,
    onFire: (s) => adjust(s, { wellbeing: 3 })
  },
  // ================= 夢と趣味の連鎖 =================
  {
    id: "dream_start",
    category: "hobby",
    trigger: "random",
    ratePerYear: 1,
    once: true,
    phases: ["post", "surveillance", "remission", "treatment", "progression"],
    verification: "narrative",
    memory: true,
    condition: (s) => diagnosed(s) && !s.flags.dreamDone,
    title: "夢のこと",
    text: (s) => `診断を受けてから、「いつか」と思っていたことを考えるようになった。${s.patient.dream}。${voice(s, { anxiety: "先延ばしにしていたら、間に合わないかもしれない。", hope: "今ならまだできる。", calm: "" })}`,
    choices: (s) => [
      { id: "now", label: "今から始める", apply: (st, r2) => {
        st.flags.dreamStarted = st.day;
        adjust(st, { hope: 10, selfEfficacy: 6 });
        remember(st, "dreamStart", st.patient.dream);
        scheduleStory(st, "dream_progress", 250, 450, r2.life.next());
        return dreamStep(st, "start");
      } },
      { id: "later", label: valueKey(s) === "longevity" ? "まずは治療を最優先し、落ち着いたら" : "体調が落ち着いてから", apply: (st, r2) => {
        remember(st, "dreamLater", st.patient.dream);
        scheduleStory(st, "dream_reminder", 500, 900, r2.life.next());
        return "手帳の最後のページに、夢のことを書いておいた。";
      } }
    ]
  },
  {
    id: "dream_reminder",
    category: "hobby",
    trigger: "queue",
    title: "手帳の最後のページ",
    verification: "narrative",
    condition: (s) => !s.flags.dreamStarted && !s.flags.dreamDone && s.phase !== "dead",
    text: (s) => `手帳を新しくするとき、最後のページに書いた「${s.patient.dream}」が目に入った。書いてから${agoText(s, "dreamLater")}。`,
    choices: (s) => [
      { id: "now", label: heavySymptoms(s) ? "体と相談しながら、小さく始める" : "今度こそ始める", apply: (st, r2) => {
        st.flags.dreamStarted = st.day;
        adjust(st, { hope: 8 });
        remember(st, "dreamStart", st.patient.dream);
        scheduleStory(st, "dream_progress", 200, 400, r2.life.next());
        return dreamStep(st, "start");
      } },
      { id: "hand", label: "家族に夢の話をしておく", apply: (st) => {
        remember(st, "dreamTold", st.patient.dream);
        st.queue.push("dream_handover");
        return "";
      } }
    ]
  },
  {
    id: "dream_progress",
    category: "hobby",
    trigger: "queue",
    title: "夢の途中",
    memory: true,
    verification: "narrative",
    condition: (s) => !!s.flags.dreamStarted && s.phase !== "dead",
    text: (s) => `${heavySymptoms(s) ? "体調の波を見ながらだが、" : ""}${dreamStep(s, "progress")}`,
    onFire: (s, r2) => {
      adjust(s, { hope: 6, wellbeing: 6 });
      remember(s, "dreamProgress", dreamStep(s, "progress"));
      scheduleStory(s, "dream_fulfilled", 250, 600, r2.life.next());
    }
  },
  {
    id: "dream_fulfilled",
    category: "hobby",
    trigger: "queue",
    title: "夢",
    memory: true,
    important: true,
    verification: "narrative",
    condition: (s) => !!s.flags.dreamStarted && !s.flags.dreamDone && s.phase !== "dead",
    text: (s) => heavySymptoms(s) || s.phase === "terminal" ? `夢の続きは、この体では難しくなった。${dreamStep(s, "handover")}` : `${dreamStep(s, "done")}${hasMemory(s, "dreamStart") ? `始めたのは${agoText(s, "dreamStart")}のことだった。` : ""}`,
    onFire: (s) => {
      if (heavySymptoms(s) || s.phase === "terminal") {
        s.flags.dreamHanded = true;
        remember(s, "dreamHanded", dreamStep(s, "handover"));
        adjust(s, { acceptance: 8 });
      } else {
        s.flags.dreamDone = true;
        remember(s, "dreamDone", s.patient.dream);
        adjust(s, { hope: 12, wellbeing: 12, acceptance: 8 });
      }
    }
  },
  {
    id: "dream_handover",
    category: "family",
    trigger: "queue",
    title: "託す",
    memory: true,
    verification: "narrative",
    condition: (s) => !s.flags.dreamDone && !s.flags.dreamHanded,
    text: (s) => dreamStep(s, "handover"),
    onFire: (s) => {
      s.flags.dreamHanded = true;
      remember(s, "dreamHanded", dreamStep(s, "handover"));
      adjust(s, { acceptance: 6 });
    }
  },
  {
    id: "hobby_teach",
    category: "hobby",
    trigger: "random",
    ratePerYear: 0.5,
    once: true,
    phases: ["pre", "post", "surveillance", "remission", "treatment"],
    verification: "narrative",
    condition: (s) => grands(s).some((g) => ageAt(g.birthDay, s.day) >= 7) || kids(s).length > 0,
    title: (s) => `${hobby(s)}を教える`,
    text: (s) => `${grandOrFamily(s)}が「${hobby(s)}、教えて」と言ってきた。`,
    choices: (s) => [
      { id: "teach", label: "基本から丁寧に教える", apply: (st, r2) => {
        adjust(st, { selfEfficacy: 6, loneliness: -6 });
        remember(st, "hobbyStudent", `${grandOrFamily(st)}に${hobby(st)}を教えた`);
        scheduleStory(st, "hobby_student", 365, 800, r2.life.next());
        return byTrait(st, { stubborn: "つい口うるさくなった。「じいじ、厳しい」と言われた。", quiet: "言葉より手本を見せた。じっと見ている目が真剣だった。", default: "飲み込みが早い。教えるほうが楽しくなってきた。" });
      } },
      { id: "together", label: "教えるより、一緒に楽しむ", apply: (st, r2) => {
        adjust(st, { wellbeing: 6 });
        remember(st, "hobbyStudent", `${grandOrFamily(st)}と${hobby(st)}を楽しんだ`);
        scheduleStory(st, "hobby_student", 365, 800, r2.life.next());
        return "勝ち負けも上手下手も関係なく、ただ笑った。";
      } }
    ]
  },
  {
    id: "hobby_student",
    category: "hobby",
    trigger: "queue",
    title: "弟子の成長",
    memory: true,
    verification: "narrative",
    condition: (s) => hasMemory(s, "hobbyStudent") && s.phase !== "dead",
    text: (s) => `${agoText(s, "hobbyStudent")}、${recall(s, "hobbyStudent").text}。その${grandOrFamily(s)}が、${s.patient.hobby.includes("将棋") || s.patient.hobby.includes("囲碁") ? "初めて一局勝った。悔しいが、こんなにうれしい負けはない。" : s.patient.hobby.includes("釣り") ? "自分より大きな魚を釣り上げて、写真を送ってきた。" : s.patient.hobby.includes("菜園") || s.patient.hobby.includes("盆栽") ? "自分で育てたものを見せに来た。" : "一人で始めて、写真や報告を送ってくるようになった。"}${s.phase === "terminal" || heavySymptoms(s) ? "自分がいなくなっても、これは続いていくのだと思った。" : ""}`,
    onFire: (s) => {
      adjust(s, { hope: 6, acceptance: 6, wellbeing: 6 });
      remember(s, "hobbyLegacy", `${grandOrFamily(s)}が受け継いだ${hobby(s)}`);
    }
  },
  // ================= 仕事 =================
  {
    id: "work_disclose",
    category: "work",
    trigger: "random",
    ratePerYear: 3,
    once: true,
    phases: ["deciding", "treatment"],
    verification: "narrative",
    condition: (s) => working(s) || s.patient.workStatus === "sickLeave",
    title: "職場の同僚に",
    text: (s) => s.patient.employment === "selfEmployed" ? "常連さんや取引先に、病気のことをどこまで話すか。" : "上司には話した。同僚にはどこまで話そうか。",
    choices: (s) => [
      { id: "open", label: "隠さずに話す", apply: (st, r2) => {
        adjust(st, { loneliness: -6 });
        remember(st, "workOpen", "職場に病気を打ち明けた");
        scheduleStory(st, "work_disclose_after", 90, 200, r2.life.next());
        return "朝礼のあと、短く話した。誰も大げさに騒がなかったのがありがたかった。";
      } },
      { id: "few", label: "信頼できる数人にだけ話す", apply: (st, r2) => {
        remember(st, "workFew", "信頼できる同僚にだけ話した");
        scheduleStory(st, "work_disclose_after", 90, 200, r2.life.next());
        return "同期の一人に話した。「何かあったら言え」とだけ言われた。";
      } },
      { id: "hide", label: byTrait(s, { stubborn: "誰にも言わない。仕事に私情は持ち込まない", default: "誰にも言わない" }), apply: (st, r2) => {
        st.flags.workSecret = true;
        scheduleStory(st, "work_disclose_after", 90, 200, r2.life.next());
        return "";
      } }
    ]
  },
  {
    id: "work_disclose_after",
    category: "work",
    trigger: "queue",
    title: "職場で",
    verification: "narrative",
    condition: (s) => working(s) || s.patient.workStatus === "sickLeave",
    text: (s) => s.flags.workSecret ? `通院で休む日が続き、後輩に「最近、何かあったんですか」と聞かれた。隠しておくのにも、だんだん疲れてきた。` : hasMemory(s, "workOpen") ? "病気を打ち明けてしばらくたった頃、若い同僚が昼休みに声をかけてきた。「実はうちの父も前立腺がんで治療していて」。それから時々、二人で話すようになった。" : "話しておいた同期が、通院の日の会議をさりげなく別の日にずらしてくれていた。",
    choices: (s) => s.flags.workSecret ? [
      { id: "tell", label: "思い切って話す", apply: (st) => {
        st.flags.workSecret = false;
        adjust(st, { loneliness: -8, anxiety: -4 });
        return "「水くさいですよ」と言われた。それだけで、ずいぶん楽になった。";
      } },
      { id: "keep", label: "やはり黙っておく", apply: (st) => {
        adjust(st, { loneliness: 5 });
        return "";
      } }
    ] : [
      { id: "ok", label: "感謝を伝える", apply: (st) => {
        adjust(st, { loneliness: -5, selfEfficacy: 3 });
        return "職場が、前より少しだけ居心地のいい場所になった。";
      } }
    ]
  },
  {
    id: "work_early_retire",
    category: "work",
    trigger: "queue",
    title: "早期退職",
    verification: "narrative",
    once: true,
    condition: (s) => working(s) || s.patient.workStatus === "sickLeave",
    text: (s) => `会社の早期退職制度の説明を受けた。${ageAt(s.patient.birthDay, s.day)}歳。退職すれば給与はなくなり、年金や貯蓄が頼りになる。${valueKey(s) === "work" ? "最後まで働きたい、というのが自分の口癖だったのに。" : ""}`,
    choices: () => [
      { id: "retire", label: "退職する", apply: (st) => {
        retire(st, "退職", "送別会で花束を受け取った。最後の通勤電車で、窓の外をずっと見ていた。");
        adjust(st, { selfEfficacy: -5, wellbeing: 4 });
        remember(st, "retired", `${ageAt(st.patient.birthDay, st.day)}歳で退職した`);
        return "";
      } },
      { id: "stay", label: "体と相談しながら働き続ける", apply: (st) => {
        adjust(st, { selfEfficacy: 5 });
        return "「必要とされているうちは」と、もう少し続けることにした。";
      } }
    ]
  },
  {
    id: "work_shop_future",
    category: "work",
    trigger: "random",
    ratePerYear: 0.8,
    once: true,
    phases: ["treatment", "post", "progression", "surveillance"],
    verification: "narrative",
    condition: (s) => s.patient.employment === "selfEmployed" && diagnosed(s) && (working(s) || s.patient.workStatus === "sickLeave"),
    title: "店（仕事）の行く末",
    text: (s) => `${s.patient.occupation}の仕事を、この先どうするか。${kids(s).length ? `${kids(s)[0].name}は別の仕事についている。` : "継ぐ人はいない。"}`,
    choices: (s) => [
      ...kids(s).length ? [{ id: "child", label: `${kids(s)[0].name}に相談してみる`, apply: (st) => {
        adjust(st, { loneliness: -5 });
        remember(st, "shopFuture", `${kids(st)[0].name}が「週末だけ手伝う」と言ってくれた`);
        return "「すぐには無理だけど、週末だけなら」と言ってくれた。帳簿のつけ方を教えた。";
      } }] : [],
      { id: "close", label: "常連さんに挨拶して、店をたたむ準備を始める", apply: (st) => {
        adjust(st, { acceptance: 6, wellbeing: -3 });
        remember(st, "shopFuture", "常連さんに挨拶をして店をたたんだ");
        retire(st, "店じまい", "最後の営業日、常連さんが入れ代わり立ち代わり顔を出してくれた。シャッターを下ろす手が、少し震えた。");
        return "";
      } },
      { id: "keep", label: "できるところまで続ける", apply: (st) => {
        adjust(st, { selfEfficacy: 5 });
        return "営業時間を短くして、続けることにした。";
      } }
    ]
  },
  // ================= 家計 =================
  {
    id: "econ_cancer_insurance",
    category: "economy",
    trigger: "random",
    ratePerYear: 4,
    once: true,
    phases: ["deciding", "treatment", "post", "progression"],
    verification: "placeholder",
    sources: ["ECON_CANCER_INSURANCE_RATE", "ECON_CANCER_INSURANCE_LUMP"],
    condition: (s) => diagnosed(s),
    title: "保険証券",
    text: () => "押し入れの奥から、昔入った保険の証券の束を引っ張り出した。",
    onFire: (s, r2) => {
      if (r2.life.next() < P(s, "ECON_CANCER_INSURANCE_RATE")) {
        const amt = P(s, "ECON_CANCER_INSURANCE_LUMP");
        bookOneOff(s, -amt, "がん保険の診断給付金", false);
        addLog(s, "economy", "がん保険の給付金", `30年前に${wife(s) ? "妻に勧められて" : "付き合いで"}入ったがん保険から、診断給付金${Math.round(amt / 1e4)}万円が振り込まれた（ゲーム内の代表値・仮データ）。「入っておいてよかった」と心から思った。`);
        adjust(s, { anxiety: -6 });
      } else {
        addLog(s, "economy", "保険の確認", "入っていたのは死亡保険だけで、がんの治療で受け取れる給付はなかった。医療費は、高額療養費制度と貯蓄で乗り切るしかない。");
        adjust(s, { anxiety: 3 });
      }
    }
  },
  {
    id: "econ_income_drop",
    category: "economy",
    trigger: "random",
    ratePerYear: 1.5,
    once: true,
    phases: ["treatment", "post", "progression"],
    verification: "narrative",
    topics: ["kogaku"],
    condition: (s) => {
      var _a;
      return (s.patient.workStatus === "sickLeave" && !!((_a = s.economy.lastMonth) == null ? void 0 : _a.items.some((i) => i.label === "傷病手当金")) || s.patient.workStatus === "shortHours") && s.economy.ledger.length > 3;
    },
    title: "減った給与明細",
    text: (s) => `${s.patient.workStatus === "sickLeave" ? "傷病手当金の振込額" : "時短勤務の給与明細"}を見て、ため息が出た。以前の${s.patient.workStatus === "sickLeave" ? "3分の2ほど" : "7割ほど"}だ（ゲーム内の簡略計算）。${kids(s).some((c) => ageAt(c.birthDay, s.day) < 23) ? "子どもの学費もある。" : ""}`,
    choices: (s) => {
      var _a;
      return [
        { id: "budget", label: `${closeOne(s) !== "誰か" ? closeOne(s) + "と" : ""}家計を見直す`, apply: (st) => {
          st.economy.hobbyMonthly = Math.round(st.economy.hobbyMonthly * 0.6);
          adjust(st, { anxiety: -4 });
          remember(st, "budget", "家計簿を見直した");
          return "外食を減らし、スマホのプランを変えた。家計簿をつけるのは、結婚して以来だ。";
        } },
        ...!((_a = s.economy.msw) == null ? void 0 : _a.consulted) ? [{ id: "msw", label: "医療ソーシャルワーカーに使える制度を聞く", apply: (st) => {
          st.queue.push("econ_msw");
          adjust(st, { trustInDoctors: 3 });
          return "";
        } }] : []
      ];
    }
  },
  {
    id: "econ_trip_cost",
    category: "economy",
    trigger: "random",
    ratePerYear: 0.4,
    once: true,
    phases: ["post", "surveillance", "remission"],
    verification: "placeholder",
    sources: ["ECON_TRIP_COST"],
    // 妻が自分で貯めた封筒の話なので、家計の貯蓄額には依存させない（家計の違いで人生イベントの乱数がずれないように）
    condition: (s) => !!wife(s),
    title: "旅行の貯金",
    text: (s) => `${wife(s).name}が「旅行用に」と貯めていた封筒を見せてくれた。${diagnosed(s) ? "治療費に回そうか、と一瞬考えた。" : ""}`,
    choices: () => [
      { id: "go", label: "二人で旅行に使う", apply: (st) => {
        bookOneOff(st, P(st, "ECON_TRIP_COST"), "夫婦旅行", false);
        adjust(st, { wellbeing: 10, loneliness: -5 });
        remember(st, "coupleTrip", "妻のへそくりで行った夫婦旅行");
        addLog(st, "family", "夫婦旅行", "金沢へ二泊三日。兼六園の雪吊りを見上げて、妻が「来てよかった」と言った。", { memory: true });
        return "";
      } },
      { id: "save", label: "もしもの時のために取っておく", apply: (st) => {
        adjust(st, { anxiety: -3 });
        return "封筒は、また箪笥の奥に戻った。";
      } }
    ]
  },
  // ================= 終末期：振り返りと伏線の回収 =================
  {
    id: "term_promise",
    category: "terminal",
    trigger: "random",
    ratePerYear: 8,
    once: true,
    phases: ["terminal"],
    verification: "narrative",
    memory: true,
    condition: (s) => !s.flags.skipTerminal && !!s.flags.promiseTrip,
    title: "約束",
    text: (s) => s.flags.tripDone ? `枕元に、${s.flags.promiseWith ?? "家族"}と行った旅行の写真が飾ってある。${typeof s.flags.promiseTrip === "number" ? `約束したのは${Math.max(1, Math.round((s.day - s.flags.promiseTrip) / 365.25))}年前。` : ""}${s.flags.tripPostponed ? "一度は延期した旅だった。" : ""}あの日の空の色を、今でも覚えている。` : `${s.flags.promiseWith ?? "家族"}と約束した旅行には、結局行けなかった。`,
    choices: (s) => s.flags.tripDone ? [
      { id: "talk", label: "旅行の思い出話をする", apply: (st) => {
        adjust(st, { acceptance: 8 });
        return "写真の一枚一枚に、話が尽きなかった。";
      } }
    ] : [
      { id: "proxy", label: "「代わりに行ってきてくれ」と頼む", apply: (st) => {
        adjust(st, { acceptance: 8, guilt: -6 });
        remember(st, "proxyTrip", `${st.flags.promiseWith ?? "家族"}に、約束の旅行を託した`);
        return `${st.flags.promiseWith ?? "家族"}は「写真、いっぱい撮ってくるね」と言った。`;
      } },
      { id: "sorry", label: "約束を守れなかったことを謝る", apply: (st) => {
        adjust(st, { guilt: -4 });
        return "「約束してくれたことが、うれしかったんだよ」と言われた。";
      } }
    ]
  },
  {
    id: "term_life_review",
    category: "terminal",
    trigger: "random",
    ratePerYear: 8,
    once: true,
    phases: ["terminal"],
    verification: "narrative",
    memory: true,
    important: true,
    condition: (s) => {
      var _a;
      return !s.flags.skipTerminal && (((_a = s.story) == null ? void 0 : _a.memories.length) ?? 0) >= 2;
    },
    title: "思い出すこと",
    text: (s) => {
      const keys = ["tripDone", "proxyTrip", "wedding", "grandSummer", "familyPhoto", "coupleTrip", "coupleWalk", "dreamDone", "dreamHanded", "hobbyLegacy", "cookingDinner", "dog", "friendDrink", "sakura", "peerFriend", "secretOpened", "childCare", "busTrip", "shaved", "familyMeeting", "neighborhood", "endingNote"];
      const ms = keys.map((k2) => recall(s, k2)).filter((m2) => !!m2).slice(0, 5);
      const lines = ms.map((m2) => `・${m2.text}`).join("\n");
      return `うとうとしながら、いろいろなことを思い出していた。
${lines || "・家族の顔"}
${trait(s) === "quiet" ? "口には出さないが、悪くない人生だったと思う。" : "「いい人生だったな」と、声に出して言ってみた。"}`;
    },
    choices: (s) => [
      { id: "tell", label: "思い出を家族に話す", apply: (st) => {
        adjust(st, { acceptance: 10, loneliness: -8 });
        return `${closeOne(st)}が「その話、何回目？」と笑いながら、最後まで聞いてくれた。`;
      } },
      ...s.flags.endingNote ? [{ id: "note", label: "エンディングノートの最後のページを書く", apply: (st) => {
        adjust(st, { acceptance: 10 });
        return "「ありがとう」とだけ書いた。それ以上の言葉は思いつかなかった。";
      } }] : [],
      { id: "quiet", label: "黙って窓の外を見る", apply: (st) => {
        adjust(st, { acceptance: 6 });
        return "窓の外で、季節が少しずつ変わっていく。";
      } }
    ]
  },
  {
    id: "term_dog",
    category: "terminal",
    trigger: "random",
    ratePerYear: 8,
    once: true,
    phases: ["terminal"],
    verification: "narrative",
    memory: true,
    condition: (s) => !s.flags.skipTerminal && !!s.flags.dog,
    title: "ハチ",
    text: (s) => `ハチがベッドの脇から離れない。${s.flags.terminalPlace === "緩和ケア病棟" ? "病棟の許可をもらって、家族がハチを面会に連れてきてくれた。" : "家族が呼んでも、動こうとしない。"}折れた片耳をなでると、しっぽが一度だけ揺れた。`,
    onFire: (s) => adjust(s, { loneliness: -8, acceptance: 4 })
  },
  {
    id: "term_peer_letter",
    category: "terminal",
    trigger: "random",
    ratePerYear: 6,
    once: true,
    phases: ["terminal"],
    verification: "narrative",
    condition: (s) => !s.flags.skipTerminal && (hasMemory(s, "peerFriend") || hasMemory(s, "workOpen") || hasMemory(s, "neighborhood")),
    title: "届いた手紙",
    text: (s) => hasMemory(s, "peerFriend") ? "待合室で知り合った大野さんの奥さんから手紙が届いた。「主人がいつもあなたの話をしていました」。" : hasMemory(s, "workOpen") ? "昔の職場の後輩たちから、寄せ書きが届いた。読みながら、何度も眼鏡を外した。" : "町内会の人たちから、千羽鶴が届いた。",
    onFire: (s) => adjust(s, { loneliness: -6, acceptance: 4 })
  },
  // ================= 長い寛解期の人生 =================
  {
    id: "aging_health_other",
    category: "aging",
    trigger: "random",
    ratePerYear: 0.3,
    cooldownDays: 900,
    phases: ["remission", "surveillance", "pre"],
    verification: "narrative",
    condition: (s) => age(s) >= 70,
    title: "年相応の不調",
    text: (s) => `${["老眼鏡の度がまた進んだ", "膝が痛んで、正座ができなくなった", "耳が遠くなったと家族に言われる", "健康診断で血圧の薬を勧められた"][Math.floor(s.day / 37 % 4)]}。${diagnosed(s) ? "がんのことばかり気にしていたが、体は全体で年をとっていく。" : ""}`,
    onFire: (s) => adjust(s, { acceptance: 2 })
  },
  {
    id: "aging_driving",
    category: "aging",
    trigger: "random",
    ratePerYear: 0.4,
    once: true,
    phases: ["remission", "surveillance", "pre", "post"],
    verification: "narrative",
    condition: (s) => age(s) >= 75,
    title: "運転免許",
    text: (s) => {
      var _a;
      return `${((_a = kids(s)[0]) == null ? void 0 : _a.name) ?? "家族"}から「そろそろ免許を返納したら」と言われた。${valueKey(s) === "freedom" ? "自分の足で好きな場所に行けなくなるのが、何より怖い。" : "通院も買い物も、車がないと不便だ。"}`;
    },
    choices: (s) => [
      { id: "return", label: "返納する", apply: (st) => {
        adjust(st, { selfEfficacy: -5, acceptance: 4 });
        remember(st, "license", "運転免許を返納した");
        return "警察署で、免許証に穴を開けてもらった。帰りのバスで、50年分の運転を思い出した。";
      } },
      { id: "keep", label: byTrait(s, { stubborn: "「まだ大丈夫だ」と突っぱねる", default: "近所の運転に限って続ける" }), apply: (st) => {
        adjust(st, { anger: 3 });
        return "夜と雨の日は運転しない、と約束した。";
      } }
    ]
  }
];
const notTerminal = ["pre", "workup", "deciding", "treatment", "post", "surveillance", "remission", "progression"];
const NOTE = "※制度の条件と金額は、ゲーム用に簡略化した仮の設定です。実際には病院の相談窓口や市区町村で確認が必要です。";
function snapshot(s) {
  const e = s.economy;
  const m2 = monthlyEstimate(s);
  const parts = [`先月の収入 約${yenMan(m2.income)}／支出 約${yenMan(m2.expense)}`, `所持金 ${yenMan(e.savings)}`];
  if ((e.unpaid ?? 0) > 0) parts.push(`未払い ${yenMan(e.unpaid)}`);
  if ((e.loan ?? 0) > 0) parts.push(`借入残高 ${yenMan(e.loan)}`);
  return `［家計］${parts.join("／")}`;
}
function householdWord(s) {
  const parts = ["本人"];
  const w2 = s.family.find((f2) => f2.relation === "spouse" && f2.alive && f2.livesWith);
  if (w2) parts.push(w2.monthlyIncome > 0 || spousePensionStarted(s, w2, s.day) ? "配偶者の収入" : "配偶者");
  if (s.economy.familyAid) parts.push("子どもからの援助");
  return parts.join("・");
}
const stageIn = (s, ...st) => st.includes(s.economy.stage ?? "stable");
const offered = (s, key) => mswOf(s.economy).offered.includes(key);
const markOffered = (s, key) => {
  const m2 = mswOf(s.economy);
  if (!m2.offered.includes(key)) m2.offered.push(key);
};
function applyBudgetReview(st) {
  if (st.economy.livingFactor && st.economy.livingFactor < 1) return "";
  st.economy.livingFactor = P(st, "ECON_LIVING_REVIEW_FACTOR");
  return "スマホの契約を見直し、保険の重複をやめ、まとめ買いを覚えた。家計簿アプリを入れたのは、生まれて初めてだ。";
}
function mswReview(s, apply) {
  var _a;
  const e = s.economy;
  const msw = mswOf(e);
  const lines = [];
  lines.push(s.flags.kogakuInformed ? "・高額療養費制度：すでに使っています。ひと月の医療費の自己負担には上限があります。" : "・高額療養費制度：医療費が高くなった月は、自己負担に上限があります。限度額適用認定証（またはマイナ保険証）で窓口の支払いも上限までになります。");
  const left = sickPayMonthsLeft(s);
  if (left !== null && left > 0) lines.push(`・傷病手当金：受け取っています。支給はあと${left}か月ほどです（通算1年6か月まで）。`);
  else if (s.patient.employment === "employed" && (s.patient.workStatus === "working" || s.patient.workStatus === "shortHours")) lines.push("・傷病手当金：会社の健康保険に入っているので、体調で休職が必要になったときに対象になります。");
  else if (left === 0) lines.push("・傷病手当金：支給期間は終わっています。");
  else lines.push("・傷病手当金：会社の健康保険の制度なので、今の働き方では対象になりません。");
  const dc2 = disabilityCheck(s);
  if (dc2 === "eligible") {
    lines.push("・障害年金：条件がそろっている可能性があります。申請を手伝います。");
    if (apply && !offered(s, "disability")) s.queue.push("econ_disability_apply");
  } else if (dc2 === "wait" || dc2 === "condition") {
    lines.push(dc2 === "wait" ? "・障害年金：初診日から1年6か月たった時点で、生活にどのくらい制限があるかで判断されます。その時期になったら一緒に確認しましょう。" : "・障害年金：今の体の状態では対象にならない可能性が高いです。日常生活に制限が出てきたら、改めて確認しましょう。");
    if (apply) msw.disabilityWatch = true;
  } else if (dc2 === "already") lines.push(((_a = e.disabilityPension) == null ? void 0 : _a.decided) ? "・障害年金：受け取っています。" : "・障害年金：申請中です。結果を待ちましょう。");
  else if (dc2 === "denied") lines.push("・障害年金：前回は不支給でした。体の状態が大きく変わったら、改めて相談しましょう（ゲームでは再申請は未実装）。");
  else if (dc2 === "oldAge") lines.push("・障害年金：老齢年金を受け取っている場合は、どちらか一方を選ぶことになります（ゲームでは老齢年金を受け取り続ける扱い）。");
  else if (dc2 === "employeeOnly") lines.push("・障害年金：初診日が65歳以降でも、そのとき厚生年金に入って働いていたので、障害厚生年金の対象になる可能性があります。老齢年金との組み合わせが複雑なので、年金事務所で確認しましょう（ゲームでは金額を計算しません）。");
  else lines.push("・障害年金：初診日が65歳以降で、そのとき厚生年金に入っていなかったため、対象になりません。");
  const c = aidChild(s);
  if (e.familyAid) lines.push(`・家族からの援助：${e.familyAid.from}さんから受けています。`);
  else if (c && !offered(s, "family")) {
    lines.push(`・家族からの援助：${c.name}さんに、一度相談してみてもいいかもしれません。`);
    if (apply) s.queue.push("econ_family_ask");
  }
  if (!e.livingFactor && !offered(s, "budget")) {
    lines.push("・生活費：固定費（通信費・保険・車など）を一緒に見直してみましょう。");
    if (apply) s.queue.push("econ_budget_review");
  }
  if (e.welfare) lines.push("・生活保護：受けています。医療費は医療扶助で、自己負担はありません。");
  else if (welfareEligible(s) && !offered(s, "welfare")) {
    lines.push(`・生活保護：世帯の収入（${householdWord(s)}）が、世帯の最低生活費（約${yenMan(welfareNeed(s))}）に届いていません。申請を考えてよい状況です。年金や手当などを先に使い、足りない分を補う制度です。`);
    if (apply) s.queue.push("econ_welfare_apply");
  } else if (!e.welfare) lines.push("・生活保護：世帯の収入が最低生活費を上回っているか、まだ貯蓄があるため、今は対象になりません。");
  return lines.join("\n");
}
const ECONOMY_LIFE_EVENTS = [
  // ================= 経済状況の段階（悪化したとき1回だけ） =================
  {
    id: "econ_declining",
    category: "economy",
    trigger: "queue",
    once: true,
    title: "減っていく通帳",
    verification: "narrative",
    sources: ["ECON_LIVING_REVIEW_FACTOR"],
    text: (s) => `通帳を記帳すると、残高がまた少し減っていた。毎月、入ってくるお金より出ていくお金のほうが多い。まだ慌てるほどではないが、このままでいいのだろうか。
${snapshot(s)}`,
    choices: (s) => [
      { id: "hobby", label: "趣味や旅行を、しばらく控える", apply: (st) => {
        st.economy.hobbyMonthly = Math.round(st.economy.hobbyMonthly * 0.5);
        adjust(st, { wellbeing: -3, anxiety: -3 });
        return `${st.patient.hobby}の道具を眺めて、「また今度な」とつぶやいた。旅行のパンフレットは、引き出しにしまった。`;
      } },
      ...!s.economy.livingFactor ? [{ id: "budget", label: "生活費を見直す", apply: (st) => {
        adjust(st, { anxiety: -4, selfEfficacy: 3 });
        return applyBudgetReview(st);
      } }] : [],
      { id: "wait", label: "今はまだ様子を見る", apply: () => "「もう少し様子を見よう」。通帳を引き出しに戻した。" }
    ]
  },
  {
    id: "econ_hardship",
    category: "economy",
    trigger: "queue",
    once: true,
    title: "家計の不安",
    topics: ["msw", "kogaku"],
    verification: "narrative",
    text: (s) => `通帳の残高を見て、思わず手が止まった。このままだと、数か月で貯金が底をつく。${s.phase === "terminal" ? "" : "治療はまだ続く。"}
${snapshot(s)}`,
    choices: (s) => {
      const consulted = mswOf(s.economy).consulted;
      const c = aidChild(s);
      return [
        consulted ? { id: "msw", label: "医療ソーシャルワーカーに、もう一度相談する", apply: (st) => {
          st.flags.econMswReason = "hardship";
          st.queue.push("econ_msw_review");
          adjust(st, { anxiety: -5 });
          return "";
        } } : { id: "msw", label: "病院の医療ソーシャルワーカーに相談する", apply: (st) => {
          st.queue.push("econ_msw");
          adjust(st, { anxiety: -5 });
          return "病院の「患者サポートセンター」の窓口を、初めて訪ねた。";
        } },
        ...c && !s.economy.familyAid && !offered(s, "family") ? [{ id: "family", label: `${c.name}に相談する`, apply: (st) => {
          st.queue.push("econ_family_ask");
          return "";
        } }] : [],
        { id: "cut", label: "誰にも言わず、生活を切り詰める", apply: (st) => {
          st.economy.hobbyMonthly = 0;
          adjust(st, { loneliness: 8, wellbeing: -5 });
          return "外食をやめ、付き合いの集まりも断るようになった。誰にも言えないのが、いちばんつらい。";
        } }
      ];
    }
  },
  {
    id: "econ_shortage",
    category: "economy",
    trigger: "queue",
    once: true,
    title: "支払いが足りない",
    topics: ["msw", "kogaku"],
    verification: "narrative",
    sources: ["ECON_LOAN_AMOUNT", "ECON_LOAN_REPAY", "ECON_UNPAID_CAP_MONTHS"],
    text: (s) => `今月の支払いに、お金が足りなかった。貯金はもう残っていない。払えなかった分は、未払いとして残っている。
病院の会計で正直に話すと、「お金のことで治療をやめる必要はありません。支払いは分割にもできますし、相談できる窓口もあります」と言われた。
${snapshot(s)}`,
    choices: (s) => {
      const c = aidChild(s);
      const noLoan = !(s.economy.loan && s.economy.loan > 0) && !s.economy.welfare;
      return [
        ...!mswOf(s.economy).consulted ? [{ id: "msw", label: "医療ソーシャルワーカーに相談する", apply: (st) => {
          st.queue.push("econ_msw");
          return "";
        } }] : [],
        ...welfareEligible(s) && !offered(s, "welfare") ? [{ id: "welfare", label: "生活保護の相談に行く", apply: (st) => {
          st.queue.push("econ_welfare_apply");
          return "市役所の福祉の窓口に電話をかけ、相談の予約をとった。";
        } }] : [],
        ...noLoan ? [{ id: "shakyo", label: "社会福祉協議会の貸付を相談する", detail: `返済が必要な借入です（ゲーム内では${yenMan(P(s, "ECON_LOAN_AMOUNT"))}を借り、毎月${yenMan(P(s, "ECON_LOAN_REPAY"))}ずつ返す仮の設定）`, apply: (st) => takeLoan(st, "社会福祉協議会の貸付", "社会福祉協議会の窓口で事情を話し、貸付を受けることになった。「返済は無理のない形で」と言われ、少し肩の力が抜けた。") }] : [],
        ...noLoan && c ? [{ id: "kid_loan", label: `${c.name}にお金を借りる`, detail: "返済が必要な借入です", apply: (st) => {
          c.closeness = Math.max(0, c.closeness - 2);
          adjust(st, { guilt: 6 });
          return takeLoan(st, `${c.name}からの借入`, `${c.name}に頭を下げた。「返さなくていいよ」と言われたが、「必ず返す」と言い張った。`);
        } }] : [],
        { id: "split", label: "支払いを分割にしてもらい、様子を見る", apply: (st) => {
          adjust(st, { anxiety: 3 });
          return "病院の支払いは分割にしてもらった。治療の予定は、何も変わらない。";
        } }
      ];
    }
  },
  {
    id: "econ_rebuild",
    category: "economy",
    trigger: "queue",
    once: true,
    title: "暮らしを立て直す",
    verification: "narrative",
    text: (s) => {
      const e = s.economy;
      const what = e.welfare ? "生活保護を受けることになり、毎月の暮らしの見通しが立った。医療費の心配もなくなった。" : e.disabilityPension ? "障害年金の振込が始まり、毎月の収入が少し戻った。" : e.familyAid ? `${e.familyAid.from}からの援助と、切り詰めた生活で、なんとか毎月をやりくりできるようになった。` : "収入と支出の釣り合いが、ようやく取れるようになってきた。";
      return `${what}
以前と同じ暮らしではない。それでも、${s.phase === "terminal" ? "家で過ごす時間" : "治療を続けながら暮らしていく形"}が、少しずつ見えてきた。
${snapshot(s)}`;
    },
    onFire: (s) => adjust(s, { anxiety: -8, selfEfficacy: 5, hope: 4 })
  },
  // ================= 医療ソーシャルワーカー =================
  {
    id: "econ_msw",
    category: "economy",
    trigger: "queue",
    once: true,
    title: "医療ソーシャルワーカーとの相談",
    topics: ["msw", "kogaku"],
    verification: "narrative",
    condition: (s) => !mswOf(s.economy).consulted,
    text: (s) => `病院の相談室で、医療ソーシャルワーカーが話を聞いてくれた。収入と支出、家族のこと、仕事のこと。ひとつずつ紙に書き出していく。
「お金のことで治療をあきらめる必要はありません。使える制度を一緒に確認しましょう」
${snapshot(s)}
${mswReview(s, false)}
${NOTE}`,
    ack: "相談を終える",
    onFire: (s) => {
      const m2 = mswOf(s.economy);
      m2.consulted = true;
      m2.day = s.day;
      s.flags.mswConsult = true;
      mswReview(s, true);
      adjust(s, { anxiety: -10, trustInDoctors: 3 });
    }
  },
  {
    id: "econ_msw_review",
    category: "economy",
    trigger: "queue",
    cooldownDays: 180,
    title: "医療ソーシャルワーカーと再び相談",
    topics: ["msw"],
    verification: "narrative",
    condition: (s) => {
      const m2 = mswOf(s.economy);
      const reason = String(s.flags.econMswReason ?? "");
      return m2.consulted && !!reason && !m2.reviews.includes(reason) && m2.reviews.length < 5;
    },
    text: (s) => {
      const r2 = String(s.flags.econMswReason ?? "");
      const why = r2 === "prolonged" ? "切り詰めた暮らしが何か月も続いている" : r2 === "sickpay" ? "傷病手当金が終わった" : r2 === "welfare_end" ? "生活保護が終わり、また自分の収入で暮らすことになった" : r2 === "unpaid" ? "未払いがふくらんできた" : r2 === "hardship" ? "貯金が底をつきそうになった" : "収入が大きく減った";
      return `${why}ことを伝えに、もう一度相談室を訪ねた。「状況が変わったら、いつでも来てください」と言われていた。
${snapshot(s)}
${mswReview(s, false)}
${NOTE}`;
    },
    ack: "相談を終える",
    onFire: (s) => {
      const m2 = mswOf(s.economy);
      m2.reviews.push(String(s.flags.econMswReason ?? ""));
      delete s.flags.econMswReason;
      mswReview(s, true);
      adjust(s, { anxiety: -5 });
    }
  },
  {
    id: "econ_disability_apply",
    category: "economy",
    trigger: "queue",
    once: true,
    title: "障害年金の申請",
    verification: "placeholder",
    sources: ["ECON_DISABILITY_BASIC_2", "ECON_DISABILITY_WAIT_MONTHS"],
    condition: (s) => disabilityCheck(s) === "eligible" && !offered(s, "disability"),
    text: () => `医療ソーシャルワーカーから、障害年金の申請を勧められた。がんでも、日常生活や仕事に制限があれば対象になることがあるという。医師の診断書と、これまでの経過を書いた書類が必要で、認められるかどうかは審査で決まる。
${NOTE}`,
    choices: () => [
      { id: "apply", label: "申請する", apply: (st) => {
        markOffered(st, "disability");
        st.economy.disabilityPension = { monthly: 0, startMonth: monthIndex(st.day) + P(st, "ECON_DISABILITY_WAIT_MONTHS"), decided: false };
        return "書類を何度も書き直して、年金事務所に提出した。結果が出るまで、数か月かかるらしい。";
      } },
      { id: "later", label: "今は申請しない", apply: (st) => {
        markOffered(st, "disability");
        return "「障害」という言葉に、まだ向き合えなかった。書類は引き出しにしまった。";
      } }
    ]
  },
  {
    id: "econ_family_ask",
    category: "economy",
    trigger: "queue",
    once: true,
    title: "子どもに相談する",
    verification: "placeholder",
    sources: ["ECON_FAMILY_AID_MONTHLY"],
    condition: (s) => !!aidChild(s) && !s.economy.familyAid,
    text: (s) => `${aidChild(s).name}に、家計のことを話すかどうか迷った。${aidChild(s).name}にも${aidChild(s).married ? "家族" : "自分の生活"}がある。`,
    choices: (s) => {
      const c = aidChild(s);
      return [
        { id: "ask", label: "正直に話して、援助を頼む", apply: (st) => {
          markOffered(st, "family");
          st.economy.familyAid = { from: c.name, monthly: P(st, "ECON_FAMILY_AID_MONTHLY") };
          c.closeness = Math.min(100, c.closeness + 3);
          adjust(st, { guilt: 5, loneliness: -5 });
          return `${c.name}は黙って聞いたあと、「毎月、少しだけど送るよ」と言った。電話を切ったあと、しばらく動けなかった。（毎月${yenMan(P(st, "ECON_FAMILY_AID_MONTHLY"))}・ゲーム内の仮の金額）`;
        } },
        { id: "no", label: "やはり頼めない", apply: (st) => {
          markOffered(st, "family");
          adjust(st, { loneliness: 4 });
          return "「元気でやってるか」とだけ話して、電話を切った。";
        } }
      ];
    }
  },
  {
    id: "econ_budget_review",
    category: "economy",
    trigger: "queue",
    once: true,
    title: "生活費を見直す",
    verification: "placeholder",
    sources: ["ECON_LIVING_REVIEW_FACTOR"],
    condition: (s) => !s.economy.livingFactor,
    text: () => "相談室でもらった家計表に、毎月の支出を書き出してみた。思っていたより、固定費が多い。",
    choices: () => [
      { id: "review", label: "固定費を一つずつ見直す", apply: (st) => {
        markOffered(st, "budget");
        adjust(st, { selfEfficacy: 4, anxiety: -3 });
        return applyBudgetReview(st);
      } },
      { id: "no", label: "これ以上は削れない", apply: (st) => {
        markOffered(st, "budget");
        return "何を削っても、暮らしの楽しみが消えていく気がした。";
      } }
    ]
  },
  {
    id: "econ_welfare_apply",
    category: "economy",
    trigger: "queue",
    title: "生活保護の相談",
    verification: "narrative",
    condition: (s) => welfareEligible(s) && !offered(s, "welfare"),
    text: (s) => `市役所の福祉の窓口で、生活保護について説明を受けた。生活保護は世帯ごとに考える制度で、${householdWord(s)}の収入や援助、預貯金をまず使い、それでも世帯の最低生活費（ゲーム内の目安で約${yenMan(welfareNeed(s))}）に足りない分を補うという。医療費は医療扶助でまかなわれ、治療はこれまでどおり続けられる。
${NOTE}（持ち家・車などの資産の扱い、親族への扶養の確認、地域ごとの基準は未実装）`,
    choices: () => [
      { id: "apply", label: "申請する", apply: (st) => {
        markOffered(st, "welfare");
        st.economy.welfare = { sinceDay: st.day, zeroMonths: 0 };
        adjust(st, { anxiety: -10, guilt: 4 });
        return "申請書に名前を書く手が、少し震えた。「長いあいだ働いてきたんですから、使っていい制度です」と、ケースワーカーが言った。";
      } },
      { id: "later", label: "もう少し自分でがんばる", apply: (st) => {
        markOffered(st, "welfare");
        adjust(st, { anxiety: 4 });
        return "「まだ大丈夫です」と言って、窓口をあとにした。";
      } }
    ]
  },
  {
    id: "econ_sickpay_end",
    category: "economy",
    trigger: "queue",
    once: true,
    title: "傷病手当金の終わり",
    verification: "narrative",
    sources: ["SS_SICKPAY_MAX_MONTHS"],
    condition: (s) => s.patient.workStatus === "sickLeave",
    text: () => "会社の健康保険から、傷病手当金の支給が終わったという通知が届いた。来月からは、休職中の収入がなくなる。",
    choices: (s) => [
      ...s.patient.ecog <= 1 && s.phase !== "terminal" ? [{ id: "short", label: "会社と相談して、時短勤務で戻る", apply: (st) => {
        st.patient.workStatus = "shortHours";
        st.economy.sickLeaveStartDay = null;
        adjust(st, { selfEfficacy: 6 });
        afterBigChange(st, "sickpay");
        return "久しぶりの職場は、少しだけ机の配置が変わっていた。";
      } }] : [],
      { id: "retire", label: "退職する", apply: (st) => {
        retire(st, "退職", "休職のまま、退職の手続きをした。送別会は断った。");
        afterBigChange(st, "sickpay");
        return "";
      } },
      { id: "stay", label: "休職を続ける（収入はなくなる）", apply: (st) => {
        afterBigChange(st, "sickpay");
        return "「戻れる日まで」と、籍だけは残してもらった。";
      } }
    ]
  },
  // ================= 困窮の中の人生イベント（少数）=================
  // 乱数を使わず、生活が苦しくなってから少しずつ予約して起こす（economy.ts）。
  // 家計の違いで人生イベントの乱数がずれ、医学的経過が変わることを防ぐため。
  {
    id: "econ_cutback",
    category: "economy",
    trigger: "queue",
    once: true,
    title: "切り詰めた暮らし",
    verification: "narrative",
    sources: ["ECON_MIN_LIVING_SINGLE", "ECON_MIN_LIVING_ADD"],
    text: (s) => `${wife(s) ? `${wife(s).name}と相談して、` : ""}食費も光熱費も、これ以上は削れないところまで削った。スーパーでは値引きのシールを探し、冬でも暖房は夜だけにした。${s.patient.hobby}の集まりにも、しばらく顔を出していない。
${snapshot(s)}`,
    onFire: (s) => adjust(s, { wellbeing: -6, loneliness: 5, anxiety: 4 })
  },
  {
    id: "econ_crisis",
    category: "economy",
    trigger: "queue",
    cooldownDays: 120,
    title: "暮らしが立ち行かない",
    topics: ["msw"],
    verification: "narrative",
    important: true,
    sources: ["ECON_ARREARS_CRISIS_MONTHS"],
    condition: (s) => !s.economy.welfare && (s.economy.unpaid ?? 0) > 0,
    text: (s) => `家賃や公共料金の督促状が、引き出しからあふれそうになっている。食費も、これ以上は削れない。病院の相談室から連絡を受けた市役所の職員が、家を訪ねてきた。「一人で抱え込まなくていいんです。一緒に方法を考えましょう」
${snapshot(s)}
${NOTE}`,
    choices: (s) => {
      const c = aidChild(s);
      const welfareOk = welfareEligible(s, true);
      const debtOk = !s.flags.econDebtSettled || !welfareOk && !(c && !s.flags.econCrisisChild);
      return [
        ...welfareOk ? [{ id: "welfare", label: "生活保護を申請する", apply: (st) => {
          markOffered(st, "welfare");
          st.economy.welfare = { sinceDay: st.day, zeroMonths: 0 };
          adjust(st, { anxiety: -10, guilt: 4 });
          return "職員と一緒に申請書を書いた。たまった支払いのことも、ケースワーカーと一つずつ整理していくことになった。";
        } }] : [],
        ...c && !s.flags.econCrisisChild ? [{ id: "child", label: `${c.name}に、すべて打ち明ける`, apply: (st) => {
          st.flags.econCrisisChild = true;
          const k2 = aidChild(st);
          if (!st.economy.familyAid) st.economy.familyAid = { from: k2.name, monthly: P(st, "ECON_FAMILY_AID_MONTHLY") };
          bookOneOff(st, -Math.min(st.economy.unpaid ?? 0, P(st, "ECON_LOAN_AMOUNT")), `${k2.name}が立て替えてくれた支払い`, false);
          k2.closeness = Math.min(100, k2.closeness + 4);
          adjust(st, { guilt: 8, loneliness: -6 });
          return `${k2.name}は、黙って督促状の束を受け取った。「もっと早く言ってくれればよかったのに」`;
        } }] : [],
        ...debtOk ? [{ id: "debt", label: "法テラスで、たまった支払いの整理を相談する", detail: "債務整理（自己破産を含む）。ゲームでは未払い金がなくなる簡略化", apply: (st) => {
          st.economy.unpaid = 0;
          st.flags.econDebtSettled = true;
          adjust(st, { anxiety: -6, guilt: 6, selfEfficacy: -3 });
          return "法テラスの無料相談で弁護士に事情を話し、手続きを進めた。数か月後、たまっていた支払いは法的に整理された。肩の荷が下りたのと同時に、言いようのない悔しさも残った。";
        } }] : []
      ];
    }
  },
  {
    id: "econ_car",
    category: "economy",
    trigger: "queue",
    once: true,
    phases: notTerminal,
    title: "車を手放す",
    verification: "placeholder",
    sources: ["ECON_CAR_MONTHLY"],
    condition: (s) => stageIn(s, "hardship", "shortage") && !s.economy.carSold && ageAt(s.patient.birthDay, s.day) < 85,
    text: (s) => `駐車場の車を眺めた。${wife(s) ? "妻と" : ""}あちこち出かけた車だ。保険に税金、ガソリン代。毎月の維持費が重い。`,
    choices: () => [
      { id: "sell", label: "車を手放す", apply: (st) => {
        st.economy.carSold = true;
        adjust(st, { wellbeing: -4, selfEfficacy: 2 });
        return "引き取りに来たトラックを、見えなくなるまで見送った。病院へはバスで通うことにした。";
      } },
      { id: "keep", label: "通院にも使うので、残す", apply: () => "やはり、通院のことを考えると手放せなかった。" }
    ]
  },
  {
    id: "econ_spouse_work",
    category: "family",
    trigger: "queue",
    once: true,
    phases: notTerminal,
    title: "妻が働き始める",
    verification: "placeholder",
    sources: ["ECON_SPOUSE_PARTTIME"],
    condition: (s) => {
      const w2 = wife(s);
      return !!w2 && w2.alive && w2.livesWith && w2.monthlyIncome === 0 && ageAt(w2.birthDay, s.day) < 65 && stageIn(s, "hardship", "shortage");
    },
    text: (s) => `${wife(s).name}が、近所のスーパーの求人のチラシを持ってきた。「私も少し働こうと思うの」`,
    choices: (s) => [
      { id: "yes", label: "「ありがとう。頼む」", apply: (st) => {
        const w2 = wife(st);
        w2.monthlyIncome = P(st, "ECON_SPOUSE_PARTTIME");
        w2.job = "パート";
        adjust(st, { guilt: 4, loneliness: -2 });
        return `${w2.name}は週に4日、パートに出るようになった。夕飯の支度は、自分の担当になった。`;
      } },
      { id: "no", label: `「そばにいてほしい」と伝える`, apply: (st) => {
        adjust(st, { loneliness: -4 });
        return `${wife(s).name}は少し考えて、チラシを畳んだ。`;
      } }
    ]
  },
  {
    id: "econ_move",
    category: "economy",
    trigger: "queue",
    once: true,
    phases: notTerminal,
    title: "住まいを変える",
    verification: "placeholder",
    sources: ["ECON_MOVE_RENT_FACTOR"],
    condition: (s) => s.economy.housing === "rent" && stageIn(s, "hardship", "shortage"),
    text: () => "更新の書類が届いた。家賃が、毎月の家計を圧迫している。病院に通いやすく、もう少し家賃の安い部屋を探してみようか。",
    choices: () => [
      { id: "move", label: "家賃の安い部屋に引っ越す", apply: (st) => {
        st.economy.housingMonthly = Math.round(st.economy.housingMonthly * P(st, "ECON_MOVE_RENT_FACTOR"));
        adjust(st, { wellbeing: -3 });
        return "荷物を半分に減らして、小さな部屋に移った。窓から見える景色は変わったが、病院へのバスは一本で行ける。";
      } },
      { id: "stay", label: "住み慣れた部屋に残る", apply: () => "近所の顔なじみと離れるのは、やはり寂しかった。" }
    ]
  }
];
function takeLoan(st, from, text) {
  const amt = P(st, "ECON_LOAN_AMOUNT");
  st.economy.loan = amt;
  st.economy.loanMonthly = P(st, "ECON_LOAN_REPAY");
  st.economy.loanFrom = from;
  bookOneOff(st, -amt, from, false);
  adjust(st, { anxiety: -4 });
  return text;
}
function afterBigChange(st, reason) {
  if (mswOf(st.economy).consulted) {
    st.flags.econMswReason = reason;
    st.queue.push("econ_msw_review");
  } else st.queue.push("econ_msw");
}
function record(s, chosen) {
  (s.decisionRecords ?? (s.decisionRecords = [])).push({ day: s.day, context: "治療を続けるかの相談（本人の希望から）", chosen, offered: [], excluded: [] });
}
const DISCONTINUE_EVENTS = [
  {
    id: "tx_talk",
    category: "treatmentChoice",
    trigger: "queue",
    title: "治療をどうするか、主治医と話す",
    topics: ["discontinue", "palliative"],
    verification: "narrative",
    cooldownDays: 60,
    condition: (s) => !!s.treatment.current,
    talk: (s) => continueTalk(s),
    text: (s) => {
      const o = discontinueOptions(s);
      const ways = [o.reduce && "量を減らす", o.hold && "しばらく休む", o.change && "別の治療に変える", o.stop && "がんを抑える治療をやめる"].filter(Boolean).join("、");
      return `「つらいと言ってくださって、ありがとうございます」。主治医は${s.treatment.current.name}の目的と、今の体の状態をもう一度整理してくれた。
「選べる道はいくつかあります。${ways || "副作用を和らげる工夫をしながら続ける"}。どれを選んでも、痛みやつらさを和らげる治療と生活の支えは続けます。治療をやめることも、きちんとした選択の一つです」`;
    },
    choices: (s) => {
      const o = discontinueOptions(s);
      const out = [
        { id: "continue", label: "副作用の対策を強めて、今の治療を続ける", apply: (st) => {
          record(st, "今の治療を続ける");
          adjust(st, { trustInDoctors: 5, anxiety: -4 });
          return "吐き気止めや生活の工夫を見直し、もう少し続けてみることにした。";
        } }
      ];
      if (o.reduce) out.push({ id: "reduce", label: "量を減らして続ける", detail: "副作用を抑えることを目指す", apply: (st) => {
        record(st, "減量");
        adjust(st, { anxiety: -3 });
        return applyReduce(st);
      } });
      if (o.hold) out.push({ id: "hold", label: "しばらく休薬する", detail: "数週間休んで、体を回復させてから再開を相談", apply: (st) => {
        record(st, "休薬");
        adjust(st, { wellbeing: 4 });
        return applyHold(st);
      } });
      if (o.change) out.push({ id: "change", label: "別の治療に変えることを相談する", detail: "今の治療を終え、次の選択肢の説明を受ける", apply: (st, r2) => {
        record(st, "治療変更");
        return applyChange(st, r2);
      } });
      if (o.stop) out.push({
        id: "stop",
        label: o.stop === "bsc" ? "がんを抑える治療はやめ、緩和ケアに専念する" : o.stop === "adtShorten" ? "ホルモン療法を予定より早く終える" : o.stop === "arpiOffNmcrpc" ? "追加の飲み薬はやめる（注射は続ける）" : "ホルモン療法をやめ、PSAを見ながら経過観察する",
        detail: o.stop === "bsc" ? "痛みやつらさを和らげる治療・生活の支えは続く。気持ちが変われば、また相談できる" : "必要になれば再開を相談できる",
        apply: (st, r2) => {
          record(st, "治療中止（本人の希望）");
          adjust(st, { acceptance: 8, anxiety: -6, trustInDoctors: 5 });
          const txt = applyStop(st, r2);
          return `${txt}
帰り道、${closeOne(st) !== "誰か" ? `${closeOne(st)}が「決めてくれてよかった」と言った。` : "肩の荷が少し下りた気がした。"}`;
        }
      });
      return out;
    }
  },
  {
    id: "supportive_after_stop",
    category: "supportive",
    trigger: "queue",
    title: "治療をやめてからの医療",
    topics: ["palliative"],
    once: true,
    verification: "narrative",
    text: (s) => `がんを抑える治療をやめても、病院との縁が切れるわけではなかった。痛み止めの調整、${s.flags.bma ? "骨を守る注射、" : ""}食事や睡眠の相談、必要なら痛む骨への照射。訪問診療の医師と看護師が、家での暮らしを支えてくれることになった。
「やめたことを、後ろめたく思う必要はありません」と看護師は言った。`,
    onFire: (s) => {
      s.flags.palliativeConsult = true;
      s.flags.palliativeCare = true;
      adjust(s, { guilt: -8, loneliness: -5, acceptance: 6 });
    }
  }
];
const EVENT_LIBRARY = [...LIFE_EVENTS, ...SIDE_EFFECT_LIFE_EVENTS, ...FAMILY_STORY_EVENTS, ...LIFE_STORY_EVENTS, ...HOBBY_LIFE_EVENTS, ...ECONOMY_LIFE_EVENTS, ...MEDICAL_EVENTS, ...PROGRESSION_EVENTS, ...DISCONTINUE_EVENTS, ...INFO_EVENTS];
const byId = /* @__PURE__ */ new Map();
function lib() {
  if (byId.size === 0) for (const e of EVENT_LIBRARY) byId.set(e.id, e);
  return byId;
}
function getEvent(id2) {
  return lib().get(id2);
}
function eligible(s, e) {
  if (e.once && s.fired[e.id]) return false;
  if (e.cooldownDays && s.lastFired[e.id] !== void 0 && s.day - s.lastFired[e.id] < e.cooldownDays) return false;
  if (e.phases && !e.phases.includes(s.phase)) return false;
  if (e.condition && !e.condition(s)) return false;
  return true;
}
function title(s, e) {
  return typeof e.title === "function" ? e.title(s) : e.title;
}
function fireEvent(s, e, r2) {
  var _a, _b, _c;
  s.fired[e.id] = (s.fired[e.id] ?? 0) + 1;
  s.lastFired[e.id] = s.day;
  for (const id2 of e.sources ?? []) if (!s.usedDataIds.includes(id2)) s.usedDataIds.push(id2);
  const text = e.text(s);
  const choices = ((_a = e.choices) == null ? void 0 : _a.call(e, s)) ?? [];
  const topics = typeof e.topics === "function" ? e.topics(s) : e.topics;
  const talk = buildTalk(s, e);
  if (choices.length === 0 && e.ack) {
    s.pending = {
      pendingId: ++s.pendingCounter,
      eventId: e.id,
      title: title(s, e),
      text,
      category: e.category,
      choices: [{ id: ACK_ID, label: typeof e.ack === "function" ? e.ack(s) : e.ack }],
      day: s.day,
      topics,
      ...talk ? { talk } : {}
    };
    (_b = e.onFire) == null ? void 0 : _b.call(e, s, r2);
    return;
  }
  if (choices.length > 0) {
    s.pending = {
      pendingId: ++s.pendingCounter,
      eventId: e.id,
      title: title(s, e),
      text,
      category: e.category,
      choices: choices.map((c) => ({ id: c.id, label: c.label, detail: c.detail, group: c.group, topic: c.topic, ...c.card ? { card: c.card } : {} })),
      day: s.day,
      topics,
      ...talk ? { talk } : {}
    };
    return;
  }
  if (text) addLog(s, e.category, title(s, e), text, { important: e.important, memory: e.memory, topics });
  (_c = e.onFire) == null ? void 0 : _c.call(e, s, r2);
}
const ACK_ID = "ack";
function buildTalk(s, e) {
  if (!e.talk) return void 0;
  const t2 = e.talk(s);
  const sections = t2.sections.filter((x2) => x2.body).map((x2) => {
    const flag = `talk_${x2.key}`;
    const seen = !!s.flags[flag];
    s.flags[flag] = true;
    return seen && x2.brief !== void 0 ? { heading: x2.heading, body: x2.brief, repeat: true } : { heading: x2.heading, body: x2.body };
  }).filter((x2) => x2.body);
  if (!sections.length && !t2.questions.length) return void 0;
  return { sections, questions: t2.questions.map((q2) => ({ id: q2.id, label: q2.label, answer: q2.answer })), asked: [] };
}
function askQuestion(s, pendingId, questionId) {
  var _a;
  const t2 = (_a = s.pending) == null ? void 0 : _a.talk;
  if (!t2 || s.pending.pendingId !== pendingId) return false;
  if (!t2.questions.some((q2) => q2.id === questionId) || t2.asked.includes(questionId)) return false;
  t2.asked.push(questionId);
  return true;
}
function talkLog(pend) {
  const t2 = pend.talk;
  if (!t2 || !t2.asked.length) return "";
  const qa2 = t2.asked.map((id2) => t2.questions.find((q2) => q2.id === id2)).filter(Boolean).map((q2) => `「${q2.label}」
→ ${q2.answer}`);
  return `
［医師への質問］
${qa2.join("\n")}`;
}
function processQueue(s, r2) {
  let guard = 0;
  while (!s.pending && !s.death && s.queue.length > 0 && guard++ < 50) {
    const id2 = s.queue.shift();
    const e = getEvent(id2);
    if (!e) continue;
    if (!eligible(s, e)) continue;
    fireEvent(s, e, r2);
  }
}
function processRandom(s, r2, stepDays) {
  if (s.pending || s.death) return;
  const candidates = [...lib().values()].filter((e) => e.trigger === "random" && eligible(s, e)).sort((a, b) => (b.priority ?? 0) - (a.priority ?? 0));
  let fired = 0;
  for (const e of candidates) {
    const p2 = 1 - Math.exp(-((e.ratePerYear ?? 0) * stepDays) / 365.25);
    if (r2.life.next() < p2) {
      fireEvent(s, e, r2);
      fired++;
      if (s.pending || fired >= 2) break;
    }
  }
}
function applyChoice(s, pendingId, choiceId) {
  var _a;
  const pend = s.pending;
  if (!pend || pend.pendingId !== pendingId) return false;
  const e = getEvent(pend.eventId);
  if (!e) return false;
  const ackChoice = e.ack && choiceId === ACK_ID && pend.choices.some((c) => c.id === ACK_ID) ? { id: ACK_ID, label: pend.choices[0].label, apply: () => "" } : void 0;
  const choice = ackChoice ?? ((_a = e.choices) == null ? void 0 : _a.call(e, s).find((c) => c.id === choiceId));
  if (!choice) return false;
  s.pending = null;
  const baseText = `${pend.text}${talkLog(pend)}`;
  withRngs(s, (r2) => {
    const entry = addLog(s, e.category, pend.title, baseText, {
      important: e.important ?? true,
      memory: e.memory,
      decision: ackChoice ? void 0 : choice.label,
      topics: [...pend.topics ?? [], ...choice.topic ? [choice.topic] : []]
    });
    const result = choice.apply(s, r2);
    if (result) entry.text = `${baseText}
${result}`;
    s.choices.push({ pendingId, eventId: e.id, choiceId, label: choice.label, title: pend.title, day: s.day });
    processQueue(s, r2);
  });
  return true;
}
const PHASE_STEP = {
  pre: 14,
  workup: 7,
  deciding: 7,
  treatment: 7,
  post: 30,
  surveillance: 45,
  remission: 120,
  progression: 21,
  terminal: 4,
  dead: 0
};
function createGame(opts) {
  const pr = new Rng(opts.patientSeed);
  const base2 = defaultStartYearDay(pr);
  const lead = opts.mode === "postDiagnosis" ? 0 : pr.int(180, 720);
  const startDay = base2;
  const dxDay2 = base2 + lead;
  const s = {
    gameVersion: GAME_VERSION,
    dataVersion: MEDICAL_DATA_VERSION,
    mode: opts.mode,
    seeds: { patient: opts.patientSeed, event: opts.eventSeed },
    rng: { med: opts.eventSeed ^ 2654435769 | 0, life: opts.eventSeed ^ 2246822507 | 0 },
    day: startDay,
    startDay,
    phase: "pre",
    usedDataIds: [],
    hiddenTimeline: [],
    log: [],
    logCounter: 0,
    pending: null,
    pendingCounter: 0,
    queue: [],
    fired: {},
    lastFired: {},
    flags: {},
    choices: [],
    death: null,
    symptoms: [],
    pastSymptoms: [],
    nextVisit: null,
    oneOffCosts: [],
    treatment: { current: null, history: [], adtActive: false, adtStartDay: null },
    psych: initialPsych(),
    settings: { gentleTerminal: opts.gentleTerminal ?? false },
    tickCount: 0
  };
  const setup = opts.setup ?? {};
  const { patient, family, economy } = generatePatient(s, pr, dxDay2, setup);
  s.patient = patient;
  s.family = family;
  s.economy = economy;
  s.disease = { moduleId: "prostate", hidden: generateHidden(s, pr, dxDay2, startDay, setup), known: emptyKnown() };
  withRngs(s, (r2) => {
    const ageDx = ageAt(patient.birthDay, dxDay2);
    s.otherCauseDeathDay = Math.max(dxDay2 + 30, sampleOtherCauseDeath(s, r2.med, dxDay2, ageDx, patient.comorbidities.length));
    s.otherCauseLabel = r2.med.pick(OTHER_CAUSES);
  });
  addHidden(s, `他病死（競合リスク）の内部予定：${Math.round((s.otherCauseDeathDay - dxDay2) / DAYS_PER_YEAR * 10) / 10}年後（${s.otherCauseLabel}）`, startDay);
  if (opts.mode === "postDiagnosis") {
    s.disease.known.route = "preset";
    if (setup.stageGroup || setup.gg || setup.risk || setup.psa) s.flags.presetExact = true;
    const v2 = Math.round(psaAt(s.disease.hidden, s.day) * 100) / 100;
    s.disease.known.psaHistory.push({ day: s.day, value: v2 });
    addLog(s, "exam", "精密検査を終えて", `PSA ${formatPsa(v2)} ng/mL をきっかけに、MRI、生検、CT・骨シンチグラフィを受けた。今日は結果の説明の日だ。`);
    s.queue.push("pre_intro");
    withRngs(s, (r2) => finalizeDiagnosis(s, r2.med));
    s.queue = ["pre_intro", ...s.queue.filter((q2) => q2 !== "pre_intro")];
  } else {
    s.queue.push("pre_intro");
  }
  s.phase = computePhase(s);
  withRngs(s, (r2) => processQueue(s, r2));
  return s;
}
function computePhase(s) {
  if (s.death) return "dead";
  const k2 = s.disease.known;
  const h = s.disease.hidden;
  if (!k2.diagnosed) return k2.workup ? "workup" : "pre";
  if (h.cancerDeathDay !== null && s.day >= h.cancerDeathDay - P(null, "PROS_TERMINAL_WINDOW_DAYS")) return "terminal";
  if (k2.awaitingDecision) return "deciding";
  const cur = s.treatment.current;
  if (cur && !cur.continuous || typeof s.flags.chemoUntil === "number") return "treatment";
  if (["mhspc", "nmcrpc", "mcrpc", "bsc"].includes(k2.status)) return "progression";
  if (["surveillance", "watchful", "untreated", "bcr", "bcrAdt", "m0Adt"].includes(k2.status)) return "surveillance";
  if (k2.status === "postCurative") {
    const end = s.flags.curativeEndDay;
    return end !== void 0 && s.day - end >= 365 ? "remission" : "post";
  }
  return "post";
}
function nextScheduledDay(s) {
  const days = [...scheduledDays(s), s.otherCauseDeathDay];
  for (const f2 of s.family) if (f2.alive && f2.deathDay !== null) days.push(f2.deathDay);
  for (const x2 of s.symptoms) {
    days.push(x2.startDay);
    if (x2.endDay !== null) days.push(x2.endDay);
  }
  const future = days.filter((d) => d > s.day);
  return future.length ? Math.min(...future) : null;
}
function tickSymptoms(s, prevDay, rng) {
  var _a;
  const keep = [];
  for (const x2 of s.symptoms) {
    if (x2.startDay > prevDay && x2.startDay <= s.day) {
      addLog(s, "adverse", x2.name, x2.lifeText, { day: x2.startDay });
      const ev = (_a = AE$1[x2.id]) == null ? void 0 : _a.eventId;
      if (ev) s.queue.push(ev);
      maybeQueueDoseMod(s, x2, rng);
    }
    if (x2.endDay !== null && x2.endDay <= s.day) {
      if (x2.startDay <= s.day) addLog(s, "adverse", `${x2.name}が和らいだ`, `${x2.name}が落ち着いてきた。`);
      s.pastSymptoms.push(x2);
    } else keep.push(x2);
  }
  s.symptoms = keep;
}
function die(s, cause) {
  const ageNow = ageAt(s.patient.birthDay, s.day);
  const detail = cause === "cancer" ? "前立腺がん" : s.otherCauseLabel;
  s.death = { day: s.day, cause, detail };
  s.phase = "dead";
  s.pending = null;
  s.queue = [];
  endCurrentTreatment(s, "死亡");
  s.nextVisit = null;
  const place = s.flags.terminalPlace ?? (cause === "cancer" ? "病院" : "病院");
  const near = s.family.filter((f2) => f2.alive && f2.relation !== "friend").length ? "家族に見守られて" : "";
  const text = cause === "cancer" ? `${s.patient.familyName}${s.patient.givenName}さんは、${place}で${near}息を引き取った。享年${ageNow}。` : `${s.patient.familyName}${s.patient.givenName}さんは、${detail}のため亡くなった。享年${ageNow}。${s.disease.known.diagnosed ? "前立腺がんとは別の病気だった。" : ""}`;
  addLog(s, "death", "人生の終わり", text, { important: true });
}
function advance(s) {
  if (s.death || s.pending) return;
  s.phase = computePhase(s);
  const step = PHASE_STEP[s.phase] || 7;
  let target = s.day + step;
  const next = nextScheduledDay(s);
  if (next !== null && next < target) target = next;
  processEconomy(s, target);
  const prev = s.day;
  s.day = target;
  s.tickCount += 1;
  withRngs(s, (r2) => {
    tickFamily(s);
    tickLife(s, prev);
    tickSymptoms(s, prev, r2.med);
    tickStory(s);
    tickProstate(s, r2, prev);
    const h = s.disease.hidden;
    const cancerDay = h.cancerDeathDay ?? Number.MAX_SAFE_INTEGER;
    if (s.day >= Math.min(cancerDay, s.otherCauseDeathDay)) {
      die(s, cancerDay <= s.otherCauseDeathDay ? "cancer" : "other");
      return;
    }
    s.phase = computePhase(s);
    if (s.phase === "terminal" && !s.flags.terminalEntered) {
      s.flags.terminalEntered = true;
      s.queue.unshift("term_enter", "term_place");
    }
    processQueue(s, r2);
    processRandom(s, r2, s.day - prev);
    relaxOverTime(s, s.day - prev);
  });
}
function autoPlay(s, chooser = (st) => st.pending.choices[0].id, maxTicks = 2e4) {
  let i = 0;
  while (!s.death && i++ < maxTicks) {
    if (s.pending) applyChoice(s, s.pending.pendingId, chooser(s));
    else advance(s);
  }
  return s;
}
function skipToEnd(s) {
  s.flags.skipTerminal = true;
  autoPlay(s, (st) => st.pending.choices[0].id);
}
const SAVE_KEY = "futari-ni-hitori/save/v1";
function serialize(s) {
  const data = { format: 1, gameVersion: GAME_VERSION, dataVersion: MEDICAL_DATA_VERSION, seeds: s.seeds, savedAt: (/* @__PURE__ */ new Date()).toISOString(), state: s };
  return JSON.stringify(data);
}
function deserialize(json) {
  const data = JSON.parse(json);
  if (data.format !== 1 || !data.state) throw new Error("保存データの形式が違います");
  let warning = null;
  if (data.gameVersion !== GAME_VERSION || data.dataVersion !== MEDICAL_DATA_VERSION) {
    warning = `保存時のバージョン（${data.gameVersion} / ${data.dataVersion}）と現在のバージョンが異なります。`;
  }
  return { state: data.state, warning };
}
function storage() {
  try {
    return typeof localStorage !== "undefined" ? localStorage : null;
  } catch {
    return null;
  }
}
function saveToStorage(s, st = storage()) {
  try {
    st == null ? void 0 : st.setItem(SAVE_KEY, serialize(s));
  } catch {
  }
}
function loadFromStorage(st = storage()) {
  let raw = null;
  try {
    raw = st == null ? void 0 : st.getItem(SAVE_KEY);
  } catch {
    return null;
  }
  if (!raw) return null;
  try {
    return deserialize(raw);
  } catch {
    return null;
  }
}
function hasSave(st = storage()) {
  try {
    return !!(st == null ? void 0 : st.getItem(SAVE_KEY));
  } catch {
    return false;
  }
}
function clearSave(st = storage()) {
  try {
    st == null ? void 0 : st.removeItem(SAVE_KEY);
  } catch {
  }
}
const PREF_KEY = "futari-ni-hitori/prefs/v1";
function loadPrefs() {
  try {
    const raw = localStorage.getItem(PREF_KEY);
    if (raw) return { autoExplain: true, seenTopics: [], plays: 0, ...JSON.parse(raw) };
  } catch {
  }
  return { autoExplain: true, seenTopics: [], plays: 0 };
}
function savePrefs(p2) {
  try {
    localStorage.setItem(PREF_KEY, JSON.stringify(p2));
  } catch {
  }
}
const SPEED_MS = { normal: 2200, fast: 700, ultra: 150 };
const clone = (g) => structuredClone(g);
const useGame = create((set, get) => ({
  screen: "title",
  game: null,
  lastOptions: null,
  running: false,
  speed: "normal",
  gentleTerminal: true,
  notice: null,
  saveExists: hasSave(),
  prefs: loadPrefs(),
  explainOpen: null,
  setAutoExplain: (v2) => {
    const p2 = { ...get().prefs, autoExplain: v2 };
    savePrefs(p2);
    set({ prefs: p2 });
  },
  openExplain: (topics) => set({ explainOpen: topics }),
  closeExplain: () => set({ explainOpen: null }),
  markSeen: (topics) => {
    const p2 = get().prefs;
    const seen = [.../* @__PURE__ */ new Set([...p2.seenTopics, ...topics])];
    if (seen.length === p2.seenTopics.length) return;
    const np = { ...p2, seenTopics: seen };
    savePrefs(np);
    set({ prefs: np });
  },
  resetSeen: () => {
    const p2 = { ...get().prefs, seenTopics: [] };
    savePrefs(p2);
    set({ prefs: p2 });
  },
  beginPlay: () => set({ screen: "game", running: true }),
  startFlow: () => set({ screen: get().prefs.noticeAccepted ? "mode" : "notice", running: false }),
  acceptNotice: () => {
    const p2 = { ...get().prefs, noticeAccepted: true };
    savePrefs(p2);
    set({ prefs: p2, screen: "mode" });
  },
  go: (screen) => set({ screen, running: false }),
  setGentle: (v2) => set({ gentleTerminal: v2 }),
  start: (o) => {
    const opts = { ...o, patientSeed: o.patientSeed ?? randomSeed(), eventSeed: o.eventSeed ?? randomSeed(), gentleTerminal: get().gentleTerminal };
    const game = createGame(opts);
    set({ game, lastOptions: opts, screen: "intro", running: false, notice: null, explainOpen: null });
    saveToStorage(game);
    set({ saveExists: true });
  },
  replay: (same) => {
    const lo = get().lastOptions ?? (get().game ? { mode: get().game.mode, patientSeed: get().game.seeds.patient, eventSeed: get().game.seeds.event } : null);
    if (!lo) return;
    get().start({ ...lo, eventSeed: same ? lo.eventSeed : randomSeed() });
  },
  tick: () => {
    const g = get().game;
    if (!g || g.death || g.pending) return;
    const next = clone(g);
    advance(next);
    set({ game: next });
    if (next.death) {
      const p2 = { ...get().prefs, plays: get().prefs.plays + 1 };
      savePrefs(p2);
      set({ running: false, prefs: p2 });
      clearSave();
      set({ saveExists: false });
      setTimeout(() => set({ screen: "ending" }), 1500);
    } else if (next.tickCount % 8 === 0) saveToStorage(next);
  },
  choose: (pid, cid) => {
    const g = get().game;
    if (!(g == null ? void 0 : g.pending)) return;
    const next = clone(g);
    if (applyChoice(next, pid, cid)) {
      set({ game: next });
      saveToStorage(next);
    }
  },
  ask: (pid, qid) => {
    var _a;
    const g = get().game;
    if (!((_a = g == null ? void 0 : g.pending) == null ? void 0 : _a.talk)) return;
    const next = clone(g);
    if (askQuestion(next, pid, qid)) set({ game: next });
  },
  setRunning: (v2) => set({ running: v2 }),
  setSpeed: (v2) => set({ speed: v2, running: true }),
  save: () => {
    const g = get().game;
    if (g && !g.death) {
      saveToStorage(g);
      set({ saveExists: true, notice: "保存しました" });
    }
  },
  load: () => {
    const r2 = loadFromStorage();
    if (!r2) {
      set({ notice: "保存データが見つかりませんでした" });
      return;
    }
    set({ game: r2.state, lastOptions: { mode: r2.state.mode, patientSeed: r2.state.seeds.patient, eventSeed: r2.state.seeds.event, gentleTerminal: r2.state.settings.gentleTerminal }, screen: r2.state.death ? "ending" : "game", running: false, notice: r2.warning });
  },
  quitToReview: () => {
    const g = get().game;
    if (g) saveToStorage(g);
    set({ running: false, screen: "review" });
  },
  skipTerminal: () => {
    const g = get().game;
    if (!g) return;
    const next = clone(g);
    skipToEnd(next);
    clearSave();
    set({ game: next, running: false, saveExists: false, screen: "ending" });
  },
  newPlayClearSave: () => {
    clearSave();
    set({ saveExists: false });
  },
  deleteData: (all) => {
    clearSave();
    if (all) {
      try {
        localStorage.removeItem(PREF_KEY);
      } catch {
      }
    }
    set({ saveExists: false, game: null, lastOptions: null, running: false, prefs: all ? { autoExplain: true, seenTopics: [], plays: 0 } : get().prefs, notice: all ? "すべての保存データを削除しました" : "途中経過のデータを削除しました" });
  }
}));
const LEGAL_UPDATED = "2026年12月10日";
const NOT_ALL_TREATMENTS = "本作品では、一部の検査・治療法のみを取り上げています。ゲーム内に登場しない治療法や、実際の医療では検討可能な選択肢も存在します。";
const CONSULT_NOTE = `架空の診察です。実際の治療の推奨ではありません。${NOT_ALL_TREATMENTS}`;
const POSTDX_NOTE = "この設定は架空の患者を生成するためのものです。ご自身や実在する患者さんの病状に合わせた設定は行わないでください。本作品は個人の予後や治療効果を予測するものではありません。";
const ENDING_NOTE = [
  "がんの経過は、本人やご家族の努力、判断、選択だけで決まるものではありません。この作品で描かれた結末は、実際の患者さんやご家族の選択が正しかったかどうかを評価するものではありません。生きた時間の長さだけで、その人の人生の価値が決まるものでもありません。",
  "これは架空の患者の一例です。個人の病状や余命の予測には使えません。"
];
const REPLAY_NOTE = "同じ患者で別の治療を選んでもう一度遊んでも、その結果から実際の治療法の優劣を判断することはできません。結果の違いには、ゲーム上の仮定や偶然の要素が大きく影響します。";
const SHARE_FOOTER = "※架空の患者を描いたシミュレーションゲームの結果です。実在の人物の記録や、病状・余命の予測ではありません。";
const FIRST_NOTICES = [
  "架空の患者の人生を描くシミュレーションゲームです。登場する人物・医療機関・出来事はすべて架空です。",
  "個人の予後の予測や、治療の判断には使えません。実際の治療については担当医にご相談ください。",
  "医学的な知見を参考にしていますが、未検証の数値・仮定・簡略化を含みます。",
  "がんの診断、病気の進行・再発・転移、治療の副作用、体の機能の低下、経済的な困窮、家族関係の変化、緩和ケア、終末期・死別・死の場面が描かれます。がんを経験した方、治療中の方、ご家族や大切な方を亡くされた方には、つらく感じられることがあります。",
  "無理に続ける必要はありません。いつでも中断・終了できます（途中経過は自動で保存されます）。"
];
const ABOUT = {
  title: "この作品について",
  sections: [
    {
      paragraphs: [
        "がんと診断されることは、単に病気になるということではありません。",
        "治療を受けながら働くこと。家族との関係が変わること。経済的な不安を抱えること。これからの人生について考えること。",
        "本作品は、架空の患者の人生を通じて、がんとともに生きる人が直面するさまざまな出来事や選択について考えるきっかけを提供するために制作しました。",
        "患者さんの人生を評価したり、治療の正解を決めたり、病気や死を娯楽として消費したりすることを目的としたものではありません。がんの経過は、本人やご家族の努力や選択だけで決まるものではありません。",
        "本作品は医学的な知見を参考にしていますが、さまざまな仮定や簡略化を含む、開発途上のシミュレーションゲームです。実際の患者さんの病状や予後を予測することはできません。",
        "がんについて知ること。患者さんの生活について想像すること。そして、自分や大切な人の人生について考えること。その一つのきっかけとなることを願っています。"
      ]
    },
    {
      heading: "この作品の目的ではないもの",
      paragraphs: ["本作品は、次のことを目的としたものではありません。"],
      bullets: [
        "実際の患者の余命・予後の予測",
        "病気の診断",
        "治療法の推奨",
        "治療法の有効性・安全性の比較",
        "医療上の意思決定の支援",
        "医師による診療や説明の代わり"
      ]
    },
    { paragraphs: [REPLAY_NOTE] },
    {
      heading: "開発について",
      bullets: [
        "本作品は、開発者個人による創作活動です。",
        "特定の大学、病院、医療機関、学会などの公式見解を示すものではありません。",
        "開発の過程で生成AIを利用しています（プログラムの作成や文章の下書きなど）。ゲームの中で生成AIが文章をその場で作ることはなく、文章はあらかじめ用意したものを条件に応じて組み合わせています。",
        "医学的な内容やゲーム内の表現は、検証と改善を続けています。",
        "現在はβ版です。誤りや不具合が含まれている可能性があります。",
        "現時点で、第三者（外部の専門家）による医学監修は受けていません。"
      ]
    },
    {
      heading: "登場する人物・団体について",
      paragraphs: [
        "ゲームに登場する患者、家族、医療従事者、医療機関、会社、生活上の出来事などは、すべて架空の設定です。実在の人物や団体と名前や状況が偶然一致することがあっても、特定の実在の人物や団体を描いたものではありません。",
        "ただし、出典として記載している医学論文、公的機関、実在する医薬品、社会保障制度などの名称は、実在するものです。"
      ]
    },
    {
      heading: "利用しているソフトウェア",
      paragraphs: ["本作品は、オープンソースソフトウェア（React、React DOM、Scheduler、Zustand、use-sync-external-store。いずれも MIT ライセンス）を利用しています。"],
      links: [{ label: "ライセンスの全文（英語）", url: "./THIRD_PARTY_LICENSES.txt" }]
    }
  ]
};
const MODEL_LIMITS = [
  "医学的データには、未検証の数値、推定値、仮定、独自のモデル化が含まれます。",
  "実際の病気の進行、治療効果、副作用、生存期間とは異なる可能性があります。",
  "実際の臨床試験や診療データを完全に再現したものではありません。",
  "論文や統計の対象となった患者集団と、ゲーム内の患者集団は必ずしも一致しません。",
  "患者ごとの個人差や、複雑な病態を十分に再現できていません。",
  "一部の治療法、検査、合併症、副作用、社会的背景などは省略・簡略化しています。",
  "最新の医学的知見、診療ガイドライン、薬剤の承認状況をすべて反映しているわけではありません。",
  "ゲーム内の数値や結果を、実際の医療上の判断に使用しないでください。",
  "医学モデルは開発途上であり、今後の更新で変わる可能性があります。"
];
const SOCIAL_LIMITS = [
  "医療費、高額療養費制度、傷病手当金、障害年金、生活保護などの社会保障制度は、ゲーム用に簡略化・モデル化しています。",
  "おおむね2026年（令和8年）前半時点の公的資料をもとにしています。2026年8月の高額療養費制度の見直しなど、それ以降の制度改正は反映していません。",
  "ゲーム内の医療費や給付金の額は、実際の金額を保証するものではありません。",
  "実際の制度の対象や金額は、所得、年齢、加入している保険、世帯の状況、お住まいの地域などによって異なります。",
  "実際に制度を利用するときは、病院の医療ソーシャルワーカー（相談室）や、がん相談支援センター、市区町村の窓口などにご相談ください。"
];
const DISTRESS_CONTENTS = ["がんの診断", "病気の進行・再発・転移", "治療に伴う副作用", "身体機能の低下", "経済的困窮", "家族関係の変化", "緩和ケア", "終末期・死別・死亡"];
const TERMS = {
  title: "注意事項・利用規約（暫定版）",
  updated: LEGAL_UPDATED,
  sections: [
    { paragraphs: ["この注意事項・利用規約（以下「本規約」）は、ブラウザゲーム『2人に1人 ― がんと生きる、もうひとつの人生。』（以下「本作品」）を利用するときの条件を定めるものです。本作品を利用した時点で、本規約に同意したものとみなします。"] },
    {
      heading: "1. 本作品の目的と位置づけ",
      paragraphs: [
        "本作品は、架空のがん患者の人生や生活、治療に伴うさまざまな出来事を体験し、理解を深めるための教育・エンターテインメント作品（シミュレーションゲーム）です。",
        "本作品は、実際の患者の余命・予後の予測、病気の診断、治療法の推奨、治療法の有効性・安全性の比較、医療上の意思決定の支援、医師による診療や説明の代わりを目的としたものではありません。",
        REPLAY_NOTE
      ]
    },
    {
      heading: "2. 医療目的での利用の禁止",
      bullets: [
        "本作品を、ご自身やほかの人の診断、治療の選択、予後の予測など、医療上の判断に使用しないでください。",
        "ゲーム内の結果を根拠として、治療を始めたり、変えたり、やめたりしないでください。実際の検査や治療については、必ず担当医にご相談ください。"
      ]
    },
    {
      heading: "3. 実在する人の情報の入力の禁止",
      paragraphs: ["本作品は架空の患者を扱うものであり、実在する人の情報を入力することを想定していません。次の情報を入力・設定しないでください。"],
      bullets: ["実名", "患者ID", "実際の病歴・診療情報", "検査結果", "遺伝子検査の結果", "その他、実在する人物を特定できる情報"]
    },
    { heading: "4. 医学的な内容の限界", bullets: [...MODEL_LIMITS, NOT_ALL_TREATMENTS] },
    { heading: "5. 医療費・社会保障制度について", bullets: SOCIAL_LIMITS },
    {
      heading: "6. 心理的な負担について",
      paragraphs: [
        `本作品には、${DISTRESS_CONTENTS.join("、")}の描写が含まれます。実際にがんを経験した方、現在治療を受けている方、ご家族や大切な方を亡くされた方にとって、心理的な負担となる可能性があります。`,
        "プレイを無理に続ける必要はありません。いつでも中断・終了できます。終末期の描写を簡潔にする設定や、途中でプレイを終える機能もあります。"
      ]
    },
    {
      heading: "7. β版であること・変更や停止",
      bullets: [
        "本作品はβ版（試験公開版）です。誤りや不具合が含まれている可能性があります。",
        "本作品の内容や仕様は、予告なく変更されることがあります。保存データが新しい版で読み込めなくなることがあります。",
        "本作品の公開は、予告なく一時停止または終了することがあります。"
      ]
    },
    {
      heading: "8. 著作権・第三者の権利",
      bullets: [
        "本作品の文章、プログラム、デザインなどの著作権は、開発者または正当な権利者に帰属します。",
        "本作品の全部または一部を、無断で複製・改変・再配布・販売することはできません。ただし、個人的な感想の共有を目的として、ゲーム内の共有用テキストやスクリーンショットを利用することは差し支えありません。",
        "本作品は、オープンソースソフトウェア（React、Zustand など）を利用しています。それぞれのソフトウェアは、各ライセンスの条件に従います（「この作品について」からライセンスの全文を確認できます）。",
        "出典として記載している論文、資料、医薬品、制度などの名称と内容に関する権利は、それぞれの権利者に帰属します。"
      ]
    },
    {
      heading: "9. 免責事項",
      bullets: [
        "開発者は、本作品の医学的な内容、医療費・制度の計算などについて、正確性・完全性・最新性を保証するものではありません。",
        "本作品の利用、または利用できなかったことによって生じた損害について、開発者は、開発者の故意または重大な過失による場合を除き、適用される法令で認められる範囲で責任を負いません。",
        "この規約のいずれかの部分が法令により無効とされた場合でも、ほかの部分は引き続き有効とします。"
      ]
    },
    { heading: "10. 本規約の変更", paragraphs: ["開発者は、必要に応じて本規約を変更することがあります。変更後の本規約は、本作品内に掲載した時点から適用されます。"] },
    { heading: "11. 準拠法", paragraphs: ["本規約は、日本法に従って解釈されます。"] }
  ]
};
const PRIVACY = {
  title: "プライバシーポリシー",
  updated: LEGAL_UPDATED,
  sections: [
    {
      heading: "1. 基本的な考え方",
      bullets: [
        "本作品は、ユーザー登録を必要としません。氏名、メールアドレス、連絡先などを入力する欄はありません。",
        "本作品は架空の患者を扱うゲームです。実名、患者ID、実際の病歴・診療情報、検査結果、遺伝子検査の結果など、実在する人物を特定できる情報は入力しないでください。"
      ]
    },
    {
      heading: "2. ゲームの処理について",
      bullets: [
        "ゲームの処理（患者の生成、時間の進行、出来事の判定など）は、原則としてお使いのブラウザの中で行われます。",
        "ゲームの設定、選択の内容、プレイの記録を、開発者のサーバーに送信する機能はありません。",
        "本作品は、アクセス解析ツール、広告、広告用のトラッキング、外部のAIサービスとの通信を導入していません。本作品のプログラムは Cookie を使用しません。"
      ]
    },
    {
      heading: "3. お使いの端末に保存されるデータ",
      paragraphs: ["次のデータは、お使いのブラウザの保存領域（localStorage）にだけ保存されます。外部には送信されません。"],
      bullets: [
        "ゲームの途中経過（「続きから」で再開するためのデータ。架空の患者の状態や、選んだ選択肢など）",
        "表示の設定（医学の解説を自動で表示するかどうか、すでに読んだ解説、プレイ回数、注意事項を確認したかどうか）"
      ]
    },
    {
      heading: "4. データの削除",
      bullets: [
        "タイトル画面の「データの削除」から、保存データを削除できます。削除の前に確認の画面が表示されます。",
        "ブラウザの設定で、このサイトの保存データ（サイトデータ）を削除することでも消せます。"
      ]
    },
    {
      heading: "5. サイトの配信について",
      paragraphs: [
        "本作品は、Webサイトの配信サービス（GitHub Pages）を通じて配信されます。本作品にアクセスすると、IPアドレス、ブラウザの種類、アクセスした日時などの通常の通信情報が、配信事業者によって処理される場合があります。これらの情報の取り扱いは、配信事業者のプライバシーポリシーに従います。"
      ]
    },
    {
      heading: "6. 共有用テキストのコピーと外部リンク",
      bullets: [
        "エンディング画面の「テキストをコピー」は、ボタンを押したときに、共有用の文章をお使いの端末のクリップボードにコピーするだけです。どこにも送信しません。",
        "相談先などの外部サイトへのリンク先では、それぞれのサイトのプライバシーポリシーが適用されます。"
      ]
    },
    { heading: "7. 本ポリシーの変更", paragraphs: ["本作品の機能を変更した場合などには、本ポリシーを変更することがあります。変更後の内容は、本作品内に掲載した時点から適用されます。"] }
  ]
};
const HELP = {
  title: "医療相談先",
  sections: [
    {
      paragraphs: [
        "プレイを通じて、ご自身やご家族の病状について不安を感じたときは、ひとりで抱え込まずに相談してください。",
        "本作品をきっかけに、自己判断で治療を始めたり、変えたり、やめたりしないでください。"
      ]
    },
    { heading: "主治医・かかっている医療機関", paragraphs: ["病状や治療のことは、まず主治医や、かかっている医療機関の看護師・薬剤師にご相談ください。質問をメモにして持っていくと話しやすくなります。"] },
    {
      heading: "がん相談支援センター",
      paragraphs: ["全国のがん診療連携拠点病院などに設置されている相談窓口です。患者さんやご家族のほか、その病院にかかっていない人も、無料・匿名で相談できます（国立がん研究センター「がん情報サービス」の案内による）。治療のこと、医療費や仕事のこと、気持ちのつらさなどを相談できます。"],
      links: [
        { label: "「がん相談支援センター」とは（がん情報サービス）", url: "https://ganjoho.jp/public/institution/consultation/cisc/cisc.html" },
        { label: "がん相談支援センターを探す（がん情報サービス）", url: "https://hospdb.ganjoho.jp/kyoten/soudansearch" }
      ]
    },
    {
      heading: "国立がん研究センター「がん情報サービス」",
      paragraphs: ["がんの種類ごとの解説、治療、生活、制度などについて、信頼できる情報がまとめられています。"],
      links: [{ label: "がん情報サービス", url: "https://ganjoho.jp/" }]
    },
    { heading: "医療費・仕事・生活の制度", paragraphs: ["医療費や社会保障制度のことは、病院の医療ソーシャルワーカー（相談室）、がん相談支援センター、お住まいの市区町村の窓口などで相談できます。"] },
    {
      heading: "こころがつらいとき",
      paragraphs: ["気持ちがつらいとき、誰かに話を聞いてほしいときに使える電話やSNSの相談窓口が、厚生労働省のページにまとめられています。"],
      links: [{ label: "厚生労働省「まもろうよ こころ」", url: "https://www.mhlw.go.jp/mamorouyokokoro/" }]
    }
  ]
};
function DocView({ doc, children: children2 }) {
  const { go, game } = useGame();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "mx-auto max-w-2xl px-4 py-10 sm:px-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mb-2 text-2xl font-light", children: doc.title }),
    doc.updated && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mb-6 text-[13px] text-ink-400", children: [
      "最終更新：",
      doc.updated
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-7", children: doc.sections.map((sec2, i) => {
      var _a;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
        sec2.heading && /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mb-2 text-lg text-ink-100", children: sec2.heading }),
        (_a = sec2.paragraphs) == null ? void 0 : _a.map((p2, j) => /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mb-3 text-[15px] leading-[1.85] text-ink-200", children: p2 }, j)),
        sec2.bullets && /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2 text-[15px] leading-[1.75] text-ink-200", children: sec2.bullets.map((b, j) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": true, className: "text-dawn-400", children: "・" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: b })
        ] }, j)) }),
        sec2.links && /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "mt-2 space-y-2", children: sec2.links.map((l2) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { className: "flex min-h-[48px] items-center justify-between gap-3 rounded-lg border border-ink-700 px-4 py-2 text-[15px] text-sky-300 underline-offset-2 hover:underline", href: l2.url, target: "_blank", rel: "noopener noreferrer", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: l2.label }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": true, className: "shrink-0 text-ink-400", children: "↗" })
        ] }) }, l2.url)) })
      ] }, i);
    }) }),
    children2,
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-10 flex flex-col gap-3 sm:flex-row", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn btn-ghost min-h-[52px] flex-1", onClick: () => go("title"), children: "タイトルへ戻る" }),
      game && !game.death && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn btn-ghost min-h-[52px] flex-1", onClick: () => go("game"), children: "プレイに戻る" })
    ] })
  ] });
}
function AboutScreen() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(DocView, { doc: ABOUT, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "mt-7", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mb-2 text-lg text-ink-100", children: "バージョン情報" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "num space-y-1 text-[14px] text-ink-300", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
        "『2人に1人』前立腺がん編　",
        VERSION_LABEL
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
        "医学データ版：",
        MEDICAL_DATA_VERSION,
        "（多くが仮の値です）"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
        "医療費・制度の基準年：",
        BASE_YEAR,
        "年"
      ] })
    ] })
  ] }) });
}
const TermsScreen = () => /* @__PURE__ */ jsxRuntimeExports.jsx(DocView, { doc: TERMS });
const PrivacyScreen = () => /* @__PURE__ */ jsxRuntimeExports.jsx(DocView, { doc: PRIVACY });
const HelpScreen = () => /* @__PURE__ */ jsxRuntimeExports.jsx(DocView, { doc: HELP });
function TitleFooter() {
  const { go, deleteData } = useGame();
  const [confirm, setConfirm] = reactExports.useState(false);
  const links = [
    ["terms", "注意事項・利用規約"],
    ["privacy", "プライバシーポリシー"],
    ["sources", "医学的な出典・仕様の限界"]
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("footer", { className: "mt-10 border-t border-ink-800 pt-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { className: "flex flex-wrap gap-x-5 gap-y-1 text-[14px]", "aria-label": "作品の情報", children: [
      links.map(([s, label]) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "min-h-[44px] text-ink-300 underline-offset-4 hover:text-ink-100 hover:underline", onClick: () => go(s), children: label }, s)),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "min-h-[44px] text-ink-300 underline-offset-4 hover:text-ink-100 hover:underline", onClick: () => setConfirm(true), children: "データの削除" })
    ] }),
    confirm && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 rounded-lg border border-rose-400/50 bg-ink-900 p-4", role: "alertdialog", "aria-label": "データの削除の確認", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mb-3 text-[15px] leading-relaxed text-ink-100", children: "この端末に保存されたデータを削除しますか？　削除したデータは元に戻せません。" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn btn-ghost min-h-[48px] border-rose-400/60 text-rose-300", onClick: () => {
          deleteData(false);
          setConfirm(false);
        }, children: "途中経過（続きから）だけを削除する" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn btn-ghost min-h-[48px] border-rose-400/60 text-rose-300", onClick: () => {
          deleteData(true);
          setConfirm(false);
        }, children: "設定も含めて、すべて削除する" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn btn-primary min-h-[48px]", onClick: () => setConfirm(false), children: "削除しない" })
      ] })
    ] })
  ] });
}
function TitleScreen() {
  const { go, load, saveExists, notice, startFlow } = useGame();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "mx-auto flex min-h-screen max-w-xl flex-col justify-center px-6 py-14", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mb-5 text-xs tracking-[0.35em] text-ink-400", children: "前立腺がん編" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "mb-3 text-6xl font-light tracking-tight text-ink-100 sm:text-7xl", children: [
      "2",
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-dawn-400", children: "人に" }),
      "1",
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-dawn-400", children: "人" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mb-10 text-lg text-ink-200", children: "がんと生きる、もうひとつの人生。" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mb-10 text-base leading-[1.9] text-ink-300", children: [
      "ある日、あなたはがんと診断される。",
      /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
      "治療、仕事、家族、お金。",
      /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
      "変わっていく日常の中で、",
      /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
      "あなたは何を選び、どう生きますか。"
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn btn-primary min-h-[52px] text-base", onClick: startFlow, children: "はじめる" }),
      saveExists && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn btn-ghost min-h-[52px] text-base", onClick: load, children: "続きから" })
    ] }),
    notice && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-sm text-dawn-400", role: "status", children: notice }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { className: "mt-8 grid grid-cols-3 gap-2 text-sm", "aria-label": "説明と出典", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn btn-ghost min-h-[44px] px-2", onClick: () => go("howto"), children: "遊び方" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn btn-ghost min-h-[44px] whitespace-normal px-2 leading-tight", onClick: () => go("about"), children: "この作品について" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn btn-ghost min-h-[44px] px-2", onClick: () => go("help"), children: "医療相談先" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(TitleFooter, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-6 text-[13px] leading-relaxed text-ink-400", children: "架空の患者の人生を描くシミュレーションゲームです。個人の病状や生存期間を予測するものではなく、治療の判断には使えません。" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "num mt-3 text-[12px] text-ink-400", children: [
      VERSION_LABEL,
      "　無料・登録不要・保存データはこの端末のブラウザ内にあります"
    ] })
  ] });
}
const HOW_TO_PLAY = [
  "時間は自動で進みます。下の「▶」で再生・一時停止、「通常／高速／超高速」で速さを変えられます。",
  "重要な出来事では時間が止まり、選択肢が表示されます。",
  "あなたの選択によって、人生の経過が変わります。",
  "正解や不正解を競うゲームではありません。",
  "いつでも中断できます。進み具合はこの端末に自動で保存され、タイトルの「続きから」で再開できます。"
];
function NoticeScreen() {
  const { go, gentleTerminal, setGentle, prefs, acceptNotice } = useGame();
  const first = !prefs.noticeAccepted;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "mx-auto max-w-xl px-4 py-10 sm:px-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mb-6 text-2xl font-light", children: first ? "はじめる前に" : "注意事項" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mb-3 text-sm tracking-widest text-ink-400", children: "注意事項" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-3 text-base leading-[1.75] text-ink-200", children: FIRST_NOTICES.map((n2, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": true, className: "text-dawn-400", children: "・" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: n2 })
      ] }, i)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 flex flex-wrap gap-x-5 text-[14px]", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "min-h-[44px] text-sky-300 underline underline-offset-4", onClick: () => go("terms"), children: "詳しい注意事項・利用規約" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "min-h-[44px] text-sky-300 underline underline-offset-4", onClick: () => go("privacy"), children: "プライバシーポリシー" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "min-h-[44px] text-sky-300 underline underline-offset-4", onClick: () => go("help"), children: "医療相談先" })
      ] })
    ] }),
    first && /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mb-3 text-sm tracking-widest text-ink-400", children: "遊び方" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2 text-base leading-[1.75] text-ink-200", children: HOW_TO_PLAY.map((n2, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": true, className: "text-dawn-400", children: "・" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: n2 })
      ] }, i)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "mb-8 flex min-h-[44px] cursor-pointer items-center gap-3 rounded-lg border border-ink-700 px-4 py-3 text-[15px]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "checkbox", className: "h-5 w-5 shrink-0 accent-[#d99a52]", checked: gentleTerminal, onChange: (e) => setGentle(e.target.checked) }),
      "終末期に入ったとき、描写を簡潔にする選択肢を勧める"
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn btn-primary min-h-[52px] flex-1", onClick: acceptNotice, children: first ? "理解して進む" : "モード選択へ" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn btn-ghost min-h-[52px]", onClick: () => go("title"), children: "戻る" })
    ] })
  ] });
}
function HowToScreen() {
  const { go } = useGame();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "mx-auto max-w-xl px-4 py-10 sm:px-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mb-6 text-2xl font-light", children: "遊び方" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "mb-8 space-y-3 text-base leading-[1.75] text-ink-200", children: HOW_TO_PLAY.map((n2, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": true, className: "text-dawn-400", children: "・" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: n2 })
    ] }, i)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "mb-8 space-y-3 text-base leading-[1.75] text-ink-300", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm tracking-widest text-ink-400", children: "画面のしくみ" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("b", { className: "text-ink-100", children: "人生進行モード" }),
        "：日々の出来事が流れていきます。下のバーの「履歴」で、これまでの記録をすべて読めます。「患者情報」で、病気と治療・家計・家族の状況を確認できます。"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("b", { className: "text-ink-100", children: "診察モード" }),
        "：診断の告知や治療の選択では、医師の説明を順に読み、気になることを質問してから方針を決めます。"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("b", { className: "text-ink-100", children: "遊び方のモード" }),
        "：「ランダム」は診断の前の日常から、「診断後から」は年齢や病期を指定して告知の日から始まります。"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "人生が終わると、その人生の記録と、医学的な経過の振り返りを読むことができます。" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn btn-ghost min-h-[52px] w-full", onClick: () => go("title"), children: "タイトルへ戻る" })
  ] });
}
const u = (id2, drugsOrProcedure, conditionsDraft, toConfirm) => ({
  id: `APPROVAL_${id2}`,
  drugsOrProcedure,
  conditionsDraft,
  toConfirm,
  baseYear: BASE_YEAR,
  source: null,
  checkedOn: null,
  status: "unverified"
});
const list = [
  ["as", u("as", "監視療法", "保険診療上の制約なし（診療方針）", "—")],
  ["ww", u("ww", "経過観察", "保険診療上の制約なし（診療方針）", "—")],
  ["rp", u("rp", "ロボット支援前立腺全摘除術", "限局性前立腺がんに保険適用", "施設基準、局所進行例での扱い")],
  ["rt_hypo", u("rt_hypo", "外部照射（中等度寡分割）", "保険適用", "線量分割ごとの算定")],
  ["rt_hypo_sadt", u("rt_hypo_sadt", "外部照射＋短期ADT", "保険適用", "—")],
  ["rt_sbrt", u("rt_sbrt", "体幹部定位放射線治療", "限局性前立腺がんへの保険適用", "適用範囲・施設基準")],
  ["rt_ladt", u("rt_ladt", "外部照射＋長期ADT", "保険適用", "骨盤リンパ節照射の扱い")],
  ["adt_only", u("adt_only", "LH-RH アゴニスト／アンタゴニスト等", "前立腺がんに保険適用", "—")],
  ["salvage_rt", u("salvage_rt", "救済放射線治療", "保険適用", "—")],
  ["bcr_adt", u("bcr_adt", "ADT", "保険適用", "—")],
  ["bcr_observe", u("bcr_observe", "経過観察", "—", "—")],
  ["mhspc_arpi", u("mhspc_arpi", "アパルタミド／エンザルタミド／アビラテロン", "遠隔転移を有する前立腺がん（薬剤ごとに条件が異なる）", "アビラテロンのハイリスク条件、各薬剤の適応文言")],
  ["mhspc_triplet", u("mhspc_triplet", "ADT＋ダロルタミド＋ドセタキセル", "遠隔転移を有する前立腺がん", "ダロルタミドの mHSPC 適応の範囲、アビラテロン併用 triplet の扱い")],
  ["mhspc_adt", u("mhspc_adt", "ADT", "保険適用", "—")],
  ["nmcrpc_arpi", u("nmcrpc_arpi", "ダロルタミド／アパルタミド／エンザルタミド", "遠隔転移を有しない去勢抵抗性前立腺がん", "PSA倍加時間などの条件の有無")],
  ["nmcrpc_adt", u("nmcrpc_adt", "ADT継続", "保険適用", "—")],
  ["mcrpc_doc", u("mcrpc_doc", "ドセタキセル", "前立腺がんに保険適用", "—")],
  ["mcrpc_arpi", u("mcrpc_arpi", "エンザルタミド／アビラテロン", "去勢抵抗性前立腺がん", "—")],
  ["mcrpc_caba", u("mcrpc_caba", "カバジタキセル", "ドセタキセル既治療の前立腺がん", "前治療条件")],
  ["mcrpc_ra", u("mcrpc_ra", "ラジウム-223", "骨転移のある去勢抵抗性前立腺がん", "症状の有無、内臓転移の扱い、ARPI併用の禁止事項")],
  ["mcrpc_parp", u("mcrpc_parp", "オラパリブ（単剤・併用）", "BRCA 遺伝子変異陽性の転移性去勢抵抗性前立腺がん", "BRCA以外のHRR遺伝子での扱い、併用療法の適応、コンパニオン診断")],
  ["mcrpc_pembro", u("mcrpc_pembro", "ペムブロリズマブ", "MSI-High の固形がん（がん種横断）", "前立腺がんでの前治療条件、MSI検査の保険適用")],
  ["second_opinion", u("second_opinion", "セカンドオピニオン", "保険外（自費）が一般的", "費用の扱い")],
  ["decline", u("decline", "—", "—", "—")],
  ["bsc", u("bsc", "緩和ケア", "保険適用", "—")]
];
Object.fromEntries(list);
const APPROVAL_RECORDS = Object.fromEntries(list.map(([, r2]) => [r2.id, r2]));
const sources = [
  {
    id: "LIFETABLE_R7_ABRIDGED_M",
    name: "厚生労働省 令和7年（2025年）簡易生命表（男）第1表",
    pmid: null,
    doi: null,
    url: "https://www.e-stat.go.jp/stat-search/files?layout=dataset&stat_infid=000040477173",
    population: "日本人男性（全国、2025年）",
    reportedBy: "開発責任者（医師）（2026-12-09）",
    identifierCheck: "e-Stat のページで表名「第１表 令和７年簡易生命表（男）」・厚生労働省・2026-07-24 公表を確認（2026-12-09）",
    valueCheck: "医師が提供した e-Stat の Excel（第1表）から 0〜104歳の nqx を取り込み（2026-12-09）。取り込み後のゲーム内の平均余命が表の ex と ±0.01年で一致することを確認",
    note: "105歳以上（開放区間）は除外。OTH_MODEL=1 で使用中。併存疾患の倍率は患者全体の平均が生命表に一致するよう調整（OTH_COMORB_NORMALIZE=1）"
  },
  {
    id: "PROTECT_15Y",
    name: "ProtecT 15年報告（Fifteen-Year Outcomes after Monitoring, Surgery, or Radiotherapy for Prostate Cancer）",
    pmid: null,
    doi: "10.1056/NEJMoa2214122",
    url: null,
    population: "PSA 検診で発見された限局がん（低リスク以外も含む）。割付の比較試験",
    reportedBy: "開発責任者（医師）（2026-12-09）",
    identifierCheck: "DOI が ProtecT 15年報告を指すことを確認（2026-12-09）",
    valueCheck: "未照合（抄録ページを取得できず）",
    note: "Active monitoring は現代の監視療法（AS）とは異なる。追跡期間中央値15年"
  },
  {
    id: "CHHIP_5Y",
    name: "CHHiP（中等度寡分割照射）5年報告",
    pmid: "27339115",
    doi: null,
    url: null,
    population: "限局がん",
    reportedBy: "開発責任者（医師）（2026-12-09）",
    identifierCheck: "PMID が CHHiP 5年報告を指すことを確認（2026-12-09）",
    valueCheck: "未照合（抄録ページを取得できず）",
    supplementUnverified: "主に中間リスク。短期 ADT 併用（Claude による補足。論文本文で要確認）"
  },
  {
    id: "LATITUDE_FINAL",
    name: "LATITUDE 最終OS解析",
    pmid: "30987939",
    doi: null,
    url: null,
    population: "初発・高リスク mHSPC",
    reportedBy: "開発責任者（医師）（2026-12-09）",
    identifierCheck: "PMID が LATITUDE 最終OS解析を指すことを確認（2026-12-09）",
    valueCheck: "未照合（抄録ページを取得できず）",
    note: "高リスクの初発 mHSPC に限った試験",
    supplementUnverified: "高リスクの定義は Gleason≥8・骨転移≥3個・測定可能な内臓転移のうち2つ以上（Claude による補足。論文本文で要確認）"
  },
  {
    id: "TITAN_FINAL",
    name: "TITAN 最終OS解析",
    pmid: "33914595",
    doi: null,
    url: null,
    population: "mHSPC",
    reportedBy: "開発責任者（医師）（2026-12-09）",
    identifierCheck: "PMID が TITAN 最終OS解析を指すことを確認（2026-12-09）",
    valueCheck: "未照合（抄録ページを取得できず）",
    supplementUnverified: "高・低転移量、初発・再発を含む。DTX 既治療を一部含む。対照群からのクロスオーバーあり（Claude による補足。論文本文で要確認）"
  },
  {
    id: "SPARTAN_MFS",
    name: "SPARTAN（MFS の主解析）",
    pmid: "29420164",
    doi: null,
    url: null,
    population: "nmCRPC、PSA 倍加時間 10か月以下",
    reportedBy: "開発責任者（医師）（2026-12-09）",
    identifierCheck: "PMID が SPARTAN の MFS 論文を指すことを確認（2026-12-09）",
    valueCheck: "未照合（抄録ページを取得できず）",
    note: "MFS = 転移または死亡",
    supplementUnverified: "転移は従来画像（CT・骨シンチ）で判定（Claude による補足。論文本文で要確認）"
  },
  {
    id: "PROSPER_MFS",
    name: "PROSPER（MFS の主解析）",
    pmid: "29949494",
    doi: null,
    url: null,
    population: "nmCRPC、PSA 倍加時間 10か月以下",
    reportedBy: "開発責任者（医師）（2026-12-09）",
    identifierCheck: "PMID が PROSPER の論文を指すことを確認（2026-12-09）",
    valueCheck: "MFS 36.6 対 14.7 か月を抄録で照合（2026-12-09）",
    note: "MFS = 転移または死亡",
    supplementUnverified: "転移は従来画像（CT・骨シンチ）で判定（Claude による補足。論文本文で要確認）"
  },
  {
    id: "ARAMIS_MFS",
    name: "ARAMIS（MFS の主解析）",
    pmid: "30763142",
    doi: null,
    url: null,
    population: "nmCRPC、PSA 倍加時間 10か月以下",
    reportedBy: "開発責任者（医師）（2026-12-09）",
    identifierCheck: "PMID が ARAMIS の論文を指すことを確認（2026-12-09）",
    valueCheck: "未照合（抄録ページを取得できず）",
    note: "MFS = 転移または死亡",
    supplementUnverified: "転移は従来画像（CT・骨シンチ）で判定（Claude による補足。論文本文で要確認）"
  },
  {
    id: "TAX327_UPDATE",
    name: "TAX 327 更新解析",
    pmid: "18182665",
    doi: null,
    url: null,
    population: "化学療法未治療の mCRPC",
    reportedBy: "開発責任者（医師）（2026-12-09）",
    identifierCheck: "PMID が TAX 327 更新解析を指すことを確認（2026-12-09）",
    valueCheck: "3週ごと DTX の OS 19.2 か月を抄録で照合（2026-12-09）",
    note: "初回報告では 18.9 か月",
    supplementUnverified: "ARPI 登場前で後治療は現在より少ない（Claude による補足。論文本文で要確認）"
  },
  {
    id: "COUAA302_FINAL",
    name: "COU-AA-302 最終OS解析",
    pmid: "25601341",
    doi: null,
    url: null,
    population: "化学療法未治療の mCRPC",
    reportedBy: "開発責任者（医師）（2026-12-09）",
    identifierCheck: "PMID が COU-AA-302 最終OS解析を指すことを確認（2026-12-09）",
    valueCheck: "未照合（抄録ページを取得できず）",
    supplementUnverified: "無症状〜軽度の症状、内臓転移なし。対照群は ABI へのクロスオーバーを含む後治療あり（Claude による補足。論文本文で要確認）"
  },
  {
    id: "TROPIC",
    name: "TROPIC",
    pmid: "20888992",
    doi: null,
    url: null,
    population: "DTX 既治療の mCRPC",
    reportedBy: "開発責任者（医師）（2026-12-09）",
    identifierCheck: "PMID が TROPIC を指すことを確認（2026-12-09）",
    valueCheck: "未照合（抄録ページを取得できず）",
    supplementUnverified: "ARPI 未使用の時代。対照はミトキサントロン。PFS は PSA・画像・症状を含む複合定義（Claude による補足。論文本文で要確認）"
  }
];
const DATA = {
  sources
};
const CALIBRATION_SOURCES = DATA.sources;
const GROUPS = [
  { key: "verified", label: "文献・公的統計に基づくデータ（出典と値を確認済み）", tone: "text-sage-400", match: (s) => s === "verified" },
  { key: "accepted", label: "公的資料などを参考にした推定値・代表値（開発者が採用。第三者の検証は未実施）", tone: "text-dawn-400", match: (s) => s === "accepted" },
  { key: "assumption", label: "ゲーム上の仮定・簡略化（ゲームのしくみとして置いた値）", tone: "text-dawn-400", match: (s) => s === "assumption" },
  { key: "unverified", label: "未検証のパラメータ（仮の値、出典や条件を確認していないもの）", tone: "text-dawn-400", match: (s) => s === "placeholder" || s === "extracted" || s === "unverified" || s === "missing" }
];
const UNIMPLEMENTED = [
  "ルテチウム177標識PSMA標的放射性リガンド療法（プルヴィクト）",
  "小線源療法、粒子線治療（陽子線・重粒子線）、HIFU などの局所療法",
  "ホルモン療法＋ドセタキセルの2剤併用（3剤併用の一部としてのみ登場）",
  "PSMA-PET などの新しい画像検査",
  "臨床試験（治験）への参加による治療効果（出来事としては登場しますが、病状への影響はモデル化していません）",
  "前立腺がん以外のがん、希少な組織型、ほかの病気の合併の詳しい経過",
  "社会保障制度の一部（世帯合算、資産の扱い、地域ごとの基準、繰上げ受給など）"
];
const PUBLIC_SOURCES = [
  { name: "厚生労働省 令和7年（2025年）簡易生命表（男）", use: "がん以外の原因による死亡（他病死）の年齢別の確率" },
  { name: "厚生労働省「高額療養費制度を利用される皆さまへ」", use: "医療費の自己負担の上限（多数回該当・70歳以上の外来特例を含む。令和8年8月の見直しは未反映）" },
  { name: "厚生労働省「生活扶助基準額について」（令和7年4月の例）", use: "最低限の生活費の目安" },
  { name: "日本年金機構「障害基礎年金の受給要件・請求時期・年金額」（令和8年度）", use: "障害年金の額と条件（簡略化）" },
  { name: "全国健康保険協会（協会けんぽ）傷病手当金の案内", use: "傷病手当金の支給期間・支給割合・障害年金との調整" },
  { name: "総務省「家計調査報告（家計収支編）2024年」", use: "給与・年金の手取り割合、高齢世帯の家計の目安" }
];
const LIMITS = [
  ...MODEL_LIMITS,
  "病気の経過は、少数の内部の状態（腫瘍の量、PSA、転移、ホルモン療法への反応など）で表した簡略なモデルです。",
  "照合に使った臨床試験とゲームでは、対象となる患者の条件、前治療、後治療が異なります。生存期間などの数字を、試験の結果として読まないでください。",
  "治療の適応の判断は簡略化しています。国内の承認・保険適用の条件は別に管理していますが、未確認です。",
  "医師の説明や登場人物の言葉は、あらかじめ用意した文章の組み合わせです。ゲームの中で生成AIは使っていません。"
];
function SourcesScreen() {
  const { go, game } = useGame();
  const [open, setOpen] = reactExports.useState(null);
  const all = reactExports.useMemo(() => [
    ...MEDICAL_DATA_LIST.map((d) => ({ id: d.id, name: d.endpoint, value: `${d.value} ${d.unit}`, source: d.source, note: d.limitations, status: d.status })),
    ...MEDICAL_TABLE_LIST.map((t2) => ({ id: t2.id, name: t2.description, value: "表", source: t2.source, note: t2.limitations, status: t2.status })),
    ...Object.values(APPROVAL_RECORDS).map((a) => ({ id: a.id, name: `承認・保険適用の条件：${a.drugsOrProcedure}`, value: "", source: a.source, note: a.toConfirm, status: a.status })),
    ...Object.values(SOCIAL_SECURITY_RULES).map((r2) => ({ id: r2.id, name: r2.title, value: "", source: r2.source ?? r2.sourceCandidate, note: r2.note, status: r2.status }))
  ], []);
  const counts = GROUPS.map((g) => all.filter((d) => g.match(d.status)).length);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "mx-auto max-w-2xl px-4 py-10 sm:px-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mb-2 text-2xl font-light", children: "医学的な出典・仕様の限界" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mb-8 text-[13px] text-ink-400", children: [
      VERSION_LABEL,
      "　データ版 ",
      MEDICAL_DATA_VERSION,
      "　制度の基準年 ",
      BASE_YEAR
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "mb-8 rounded-lg border border-dawn-600/50 bg-dawn-600/10 p-4 text-base leading-[1.75] text-ink-100", role: "note", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: "医学的な検証は完了していません。" }),
      "このゲームの数値の多くは、仮の値や、ゲームのしくみとして置いた未検証の仮定です。 医学的な知見をもとに作っていますが、個人の病状、治療効果、生存期間を予測するものではありません。"
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mb-2 text-lg", children: "使っているデータの内訳" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mb-3 text-[14px] leading-relaxed text-ink-400", children: "ゲーム内の医学的な数値・表・条件を、確認の状態ごとに分けています。押すと一覧が開きます。" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2", children: GROUPS.map((g, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "flex min-h-[48px] w-full items-center justify-between gap-3 rounded-lg border border-ink-700 px-4 py-2 text-left text-[15px]", onClick: () => setOpen(open === g.key ? null : g.key), "aria-expanded": open === g.key, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: g.label }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: `num shrink-0 ${g.tone}`, children: [
            counts[i],
            "件"
          ] })
        ] }),
        open === g.key && /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "mt-2 space-y-2 border-l border-ink-700 pl-3 text-[13px] leading-relaxed", children: all.filter((d) => g.match(d.status)).map((d) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "break-words", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-ink-100", children: [
            d.name,
            d.value && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "num text-ink-400", children: [
              "（",
              d.value,
              "）"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-ink-400", children: [
            "出典：",
            d.source ?? "なし（未確認）"
          ] }),
          d.note && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-ink-400", children: [
            "注意：",
            d.note
          ] })
        ] }, d.id)) })
      ] }, g.key)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mb-2 text-lg", children: "結果を照合した医学文献" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mb-3 text-[15px] leading-[1.75] text-ink-300", children: "ゲーム内で患者を多数シミュレーションし、その結果を以下の文献の値と比べています（一部の項目のみ）。文献の数値を内部の値にそのまま入れることはしていません。 文献の特定（PMID・DOI）は確認済みですが、数値の照合は一部の項目だけです。" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2 text-[14px] leading-relaxed", children: CALIBRATION_SOURCES.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "break-words", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-ink-100", children: c.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "num text-ink-400", children: [
          c.pmid ? `PMID ${c.pmid}` : c.doi ? `DOI ${c.doi}` : c.url ?? "",
          c.valueCheck.startsWith("未照合") ? "　数値は未照合" : "　数値を一部照合"
        ] })
      ] }, c.id)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mb-2 text-lg", children: "公的な資料（制度・統計）" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2 text-[14px] leading-relaxed", children: PUBLIC_SOURCES.map((p2) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-ink-100", children: p2.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-ink-400", children: p2.use })
      ] }, p2.name)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mb-2 text-lg", children: "未実装の仕様（ゲームに登場しないもの）" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mb-3 text-[15px] leading-[1.75] text-ink-300", children: [
        NOT_ALL_TREATMENTS,
        "主なものは次のとおりです（すべてではありません）。"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2 text-[15px] leading-[1.75] text-ink-300", children: UNIMPLEMENTED.map((l2, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": true, className: "text-dawn-400", children: "・" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: l2 })
      ] }, i)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mb-2 text-lg", children: "医療費・社会保障制度について" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2 text-[15px] leading-[1.75] text-ink-300", children: SOCIAL_LIMITS.map((l2, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": true, className: "text-dawn-400", children: "・" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: l2 })
      ] }, i)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mb-2 text-lg", children: "モデルの限界" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2 text-[15px] leading-[1.75] text-ink-300", children: LIMITS.map((l2, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": true, className: "text-dawn-400", children: "・" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: l2 })
      ] }, i)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3 sm:flex-row", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn btn-ghost min-h-[52px] flex-1", onClick: () => go("title"), children: "タイトルへ戻る" }),
      game && !game.death && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn btn-ghost min-h-[52px] flex-1", onClick: () => go("game"), children: "プレイに戻る" })
    ] })
  ] });
}
const DEV_SETTINGS = false;
const CANCERS = [
  { id: "prostate", name: "前立腺がん", ready: true },
  { id: "lung", name: "肺がん", ready: false },
  { id: "breast", name: "乳がん", ready: false },
  { id: "colorectal", name: "大腸がん", ready: false },
  { id: "stomach", name: "胃がん", ready: false },
  { id: "pancreas", name: "膵がん", ready: false }
];
function ModeScreen() {
  const { start, go } = useGame();
  const [mode, setMode] = reactExports.useState(null);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "mx-auto max-w-3xl px-5 py-10", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "mb-6 text-sm text-ink-400 hover:text-ink-200", onClick: () => go("title"), children: "← 戻る" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mb-6 text-2xl font-light", children: "モードを選ぶ" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-3 sm:grid-cols-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ModeCard, { active: mode === "random", title: "ランダム", body: "がん患者集団を参考に、患者が無作為に生成されます。診断の前の日常から始まります。※初期版は前立腺がん患者集団内での生成です。", onClick: () => setMode("random") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(ModeCard, { active: mode === "cancerSelect", title: "がん種を選ぶ", body: "体験したいがんの種類を選びます。患者の背景はランダムで、診断の前から始まります。", onClick: () => setMode("cancerSelect") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(ModeCard, { active: mode === "postDiagnosis", title: "診断後から", body: "診断時の年齢と病期を選んで、診断を告げられる日から始めます。そのほかの背景は自動で決まります。", onClick: () => setMode("postDiagnosis") })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8", children: [
      mode === "random" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "panel p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mb-4 text-sm text-ink-300", children: "誰の人生になるかは、始めてみるまで分かりません。" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn btn-primary min-h-[52px] w-full sm:w-auto sm:px-10", onClick: () => start({ mode: "random" }), children: "人生を始める" })
      ] }),
      mode === "cancerSelect" && /* @__PURE__ */ jsxRuntimeExports.jsx(CancerSelect, { onStart: () => start({ mode: "cancerSelect" }) }),
      mode === "postDiagnosis" && /* @__PURE__ */ jsxRuntimeExports.jsx(PostDxForm, {})
    ] })
  ] });
}
function ModeCard({ title: title2, body, active: active2, onClick }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick, className: `min-h-[120px] rounded-xl border p-4 text-left transition-colors ${active2 ? "border-dawn-500 bg-ink-850" : "border-ink-700 bg-ink-900 hover:border-ink-600"}`, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-2 font-semibold", children: title2 }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs leading-relaxed text-ink-300", children: body })
  ] });
}
function CancerSelect({ onStart }) {
  const [sel2, setSel] = reactExports.useState("prostate");
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "panel p-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-4 grid grid-cols-2 gap-2 sm:grid-cols-3", children: CANCERS.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        disabled: !c.ready,
        onClick: () => setSel(c.id),
        className: `min-h-[48px] rounded-lg border px-3 text-sm ${!c.ready ? "cursor-not-allowed border-ink-800 text-ink-600" : sel2 === c.id ? "border-dawn-500 text-ink-100" : "border-ink-600 text-ink-200"}`,
        children: [
          c.name,
          !c.ready && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-1 text-[10px]", children: "準備中" })
        ]
      },
      c.id
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn btn-primary min-h-[52px] w-full sm:w-auto sm:px-10", onClick: onStart, children: "この人生を始める" })
  ] });
}
const sel = "min-h-[44px] w-full rounded-lg border border-ink-600 bg-ink-850 px-3 text-sm text-ink-100";
function PostDxForm() {
  const { start } = useGame();
  const [age2, setAge] = reactExports.useState("");
  const [stage, setStage] = reactExports.useState("");
  const [detail, setDetail] = reactExports.useState(false);
  const [risk, setRisk] = reactExports.useState("");
  const [gg2, setGg] = reactExports.useState("");
  const [brca, setBrca] = reactExports.useState("unknown");
  const [ecog2, setEcog] = reactExports.useState("");
  const [family, setFamily] = reactExports.useState("auto");
  const [seed, setSeed] = reactExports.useState("");
  const go = () => {
    const ageN = age2 ? Number(age2) : void 0;
    const sg2 = stage || void 0;
    start({
      mode: "postDiagnosis",
      patientSeed: void 0,
      setup: { age: ageN, stageGroup: sg2, family: "auto", brca: "unknown" }
    });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "panel space-y-5 p-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "rounded-lg border border-dawn-600/50 bg-dawn-600/10 p-3 text-[14px] leading-relaxed text-ink-100", role: "note", children: POSTDX_NOTE }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs leading-relaxed text-ink-400", children: "選べるのは年齢と病期だけです。リスク分類、悪性度、PSA、遺伝子の変化、全身状態、転移の場所、家族構成、経済状況などは、選んだ条件と矛盾しない範囲で自動的に決まります。" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-4 sm:grid-cols-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "text-sm", children: [
        "診断時の年齢",
        /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { className: sel, value: age2, onChange: (e) => setAge(e.target.value), children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "おまかせ" }),
          Array.from({ length: 9 }, (_, i) => 50 + i * 5).map((a) => /* @__PURE__ */ jsxRuntimeExports.jsxs("option", { value: a, children: [
            a,
            "歳"
          ] }, a))
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "text-sm", children: [
        "がんの広がり（病期）",
        /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { className: sel, value: stage, onChange: (e) => setStage(e.target.value), children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "おまかせ" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "localized", children: "前立腺の中にとどまっている（限局性）" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "locallyAdvanced", children: "前立腺の外に少し広がっている（局所進行）" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "node", children: "近くのリンパ節に転移がある" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "metastatic", children: "骨など離れた場所に転移がある" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "text-sm", children: [
        "がんの種類",
        /* @__PURE__ */ jsxRuntimeExports.jsx("select", { className: sel, disabled: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "前立腺がん（腺がん）" }) })
      ] })
    ] }),
    DEV_SETTINGS,
    DEV_SETTINGS,
    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn btn-primary min-h-[52px] w-full sm:w-auto sm:px-10", onClick: go, children: "診断の日から始める" })
  ] });
}
const STATUS_LABEL$1 = { notTested: "未検査", pending: "結果待ち", indeterminate: "判定不能", notApplicable: "対象外", resulted: "結果あり" };
function row(key, label, f2, fmt) {
  if (f2.status !== "resulted" || f2.value === null) {
    const tone = f2.status === "pending" ? "pending" : f2.status === "indeterminate" ? "unknown" : f2.status === "notApplicable" ? "na" : "none";
    return { key, label, status: STATUS_LABEL$1[f2.status], text: STATUS_LABEL$1[f2.status], tone, note: f2.note };
  }
  const r2 = fmt(f2.value);
  return { key, label, status: STATUS_LABEL$1.resulted, ...r2, note: f2.note };
}
const gene = (v2, name) => v2 === "positive" ? { text: `陽性${name ? `（${name}）` : ""}`, tone: "positive" } : v2 === "negative" ? { text: "陰性", tone: "negative" } : { text: "意義不明の変化（VUS）", tone: "unknown" };
function findingRows(k2) {
  const f2 = k2.findings;
  const rows = [
    row("piRads", "MRI（PI-RADS）", f2.piRads, (v2) => ({ text: `PI-RADS ${v2}`, tone: "value" })),
    row("biopsy", "生検", f2.biopsy, (v2) => ({ text: `${formatGleason(v2.gleason)}（GG${v2.gg}）、${v2.cores}本中${v2.positiveCores}本陽性`, tone: "value" })),
    row("imaging", "画像（CT・骨シンチ）", f2.imaging, (v2) => ({
      text: `c${v2.cT}${v2.cN}${v2.m}${v2.boneLesions ? `、骨転移${v2.boneLesions}個` : ""}${v2.visceral ? "、内臓転移あり" : ""}`,
      tone: "value"
    })),
    { key: "risk", label: "リスク分類", status: k2.risk ? "結果あり" : k2.diagnosed ? "対象外" : "未評価", text: k2.risk ? riskLabel(k2.risk, k2.riskSub ?? null) : k2.diagnosed ? "対象外（リンパ節または遠隔転移あり）" : "未評価", tone: k2.risk ? "value" : k2.diagnosed ? "na" : "none" },
    row("chaarted", "CHAARTED（転移量）", f2.chaarted, (v2) => ({ text: v2 === "high" ? "High volume" : "Low volume", tone: "value" })),
    row("latitude", "LATITUDE（リスク）", f2.latitude, (v2) => ({ text: v2 === "high" ? "High risk" : "Low risk", tone: "value" })),
    row("pathology", "手術の病理（pTNM）", f2.pathology, (v2) => ({ text: `p${v2.pT}${v2.pN}、${formatGleason(v2.gleason)}（GG${v2.gg}）、断端${v2.margin === "positive" ? "陽性" : "陰性"}`, tone: "value" })),
    row("psaDoublingTime", "PSA倍加時間", f2.psaDoublingTime, (v2) => ({ text: `約${v2}か月`, tone: "value" })),
    row("testosterone", "テストステロン", f2.testosterone, (v2) => ({ text: `${v2} ng/dL`, tone: "value" })),
    row("hormoneStatus", "ホルモン療法への反応", f2.hormoneStatus, (v2) => ({ text: v2 === "resistant" ? "去勢抵抗性" : "感受性あり", tone: v2 === "resistant" ? "positive" : "value" })),
    row("response", "治療効果（PSA）", f2.response, (v2) => ({ text: { responding: "下がっている", stable: "横ばい", progressing: "上がっている" }[v2], tone: "value" })),
    row("radiographic", "画像での効果判定", f2.radiographic ?? { status: "notTested", value: null }, (v2) => ({ text: { response: "縮小", stable: "変化なし", progression: "進行" }[v2], tone: v2 === "progression" ? "positive" : "value" })),
    row("brca", "BRCA1/2", f2.brca, (v2) => gene(v2, f2.brca.note)),
    row("hrr", "その他のHRR遺伝子", f2.hrr, (v2) => gene(v2, f2.hrr.note)),
    row("msi", "MSI", f2.msi, (v2) => v2 === "msiHigh" ? { text: "MSI-High", tone: "positive" } : { text: "陰性（MSS）", tone: "negative" }),
    row("psma", "PSMA-PET", f2.psma, (v2) => v2 === "positive" ? { text: "集積あり", tone: "positive" } : { text: "集積なし", tone: "negative" }),
    row("ecog", "全身状態（PS）", f2.ecog, (v2) => ({ text: `PS ${v2}`, tone: "value" })),
    row("organ", "腎・肝・血液", f2.organ, (v2) => ({ text: `eGFR ${v2.egfr}、Hb ${v2.hb}${v2.astAltElevated ? "、肝酵素上昇" : ""}`, tone: "value" }))
  ];
  return rows;
}
function trueVsKnownRows(ax, k2) {
  const t2 = ax.trueTumor;
  const bx = k2.findings.biopsy.value;
  const path = k2.findings.pathology.value;
  const img = k2.findings.imaging.value;
  const cat = (c) => CATEGORY_LABEL[c];
  return [
    { item: "悪性度", truth: `${formatGleason(t2.gleason)}（GG${t2.gg}）`, known: [bx ? `生検 GG${bx.gg}` : "生検なし", path ? `手術標本 GG${path.gg}` : ""].filter(Boolean).join("／") },
    { item: "局所進展（T）", truth: t2.t, known: [img ? `臨床 ${img.cT}` : "未評価", path ? `病理 p${path.pT}` : ""].filter(Boolean).join("／") },
    { item: "所属リンパ節（N）", truth: t2.n ? "N1" : "N0", known: [img ? `画像 ${img.cN}` : "未評価", path ? `病理 p${path.pN}` : ""].filter(Boolean).join("／") },
    { item: "遠隔転移", truth: ax.metastatic.true ? `あり（骨${t2.boneLesions}個${t2.visceral ? "・内臓" : ""}）` : "なし", known: ax.metastatic.known ? "あり" : img ? "なし（画像）" : "未評価" },
    { item: "ホルモン感受性", truth: { naive: "ADT未施行", sensitive: "感受性", resistant: "去勢抵抗性" }[ax.hormone.true], known: { naive: "ADT未施行", sensitive: "感受性", resistant: "去勢抵抗性" }[ax.hormone.known] },
    { item: "再発", truth: ax.recurrence.true ? "あり" : "なし", known: ax.recurrence.known ? "あり" : "なし" },
    { item: "病態カテゴリ", truth: cat(ax.category.true), known: cat(ax.category.known) }
  ];
}
const PHASE_LABEL = {
  pre: "日常",
  workup: "検査中",
  deciding: "治療方針の検討",
  treatment: "治療中",
  post: "治療後の経過観察",
  surveillance: "経過観察中",
  remission: "安定期",
  progression: "治療継続中",
  terminal: "療養中",
  dead: ""
};
const WORK_LABEL = { working: "就労中", shortHours: "時短勤務", sickLeave: "休職中", retired: "退職", notWorking: "休業中" };
function getVisibleView(s) {
  var _a, _b, _c;
  const k2 = s.disease.known;
  const p2 = s.patient;
  const est = monthlyEstimate(s);
  const cur = s.treatment.current;
  return {
    dateLabel: formatDate(s.day),
    phaseLabel: PHASE_LABEL[s.phase],
    name: `${p2.familyName} ${p2.givenName}`,
    age: ageAt(p2.birthDay, ((_a = s.death) == null ? void 0 : _a.day) ?? s.day),
    region: p2.region,
    occupation: p2.occupation,
    workStatus: WORK_LABEL[p2.workStatus] ?? "",
    family: s.family.map((f2) => ({
      relation: RELATION_LABEL[f2.relation],
      name: f2.name,
      age: familyAge(f2, s.day),
      alive: f2.alive,
      job: f2.job,
      livesWith: f2.livesWith,
      note: f2.note
    })),
    savings: s.economy.savings,
    monthlyIncome: est.income,
    monthlyExpense: est.expense,
    lastMonthItems: (((_b = s.economy.lastMonth) == null ? void 0 : _b.items) ?? []).map((i) => ({ label: i.label, amount: i.amount })),
    econ: {
      stage: STAGE_LABEL[s.economy.stage ?? "stable"],
      alert: s.economy.stage === "hardship" || s.economy.stage === "shortage",
      loan: s.economy.loan ?? 0,
      loanFrom: (s.economy.loan ?? 0) > 0 ? s.economy.loanFrom ?? null : null,
      unpaid: s.economy.unpaid ?? 0,
      supports: s.economy.supportsNow ?? [],
      mswConsulted: !!((_c = s.economy.msw) == null ? void 0 : _c.consulted)
    },
    diagnosis: k2.diagnosed ? {
      name: "前立腺がん（腺がん）",
      stage: k2.stageLabel ?? "",
      tnm: `${k2.cT ?? ""}${k2.cN ?? ""}${k2.cM ?? ""}`,
      gleason: k2.gleason ?? "",
      risk: k2.risk && k2.cM !== "M1" ? riskLabel(k2.risk, k2.riskSub ?? null) : null,
      mets: k2.metsKnown.map((m2) => MET_LABEL[m2]),
      since: k2.diagnosisDay ? formatDate(k2.diagnosisDay) : ""
    } : null,
    workupNote: !k2.diagnosed && k2.workup ? "泌尿器科で精密検査中" : null,
    findings: k2.diagnosed || k2.workup ? findingRows(k2) : [],
    currentTreatment: cur ? { name: cur.name, detail: cur.detail, since: formatDate(cur.startDay) } : null,
    adt: s.treatment.adtActive,
    pastTreatments: s.treatment.history.filter((h) => h.endDay !== null).map((h) => h.name),
    symptoms: s.symptoms.filter((x2) => x2.startDay <= s.day).map((x2) => ({ name: x2.name, text: x2.lifeText })),
    nextVisit: s.nextVisit ? `${formatDate(s.nextVisit.day)}　${s.nextVisit.label}` : null,
    latestPsa: k2.psaHistory.length ? formatPsa(k2.psaHistory[k2.psaHistory.length - 1].value) : null,
    psaHistory: k2.psaHistory,
    dead: !!s.death,
    profile: {
      hobby: p2.hobby,
      personality: p2.personality,
      values: p2.values,
      dream: p2.dream,
      birth: formatDate(p2.birthDay),
      heightCm: p2.heightCm,
      weightKg: p2.weightKg,
      smoking: { never: "吸わない", former: "以前は吸っていた", current: "吸っている" }[p2.smoking],
      alcohol: { none: "飲まない", social: "付き合い程度", daily: "毎日飲む" }[p2.alcohol],
      exercise: { none: "ほとんどしない", some: "ときどき", regular: "習慣にしている" }[p2.exercise],
      comorbidities: p2.comorbidities,
      housing: { own: "持ち家", loan: "持ち家（ローン返済中）", rent: "賃貸" }[s.economy.housing],
      monthlySalary: p2.monthlySalary,
      monthlyPension: p2.monthlyPension
    }
  };
}
function ExplainModal() {
  const { explainOpen, closeExplain, prefs, setAutoExplain } = useGame();
  const ref = reactExports.useRef(null);
  reactExports.useEffect(() => {
    var _a;
    if (!explainOpen) return;
    (_a = ref.current) == null ? void 0 : _a.focus();
    const onKey = (e) => e.key === "Escape" && closeExplain();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [explainOpen, closeExplain]);
  if (!explainOpen) return null;
  const items = explainOpen.map((t2) => EXPLANATIONS[t2]).filter(Boolean);
  if (!items.length) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-50 flex items-end justify-center bg-black/60 sm:items-center sm:p-6", onClick: closeExplain, role: "presentation", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      role: "dialog",
      "aria-modal": "true",
      "aria-label": "医学の解説",
      onClick: (e) => e.stopPropagation(),
      className: "fadein max-h-[85vh] w-full overflow-y-auto rounded-t-2xl border border-sky-400/40 bg-ink-850 p-5 shadow-2xl sm:max-w-xl sm:rounded-2xl",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-3 flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] tracking-widest text-sky-300", children: "医学の解説" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-ink-400", children: "一般的な説明・監修前" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-6", children: items.map((x2) => /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mb-2 text-lg font-semibold text-ink-100", children: x2.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm leading-relaxed text-ink-200", children: x2.body }),
          (x2.merits || x2.demerits) && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 grid gap-3 sm:grid-cols-2", children: [
            x2.merits && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-sage-500/40 bg-sage-500/5 p-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-1 text-xs font-semibold text-sage-400", children: "よいところ" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "list-disc space-y-1 pl-4 text-[13px] leading-relaxed text-ink-200", children: x2.merits.map((m2) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: m2 }, m2)) })
            ] }),
            x2.demerits && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-rose-400/40 bg-rose-400/5 p-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-1 text-xs font-semibold text-rose-400", children: "負担・注意すること" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "list-disc space-y-1 pl-4 text-[13px] leading-relaxed text-ink-200", children: x2.demerits.map((m2) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: m2 }, m2)) })
            ] })
          ] }),
          x2.notes && /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "mt-3 space-y-1 text-[13px] leading-relaxed text-ink-300", children: x2.notes.map((n2) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
            "・",
            n2
          ] }, n2)) })
        ] }, x2.title)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-5 text-[11px] leading-relaxed text-ink-400", children: "実際の治療や検査については、担当医から説明を受けてください。" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 flex flex-col gap-3 border-t border-ink-700 pt-4 sm:flex-row sm:items-center sm:justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex min-h-[44px] items-center gap-2 text-xs text-ink-300", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "checkbox", className: "h-5 w-5", checked: !prefs.autoExplain, onChange: (e) => setAutoExplain(!e.target.checked) }),
            "今後は自動で表示しない（「解説」ボタンからはいつでも見られます）"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { ref, className: "btn btn-primary min-h-[48px] px-8", onClick: closeExplain, children: "閉じる" })
        ] })
      ]
    }
  ) });
}
function ExplainButton({ topics, label = "解説", className = "" }) {
  const open = useGame((s) => s.openExplain);
  const valid = topics.filter((t2) => EXPLANATIONS[t2]);
  if (!valid.length) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "button",
    {
      onClick: (e) => {
        e.stopPropagation();
        open(valid);
      },
      className: `inline-flex min-h-[32px] items-center rounded-md border border-sky-400/40 px-2.5 text-xs text-sky-300 hover:bg-sky-400/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 ${className}`,
      children: label
    }
  );
}
const GROUP_LABEL = {
  treatment: "治療の選択肢",
  consult: "すぐに決めずに相談する",
  decline: "積極的な治療を受けない"
};
const GROUP_ORDER = ["treatment", "consult", "decline"];
function DoctorTalk({ pending, onAsk }) {
  const t2 = pending.talk;
  if (!t2) return null;
  const remaining = t2.questions.filter((q2) => !t2.asked.includes(q2.id));
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4 space-y-3", "data-testid": "doctor-talk", children: [
    t2.sections.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-2 text-[13px] text-ink-400", children: "主治医の説明（見出しを押すと開きます）" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-1", children: t2.sections.map((sec2, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("details", { open: i === 0 && !sec2.repeat, className: "group border-l-2 border-ink-600 py-1 pl-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("summary", { className: "cursor-pointer select-none text-[15px] text-ink-100 marker:text-ink-500", children: [
          sec2.heading,
          sec2.repeat && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-2 text-[11px] text-ink-400", children: "（前回の説明の要点）" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 whitespace-pre-line text-base leading-[1.75] text-ink-200", children: sec2.body })
      ] }, `${pending.pendingId}-${i}`)) })
    ] }),
    t2.asked.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", "aria-live": "polite", children: t2.asked.map((id2) => {
      const q2 = t2.questions.find((x2) => x2.id === id2);
      if (!q2) return null;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-dawn-500/20 px-3 py-2 text-sm text-ink-100", children: q2.label }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-fit max-w-[92%] whitespace-pre-line rounded-2xl rounded-bl-sm border border-ink-700 bg-ink-800 px-3 py-2 text-sm leading-relaxed text-ink-200", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mr-1 text-[11px] text-ink-400", children: "主治医" }),
          q2.answer
        ] })
      ] }, id2);
    }) }),
    remaining.length > 0 && onAsk && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-testid": "question-area", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-1 text-xs text-ink-300", children: "医師に質問する（任意・時間は進みません）" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: remaining.map((q2) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          "data-testid": "question-button",
          onClick: () => onAsk(pending.pendingId, q2.id),
          className: "min-h-[40px] rounded-full border border-ink-600 bg-ink-800 px-3 py-1.5 text-left text-[13px] text-ink-200 hover:border-dawn-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-dawn-400",
          children: q2.label
        },
        q2.id
      )) })
    ] })
  ] });
}
function ChoiceCard({ pending, onChoose, onAsk }) {
  const grouped = pending.choices.some((c) => c.group);
  const topics = (pending.topics ?? []).filter((t2) => EXPLANATIONS[t2]);
  const row2 = (c) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-stretch gap-2", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        "data-testid": "choice-button",
        onClick: () => onChoose(pending.pendingId, c.id),
        className: "min-h-[52px] w-full flex-1 rounded-lg border border-ink-600 bg-ink-800 px-4 py-3 text-left transition-colors hover:border-dawn-500 hover:bg-ink-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-dawn-400 active:bg-ink-700",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block text-base text-ink-100", children: c.label }),
          c.detail && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mt-1 block text-[14px] leading-[1.6] text-ink-400", children: c.detail })
        ]
      }
    ),
    c.topic && EXPLANATIONS[c.topic] && /* @__PURE__ */ jsxRuntimeExports.jsx(ExplainButton, { topics: [c.topic], label: c.group === "treatment" ? "よい点と負担" : "詳しく", className: "min-w-[64px] shrink-0 justify-center whitespace-normal text-center leading-tight" })
  ] }, c.id);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "fadein rounded-xl border border-dawn-500/60 bg-ink-850 p-4 shadow-2xl shadow-black/50 sm:p-5", role: "dialog", "aria-labelledby": "choice-title", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-1 text-[11px] tracking-widest text-dawn-400 num", children: [
      formatDate(pending.day),
      "　時間を止めています"
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-2 flex items-start justify-between gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { id: "choice-title", className: "text-lg font-semibold text-ink-100", children: pending.title }),
      topics.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(ExplainButton, { topics, label: "解説を読む", className: "shrink-0" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mb-4 whitespace-pre-line text-base leading-[1.75] text-ink-200", children: pending.text }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(DoctorTalk, { pending, onAsk }),
    grouped ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: GROUP_ORDER.map((g) => {
      const cs = pending.choices.filter((c) => (c.group ?? "treatment") === g);
      if (!cs.length) return null;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("fieldset", { "data-testid": `choice-group-${g}`, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("legend", { className: "mb-2 text-[13px] text-ink-400", children: GROUP_LABEL[g] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-2", children: cs.map(row2) })
      ] }, g);
    }) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-2", children: pending.choices.map(row2) })
  ] });
}
function isConsultation(p2, firstDecision) {
  if (!p2) return false;
  if (p2.eventId === "dx_explanation") return true;
  if (p2.eventId === "tx_select" || p2.eventId === "second_opinion_result") return firstDecision;
  return false;
}
const TIER_LABEL = {
  standard: "標準治療",
  none: "治療を受けない選択",
  consult: "相談する",
  nonstandard: "非標準治療"
};
const TIER_ORDER = ["standard", "consult", "none", "nonstandard"];
function splitText(text) {
  const blocks = [];
  const notes = [];
  let inNote = false;
  for (const raw of text.split("\n")) {
    const line = raw.trim();
    if (!line) continue;
    if (line.startsWith("※")) {
      inNote = true;
      notes.push(line);
      continue;
    }
    if (inNote && line.startsWith("・")) {
      notes.push(line);
      continue;
    }
    inNote = false;
    if (/^（.*）$/.test(line)) blocks.push({ kind: "voice", text: line });
    else if (line.startsWith("「")) blocks.push({ kind: "doctor", text: line.replace(/^「|」$/g, "") });
    else blocks.push({ kind: "narration", text: line });
  }
  return { blocks, notes };
}
function buildPages(p2) {
  var _a, _b;
  const { blocks: intro, notes } = splitText(p2.text);
  const secs = ((_a = p2.talk) == null ? void 0 : _a.sections) ?? [];
  const doc = (h) => secs.filter((x2) => x2.heading === h).map((x2) => ({ kind: "doctor", heading: x2.heading, text: x2.body, repeat: x2.repeat }));
  if (p2.eventId === "tx_select") {
    const used2 = /* @__PURE__ */ new Set(["今の病状", "治療の目的", "治療の選択肢と、よい点・負担", "仕事や日常生活への影響", "治療をしなかった場合", "今後の見通しと、分からないこと"]);
    const rest = secs.filter((x2) => !used2.has(x2.heading)).map((x2) => ({ kind: "doctor", heading: x2.heading, text: x2.body, repeat: x2.repeat }));
    return {
      notes,
      pages: [
        { step: "病状と治療の目的", blocks: [...intro, ...doc("今の病状"), ...doc("治療の目的"), ...rest] },
        { step: "治療法の比較", blocks: [{ kind: "cards" }] },
        { step: "選ぶ前に知っておくこと", blocks: [...doc("仕事や日常生活への影響"), ...doc("治療をしなかった場合"), ...doc("今後の見通しと、分からないこと")] },
        { step: "質問と決定", blocks: [{ kind: "decide" }] }
      ].filter((pg2) => pg2.blocks.length > 0)
    };
  }
  const pages = [];
  const sBlocks = secs.map((x2) => ({ kind: "doctor", heading: x2.heading, text: x2.body, repeat: x2.repeat }));
  pages.push({ step: p2.eventId === "second_opinion_result" ? "別の医師の見立て" : "告知", blocks: [...intro, ...sBlocks.slice(0, 1)] });
  for (const b of sBlocks.slice(1)) pages.push({ step: b.heading ?? "説明", blocks: [b] });
  pages.push({ step: ((_b = p2.talk) == null ? void 0 : _b.questions.length) ? "質問" : "確認", blocks: [{ kind: "decide" }] });
  return { pages, notes };
}
function Speaker({ name }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-1 text-[13px] font-semibold tracking-wide text-ink-300", children: name });
}
function DoctorBlock({ b, speaker }) {
  if (b.repeat) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("details", { className: "border-l-2 border-ink-600 pl-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("summary", { className: "cursor-pointer select-none py-1 text-[15px] text-ink-300", children: [
        b.heading,
        "（前回の説明の要点）"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 whitespace-pre-line text-base leading-[1.75] text-ink-200", children: b.text })
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "border-l-2 border-ink-500 pl-4", children: [
    b.heading ? /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mb-1 text-[17px] font-semibold leading-snug text-ink-100", children: b.heading }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Speaker, { name: speaker }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "whitespace-pre-line text-base leading-[1.75] text-ink-200", children: b.heading ? b.text : `「${b.text}」` })
  ] });
}
function CardView({ c, label, onMore, open }) {
  const burden = c.sideEffects ? c.burdens.find((b) => !/副作用/.test(b)) ?? "" : c.burdens[0] ?? "";
  const restBurdens = c.burdens.filter((b) => b !== burden);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("article", { className: `rounded-xl border bg-ink-900 p-4 ${c.tier === "nonstandard" ? "border-rose-400/50" : "border-ink-700"}`, "data-testid": "treatment-card", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-2 flex flex-wrap items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `rounded px-2 py-0.5 text-[12px] ${c.tier === "standard" ? "bg-sage-500/15 text-sage-400" : c.tier === "nonstandard" ? "bg-rose-400/15 text-rose-400" : "bg-ink-700 text-ink-300"}`, children: TIER_LABEL[c.tier] }),
      c.preferred && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "rounded bg-dawn-500/15 px-2 py-0.5 text-[12px] text-dawn-400", children: "主治医のおすすめ" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-[17px] font-semibold leading-snug text-ink-100", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-[15px] leading-[1.7] text-ink-300", children: c.summary }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("dl", { className: "mt-3 space-y-2 text-[15px] leading-[1.7]", children: [
      c.merits.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("dt", { className: "text-[13px] text-sage-400", children: "利点" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("dd", { className: "text-ink-200", children: c.merits[0] })
      ] }),
      burden && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("dt", { className: "text-[13px] text-rose-400", children: "負担" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("dd", { className: "text-ink-200", children: burden })
      ] }),
      c.sideEffects && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("dt", { className: "text-[13px] text-ink-400", children: "代表的な副作用" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("dd", { className: "text-ink-200", children: c.sideEffects })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: onMore, "aria-expanded": open, className: "mt-3 min-h-[44px] w-full rounded-lg border border-ink-600 text-[15px] text-ink-200 hover:bg-ink-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-dawn-400", children: open ? "閉じる" : "詳しく話を聞く" }),
    open && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 space-y-3 border-t border-ink-700 pt-3 text-[15px] leading-[1.75] text-ink-200", "data-testid": "card-more", children: [
      c.more && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "whitespace-pre-line", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mr-1 text-[13px] text-ink-400", children: "主治医" }),
        c.more
      ] }),
      c.merits.length > 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[13px] text-sage-400", children: "ほかの利点" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "list-disc pl-5", children: c.merits.slice(1).map((m2) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: m2 }, m2)) })
      ] }),
      restBurdens.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[13px] text-rose-400", children: burden ? "ほかの負担" : "負担" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "list-disc pl-5", children: restBurdens.map((m2) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: m2 }, m2)) })
      ] }),
      c.notes.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[13px] text-ink-400", children: "注意すること" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "list-disc pl-5", children: c.notes.map((m2) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: m2 }, m2)) })
      ] })
    ] })
  ] });
}
function ConsultScreen({ pending, header, onChoose, onAsk }) {
  var _a;
  const { pages, notes } = reactExports.useMemo(() => buildPages(pending), [pending.pendingId, pending.text, (_a = pending.talk) == null ? void 0 : _a.sections]);
  const [i, setI] = reactExports.useState(0);
  const [openCard, setOpenCard] = reactExports.useState(null);
  const [picked, setPicked] = reactExports.useState(null);
  reactExports.useEffect(() => {
    setI(0);
    setPicked(null);
    setOpenCard(null);
  }, [pending.pendingId]);
  reactExports.useEffect(() => {
    var _a2;
    (_a2 = window.scrollTo) == null ? void 0 : _a2.call(window, { top: 0 });
  }, [i]);
  const page = pages[Math.min(i, pages.length - 1)];
  const last = i >= pages.length - 1;
  const speaker = pending.eventId === "second_opinion_result" ? "セカンドオピニオンの医師" : "主治医";
  const ack = pending.choices.length === 1 ? pending.choices[0] : null;
  const talk = pending.talk;
  const remaining = talk ? talk.questions.filter((q2) => !talk.asked.includes(q2.id)) : [];
  const withCards = pending.choices.filter((c) => c.card);
  const topics = (pending.topics ?? []).filter((t2) => EXPLANATIONS[t2]);
  const pickedChoice = pending.choices.find((c) => c.id === picked);
  const renderBlock = (b, k2) => {
    switch (b.kind) {
      case "narration":
        return /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "whitespace-pre-line text-base leading-[1.8] text-ink-300", children: b.text }, k2);
      case "voice":
        return /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[15px] leading-[1.75] text-ink-400", children: b.text }, k2);
      case "doctor":
        return /* @__PURE__ */ jsxRuntimeExports.jsx(DoctorBlock, { b, speaker }, k2);
      case "cards":
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-base leading-[1.75] text-ink-300", children: [
            "選べる治療法を一つずつ説明します。どれが正しいということはありません。",
            "\n",
            "適応は今の病状・年齢・体の状態から判断しています。"
          ] }),
          withCards.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(CardView, { c: c.card, label: c.label, open: openCard === c.id, onMore: () => setOpenCard(openCard === c.id ? null : c.id) }, c.id)),
          notes.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("details", { className: "pt-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("summary", { className: "cursor-pointer select-none py-2 text-[15px] text-ink-300", children: "選択肢の絞り込みと、対象外とした治療について" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-1 text-[15px] leading-[1.7] text-ink-300", children: notes.map((n2) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: n2 }, n2)) })
          ] })
        ] }, k2);
      case "decide":
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
          talk && talk.questions.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-[17px] font-semibold text-ink-100", children: "医師に聞いてみる" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mb-3 text-[14px] text-ink-400", children: "気になるものだけ選んでください。すべて読む必要はありません。" }),
            talk.asked.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-3 space-y-3", "aria-live": "polite", children: talk.asked.map((id2) => {
              const q2 = talk.questions.find((x2) => x2.id === id2);
              if (!q2) return null;
              return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-ink-700 px-4 py-2 text-[15px] leading-[1.6] text-ink-100", children: q2.label }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-[94%]", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Speaker, { name: speaker }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "whitespace-pre-line text-base leading-[1.75] text-ink-200", children: q2.answer })
                ] })
              ] }, id2);
            }) }),
            remaining.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", "data-testid": "question-area", children: remaining.map((q2) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                "data-testid": "question-button",
                onClick: () => onAsk(pending.pendingId, q2.id),
                className: "min-h-[44px] rounded-full border border-ink-600 px-4 py-2 text-left text-[15px] text-ink-200 hover:bg-ink-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-dawn-400",
                children: q2.label
              },
              q2.id
            )) })
          ] }),
          !ack && /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mb-1 text-[17px] font-semibold text-ink-100", children: "方針を選ぶ" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mb-3 text-[14px] text-ink-400", children: "選んだあと、下の「この方針に決める」で確定します。" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: TIER_ORDER.map((tier) => {
              const cs = pending.choices.filter((c) => {
                var _a2;
                return (((_a2 = c.card) == null ? void 0 : _a2.tier) ?? "standard") === tier;
              });
              if (!cs.length) return null;
              return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-testid": `decide-${tier}`, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `mb-2 text-[13px] ${tier === "nonstandard" ? "text-rose-400" : "text-ink-400"}`, children: [
                  TIER_LABEL[tier],
                  tier === "nonstandard" ? "（効果が確かめられていない）" : ""
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: cs.map((c) => {
                  var _a2;
                  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "button",
                    {
                      "data-testid": "choice-button",
                      onClick: () => setPicked(c.id),
                      "aria-pressed": picked === c.id,
                      className: `flex min-h-[52px] w-full items-center justify-between gap-2 rounded-lg border px-4 py-3 text-left text-[15px] leading-snug focus:outline-none focus-visible:ring-2 focus-visible:ring-dawn-400 ${picked === c.id ? "border-dawn-500 bg-dawn-500/10 text-ink-100" : "border-ink-600 text-ink-200 hover:bg-ink-800"}`,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: c.label }),
                        ((_a2 = c.card) == null ? void 0 : _a2.preferred) && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "shrink-0 text-[12px] text-dawn-400", children: "おすすめ" })
                      ]
                    },
                    c.id
                  );
                }) })
              ] }, tier);
            }) })
          ] })
        ] }, k2);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen pb-[calc(88px+env(safe-area-inset-bottom))]", "data-testid": "consult-screen", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "sticky top-0 z-20 border-b border-ink-800 bg-ink-950/95 backdrop-blur", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto flex max-w-2xl items-center justify-between gap-3 px-4 py-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 text-[13px] text-ink-300", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "num text-ink-200", children: formatDate(pending.day) }),
          "　",
          header.name,
          "　",
          header.age,
          "歳"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "shrink-0 rounded-full border border-dawn-500/60 px-2.5 py-0.5 text-[12px] text-dawn-400", "aria-label": "診察中。時間は止まっています", children: "診察中" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-2xl px-4 pb-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1", "aria-hidden": true, children: pages.map((_, k2) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `h-1 flex-1 rounded-full ${k2 <= i ? "bg-ink-300" : "bg-ink-700"}` }, k2)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-1 flex items-baseline justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-[13px] text-ink-300", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "num", children: [
              i + 1,
              "/",
              pages.length
            ] }),
            "　",
            page.step
          ] }),
          topics.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(ExplainButton, { topics, label: "用語の解説" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "mx-auto max-w-2xl space-y-5 px-4 pt-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-semibold leading-snug text-ink-100", children: pending.title }),
      page.blocks.map(renderBlock),
      last && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "border-t border-ink-800 pt-3 text-[12px] leading-relaxed text-ink-400", "data-testid": "consult-note", children: CONSULT_NOTE })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { className: "fixed inset-x-0 bottom-0 z-30 border-t border-ink-800 bg-ink-950/95 backdrop-blur", "aria-label": "診察の進行", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto flex max-w-2xl gap-2 px-4 pb-[calc(12px+env(safe-area-inset-bottom))] pt-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn btn-ghost min-w-[96px]", onClick: () => setI(Math.max(0, i - 1)), disabled: i === 0, "aria-label": "前の説明に戻る", children: "← 戻る" }),
      !last && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn btn-primary flex-1 text-base", onClick: () => setI(i + 1), "data-testid": "consult-next", children: "次へ" }),
      last && ack && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn btn-primary flex-1 whitespace-normal py-2 text-[15px] leading-snug", "data-testid": "choice-button", onClick: () => onChoose(pending.pendingId, ack.id), children: ack.label }),
      last && !ack && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          className: "btn btn-primary flex-1 whitespace-normal text-base disabled:opacity-40",
          disabled: !pickedChoice,
          "data-testid": "consult-decide",
          onClick: () => pickedChoice && onChoose(pending.pendingId, pickedChoice.id),
          children: pickedChoice ? "この方針に決める" : "方針を選んでください"
        }
      )
    ] }) })
  ] });
}
const DOT = {
  diagnosis: "bg-dawn-400",
  exam: "bg-sky-400",
  treatmentChoice: "bg-dawn-400",
  treatmentStart: "bg-dawn-500",
  adverse: "bg-rose-400",
  symptom: "bg-rose-400",
  recurrence: "bg-rose-400",
  metastasis: "bg-rose-400",
  family: "bg-sage-400",
  hobby: "bg-sage-500",
  daily: "bg-ink-400",
  work: "bg-ink-300",
  economy: "bg-yellow-300",
  info: "bg-violet-300",
  alternative: "bg-violet-400",
  palliative: "bg-teal-300",
  terminal: "bg-ink-300",
  death: "bg-ink-200",
  aging: "bg-ink-400"
};
function LogView({ log, newestFirst = true, max = 120 }) {
  const items = (newestFirst ? [...log].reverse() : log).slice(0, max);
  const top = reactExports.useRef(null);
  reactExports.useEffect(() => {
    var _a;
    (_a = top.current) == null ? void 0 : _a.scrollTo({ top: 0, behavior: "smooth" });
  }, [log.length]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("ol", { ref: top, className: "scroll-thin max-h-[60vh] space-y-3 overflow-y-auto pr-1 lg:max-h-[calc(100vh-260px)]", "aria-live": "polite", children: items.map((l2) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: `fadein flex gap-3 ${l2.important ? "" : "opacity-90"}`, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${DOT[l2.category] ?? "bg-ink-400"}` }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-baseline gap-x-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "num text-[11px] text-ink-400", children: formatDate(l2.day) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `text-sm ${l2.important ? "font-semibold text-ink-100" : "text-ink-200"}`, children: l2.title })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "whitespace-pre-line text-[13px] leading-relaxed text-ink-300", children: l2.text }),
      l2.decision && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-1 text-xs text-dawn-400", children: [
        "→ ",
        l2.decision
      ] }),
      l2.topics && /* @__PURE__ */ jsxRuntimeExports.jsx(ExplainButton, { topics: l2.topics, className: "mt-1" })
    ] })
  ] }, l2.id)) });
}
function Panel({ title: title2, children: children2, className = "", right }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: `panel p-4 ${className}`, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-3 flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "panel-title", children: title2 }),
      right
    ] }),
    children2
  ] });
}
function Row({ label, value, mono = false, tone }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-baseline justify-between gap-3 py-1 text-sm", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "shrink-0 text-ink-400", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `text-right ${mono ? "num" : ""} ${tone === "warn" ? "text-rose-400" : tone === "muted" ? "text-ink-400" : "text-ink-100"}`, children: value })
  ] });
}
const yen = (n2) => `${n2 < 0 ? "−" : ""}${Math.abs(Math.round(n2 / 1e3) * 1e3).toLocaleString("ja-JP")}円`;
const man = (n2) => `${n2 < 0 ? "−" : ""}${Math.abs(Math.round(n2 / 1e4)).toLocaleString("ja-JP")}万円`;
function DevDataBadge({ compact = false }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `rounded-md border border-dawn-600/50 bg-dawn-600/10 text-dawn-400 ${compact ? "px-2 py-0.5 text-[11px]" : "px-3 py-2 text-xs leading-relaxed"}`, role: "note", children: compact ? "β版・未検証の仮定を含むシミュレーション" : "β版です。医学的な知見に基づいていますが、数値の多くは未検証の仮定や仮の値で、医学的な検証は完了していません。" });
}
function GameScreen() {
  var _a;
  const { game, running, speed, tick, choose, ask, setRunning, setSpeed, save, quitToReview, go, skipTerminal, notice } = useGame();
  const { prefs, explainOpen, openExplain, markSeen, setAutoExplain } = useGame();
  const lastLogId = reactExports.useRef(0);
  reactExports.useEffect(() => {
    if (!running || !game || game.pending || game.death || explainOpen) return;
    const t2 = setInterval(tick, SPEED_MS[speed]);
    return () => clearInterval(t2);
  }, [running, speed, tick, game == null ? void 0 : game.pending, game == null ? void 0 : game.death, explainOpen]);
  reactExports.useEffect(() => {
    var _a2;
    if (!game) return;
    const fresh = game.log.filter((l2) => l2.id > lastLogId.current);
    lastLogId.current = game.log.length ? game.log[game.log.length - 1].id : 0;
    if (!prefs.autoExplain || explainOpen) return;
    const cands = [...((_a2 = game.pending) == null ? void 0 : _a2.topics) ?? [], ...fresh.flatMap((l2) => l2.topics ?? [])];
    const unseen = [...new Set(cands)].filter((t2) => EXPLANATIONS[t2] && !prefs.seenTopics.includes(t2)).slice(0, 3);
    if (unseen.length) {
      openExplain(unseen);
      markSeen(unseen);
    }
  }, [game == null ? void 0 : game.log.length, (_a = game == null ? void 0 : game.pending) == null ? void 0 : _a.pendingId]);
  const v2 = reactExports.useMemo(() => game ? getVisibleView(game) : null, [game]);
  const [sheet, setSheet] = reactExports.useState(null);
  const consultNow = !!game && isConsultation(game.pending, game.treatment.history.length === 0);
  reactExports.useEffect(() => {
    var _a2;
    (_a2 = window.scrollTo) == null ? void 0 : _a2.call(window, { top: 0 });
  }, [consultNow]);
  if (!game || !v2) return null;
  const consult = isConsultation(game.pending, game.treatment.history.length === 0);
  if (consult) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(ConsultScreen, { pending: game.pending, header: { name: v2.name, age: v2.age }, onChoose: choose, onAsk: ask });
  }
  const paused = !running || !!game.pending;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pb-[calc(76px+env(safe-area-inset-bottom))] lg:pb-[76px]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "sticky top-0 z-20 border-b border-ink-800 bg-ink-950/95 backdrop-blur", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto flex max-w-[1400px] items-baseline justify-between gap-3 px-4 py-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "num text-lg text-ink-100", "data-testid": "current-date", children: v2.dateLabel }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 truncate text-right text-[13px] text-ink-300", children: [
          v2.name,
          "　",
          v2.age,
          "歳　",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-ink-200", children: v2.phaseLabel })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(MobileSummary, { v: v2 })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto grid max-w-[1400px] gap-4 px-4 py-4 lg:grid-cols-[300px_minmax(0,1fr)_300px]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "order-1 space-y-4 lg:order-2", children: [
        game.pending && /* @__PURE__ */ jsxRuntimeExports.jsx(ChoiceCard, { pending: game.pending, onChoose: choose, onAsk: ask }),
        game.phase === "terminal" && !game.pending && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-2 sm:grid-cols-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn btn-ghost w-full text-sm", onClick: skipTerminal, children: "終末期の描写をスキップして最期まで進める" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn btn-ghost w-full text-sm", onClick: quitToReview, children: "最期の場面を見ずに、ここでプレイを終える" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Timeline, { log: game.log, onHistory: () => setSheet("history"), dim: !!game.pending })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("aside", { className: "order-2 hidden space-y-4 lg:order-1 lg:block", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ProfilePanel, { v: v2 }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(EconomyPanel, { v: v2 })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("aside", { className: "order-3 hidden space-y-4 lg:block", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(MedicalPanel, { v: v2 }),
        v2.findings.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(FindingsPanel, { v: v2 }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(SymptomPanel, { v: v2 }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(FamilyPanel, { v: v2 })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { className: "fixed inset-x-0 bottom-0 z-30 border-t border-ink-800 bg-ink-950/95 backdrop-blur", "aria-label": "時間と表示の操作", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto grid max-w-[1400px] grid-cols-[40px_repeat(4,minmax(0,1fr))_minmax(0,1.5fr)_40px] gap-1 px-2 pb-[calc(8px+env(safe-area-inset-bottom))] pt-2 sm:px-4 lg:grid-cols-[52px_repeat(4,minmax(0,1fr))_52px]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: `btn min-w-0 px-0 ${paused ? "btn-ghost" : "bg-ink-700"}`, onClick: () => setRunning(!running), "aria-label": running ? "一時停止" : "再生", disabled: !!game.pending, children: running && !game.pending ? "❚❚" : "▶" }),
      ["normal", "fast", "ultra"].map((sp) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          onClick: () => setSpeed(sp),
          disabled: !!game.pending,
          "aria-label": `速度：${sp === "normal" ? "通常" : sp === "fast" ? "高速" : "超高速"}`,
          className: `btn min-w-0 px-1 text-[13px] ${speed === sp && running && !game.pending ? "bg-dawn-500 font-semibold text-ink-950" : "btn-ghost"}`,
          children: sp === "normal" ? "通常" : sp === "fast" ? "高速" : "超高速"
        },
        sp
      )),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn btn-ghost min-w-0 px-1 text-[13px]", onClick: () => setSheet("history"), children: "履歴" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn btn-ghost min-w-0 px-1 text-[13px] lg:hidden", onClick: () => setSheet("patient"), children: "患者情報" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn btn-ghost min-w-0 px-0", onClick: () => setSheet("menu"), "aria-label": "メニュー", children: "≡" })
    ] }) }),
    sheet && /* @__PURE__ */ jsxRuntimeExports.jsxs(Sheet, { title: sheet === "history" ? "人生の記録（すべて）" : sheet === "patient" ? "患者情報" : "メニュー", onClose: () => setSheet(null), children: [
      sheet === "history" && /* @__PURE__ */ jsxRuntimeExports.jsx(LogView, { log: game.log, max: 2e3 }),
      sheet === "patient" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(MedicalPanel, { v: v2 }),
        v2.findings.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(FindingsPanel, { v: v2 }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(SymptomPanel, { v: v2 }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ProfilePanel, { v: v2 }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(EconomyPanel, { v: v2 }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(FamilyPanel, { v: v2 })
      ] }),
      sheet === "menu" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn btn-ghost", onClick: () => {
          save();
          setSheet(null);
        }, children: "保存する" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn btn-ghost", onClick: () => {
          save();
          go("title");
        }, children: "保存してタイトルへ" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn btn-ghost", onClick: quitToReview, children: "ここで終えて医学的振り返りを見る" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn btn-ghost", onClick: () => {
          save();
          setSheet(null);
          go("sources");
        }, children: "医学的な出典・仕様の限界" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn btn-ghost", onClick: () => {
          save();
          setSheet(null);
          go("help");
        }, children: "医療相談先" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex min-h-[44px] items-center gap-2 px-2 text-sm text-ink-300", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "checkbox", className: "h-5 w-5", checked: prefs.autoExplain, onChange: (e) => setAutoExplain(e.target.checked) }),
          "医学の解説を自動で表示する"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(DevDataBadge, { compact: true }),
        notice && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-dawn-400", children: notice })
      ] })
    ] })
  ] });
}
function Sheet({ title: title2, onClose, children: children2 }) {
  reactExports.useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-40 flex items-end bg-black/60 sm:items-center sm:justify-center", onClick: onClose, role: "presentation", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      role: "dialog",
      "aria-modal": "true",
      "aria-label": title2,
      onClick: (e) => e.stopPropagation(),
      className: "fadein flex max-h-[88vh] w-full flex-col rounded-t-2xl border-t border-ink-700 bg-ink-900 sm:max-w-xl sm:rounded-2xl sm:border",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between border-b border-ink-800 px-4 py-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-base font-semibold text-ink-100", children: title2 }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn btn-ghost min-w-[44px] px-3", onClick: onClose, "aria-label": "閉じる", children: "×" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-y-auto px-4 py-4", children: children2 })
      ]
    }
  ) });
}
function Timeline({ log, onHistory, dim }) {
  const RECENT = 8;
  const items = [...log].reverse().slice(0, RECENT);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "aria-live": "polite", className: dim ? "opacity-60" : "", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("ol", { className: "space-y-3", children: items.map((l2, idx) => {
      const current = idx === 0;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: current ? "fadein rounded-xl border border-ink-600 bg-ink-850 p-4" : "px-1 opacity-60", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-baseline gap-x-2", children: [
          current && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[12px] text-dawn-400", children: "いま" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "num text-[12px] text-ink-400", children: formatDate(l2.day) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: current ? `text-[17px] leading-snug ${l2.important ? "font-semibold" : ""} text-ink-100` : "text-[15px] text-ink-200", children: l2.title })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: `mt-1 whitespace-pre-line ${current ? "text-base leading-[1.75] text-ink-200" : "line-clamp-2 text-[14px] leading-[1.6] text-ink-300"}`, children: l2.text }),
        l2.decision && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: `mt-1 text-[14px] ${current ? "text-ink-100" : "text-ink-300"}`, children: [
          "→ ",
          l2.decision
        ] }),
        current && l2.topics && /* @__PURE__ */ jsxRuntimeExports.jsx(ExplainButton, { topics: l2.topics, className: "mt-2" })
      ] }, l2.id);
    }) }),
    log.length > RECENT && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "mt-3 min-h-[44px] w-full text-[14px] text-ink-400 underline", onClick: onHistory, children: [
      "これまでの記録をすべて見る（",
      log.length,
      "件）"
    ] })
  ] });
}
function MobileSummary({ v: v2 }) {
  var _a;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto grid max-w-[1400px] grid-cols-2 gap-x-4 px-4 pb-2 text-[13px] leading-[1.6] lg:hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "truncate", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-ink-400", children: "診断　" }),
      v2.diagnosis ? v2.diagnosis.stage : v2.workupNote ?? "—"
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "truncate", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-ink-400", children: "治療　" }),
      ((_a = v2.currentTreatment) == null ? void 0 : _a.name) ?? (v2.adt ? "ADT継続" : "—")
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `truncate ${v2.econ.alert ? "text-dawn-400" : ""}`, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-ink-400", children: "所持金　" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "num", children: man(v2.savings) }),
      v2.econ.alert && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-1 text-[12px]", children: v2.econ.stage === "お金が足りない" ? "（不足）" : "（苦しい）" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "truncate", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-ink-400", children: "次回　" }),
      v2.nextVisit ?? "—"
    ] })
  ] });
}
function ProfilePanel({ v: v2 }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Panel, { title: "プロフィール", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-2 text-lg", children: v2.name }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { label: "年齢", value: `${v2.age}歳`, mono: true }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { label: "居住地", value: v2.region }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { label: "職業", value: v2.occupation }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { label: "就労状況", value: v2.workStatus })
  ] });
}
function EconomyPanel({ v: v2 }) {
  const [open, setOpen] = reactExports.useState(false);
  const e = v2.econ;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Panel, { title: "家計", right: /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "text-[11px] text-ink-400 underline", onClick: () => setOpen(!open), children: open ? "閉じる" : "先月の内訳" }), children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { label: "経済状況", value: e.stage, tone: e.alert ? "warn" : void 0 }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { label: "所持金（貯蓄）", value: man(v2.savings), mono: true, tone: v2.savings <= 0 ? "warn" : void 0 }),
    e.loan > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { label: `借入残高${e.loanFrom ? `（${e.loanFrom}）` : ""}`, value: man(e.loan), mono: true }),
    e.unpaid > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { label: "未払い金", value: man(e.unpaid), mono: true, tone: "warn" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { label: "毎月の収入（先月）", value: yen(v2.monthlyIncome), mono: true }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { label: "毎月の支出（先月）", value: yen(v2.monthlyExpense), mono: true }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { label: "利用中の制度・支援", value: e.supports.length ? e.supports.join("・") : "なし" }),
    e.mswConsulted && /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { label: "医療ソーシャルワーカー", value: "相談済み" }),
    open && /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "mt-2 space-y-1 border-t border-ink-700 pt-2 text-xs", children: [
      v2.lastMonthItems.map((i, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex justify-between gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-ink-400", children: i.label }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "num", children: yen(i.amount) })
      ] }, idx)),
      /* @__PURE__ */ jsxRuntimeExports.jsx("li", { className: "pt-1 text-[10px] text-ink-400", children: "※医療費・社会保障の計算は簡略化したゲーム用の設定です" })
    ] })
  ] });
}
function MedicalPanel({ v: v2 }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Panel, { title: "病気と治療", children: [
    v2.diagnosis ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { label: "診断名", value: v2.diagnosis.name }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { label: "診断時病期", value: v2.diagnosis.stage }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { label: "TNM", value: v2.diagnosis.tnm, mono: true }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { label: "グリーソン", value: v2.diagnosis.gleason, mono: true }),
      v2.diagnosis.risk && /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { label: "リスク分類", value: v2.diagnosis.risk }),
      v2.diagnosis.mets.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { label: "判明している転移", value: v2.diagnosis.mets.join("・"), tone: "warn" }),
      v2.latestPsa && /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { label: "直近のPSA", value: `${v2.latestPsa} ng/mL`, mono: true })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-ink-400", children: v2.workupNote ?? "現在、病気の診断は受けていない。" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 border-t border-ink-700 pt-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { label: "現在の治療", value: v2.currentTreatment ? v2.currentTreatment.name : v2.adt ? "ADT（継続中）" : "なし" }),
      v2.currentTreatment && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-right text-xs text-ink-400", children: [
        v2.currentTreatment.detail,
        "　",
        v2.currentTreatment.since,
        "〜"
      ] }),
      v2.currentTreatment && v2.adt && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-right text-xs text-ink-400", children: "＋ADT継続中" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { label: "次回の予定", value: v2.nextVisit ?? "—" })
    ] })
  ] });
}
const TONE_CLASS = {
  none: "border-ink-600 text-ink-400",
  pending: "border-dawn-400/50 text-dawn-300",
  unknown: "border-dawn-400/50 text-dawn-300",
  na: "border-dashed border-ink-600 text-ink-500",
  negative: "border-sage-400/50 text-sage-300",
  positive: "border-rose-400/50 text-rose-300",
  value: "border-transparent text-ink-100"
};
function FindingsPanel({ v: v2 }) {
  const [all, setAll] = reactExports.useState(false);
  const shown = all ? v2.findings : v2.findings.filter((f2) => f2.tone !== "none" && f2.tone !== "na");
  const hiddenCount = v2.findings.length - shown.length;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Panel, { title: "検査の結果", right: /* @__PURE__ */ jsxRuntimeExports.jsx(ExplainButton, { topics: ["findings"], label: "表示の見方" }), children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "space-y-1", "data-testid": "findings-list", children: [
      shown.map((f2) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-baseline justify-between gap-3 text-sm", "data-testid": `finding-${f2.key}`, title: f2.note, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "shrink-0 text-ink-400", children: f2.label }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `rounded border px-1.5 text-right text-xs leading-5 ${TONE_CLASS[f2.tone]}`, children: f2.text })
      ] }, f2.key)),
      shown.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("li", { className: "text-sm text-ink-400", children: "まだ結果の出た検査はない。" })
    ] }),
    (hiddenCount > 0 || all) && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "mt-2 text-[11px] text-ink-400 underline", onClick: () => setAll(!all), children: all ? "結果のある項目だけ表示" : `未検査・対象外の項目も表示（${hiddenCount}件）` })
  ] });
}
function SymptomPanel({ v: v2 }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Panel, { title: "からだのこと", children: v2.symptoms.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-ink-400", children: "気になる症状は特にない。" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2", children: v2.symptoms.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm text-ink-100", children: s.name }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs leading-relaxed text-ink-400", children: s.text })
  ] }, s.name)) }) });
}
function FamilyPanel({ v: v2 }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Panel, { title: "家族・身近な人", children: [
    v2.family.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-ink-400", children: "身寄りはいない。" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-1", children: v2.family.map((f2, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: `flex items-baseline justify-between gap-2 text-sm ${f2.alive ? "" : "text-ink-400"}`, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
        f2.relation,
        "・",
        f2.name,
        !f2.alive && "（故人）",
        f2.livesWith && f2.alive && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-1 text-[10px] text-sage-400", children: "同居" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "num text-xs text-ink-400", children: [
        f2.alive ? `${f2.age}歳` : "",
        " ",
        f2.alive ? f2.job : ""
      ] })
    ] }, i)) })
  ] });
}
function buildLifeRecord(s) {
  var _a;
  const p2 = s.patient;
  const k2 = s.disease.known;
  const endDay = ((_a = s.death) == null ? void 0 : _a.day) ?? s.day;
  return {
    name: `${p2.familyName} ${p2.givenName}`,
    birth: formatDate(p2.birthDay),
    death: s.death ? formatDate(s.death.day) : null,
    ageAtDeath: s.death ? ageAt(p2.birthDay, s.death.day) : null,
    ageAtDx: k2.diagnosisDay ? ageAt(p2.birthDay, k2.diagnosisDay) : null,
    diagnosis: k2.diagnosed ? `前立腺がん（${k2.stageLabel}）` : null,
    survivalAfterDx: k2.diagnosisDay ? formatDuration(endDay - k2.diagnosisDay) : null,
    cause: s.death ? s.death.cause === "cancer" ? "前立腺がん" : `${s.death.detail}（がん以外の病気）` : null,
    treatments: s.treatment.history.map((t2) => ({
      name: `${t2.name}${t2.detail ? `（${t2.detail}）` : ""}`,
      period: `${formatDate(t2.startDay)}〜${t2.endDay ? formatDate(t2.endDay) : ""}`
    })),
    keyEvents: s.log.filter((l2) => l2.important && l2.category !== "death").slice(-40).map((l2) => ({ date: formatDate(l2.day), title: l2.title, text: l2.text })),
    memories: s.log.filter((l2) => l2.memory).map((l2) => ({ date: formatDate(l2.day), title: l2.title, text: l2.text.split("\n")[0] })),
    decisions: s.choices.map((c) => ({ date: formatDate(c.day), title: c.title, choice: c.label })),
    familyAtEnd: s.family.filter((f2) => f2.relation !== "friend").map((f2) => `${RELATION_LABEL[f2.relation]}・${f2.name}${f2.alive ? "" : "（先に他界）"}`)
  };
}
function EndingScreen() {
  const { game, go, replay } = useGame();
  const rec2 = reactExports.useMemo(() => game ? buildLifeRecord(game) : null, [game]);
  const [share, setShare] = reactExports.useState({ age: true, dx: true, memory: true });
  const [copied, setCopied] = reactExports.useState(false);
  if (!game || !rec2) return null;
  const memory = rec2.memories[rec2.memories.length - 1];
  const shareText = [
    `がんと生きる人生のシミュレーションゲーム『2人に1人』で、架空の患者・${rec2.name.split(" ")[1]}さんの人生を体験しました。`,
    share.age && rec2.ageAtDeath !== null ? `${rec2.ageAtDeath}歳まで生きた人生でした。` : "",
    share.dx && rec2.diagnosis ? `${rec2.ageAtDx}歳で前立腺がんと診断。` : "",
    share.memory && memory ? `心に残った出来事：「${memory.title}」` : "",
    SHARE_FOOTER
  ].filter(Boolean).join("\n");
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "mx-auto max-w-3xl px-5 py-12", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mb-2 text-xs tracking-[0.3em] text-ink-400", children: "人生の記録" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mb-1 text-3xl font-light", children: rec2.name }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "num mb-8 text-sm text-ink-300", children: [
      rec2.birth,
      " — ",
      rec2.death ?? "（記録中）",
      rec2.ageAtDeath !== null && `　享年${rec2.ageAtDeath}`
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "panel mb-6 grid gap-x-8 gap-y-2 p-5 text-sm sm:grid-cols-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Item, { k: "診断名", v: rec2.diagnosis ?? "生前の診断なし" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Item, { k: "診断時の年齢", v: rec2.ageAtDx !== null ? `${rec2.ageAtDx}歳` : "—" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Item, { k: "診断後に生きた時間", v: rec2.survivalAfterDx ?? "—" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Item, { k: "死因", v: rec2.cause ?? "—" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "mb-6 space-y-2 rounded-lg border border-ink-700 bg-ink-900/60 p-5 text-[14px] leading-[1.85] text-ink-300", "data-testid": "ending-note", children: ENDING_NOTE.map((t2) => /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: t2 }, t2)) }),
    rec2.treatments.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(Section, { title: "受けた治療", children: /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-1 text-sm", children: rec2.treatments.map((t2, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "num mr-2 text-xs text-ink-400", children: t2.period }),
      t2.name
    ] }, i)) }) }),
    rec2.memories.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(Section, { title: "家族や大切な人との思い出", children: /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-3", children: rec2.memories.map((m2, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "num text-xs text-ink-400", children: [
        m2.date,
        "　",
        m2.title
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-ink-200", children: m2.text })
    ] }, i)) }) }),
    rec2.decisions.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(Section, { title: "選んできたこと", children: /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-1 text-sm", children: rec2.decisions.map((d, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "num mr-2 text-xs text-ink-400", children: d.date }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-ink-300", children: [
        d.title,
        "："
      ] }),
      d.choice
    ] }, i)) }) }),
    rec2.keyEvents.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(Section, { title: "人生の主な出来事", children: /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-1 text-sm", children: rec2.keyEvents.map((e, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "num mr-2 text-xs text-ink-400", children: e.date }),
      e.title
    ] }, i)) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Section, { title: "共有用カード（内容を選べます）", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-3 flex flex-wrap gap-4 text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "checkbox", className: "h-5 w-5", checked: share.age, onChange: (e) => setShare({ ...share, age: e.target.checked }) }),
          "享年"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "checkbox", className: "h-5 w-5", checked: share.dx, onChange: (e) => setShare({ ...share, dx: e.target.checked }) }),
          "診断"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "checkbox", className: "h-5 w-5", checked: share.memory, onChange: (e) => setShare({ ...share, memory: e.target.checked }) }),
          "思い出"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("pre", { className: "whitespace-pre-wrap rounded-lg border border-ink-700 bg-ink-950 p-4 text-sm text-ink-200", children: shareText }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn btn-ghost mt-3", onClick: () => {
        var _a;
        (_a = navigator.clipboard) == null ? void 0 : _a.writeText(shareText).then(() => setCopied(true)).catch(() => setCopied(false));
      }, children: copied ? "コピーしました" : "テキストをコピー" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn btn-primary min-h-[52px]", onClick: () => go("review"), children: "医学的な振り返りを見る" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn btn-ghost min-h-[52px]", onClick: () => replay(true), children: "同じ患者・同じ乱数でもう一度" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn btn-ghost min-h-[52px]", onClick: () => replay(false), children: "同じ患者・別の乱数でもう一度" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn btn-ghost min-h-[52px]", onClick: () => go("title"), children: "タイトルへ" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-xs leading-relaxed text-ink-400", children: REPLAY_NOTE })
  ] });
}
function Item({ k: k2, v: v2 }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-3 border-b border-ink-800 py-1", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-ink-400", children: k2 }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: v2 })
  ] });
}
function Section({ title: title2, children: children2 }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "panel mb-6 p-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "panel-title mb-3", children: title2 }),
    children2
  ] });
}
function diseaseState(s) {
  var _a;
  const h = s.disease.hidden;
  const k2 = s.disease.known;
  const everAdt = s.treatment.adtStartDay !== null;
  const localTrue = h.lastLocalTx;
  const localKnown = k2.usedTreatments.includes("rp") || k2.usedTreatments.includes("rt");
  const trueRecurrence = localTrue !== null && !h.cured && h.status !== "noEvidence";
  const knownRecurrence = k2.bcrKnownDay !== null;
  const trueMet = h.metSites.length > 0;
  const knownMet = k2.cM === "M1";
  const knownResistant = k2.crpcKnownDay !== null || k2.findings.hormoneStatus.value === "resistant";
  return {
    trueTumor: {
      t: h.cT,
      n: h.cN,
      m: h.cM,
      gleason: h.gleason,
      gg: h.gg,
      boneLesions: h.boneLesions,
      visceral: h.visceralSites.length,
      psa: Math.round(h.psa.refValue * 100) / 100
    },
    knownStage: k2.diagnosed ? { cT: k2.cT, cN: k2.cN, cM: k2.cM, label: k2.stageLabel } : null,
    metastatic: { true: trueMet, known: knownMet },
    hormone: {
      true: h.castrationResistant ? "resistant" : everAdt ? "sensitive" : "naive",
      known: knownResistant ? "resistant" : everAdt ? "sensitive" : "naive"
    },
    treatment: { currentId: ((_a = s.treatment.current) == null ? void 0 : _a.id) ?? null, adtActive: s.treatment.adtActive, everAdt, localTherapy: localTrue, used: [...k2.usedTreatments] },
    effect: k2.findings.response.value,
    recurrence: { true: trueRecurrence, known: knownRecurrence },
    adverseEvents: s.symptoms.filter((x2) => x2.startDay <= s.day && x2.source !== "病状").map((x2) => x2.name),
    performance: { trueEcog: s.patient.ecog, knownEcog: k2.findings.ecog.value },
    category: {
      true: classifyCategory({
        diagnosed: true,
        metastatic: trueMet,
        regionalNodes: h.cN === 1,
        t: h.cT,
        castrationResistant: h.castrationResistant,
        onOrAfterAdt: everAdt,
        localTherapyDone: localTrue !== null,
        psaRecurrence: trueRecurrence
      }),
      known: classifyCategory({
        diagnosed: k2.diagnosed,
        metastatic: knownMet,
        regionalNodes: k2.cN === "N1",
        t: k2.cT,
        castrationResistant: knownResistant,
        onOrAfterAdt: everAdt,
        localTherapyDone: localKnown,
        psaRecurrence: knownRecurrence
      })
    }
  };
}
function buildMedicalReview(s) {
  var _a;
  const h = s.disease.hidden;
  const k2 = s.disease.known;
  const allSym = [...s.pastSymptoms, ...s.symptoms].filter((x2) => {
    var _a2;
    return x2.startDay <= (((_a2 = s.death) == null ? void 0 : _a2.day) ?? s.day);
  });
  const txNames = s.treatment.history.map((t2) => t2.name);
  const general = [];
  general.push({
    heading: "どのようながんだったか",
    body: k2.diagnosed ? `前立腺がん（腺がん）で、診断時は「${k2.stageLabel}」、グリーソンスコア ${k2.gleason}${k2.risk && k2.cM !== "M1" ? `、${riskLabel(k2.risk, k2.riskSub ?? null)}` : ""}でした。前立腺がんは、同じ病名でも進み方がとても幅広いがんです。` : "生前に前立腺がんと診断されることはありませんでした。前立腺がんは、症状が出ないまま一生を終える人もいるがんです。"
  });
  if (txNames.length) {
    general.push({ heading: "どのような治療が選ばれたか", body: `${txNames.join("、")}。治療の選択肢は、病期・リスク分類・年齢・体の状態によって絞り込まれて提示されました。どれを選ぶかは本人の価値観によって変わり、「正解」は一つではありません。` });
  }
  if (allSym.length) {
    general.push({ heading: "どのような副作用があったか", body: `${[...new Set(allSym.map((x2) => x2.name))].join("、")}。副作用の出方には個人差があり、偶然の要素が大きく関わります。` });
  }
  if (k2.bcrKnownDay || k2.metsKnownDay || k2.crpcKnownDay) {
    general.push({ heading: "なぜ再発・進行したのか", body: "治療の時点で、検査では見つけられない小さながん細胞が残っていたり、薬への抵抗性が生まれたりすることで再発・進行が起こります。このゲームでは、その時期は確率的に決まっており、本人の性格や気持ち、選択の「良し悪し」が原因になることはありません。" });
  }
  general.push({
    heading: "どの部分が偶然だったか",
    body: `がんが治るかどうか、再発の時期、副作用の有無、${((_a = s.death) == null ? void 0 : _a.cause) === "other" ? "そしてがん以外の病気で亡くなる時期" : "がん以外の病気の発症"}は、いずれも確率で決まりました。同じ選択をしても、別の人生では違う経過になりえます。`
  });
  general.push({
    heading: "情報の根拠について",
    body: s.flags.altClinic ? "プレイ中に登場した自由診療は架空のものです。根拠が確認されていない治療の効果は、このゲームでは数値化しておらず、病状には影響しません。一方で、費用や標準治療の中断は経過に影響しえます。" : "公的な情報源や主治医の説明は、研究にもとづく情報です。SNSの体験談や広告は、個人の経験や宣伝であることに注意が必要です。"
  });
  const dataIds = [...new Set(s.usedDataIds)];
  return {
    general,
    pro: {
      trueDisease: [
        `真の悪性度：Gleason ${formatGleason(h.gleason)}（Grade Group ${h.gg}）、真のT：${h.cT}、N${h.cN}${h.cN ? `（${h.regionalNodeCount}個）` : ""}、M${h.cM}`,
        `診断相当時点のPSA：${formatPsa(h.psaAtDx)} ng/mL`,
        `転移部位（最終）：${h.metSites.length ? h.metSites.map((m2) => MET_LABEL[m2]).join("・") : "なし"}${h.metSites.length ? `（${h.highVolume ? "High volume" : "Low volume"}）` : ""}`,
        `BRCA1/2：${h.brca ? `あり（${h.genomics.brcaGene}）` : "なし"}／その他HRR：${h.genomics.hrrOther ?? "なし"}／MSI-High：${h.genomics.msiHigh ? "あり" : "なし"}（遺伝子検査${k2.brcaTested ? "済" : "未実施"}）`,
        `去勢抵抗性：${h.castrationResistant ? "あり" : "なし"}／内部判定の治癒：${h.cured ? "あり" : "なし"}`
      ],
      known: k2.diagnosed ? [
        `診断日：${k2.diagnosisDay ? formatDate(k2.diagnosisDay) : "-"}（契機：${{ screening: "検診", symptom: "症状", incidental: "偶発", preset: "診断後体験モード" }[k2.route ?? "preset"]}）`,
        `cTNM：${k2.cT}${k2.cN}${k2.cM}、${k2.stageLabel}、グリーソン ${k2.gleason}、${k2.positiveCores ?? ""}${k2.piRads ? `、PI-RADS ${k2.piRads}` : ""}`,
        k2.bcrKnownDay ? `生化学的再発の判明：${formatDate(k2.bcrKnownDay)}` : "",
        k2.metsKnownDay ? `転移の判明：${formatDate(k2.metsKnownDay)}${h.metsOnsetDay ? `（内部の転移出現：${formatDate(h.metsOnsetDay)}、発見までの差 ${formatDuration(k2.metsKnownDay - h.metsOnsetDay)}）` : ""}` : "",
        k2.crpcKnownDay ? `去勢抵抗性の判明：${formatDate(k2.crpcKnownDay)}` : ""
      ].filter(Boolean) : ["生前の診断なし"],
      trueVsKnown: trueVsKnownRows(diseaseState(s), k2),
      decisions: (s.decisionRecords ?? []).map((d) => {
        var _a2;
        return {
          date: formatDate(d.day),
          chosen: ((_a2 = d.offered.find((o) => o.id === d.chosen)) == null ? void 0 : _a2.name) ?? d.chosen,
          offered: d.offered.map((o) => `${o.name}${o.preferred ? "（おすすめ）" : ""}`),
          excluded: d.excluded.map((x2) => `${x2.name}：${x2.reasons.join("、")}`)
        };
      }),
      findings: findingRows(k2).map((f2) => ({ label: f2.label, text: f2.text })),
      hiddenTimeline: s.hiddenTimeline.map((x2) => ({ date: formatDate(x2.day), text: x2.text })),
      treatments: s.treatment.history.map((t2) => ({ name: `${t2.name}（${t2.detail}）`, line: t2.line, period: `${formatDate(t2.startDay)}〜${t2.endDay ? formatDate(t2.endDay) : ""}`, reason: t2.endReason ?? "" })),
      adverse: allSym.map((x2) => ({ name: x2.name, grade: x2.grade, source: x2.source, period: `${formatDate(x2.startDay)}〜${x2.endDay ? formatDate(x2.endDay) : "持続"}`, chronic: x2.chronic })),
      psa: k2.psaHistory,
      models: [
        "個人単位の離散イベントシミュレーション（次のイベント日を抽選し、時間進行はその日を飛び越えない）",
        "根治治療後：Mixture cure model 風（治癒か否かと再発時期を一度だけ抽選し、OSとPFSの矛盾を防ぐ）",
        "イベント時間：指数分布・対数正規分布（中央値はすべてゲーム用の仮の値で、未検証）",
        "競合リスク：他病死は Gompertz ハザード（仮パラメータ）から1回だけ抽選し、がん死と早い方を採用",
        "有害事象：治療ごとの発生確率（仮データ）と、発現時期・持続期間（仮定）",
        "心理状態はがんの進行・死亡に影響させていない",
        Object.keys(AE$1).length ? `有害事象カタログ：${Object.keys(AE$1).length}種類` : ""
      ].filter(Boolean),
      data: dataIds.map((id2) => MEDICAL_DATA[id2]).filter(Boolean),
      limitations: [
        "この経過は「ゲーム用の仮の値（未検証）」による架空のシミュレーションで、実際の研究結果・統計ではありません。",
        "すべての医学パラメータは placeholder または assumption で、出典の確認・監修は未了です。",
        "別の選択をした場合の経過は架空のものであり、実際の患者における反実仮想を示すものではありません。",
        "個人の予後予測や治療推奨を目的としていません。実際の治療については担当医に相談してください。"
      ]
    }
  };
}
const C = (kind, comment) => ({ kind, comment });
const COMMENTS = {
  "info_search:official": C("情報の集め方", "公的機関や拠点病院の情報は、専門家が研究結果を確かめて書いています。最初に読む情報源として適しています。"),
  "info_search:sns": C("情報の集め方", "SNSの体験談は気持ちの支えになる一方、ひとりの経過が自分に当てはまるとは限りません。不安が強くなるときは、距離を置くことも大切です。"),
  "info_sns_good:hope": C("情報の集め方", "劇的に良くなった体験談ほど広まりやすく、うまくいかなかった人の話は表に出にくい傾向があります（生存者バイアス）。同じ時期に標準治療を受けていたかどうかも、体験談からは分からないことが多いです。"),
  "info_sns_good:doubt": C("情報の集め方", "体験談の背景（ほかの治療を受けていたか、診断は確かか）を考える姿勢は、情報と付き合ううえで役立ちます。"),
  "info_sns_good:ask": C("相談・支援", "気になった情報を主治医に見せるのは良い方法です。否定されるのではなく、今の治療との関係を一緒に考えてもらえます。"),
  "info_video_distrust:check": C("情報の集め方", "発信者の専門性、主張の根拠、商品や講座の販売につながっていないかを確かめることは、情報の信頼性を見分ける基本です。"),
  "info_video_distrust:believe": C("情報の集め方", "「医者が隠している」「製薬会社の陰謀」といった強い言葉は、根拠の乏しい情報によく見られる特徴です。不信感を持ったときこそ、主治医やセカンドオピニオンで直接確かめる価値があります。"),
  "info_distrust:talk": C("相談・支援", "標準治療は「今わかっている中で、最も良い結果が期待できる治療」ですが、すべての人に効くわけではありません。効かなくなったことは本人の落ち度ではなく、次の選択肢を考える合図です。"),
  "info_distrust:quit": C("代替療法", "標準治療をやめて代替療法に切り替えると、その間は医学的には「治療をしていない」経過になります。すぐに悪くなるとは限りませんが、病気の勢いによっては進行し、選べる治療が減ることがあります。"),
  "info_distrust:so": C("相談・支援", "セカンドオピニオンは、主治医を替えることではなく、別の専門家の意見を聞いて納得して治療を選ぶための仕組みです。"),
  "info_question_memo:*": C("相談・支援", "質問を書き出して持っていくと、短い診察時間でも聞きたいことを聞き逃しにくくなります。"),
  "info_cancer_center:visit": C("相談・支援", "がん相談支援センターは、がん診療連携拠点病院などに設置され、その病院にかかっていない人や家族も無料で相談できます。"),
  "info_family_folk:together": C("補完療法", "標準治療を続けながら民間の温熱施設などを利用するのは「補完的な利用」です。気持ちが楽になることはありますが、がんそのものへの効果は確かめられていません。費用は自費です。"),
  "info_family_folk:thank": C("相談・支援", "家族の「何かしてあげたい」という気持ちを受け止めながら、主治医に相談してから決めるのは、関係を保ちつつ安全を確かめる方法です。"),
  "alt_supplement:check": C("補完療法", "健康食品やサプリメントは、薬の効き方に影響することがあります。飲む前に主治医や薬剤師に確かめるのは安全な方法です。"),
  "alt_supplement:take": C("補完療法", "健康食品を飲むこと自体がすぐに問題になるとは限りませんが、薬との飲み合わせを確かめるために、飲んでいるものは医療者に伝えることが勧められます。"),
  "info_neighbor_supp:buy": C("補完療法", "がんに効くことを示した信頼できる研究結果がない健康食品は、効果より費用の負担のほうが確かです。続けるかどうかは、家計との兼ね合いで考える必要があります。"),
  "info_supp_check:tell": C("相談・支援", "飲んでいるサプリメントを伝えることで、飲み合わせの問題を避けられます。医療者は責めるためではなく、安全のために聞いています。"),
  "info_supp_check:hide": C("補完療法", "伝えにくい気持ちは自然なものですが、飲み合わせの確認ができなくなります。次の機会に伝えれば十分です。"),
  "alt_ad:ask": C("相談・支援", "気になる自由診療について主治医に聞くと、根拠や費用、今の治療との関係を整理できます。"),
  "alt_ad:buy": C("補完療法", "標準治療を続けながら自由診療を受けた場合、医学的な経過は標準治療の効果で決まり、自由診療は主に費用の負担として影響します。"),
  "alt_ad:switch": C("代替療法", "標準治療をやめて自由診療に切り替えると、その間は「治療をしていない」経過になります。効果を示す根拠のある治療を受ける時期を逃すことがあります。"),
  "alt_clinic_upsell:pay": C("代替療法", "根拠の乏しい治療では、「効果を確かにするため」と追加の費用を求められることがあります。家族や相談窓口と話してから決めることが勧められます。"),
  "alt_diet:balance": C("補完療法", "バランスのよい食事と運動は、体力を保ち、治療を続けやすくするうえで役立ちます。"),
  "alt_diet:strict": C("補完療法", "極端な食事制限は体重や筋力の低下を招き、治療を続けにくくすることがあります。食事は栄養士に相談しながら工夫するのが安全です。"),
  "alt_return:return": C("相談・支援", "一度ほかの方法を選んでも、標準治療に戻ることはできます。戻った時点の病状に合わせて、改めて選択肢が示されます。"),
  "alt_return:continue": C("代替療法", "代替療法を続ける場合も、定期的な検査で病状を把握しておくと、気持ちが変わったときに選べる治療を考えやすくなります。"),
  "comp_exercise:*": C("補完療法", "ホルモン療法中の運動は、筋力や体力の低下、疲れやすさを和らげることが研究で示されつつあります。補完療法の中でも根拠のあるものの一つです。"),
  "comp_kampo_acu:doctor": C("補完療法", "漢方薬は保険診療で処方されるものもあります。主治医が飲み合わせを確かめたうえで使えば、副作用の対処の一つになりえます。"),
  "comp_kampo_acu:acu": C("補完療法", "鍼灸は症状の緩和に使われることがある補完療法です。がんの治療中であることを施術者に伝えることが大切です。"),
  "comp_salon:join": C("補完療法", "リラクセーションや呼吸法は、不安やつらさを和らげる補完的なケアとして使われています。"),
  "patient_group:join": C("相談・支援", "患者会では、同じ病気の人の経験や生活の工夫を聞くことができます。医学的な判断は主治医と相談しながら行うのが基本です。"),
  "info_trial:ask": C("相談・支援", "治験は、新しい治療を受けられる可能性がある一方、効果や安全性を確かめている途中の研究です。参加には条件があり、まず主治医に相談するのが近道です。"),
  "info_news_drug:ask": C("情報の集め方", "「海外で好成績」というニュースは研究段階のことが多く、日本で使えるようになるまでには時間がかかることがあります。"),
  "info_palliative_myth:learn": C("相談・支援", "緩和ケアは終末期だけのものではなく、診断されたときから治療と並行して受けられます。早くから利用することで、生活の質が保たれやすくなります。"),
  "tx_talk:continue": C("治療の調整・中止", "副作用への対策を見直しながら治療を続けるのは、よく行われる選択です。"),
  "tx_talk:reduce": C("治療の調整・中止", "量を減らすことで、効果をできるだけ保ちながら副作用を抑えることを目指します。"),
  "tx_talk:hold": C("治療の調整・中止", "一時的に休薬して体を回復させ、再開を相談することがあります。"),
  "tx_talk:change": C("治療の調整・中止", "副作用や生活への影響から、別の治療に変えることも選択肢の一つです。"),
  "tx_talk:stop": C("治療の調整・中止", "がんを抑える治療をやめることは失敗ではなく、本人の価値観にもとづく選択です。やめた後も、痛みやつらさを和らげる治療と生活の支えは続きます。"),
  "tx_select:alt_instead": C("代替療法", "標準治療の代わりに代替療法を選ぶと、その間は医学的には「治療をしていない」経過になります。進行がゆっくりながんでは大きな変化がないこともありますが、進行が速いがんでは、治る可能性のある治療の時期を逃すことがあります。")
};
function buildChoiceCommentary(s) {
  const out = [];
  for (const c of s.choices) {
    const hit = COMMENTS[`${c.eventId}:${c.choiceId}`] ?? COMMENTS[`${c.eventId}:*`];
    if (hit) {
      out.push({ date: formatDate(c.day), title: c.title, chosen: c.label, ...hit });
      continue;
    }
    if (c.eventId === "tx_select") {
      const e = EXPLANATIONS[`tx_${c.choiceId}`];
      if (e) out.push({ date: formatDate(c.day), title: c.title, chosen: c.label, kind: c.choiceId === "second_opinion" ? "相談・支援" : "標準治療", comment: e.body });
    }
  }
  return out;
}
function altSummary(s) {
  const parts = [];
  if (s.flags.complementary) parts.push("標準治療と一緒に、補完的なケア（運動・漢方・民間療法など）を利用しました。補完的な利用は、病状の経過そのものには影響せず、主に気持ちや生活、費用に関わりました。");
  if (s.flags.altInstead || s.flags.stoppedStandard || s.choices.some((c) => c.choiceId === "alt_instead")) parts.push("標準治療の代わりに代替療法を選んだ期間がありました。その期間は、医学モデル上「標準治療を受けていない」自然の経過として扱っています（代替療法そのものの効果は数値化していません）。");
  if (s.flags.returnedToStandard) parts.push("その後、標準治療に戻りました。戻った時点の病状に合わせて、改めて治療が選ばれました。");
  if (s.flags.stoppedByChoice && !s.flags.altInstead) parts.push("副作用や生活を考えて、主治医と相談のうえ治療をやめる（または調整する）選択をしました。それは失敗ではなく、本人の価値観にもとづく選択です。");
  return parts.length ? parts.join("") : null;
}
function PsaChart({ data }) {
  if (data.length < 2) return /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-ink-400", children: "PSAの記録が少ないため、グラフは表示しません。" });
  const W2 = 640, H2 = 220, L2 = 44, R2 = 12, T2 = 12, B2 = 28;
  const x0 = data[0].day, x1 = data[data.length - 1].day;
  const ys = data.map((d) => Math.log10(Math.max(0.01, d.value)));
  const yMin = Math.floor(Math.min(...ys)), yMax = Math.ceil(Math.max(...ys, yMin + 1));
  const sx = (d) => L2 + (d - x0) / Math.max(1, x1 - x0) * (W2 - L2 - R2);
  const sy = (v2) => T2 + (1 - (Math.log10(Math.max(0.01, v2)) - yMin) / (yMax - yMin)) * (H2 - T2 - B2);
  const ticks = [];
  for (let e = yMin; e <= yMax; e++) ticks.push(e);
  const path = data.map((d, i) => `${i ? "L" : "M"}${sx(d.day).toFixed(1)},${sy(d.value).toFixed(1)}`).join(" ");
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { viewBox: `0 0 ${W2} ${H2}`, className: "w-full", role: "img", "aria-label": "PSAの推移", children: [
    ticks.map((e) => /* @__PURE__ */ jsxRuntimeExports.jsxs("g", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: L2, x2: W2 - R2, y1: sy(10 ** e), y2: sy(10 ** e), stroke: "#2a3038", strokeWidth: "1" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("text", { x: L2 - 6, y: sy(10 ** e) + 4, textAnchor: "end", fontSize: "10", fill: "#7d8793", children: 10 ** e >= 1 ? 10 ** e : (10 ** e).toFixed(Math.abs(e)) })
    ] }, e)),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: path, fill: "none", stroke: "#d99a52", strokeWidth: "2" }),
    data.map((d, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: sx(d.day), cy: sy(d.value), r: "2.5", fill: "#e8b77a" }, i)),
    /* @__PURE__ */ jsxRuntimeExports.jsx("text", { x: L2, y: H2 - 8, fontSize: "10", fill: "#7d8793", children: formatYM(x0) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("text", { x: W2 - R2, y: H2 - 8, fontSize: "10", fill: "#7d8793", textAnchor: "end", children: formatYM(x1) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("text", { x: 4, y: T2 + 8, fontSize: "10", fill: "#7d8793", children: "ng/mL" })
  ] });
}
const STATUS_LABEL = { verified: "出典確認済み", accepted: "採用（開発責任者の判断）", extracted: "抽出済・未検証", assumption: "未検証の仮定", placeholder: "仮の値（未検証）", unverified: "未確認", missing: "データ不足" };
function ReviewScreen() {
  const { game, go } = useGame();
  const r2 = reactExports.useMemo(() => game ? buildMedicalReview(game) : null, [game]);
  const cc2 = reactExports.useMemo(() => game ? buildChoiceCommentary(game) : [], [game]);
  const alt = reactExports.useMemo(() => game ? altSummary(game) : null, [game]);
  const [tab, setTab] = reactExports.useState("general");
  if (!game || !r2) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "mx-auto max-w-4xl px-5 py-10", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mb-2 text-xs tracking-[0.3em] text-ink-400", children: "医学的な振り返り" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "mb-4 text-2xl font-light", children: [
      game.patient.familyName,
      " ",
      game.patient.givenName,
      "さんの経過",
      !game.death && "（途中まで）"
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(DevDataBadge, {}) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6 flex gap-2", role: "tablist", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { role: "tab", "aria-selected": tab === "general", className: `btn ${tab === "general" ? "btn-primary" : "btn-ghost"}`, onClick: () => setTab("general"), children: "一般向け" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { role: "tab", "aria-selected": tab === "pro", className: `btn ${tab === "pro" ? "btn-primary" : "btn-ghost"}`, onClick: () => setTab("pro"), children: "医療者向け" })
    ] }),
    tab === "general" ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
      r2.general.map((g, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "panel p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mb-2 font-semibold", children: g.heading }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm leading-relaxed text-ink-200", children: g.body })
      ] }, i)),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "panel p-5", "data-testid": "choice-commentary", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mb-1 font-semibold", children: "選んだ治療と、出会った情報についての解説" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mb-3 text-xs text-ink-400", children: "選択の良し悪しを判定するものではありません。それぞれの選択が、医学的にどう位置づけられるかの説明です（解説は未監修の下書きです）。" }),
        alt && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mb-3 text-sm leading-relaxed text-ink-200", children: alt }),
        cc2.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-ink-400", children: "解説の対象になる選択はありませんでした。" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-3", children: cc2.map((c, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "border-t border-ink-800 pt-3 first:border-0 first:pt-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-ink-400", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "num mr-2", children: c.date }),
            c.title,
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-2 rounded border border-ink-700 px-1.5 py-0.5 text-[10px]", children: c.kind })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-1 text-sm", children: [
            "選んだこと：",
            c.chosen
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm leading-relaxed text-ink-300", children: c.comment })
        ] }, i)) })
      ] })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Box, { title: "真の病態（プレイ中は非表示）", children: /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-1", children: r2.pro.trueDisease.map((t2, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: t2 }, i)) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Box, { title: "検査で判明した情報", children: /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-1", children: r2.pro.known.map((t2, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: t2 }, i)) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Box, { title: "真の状態と、検査で分かっていたこと（最終時点）", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-xs", "data-testid": "true-vs-known", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "text-left text-ink-400", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "pr-2", children: "項目" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "pr-2", children: "真の状態" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: "検査で分かっていたこと" })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: r2.pro.trueVsKnown.map((x2) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: `border-t border-ink-800 ${x2.truth !== x2.known ? "" : ""}`, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-1 pr-2 text-ink-400", children: x2.item }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "pr-2", children: x2.truth }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: x2.known })
          ] }, x2.item)) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-xs text-ink-400", children: "検査には見落としやサンプリングの誤差があります（このゲームの検査精度はゲーム用の仮の値で、未検証です）。" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Box, { title: "治療方針を決めた場面（提示した治療と、対象外とした理由）", children: [
        r2.pro.decisions.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-ink-400", children: "なし" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-3", "data-testid": "decision-records", children: r2.pro.decisions.map((d, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "num mr-2 text-xs text-ink-400", children: d.date }),
            "選んだ方針：",
            d.chosen
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-ink-300", children: [
            "提示：",
            d.offered.join("／")
          ] }),
          d.excluded.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-ink-400", children: [
            "対象外：",
            d.excluded.join("／")
          ] })
        ] }, i)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-xs text-ink-400", children: "適応の判断は予測余命・全身状態・併存疾患・臓器機能・前治療・遺伝子検査の結果を使った簡略版です。国内の承認条件は別に管理しており、未検証です。" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Box, { title: "検査所見の一覧（最終時点）", children: /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "grid gap-x-4 gap-y-1 sm:grid-cols-2", children: r2.pro.findings.map((f2) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex justify-between gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-ink-400", children: f2.label }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: f2.text })
      ] }, f2.label)) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Box, { title: "PSAの推移（測定値）", children: /* @__PURE__ */ jsxRuntimeExports.jsx(PsaChart, { data: r2.pro.psa }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Box, { title: "内部の医学的経過（シミュレーション上の出来事）", children: /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-1", children: r2.pro.hiddenTimeline.map((h, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "num mr-2 text-xs text-ink-400", children: h.date }),
        h.text
      ] }, i)) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Box, { title: "治療ライン", children: r2.pro.treatments.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-ink-400", children: "なし" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-left text-xs", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "text-ink-400", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-1", children: "治療" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: "区分" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: "期間" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: "終了理由" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: r2.pro.treatments.map((t2, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-t border-ink-800", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-1 pr-2", children: t2.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "pr-2", children: t2.line }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "num pr-2", children: t2.period }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: t2.reason })
        ] }, i)) })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Box, { title: "有害事象（内部Grade）", children: r2.pro.adverse.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-ink-400", children: "なし" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-left text-xs", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "text-ink-400", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-1", children: "事象" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: "Grade" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: "原因" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: "期間" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: r2.pro.adverse.map((a, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-t border-ink-800", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "py-1 pr-2", children: [
            a.name,
            a.chronic && "（慢性）"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "num pr-2", children: a.grade }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "pr-2", children: a.source }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "num", children: a.period })
        ] }, i)) })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Box, { title: "使用した統計モデル", children: /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "list-inside list-disc space-y-1", children: r2.pro.models.map((m2, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: m2 }, i)) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Box, { title: `使用した医学データ（${r2.pro.data.length}件）`, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full min-w-[560px] text-left text-xs", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "text-ink-400", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-1", children: "ID" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: "内容" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: "値" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: "出典" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: "状態" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: r2.pro.data.map((d) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-t border-ink-800", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "num py-1 pr-2", children: d.id }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "pr-2", children: d.endpoint }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "num pr-2", children: d.value ? `${d.value} ${d.unit}` : d.unit }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "pr-2", children: d.source ?? "未設定" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `rounded px-1.5 py-0.5 ${d.status === "verified" ? "bg-sage-500/20 text-sage-400" : "bg-dawn-600/20 text-dawn-400"}`, children: STATUS_LABEL[d.status] }) })
        ] }, d.id)) })
      ] }) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Box, { title: "データの限界", children: /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "list-inside list-disc space-y-1", children: r2.pro.limitations.map((m2, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: m2 }, i)) }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-6 text-xs leading-relaxed text-ink-400", children: [
      ENDING_NOTE[1],
      REPLAY_NOTE
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 flex flex-wrap gap-3", children: [
      game.death && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn btn-ghost", onClick: () => go("ending"), children: "人生の記録に戻る" }),
      !game.death && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn btn-ghost", onClick: () => go("game"), children: "プレイに戻る" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn btn-ghost", onClick: () => go("title"), children: "タイトルへ" })
    ] })
  ] });
}
function Box({ title: title2, children: children2 }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "panel p-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "panel-title mb-3", children: title2 }),
    children2
  ] });
}
function IntroScreen() {
  const { game, beginPlay, start, lastOptions, go, prefs, setAutoExplain, resetSeen } = useGame();
  const v2 = reactExports.useMemo(() => game ? getVisibleView(game) : null, [game]);
  if (!game || !v2) return null;
  const p2 = v2.profile;
  const postDx = game.mode === "postDiagnosis";
  const reroll = () => lastOptions && start({ ...lastOptions, patientSeed: randomSeed(), eventSeed: randomSeed() });
  const fam = v2.family.filter((f2) => f2.relation !== "友人");
  const friend2 = v2.family.find((f2) => f2.relation === "友人");
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "mx-auto max-w-2xl px-5 py-10", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mb-2 text-xs tracking-[0.3em] text-ink-400", children: "あなたが生きる人" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mb-1 text-4xl font-light", children: v2.name }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "num mb-6 text-sm text-ink-300", children: [
      v2.age,
      "歳　",
      v2.region,
      "在住　",
      p2.birth,
      "生まれ"
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "panel mb-4 p-5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[15px] leading-loose text-ink-100", children: [
      v2.occupation,
      v2.workStatus === "退職" ? "として暮らしている" : "として働いている",
      "。休日の楽しみは",
      /* @__PURE__ */ jsxRuntimeExports.jsx("b", { className: "text-dawn-400", children: p2.hobby }),
      "。 性格は",
      p2.personality,
      "。「",
      p2.values,
      "」が口癖だ。",
      /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
      "いつか叶えたいのは、",
      /* @__PURE__ */ jsxRuntimeExports.jsx("b", { className: "text-dawn-400", children: p2.dream }),
      "。"
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-4 sm:grid-cols-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "panel p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "panel-title mb-3", children: "家族・身近な人" }),
        fam.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-ink-300", children: "家族はいない。一人で暮らしている。" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "space-y-1 text-sm", children: [
          fam.map((f2, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex justify-between gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
              f2.relation,
              "・",
              f2.name,
              f2.livesWith && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-1 text-[10px] text-sage-400", children: "同居" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "num text-xs text-ink-400", children: [
              f2.age,
              "歳 ",
              f2.job
            ] })
          ] }, i)),
          friend2 && /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex justify-between gap-2 text-ink-300", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
              "友人・",
              friend2.name
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "num text-xs text-ink-400", children: [
              friend2.age,
              "歳"
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "panel p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "panel-title mb-3", children: "暮らしとお金" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "space-y-1 text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-ink-400", children: "住まい" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: p2.housing })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-ink-400", children: "貯蓄" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "num", children: man(v2.savings) })
          ] }),
          p2.monthlySalary > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-ink-400", children: "月収（本人）" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "num", children: yen(p2.monthlySalary) })
          ] }),
          p2.monthlyPension > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-ink-400", children: "年金（月）" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "num", children: yen(p2.monthlyPension) })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "panel p-5 sm:col-span-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "panel-title mb-3", children: "からだのこと（本人が知っていること）" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "grid gap-x-6 gap-y-1 text-sm sm:grid-cols-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-ink-400", children: "身長・体重" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "num", children: [
              p2.heightCm,
              "cm・",
              p2.weightKg,
              "kg"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-ink-400", children: "持病" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: p2.comorbidities.length ? p2.comorbidities.join("、") : "特になし" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-ink-400", children: "たばこ" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: p2.smoking })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-ink-400", children: "お酒" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: p2.alcohol })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-ink-400", children: "運動" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: p2.exercise })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-xs text-ink-400", children: postDx ? "精密検査を終え、今日はその結果を聞きに病院へ向かう日です。" : "まだ、自分の体の中で起きていることを知りません。" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "panel mt-4 p-4 text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex min-h-[44px] items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "checkbox", className: "h-5 w-5", checked: prefs.autoExplain, onChange: (e) => setAutoExplain(e.target.checked) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
          "PSAや治療などの医学的な解説を、はじめて出てきたときに自動で表示する",
          prefs.plays > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block text-xs text-ink-400", children: "2周目以降はオフにできます。オフでも「解説」ボタンからいつでも読めます。" })
        ] })
      ] }),
      prefs.seenTopics.length > 0 && prefs.autoExplain && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "mt-1 text-xs text-ink-400 underline", onClick: resetSeen, children: "読んだ解説も、もう一度自動で表示する" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 flex flex-col gap-3 sm:flex-row", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn btn-primary min-h-[52px] flex-1 text-base", onClick: beginPlay, children: "この人生を始める" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn btn-ghost min-h-[52px]", onClick: reroll, children: "別の人にする" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn btn-ghost min-h-[52px]", onClick: () => go("mode"), children: "戻る" })
    ] })
  ] });
}
function App() {
  const screen = useGame((s) => s.screen);
  reactExports.useEffect(() => {
    const stopAndSave = () => {
      const st = useGame.getState();
      if (st.running) st.setRunning(false);
      if (st.game && !st.game.death) {
        saveToStorage(st.game);
        useGame.setState({ saveExists: true });
      }
    };
    const onVis = () => {
      if (document.visibilityState === "hidden") stopAndSave();
    };
    document.addEventListener("visibilitychange", onVis);
    window.addEventListener("pagehide", stopAndSave);
    return () => {
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("pagehide", stopAndSave);
    };
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-[radial-gradient(ellipse_at_top,_#161a1f_0%,_#0b0d10_60%)]", children: [
    screen === "title" && /* @__PURE__ */ jsxRuntimeExports.jsx(TitleScreen, {}),
    screen === "notice" && /* @__PURE__ */ jsxRuntimeExports.jsx(NoticeScreen, {}),
    screen === "mode" && /* @__PURE__ */ jsxRuntimeExports.jsx(ModeScreen, {}),
    screen === "intro" && /* @__PURE__ */ jsxRuntimeExports.jsx(IntroScreen, {}),
    screen === "game" && /* @__PURE__ */ jsxRuntimeExports.jsx(GameScreen, {}),
    screen === "ending" && /* @__PURE__ */ jsxRuntimeExports.jsx(EndingScreen, {}),
    screen === "review" && /* @__PURE__ */ jsxRuntimeExports.jsx(ReviewScreen, {}),
    screen === "howto" && /* @__PURE__ */ jsxRuntimeExports.jsx(HowToScreen, {}),
    screen === "sources" && /* @__PURE__ */ jsxRuntimeExports.jsx(SourcesScreen, {}),
    screen === "about" && /* @__PURE__ */ jsxRuntimeExports.jsx(AboutScreen, {}),
    screen === "terms" && /* @__PURE__ */ jsxRuntimeExports.jsx(TermsScreen, {}),
    screen === "privacy" && /* @__PURE__ */ jsxRuntimeExports.jsx(PrivacyScreen, {}),
    screen === "help" && /* @__PURE__ */ jsxRuntimeExports.jsx(HelpScreen, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ExplainModal, {})
  ] });
}
client.createRoot(document.getElementById("root")).render(
  /* @__PURE__ */ jsxRuntimeExports.jsx(React$2.StrictMode, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(App, {}) })
);
