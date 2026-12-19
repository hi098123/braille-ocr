/* 점자 OCR 인식 엔진 (ES5). 워커로 실행한다.
	모듈로 나뉜 원본을 하나로 묶은 파일이라, 고칠 때는 원본을 고쳐 다시 묶는 편이 낫다.
	점 검출 모델 학습 자료: Angelina Braille Images Dataset (CC BY 4.0)과 합성 이미지.
	포함된 외부 코드: core-js (MIT), Babel 보조 함수 (MIT). 라이선스 전문은 THIRD_PARTY_LICENSES.txt 참고.
	이 프로젝트의 코드와 모델 가중치: MIT (LICENSE 참고). */
function _regeneratorValues(e) { if (null != e) { var t = e["function" == typeof Symbol && Symbol.iterator || "@@iterator"], r = 0; if (t) return t.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) return { next: function next() { return e && r >= e.length && (e = void 0), { value: e && e[r++], done: !e }; } }; } throw new TypeError(_typeof(e) + " is not iterable"); }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? (c > 1 && (G.n = c < 3 ? -1 : u), d(c, u)) : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i.return) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
function _slicedToArray(r, e) { return _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r; if (null != t) { var e, n, i, a, o = [], u = !0, f = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; u = !1; } else for (; !(u = (e = i.call(t)).done) && (o.push(e.value), o.length !== l); u = !0); } catch (r) { f = !0, n = r; } finally { try { if (!u && null != (a = t.return) && (a = a.call(t), Object(a) !== a)) return; } finally { if (f) throw n; } } return o; } }
function _callSpread(a, e, l) { return a.apply(e, l); }
function _toConsumableArray(r) { var a = _iterableToArray(r); return a === r ? _arrayLikeToArray(r) : a || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArray(r) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value); return o; } }
function _createForOfIteratorHelper(r, t) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!e) { if (Array.isArray(r) || (e = _unsupportedIterableToArray(r)) || t && r && "number" == typeof r.length) { e && (r = e); var _n = 0, F = function F() {}; return { s: F, n: function n() { return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, i = !1; return { s: function s() { e = e.call(r); }, n: function n() { var r = e.next(); return a = r.done, r; }, e: function e(r) { i = !0, o = r; }, f: function f() { try { if (!a) { var r = e.return; if (null != r && (r = r.call(e), Object(r) !== r)) throw TypeError("iterator result is not an object"); } } finally { if (i) throw o; } } }; }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
(function () {
	'use strict';

	var globalThis = typeof self !== 'undefined' ? self : this;
	var commonjsGlobal = typeof globalThis !== 'undefined' ? globalThis : typeof window !== 'undefined' ? window : typeof global !== 'undefined' ? global : typeof self !== 'undefined' ? self : {};
	var es_symbol = {};
	var es_symbol_constructor = {};
	var globalThis_1;
	var hasRequiredGlobalThis;
	function requireGlobalThis() {
		if (hasRequiredGlobalThis) return globalThis_1;
		hasRequiredGlobalThis = 1;
		var check = function check(it) {
			return it && it.Math === Math && it;
		};

		// https://github.com/zloirock/core-js/issues/86#issuecomment-115759028
		globalThis_1 =
		// eslint-disable-next-line es/no-global-this -- safe
		check(_typeof(globalThis) == 'object' && globalThis) || check((typeof window === "undefined" ? "undefined" : _typeof(window)) == 'object' && window) ||
		// eslint-disable-next-line no-restricted-globals -- safe
		check((typeof self === "undefined" ? "undefined" : _typeof(self)) == 'object' && self) || check(_typeof(commonjsGlobal) == 'object' && commonjsGlobal) || check(_typeof(globalThis_1) == 'object' && globalThis_1) ||
		// eslint-disable-next-line no-new-func -- fallback
		function () {
			return this;
		}() || Function('return this')();
		return globalThis_1;
	}
	var objectGetOwnPropertyDescriptor = {};
	var fails;
	var hasRequiredFails;
	function requireFails() {
		if (hasRequiredFails) return fails;
		hasRequiredFails = 1;
		fails = function fails(exec) {
			try {
				return !!exec();
			} catch (error) {
				return true;
			}
		};
		return fails;
	}
	var descriptors;
	var hasRequiredDescriptors;
	function requireDescriptors() {
		if (hasRequiredDescriptors) return descriptors;
		hasRequiredDescriptors = 1;
		var fails = requireFails();

		// Detect IE8's incomplete defineProperty implementation
		descriptors = !fails(function () {
			// eslint-disable-next-line es/no-object-defineproperty -- required for testing
			return Object.defineProperty({}, 1, {
				get: function get() {
					return 7;
				}
			})[1] !== 7;
		});
		return descriptors;
	}
	var functionBindNative;
	var hasRequiredFunctionBindNative;
	function requireFunctionBindNative() {
		if (hasRequiredFunctionBindNative) return functionBindNative;
		hasRequiredFunctionBindNative = 1;
		var fails = requireFails();
		functionBindNative = !fails(function () {
			// eslint-disable-next-line es/no-function-prototype-bind -- safe
			var test = function () {/* empty */}.bind();
			// eslint-disable-next-line no-prototype-builtins -- safe
			return typeof test != 'function' || test.hasOwnProperty('prototype');
		});
		return functionBindNative;
	}
	var functionCall;
	var hasRequiredFunctionCall;
	function requireFunctionCall() {
		if (hasRequiredFunctionCall) return functionCall;
		hasRequiredFunctionCall = 1;
		var NATIVE_BIND = requireFunctionBindNative();
		var call = Function.prototype.call;
		// eslint-disable-next-line es/no-function-prototype-bind -- safe
		functionCall = NATIVE_BIND ? call.bind(call) : function () {
			return call.apply(call, arguments);
		};
		return functionCall;
	}
	var objectPropertyIsEnumerable = {};
	var hasRequiredObjectPropertyIsEnumerable;
	function requireObjectPropertyIsEnumerable() {
		if (hasRequiredObjectPropertyIsEnumerable) return objectPropertyIsEnumerable;
		hasRequiredObjectPropertyIsEnumerable = 1;
		var $propertyIsEnumerable = {}.propertyIsEnumerable;
		// eslint-disable-next-line es/no-object-getownpropertydescriptor -- safe
		var getOwnPropertyDescriptor = Object.getOwnPropertyDescriptor;

		// Nashorn ~ JDK8 bug
		var NASHORN_BUG = getOwnPropertyDescriptor && !$propertyIsEnumerable.call({
			1: 2
		}, 1);

		// `Object.prototype.propertyIsEnumerable` method implementation
		// https://tc39.es/ecma262/#sec-object.prototype.propertyisenumerable
		objectPropertyIsEnumerable.f = NASHORN_BUG ? function propertyIsEnumerable(V) {
			var descriptor = getOwnPropertyDescriptor(this, V);
			return !!descriptor && descriptor.enumerable;
		} : $propertyIsEnumerable;
		return objectPropertyIsEnumerable;
	}
	var createPropertyDescriptor;
	var hasRequiredCreatePropertyDescriptor;
	function requireCreatePropertyDescriptor() {
		if (hasRequiredCreatePropertyDescriptor) return createPropertyDescriptor;
		hasRequiredCreatePropertyDescriptor = 1;
		createPropertyDescriptor = function createPropertyDescriptor(bitmap, value) {
			return {
				enumerable: !(bitmap & 1),
				configurable: !(bitmap & 2),
				writable: !(bitmap & 4),
				value: value
			};
		};
		return createPropertyDescriptor;
	}
	var functionUncurryThis;
	var hasRequiredFunctionUncurryThis;
	function requireFunctionUncurryThis() {
		if (hasRequiredFunctionUncurryThis) return functionUncurryThis;
		hasRequiredFunctionUncurryThis = 1;
		var NATIVE_BIND = requireFunctionBindNative();
		var FunctionPrototype = Function.prototype;
		var call = FunctionPrototype.call;
		// eslint-disable-next-line es/no-function-prototype-bind -- safe
		var uncurryThisWithBind = NATIVE_BIND && FunctionPrototype.bind.bind(call, call);
		functionUncurryThis = NATIVE_BIND ? uncurryThisWithBind : function (fn) {
			return function () {
				return call.apply(fn, arguments);
			};
		};
		return functionUncurryThis;
	}
	var classofRaw;
	var hasRequiredClassofRaw;
	function requireClassofRaw() {
		if (hasRequiredClassofRaw) return classofRaw;
		hasRequiredClassofRaw = 1;
		var uncurryThis = requireFunctionUncurryThis();
		var toString = uncurryThis({}.toString);
		var stringSlice = uncurryThis(''.slice);
		classofRaw = function classofRaw(it) {
			return stringSlice(toString(it), 8, -1);
		};
		return classofRaw;
	}
	var indexedObject;
	var hasRequiredIndexedObject;
	function requireIndexedObject() {
		if (hasRequiredIndexedObject) return indexedObject;
		hasRequiredIndexedObject = 1;
		var uncurryThis = requireFunctionUncurryThis();
		var fails = requireFails();
		var classof = requireClassofRaw();
		var $Object = Object;
		var split = uncurryThis(''.split);

		// fallback for non-array-like ES3 and non-enumerable old V8 strings
		indexedObject = fails(function () {
			// throws an error in rhino, see https://github.com/mozilla/rhino/issues/346
			// eslint-disable-next-line no-prototype-builtins -- safe
			return !$Object('z').propertyIsEnumerable(0);
		}) ? function (it) {
			return classof(it) === 'String' ? split(it, '') : $Object(it);
		} : $Object;
		return indexedObject;
	}
	var isNullOrUndefined;
	var hasRequiredIsNullOrUndefined;
	function requireIsNullOrUndefined() {
		if (hasRequiredIsNullOrUndefined) return isNullOrUndefined;
		hasRequiredIsNullOrUndefined = 1;
		// we can't use just `it == null` since of `document.all` special case
		// https://tc39.es/ecma262/#sec-IsHTMLDDA-internal-slot-aec
		isNullOrUndefined = function isNullOrUndefined(it) {
			return it === null || it === undefined;
		};
		return isNullOrUndefined;
	}
	var requireObjectCoercible;
	var hasRequiredRequireObjectCoercible;
	function requireRequireObjectCoercible() {
		if (hasRequiredRequireObjectCoercible) return requireObjectCoercible;
		hasRequiredRequireObjectCoercible = 1;
		var isNullOrUndefined = requireIsNullOrUndefined();
		var $TypeError = TypeError;

		// `RequireObjectCoercible` abstract operation
		// https://tc39.es/ecma262/#sec-requireobjectcoercible
		requireObjectCoercible = function requireObjectCoercible(it) {
			if (isNullOrUndefined(it)) throw new $TypeError("Can't call method on " + it);
			return it;
		};
		return requireObjectCoercible;
	}
	var toIndexedObject;
	var hasRequiredToIndexedObject;
	function requireToIndexedObject() {
		if (hasRequiredToIndexedObject) return toIndexedObject;
		hasRequiredToIndexedObject = 1;
		// toObject with fallback for non-array-like ES3 strings
		var IndexedObject = requireIndexedObject();
		var requireObjectCoercible = requireRequireObjectCoercible();
		toIndexedObject = function toIndexedObject(it) {
			return IndexedObject(requireObjectCoercible(it));
		};
		return toIndexedObject;
	}
	var isCallable;
	var hasRequiredIsCallable;
	function requireIsCallable() {
		if (hasRequiredIsCallable) return isCallable;
		hasRequiredIsCallable = 1;
		// https://tc39.es/ecma262/#sec-IsHTMLDDA-internal-slot
		var documentAll = (typeof document === "undefined" ? "undefined" : _typeof(document)) == 'object' && document.all;

		// `IsCallable` abstract operation
		// https://tc39.es/ecma262/#sec-iscallable
		// eslint-disable-next-line unicorn/no-typeof-undefined -- required for testing
		isCallable = typeof documentAll == 'undefined' && documentAll !== undefined ? function (argument) {
			return typeof argument == 'function' || argument === documentAll;
		} : function (argument) {
			return typeof argument == 'function';
		};
		return isCallable;
	}
	var isObject;
	var hasRequiredIsObject;
	function requireIsObject() {
		if (hasRequiredIsObject) return isObject;
		hasRequiredIsObject = 1;
		var isCallable = requireIsCallable();
		isObject = function isObject(it) {
			return _typeof(it) == 'object' ? it !== null : isCallable(it);
		};
		return isObject;
	}
	var getBuiltIn;
	var hasRequiredGetBuiltIn;
	function requireGetBuiltIn() {
		if (hasRequiredGetBuiltIn) return getBuiltIn;
		hasRequiredGetBuiltIn = 1;
		var globalThis = requireGlobalThis();
		var isCallable = requireIsCallable();
		var aFunction = function aFunction(argument) {
			return isCallable(argument) ? argument : undefined;
		};
		getBuiltIn = function getBuiltIn(namespace, method) {
			return arguments.length < 2 ? aFunction(globalThis[namespace]) : globalThis[namespace] && globalThis[namespace][method];
		};
		return getBuiltIn;
	}
	var objectIsPrototypeOf;
	var hasRequiredObjectIsPrototypeOf;
	function requireObjectIsPrototypeOf() {
		if (hasRequiredObjectIsPrototypeOf) return objectIsPrototypeOf;
		hasRequiredObjectIsPrototypeOf = 1;
		var uncurryThis = requireFunctionUncurryThis();
		objectIsPrototypeOf = uncurryThis({}.isPrototypeOf);
		return objectIsPrototypeOf;
	}
	var environmentUserAgent;
	var hasRequiredEnvironmentUserAgent;
	function requireEnvironmentUserAgent() {
		if (hasRequiredEnvironmentUserAgent) return environmentUserAgent;
		hasRequiredEnvironmentUserAgent = 1;
		var globalThis = requireGlobalThis();
		var navigator = globalThis.navigator;
		var userAgent = navigator && navigator.userAgent;
		environmentUserAgent = userAgent ? String(userAgent) : '';
		return environmentUserAgent;
	}
	var environmentV8Version;
	var hasRequiredEnvironmentV8Version;
	function requireEnvironmentV8Version() {
		if (hasRequiredEnvironmentV8Version) return environmentV8Version;
		hasRequiredEnvironmentV8Version = 1;
		var globalThis = requireGlobalThis();
		var userAgent = requireEnvironmentUserAgent();
		var process = globalThis.process;
		var Deno = globalThis.Deno;
		var versions = process && process.versions || Deno && Deno.version;
		var v8 = versions && versions.v8;
		var match, version;
		if (v8) {
			match = v8.split('.');
			// in old Chrome, versions of V8 isn't V8 = Chrome / 10
			// but their correct versions are not interesting for us
			version = match[0] > 0 && match[0] < 4 ? 1 : +(match[0] + match[1]);
		}

		// BrowserFS NodeJS `process` polyfill incorrectly set `.v8` to `0.0`
		// so check `userAgent` even if `.v8` exists, but 0
		if (!version && userAgent) {
			match = userAgent.match(/Edge\/(\d+)/);
			if (!match || match[1] >= 74) {
				match = userAgent.match(/Chrome\/(\d+)/);
				if (match) version = +match[1];
			}
		}
		environmentV8Version = version;
		return environmentV8Version;
	}
	var symbolConstructorDetection;
	var hasRequiredSymbolConstructorDetection;
	function requireSymbolConstructorDetection() {
		if (hasRequiredSymbolConstructorDetection) return symbolConstructorDetection;
		hasRequiredSymbolConstructorDetection = 1;
		/* eslint-disable es/no-symbol -- required for testing */
		var V8_VERSION = requireEnvironmentV8Version();
		var fails = requireFails();
		var globalThis = requireGlobalThis();
		var $String = globalThis.String;

		// eslint-disable-next-line es/no-object-getownpropertysymbols -- required for testing
		symbolConstructorDetection = !!Object.getOwnPropertySymbols && !fails(function () {
			var symbol = Symbol('symbol detection');
			// Chrome 38 Symbol has incorrect toString conversion
			// `get-own-property-symbols` polyfill symbols converted to object are not Symbol instances
			// nb: Do not call `String` directly to avoid this being optimized out to `symbol+''` which will,
			// of course, fail.
			return !$String(symbol) || !(Object(symbol) instanceof Symbol) ||
			// Chrome 38-40 symbols are not inherited from DOM collections prototypes to instances
			!Symbol.sham && V8_VERSION && V8_VERSION < 41;
		});
		return symbolConstructorDetection;
	}
	var useSymbolAsUid;
	var hasRequiredUseSymbolAsUid;
	function requireUseSymbolAsUid() {
		if (hasRequiredUseSymbolAsUid) return useSymbolAsUid;
		hasRequiredUseSymbolAsUid = 1;
		/* eslint-disable es/no-symbol -- required for testing */
		var NATIVE_SYMBOL = requireSymbolConstructorDetection();
		useSymbolAsUid = NATIVE_SYMBOL && !Symbol.sham && _typeof(Symbol.iterator) == 'symbol';
		return useSymbolAsUid;
	}
	var isSymbol;
	var hasRequiredIsSymbol;
	function requireIsSymbol() {
		if (hasRequiredIsSymbol) return isSymbol;
		hasRequiredIsSymbol = 1;
		var getBuiltIn = requireGetBuiltIn();
		var isCallable = requireIsCallable();
		var isPrototypeOf = requireObjectIsPrototypeOf();
		var USE_SYMBOL_AS_UID = requireUseSymbolAsUid();
		var $Object = Object;
		isSymbol = USE_SYMBOL_AS_UID ? function (it) {
			return _typeof(it) == 'symbol';
		} : function (it) {
			var $Symbol = getBuiltIn('Symbol');
			return isCallable($Symbol) && isPrototypeOf($Symbol.prototype, $Object(it));
		};
		return isSymbol;
	}
	var tryToString;
	var hasRequiredTryToString;
	function requireTryToString() {
		if (hasRequiredTryToString) return tryToString;
		hasRequiredTryToString = 1;
		var $String = String;
		tryToString = function tryToString(argument) {
			try {
				return $String(argument);
			} catch (error) {
				return 'Object';
			}
		};
		return tryToString;
	}
	var aCallable;
	var hasRequiredACallable;
	function requireACallable() {
		if (hasRequiredACallable) return aCallable;
		hasRequiredACallable = 1;
		var isCallable = requireIsCallable();
		var tryToString = requireTryToString();
		var $TypeError = TypeError;

		// `Assert: IsCallable(argument) is true`
		aCallable = function aCallable(argument) {
			if (isCallable(argument)) return argument;
			throw new $TypeError(tryToString(argument) + ' is not a function');
		};
		return aCallable;
	}
	var getMethod;
	var hasRequiredGetMethod;
	function requireGetMethod() {
		if (hasRequiredGetMethod) return getMethod;
		hasRequiredGetMethod = 1;
		var aCallable = requireACallable();
		var isNullOrUndefined = requireIsNullOrUndefined();

		// `GetMethod` abstract operation
		// https://tc39.es/ecma262/#sec-getmethod
		getMethod = function getMethod(V, P) {
			var func = V[P];
			return isNullOrUndefined(func) ? undefined : aCallable(func);
		};
		return getMethod;
	}
	var ordinaryToPrimitive;
	var hasRequiredOrdinaryToPrimitive;
	function requireOrdinaryToPrimitive() {
		if (hasRequiredOrdinaryToPrimitive) return ordinaryToPrimitive;
		hasRequiredOrdinaryToPrimitive = 1;
		var call = requireFunctionCall();
		var isCallable = requireIsCallable();
		var isObject = requireIsObject();
		var $TypeError = TypeError;

		// `OrdinaryToPrimitive` abstract operation
		// https://tc39.es/ecma262/#sec-ordinarytoprimitive
		ordinaryToPrimitive = function ordinaryToPrimitive(input, pref) {
			var fn, val;
			if (pref === 'string' && isCallable(fn = input.toString) && !isObject(val = call(fn, input))) return val;
			if (isCallable(fn = input.valueOf) && !isObject(val = call(fn, input))) return val;
			if (pref !== 'string' && isCallable(fn = input.toString) && !isObject(val = call(fn, input))) return val;
			throw new $TypeError("Can't convert object to primitive value");
		};
		return ordinaryToPrimitive;
	}
	var sharedStore = {
		exports: {}
	};
	var isPure;
	var hasRequiredIsPure;
	function requireIsPure() {
		if (hasRequiredIsPure) return isPure;
		hasRequiredIsPure = 1;
		isPure = false;
		return isPure;
	}
	var defineGlobalProperty;
	var hasRequiredDefineGlobalProperty;
	function requireDefineGlobalProperty() {
		if (hasRequiredDefineGlobalProperty) return defineGlobalProperty;
		hasRequiredDefineGlobalProperty = 1;
		var globalThis = requireGlobalThis();

		// eslint-disable-next-line es/no-object-defineproperty -- safe
		var defineProperty = Object.defineProperty;
		defineGlobalProperty = function defineGlobalProperty(key, value) {
			try {
				defineProperty(globalThis, key, {
					value: value,
					configurable: true,
					writable: true
				});
			} catch (error) {
				globalThis[key] = value;
			}
			return value;
		};
		return defineGlobalProperty;
	}
	var hasRequiredSharedStore;
	function requireSharedStore() {
		if (hasRequiredSharedStore) return sharedStore.exports;
		hasRequiredSharedStore = 1;
		var IS_PURE = requireIsPure();
		var globalThis = requireGlobalThis();
		var defineGlobalProperty = requireDefineGlobalProperty();
		var SHARED = '__core-js_shared__';
		var store = sharedStore.exports = globalThis[SHARED] || defineGlobalProperty(SHARED, {});
		(store.versions || (store.versions = [])).push({
			version: '3.51.0',
			mode: IS_PURE ? 'pure' : 'global',
			copyright: '© 2013–2025 Denis Pushkarev (zloirock.ru), 2025–2026 CoreJS Company (core-js.io). All rights reserved.',
			license: 'https://github.com/zloirock/core-js/blob/v3.51.0/LICENSE',
			source: 'https://github.com/zloirock/core-js'
		});
		return sharedStore.exports;
	}
	var shared;
	var hasRequiredShared;
	function requireShared() {
		if (hasRequiredShared) return shared;
		hasRequiredShared = 1;
		var store = requireSharedStore();
		// eslint-disable-next-line es/no-object-create -- safe
		var create = Object.create || Object;
		shared = function shared(key, value) {
			return store[key] || (store[key] = value || create(null));
		};
		return shared;
	}
	var toObject;
	var hasRequiredToObject;
	function requireToObject() {
		if (hasRequiredToObject) return toObject;
		hasRequiredToObject = 1;
		var requireObjectCoercible = requireRequireObjectCoercible();
		var $Object = Object;

		// `ToObject` abstract operation
		// https://tc39.es/ecma262/#sec-toobject
		toObject = function toObject(argument) {
			return $Object(requireObjectCoercible(argument));
		};
		return toObject;
	}
	var hasOwnProperty_1;
	var hasRequiredHasOwnProperty;
	function requireHasOwnProperty() {
		if (hasRequiredHasOwnProperty) return hasOwnProperty_1;
		hasRequiredHasOwnProperty = 1;
		var uncurryThis = requireFunctionUncurryThis();
		var toObject = requireToObject();
		var hasOwnProperty = uncurryThis({}.hasOwnProperty);

		// `HasOwnProperty` abstract operation
		// https://tc39.es/ecma262/#sec-hasownproperty
		// eslint-disable-next-line es/no-object-hasown -- safe
		hasOwnProperty_1 = Object.hasOwn || function hasOwn(it, key) {
			return hasOwnProperty(toObject(it), key);
		};
		return hasOwnProperty_1;
	}
	var uid;
	var hasRequiredUid;
	function requireUid() {
		if (hasRequiredUid) return uid;
		hasRequiredUid = 1;
		var uncurryThis = requireFunctionUncurryThis();
		var id = 0;
		var postfix = Math.random();
		var toString = uncurryThis(1.1.toString);
		uid = function uid(key) {
			return 'Symbol(' + (key === undefined ? '' : key) + ')_' + toString(++id + postfix, 36);
		};
		return uid;
	}
	var wellKnownSymbol;
	var hasRequiredWellKnownSymbol;
	function requireWellKnownSymbol() {
		if (hasRequiredWellKnownSymbol) return wellKnownSymbol;
		hasRequiredWellKnownSymbol = 1;
		var globalThis = requireGlobalThis();
		var shared = requireShared();
		var hasOwn = requireHasOwnProperty();
		var uid = requireUid();
		var NATIVE_SYMBOL = requireSymbolConstructorDetection();
		var USE_SYMBOL_AS_UID = requireUseSymbolAsUid();
		var _Symbol = globalThis.Symbol;
		var WellKnownSymbolsStore = shared('wks');
		var createWellKnownSymbol = USE_SYMBOL_AS_UID ? _Symbol['for'] || _Symbol : _Symbol && _Symbol.withoutSetter || uid;
		wellKnownSymbol = function wellKnownSymbol(name) {
			if (!hasOwn(WellKnownSymbolsStore, name)) {
				WellKnownSymbolsStore[name] = NATIVE_SYMBOL && hasOwn(_Symbol, name) ? _Symbol[name] : createWellKnownSymbol('Symbol.' + name);
			}
			return WellKnownSymbolsStore[name];
		};
		return wellKnownSymbol;
	}
	var toPrimitive;
	var hasRequiredToPrimitive;
	function requireToPrimitive() {
		if (hasRequiredToPrimitive) return toPrimitive;
		hasRequiredToPrimitive = 1;
		var call = requireFunctionCall();
		var isObject = requireIsObject();
		var isSymbol = requireIsSymbol();
		var getMethod = requireGetMethod();
		var ordinaryToPrimitive = requireOrdinaryToPrimitive();
		var wellKnownSymbol = requireWellKnownSymbol();
		var $TypeError = TypeError;
		var TO_PRIMITIVE = wellKnownSymbol('toPrimitive');

		// `ToPrimitive` abstract operation
		// https://tc39.es/ecma262/#sec-toprimitive
		toPrimitive = function toPrimitive(input, pref) {
			if (!isObject(input) || isSymbol(input)) return input;
			var exoticToPrim = getMethod(input, TO_PRIMITIVE);
			var result;
			if (exoticToPrim) {
				if (pref === undefined) pref = 'default';
				result = call(exoticToPrim, input, pref);
				if (!isObject(result) || isSymbol(result)) return result;
				throw new $TypeError("Can't convert object to primitive value");
			}
			if (pref === undefined) pref = 'number';
			return ordinaryToPrimitive(input, pref);
		};
		return toPrimitive;
	}
	var toPropertyKey;
	var hasRequiredToPropertyKey;
	function requireToPropertyKey() {
		if (hasRequiredToPropertyKey) return toPropertyKey;
		hasRequiredToPropertyKey = 1;
		var toPrimitive = requireToPrimitive();
		var isSymbol = requireIsSymbol();

		// `ToPropertyKey` abstract operation
		// https://tc39.es/ecma262/#sec-topropertykey
		toPropertyKey = function toPropertyKey(argument) {
			var key = toPrimitive(argument, 'string');
			return isSymbol(key) ? key : key + '';
		};
		return toPropertyKey;
	}
	var documentCreateElement;
	var hasRequiredDocumentCreateElement;
	function requireDocumentCreateElement() {
		if (hasRequiredDocumentCreateElement) return documentCreateElement;
		hasRequiredDocumentCreateElement = 1;
		var globalThis = requireGlobalThis();
		var isObject = requireIsObject();
		var document = globalThis.document;
		// typeof document.createElement is 'object' in old IE
		var EXISTS = isObject(document) && isObject(document.createElement);
		documentCreateElement = function documentCreateElement(it) {
			return EXISTS ? document.createElement(it) : {};
		};
		return documentCreateElement;
	}
	var ie8DomDefine;
	var hasRequiredIe8DomDefine;
	function requireIe8DomDefine() {
		if (hasRequiredIe8DomDefine) return ie8DomDefine;
		hasRequiredIe8DomDefine = 1;
		var DESCRIPTORS = requireDescriptors();
		var fails = requireFails();
		var createElement = requireDocumentCreateElement();

		// Thanks to IE8 for its funny defineProperty
		ie8DomDefine = !DESCRIPTORS && !fails(function () {
			// eslint-disable-next-line es/no-object-defineproperty -- required for testing
			return Object.defineProperty(createElement('div'), 'a', {
				get: function get() {
					return 7;
				}
			}).a !== 7;
		});
		return ie8DomDefine;
	}
	var hasRequiredObjectGetOwnPropertyDescriptor;
	function requireObjectGetOwnPropertyDescriptor() {
		if (hasRequiredObjectGetOwnPropertyDescriptor) return objectGetOwnPropertyDescriptor;
		hasRequiredObjectGetOwnPropertyDescriptor = 1;
		var DESCRIPTORS = requireDescriptors();
		var call = requireFunctionCall();
		var propertyIsEnumerableModule = requireObjectPropertyIsEnumerable();
		var createPropertyDescriptor = requireCreatePropertyDescriptor();
		var toIndexedObject = requireToIndexedObject();
		var toPropertyKey = requireToPropertyKey();
		var hasOwn = requireHasOwnProperty();
		var IE8_DOM_DEFINE = requireIe8DomDefine();

		// eslint-disable-next-line es/no-object-getownpropertydescriptor -- safe
		var $getOwnPropertyDescriptor = Object.getOwnPropertyDescriptor;

		// `Object.getOwnPropertyDescriptor` method
		// https://tc39.es/ecma262/#sec-object.getownpropertydescriptor
		objectGetOwnPropertyDescriptor.f = DESCRIPTORS ? $getOwnPropertyDescriptor : function getOwnPropertyDescriptor(O, P) {
			O = toIndexedObject(O);
			P = toPropertyKey(P);
			if (IE8_DOM_DEFINE) try {
				return $getOwnPropertyDescriptor(O, P);
			} catch (error) {/* empty */}
			if (hasOwn(O, P)) return createPropertyDescriptor(!call(propertyIsEnumerableModule.f, O, P), O[P]);
		};
		return objectGetOwnPropertyDescriptor;
	}
	var objectDefineProperty = {};
	var v8PrototypeDefineBug;
	var hasRequiredV8PrototypeDefineBug;
	function requireV8PrototypeDefineBug() {
		if (hasRequiredV8PrototypeDefineBug) return v8PrototypeDefineBug;
		hasRequiredV8PrototypeDefineBug = 1;
		var DESCRIPTORS = requireDescriptors();
		var fails = requireFails();

		// V8 ~ Chrome 36-
		// https://bugs.chromium.org/p/v8/issues/detail?id=3334
		v8PrototypeDefineBug = DESCRIPTORS && fails(function () {
			// eslint-disable-next-line es/no-object-defineproperty -- required for testing
			return Object.defineProperty(function () {/* empty */}, 'prototype', {
				value: 42,
				writable: false
			}).prototype !== 42;
		});
		return v8PrototypeDefineBug;
	}
	var anObject;
	var hasRequiredAnObject;
	function requireAnObject() {
		if (hasRequiredAnObject) return anObject;
		hasRequiredAnObject = 1;
		var isObject = requireIsObject();
		var $String = String;
		var $TypeError = TypeError;

		// `Assert: Type(argument) is Object`
		anObject = function anObject(argument) {
			if (isObject(argument)) return argument;
			throw new $TypeError($String(argument) + ' is not an object');
		};
		return anObject;
	}
	var hasRequiredObjectDefineProperty;
	function requireObjectDefineProperty() {
		if (hasRequiredObjectDefineProperty) return objectDefineProperty;
		hasRequiredObjectDefineProperty = 1;
		var DESCRIPTORS = requireDescriptors();
		var IE8_DOM_DEFINE = requireIe8DomDefine();
		var V8_PROTOTYPE_DEFINE_BUG = requireV8PrototypeDefineBug();
		var anObject = requireAnObject();
		var toPropertyKey = requireToPropertyKey();
		var $TypeError = TypeError;
		// eslint-disable-next-line es/no-object-defineproperty -- safe
		var $defineProperty = Object.defineProperty;
		// eslint-disable-next-line es/no-object-getownpropertydescriptor -- safe
		var $getOwnPropertyDescriptor = Object.getOwnPropertyDescriptor;
		var ENUMERABLE = 'enumerable';
		var CONFIGURABLE = 'configurable';
		var WRITABLE = 'writable';

		// `Object.defineProperty` method
		// https://tc39.es/ecma262/#sec-object.defineproperty
		objectDefineProperty.f = DESCRIPTORS ? V8_PROTOTYPE_DEFINE_BUG ? function defineProperty(O, P, Attributes) {
			anObject(O);
			P = toPropertyKey(P);
			anObject(Attributes);
			if (typeof O === 'function' && P === 'prototype' && 'value' in Attributes && WRITABLE in Attributes && !Attributes[WRITABLE]) {
				var current = $getOwnPropertyDescriptor(O, P);
				if (current && current[WRITABLE]) {
					O[P] = Attributes.value;
					Attributes = {
						configurable: CONFIGURABLE in Attributes ? Attributes[CONFIGURABLE] : current[CONFIGURABLE],
						enumerable: ENUMERABLE in Attributes ? Attributes[ENUMERABLE] : current[ENUMERABLE],
						writable: false
					};
				}
			}
			return $defineProperty(O, P, Attributes);
		} : $defineProperty : function defineProperty(O, P, Attributes) {
			anObject(O);
			P = toPropertyKey(P);
			anObject(Attributes);
			if (IE8_DOM_DEFINE) try {
				return $defineProperty(O, P, Attributes);
			} catch (error) {/* empty */}
			if ('get' in Attributes || 'set' in Attributes) throw new $TypeError('Accessors not supported');
			if ('value' in Attributes) O[P] = Attributes.value;
			return O;
		};
		return objectDefineProperty;
	}
	var createNonEnumerableProperty;
	var hasRequiredCreateNonEnumerableProperty;
	function requireCreateNonEnumerableProperty() {
		if (hasRequiredCreateNonEnumerableProperty) return createNonEnumerableProperty;
		hasRequiredCreateNonEnumerableProperty = 1;
		var DESCRIPTORS = requireDescriptors();
		var definePropertyModule = requireObjectDefineProperty();
		var createPropertyDescriptor = requireCreatePropertyDescriptor();
		createNonEnumerableProperty = DESCRIPTORS ? function (object, key, value) {
			return definePropertyModule.f(object, key, createPropertyDescriptor(1, value));
		} : function (object, key, value) {
			object[key] = value;
			return object;
		};
		return createNonEnumerableProperty;
	}
	var makeBuiltIn = {
		exports: {}
	};
	var functionName;
	var hasRequiredFunctionName;
	function requireFunctionName() {
		if (hasRequiredFunctionName) return functionName;
		hasRequiredFunctionName = 1;
		var DESCRIPTORS = requireDescriptors();
		var hasOwn = requireHasOwnProperty();
		var FunctionPrototype = Function.prototype;
		// eslint-disable-next-line es/no-object-getownpropertydescriptor -- safe
		var getDescriptor = DESCRIPTORS && Object.getOwnPropertyDescriptor;
		var EXISTS = hasOwn(FunctionPrototype, 'name');
		// additional protection from minified / mangled / dropped function names
		var PROPER = EXISTS && function something() {/* empty */}.name === 'something';
		var CONFIGURABLE = EXISTS && (!DESCRIPTORS || DESCRIPTORS && getDescriptor(FunctionPrototype, 'name').configurable);
		functionName = {
			EXISTS: EXISTS,
			PROPER: PROPER,
			CONFIGURABLE: CONFIGURABLE
		};
		return functionName;
	}
	var inspectSource;
	var hasRequiredInspectSource;
	function requireInspectSource() {
		if (hasRequiredInspectSource) return inspectSource;
		hasRequiredInspectSource = 1;
		var uncurryThis = requireFunctionUncurryThis();
		var isCallable = requireIsCallable();
		var store = requireSharedStore();
		var functionToString = uncurryThis(Function.toString);

		// this helper broken in `core-js@3.4.1-3.4.4`, so we can't use `shared` helper
		if (!isCallable(store.inspectSource)) {
			store.inspectSource = function (it) {
				return functionToString(it);
			};
		}
		inspectSource = store.inspectSource;
		return inspectSource;
	}
	var weakMapBasicDetection;
	var hasRequiredWeakMapBasicDetection;
	function requireWeakMapBasicDetection() {
		if (hasRequiredWeakMapBasicDetection) return weakMapBasicDetection;
		hasRequiredWeakMapBasicDetection = 1;
		var globalThis = requireGlobalThis();
		var isCallable = requireIsCallable();
		var WeakMap = globalThis.WeakMap;
		weakMapBasicDetection = isCallable(WeakMap) && /native code/.test(String(WeakMap));
		return weakMapBasicDetection;
	}
	var sharedKey;
	var hasRequiredSharedKey;
	function requireSharedKey() {
		if (hasRequiredSharedKey) return sharedKey;
		hasRequiredSharedKey = 1;
		var shared = requireShared();
		var uid = requireUid();
		var keys = shared('keys');
		sharedKey = function sharedKey(key) {
			return keys[key] || (keys[key] = uid(key));
		};
		return sharedKey;
	}
	var hiddenKeys;
	var hasRequiredHiddenKeys;
	function requireHiddenKeys() {
		if (hasRequiredHiddenKeys) return hiddenKeys;
		hasRequiredHiddenKeys = 1;
		hiddenKeys = {};
		return hiddenKeys;
	}
	var internalState;
	var hasRequiredInternalState;
	function requireInternalState() {
		if (hasRequiredInternalState) return internalState;
		hasRequiredInternalState = 1;
		var NATIVE_WEAK_MAP = requireWeakMapBasicDetection();
		var globalThis = requireGlobalThis();
		var isObject = requireIsObject();
		var createNonEnumerableProperty = requireCreateNonEnumerableProperty();
		var hasOwn = requireHasOwnProperty();
		var shared = requireSharedStore();
		var sharedKey = requireSharedKey();
		var hiddenKeys = requireHiddenKeys();
		var OBJECT_ALREADY_INITIALIZED = 'Object already initialized';
		var TypeError = globalThis.TypeError;
		var WeakMap = globalThis.WeakMap;
		var set, get, has;
		var enforce = function enforce(it) {
			return has(it) ? get(it) : set(it, {});
		};
		var getterFor = function getterFor(TYPE) {
			return function (it) {
				var state;
				if (!isObject(it) || (state = get(it)).type !== TYPE) {
					throw new TypeError('Incompatible receiver, ' + TYPE + ' required');
				}
				return state;
			};
		};
		if (NATIVE_WEAK_MAP || shared.state) {
			var store = shared.state || (shared.state = new WeakMap());
			/* eslint-disable no-self-assign -- prototype methods protection */
			store.get = store.get;
			store.has = store.has;
			store.set = store.set;
			/* eslint-enable no-self-assign -- prototype methods protection */
			set = function set(it, metadata) {
				if (store.has(it)) throw new TypeError(OBJECT_ALREADY_INITIALIZED);
				metadata.facade = it;
				store.set(it, metadata);
				return metadata;
			};
			get = function get(it) {
				return store.get(it) || {};
			};
			has = function has(it) {
				return store.has(it);
			};
		} else {
			var STATE = sharedKey('state');
			hiddenKeys[STATE] = true;
			set = function set(it, metadata) {
				if (hasOwn(it, STATE)) throw new TypeError(OBJECT_ALREADY_INITIALIZED);
				metadata.facade = it;
				createNonEnumerableProperty(it, STATE, metadata);
				return metadata;
			};
			get = function get(it) {
				return hasOwn(it, STATE) ? it[STATE] : {};
			};
			has = function has(it) {
				return hasOwn(it, STATE);
			};
		}
		internalState = {
			set: set,
			get: get,
			has: has,
			enforce: enforce,
			getterFor: getterFor
		};
		return internalState;
	}
	var hasRequiredMakeBuiltIn;
	function requireMakeBuiltIn() {
		if (hasRequiredMakeBuiltIn) return makeBuiltIn.exports;
		hasRequiredMakeBuiltIn = 1;
		var uncurryThis = requireFunctionUncurryThis();
		var fails = requireFails();
		var isCallable = requireIsCallable();
		var hasOwn = requireHasOwnProperty();
		var DESCRIPTORS = requireDescriptors();
		var CONFIGURABLE_FUNCTION_NAME = requireFunctionName().CONFIGURABLE;
		var inspectSource = requireInspectSource();
		var InternalStateModule = requireInternalState();
		var enforceInternalState = InternalStateModule.enforce;
		var getInternalState = InternalStateModule.get;
		var $String = String;
		// eslint-disable-next-line es/no-object-defineproperty -- safe
		var defineProperty = Object.defineProperty;
		var stringSlice = uncurryThis(''.slice);
		var replace = uncurryThis(''.replace);
		var join = uncurryThis([].join);
		var CONFIGURABLE_LENGTH = DESCRIPTORS && !fails(function () {
			return defineProperty(function () {/* empty */}, 'length', {
				value: 8
			}).length !== 8;
		});
		var TEMPLATE = String(String).split('String');
		var makeBuiltIn$1 = makeBuiltIn.exports = function (value, name, options) {
			if (stringSlice($String(name), 0, 7) === 'Symbol(') {
				name = '[' + replace($String(name), /^Symbol\(([^)]*)\).*$/, '$1') + ']';
			}
			if (options && options.getter) name = 'get ' + name;
			if (options && options.setter) name = 'set ' + name;
			if (!hasOwn(value, 'name') || CONFIGURABLE_FUNCTION_NAME && value.name !== name) {
				if (DESCRIPTORS) defineProperty(value, 'name', {
					value: name,
					configurable: true
				});else value.name = name;
			}
			if (CONFIGURABLE_LENGTH && options && hasOwn(options, 'arity') && value.length !== options.arity) {
				defineProperty(value, 'length', {
					value: options.arity
				});
			}
			try {
				if (options && hasOwn(options, 'constructor') && options.constructor) {
					if (DESCRIPTORS) defineProperty(value, 'prototype', {
						writable: false
					});
					// in V8 ~ Chrome 53, prototypes of some methods, like `Array.prototype.values`, are non-writable
				} else if (value.prototype) value.prototype = undefined;
			} catch (error) {/* empty */}
			var state = enforceInternalState(value);
			if (!hasOwn(state, 'source')) {
				state.source = join(TEMPLATE, typeof name == 'string' ? name : '');
			}
			return value;
		};

		// add fake Function#toString for correct work wrapped methods / constructors with methods like LoDash isNative
		// eslint-disable-next-line no-extend-native -- required
		Function.prototype.toString = makeBuiltIn$1(function toString() {
			return isCallable(this) && getInternalState(this).source || inspectSource(this);
		}, 'toString');
		return makeBuiltIn.exports;
	}
	var defineBuiltIn;
	var hasRequiredDefineBuiltIn;
	function requireDefineBuiltIn() {
		if (hasRequiredDefineBuiltIn) return defineBuiltIn;
		hasRequiredDefineBuiltIn = 1;
		var isCallable = requireIsCallable();
		var definePropertyModule = requireObjectDefineProperty();
		var makeBuiltIn = requireMakeBuiltIn();
		var defineGlobalProperty = requireDefineGlobalProperty();
		defineBuiltIn = function defineBuiltIn(O, key, value, options) {
			if (!options) options = {};
			var simple = options.enumerable;
			var name = options.name !== undefined ? options.name : key;
			if (isCallable(value)) makeBuiltIn(value, name, options);
			if (options.global) {
				if (simple) O[key] = value;else defineGlobalProperty(key, value);
			} else {
				try {
					if (!options.unsafe) delete O[key];else if (O[key]) simple = true;
				} catch (error) {/* empty */}
				if (simple) O[key] = value;else definePropertyModule.f(O, key, {
					value: value,
					enumerable: false,
					configurable: !options.nonConfigurable,
					writable: !options.nonWritable
				});
			}
			return O;
		};
		return defineBuiltIn;
	}
	var objectGetOwnPropertyNames = {};
	var mathTrunc;
	var hasRequiredMathTrunc;
	function requireMathTrunc() {
		if (hasRequiredMathTrunc) return mathTrunc;
		hasRequiredMathTrunc = 1;
		var ceil = Math.ceil;
		var floor = Math.floor;

		// `Math.trunc` method
		// https://tc39.es/ecma262/#sec-math.trunc
		// eslint-disable-next-line es/no-math-trunc -- safe
		mathTrunc = Math.trunc || function trunc(x) {
			var n = +x;
			return (n > 0 ? floor : ceil)(n);
		};
		return mathTrunc;
	}
	var toIntegerOrInfinity;
	var hasRequiredToIntegerOrInfinity;
	function requireToIntegerOrInfinity() {
		if (hasRequiredToIntegerOrInfinity) return toIntegerOrInfinity;
		hasRequiredToIntegerOrInfinity = 1;
		var trunc = requireMathTrunc();

		// `ToIntegerOrInfinity` abstract operation
		// https://tc39.es/ecma262/#sec-tointegerorinfinity
		toIntegerOrInfinity = function toIntegerOrInfinity(argument) {
			var number = +argument;
			// eslint-disable-next-line no-self-compare -- NaN check
			return number !== number || number === 0 ? 0 : trunc(number);
		};
		return toIntegerOrInfinity;
	}
	var toAbsoluteIndex;
	var hasRequiredToAbsoluteIndex;
	function requireToAbsoluteIndex() {
		if (hasRequiredToAbsoluteIndex) return toAbsoluteIndex;
		hasRequiredToAbsoluteIndex = 1;
		var toIntegerOrInfinity = requireToIntegerOrInfinity();
		var max = Math.max;
		var min = Math.min;

		// Helper for a popular repeating case of the spec:
		// Let integer be ? ToInteger(index).
		// If integer < 0, let result be max((length + integer), 0); else let result be min(integer, length).
		toAbsoluteIndex = function toAbsoluteIndex(index, length) {
			var integer = toIntegerOrInfinity(index);
			return integer < 0 ? max(integer + length, 0) : min(integer, length);
		};
		return toAbsoluteIndex;
	}
	var toLength;
	var hasRequiredToLength;
	function requireToLength() {
		if (hasRequiredToLength) return toLength;
		hasRequiredToLength = 1;
		var toIntegerOrInfinity = requireToIntegerOrInfinity();
		var min = Math.min;

		// `ToLength` abstract operation
		// https://tc39.es/ecma262/#sec-tolength
		toLength = function toLength(argument) {
			var len = toIntegerOrInfinity(argument);
			return len > 0 ? min(len, 0x1FFFFFFFFFFFFF) : 0; // 2 ** 53 - 1 == 9007199254740991
		};
		return toLength;
	}
	var lengthOfArrayLike;
	var hasRequiredLengthOfArrayLike;
	function requireLengthOfArrayLike() {
		if (hasRequiredLengthOfArrayLike) return lengthOfArrayLike;
		hasRequiredLengthOfArrayLike = 1;
		var toLength = requireToLength();

		// `LengthOfArrayLike` abstract operation
		// https://tc39.es/ecma262/#sec-lengthofarraylike
		lengthOfArrayLike = function lengthOfArrayLike(obj) {
			return toLength(obj.length);
		};
		return lengthOfArrayLike;
	}
	var arrayIncludes;
	var hasRequiredArrayIncludes;
	function requireArrayIncludes() {
		if (hasRequiredArrayIncludes) return arrayIncludes;
		hasRequiredArrayIncludes = 1;
		var toIndexedObject = requireToIndexedObject();
		var toAbsoluteIndex = requireToAbsoluteIndex();
		var lengthOfArrayLike = requireLengthOfArrayLike();

		// `Array.prototype.{ indexOf, includes }` methods implementation
		var createMethod = function createMethod(IS_INCLUDES) {
			return function ($this, el, fromIndex) {
				var O = toIndexedObject($this);
				var length = lengthOfArrayLike(O);
				if (length === 0) return !IS_INCLUDES && -1;
				var index = toAbsoluteIndex(fromIndex, length);
				var value;
				// Array#includes uses SameValueZero equality algorithm
				// eslint-disable-next-line no-self-compare -- NaN check
				if (IS_INCLUDES && el !== el) while (length > index) {
					value = O[index++];
					// eslint-disable-next-line no-self-compare -- NaN check
					if (value !== value) return true;
					// Array#indexOf ignores holes, Array#includes - not
				} else for (; length > index; index++) {
					if ((IS_INCLUDES || index in O) && O[index] === el) return IS_INCLUDES || index || 0;
				}
				return !IS_INCLUDES && -1;
			};
		};
		arrayIncludes = {
			// `Array.prototype.includes` method
			// https://tc39.es/ecma262/#sec-array.prototype.includes
			includes: createMethod(true),
			// `Array.prototype.indexOf` method
			// https://tc39.es/ecma262/#sec-array.prototype.indexof
			indexOf: createMethod(false)
		};
		return arrayIncludes;
	}
	var objectKeysInternal;
	var hasRequiredObjectKeysInternal;
	function requireObjectKeysInternal() {
		if (hasRequiredObjectKeysInternal) return objectKeysInternal;
		hasRequiredObjectKeysInternal = 1;
		var uncurryThis = requireFunctionUncurryThis();
		var hasOwn = requireHasOwnProperty();
		var toIndexedObject = requireToIndexedObject();
		var indexOf = requireArrayIncludes().indexOf;
		var hiddenKeys = requireHiddenKeys();
		var push = uncurryThis([].push);
		objectKeysInternal = function objectKeysInternal(object, names) {
			var O = toIndexedObject(object);
			var i = 0;
			var result = [];
			var key;
			for (key in O) !hasOwn(hiddenKeys, key) && hasOwn(O, key) && push(result, key);
			// Don't enum bug & hidden keys
			while (names.length > i) if (hasOwn(O, key = names[i++])) {
				~indexOf(result, key) || push(result, key);
			}
			return result;
		};
		return objectKeysInternal;
	}
	var enumBugKeys;
	var hasRequiredEnumBugKeys;
	function requireEnumBugKeys() {
		if (hasRequiredEnumBugKeys) return enumBugKeys;
		hasRequiredEnumBugKeys = 1;
		// IE8- don't enum bug keys
		enumBugKeys = ['constructor', 'hasOwnProperty', 'isPrototypeOf', 'propertyIsEnumerable', 'toLocaleString', 'toString', 'valueOf'];
		return enumBugKeys;
	}
	var hasRequiredObjectGetOwnPropertyNames;
	function requireObjectGetOwnPropertyNames() {
		if (hasRequiredObjectGetOwnPropertyNames) return objectGetOwnPropertyNames;
		hasRequiredObjectGetOwnPropertyNames = 1;
		var internalObjectKeys = requireObjectKeysInternal();
		var enumBugKeys = requireEnumBugKeys();
		var hiddenKeys = enumBugKeys.concat('length', 'prototype');

		// `Object.getOwnPropertyNames` method
		// https://tc39.es/ecma262/#sec-object.getownpropertynames
		// eslint-disable-next-line es/no-object-getownpropertynames -- safe
		objectGetOwnPropertyNames.f = Object.getOwnPropertyNames || function getOwnPropertyNames(O) {
			return internalObjectKeys(O, hiddenKeys);
		};
		return objectGetOwnPropertyNames;
	}
	var objectGetOwnPropertySymbols = {};
	var hasRequiredObjectGetOwnPropertySymbols;
	function requireObjectGetOwnPropertySymbols() {
		if (hasRequiredObjectGetOwnPropertySymbols) return objectGetOwnPropertySymbols;
		hasRequiredObjectGetOwnPropertySymbols = 1;
		// eslint-disable-next-line es/no-object-getownpropertysymbols -- safe
		objectGetOwnPropertySymbols.f = Object.getOwnPropertySymbols;
		return objectGetOwnPropertySymbols;
	}
	var ownKeys;
	var hasRequiredOwnKeys;
	function requireOwnKeys() {
		if (hasRequiredOwnKeys) return ownKeys;
		hasRequiredOwnKeys = 1;
		var getBuiltIn = requireGetBuiltIn();
		var uncurryThis = requireFunctionUncurryThis();
		var getOwnPropertyNamesModule = requireObjectGetOwnPropertyNames();
		var getOwnPropertySymbolsModule = requireObjectGetOwnPropertySymbols();
		var anObject = requireAnObject();
		var concat = uncurryThis([].concat);

		// all object keys, includes non-enumerable and symbols
		ownKeys = getBuiltIn('Reflect', 'ownKeys') || function ownKeys(it) {
			var keys = getOwnPropertyNamesModule.f(anObject(it));
			var getOwnPropertySymbols = getOwnPropertySymbolsModule.f;
			return getOwnPropertySymbols ? concat(keys, getOwnPropertySymbols(it)) : keys;
		};
		return ownKeys;
	}
	var copyConstructorProperties;
	var hasRequiredCopyConstructorProperties;
	function requireCopyConstructorProperties() {
		if (hasRequiredCopyConstructorProperties) return copyConstructorProperties;
		hasRequiredCopyConstructorProperties = 1;
		var hasOwn = requireHasOwnProperty();
		var ownKeys = requireOwnKeys();
		var getOwnPropertyDescriptorModule = requireObjectGetOwnPropertyDescriptor();
		var definePropertyModule = requireObjectDefineProperty();
		copyConstructorProperties = function copyConstructorProperties(target, source, exceptions) {
			var keys = ownKeys(source);
			var defineProperty = definePropertyModule.f;
			var getOwnPropertyDescriptor = getOwnPropertyDescriptorModule.f;
			for (var i = 0; i < keys.length; i++) {
				var key = keys[i];
				if (!hasOwn(target, key) && !(exceptions && hasOwn(exceptions, key))) {
					defineProperty(target, key, getOwnPropertyDescriptor(source, key));
				}
			}
		};
		return copyConstructorProperties;
	}
	var isForced_1;
	var hasRequiredIsForced;
	function requireIsForced() {
		if (hasRequiredIsForced) return isForced_1;
		hasRequiredIsForced = 1;
		var fails = requireFails();
		var isCallable = requireIsCallable();
		var replacement = /#|\.prototype\./;
		var isForced = function isForced(feature, detection) {
			var value = data[normalize(feature)];
			return value === POLYFILL ? true : value === NATIVE ? false : isCallable(detection) ? fails(detection) : !!detection;
		};
		var normalize = isForced.normalize = function (string) {
			return String(string).replace(replacement, '.').toLowerCase();
		};
		var data = isForced.data = {};
		var NATIVE = isForced.NATIVE = 'N';
		var POLYFILL = isForced.POLYFILL = 'P';
		isForced_1 = isForced;
		return isForced_1;
	}
	var _export;
	var hasRequired_export;
	function require_export() {
		if (hasRequired_export) return _export;
		hasRequired_export = 1;
		var globalThis = requireGlobalThis();
		var getOwnPropertyDescriptor = requireObjectGetOwnPropertyDescriptor().f;
		var createNonEnumerableProperty = requireCreateNonEnumerableProperty();
		var defineBuiltIn = requireDefineBuiltIn();
		var defineGlobalProperty = requireDefineGlobalProperty();
		var copyConstructorProperties = requireCopyConstructorProperties();
		var isForced = requireIsForced();

		/*
			options.target         - name of the target object
			options.global         - target is the global object
			options.stat           - export as static methods of target
			options.proto          - export as prototype methods of target
			options.real           - real prototype method for the `pure` version
			options.forced         - export even if the native feature is available
			options.bind           - bind methods to the target, required for the `pure` version
			options.wrap           - wrap constructors to preventing global pollution, required for the `pure` version
			options.unsafe         - use the simple assignment of property instead of delete + defineProperty
			options.sham           - add a flag to not completely full polyfills
			options.enumerable     - export as enumerable property
			options.dontCallGetSet - prevent calling a getter on target
			options.name           - the .name of the function if it does not match the key
		*/
		_export = function _export(options, source) {
			var TARGET = options.target;
			var GLOBAL = options.global;
			var STATIC = options.stat;
			var FORCED, target, key, targetProperty, sourceProperty, descriptor;
			if (GLOBAL) {
				target = globalThis;
			} else if (STATIC) {
				target = globalThis[TARGET] || defineGlobalProperty(TARGET, {});
			} else {
				target = globalThis[TARGET] && globalThis[TARGET].prototype;
			}
			if (target) for (key in source) {
				sourceProperty = source[key];
				if (options.dontCallGetSet) {
					descriptor = getOwnPropertyDescriptor(target, key);
					targetProperty = descriptor && descriptor.value;
				} else targetProperty = target[key];
				FORCED = isForced(GLOBAL ? key : TARGET + (STATIC ? '.' : '#') + key, options.forced);
				// contained in target
				if (!FORCED && targetProperty !== undefined) {
					if (_typeof(sourceProperty) == _typeof(targetProperty)) continue;
					copyConstructorProperties(sourceProperty, targetProperty);
				}
				// add a flag to not completely full polyfills
				if (options.sham || targetProperty && targetProperty.sham) {
					createNonEnumerableProperty(sourceProperty, 'sham', true);
				}
				defineBuiltIn(target, key, sourceProperty, options);
			}
		};
		return _export;
	}
	var toStringTagSupport;
	var hasRequiredToStringTagSupport;
	function requireToStringTagSupport() {
		if (hasRequiredToStringTagSupport) return toStringTagSupport;
		hasRequiredToStringTagSupport = 1;
		var wellKnownSymbol = requireWellKnownSymbol();
		var TO_STRING_TAG = wellKnownSymbol('toStringTag');
		var test = {};
		// eslint-disable-next-line unicorn/no-immediate-mutation -- ES3 syntax limitation
		test[TO_STRING_TAG] = 'z';
		toStringTagSupport = String(test) === '[object z]';
		return toStringTagSupport;
	}
	var classof;
	var hasRequiredClassof;
	function requireClassof() {
		if (hasRequiredClassof) return classof;
		hasRequiredClassof = 1;
		var TO_STRING_TAG_SUPPORT = requireToStringTagSupport();
		var isCallable = requireIsCallable();
		var classofRaw = requireClassofRaw();
		var wellKnownSymbol = requireWellKnownSymbol();
		var TO_STRING_TAG = wellKnownSymbol('toStringTag');
		var $Object = Object;

		// ES3 wrong here
		var CORRECT_ARGUMENTS = classofRaw(function () {
			return arguments;
		}()) === 'Arguments';

		// fallback for IE11 Script Access Denied error
		var tryGet = function tryGet(it, key) {
			try {
				return it[key];
			} catch (error) {/* empty */}
		};

		// getting tag from ES6+ `Object.prototype.toString`
		classof = TO_STRING_TAG_SUPPORT ? classofRaw : function (it) {
			var O, tag, result;
			return it === undefined ? 'Undefined' : it === null ? 'Null'
			// @@toStringTag case
			: typeof (tag = tryGet(O = $Object(it), TO_STRING_TAG)) == 'string' ? tag
			// builtinTag case
			: CORRECT_ARGUMENTS ? classofRaw(O)
			// ES3 arguments fallback
			: (result = classofRaw(O)) === 'Object' && isCallable(O.callee) ? 'Arguments' : result;
		};
		return classof;
	}
	var toString;
	var hasRequiredToString;
	function requireToString() {
		if (hasRequiredToString) return toString;
		hasRequiredToString = 1;
		var classof = requireClassof();
		var $String = String;
		toString = function toString(argument) {
			if (classof(argument) === 'Symbol') throw new TypeError('Cannot convert a Symbol value to a string');
			return $String(argument);
		};
		return toString;
	}
	var objectDefineProperties = {};
	var objectKeys;
	var hasRequiredObjectKeys;
	function requireObjectKeys() {
		if (hasRequiredObjectKeys) return objectKeys;
		hasRequiredObjectKeys = 1;
		var internalObjectKeys = requireObjectKeysInternal();
		var enumBugKeys = requireEnumBugKeys();

		// `Object.keys` method
		// https://tc39.es/ecma262/#sec-object.keys
		// eslint-disable-next-line es/no-object-keys -- safe
		objectKeys = Object.keys || function keys(O) {
			return internalObjectKeys(O, enumBugKeys);
		};
		return objectKeys;
	}
	var hasRequiredObjectDefineProperties;
	function requireObjectDefineProperties() {
		if (hasRequiredObjectDefineProperties) return objectDefineProperties;
		hasRequiredObjectDefineProperties = 1;
		var DESCRIPTORS = requireDescriptors();
		var V8_PROTOTYPE_DEFINE_BUG = requireV8PrototypeDefineBug();
		var definePropertyModule = requireObjectDefineProperty();
		var anObject = requireAnObject();
		var toIndexedObject = requireToIndexedObject();
		var objectKeys = requireObjectKeys();

		// `Object.defineProperties` method
		// https://tc39.es/ecma262/#sec-object.defineproperties
		// eslint-disable-next-line es/no-object-defineproperties -- safe
		objectDefineProperties.f = DESCRIPTORS && !V8_PROTOTYPE_DEFINE_BUG ? Object.defineProperties : function defineProperties(O, Properties) {
			anObject(O);
			var props = toIndexedObject(Properties);
			var keys = objectKeys(Properties);
			var length = keys.length;
			var index = 0;
			var key;
			while (length > index) definePropertyModule.f(O, key = keys[index++], props[key]);
			return O;
		};
		return objectDefineProperties;
	}
	var html;
	var hasRequiredHtml;
	function requireHtml() {
		if (hasRequiredHtml) return html;
		hasRequiredHtml = 1;
		var getBuiltIn = requireGetBuiltIn();
		html = getBuiltIn('document', 'documentElement');
		return html;
	}
	var objectCreate;
	var hasRequiredObjectCreate;
	function requireObjectCreate() {
		if (hasRequiredObjectCreate) return objectCreate;
		hasRequiredObjectCreate = 1;
		/* global ActiveXObject -- old IE, WSH */
		var anObject = requireAnObject();
		var definePropertiesModule = requireObjectDefineProperties();
		var enumBugKeys = requireEnumBugKeys();
		var hiddenKeys = requireHiddenKeys();
		var html = requireHtml();
		var documentCreateElement = requireDocumentCreateElement();
		var sharedKey = requireSharedKey();
		var GT = '>';
		var LT = '<';
		var PROTOTYPE = 'prototype';
		var SCRIPT = 'script';
		var IE_PROTO = sharedKey('IE_PROTO');
		var EmptyConstructor = function EmptyConstructor() {/* empty */};
		var scriptTag = function scriptTag(content) {
			return LT + SCRIPT + GT + content + LT + '/' + SCRIPT + GT;
		};

		// Create object with fake `null` prototype: use ActiveX Object with cleared prototype
		var NullProtoObjectViaActiveX = function NullProtoObjectViaActiveX(activeXDocument) {
			activeXDocument.write(scriptTag(''));
			activeXDocument.close();
			var temp = activeXDocument.parentWindow.Object;
			// eslint-disable-next-line no-useless-assignment -- avoid memory leak
			activeXDocument = null;
			return temp;
		};

		// Create object with fake `null` prototype: use iframe Object with cleared prototype
		var NullProtoObjectViaIFrame = function NullProtoObjectViaIFrame() {
			// Thrash, waste and sodomy: IE GC bug
			var iframe = documentCreateElement('iframe');
			var JS = 'java' + SCRIPT + ':';
			var iframeDocument;
			iframe.style.display = 'none';
			html.appendChild(iframe);
			// https://github.com/zloirock/core-js/issues/475
			iframe.src = String(JS);
			iframeDocument = iframe.contentWindow.document;
			iframeDocument.open();
			iframeDocument.write(scriptTag('document.F=Object'));
			iframeDocument.close();
			return iframeDocument.F;
		};

		// Check for document.domain and active x support
		// No need to use active x approach when document.domain is not set
		// see https://github.com/es-shims/es5-shim/issues/150
		// variation of https://github.com/kitcambridge/es5-shim/commit/4f738ac066346
		// avoid IE GC bug
		var activeXDocument;
		var _NullProtoObject = function NullProtoObject() {
			try {
				activeXDocument = new ActiveXObject('htmlfile');
			} catch (error) {/* ignore */}
			_NullProtoObject = typeof document != 'undefined' ? document.domain && activeXDocument ? NullProtoObjectViaActiveX(activeXDocument) // old IE
			: NullProtoObjectViaIFrame() : NullProtoObjectViaActiveX(activeXDocument); // WSH
			var length = enumBugKeys.length;
			while (length--) delete _NullProtoObject[PROTOTYPE][enumBugKeys[length]];
			return _NullProtoObject();
		};
		hiddenKeys[IE_PROTO] = true;

		// `Object.create` method
		// https://tc39.es/ecma262/#sec-object.create
		// eslint-disable-next-line es/no-object-create -- safe
		objectCreate = Object.create || function create(O, Properties) {
			var result;
			if (O !== null) {
				EmptyConstructor[PROTOTYPE] = anObject(O);
				result = new EmptyConstructor();
				EmptyConstructor[PROTOTYPE] = null;
				// add "__proto__" for Object.getPrototypeOf polyfill
				result[IE_PROTO] = O;
			} else result = _NullProtoObject();
			return Properties === undefined ? result : definePropertiesModule.f(result, Properties);
		};
		return objectCreate;
	}
	var objectGetOwnPropertyNamesExternal = {};
	var arraySlice;
	var hasRequiredArraySlice;
	function requireArraySlice() {
		if (hasRequiredArraySlice) return arraySlice;
		hasRequiredArraySlice = 1;
		var uncurryThis = requireFunctionUncurryThis();
		arraySlice = uncurryThis([].slice);
		return arraySlice;
	}
	var hasRequiredObjectGetOwnPropertyNamesExternal;
	function requireObjectGetOwnPropertyNamesExternal() {
		if (hasRequiredObjectGetOwnPropertyNamesExternal) return objectGetOwnPropertyNamesExternal;
		hasRequiredObjectGetOwnPropertyNamesExternal = 1;
		/* eslint-disable es/no-object-getownpropertynames -- safe */
		var classof = requireClassofRaw();
		var toIndexedObject = requireToIndexedObject();
		var $getOwnPropertyNames = requireObjectGetOwnPropertyNames().f;
		var arraySlice = requireArraySlice();
		var windowNames = (typeof window === "undefined" ? "undefined" : _typeof(window)) == 'object' && window && Object.getOwnPropertyNames ? Object.getOwnPropertyNames(window) : [];
		var getWindowNames = function getWindowNames(it) {
			try {
				return $getOwnPropertyNames(it);
			} catch (error) {
				return arraySlice(windowNames);
			}
		};

		// fallback for IE11 buggy Object.getOwnPropertyNames with iframe and window
		objectGetOwnPropertyNamesExternal.f = function getOwnPropertyNames(it) {
			return windowNames && classof(it) === 'Window' ? getWindowNames(it) : $getOwnPropertyNames(toIndexedObject(it));
		};
		return objectGetOwnPropertyNamesExternal;
	}
	var defineBuiltInAccessor;
	var hasRequiredDefineBuiltInAccessor;
	function requireDefineBuiltInAccessor() {
		if (hasRequiredDefineBuiltInAccessor) return defineBuiltInAccessor;
		hasRequiredDefineBuiltInAccessor = 1;
		var makeBuiltIn = requireMakeBuiltIn();
		var defineProperty = requireObjectDefineProperty();
		defineBuiltInAccessor = function defineBuiltInAccessor(target, name, descriptor) {
			if (descriptor.get) makeBuiltIn(descriptor.get, name, {
				getter: true
			});
			if (descriptor.set) makeBuiltIn(descriptor.set, name, {
				setter: true
			});
			return defineProperty.f(target, name, descriptor);
		};
		return defineBuiltInAccessor;
	}
	var wellKnownSymbolWrapped = {};
	var hasRequiredWellKnownSymbolWrapped;
	function requireWellKnownSymbolWrapped() {
		if (hasRequiredWellKnownSymbolWrapped) return wellKnownSymbolWrapped;
		hasRequiredWellKnownSymbolWrapped = 1;
		var wellKnownSymbol = requireWellKnownSymbol();
		wellKnownSymbolWrapped.f = wellKnownSymbol;
		return wellKnownSymbolWrapped;
	}
	var path;
	var hasRequiredPath;
	function requirePath() {
		if (hasRequiredPath) return path;
		hasRequiredPath = 1;
		var globalThis = requireGlobalThis();
		path = globalThis;
		return path;
	}
	var wellKnownSymbolDefine;
	var hasRequiredWellKnownSymbolDefine;
	function requireWellKnownSymbolDefine() {
		if (hasRequiredWellKnownSymbolDefine) return wellKnownSymbolDefine;
		hasRequiredWellKnownSymbolDefine = 1;
		var path = requirePath();
		var hasOwn = requireHasOwnProperty();
		var wrappedWellKnownSymbolModule = requireWellKnownSymbolWrapped();
		var defineProperty = requireObjectDefineProperty().f;
		wellKnownSymbolDefine = function wellKnownSymbolDefine(NAME) {
			var _Symbol2 = path.Symbol || (path.Symbol = {});
			if (!hasOwn(_Symbol2, NAME)) defineProperty(_Symbol2, NAME, {
				value: wrappedWellKnownSymbolModule.f(NAME)
			});
		};
		return wellKnownSymbolDefine;
	}
	var symbolDefineToPrimitive;
	var hasRequiredSymbolDefineToPrimitive;
	function requireSymbolDefineToPrimitive() {
		if (hasRequiredSymbolDefineToPrimitive) return symbolDefineToPrimitive;
		hasRequiredSymbolDefineToPrimitive = 1;
		var call = requireFunctionCall();
		var getBuiltIn = requireGetBuiltIn();
		var wellKnownSymbol = requireWellKnownSymbol();
		var defineBuiltIn = requireDefineBuiltIn();
		symbolDefineToPrimitive = function symbolDefineToPrimitive() {
			var _Symbol3 = getBuiltIn('Symbol');
			var SymbolPrototype = _Symbol3 && _Symbol3.prototype;
			var valueOf = SymbolPrototype && SymbolPrototype.valueOf;
			var TO_PRIMITIVE = wellKnownSymbol('toPrimitive');
			if (SymbolPrototype && !SymbolPrototype[TO_PRIMITIVE]) {
				// `Symbol.prototype[@@toPrimitive]` method
				// https://tc39.es/ecma262/#sec-symbol.prototype-@@toprimitive
				// eslint-disable-next-line no-unused-vars -- required for .length
				defineBuiltIn(SymbolPrototype, TO_PRIMITIVE, function (hint) {
					return call(valueOf, this);
				}, {
					arity: 1
				});
			}
		};
		return symbolDefineToPrimitive;
	}
	var setToStringTag;
	var hasRequiredSetToStringTag;
	function requireSetToStringTag() {
		if (hasRequiredSetToStringTag) return setToStringTag;
		hasRequiredSetToStringTag = 1;
		var defineProperty = requireObjectDefineProperty().f;
		var hasOwn = requireHasOwnProperty();
		var wellKnownSymbol = requireWellKnownSymbol();
		var TO_STRING_TAG = wellKnownSymbol('toStringTag');
		setToStringTag = function setToStringTag(target, TAG, STATIC) {
			if (target && !STATIC) target = target.prototype;
			if (target && !hasOwn(target, TO_STRING_TAG)) {
				defineProperty(target, TO_STRING_TAG, {
					configurable: true,
					value: TAG
				});
			}
		};
		return setToStringTag;
	}
	var functionUncurryThisClause;
	var hasRequiredFunctionUncurryThisClause;
	function requireFunctionUncurryThisClause() {
		if (hasRequiredFunctionUncurryThisClause) return functionUncurryThisClause;
		hasRequiredFunctionUncurryThisClause = 1;
		var classofRaw = requireClassofRaw();
		var uncurryThis = requireFunctionUncurryThis();
		functionUncurryThisClause = function functionUncurryThisClause(fn) {
			// Nashorn bug:
			//   https://github.com/zloirock/core-js/issues/1128
			//   https://github.com/zloirock/core-js/issues/1130
			if (classofRaw(fn) === 'Function') return uncurryThis(fn);
		};
		return functionUncurryThisClause;
	}
	var functionBindContext;
	var hasRequiredFunctionBindContext;
	function requireFunctionBindContext() {
		if (hasRequiredFunctionBindContext) return functionBindContext;
		hasRequiredFunctionBindContext = 1;
		var uncurryThis = requireFunctionUncurryThisClause();
		var aCallable = requireACallable();
		var NATIVE_BIND = requireFunctionBindNative();
		var bind = uncurryThis(uncurryThis.bind);

		// optional / simple context binding
		functionBindContext = function functionBindContext(fn, that) {
			aCallable(fn);
			return that === undefined ? fn : NATIVE_BIND ? bind(fn, that) : function /* ...args */
			() {
				return fn.apply(that, arguments);
			};
		};
		return functionBindContext;
	}
	var isArray;
	var hasRequiredIsArray;
	function requireIsArray() {
		if (hasRequiredIsArray) return isArray;
		hasRequiredIsArray = 1;
		var classof = requireClassofRaw();

		// `IsArray` abstract operation
		// https://tc39.es/ecma262/#sec-isarray
		// eslint-disable-next-line es/no-array-isarray -- safe
		isArray = Array.isArray || function isArray(argument) {
			return classof(argument) === 'Array';
		};
		return isArray;
	}
	var isConstructor;
	var hasRequiredIsConstructor;
	function requireIsConstructor() {
		if (hasRequiredIsConstructor) return isConstructor;
		hasRequiredIsConstructor = 1;
		var uncurryThis = requireFunctionUncurryThis();
		var fails = requireFails();
		var isCallable = requireIsCallable();
		var classof = requireClassof();
		var getBuiltIn = requireGetBuiltIn();
		var inspectSource = requireInspectSource();
		var noop = function noop() {/* empty */};
		var construct = getBuiltIn('Reflect', 'construct');
		var constructorRegExp = /^\s*(?:class|function)\b/;
		var exec = uncurryThis(constructorRegExp.exec);
		var INCORRECT_TO_STRING = !constructorRegExp.test(noop);
		var isConstructorModern = function isConstructor(argument) {
			if (!isCallable(argument)) return false;
			try {
				construct(noop, [], argument);
				return true;
			} catch (error) {
				return false;
			}
		};
		var isConstructorLegacy = function isConstructor(argument) {
			if (!isCallable(argument)) return false;
			switch (classof(argument)) {
				case 'AsyncFunction':
				case 'GeneratorFunction':
				case 'AsyncGeneratorFunction':
					return false;
			}
			try {
				// we can't check .prototype since constructors produced by .bind haven't it
				// `Function#toString` throws on some built-it function in some legacy engines
				// (for example, `DOMQuad` and similar in FF41-)
				return INCORRECT_TO_STRING || !!exec(constructorRegExp, inspectSource(argument));
			} catch (error) {
				return true;
			}
		};
		isConstructorLegacy.sham = true;

		// `IsConstructor` abstract operation
		// https://tc39.es/ecma262/#sec-isconstructor
		isConstructor = !construct || fails(function () {
			var called;
			return isConstructorModern(isConstructorModern.call) || !isConstructorModern(Object) || !isConstructorModern(function () {
				called = true;
			}) || called;
		}) ? isConstructorLegacy : isConstructorModern;
		return isConstructor;
	}
	var arraySpeciesConstructor;
	var hasRequiredArraySpeciesConstructor;
	function requireArraySpeciesConstructor() {
		if (hasRequiredArraySpeciesConstructor) return arraySpeciesConstructor;
		hasRequiredArraySpeciesConstructor = 1;
		var isArray = requireIsArray();
		var isConstructor = requireIsConstructor();
		var isObject = requireIsObject();
		var wellKnownSymbol = requireWellKnownSymbol();
		var SPECIES = wellKnownSymbol('species');
		var $Array = Array;

		// a part of `ArraySpeciesCreate` abstract operation
		// https://tc39.es/ecma262/#sec-arrayspeciescreate
		arraySpeciesConstructor = function arraySpeciesConstructor(originalArray) {
			var C;
			if (isArray(originalArray)) {
				C = originalArray.constructor;
				// cross-realm fallback
				if (isConstructor(C) && (C === $Array || isArray(C.prototype))) C = undefined;else if (isObject(C)) {
					C = C[SPECIES];
					if (C === null) C = undefined;
				}
			}
			return C === undefined ? $Array : C;
		};
		return arraySpeciesConstructor;
	}
	var arraySpeciesCreate;
	var hasRequiredArraySpeciesCreate;
	function requireArraySpeciesCreate() {
		if (hasRequiredArraySpeciesCreate) return arraySpeciesCreate;
		hasRequiredArraySpeciesCreate = 1;
		var arraySpeciesConstructor = requireArraySpeciesConstructor();

		// `ArraySpeciesCreate` abstract operation
		// https://tc39.es/ecma262/#sec-arrayspeciescreate
		arraySpeciesCreate = function arraySpeciesCreate(originalArray, length) {
			return new (arraySpeciesConstructor(originalArray))(length === 0 ? 0 : length);
		};
		return arraySpeciesCreate;
	}
	var createProperty;
	var hasRequiredCreateProperty;
	function requireCreateProperty() {
		if (hasRequiredCreateProperty) return createProperty;
		hasRequiredCreateProperty = 1;
		var DESCRIPTORS = requireDescriptors();
		var definePropertyModule = requireObjectDefineProperty();
		var createPropertyDescriptor = requireCreatePropertyDescriptor();
		createProperty = function createProperty(object, key, value) {
			if (DESCRIPTORS) definePropertyModule.f(object, key, createPropertyDescriptor(0, value));else object[key] = value;
		};
		return createProperty;
	}
	var arrayIteration;
	var hasRequiredArrayIteration;
	function requireArrayIteration() {
		if (hasRequiredArrayIteration) return arrayIteration;
		hasRequiredArrayIteration = 1;
		var bind = requireFunctionBindContext();
		var IndexedObject = requireIndexedObject();
		var toObject = requireToObject();
		var lengthOfArrayLike = requireLengthOfArrayLike();
		var arraySpeciesCreate = requireArraySpeciesCreate();
		var createProperty = requireCreateProperty();

		// `Array.prototype.{ forEach, map, filter, some, every, find, findIndex, filterReject }` methods implementation
		var createMethod = function createMethod(TYPE) {
			var IS_MAP = TYPE === 1;
			var IS_FILTER = TYPE === 2;
			var IS_SOME = TYPE === 3;
			var IS_EVERY = TYPE === 4;
			var IS_FIND_INDEX = TYPE === 6;
			var IS_FILTER_REJECT = TYPE === 7;
			var NO_HOLES = TYPE === 5 || IS_FIND_INDEX;
			return function ($this, callbackfn, that) {
				var O = toObject($this);
				var self = IndexedObject(O);
				var length = lengthOfArrayLike(self);
				var boundFunction = bind(callbackfn, that);
				var index = 0;
				var resIndex = 0;
				var target = IS_MAP ? arraySpeciesCreate($this, length) : IS_FILTER || IS_FILTER_REJECT ? arraySpeciesCreate($this, 0) : undefined;
				var value, result;
				for (; length > index; index++) if (NO_HOLES || index in self) {
					value = self[index];
					result = boundFunction(value, index, O);
					if (TYPE) {
						if (IS_MAP) createProperty(target, index, result); // map
						else if (result) switch (TYPE) {
							case 3:
								return true;
							// some
							case 5:
								return value;
							// find
							case 6:
								return index;
							// findIndex
							case 2:
								createProperty(target, resIndex++, value);
							// filter
						} else switch (TYPE) {
							case 4:
								return false;
							// every
							case 7:
								createProperty(target, resIndex++, value);
							// filterReject
						}
					}
				}
				return IS_FIND_INDEX ? -1 : IS_SOME || IS_EVERY ? IS_EVERY : target;
			};
		};
		arrayIteration = {
			// `Array.prototype.forEach` method
			// https://tc39.es/ecma262/#sec-array.prototype.foreach
			forEach: createMethod(0),
			// `Array.prototype.map` method
			// https://tc39.es/ecma262/#sec-array.prototype.map
			map: createMethod(1),
			// `Array.prototype.filter` method
			// https://tc39.es/ecma262/#sec-array.prototype.filter
			filter: createMethod(2),
			// `Array.prototype.some` method
			// https://tc39.es/ecma262/#sec-array.prototype.some
			some: createMethod(3),
			// `Array.prototype.every` method
			// https://tc39.es/ecma262/#sec-array.prototype.every
			every: createMethod(4),
			// `Array.prototype.find` method
			// https://tc39.es/ecma262/#sec-array.prototype.find
			find: createMethod(5),
			// `Array.prototype.findIndex` method
			// https://tc39.es/ecma262/#sec-array.prototype.findIndex
			findIndex: createMethod(6),
			// `Array.prototype.filterReject` method
			// https://github.com/tc39/proposal-array-filtering
			filterReject: createMethod(7)
		};
		return arrayIteration;
	}
	var hasRequiredEs_symbol_constructor;
	function requireEs_symbol_constructor() {
		if (hasRequiredEs_symbol_constructor) return es_symbol_constructor;
		hasRequiredEs_symbol_constructor = 1;
		var $ = require_export();
		var globalThis = requireGlobalThis();
		var call = requireFunctionCall();
		var uncurryThis = requireFunctionUncurryThis();
		var IS_PURE = requireIsPure();
		var DESCRIPTORS = requireDescriptors();
		var NATIVE_SYMBOL = requireSymbolConstructorDetection();
		var fails = requireFails();
		var hasOwn = requireHasOwnProperty();
		var isPrototypeOf = requireObjectIsPrototypeOf();
		var anObject = requireAnObject();
		var toIndexedObject = requireToIndexedObject();
		var toPropertyKey = requireToPropertyKey();
		var $toString = requireToString();
		var createPropertyDescriptor = requireCreatePropertyDescriptor();
		var nativeObjectCreate = requireObjectCreate();
		var objectKeys = requireObjectKeys();
		var getOwnPropertyNamesModule = requireObjectGetOwnPropertyNames();
		var getOwnPropertyNamesExternal = requireObjectGetOwnPropertyNamesExternal();
		var getOwnPropertySymbolsModule = requireObjectGetOwnPropertySymbols();
		var getOwnPropertyDescriptorModule = requireObjectGetOwnPropertyDescriptor();
		var definePropertyModule = requireObjectDefineProperty();
		var definePropertiesModule = requireObjectDefineProperties();
		var propertyIsEnumerableModule = requireObjectPropertyIsEnumerable();
		var defineBuiltIn = requireDefineBuiltIn();
		var defineBuiltInAccessor = requireDefineBuiltInAccessor();
		var shared = requireShared();
		var sharedKey = requireSharedKey();
		var hiddenKeys = requireHiddenKeys();
		var uid = requireUid();
		var wellKnownSymbol = requireWellKnownSymbol();
		var wrappedWellKnownSymbolModule = requireWellKnownSymbolWrapped();
		var defineWellKnownSymbol = requireWellKnownSymbolDefine();
		var defineSymbolToPrimitive = requireSymbolDefineToPrimitive();
		var setToStringTag = requireSetToStringTag();
		var InternalStateModule = requireInternalState();
		var $forEach = requireArrayIteration().forEach;
		var HIDDEN = sharedKey('hidden');
		var SYMBOL = 'Symbol';
		var PROTOTYPE = 'prototype';
		var setInternalState = InternalStateModule.set;
		var getInternalState = InternalStateModule.getterFor(SYMBOL);
		var ObjectPrototype = Object[PROTOTYPE];
		var $Symbol = globalThis.Symbol;
		var SymbolPrototype = $Symbol && $Symbol[PROTOTYPE];
		var RangeError = globalThis.RangeError;
		var TypeError = globalThis.TypeError;
		var QObject = globalThis.QObject;
		var nativeGetOwnPropertyDescriptor = getOwnPropertyDescriptorModule.f;
		var nativeDefineProperty = definePropertyModule.f;
		var nativeGetOwnPropertyNames = getOwnPropertyNamesExternal.f;
		var nativePropertyIsEnumerable = propertyIsEnumerableModule.f;
		var push = uncurryThis([].push);
		var AllSymbols = shared('symbols');
		var ObjectPrototypeSymbols = shared('op-symbols');
		var WellKnownSymbolsStore = shared('wks');

		// Don't use setters in Qt Script, https://github.com/zloirock/core-js/issues/173
		var USE_SETTER = !QObject || !QObject[PROTOTYPE] || !QObject[PROTOTYPE].findChild;

		// fallback for old Android, https://code.google.com/p/v8/issues/detail?id=687
		var fallbackDefineProperty = function fallbackDefineProperty(O, P, Attributes) {
			var ObjectPrototypeDescriptor = nativeGetOwnPropertyDescriptor(ObjectPrototype, P);
			if (ObjectPrototypeDescriptor) delete ObjectPrototype[P];
			nativeDefineProperty(O, P, Attributes);
			if (ObjectPrototypeDescriptor && O !== ObjectPrototype) {
				nativeDefineProperty(ObjectPrototype, P, ObjectPrototypeDescriptor);
			}
			return O;
		};
		var setSymbolDescriptor = DESCRIPTORS && fails(function () {
			return nativeObjectCreate(nativeDefineProperty({}, 'a', {
				get: function get() {
					return nativeDefineProperty(this, 'a', {
						value: 7
					}).a;
				}
			})).a !== 7;
		}) ? fallbackDefineProperty : nativeDefineProperty;
		var wrap = function wrap(tag, description) {
			var symbol = AllSymbols[tag] = nativeObjectCreate(SymbolPrototype);
			setInternalState(symbol, {
				type: SYMBOL,
				tag: tag,
				description: description
			});
			if (!DESCRIPTORS) symbol.description = description;
			return symbol;
		};
		var $defineProperty = function defineProperty(O, P, Attributes) {
			if (O === ObjectPrototype) $defineProperty(ObjectPrototypeSymbols, P, Attributes);
			anObject(O);
			var key = toPropertyKey(P);
			anObject(Attributes);
			if (hasOwn(AllSymbols, key)) {
				// first definition - default non-enumerable; redefinition - preserve existing state
				if (!('enumerable' in Attributes) ? !hasOwn(O, key) || hasOwn(O, HIDDEN) && O[HIDDEN][key] : !Attributes.enumerable) {
					if (!hasOwn(O, HIDDEN)) nativeDefineProperty(O, HIDDEN, createPropertyDescriptor(1, nativeObjectCreate(null)));
					O[HIDDEN][key] = true;
				} else {
					if (hasOwn(O, HIDDEN) && O[HIDDEN][key]) O[HIDDEN][key] = false;
					Attributes = nativeObjectCreate(Attributes, {
						enumerable: createPropertyDescriptor(0, false)
					});
				}
				return setSymbolDescriptor(O, key, Attributes);
			}
			return nativeDefineProperty(O, key, Attributes);
		};
		var $defineProperties = function defineProperties(O, Properties) {
			anObject(O);
			var properties = toIndexedObject(Properties);
			var keys = objectKeys(properties).concat($getOwnPropertySymbols(properties));
			$forEach(keys, function (key) {
				if (!DESCRIPTORS || call($propertyIsEnumerable, properties, key)) $defineProperty(O, key, properties[key]);
			});
			return O;
		};
		var $create = function create(O, Properties) {
			return Properties === undefined ? nativeObjectCreate(O) : $defineProperties(nativeObjectCreate(O), Properties);
		};
		var $propertyIsEnumerable = function propertyIsEnumerable(V) {
			var P = toPropertyKey(V);
			var enumerable = call(nativePropertyIsEnumerable, this, P);
			if (this === ObjectPrototype && hasOwn(AllSymbols, P) && !hasOwn(ObjectPrototypeSymbols, P)) return false;
			return enumerable || !hasOwn(this, P) || !hasOwn(AllSymbols, P) || hasOwn(this, HIDDEN) && this[HIDDEN][P] ? enumerable : true;
		};
		var $getOwnPropertyDescriptor = function getOwnPropertyDescriptor(O, P) {
			var it = toIndexedObject(O);
			var key = toPropertyKey(P);
			if (it === ObjectPrototype && hasOwn(AllSymbols, key) && !hasOwn(ObjectPrototypeSymbols, key)) return;
			var descriptor = nativeGetOwnPropertyDescriptor(it, key);
			if (descriptor && hasOwn(AllSymbols, key) && !(hasOwn(it, HIDDEN) && it[HIDDEN][key])) {
				descriptor.enumerable = true;
			}
			return descriptor;
		};
		var $getOwnPropertyNames = function getOwnPropertyNames(O) {
			var names = nativeGetOwnPropertyNames(toIndexedObject(O));
			var result = [];
			$forEach(names, function (key) {
				if (!hasOwn(AllSymbols, key) && !hasOwn(hiddenKeys, key)) push(result, key);
			});
			return result;
		};
		var $getOwnPropertySymbols = function $getOwnPropertySymbols(O) {
			var IS_OBJECT_PROTOTYPE = O === ObjectPrototype;
			var names = nativeGetOwnPropertyNames(IS_OBJECT_PROTOTYPE ? ObjectPrototypeSymbols : toIndexedObject(O));
			var result = [];
			$forEach(names, function (key) {
				if (hasOwn(AllSymbols, key) && (!IS_OBJECT_PROTOTYPE || hasOwn(ObjectPrototype, key))) {
					push(result, AllSymbols[key]);
				}
			});
			return result;
		};

		// `Symbol` constructor
		// https://tc39.es/ecma262/#sec-symbol-constructor
		if (!NATIVE_SYMBOL) {
			$Symbol = function _Symbol4() {
				if (isPrototypeOf(SymbolPrototype, this)) throw new TypeError('Symbol is not a constructor');
				var description = !arguments.length || arguments[0] === undefined ? undefined : $toString(arguments[0]);
				var tag = uid(description);
				var _setter = function setter(value) {
					var $this = this === undefined ? globalThis : this;
					if ($this === ObjectPrototype) call(_setter, ObjectPrototypeSymbols, value);
					if (hasOwn($this, HIDDEN) && hasOwn($this[HIDDEN], tag)) $this[HIDDEN][tag] = false;
					var descriptor = createPropertyDescriptor(1, value);
					try {
						setSymbolDescriptor($this, tag, descriptor);
					} catch (error) {
						if (!(error instanceof RangeError)) throw error;
						fallbackDefineProperty($this, tag, descriptor);
					}
				};
				if (DESCRIPTORS && USE_SETTER) setSymbolDescriptor(ObjectPrototype, tag, {
					configurable: true,
					set: _setter
				});
				return wrap(tag, description);
			};
			SymbolPrototype = $Symbol[PROTOTYPE];
			defineBuiltIn(SymbolPrototype, 'toString', function toString() {
				return getInternalState(this).tag;
			});
			defineBuiltIn($Symbol, 'withoutSetter', function (description) {
				return wrap(uid(description), description);
			});
			propertyIsEnumerableModule.f = $propertyIsEnumerable;
			definePropertyModule.f = $defineProperty;
			definePropertiesModule.f = $defineProperties;
			getOwnPropertyDescriptorModule.f = $getOwnPropertyDescriptor;
			getOwnPropertyNamesModule.f = getOwnPropertyNamesExternal.f = $getOwnPropertyNames;
			getOwnPropertySymbolsModule.f = $getOwnPropertySymbols;
			wrappedWellKnownSymbolModule.f = function (name) {
				return wrap(wellKnownSymbol(name), name);
			};
			if (DESCRIPTORS) {
				// https://tc39.es/ecma262/#sec-symbol.prototype.description
				defineBuiltInAccessor(SymbolPrototype, 'description', {
					configurable: true,
					get: function description() {
						return getInternalState(this).description;
					}
				});
				if (!IS_PURE) {
					defineBuiltIn(ObjectPrototype, 'propertyIsEnumerable', $propertyIsEnumerable, {
						unsafe: true
					});
				}
			}
		}
		$({
			global: true,
			constructor: true,
			wrap: true,
			forced: !NATIVE_SYMBOL,
			sham: !NATIVE_SYMBOL
		}, {
			Symbol: $Symbol
		});
		$forEach(objectKeys(WellKnownSymbolsStore), function (name) {
			defineWellKnownSymbol(name);
		});
		$({
			target: SYMBOL,
			stat: true,
			forced: !NATIVE_SYMBOL
		}, {
			useSetter: function useSetter() {
				USE_SETTER = true;
			},
			useSimple: function useSimple() {
				USE_SETTER = false;
			}
		});
		$({
			target: 'Object',
			stat: true,
			forced: !NATIVE_SYMBOL,
			sham: !DESCRIPTORS
		}, {
			// `Object.create` method
			// https://tc39.es/ecma262/#sec-object.create
			create: $create,
			// `Object.defineProperty` method
			// https://tc39.es/ecma262/#sec-object.defineproperty
			defineProperty: $defineProperty,
			// `Object.defineProperties` method
			// https://tc39.es/ecma262/#sec-object.defineproperties
			defineProperties: $defineProperties,
			// `Object.getOwnPropertyDescriptor` method
			// https://tc39.es/ecma262/#sec-object.getownpropertydescriptors
			getOwnPropertyDescriptor: $getOwnPropertyDescriptor
		});
		$({
			target: 'Object',
			stat: true,
			forced: !NATIVE_SYMBOL
		}, {
			// `Object.getOwnPropertyNames` method
			// https://tc39.es/ecma262/#sec-object.getownpropertynames
			getOwnPropertyNames: $getOwnPropertyNames
		});

		// `Symbol.prototype[@@toPrimitive]` method
		// https://tc39.es/ecma262/#sec-symbol.prototype-@@toprimitive
		defineSymbolToPrimitive();

		// `Symbol.prototype[@@toStringTag]` property
		// https://tc39.es/ecma262/#sec-symbol.prototype-@@tostringtag
		setToStringTag($Symbol, SYMBOL);
		hiddenKeys[HIDDEN] = true;
		return es_symbol_constructor;
	}
	var es_symbol_for = {};
	var symbolRegistryDetection;
	var hasRequiredSymbolRegistryDetection;
	function requireSymbolRegistryDetection() {
		if (hasRequiredSymbolRegistryDetection) return symbolRegistryDetection;
		hasRequiredSymbolRegistryDetection = 1;
		var NATIVE_SYMBOL = requireSymbolConstructorDetection();

		/* eslint-disable es/no-symbol -- safe */
		symbolRegistryDetection = NATIVE_SYMBOL && !!Symbol['for'] && !!Symbol.keyFor;
		return symbolRegistryDetection;
	}
	var hasRequiredEs_symbol_for;
	function requireEs_symbol_for() {
		if (hasRequiredEs_symbol_for) return es_symbol_for;
		hasRequiredEs_symbol_for = 1;
		var $ = require_export();
		var getBuiltIn = requireGetBuiltIn();
		var hasOwn = requireHasOwnProperty();
		var toString = requireToString();
		var shared = requireShared();
		var NATIVE_SYMBOL_REGISTRY = requireSymbolRegistryDetection();
		var StringToSymbolRegistry = shared('string-to-symbol-registry');
		var SymbolToStringRegistry = shared('symbol-to-string-registry');

		// `Symbol.for` method
		// https://tc39.es/ecma262/#sec-symbol.for
		$({
			target: 'Symbol',
			stat: true,
			forced: !NATIVE_SYMBOL_REGISTRY
		}, {
			'for': function _for(key) {
				var string = toString(key);
				if (hasOwn(StringToSymbolRegistry, string)) return StringToSymbolRegistry[string];
				var symbol = getBuiltIn('Symbol')(string);
				StringToSymbolRegistry[string] = symbol;
				SymbolToStringRegistry[symbol] = string;
				return symbol;
			}
		});
		return es_symbol_for;
	}
	var es_symbol_keyFor = {};
	var hasRequiredEs_symbol_keyFor;
	function requireEs_symbol_keyFor() {
		if (hasRequiredEs_symbol_keyFor) return es_symbol_keyFor;
		hasRequiredEs_symbol_keyFor = 1;
		var $ = require_export();
		var hasOwn = requireHasOwnProperty();
		var isSymbol = requireIsSymbol();
		var tryToString = requireTryToString();
		var shared = requireShared();
		var NATIVE_SYMBOL_REGISTRY = requireSymbolRegistryDetection();
		var SymbolToStringRegistry = shared('symbol-to-string-registry');

		// `Symbol.keyFor` method
		// https://tc39.es/ecma262/#sec-symbol.keyfor
		$({
			target: 'Symbol',
			stat: true,
			forced: !NATIVE_SYMBOL_REGISTRY
		}, {
			keyFor: function keyFor(sym) {
				if (!isSymbol(sym)) throw new TypeError(tryToString(sym) + ' is not a symbol');
				if (hasOwn(SymbolToStringRegistry, sym)) return SymbolToStringRegistry[sym];
			}
		});
		return es_symbol_keyFor;
	}
	var es_json_stringify = {};
	var isRawJson;
	var hasRequiredIsRawJson;
	function requireIsRawJson() {
		if (hasRequiredIsRawJson) return isRawJson;
		hasRequiredIsRawJson = 1;
		var isObject = requireIsObject();
		var getInternalState = requireInternalState().get;
		isRawJson = function isRawJSON(O) {
			if (!isObject(O)) return false;
			var state = getInternalState(O);
			return !!state && state.type === 'RawJSON';
		};
		return isRawJson;
	}
	var thisNumberValue;
	var hasRequiredThisNumberValue;
	function requireThisNumberValue() {
		if (hasRequiredThisNumberValue) return thisNumberValue;
		hasRequiredThisNumberValue = 1;
		var uncurryThis = requireFunctionUncurryThis();

		// `thisNumberValue` abstract operation
		// https://tc39.es/ecma262/#sec-thisnumbervalue
		thisNumberValue = uncurryThis(1.1.valueOf);
		return thisNumberValue;
	}
	var parseJsonString;
	var hasRequiredParseJsonString;
	function requireParseJsonString() {
		if (hasRequiredParseJsonString) return parseJsonString;
		hasRequiredParseJsonString = 1;
		var uncurryThis = requireFunctionUncurryThis();
		var hasOwn = requireHasOwnProperty();
		var $SyntaxError = SyntaxError;
		var $parseInt = parseInt;
		var fromCharCode = String.fromCharCode;
		var at = uncurryThis(''.charAt);
		var slice = uncurryThis(''.slice);
		var exec = uncurryThis(/./.exec);
		var codePoints = {
			'\\"': '"',
			'\\\\': '\\',
			'\\/': '/',
			'\\b': '\b',
			'\\f': '\f',
			'\\n': '\n',
			'\\r': '\r',
			'\\t': '\t'
		};
		var IS_4_HEX_DIGITS = /^[\da-f]{4}$/i;
		// eslint-disable-next-line regexp/no-control-character -- safe
		var IS_C0_CONTROL_CODE = /^[\u0000-\u001F]$/;
		parseJsonString = function parseJsonString(source, i) {
			var unterminated = true;
			var value = '';
			while (i < source.length) {
				var chr = at(source, i);
				if (chr === '\\') {
					var twoChars = slice(source, i, i + 2);
					if (hasOwn(codePoints, twoChars)) {
						value += codePoints[twoChars];
						i += 2;
					} else if (twoChars === "\\u") {
						i += 2;
						var fourHexDigits = slice(source, i, i + 4);
						if (!exec(IS_4_HEX_DIGITS, fourHexDigits)) throw new $SyntaxError('Bad Unicode escape at: ' + i);
						value += fromCharCode($parseInt(fourHexDigits, 16));
						i += 4;
					} else throw new $SyntaxError('Unknown escape sequence: "' + twoChars + '"');
				} else if (chr === '"') {
					unterminated = false;
					i++;
					break;
				} else {
					if (exec(IS_C0_CONTROL_CODE, chr)) throw new $SyntaxError('Bad control character in string literal at: ' + i);
					value += chr;
					i++;
				}
			}
			if (unterminated) throw new $SyntaxError('Unterminated string at: ' + i);
			return {
				value: value,
				end: i
			};
		};
		return parseJsonString;
	}
	var nativeRawJson;
	var hasRequiredNativeRawJson;
	function requireNativeRawJson() {
		if (hasRequiredNativeRawJson) return nativeRawJson;
		hasRequiredNativeRawJson = 1;
		/* eslint-disable es/no-json -- safe */
		var fails = requireFails();
		nativeRawJson = !fails(function () {
			var unsafeInt = '9007199254740993';
			// eslint-disable-next-line es/no-json-rawjson -- feature detection
			var raw = JSON.rawJSON(unsafeInt);
			// eslint-disable-next-line es/no-json-israwjson -- feature detection
			return !JSON.isRawJSON(raw) || JSON.stringify(raw) !== unsafeInt;
		});
		return nativeRawJson;
	}
	var hasRequiredEs_json_stringify;
	function requireEs_json_stringify() {
		if (hasRequiredEs_json_stringify) return es_json_stringify;
		hasRequiredEs_json_stringify = 1;
		var $ = require_export();
		var getBuiltIn = requireGetBuiltIn();
		var call = requireFunctionCall();
		var uncurryThis = requireFunctionUncurryThis();
		var fails = requireFails();
		var isArray = requireIsArray();
		var isCallable = requireIsCallable();
		var isObject = requireIsObject();
		var create = requireObjectCreate();
		var isRawJSON = requireIsRawJson();
		var isSymbol = requireIsSymbol();
		var classof = requireClassofRaw();
		var thisNumberValue = requireThisNumberValue();
		var includes = requireArrayIncludes().includes;
		var hasOwn = requireHasOwnProperty();
		var toString = requireToString();
		var parseJSONString = requireParseJsonString();
		var uid = requireUid();
		var NATIVE_SYMBOL = requireSymbolConstructorDetection();
		var NATIVE_RAW_JSON = requireNativeRawJson();
		var $String = String;
		var $TypeError = TypeError;
		var $stringify = getBuiltIn('JSON', 'stringify');
		var $BigInt = getBuiltIn('BigInt');
		var stringValueOf = uncurryThis(''.valueOf);
		var booleanValueOf = uncurryThis(true.valueOf);
		var bigIntValueOf = $BigInt && uncurryThis($BigInt.prototype.valueOf);
		var exec = uncurryThis(/./.exec);
		var charAt = uncurryThis(''.charAt);
		var charCodeAt = uncurryThis(''.charCodeAt);
		var replace = uncurryThis(''.replace);
		var slice = uncurryThis(''.slice);
		var push = uncurryThis([].push);
		var pop = uncurryThis([].pop);
		var numberToString = uncurryThis(1.1.toString);
		var surrogates = /[\uD800-\uDFFF]/g;
		var leadingSurrogates = /^[\uD800-\uDBFF]$/;
		var trailingSurrogates = /^[\uDC00-\uDFFF]$/;
		var digits = /^\d+$/;

		// a placeholder of a raw JSON value
		var RAW_MARK = uid();
		// a prefix of keys of a reordered object, see `createOrderedObject`
		var KEY_MARK = uid();
		// the last key of a reordered object, marks the end of its serialization
		var END_MARK = uid();
		var RAW_MARK_LENGTH = RAW_MARK.length;
		var KEY_MARK_LENGTH = KEY_MARK.length;
		var WRONG_SYMBOLS_CONVERSION = !NATIVE_SYMBOL || fails(function () {
			var symbol = getBuiltIn('Symbol')('stringify detection');
			// MS Edge converts symbol values to JSON as {}
			return $stringify([symbol]) !== '[null]'
			// WebKit converts symbol values to JSON as null
			|| $stringify({
				a: symbol
			}) !== '{}'
			// V8 throws on boxed symbols
			|| $stringify(Object(symbol)) !== '{}';
		});

		// https://github.com/tc39/proposal-well-formed-stringify
		var ILL_FORMED_UNICODE = fails(function () {
			return $stringify("\uDF06\uD834") !== "\"\\udf06\\ud834\"" || $stringify("\uDEAD") !== "\"\\udead\"";
		});
		var isRawJSONValue = NATIVE_RAW_JSON ? getBuiltIn('JSON', 'isRawJSON') : isRawJSON;
		var stringifyWithProperSymbolsConversion = WRONG_SYMBOLS_CONVERSION ? function (it, replacer, space) {
			return $stringify(it, function (key, value) {
				var replaced = call(replacer, this, key, value);
				if (!isSymbol(replaced)) return replaced;
			}, space);
		} : $stringify;
		var fixIllFormedJSON = function fixIllFormedJSON(match, offset, string) {
			var prev = charAt(string, offset - 1);
			var next = charAt(string, offset + 1);
			if (exec(leadingSurrogates, match) && !exec(trailingSurrogates, next) || exec(trailingSurrogates, match) && !exec(leadingSurrogates, prev)) {
				return "\\u" + numberToString(charCodeAt(match, 0), 16);
			}
			return match;
		};

		// `PropertyList` of `JSON.stringify`
		// https://tc39.es/ecma262/#sec-json.stringify
		var getPropertyList = function getPropertyList(replacer) {
			if (!isArray(replacer)) return;
			var rawLength = replacer.length;
			var propertyList = [];
			// a null prototype object is used as a set of already added keys to keep the deduplication linear
			var addedKeys = create(null);
			for (var i = 0; i < rawLength; i++) {
				var element = replacer[i];
				var key;
				if (typeof element == 'string') key = element;else if (typeof element == 'number' || classof(element) === 'Number' || classof(element) === 'String') key = toString(element);else continue;
				if (!hasOwn(addedKeys, key)) {
					addedKeys[key] = true;
					push(propertyList, key);
				}
			}
			return propertyList;
		};

		// values with such an internal slot are unwrapped by `SerializeJSONProperty` instead of being serialized as objects
		var hasInternalSlot = function hasInternalSlot(valueOf, it) {
			try {
				valueOf(it);
				return true;
			} catch (error) {
				return false;
			}
		};

		// the slot check is expensive, so it's performed only for the kind reported by the value itself -
		// a value lying about its kind via `Symbol.toStringTag` is serialized as an ordinary object
		var isBoxedPrimitive = function isBoxedPrimitive(it) {
			var kind = classof(it);
			return kind === 'Number' && hasInternalSlot(thisNumberValue, it) || kind === 'String' && hasInternalSlot(stringValueOf, it) || kind === 'Boolean' && hasInternalSlot(booleanValueOf, it) || !!bigIntValueOf && kind === 'BigInt' && hasInternalSlot(bigIntValueOf, it);
		};

		// only objects serialized by `SerializeJSONObject` are affected by the property list
		var isSerializedAsObject = function isSerializedAsObject(it) {
			if (!isObject(it) || isCallable(it) || isArray(it)) return false;
			try {
				return !isBoxedPrimitive(it);
				// `classof` reads `Symbol.toStringTag`, so a proxy could throw - it has no internal slots anyway
			} catch (error) {
				return true;
			}
		};

		// the engine unwraps it in the same order as it would read the original property,
		// so the property is read lazily and `toJSON` is called once and with the original key
		var createElementHolder = function createElementHolder(holder, key) {
			return {
				toJSON: function toJSON() {
					var element = holder[key];
					if (isObject(element) || typeof element == 'bigint') {
						var elementToJSON = element.toJSON;
						if (isCallable(elementToJSON)) element = call(elementToJSON, element, key);
					}
					return element;
				}
			};
		};

		// own keys of objects are sorted - integer-like keys are moved to the beginning,
		// so such keys should be marked and restored in the serialized string
		var getKeyPrefix = function getKeyPrefix(propertyList) {
			for (var i = 0, length = propertyList.length; i < length; i++) {
				if (exec(digits, propertyList[i])) return KEY_MARK;
			}
			return '';
		};

		// `SerializeJSONObject` iterates the property list, so the value is replaced with an object with keys in this order
		var createOrderedObject = function createOrderedObject(value, propertyList, keyPrefix) {
			// keys are not marked if the property list has no integer-like keys, so `Object.prototype`
			// with a setter, a non-writable property or `__proto__` should not intercept the assignment
			var ordered = create(null);
			for (var i = 0, length = propertyList.length; i < length; i++) {
				var key = propertyList[i];
				ordered[keyPrefix + key] = createElementHolder(value, key);
			}
			ordered[END_MARK] = null;
			return ordered;
		};

		// `JSON.stringify` method
		// https://tc39.es/ecma262/#sec-json.stringify
		// https://github.com/tc39/proposal-json-parse-with-source
		if ($stringify) $({
			target: 'JSON',
			stat: true,
			arity: 3,
			forced: WRONG_SYMBOLS_CONVERSION || ILL_FORMED_UNICODE || !NATIVE_RAW_JSON
		}, {
			stringify: function stringify(text, replacer, space) {
				var replacerFunction = isCallable(replacer) ? replacer : undefined;
				var propertyList = replacerFunction ? undefined : getPropertyList(replacer);
				var keyPrefix = propertyList && getKeyPrefix(propertyList);
				var rawStrings = [];
				var openObjects = [];
				var parentOrdered = [];
				var currentOrdered;
				var marked = false;
				var root = true;
				var json = stringifyWithProperSymbolsConversion(text, function (key, value) {
					// some old implementations (like WebKit) could pass numbers as keys
					key = $String(key);
					if (propertyList) {
						if (key === END_MARK) {
							pop(openObjects);
							currentOrdered = pop(parentOrdered);
							return;
						}
						if (root) root = false;
						// the innermost reordered object already contains only keys of the property list and arrays are not
						// affected by it, the rest of objects (like objects with a fake `Symbol.toStringTag`) are filtered here
						else if (this !== currentOrdered && !isArray(this) && !includes(propertyList, key)) return;
					} else if (replacerFunction) value = call(replacerFunction, this, key, value);
					if (isRawJSONValue(value)) {
						if (NATIVE_RAW_JSON) return value;
						marked = true;
						return RAW_MARK + (push(rawStrings, value.rawJSON) - 1);
					}
					if (propertyList && isSerializedAsObject(value)) {
						// reordered objects are new each time, so cycles should be detected before the engine does it
						if (includes(openObjects, value)) throw new $TypeError('Converting circular structure to JSON');
						var ordered = createOrderedObject(value, propertyList, keyPrefix);
						push(openObjects, value);
						push(parentOrdered, currentOrdered);
						currentOrdered = ordered;
						if (keyPrefix) marked = true;
						return ordered;
					}
					return value;
				}, space);
				if (typeof json != 'string') return json;
				if (ILL_FORMED_UNICODE) json = replace(json, surrogates, fixIllFormedJSON);
				if (!marked) return json;
				var result = '';
				var length = json.length;
				for (var i = 0; i < length; i++) {
					var chr = charAt(json, i);
					if (chr === '"') {
						var end = parseJSONString(json, ++i).end - 1;
						var string = slice(json, i, end);
						if (slice(string, 0, RAW_MARK_LENGTH) === RAW_MARK) result += rawStrings[slice(string, RAW_MARK_LENGTH)];else if (slice(string, 0, KEY_MARK_LENGTH) === KEY_MARK) result += '"' + slice(string, KEY_MARK_LENGTH) + '"';else result += '"' + string + '"';
						i = end;
					} else result += chr;
				}
				return result;
			}
		});
		return es_json_stringify;
	}
	var es_object_getOwnPropertySymbols = {};
	var hasRequiredEs_object_getOwnPropertySymbols;
	function requireEs_object_getOwnPropertySymbols() {
		if (hasRequiredEs_object_getOwnPropertySymbols) return es_object_getOwnPropertySymbols;
		hasRequiredEs_object_getOwnPropertySymbols = 1;
		var $ = require_export();
		var NATIVE_SYMBOL = requireSymbolConstructorDetection();
		var fails = requireFails();
		var getOwnPropertySymbolsModule = requireObjectGetOwnPropertySymbols();
		var toObject = requireToObject();

		// V8 ~ Chrome 38 and 39 `Object.getOwnPropertySymbols` fails on primitives
		// https://bugs.chromium.org/p/v8/issues/detail?id=3443
		var FORCED = !NATIVE_SYMBOL || fails(function () {
			getOwnPropertySymbolsModule.f(1);
		});

		// `Object.getOwnPropertySymbols` method
		// https://tc39.es/ecma262/#sec-object.getownpropertysymbols
		$({
			target: 'Object',
			stat: true,
			forced: FORCED
		}, {
			getOwnPropertySymbols: function getOwnPropertySymbols(it) {
				var $getOwnPropertySymbols = getOwnPropertySymbolsModule.f;
				return $getOwnPropertySymbols ? $getOwnPropertySymbols(toObject(it)) : [];
			}
		});
		return es_object_getOwnPropertySymbols;
	}
	var hasRequiredEs_symbol;
	function requireEs_symbol() {
		if (hasRequiredEs_symbol) return es_symbol;
		hasRequiredEs_symbol = 1;
		// TODO: Remove this module from `core-js@4` since it's split to modules listed below
		requireEs_symbol_constructor();
		requireEs_symbol_for();
		requireEs_symbol_keyFor();
		requireEs_json_stringify();
		requireEs_object_getOwnPropertySymbols();
		return es_symbol;
	}
	requireEs_symbol();
	var es_symbol_description = {};
	var hasRequiredEs_symbol_description;
	function requireEs_symbol_description() {
		if (hasRequiredEs_symbol_description) return es_symbol_description;
		hasRequiredEs_symbol_description = 1;
		var $ = require_export();
		var DESCRIPTORS = requireDescriptors();
		var globalThis = requireGlobalThis();
		var call = requireFunctionCall();
		var uncurryThis = requireFunctionUncurryThis();
		var hasOwn = requireHasOwnProperty();
		var isCallable = requireIsCallable();
		var isPrototypeOf = requireObjectIsPrototypeOf();
		var toString = requireToString();
		var defineBuiltInAccessor = requireDefineBuiltInAccessor();
		var copyConstructorProperties = requireCopyConstructorProperties();
		var NativeSymbol = globalThis.Symbol;
		var SymbolPrototype = NativeSymbol && NativeSymbol.prototype;
		if (DESCRIPTORS && isCallable(NativeSymbol) && (!('description' in SymbolPrototype) ||
		// Safari 12 bug
		NativeSymbol().description !== undefined)) {
			var EmptyStringDescriptionStore = {};
			// wrap Symbol constructor for correct work with undefined description
			var SymbolWrapper = function _Symbol5() {
				var description = arguments.length < 1 || arguments[0] === undefined ? undefined : toString(arguments[0]);
				var result = isPrototypeOf(SymbolPrototype, this)
				// eslint-disable-next-line sonarjs/inconsistent-function-call -- ok
				? new NativeSymbol(description)
				// in Edge 13, String(Symbol(undefined)) === 'Symbol(undefined)'
				: description === undefined ? NativeSymbol() : NativeSymbol(description);
				if (description === '') EmptyStringDescriptionStore[result] = true;
				return result;
			};
			copyConstructorProperties(SymbolWrapper, NativeSymbol);
			// wrap Symbol.for for correct handling of empty string descriptions
			var nativeFor = SymbolWrapper['for'];
			SymbolWrapper['for'] = {
				'for': function _for(key) {
					var stringKey = toString(key);
					var symbol = call(nativeFor, this, stringKey);
					if (stringKey === '') EmptyStringDescriptionStore[symbol] = true;
					return symbol;
				}
			}['for'];
			SymbolWrapper.prototype = SymbolPrototype;
			SymbolPrototype.constructor = SymbolWrapper;
			var NATIVE_SYMBOL = String(NativeSymbol('description detection')) === 'Symbol(description detection)';
			var thisSymbolValue = uncurryThis(SymbolPrototype.valueOf);
			var symbolDescriptiveString = uncurryThis(SymbolPrototype.toString);
			var regexp = /^Symbol\((.*)\)[^)]+$/;
			var replace = uncurryThis(''.replace);
			var stringSlice = uncurryThis(''.slice);
			defineBuiltInAccessor(SymbolPrototype, 'description', {
				configurable: true,
				get: function description() {
					var symbol = thisSymbolValue(this);
					if (hasOwn(EmptyStringDescriptionStore, symbol)) return '';
					var string = symbolDescriptiveString(symbol);
					var desc = NATIVE_SYMBOL ? stringSlice(string, 7, -1) : replace(string, regexp, '$1');
					return desc === '' ? undefined : desc;
				}
			});
			$({
				global: true,
				constructor: true,
				forced: true
			}, {
				Symbol: SymbolWrapper
			});
		}
		return es_symbol_description;
	}
	requireEs_symbol_description();
	var es_symbol_iterator = {};
	var hasRequiredEs_symbol_iterator;
	function requireEs_symbol_iterator() {
		if (hasRequiredEs_symbol_iterator) return es_symbol_iterator;
		hasRequiredEs_symbol_iterator = 1;
		var defineWellKnownSymbol = requireWellKnownSymbolDefine();

		// `Symbol.iterator` well-known symbol
		// https://tc39.es/ecma262/#sec-symbol.iterator
		defineWellKnownSymbol('iterator');
		return es_symbol_iterator;
	}
	requireEs_symbol_iterator();
	var addToUnscopables;
	var hasRequiredAddToUnscopables;
	function requireAddToUnscopables() {
		if (hasRequiredAddToUnscopables) return addToUnscopables;
		hasRequiredAddToUnscopables = 1;
		var wellKnownSymbol = requireWellKnownSymbol();
		var create = requireObjectCreate();
		var defineProperty = requireObjectDefineProperty().f;
		var UNSCOPABLES = wellKnownSymbol('unscopables');
		var ArrayPrototype = Array.prototype;

		// Array.prototype[@@unscopables]
		// https://tc39.es/ecma262/#sec-array.prototype-@@unscopables
		if (ArrayPrototype[UNSCOPABLES] === undefined) {
			defineProperty(ArrayPrototype, UNSCOPABLES, {
				configurable: true,
				value: create(null)
			});
		}

		// add a key to Array.prototype[@@unscopables]
		addToUnscopables = function addToUnscopables(key) {
			ArrayPrototype[UNSCOPABLES][key] = true;
		};
		return addToUnscopables;
	}
	var iterators;
	var hasRequiredIterators;
	function requireIterators() {
		if (hasRequiredIterators) return iterators;
		hasRequiredIterators = 1;
		iterators = Object.create ? Object.create(null) : {};
		return iterators;
	}
	var correctPrototypeGetter;
	var hasRequiredCorrectPrototypeGetter;
	function requireCorrectPrototypeGetter() {
		if (hasRequiredCorrectPrototypeGetter) return correctPrototypeGetter;
		hasRequiredCorrectPrototypeGetter = 1;
		var fails = requireFails();
		correctPrototypeGetter = !fails(function () {
			function F() {/* empty */}
			F.prototype.constructor = null;
			// eslint-disable-next-line es/no-object-getprototypeof -- required for testing
			return Object.getPrototypeOf(new F()) !== F.prototype;
		});
		return correctPrototypeGetter;
	}
	var objectGetPrototypeOf;
	var hasRequiredObjectGetPrototypeOf;
	function requireObjectGetPrototypeOf() {
		if (hasRequiredObjectGetPrototypeOf) return objectGetPrototypeOf;
		hasRequiredObjectGetPrototypeOf = 1;
		var hasOwn = requireHasOwnProperty();
		var isCallable = requireIsCallable();
		var toObject = requireToObject();
		var sharedKey = requireSharedKey();
		var CORRECT_PROTOTYPE_GETTER = requireCorrectPrototypeGetter();
		var IE_PROTO = sharedKey('IE_PROTO');
		var $Object = Object;
		var ObjectPrototype = $Object.prototype;

		// `Object.getPrototypeOf` method
		// https://tc39.es/ecma262/#sec-object.getprototypeof
		// eslint-disable-next-line es/no-object-getprototypeof -- safe
		objectGetPrototypeOf = CORRECT_PROTOTYPE_GETTER ? $Object.getPrototypeOf : function (O) {
			var object = toObject(O);
			if (hasOwn(object, IE_PROTO)) return object[IE_PROTO];
			var constructor = object.constructor;
			if (isCallable(constructor) && object instanceof constructor) {
				return constructor.prototype;
			}
			return object instanceof $Object ? ObjectPrototype : null;
		};
		return objectGetPrototypeOf;
	}
	var iteratorsCore;
	var hasRequiredIteratorsCore;
	function requireIteratorsCore() {
		if (hasRequiredIteratorsCore) return iteratorsCore;
		hasRequiredIteratorsCore = 1;
		var fails = requireFails();
		var isCallable = requireIsCallable();
		var isObject = requireIsObject();
		var create = requireObjectCreate();
		var getPrototypeOf = requireObjectGetPrototypeOf();
		var defineBuiltIn = requireDefineBuiltIn();
		var wellKnownSymbol = requireWellKnownSymbol();
		var IS_PURE = requireIsPure();
		var ITERATOR = wellKnownSymbol('iterator');
		var BUGGY_SAFARI_ITERATORS = false;

		// `%IteratorPrototype%` object
		// https://tc39.es/ecma262/#sec-%iteratorprototype%-object
		var IteratorPrototype, PrototypeOfArrayIteratorPrototype, arrayIterator;

		/* eslint-disable es/no-array-prototype-keys -- safe */
		if ([].keys) {
			arrayIterator = [].keys();
			// Safari 8 has buggy iterators w/o `next`
			if (!('next' in arrayIterator)) BUGGY_SAFARI_ITERATORS = true;else {
				PrototypeOfArrayIteratorPrototype = getPrototypeOf(getPrototypeOf(arrayIterator));
				if (PrototypeOfArrayIteratorPrototype !== Object.prototype) IteratorPrototype = PrototypeOfArrayIteratorPrototype;
			}
		}
		var NEW_ITERATOR_PROTOTYPE = !isObject(IteratorPrototype) || fails(function () {
			var test = {};
			// FF44- legacy iterators case
			return IteratorPrototype[ITERATOR].call(test) !== test;
		});
		if (NEW_ITERATOR_PROTOTYPE) IteratorPrototype = {};else if (IS_PURE) IteratorPrototype = create(IteratorPrototype);

		// `%IteratorPrototype%[@@iterator]()` method
		// https://tc39.es/ecma262/#sec-%iteratorprototype%-@@iterator
		if (!isCallable(IteratorPrototype[ITERATOR])) {
			defineBuiltIn(IteratorPrototype, ITERATOR, function () {
				return this;
			});
		}
		iteratorsCore = {
			IteratorPrototype: IteratorPrototype,
			BUGGY_SAFARI_ITERATORS: BUGGY_SAFARI_ITERATORS
		};
		return iteratorsCore;
	}
	var iteratorCreateConstructor;
	var hasRequiredIteratorCreateConstructor;
	function requireIteratorCreateConstructor() {
		if (hasRequiredIteratorCreateConstructor) return iteratorCreateConstructor;
		hasRequiredIteratorCreateConstructor = 1;
		var IteratorPrototype = requireIteratorsCore().IteratorPrototype;
		var create = requireObjectCreate();
		var createPropertyDescriptor = requireCreatePropertyDescriptor();
		var setToStringTag = requireSetToStringTag();
		var Iterators = requireIterators();
		var returnThis = function returnThis() {
			return this;
		};
		iteratorCreateConstructor = function iteratorCreateConstructor(IteratorConstructor, NAME, next, ENUMERABLE_NEXT) {
			var TO_STRING_TAG = NAME + ' Iterator';
			IteratorConstructor.prototype = create(IteratorPrototype, {
				next: createPropertyDescriptor(+!ENUMERABLE_NEXT, next)
			});
			setToStringTag(IteratorConstructor, TO_STRING_TAG, false, true);
			Iterators[TO_STRING_TAG] = returnThis;
			return IteratorConstructor;
		};
		return iteratorCreateConstructor;
	}
	var functionUncurryThisAccessor;
	var hasRequiredFunctionUncurryThisAccessor;
	function requireFunctionUncurryThisAccessor() {
		if (hasRequiredFunctionUncurryThisAccessor) return functionUncurryThisAccessor;
		hasRequiredFunctionUncurryThisAccessor = 1;
		var uncurryThis = requireFunctionUncurryThis();
		var aCallable = requireACallable();
		functionUncurryThisAccessor = function functionUncurryThisAccessor(object, key, method) {
			try {
				// eslint-disable-next-line es/no-object-getownpropertydescriptor -- safe
				return uncurryThis(aCallable(Object.getOwnPropertyDescriptor(object, key)[method]));
			} catch (error) {/* empty */}
		};
		return functionUncurryThisAccessor;
	}
	var isPossiblePrototype;
	var hasRequiredIsPossiblePrototype;
	function requireIsPossiblePrototype() {
		if (hasRequiredIsPossiblePrototype) return isPossiblePrototype;
		hasRequiredIsPossiblePrototype = 1;
		var isObject = requireIsObject();
		isPossiblePrototype = function isPossiblePrototype(argument) {
			return isObject(argument) || argument === null;
		};
		return isPossiblePrototype;
	}
	var aPossiblePrototype;
	var hasRequiredAPossiblePrototype;
	function requireAPossiblePrototype() {
		if (hasRequiredAPossiblePrototype) return aPossiblePrototype;
		hasRequiredAPossiblePrototype = 1;
		var isPossiblePrototype = requireIsPossiblePrototype();
		var $String = String;
		var $TypeError = TypeError;
		aPossiblePrototype = function aPossiblePrototype(argument) {
			if (isPossiblePrototype(argument)) return argument;
			throw new $TypeError("Can't set " + $String(argument) + ' as a prototype');
		};
		return aPossiblePrototype;
	}
	var objectSetPrototypeOf;
	var hasRequiredObjectSetPrototypeOf;
	function requireObjectSetPrototypeOf() {
		if (hasRequiredObjectSetPrototypeOf) return objectSetPrototypeOf;
		hasRequiredObjectSetPrototypeOf = 1;
		/* eslint-disable no-proto -- safe */
		var uncurryThisAccessor = requireFunctionUncurryThisAccessor();
		var isObject = requireIsObject();
		var requireObjectCoercible = requireRequireObjectCoercible();
		var aPossiblePrototype = requireAPossiblePrototype();

		// `Object.setPrototypeOf` method
		// https://tc39.es/ecma262/#sec-object.setprototypeof
		// Works with __proto__ only. Old v8 can't work with null proto objects.
		// eslint-disable-next-line es/no-object-setprototypeof -- safe
		objectSetPrototypeOf = Object.setPrototypeOf || ('__proto__' in {} ? function () {
			var CORRECT_SETTER = false;
			var test = {};
			var setter;
			try {
				setter = uncurryThisAccessor(Object.prototype, '__proto__', 'set');
				setter(test, []);
				CORRECT_SETTER = test instanceof Array;
			} catch (error) {/* empty */}
			return function setPrototypeOf(O, proto) {
				requireObjectCoercible(O);
				aPossiblePrototype(proto);
				if (!isObject(O)) return O;
				if (CORRECT_SETTER) setter(O, proto);else O.__proto__ = proto;
				return O;
			};
		}() : undefined);
		return objectSetPrototypeOf;
	}
	var iteratorDefine;
	var hasRequiredIteratorDefine;
	function requireIteratorDefine() {
		if (hasRequiredIteratorDefine) return iteratorDefine;
		hasRequiredIteratorDefine = 1;
		var $ = require_export();
		var call = requireFunctionCall();
		var IS_PURE = requireIsPure();
		var FunctionName = requireFunctionName();
		var isCallable = requireIsCallable();
		var createIteratorConstructor = requireIteratorCreateConstructor();
		var getPrototypeOf = requireObjectGetPrototypeOf();
		var setPrototypeOf = requireObjectSetPrototypeOf();
		var setToStringTag = requireSetToStringTag();
		var createNonEnumerableProperty = requireCreateNonEnumerableProperty();
		var defineBuiltIn = requireDefineBuiltIn();
		var wellKnownSymbol = requireWellKnownSymbol();
		var Iterators = requireIterators();
		var IteratorsCore = requireIteratorsCore();
		var PROPER_FUNCTION_NAME = FunctionName.PROPER;
		var CONFIGURABLE_FUNCTION_NAME = FunctionName.CONFIGURABLE;
		var IteratorPrototype = IteratorsCore.IteratorPrototype;
		var BUGGY_SAFARI_ITERATORS = IteratorsCore.BUGGY_SAFARI_ITERATORS;
		var ITERATOR = wellKnownSymbol('iterator');
		var KEYS = 'keys';
		var VALUES = 'values';
		var ENTRIES = 'entries';
		var returnThis = function returnThis() {
			return this;
		};
		iteratorDefine = function iteratorDefine(Iterable, NAME, IteratorConstructor, next, DEFAULT, IS_SET, FORCED) {
			createIteratorConstructor(IteratorConstructor, NAME, next);
			var getIterationMethod = function getIterationMethod(KIND) {
				if (KIND === DEFAULT && defaultIterator) return defaultIterator;
				if (!BUGGY_SAFARI_ITERATORS && KIND && KIND in IterablePrototype) return IterablePrototype[KIND];
				switch (KIND) {
					case KEYS:
						return function keys() {
							return new IteratorConstructor(this, KIND);
						};
					case VALUES:
						return function values() {
							return new IteratorConstructor(this, KIND);
						};
					case ENTRIES:
						return function entries() {
							return new IteratorConstructor(this, KIND);
						};
				}
				return function () {
					return new IteratorConstructor(this);
				};
			};
			var TO_STRING_TAG = NAME + ' Iterator';
			var INCORRECT_VALUES_NAME = false;
			var IterablePrototype = Iterable.prototype;
			var nativeIterator = IterablePrototype[ITERATOR] || IterablePrototype['@@iterator'] || DEFAULT && IterablePrototype[DEFAULT];
			var defaultIterator = !BUGGY_SAFARI_ITERATORS && nativeIterator || getIterationMethod(DEFAULT);
			var anyNativeIterator = NAME === 'Array' ? IterablePrototype.entries || nativeIterator : nativeIterator;
			var CurrentIteratorPrototype, methods, KEY;

			// fix native
			if (anyNativeIterator) {
				CurrentIteratorPrototype = getPrototypeOf(anyNativeIterator.call(new Iterable()));
				if (CurrentIteratorPrototype !== Object.prototype && CurrentIteratorPrototype.next) {
					if (!IS_PURE && getPrototypeOf(CurrentIteratorPrototype) !== IteratorPrototype) {
						if (setPrototypeOf) {
							setPrototypeOf(CurrentIteratorPrototype, IteratorPrototype);
						} else if (!isCallable(CurrentIteratorPrototype[ITERATOR])) {
							defineBuiltIn(CurrentIteratorPrototype, ITERATOR, returnThis);
						}
					}
					// Set @@toStringTag to native iterators
					setToStringTag(CurrentIteratorPrototype, TO_STRING_TAG, true, true);
					if (IS_PURE) Iterators[TO_STRING_TAG] = returnThis;
				}
			}

			// fix Array.prototype.{ values, @@iterator }.name in V8 / FF
			if (PROPER_FUNCTION_NAME && DEFAULT === VALUES && nativeIterator && nativeIterator.name !== VALUES) {
				if (!IS_PURE && CONFIGURABLE_FUNCTION_NAME) {
					createNonEnumerableProperty(IterablePrototype, 'name', VALUES);
				} else {
					INCORRECT_VALUES_NAME = true;
					defaultIterator = function values() {
						return call(nativeIterator, this);
					};
				}
			}

			// export additional methods
			if (DEFAULT) {
				methods = {
					values: getIterationMethod(VALUES),
					keys: IS_SET ? defaultIterator : getIterationMethod(KEYS),
					entries: getIterationMethod(ENTRIES)
				};
				if (FORCED) for (KEY in methods) {
					if (BUGGY_SAFARI_ITERATORS || INCORRECT_VALUES_NAME || !(KEY in IterablePrototype)) {
						defineBuiltIn(IterablePrototype, KEY, methods[KEY]);
					}
				} else $({
					target: NAME,
					proto: true,
					forced: BUGGY_SAFARI_ITERATORS || INCORRECT_VALUES_NAME
				}, methods);
			}

			// define iterator
			if ((!IS_PURE || FORCED) && IterablePrototype[ITERATOR] !== defaultIterator) {
				defineBuiltIn(IterablePrototype, ITERATOR, defaultIterator, {
					name: DEFAULT
				});
			}
			Iterators[NAME] = defaultIterator;
			return methods;
		};
		return iteratorDefine;
	}
	var createIterResultObject;
	var hasRequiredCreateIterResultObject;
	function requireCreateIterResultObject() {
		if (hasRequiredCreateIterResultObject) return createIterResultObject;
		hasRequiredCreateIterResultObject = 1;
		// `CreateIterResultObject` abstract operation
		// https://tc39.es/ecma262/#sec-createiterresultobject
		createIterResultObject = function createIterResultObject(value, done) {
			return {
				value: value,
				done: done
			};
		};
		return createIterResultObject;
	}
	var es_array_iterator;
	var hasRequiredEs_array_iterator;
	function requireEs_array_iterator() {
		if (hasRequiredEs_array_iterator) return es_array_iterator;
		hasRequiredEs_array_iterator = 1;
		var toIndexedObject = requireToIndexedObject();
		var addToUnscopables = requireAddToUnscopables();
		var Iterators = requireIterators();
		var InternalStateModule = requireInternalState();
		var defineProperty = requireObjectDefineProperty().f;
		var defineIterator = requireIteratorDefine();
		var createIterResultObject = requireCreateIterResultObject();
		var IS_PURE = requireIsPure();
		var DESCRIPTORS = requireDescriptors();
		var ARRAY_ITERATOR = 'Array Iterator';
		var setInternalState = InternalStateModule.set;
		var getInternalState = InternalStateModule.getterFor(ARRAY_ITERATOR);

		// `Array.prototype.entries` method
		// https://tc39.es/ecma262/#sec-array.prototype.entries
		// `Array.prototype.keys` method
		// https://tc39.es/ecma262/#sec-array.prototype.keys
		// `Array.prototype.values` method
		// https://tc39.es/ecma262/#sec-array.prototype.values
		// `Array.prototype[@@iterator]` method
		// https://tc39.es/ecma262/#sec-array.prototype-@@iterator
		// `CreateArrayIterator` internal method
		// https://tc39.es/ecma262/#sec-createarrayiterator
		es_array_iterator = defineIterator(Array, 'Array', function (iterated, kind) {
			setInternalState(this, {
				type: ARRAY_ITERATOR,
				target: toIndexedObject(iterated),
				// target
				index: 0,
				// next index
				kind: kind // kind
			});
			// `%ArrayIteratorPrototype%.next` method
			// https://tc39.es/ecma262/#sec-%arrayiteratorprototype%.next
		}, function () {
			var state = getInternalState(this);
			var target = state.target;
			var index = state.index++;
			if (!target || index >= target.length) {
				state.target = null;
				return createIterResultObject(undefined, true);
			}
			switch (state.kind) {
				case 'keys':
					return createIterResultObject(index, false);
				case 'values':
					return createIterResultObject(target[index], false);
			}
			return createIterResultObject([index, target[index]], false);
		}, 'values');

		// argumentsList[@@iterator] is %ArrayProto_values%
		// https://tc39.es/ecma262/#sec-createunmappedargumentsobject
		// https://tc39.es/ecma262/#sec-createmappedargumentsobject
		var values = Iterators.Arguments = Iterators.Array;

		// https://tc39.es/ecma262/#sec-array.prototype-@@unscopables
		addToUnscopables('keys');
		addToUnscopables('values');
		addToUnscopables('entries');

		// V8 ~ Chrome 45- bug
		if (!IS_PURE && DESCRIPTORS && values.name !== 'values') try {
			defineProperty(values, 'name', {
				value: 'values'
			});
		} catch (error) {/* empty */}
		return es_array_iterator;
	}
	requireEs_array_iterator();
	var es_object_toString = {};
	var objectToString;
	var hasRequiredObjectToString;
	function requireObjectToString() {
		if (hasRequiredObjectToString) return objectToString;
		hasRequiredObjectToString = 1;
		var TO_STRING_TAG_SUPPORT = requireToStringTagSupport();
		var classof = requireClassof();

		// `Object.prototype.toString` method implementation
		// https://tc39.es/ecma262/#sec-object.prototype.tostring
		objectToString = TO_STRING_TAG_SUPPORT ? {}.toString : function toString() {
			return '[object ' + classof(this) + ']';
		};
		return objectToString;
	}
	var hasRequiredEs_object_toString;
	function requireEs_object_toString() {
		if (hasRequiredEs_object_toString) return es_object_toString;
		hasRequiredEs_object_toString = 1;
		var TO_STRING_TAG_SUPPORT = requireToStringTagSupport();
		var defineBuiltIn = requireDefineBuiltIn();
		var toString = requireObjectToString();

		// `Object.prototype.toString` method
		// https://tc39.es/ecma262/#sec-object.prototype.tostring
		if (!TO_STRING_TAG_SUPPORT) {
			defineBuiltIn(Object.prototype, 'toString', toString, {
				unsafe: true
			});
		}
		return es_object_toString;
	}
	requireEs_object_toString();
	var es_array_from = {};
	var iteratorClose;
	var hasRequiredIteratorClose;
	function requireIteratorClose() {
		if (hasRequiredIteratorClose) return iteratorClose;
		hasRequiredIteratorClose = 1;
		var call = requireFunctionCall();
		var anObject = requireAnObject();
		var getMethod = requireGetMethod();
		iteratorClose = function iteratorClose(iterator, kind, value) {
			var innerResult, innerError;
			anObject(iterator);
			try {
				innerResult = getMethod(iterator, 'return');
				if (!innerResult) {
					if (kind === 'throw') throw value;
					return value;
				}
				innerResult = call(innerResult, iterator);
			} catch (error) {
				innerError = true;
				innerResult = error;
			}
			if (kind === 'throw') throw value;
			if (innerError) throw innerResult;
			anObject(innerResult);
			return value;
		};
		return iteratorClose;
	}
	var callWithSafeIterationClosing;
	var hasRequiredCallWithSafeIterationClosing;
	function requireCallWithSafeIterationClosing() {
		if (hasRequiredCallWithSafeIterationClosing) return callWithSafeIterationClosing;
		hasRequiredCallWithSafeIterationClosing = 1;
		var anObject = requireAnObject();
		var iteratorClose = requireIteratorClose();

		// call something on iterator step with safe closing on error
		callWithSafeIterationClosing = function callWithSafeIterationClosing(iterator, fn, value, ENTRIES) {
			try {
				return ENTRIES ? fn(anObject(value)[0], value[1]) : fn(value);
			} catch (error) {
				iteratorClose(iterator, 'throw', error);
			}
		};
		return callWithSafeIterationClosing;
	}
	var isArrayIteratorMethod;
	var hasRequiredIsArrayIteratorMethod;
	function requireIsArrayIteratorMethod() {
		if (hasRequiredIsArrayIteratorMethod) return isArrayIteratorMethod;
		hasRequiredIsArrayIteratorMethod = 1;
		var wellKnownSymbol = requireWellKnownSymbol();
		var Iterators = requireIterators();
		var ITERATOR = wellKnownSymbol('iterator');
		var ArrayPrototype = Array.prototype;

		// check on default Array iterator
		isArrayIteratorMethod = function isArrayIteratorMethod(it) {
			return it !== undefined && (Iterators.Array === it || ArrayPrototype[ITERATOR] === it);
		};
		return isArrayIteratorMethod;
	}
	var arraySetLength;
	var hasRequiredArraySetLength;
	function requireArraySetLength() {
		if (hasRequiredArraySetLength) return arraySetLength;
		hasRequiredArraySetLength = 1;
		var DESCRIPTORS = requireDescriptors();
		var isArray = requireIsArray();
		var $TypeError = TypeError;
		// eslint-disable-next-line es/no-object-getownpropertydescriptor -- safe
		var getOwnPropertyDescriptor = Object.getOwnPropertyDescriptor;

		// Safari < 13 does not throw an error in this case
		var SILENT_ON_NON_WRITABLE_LENGTH_SET = DESCRIPTORS && !function () {
			// makes no sense without proper strict mode support
			if (this !== undefined) return true;
			try {
				// eslint-disable-next-line es/no-object-defineproperty -- safe
				Object.defineProperty([], 'length', {
					writable: false
				}).length = 1;
			} catch (error) {
				return error instanceof TypeError;
			}
		}();
		arraySetLength = SILENT_ON_NON_WRITABLE_LENGTH_SET ? function (O, length) {
			if (isArray(O) && !getOwnPropertyDescriptor(O, 'length').writable) {
				throw new $TypeError('Cannot set read only .length');
			}
			return O.length = length;
		} : function (O, length) {
			return O.length = length;
		};
		return arraySetLength;
	}
	var getIteratorMethodInternal;
	var hasRequiredGetIteratorMethodInternal;
	function requireGetIteratorMethodInternal() {
		if (hasRequiredGetIteratorMethodInternal) return getIteratorMethodInternal;
		hasRequiredGetIteratorMethodInternal = 1;
		var classof = requireClassofRaw();
		var isNullOrUndefined = requireIsNullOrUndefined();
		var getMethod = requireGetMethod();
		var wellKnownSymbol = requireWellKnownSymbol();
		var ITERATOR = wellKnownSymbol('iterator');
		var ArrayPrototype = Array.prototype;
		getIteratorMethodInternal = function getIteratorMethodInternal(it) {
			if (!isNullOrUndefined(it)) return getMethod(it, ITERATOR) || getMethod(it, '@@iterator') || (classof(it) === 'Arguments' ? ArrayPrototype[ITERATOR] : undefined);
		};
		return getIteratorMethodInternal;
	}
	var getIteratorInternal;
	var hasRequiredGetIteratorInternal;
	function requireGetIteratorInternal() {
		if (hasRequiredGetIteratorInternal) return getIteratorInternal;
		hasRequiredGetIteratorInternal = 1;
		var call = requireFunctionCall();
		var isCallable = requireIsCallable();
		var anObject = requireAnObject();
		var tryToString = requireTryToString();
		var getIteratorMethod = requireGetIteratorMethodInternal();
		var $TypeError = TypeError;
		getIteratorInternal = function getIteratorInternal(argument, usingIterator) {
			var iteratorMethod = arguments.length < 2 ? getIteratorMethod(argument) : usingIterator;
			if (isCallable(iteratorMethod)) return anObject(call(iteratorMethod, argument));
			throw new $TypeError(tryToString(argument) + ' is not iterable');
		};
		return getIteratorInternal;
	}
	var doesNotExceedSafeInteger;
	var hasRequiredDoesNotExceedSafeInteger;
	function requireDoesNotExceedSafeInteger() {
		if (hasRequiredDoesNotExceedSafeInteger) return doesNotExceedSafeInteger;
		hasRequiredDoesNotExceedSafeInteger = 1;
		var $TypeError = TypeError;
		var MAX_SAFE_INTEGER = 0x1FFFFFFFFFFFFF; // 2 ** 53 - 1 == 9007199254740991

		doesNotExceedSafeInteger = function doesNotExceedSafeInteger(it) {
			if (it > MAX_SAFE_INTEGER) throw new $TypeError('Maximum allowed index exceeded');
			return it;
		};
		return doesNotExceedSafeInteger;
	}
	var arrayFrom;
	var hasRequiredArrayFrom;
	function requireArrayFrom() {
		if (hasRequiredArrayFrom) return arrayFrom;
		hasRequiredArrayFrom = 1;
		var bind = requireFunctionBindContext();
		var call = requireFunctionCall();
		var toObject = requireToObject();
		var callWithSafeIterationClosing = requireCallWithSafeIterationClosing();
		var isArrayIteratorMethod = requireIsArrayIteratorMethod();
		var isConstructor = requireIsConstructor();
		var lengthOfArrayLike = requireLengthOfArrayLike();
		var createProperty = requireCreateProperty();
		var setArrayLength = requireArraySetLength();
		var getIterator = requireGetIteratorInternal();
		var getIteratorMethod = requireGetIteratorMethodInternal();
		var iteratorClose = requireIteratorClose();
		var doesNotExceedSafeInteger = requireDoesNotExceedSafeInteger();
		var $Array = Array;

		// `Array.from` method implementation
		// https://tc39.es/ecma262/#sec-array.from
		arrayFrom = function from(arrayLike /* , mapfn = undefined, thisArg = undefined */) {
			var IS_CONSTRUCTOR = isConstructor(this);
			var argumentsLength = arguments.length;
			var mapfn = argumentsLength > 1 ? arguments[1] : undefined;
			var mapping = mapfn !== undefined;
			if (mapping) mapfn = bind(mapfn, argumentsLength > 2 ? arguments[2] : undefined);
			var O = toObject(arrayLike);
			var iteratorMethod = getIteratorMethod(O);
			var index = 0;
			var length, result, step, iterator, next, value;
			// if the target is not iterable or it's an array with the default iterator - use a simple case
			if (iteratorMethod && !(this === $Array && isArrayIteratorMethod(iteratorMethod))) {
				result = IS_CONSTRUCTOR ? new this() : [];
				iterator = getIterator(O, iteratorMethod);
				next = iterator.next;
				for (; !(step = call(next, iterator)).done; index++) {
					try {
						doesNotExceedSafeInteger(index);
					} catch (error) {
						iteratorClose(iterator, 'throw', error);
					}
					value = mapping ? callWithSafeIterationClosing(iterator, mapfn, [step.value, index], true) : step.value;
					try {
						createProperty(result, index, value);
					} catch (error) {
						iteratorClose(iterator, 'throw', error);
					}
				}
			} else {
				length = lengthOfArrayLike(O);
				result = IS_CONSTRUCTOR ? new this(length) : $Array(length);
				for (; length > index; index++) {
					value = mapping ? mapfn(O[index], index) : O[index];
					createProperty(result, index, value);
				}
			}
			setArrayLength(result, index);
			return result;
		};
		return arrayFrom;
	}
	var checkCorrectnessOfIteration;
	var hasRequiredCheckCorrectnessOfIteration;
	function requireCheckCorrectnessOfIteration() {
		if (hasRequiredCheckCorrectnessOfIteration) return checkCorrectnessOfIteration;
		hasRequiredCheckCorrectnessOfIteration = 1;
		var wellKnownSymbol = requireWellKnownSymbol();
		var ITERATOR = wellKnownSymbol('iterator');
		var SAFE_CLOSING = false;
		try {
			var called = 0;
			var iteratorWithReturn = {
				next: function next() {
					return {
						done: !!called++
					};
				},
				'return': function _return() {
					SAFE_CLOSING = true;
				}
			};
			// eslint-disable-next-line unicorn/no-immediate-mutation -- ES3 syntax limitation
			iteratorWithReturn[ITERATOR] = function () {
				return this;
			};
			// eslint-disable-next-line es/no-array-from, no-throw-literal -- required for testing
			Array.from(iteratorWithReturn, function () {
				throw 2;
			});
		} catch (error) {/* empty */}
		checkCorrectnessOfIteration = function checkCorrectnessOfIteration(exec, SKIP_CLOSING) {
			try {
				if (!SKIP_CLOSING && !SAFE_CLOSING) return false;
			} catch (error) {
				return false;
			} // workaround of old WebKit + `eval` bug
			var ITERATION_SUPPORT = false;
			try {
				var object = {};
				// eslint-disable-next-line unicorn/no-immediate-mutation -- ES3 syntax limitation
				object[ITERATOR] = function () {
					return {
						next: function next() {
							return {
								done: ITERATION_SUPPORT = true
							};
						}
					};
				};
				exec(object);
			} catch (error) {/* empty */}
			return ITERATION_SUPPORT;
		};
		return checkCorrectnessOfIteration;
	}
	var hasRequiredEs_array_from;
	function requireEs_array_from() {
		if (hasRequiredEs_array_from) return es_array_from;
		hasRequiredEs_array_from = 1;
		var $ = require_export();
		var from = requireArrayFrom();
		var checkCorrectnessOfIteration = requireCheckCorrectnessOfIteration();
		var INCORRECT_ITERATION = !checkCorrectnessOfIteration(function (iterable) {
			// eslint-disable-next-line es/no-array-from -- required for testing
			Array.from(iterable);
		});

		// `Array.from` method
		// https://tc39.es/ecma262/#sec-array.from
		$({
			target: 'Array',
			stat: true,
			forced: INCORRECT_ITERATION
		}, {
			from: from
		});
		return es_array_from;
	}
	requireEs_array_from();
	var es_array_fill = {};
	var arrayFill;
	var hasRequiredArrayFill;
	function requireArrayFill() {
		if (hasRequiredArrayFill) return arrayFill;
		hasRequiredArrayFill = 1;
		var toObject = requireToObject();
		var toAbsoluteIndex = requireToAbsoluteIndex();
		var lengthOfArrayLike = requireLengthOfArrayLike();

		// `Array.prototype.fill` method implementation
		// https://tc39.es/ecma262/#sec-array.prototype.fill
		// eslint-disable-next-line es/no-array-prototype-fill -- fallback included
		arrayFill = [].fill || function fill(value /* , start = 0, end = @length */) {
			var O = toObject(this);
			var length = lengthOfArrayLike(O);
			var argumentsLength = arguments.length;
			var index = toAbsoluteIndex(argumentsLength > 1 ? arguments[1] : undefined, length);
			var end = argumentsLength > 2 ? arguments[2] : undefined;
			var endPos = end === undefined ? length : toAbsoluteIndex(end, length);
			while (endPos > index) O[index++] = value;
			return O;
		};
		return arrayFill;
	}
	var hasRequiredEs_array_fill;
	function requireEs_array_fill() {
		if (hasRequiredEs_array_fill) return es_array_fill;
		hasRequiredEs_array_fill = 1;
		var $ = require_export();
		var fill = requireArrayFill();
		var addToUnscopables = requireAddToUnscopables();

		// `Array.prototype.fill` method
		// https://tc39.es/ecma262/#sec-array.prototype.fill
		$({
			target: 'Array',
			proto: true
		}, {
			fill: fill
		});

		// https://tc39.es/ecma262/#sec-array.prototype-@@unscopables
		addToUnscopables('fill');
		return es_array_fill;
	}
	requireEs_array_fill();
	var es_array_find = {};
	var hasRequiredEs_array_find;
	function requireEs_array_find() {
		if (hasRequiredEs_array_find) return es_array_find;
		hasRequiredEs_array_find = 1;
		var $ = require_export();
		var $find = requireArrayIteration().find;
		var addToUnscopables = requireAddToUnscopables();
		var FIND = 'find';
		var SKIPS_HOLES = true;

		// Shouldn't skip holes
		// eslint-disable-next-line es/no-array-prototype-find -- testing
		if (FIND in []) Array(1)[FIND](function () {
			SKIPS_HOLES = false;
		});

		// `Array.prototype.find` method
		// https://tc39.es/ecma262/#sec-array.prototype.find
		$({
			target: 'Array',
			proto: true,
			forced: SKIPS_HOLES
		}, {
			find: function find(callbackfn /* , that = undefined */) {
				return $find(this, callbackfn, arguments.length > 1 ? arguments[1] : undefined);
			}
		});

		// https://tc39.es/ecma262/#sec-array.prototype-@@unscopables
		addToUnscopables(FIND);
		return es_array_find;
	}
	requireEs_array_find();
	var es_array_findIndex = {};
	var hasRequiredEs_array_findIndex;
	function requireEs_array_findIndex() {
		if (hasRequiredEs_array_findIndex) return es_array_findIndex;
		hasRequiredEs_array_findIndex = 1;
		var $ = require_export();
		var $findIndex = requireArrayIteration().findIndex;
		var addToUnscopables = requireAddToUnscopables();
		var FIND_INDEX = 'findIndex';
		var SKIPS_HOLES = true;

		// Shouldn't skip holes
		// eslint-disable-next-line es/no-array-prototype-findindex -- testing
		if (FIND_INDEX in []) Array(1)[FIND_INDEX](function () {
			SKIPS_HOLES = false;
		});

		// `Array.prototype.findIndex` method
		// https://tc39.es/ecma262/#sec-array.prototype.findindex
		$({
			target: 'Array',
			proto: true,
			forced: SKIPS_HOLES
		}, {
			findIndex: function findIndex(callbackfn /* , that = undefined */) {
				return $findIndex(this, callbackfn, arguments.length > 1 ? arguments[1] : undefined);
			}
		});

		// https://tc39.es/ecma262/#sec-array.prototype-@@unscopables
		addToUnscopables(FIND_INDEX);
		return es_array_findIndex;
	}
	requireEs_array_findIndex();
	var es_array_includes = {};
	var hasRequiredEs_array_includes;
	function requireEs_array_includes() {
		if (hasRequiredEs_array_includes) return es_array_includes;
		hasRequiredEs_array_includes = 1;
		var $ = require_export();
		var $includes = requireArrayIncludes().includes;
		var fails = requireFails();
		var addToUnscopables = requireAddToUnscopables();

		// FF99+ bug
		var BROKEN_ON_SPARSE = fails(function () {
			// eslint-disable-next-line es/no-array-prototype-includes -- detection
			return !Array(1).includes();
		});

		// Safari 26.4- bug
		var BROKEN_ON_SPARSE_WITH_FROM_INDEX = fails(function () {
			// eslint-disable-next-line no-sparse-arrays, es/no-array-prototype-includes -- detection
			return [, 1].includes(undefined, 1);
		});

		// `Array.prototype.includes` method
		// https://tc39.es/ecma262/#sec-array.prototype.includes
		$({
			target: 'Array',
			proto: true,
			forced: BROKEN_ON_SPARSE || BROKEN_ON_SPARSE_WITH_FROM_INDEX
		}, {
			includes: function includes(el /* , fromIndex = 0 */) {
				return $includes(this, el, arguments.length > 1 ? arguments[1] : undefined);
			}
		});

		// https://tc39.es/ecma262/#sec-array.prototype-@@unscopables
		addToUnscopables('includes');
		return es_array_includes;
	}
	requireEs_array_includes();
	var es_array_flat = {};
	var flattenIntoArray_1;
	var hasRequiredFlattenIntoArray;
	function requireFlattenIntoArray() {
		if (hasRequiredFlattenIntoArray) return flattenIntoArray_1;
		hasRequiredFlattenIntoArray = 1;
		var isArray = requireIsArray();
		var lengthOfArrayLike = requireLengthOfArrayLike();
		var doesNotExceedSafeInteger = requireDoesNotExceedSafeInteger();
		var bind = requireFunctionBindContext();
		var createProperty = requireCreateProperty();

		// `FlattenIntoArray` abstract operation
		// https://tc39.es/ecma262/#sec-flattenintoarray
		var _flattenIntoArray = function flattenIntoArray(target, original, source, sourceLen, start, depth, mapper, thisArg) {
			var targetIndex = start;
			var sourceIndex = 0;
			var mapFn = mapper ? bind(mapper, thisArg) : false;
			var element, elementLen;
			while (sourceIndex < sourceLen) {
				if (sourceIndex in source) {
					element = mapFn ? mapFn(source[sourceIndex], sourceIndex, original) : source[sourceIndex];
					if (depth > 0 && isArray(element)) {
						elementLen = lengthOfArrayLike(element);
						targetIndex = _flattenIntoArray(target, original, element, elementLen, targetIndex, depth - 1) - 1;
					} else {
						doesNotExceedSafeInteger(targetIndex + 1);
						createProperty(target, targetIndex, element);
					}
					targetIndex++;
				}
				sourceIndex++;
			}
			return targetIndex;
		};
		flattenIntoArray_1 = _flattenIntoArray;
		return flattenIntoArray_1;
	}
	var hasRequiredEs_array_flat;
	function requireEs_array_flat() {
		if (hasRequiredEs_array_flat) return es_array_flat;
		hasRequiredEs_array_flat = 1;
		var $ = require_export();
		var flattenIntoArray = requireFlattenIntoArray();
		var toObject = requireToObject();
		var lengthOfArrayLike = requireLengthOfArrayLike();
		var toIntegerOrInfinity = requireToIntegerOrInfinity();
		var arraySpeciesCreate = requireArraySpeciesCreate();

		// `Array.prototype.flat` method
		// https://tc39.es/ecma262/#sec-array.prototype.flat
		$({
			target: 'Array',
			proto: true
		}, {
			flat: function flat(/* depthArg = 1 */
			) {
				var depthArg = arguments.length ? arguments[0] : undefined;
				var O = toObject(this);
				var sourceLen = lengthOfArrayLike(O);
				var depthNum = depthArg === undefined ? 1 : toIntegerOrInfinity(depthArg);
				var A = arraySpeciesCreate(O, 0);
				flattenIntoArray(A, O, O, sourceLen, 0, depthNum);
				return A;
			}
		});
		return es_array_flat;
	}
	requireEs_array_flat();
	var es_array_flatMap = {};
	var hasRequiredEs_array_flatMap;
	function requireEs_array_flatMap() {
		if (hasRequiredEs_array_flatMap) return es_array_flatMap;
		hasRequiredEs_array_flatMap = 1;
		var $ = require_export();
		var flattenIntoArray = requireFlattenIntoArray();
		var aCallable = requireACallable();
		var toObject = requireToObject();
		var lengthOfArrayLike = requireLengthOfArrayLike();
		var arraySpeciesCreate = requireArraySpeciesCreate();

		// `Array.prototype.flatMap` method
		// https://tc39.es/ecma262/#sec-array.prototype.flatmap
		$({
			target: 'Array',
			proto: true
		}, {
			flatMap: function flatMap(callbackfn /* , thisArg */) {
				var O = toObject(this);
				var sourceLen = lengthOfArrayLike(O);
				var A;
				aCallable(callbackfn);
				A = arraySpeciesCreate(O, 0);
				flattenIntoArray(A, O, O, sourceLen, 0, 1, callbackfn, arguments.length > 1 ? arguments[1] : undefined);
				return A;
			}
		});
		return es_array_flatMap;
	}
	requireEs_array_flatMap();
	var es_array_sort = {};
	var deletePropertyOrThrow;
	var hasRequiredDeletePropertyOrThrow;
	function requireDeletePropertyOrThrow() {
		if (hasRequiredDeletePropertyOrThrow) return deletePropertyOrThrow;
		hasRequiredDeletePropertyOrThrow = 1;
		var tryToString = requireTryToString();
		var $TypeError = TypeError;
		deletePropertyOrThrow = function deletePropertyOrThrow(O, P) {
			if (!delete O[P]) throw new $TypeError('Cannot delete property ' + tryToString(P) + ' of ' + tryToString(O));
		};
		return deletePropertyOrThrow;
	}
	var arraySort;
	var hasRequiredArraySort;
	function requireArraySort() {
		if (hasRequiredArraySort) return arraySort;
		hasRequiredArraySort = 1;
		var arraySlice = requireArraySlice();
		var floor = Math.floor;
		var _sort = function sort(array, comparefn) {
			var length = array.length;
			if (length < 8) {
				// insertion sort
				var i = 1;
				var element, j;
				while (i < length) {
					j = i;
					element = array[i];
					while (j && comparefn(array[j - 1], element) > 0) {
						array[j] = array[--j];
					}
					if (j !== i++) array[j] = element;
				}
			} else {
				// merge sort
				var middle = floor(length / 2);
				var left = _sort(arraySlice(array, 0, middle), comparefn);
				var right = _sort(arraySlice(array, middle), comparefn);
				var llength = left.length;
				var rlength = right.length;
				var lindex = 0;
				var rindex = 0;
				while (lindex < llength || rindex < rlength) {
					array[lindex + rindex] = lindex < llength && rindex < rlength ? comparefn(left[lindex], right[rindex]) <= 0 ? left[lindex++] : right[rindex++] : lindex < llength ? left[lindex++] : right[rindex++];
				}
			}
			return array;
		};
		arraySort = _sort;
		return arraySort;
	}
	var arrayMethodIsStrict;
	var hasRequiredArrayMethodIsStrict;
	function requireArrayMethodIsStrict() {
		if (hasRequiredArrayMethodIsStrict) return arrayMethodIsStrict;
		hasRequiredArrayMethodIsStrict = 1;
		var fails = requireFails();
		arrayMethodIsStrict = function arrayMethodIsStrict(METHOD_NAME, argument) {
			var method = [][METHOD_NAME];
			return !!method && fails(function () {
				// eslint-disable-next-line no-useless-call -- required for testing
				method.call(null, argument || function () {
					return 1;
				}, 1);
			});
		};
		return arrayMethodIsStrict;
	}
	var environmentFfVersion;
	var hasRequiredEnvironmentFfVersion;
	function requireEnvironmentFfVersion() {
		if (hasRequiredEnvironmentFfVersion) return environmentFfVersion;
		hasRequiredEnvironmentFfVersion = 1;
		var userAgent = requireEnvironmentUserAgent();
		var firefox = userAgent.match(/firefox\/(\d+)/i);
		environmentFfVersion = !!firefox && +firefox[1];
		return environmentFfVersion;
	}
	var environmentIsIeOrEdge;
	var hasRequiredEnvironmentIsIeOrEdge;
	function requireEnvironmentIsIeOrEdge() {
		if (hasRequiredEnvironmentIsIeOrEdge) return environmentIsIeOrEdge;
		hasRequiredEnvironmentIsIeOrEdge = 1;
		var UA = requireEnvironmentUserAgent();
		environmentIsIeOrEdge = /MSIE|Trident/.test(UA);
		return environmentIsIeOrEdge;
	}
	var environmentWebkitVersion;
	var hasRequiredEnvironmentWebkitVersion;
	function requireEnvironmentWebkitVersion() {
		if (hasRequiredEnvironmentWebkitVersion) return environmentWebkitVersion;
		hasRequiredEnvironmentWebkitVersion = 1;
		var userAgent = requireEnvironmentUserAgent();
		var webkit = userAgent.match(/AppleWebKit\/(\d+)\./);
		environmentWebkitVersion = !!webkit && +webkit[1];
		return environmentWebkitVersion;
	}
	var hasRequiredEs_array_sort;
	function requireEs_array_sort() {
		if (hasRequiredEs_array_sort) return es_array_sort;
		hasRequiredEs_array_sort = 1;
		var $ = require_export();
		var uncurryThis = requireFunctionUncurryThis();
		var aCallable = requireACallable();
		var toObject = requireToObject();
		var lengthOfArrayLike = requireLengthOfArrayLike();
		var deletePropertyOrThrow = requireDeletePropertyOrThrow();
		var toString = requireToString();
		var fails = requireFails();
		var internalSort = requireArraySort();
		var arrayMethodIsStrict = requireArrayMethodIsStrict();
		var FF = requireEnvironmentFfVersion();
		var IE_OR_EDGE = requireEnvironmentIsIeOrEdge();
		var V8 = requireEnvironmentV8Version();
		var WEBKIT = requireEnvironmentWebkitVersion();
		var test = [];
		var nativeSort = uncurryThis(test.sort);
		var push = uncurryThis(test.push);

		// IE8-
		var FAILS_ON_UNDEFINED = fails(function () {
			test.sort(undefined);
		});
		// V8 bug
		var FAILS_ON_NULL = fails(function () {
			test.sort(null);
		});
		// Old WebKit
		var STRICT_METHOD = arrayMethodIsStrict('sort');
		var STABLE_SORT = !fails(function () {
			// feature detection can be too slow, so check engines versions
			if (V8) return V8 < 70;
			if (FF && FF > 3) return;
			if (IE_OR_EDGE) return true;
			if (WEBKIT) return WEBKIT < 603;
			var result = '';
			var code, chr, value, index;

			// generate an array with more 512 elements (Chakra and old V8 fails only in this case)
			for (code = 65; code < 76; code++) {
				chr = String.fromCharCode(code);
				switch (code) {
					case 66:
					case 69:
					case 70:
					case 72:
						value = 3;
						break;
					case 68:
					case 71:
						value = 4;
						break;
					default:
						value = 2;
				}
				for (index = 0; index < 47; index++) {
					test.push({
						k: chr + index,
						v: value
					});
				}
			}
			test.sort(function (a, b) {
				return b.v - a.v;
			});
			for (index = 0; index < test.length; index++) {
				chr = test[index].k.charAt(0);
				if (result.charAt(result.length - 1) !== chr) result += chr;
			}
			return result !== 'DGBEFHACIJK';
		});
		var FORCED = FAILS_ON_UNDEFINED || !FAILS_ON_NULL || !STRICT_METHOD || !STABLE_SORT;
		var getSortCompare = function getSortCompare(comparefn) {
			return function (x, y) {
				if (y === undefined) return -1;
				if (x === undefined) return 1;
				if (comparefn !== undefined) return +comparefn(x, y) || 0;
				var xString = toString(x);
				var yString = toString(y);
				return xString === yString ? 0 : xString > yString ? 1 : -1;
			};
		};

		// `Array.prototype.sort` method
		// https://tc39.es/ecma262/#sec-array.prototype.sort
		$({
			target: 'Array',
			proto: true,
			forced: FORCED
		}, {
			sort: function sort(comparefn) {
				if (comparefn !== undefined) aCallable(comparefn);
				var array = toObject(this);
				if (STABLE_SORT) return comparefn === undefined ? nativeSort(array) : nativeSort(array, comparefn);
				var items = [];
				var arrayLength = lengthOfArrayLike(array);
				var itemsLength, index;
				for (index = 0; index < arrayLength; index++) {
					if (index in array) push(items, array[index]);
				}
				internalSort(items, getSortCompare(comparefn));
				itemsLength = lengthOfArrayLike(items);
				index = 0;
				while (index < itemsLength) array[index] = items[index++];
				while (index < arrayLength) deletePropertyOrThrow(array, index++);
				return array;
			}
		});
		return es_array_sort;
	}
	requireEs_array_sort();
	var es_map = {};
	var es_map_constructor = {};
	var internalMetadata = {
		exports: {}
	};
	var arrayBufferNonExtensible;
	var hasRequiredArrayBufferNonExtensible;
	function requireArrayBufferNonExtensible() {
		if (hasRequiredArrayBufferNonExtensible) return arrayBufferNonExtensible;
		hasRequiredArrayBufferNonExtensible = 1;
		// FF26- bug: ArrayBuffers are non-extensible, but Object.isExtensible does not report it
		var fails = requireFails();
		arrayBufferNonExtensible = fails(function () {
			if (typeof ArrayBuffer == 'function') {
				var buffer = new ArrayBuffer(8);
				// eslint-disable-next-line es/no-object-isextensible, es/no-object-defineproperty -- safe
				if (Object.isExtensible(buffer)) Object.defineProperty(buffer, 'a', {
					value: 8
				});
			}
		});
		return arrayBufferNonExtensible;
	}
	var objectIsExtensible;
	var hasRequiredObjectIsExtensible;
	function requireObjectIsExtensible() {
		if (hasRequiredObjectIsExtensible) return objectIsExtensible;
		hasRequiredObjectIsExtensible = 1;
		var fails = requireFails();
		var isObject = requireIsObject();
		var classof = requireClassofRaw();
		var ARRAY_BUFFER_NON_EXTENSIBLE = requireArrayBufferNonExtensible();

		// eslint-disable-next-line es/no-object-isextensible -- safe
		var $isExtensible = Object.isExtensible;
		var FAILS_ON_PRIMITIVES = fails(function () {
			$isExtensible(1);
		});

		// `Object.isExtensible` method
		// https://tc39.es/ecma262/#sec-object.isextensible
		objectIsExtensible = FAILS_ON_PRIMITIVES || ARRAY_BUFFER_NON_EXTENSIBLE ? function isExtensible(it) {
			if (!isObject(it)) return false;
			if (ARRAY_BUFFER_NON_EXTENSIBLE && classof(it) === 'ArrayBuffer') return false;
			return $isExtensible ? $isExtensible(it) : true;
		} : $isExtensible;
		return objectIsExtensible;
	}
	var freezing;
	var hasRequiredFreezing;
	function requireFreezing() {
		if (hasRequiredFreezing) return freezing;
		hasRequiredFreezing = 1;
		var fails = requireFails();
		freezing = !fails(function () {
			// eslint-disable-next-line es/no-object-isextensible, es/no-object-preventextensions -- required for testing
			return Object.isExtensible(Object.preventExtensions({}));
		});
		return freezing;
	}
	var hasRequiredInternalMetadata;
	function requireInternalMetadata() {
		if (hasRequiredInternalMetadata) return internalMetadata.exports;
		hasRequiredInternalMetadata = 1;
		var $ = require_export();
		var uncurryThis = requireFunctionUncurryThis();
		var hiddenKeys = requireHiddenKeys();
		var isObject = requireIsObject();
		var hasOwn = requireHasOwnProperty();
		var defineProperty = requireObjectDefineProperty().f;
		var getOwnPropertyNamesModule = requireObjectGetOwnPropertyNames();
		var getOwnPropertyNamesExternalModule = requireObjectGetOwnPropertyNamesExternal();
		var isExtensible = requireObjectIsExtensible();
		var uid = requireUid();
		var FREEZING = requireFreezing();
		var REQUIRED = false;
		var METADATA = uid('meta');
		var id = 0;
		var setMetadata = function setMetadata(it) {
			defineProperty(it, METADATA, {
				value: {
					objectID: 'O' + id++,
					// object ID
					weakData: {} // weak collections IDs
				}
			});
		};
		var fastKey = function fastKey(it, create) {
			// return a primitive with prefix
			if (!isObject(it)) return _typeof(it) == 'symbol' ? it : (typeof it == 'string' ? 'S' : 'P') + it;
			if (!hasOwn(it, METADATA)) {
				// can't set metadata to uncaught frozen object
				if (!isExtensible(it)) return 'F';
				// not necessary to add metadata
				if (!create) return 'E';
				// add missing metadata
				setMetadata(it);
				// return object ID
			}
			return it[METADATA].objectID;
		};
		var getWeakData = function getWeakData(it, create) {
			if (!hasOwn(it, METADATA)) {
				// can't set metadata to uncaught frozen object
				if (!isExtensible(it)) return true;
				// not necessary to add metadata
				if (!create) return false;
				// add missing metadata
				setMetadata(it);
				// return the store of weak collections IDs
			}
			return it[METADATA].weakData;
		};

		// add metadata on freeze-family methods calling
		var onFreeze = function onFreeze(it) {
			if (FREEZING && REQUIRED && isExtensible(it) && !hasOwn(it, METADATA)) setMetadata(it);
			return it;
		};
		var enable = function enable() {
			meta.enable = function () {/* empty */};
			REQUIRED = true;
			var getOwnPropertyNames = getOwnPropertyNamesModule.f;
			var splice = uncurryThis([].splice);
			var test = {};
			// eslint-disable-next-line unicorn/no-immediate-mutation -- ES3 syntax limitation
			test[METADATA] = 1;

			// prevent exposing of metadata key
			if (getOwnPropertyNames(test).length) {
				getOwnPropertyNamesModule.f = function (it) {
					var result = getOwnPropertyNames(it);
					for (var i = 0, length = result.length; i < length; i++) {
						if (result[i] === METADATA) {
							splice(result, i, 1);
							break;
						}
					}
					return result;
				};
				$({
					target: 'Object',
					stat: true,
					forced: true
				}, {
					getOwnPropertyNames: getOwnPropertyNamesExternalModule.f
				});
			}
		};
		var meta = internalMetadata.exports = {
			enable: enable,
			fastKey: fastKey,
			getWeakData: getWeakData,
			onFreeze: onFreeze
		};
		hiddenKeys[METADATA] = true;
		return internalMetadata.exports;
	}
	var iterate;
	var hasRequiredIterate;
	function requireIterate() {
		if (hasRequiredIterate) return iterate;
		hasRequiredIterate = 1;
		var bind = requireFunctionBindContext();
		var call = requireFunctionCall();
		var anObject = requireAnObject();
		var tryToString = requireTryToString();
		var isArrayIteratorMethod = requireIsArrayIteratorMethod();
		var lengthOfArrayLike = requireLengthOfArrayLike();
		var isPrototypeOf = requireObjectIsPrototypeOf();
		var getIterator = requireGetIteratorInternal();
		var getIteratorMethod = requireGetIteratorMethodInternal();
		var iteratorClose = requireIteratorClose();
		var $TypeError = TypeError;
		var Result = function Result(stopped, result) {
			this.stopped = stopped;
			this.result = result;
		};
		var ResultPrototype = Result.prototype;
		iterate = function iterate(iterable, unboundFunction, options) {
			var that = options && options.that;
			var AS_ENTRIES = !!(options && options.AS_ENTRIES);
			var IS_RECORD = !!(options && options.IS_RECORD);
			var IS_ITERATOR = !!(options && options.IS_ITERATOR);
			var INTERRUPTED = !!(options && options.INTERRUPTED);
			var fn = bind(unboundFunction, that);
			var iterator, iterFn, index, length, result, next, step;
			var stop = function stop(condition) {
				var $iterator = iterator;
				iterator = undefined;
				if ($iterator) iteratorClose($iterator, 'normal');
				return new Result(true, condition);
			};
			var callFn = function callFn(value) {
				if (AS_ENTRIES) {
					anObject(value);
					return INTERRUPTED ? fn(value[0], value[1], stop) : fn(value[0], value[1]);
				}
				return INTERRUPTED ? fn(value, stop) : fn(value);
			};
			if (IS_RECORD) {
				iterator = iterable.iterator;
			} else if (IS_ITERATOR) {
				iterator = iterable;
			} else {
				iterFn = getIteratorMethod(iterable);
				if (!iterFn) throw new $TypeError(tryToString(iterable) + ' is not iterable');
				// optimisation for array iterators
				if (isArrayIteratorMethod(iterFn)) {
					for (index = 0, length = lengthOfArrayLike(iterable); length > index; index++) {
						result = callFn(iterable[index]);
						if (result && isPrototypeOf(ResultPrototype, result)) return result;
					}
					return new Result(false);
				}
				iterator = getIterator(iterable, iterFn);
			}
			next = IS_RECORD ? iterable.next : iterator.next;
			while (!(step = call(next, iterator)).done) {
				// `IteratorValue` errors should propagate without closing the iterator
				var value = step.value;
				try {
					result = callFn(value);
				} catch (error) {
					if (iterator) iteratorClose(iterator, 'throw', error);else throw error;
				}
				if (_typeof(result) == 'object' && result && isPrototypeOf(ResultPrototype, result)) return result;
			}
			return new Result(false);
		};
		return iterate;
	}
	var anInstance;
	var hasRequiredAnInstance;
	function requireAnInstance() {
		if (hasRequiredAnInstance) return anInstance;
		hasRequiredAnInstance = 1;
		var isPrototypeOf = requireObjectIsPrototypeOf();
		var $TypeError = TypeError;
		anInstance = function anInstance(it, Prototype) {
			if (isPrototypeOf(Prototype, it)) return it;
			throw new $TypeError('Incorrect invocation');
		};
		return anInstance;
	}
	var inheritIfRequired;
	var hasRequiredInheritIfRequired;
	function requireInheritIfRequired() {
		if (hasRequiredInheritIfRequired) return inheritIfRequired;
		hasRequiredInheritIfRequired = 1;
		var isCallable = requireIsCallable();
		var isObject = requireIsObject();
		var setPrototypeOf = requireObjectSetPrototypeOf();

		// makes subclassing work correct for wrapped built-ins
		inheritIfRequired = function inheritIfRequired($this, dummy, Wrapper) {
			var NewTarget, NewTargetPrototype;
			if (
			// it can work only with native `setPrototypeOf`
			setPrototypeOf &&
			// we haven't completely correct pre-ES6 way for getting `new.target`, so use this
			isCallable(NewTarget = dummy.constructor) && NewTarget !== Wrapper && isObject(NewTargetPrototype = NewTarget.prototype) && NewTargetPrototype !== Wrapper.prototype) setPrototypeOf($this, NewTargetPrototype);
			return $this;
		};
		return inheritIfRequired;
	}
	var collection;
	var hasRequiredCollection;
	function requireCollection() {
		if (hasRequiredCollection) return collection;
		hasRequiredCollection = 1;
		var $ = require_export();
		var globalThis = requireGlobalThis();
		var uncurryThis = requireFunctionUncurryThis();
		var isForced = requireIsForced();
		var defineBuiltIn = requireDefineBuiltIn();
		var InternalMetadataModule = requireInternalMetadata();
		var iterate = requireIterate();
		var anInstance = requireAnInstance();
		var isCallable = requireIsCallable();
		var isNullOrUndefined = requireIsNullOrUndefined();
		var isObject = requireIsObject();
		var fails = requireFails();
		var checkCorrectnessOfIteration = requireCheckCorrectnessOfIteration();
		var setToStringTag = requireSetToStringTag();
		var inheritIfRequired = requireInheritIfRequired();
		collection = function collection(CONSTRUCTOR_NAME, wrapper, common) {
			var IS_MAP = CONSTRUCTOR_NAME.indexOf('Map') !== -1;
			var IS_WEAK = CONSTRUCTOR_NAME.indexOf('Weak') !== -1;
			var ADDER = IS_MAP ? 'set' : 'add';
			var NativeConstructor = globalThis[CONSTRUCTOR_NAME];
			var NativePrototype = NativeConstructor && NativeConstructor.prototype;
			var Constructor = NativeConstructor;
			var exported = {};
			var fixMethod = function fixMethod(KEY) {
				var uncurriedNativeMethod = uncurryThis(NativePrototype[KEY]);
				defineBuiltIn(NativePrototype, KEY, KEY === 'add' ? function add(value) {
					uncurriedNativeMethod(this, value === 0 ? 0 : value);
					return this;
				} : KEY === 'delete' ? function (key) {
					return IS_WEAK && !isObject(key) ? false : uncurriedNativeMethod(this, key === 0 ? 0 : key);
				} : KEY === 'get' ? function get(key) {
					return IS_WEAK && !isObject(key) ? undefined : uncurriedNativeMethod(this, key === 0 ? 0 : key);
				} : KEY === 'has' ? function has(key) {
					return IS_WEAK && !isObject(key) ? false : uncurriedNativeMethod(this, key === 0 ? 0 : key);
				} : function set(key, value) {
					uncurriedNativeMethod(this, key === 0 ? 0 : key, value);
					return this;
				});
			};
			var REPLACE = isForced(CONSTRUCTOR_NAME, !isCallable(NativeConstructor) || !(IS_WEAK || NativePrototype.forEach && !fails(function () {
				new NativeConstructor().entries().next();
			})));
			if (REPLACE) {
				// create collection constructor
				Constructor = common.getConstructor(wrapper, CONSTRUCTOR_NAME, IS_MAP, ADDER);
				InternalMetadataModule.enable();
			} else if (isForced(CONSTRUCTOR_NAME, true)) {
				var instance = new Constructor();
				// early implementations not supports chaining
				var HASNT_CHAINING = instance[ADDER](IS_WEAK ? {} : -0, 1) !== instance;
				// V8 ~ Chromium 40- weak-collections throws on primitives, but should return false
				var THROWS_ON_PRIMITIVES = fails(function () {
					instance.has(1);
				});
				// most early implementations doesn't supports iterables, most modern - not close it correctly
				// eslint-disable-next-line no-new -- required for testing
				var ACCEPT_ITERABLES = checkCorrectnessOfIteration(function (iterable) {
					new NativeConstructor(iterable);
				});
				// for early implementations -0 and +0 not the same
				var BUGGY_ZERO = !IS_WEAK && fails(function () {
					// V8 ~ Chromium 42- fails only with 5+ elements
					var $instance = new NativeConstructor();
					var index = 5;
					while (index--) $instance[ADDER](index, index);
					return !$instance.has(-0);
				});
				if (!ACCEPT_ITERABLES) {
					Constructor = wrapper(function (dummy, iterable) {
						anInstance(dummy, NativePrototype);
						var that = inheritIfRequired(new NativeConstructor(), dummy, Constructor);
						if (!isNullOrUndefined(iterable)) iterate(iterable, that[ADDER], {
							that: that,
							AS_ENTRIES: IS_MAP
						});
						return that;
					});
					Constructor.prototype = NativePrototype;
					NativePrototype.constructor = Constructor;
				}
				if (THROWS_ON_PRIMITIVES || BUGGY_ZERO) {
					fixMethod('delete');
					fixMethod('has');
					IS_MAP && fixMethod('get');
				}
				if (BUGGY_ZERO || HASNT_CHAINING) fixMethod(ADDER);

				// weak collections should not contains .clear method
				if (IS_WEAK && NativePrototype.clear) delete NativePrototype.clear;
			}
			exported[CONSTRUCTOR_NAME] = Constructor;
			$({
				global: true,
				constructor: true,
				forced: Constructor !== NativeConstructor
			}, exported);
			setToStringTag(Constructor, CONSTRUCTOR_NAME);
			if (!IS_WEAK) common.setStrong(Constructor, CONSTRUCTOR_NAME, IS_MAP);
			return Constructor;
		};
		return collection;
	}
	var defineBuiltIns;
	var hasRequiredDefineBuiltIns;
	function requireDefineBuiltIns() {
		if (hasRequiredDefineBuiltIns) return defineBuiltIns;
		hasRequiredDefineBuiltIns = 1;
		var defineBuiltIn = requireDefineBuiltIn();
		defineBuiltIns = function defineBuiltIns(target, src, options) {
			for (var key in src) defineBuiltIn(target, key, src[key], options);
			return target;
		};
		return defineBuiltIns;
	}
	var setSpecies;
	var hasRequiredSetSpecies;
	function requireSetSpecies() {
		if (hasRequiredSetSpecies) return setSpecies;
		hasRequiredSetSpecies = 1;
		var getBuiltIn = requireGetBuiltIn();
		var defineBuiltInAccessor = requireDefineBuiltInAccessor();
		var wellKnownSymbol = requireWellKnownSymbol();
		var DESCRIPTORS = requireDescriptors();
		var SPECIES = wellKnownSymbol('species');
		setSpecies = function setSpecies(CONSTRUCTOR_NAME) {
			var Constructor = getBuiltIn(CONSTRUCTOR_NAME);
			if (DESCRIPTORS && Constructor && !Constructor[SPECIES]) {
				defineBuiltInAccessor(Constructor, SPECIES, {
					configurable: true,
					get: function get() {
						return this;
					}
				});
			}
		};
		return setSpecies;
	}
	var collectionStrong;
	var hasRequiredCollectionStrong;
	function requireCollectionStrong() {
		if (hasRequiredCollectionStrong) return collectionStrong;
		hasRequiredCollectionStrong = 1;
		var create = requireObjectCreate();
		var defineBuiltInAccessor = requireDefineBuiltInAccessor();
		var defineBuiltIns = requireDefineBuiltIns();
		var bind = requireFunctionBindContext();
		var anInstance = requireAnInstance();
		var isNullOrUndefined = requireIsNullOrUndefined();
		var iterate = requireIterate();
		var defineIterator = requireIteratorDefine();
		var createIterResultObject = requireCreateIterResultObject();
		var setSpecies = requireSetSpecies();
		var DESCRIPTORS = requireDescriptors();
		var fastKey = requireInternalMetadata().fastKey;
		var InternalStateModule = requireInternalState();
		var setInternalState = InternalStateModule.set;
		var internalStateGetterFor = InternalStateModule.getterFor;
		collectionStrong = {
			getConstructor: function getConstructor(wrapper, CONSTRUCTOR_NAME, IS_MAP, ADDER) {
				var Constructor = wrapper(function (that, iterable) {
					anInstance(that, Prototype);
					setInternalState(that, {
						type: CONSTRUCTOR_NAME,
						index: create(null),
						first: null,
						last: null,
						size: 0
					});
					if (!DESCRIPTORS) that.size = 0;
					if (!isNullOrUndefined(iterable)) iterate(iterable, that[ADDER], {
						that: that,
						AS_ENTRIES: IS_MAP
					});
				});
				var Prototype = Constructor.prototype;
				var getInternalState = internalStateGetterFor(CONSTRUCTOR_NAME);
				var define = function define(that, key, value) {
					var state = getInternalState(that);
					var entry = getEntry(that, key);
					var previous, index;
					// change existing entry
					if (entry) {
						entry.value = value;
						// create new entry
					} else {
						state.last = entry = {
							index: index = fastKey(key, true),
							key: key,
							value: value,
							previous: previous = state.last,
							next: null,
							removed: false
						};
						if (!state.first) state.first = entry;
						if (previous) previous.next = entry;
						if (DESCRIPTORS) state.size++;else that.size++;
						// add to index
						if (index !== 'F') state.index[index] = entry;
					}
					return that;
				};
				var getEntry = function getEntry(that, key) {
					var state = getInternalState(that);
					// fast case
					var index = fastKey(key);
					var entry;
					if (index !== 'F') return state.index[index];
					// frozen object case
					for (entry = state.first; entry; entry = entry.next) {
						if (entry.key === key) return entry;
					}
				};
				defineBuiltIns(Prototype, {
					// `{ Map, Set }.prototype.clear()` methods
					// https://tc39.es/ecma262/#sec-map.prototype.clear
					// https://tc39.es/ecma262/#sec-set.prototype.clear
					clear: function clear() {
						var that = this;
						var state = getInternalState(that);
						var entry = state.first;
						while (entry) {
							entry.removed = true;
							if (entry.previous) entry.previous = entry.previous.next = null;
							entry = entry.next;
						}
						state.first = state.last = null;
						state.index = create(null);
						if (DESCRIPTORS) state.size = 0;else that.size = 0;
					},
					// `{ Map, Set }.prototype.delete(key)` methods
					// https://tc39.es/ecma262/#sec-map.prototype.delete
					// https://tc39.es/ecma262/#sec-set.prototype.delete
					'delete': function _delete(key) {
						var that = this;
						var state = getInternalState(that);
						var entry = getEntry(that, key);
						if (entry) {
							var next = entry.next;
							var prev = entry.previous;
							delete state.index[entry.index];
							entry.removed = true;
							if (prev) prev.next = next;
							if (next) next.previous = prev;
							if (state.first === entry) state.first = next;
							if (state.last === entry) state.last = prev;
							if (DESCRIPTORS) state.size--;else that.size--;
						}
						return !!entry;
					},
					// `{ Map, Set }.prototype.forEach(callbackfn, thisArg = undefined)` methods
					// https://tc39.es/ecma262/#sec-map.prototype.foreach
					// https://tc39.es/ecma262/#sec-set.prototype.foreach
					forEach: function forEach(callbackfn /* , that = undefined */) {
						var state = getInternalState(this);
						var boundFunction = bind(callbackfn, arguments.length > 1 ? arguments[1] : undefined);
						var entry;
						while (entry = entry ? entry.next : state.first) {
							boundFunction(entry.value, entry.key, this);
							// revert to the last existing entry
							while (entry && entry.removed) entry = entry.previous;
						}
					},
					// `{ Map, Set}.prototype.has(key)` methods
					// https://tc39.es/ecma262/#sec-map.prototype.has
					// https://tc39.es/ecma262/#sec-set.prototype.has
					has: function has(key) {
						return !!getEntry(this, key);
					}
				});
				defineBuiltIns(Prototype, IS_MAP ? {
					// `Map.prototype.get(key)` method
					// https://tc39.es/ecma262/#sec-map.prototype.get
					get: function get(key) {
						var entry = getEntry(this, key);
						return entry && entry.value;
					},
					// `Map.prototype.set(key, value)` method
					// https://tc39.es/ecma262/#sec-map.prototype.set
					set: function set(key, value) {
						return define(this, key === 0 ? 0 : key, value);
					}
				} : {
					// `Set.prototype.add(value)` method
					// https://tc39.es/ecma262/#sec-set.prototype.add
					add: function add(value) {
						return define(this, value = value === 0 ? 0 : value, value);
					}
				});
				if (DESCRIPTORS) defineBuiltInAccessor(Prototype, 'size', {
					configurable: true,
					get: function get() {
						return getInternalState(this).size;
					}
				});
				return Constructor;
			},
			setStrong: function setStrong(Constructor, CONSTRUCTOR_NAME, IS_MAP) {
				var ITERATOR_NAME = CONSTRUCTOR_NAME + ' Iterator';
				var getInternalCollectionState = internalStateGetterFor(CONSTRUCTOR_NAME);
				var getInternalIteratorState = internalStateGetterFor(ITERATOR_NAME);
				// `{ Map, Set }.prototype.{ keys, values, entries, @@iterator }()` methods
				// https://tc39.es/ecma262/#sec-map.prototype.entries
				// https://tc39.es/ecma262/#sec-map.prototype.keys
				// https://tc39.es/ecma262/#sec-map.prototype.values
				// https://tc39.es/ecma262/#sec-map.prototype-@@iterator
				// https://tc39.es/ecma262/#sec-set.prototype.entries
				// https://tc39.es/ecma262/#sec-set.prototype.keys
				// https://tc39.es/ecma262/#sec-set.prototype.values
				// https://tc39.es/ecma262/#sec-set.prototype-@@iterator
				defineIterator(Constructor, CONSTRUCTOR_NAME, function (iterated, kind) {
					setInternalState(this, {
						type: ITERATOR_NAME,
						target: iterated,
						state: getInternalCollectionState(iterated),
						kind: kind,
						last: null
					});
				}, function () {
					var state = getInternalIteratorState(this);
					var kind = state.kind;
					var entry = state.last;
					// revert to the last existing entry
					while (entry && entry.removed) entry = entry.previous;
					// get next entry
					if (!state.target || !(state.last = entry = entry ? entry.next : state.state.first)) {
						// or finish the iteration
						state.target = null;
						return createIterResultObject(undefined, true);
					}
					// return step by kind
					if (kind === 'keys') return createIterResultObject(entry.key, false);
					if (kind === 'values') return createIterResultObject(entry.value, false);
					return createIterResultObject([entry.key, entry.value], false);
				}, IS_MAP ? 'entries' : 'values', !IS_MAP, true);

				// `{ Map, Set }.prototype[@@species]` accessors
				// https://tc39.es/ecma262/#sec-get-map-@@species
				// https://tc39.es/ecma262/#sec-get-set-@@species
				setSpecies(CONSTRUCTOR_NAME);
			}
		};
		return collectionStrong;
	}
	var hasRequiredEs_map_constructor;
	function requireEs_map_constructor() {
		if (hasRequiredEs_map_constructor) return es_map_constructor;
		hasRequiredEs_map_constructor = 1;
		var collection = requireCollection();
		var collectionStrong = requireCollectionStrong();

		// `Map` constructor
		// https://tc39.es/ecma262/#sec-map-objects
		collection('Map', function (init) {
			return function Map() {
				return init(this, arguments.length ? arguments[0] : undefined);
			};
		}, collectionStrong);
		return es_map_constructor;
	}
	var hasRequiredEs_map;
	function requireEs_map() {
		if (hasRequiredEs_map) return es_map;
		hasRequiredEs_map = 1;
		// TODO: Remove this module from `core-js@4` since it's replaced to module below
		requireEs_map_constructor();
		return es_map;
	}
	requireEs_map();
	var es_set = {};
	var es_set_constructor = {};
	var hasRequiredEs_set_constructor;
	function requireEs_set_constructor() {
		if (hasRequiredEs_set_constructor) return es_set_constructor;
		hasRequiredEs_set_constructor = 1;
		var collection = requireCollection();
		var collectionStrong = requireCollectionStrong();

		// `Set` constructor
		// https://tc39.es/ecma262/#sec-set-objects
		collection('Set', function (init) {
			return function Set() {
				return init(this, arguments.length ? arguments[0] : undefined);
			};
		}, collectionStrong);
		return es_set_constructor;
	}
	var hasRequiredEs_set;
	function requireEs_set() {
		if (hasRequiredEs_set) return es_set;
		hasRequiredEs_set = 1;
		// TODO: Remove this module from `core-js@4` since it's replaced to module below
		requireEs_set_constructor();
		return es_set;
	}
	requireEs_set();
	var es_promise = {};
	var es_promise_constructor = {};
	var environment;
	var hasRequiredEnvironment;
	function requireEnvironment() {
		if (hasRequiredEnvironment) return environment;
		hasRequiredEnvironment = 1;
		/* global Bun, Deno -- detection */
		var globalThis = requireGlobalThis();
		var userAgent = requireEnvironmentUserAgent();
		var classof = requireClassofRaw();
		var userAgentStartsWith = function userAgentStartsWith(string) {
			return userAgent.slice(0, string.length) === string;
		};
		environment = function () {
			if (userAgentStartsWith('Bun/')) return 'BUN';
			if (userAgentStartsWith('Cloudflare-Workers')) return 'CLOUDFLARE';
			if (userAgentStartsWith('Deno/')) return 'DENO';
			if (userAgentStartsWith('Node.js/')) return 'NODE';
			if (globalThis.Bun && typeof Bun.version == 'string') return 'BUN';
			if (globalThis.Deno && _typeof(Deno.version) == 'object') return 'DENO';
			if (classof(globalThis.process) === 'process') return 'NODE';
			if (globalThis.window && globalThis.document) return 'BROWSER';
			return 'REST';
		}();
		return environment;
	}
	var environmentIsNode;
	var hasRequiredEnvironmentIsNode;
	function requireEnvironmentIsNode() {
		if (hasRequiredEnvironmentIsNode) return environmentIsNode;
		hasRequiredEnvironmentIsNode = 1;
		var ENVIRONMENT = requireEnvironment();
		environmentIsNode = ENVIRONMENT === 'NODE';
		return environmentIsNode;
	}
	var aConstructor;
	var hasRequiredAConstructor;
	function requireAConstructor() {
		if (hasRequiredAConstructor) return aConstructor;
		hasRequiredAConstructor = 1;
		var isConstructor = requireIsConstructor();
		var tryToString = requireTryToString();
		var $TypeError = TypeError;

		// `Assert: IsConstructor(argument) is true`
		aConstructor = function aConstructor(argument) {
			if (isConstructor(argument)) return argument;
			throw new $TypeError(tryToString(argument) + ' is not a constructor');
		};
		return aConstructor;
	}
	var speciesConstructor;
	var hasRequiredSpeciesConstructor;
	function requireSpeciesConstructor() {
		if (hasRequiredSpeciesConstructor) return speciesConstructor;
		hasRequiredSpeciesConstructor = 1;
		var anObject = requireAnObject();
		var aConstructor = requireAConstructor();
		var isNullOrUndefined = requireIsNullOrUndefined();
		var wellKnownSymbol = requireWellKnownSymbol();
		var SPECIES = wellKnownSymbol('species');

		// `SpeciesConstructor` abstract operation
		// https://tc39.es/ecma262/#sec-speciesconstructor
		speciesConstructor = function speciesConstructor(O, defaultConstructor) {
			var C = anObject(O).constructor;
			var S;
			return C === undefined || isNullOrUndefined(S = anObject(C)[SPECIES]) ? defaultConstructor : aConstructor(S);
		};
		return speciesConstructor;
	}
	var functionApply;
	var hasRequiredFunctionApply;
	function requireFunctionApply() {
		if (hasRequiredFunctionApply) return functionApply;
		hasRequiredFunctionApply = 1;
		var NATIVE_BIND = requireFunctionBindNative();
		var FunctionPrototype = Function.prototype;
		var apply = FunctionPrototype.apply;
		var call = FunctionPrototype.call;

		// eslint-disable-next-line es/no-function-prototype-bind, es/no-reflect -- safe
		functionApply = (typeof Reflect === "undefined" ? "undefined" : _typeof(Reflect)) == 'object' && Reflect.apply || (NATIVE_BIND ? call.bind(apply) : function () {
			return call.apply(apply, arguments);
		});
		return functionApply;
	}
	var validateArgumentsLength;
	var hasRequiredValidateArgumentsLength;
	function requireValidateArgumentsLength() {
		if (hasRequiredValidateArgumentsLength) return validateArgumentsLength;
		hasRequiredValidateArgumentsLength = 1;
		var $TypeError = TypeError;
		validateArgumentsLength = function validateArgumentsLength(passed, required) {
			if (passed < required) throw new $TypeError('Not enough arguments');
			return passed;
		};
		return validateArgumentsLength;
	}
	var environmentIsIos;
	var hasRequiredEnvironmentIsIos;
	function requireEnvironmentIsIos() {
		if (hasRequiredEnvironmentIsIos) return environmentIsIos;
		hasRequiredEnvironmentIsIos = 1;
		var userAgent = requireEnvironmentUserAgent();
		environmentIsIos = /ipad|iphone|ipod/i.test(userAgent) && /applewebkit/i.test(userAgent);
		return environmentIsIos;
	}
	var task;
	var hasRequiredTask;
	function requireTask() {
		if (hasRequiredTask) return task;
		hasRequiredTask = 1;
		var globalThis = requireGlobalThis();
		var apply = requireFunctionApply();
		var bind = requireFunctionBindContext();
		var isCallable = requireIsCallable();
		var hasOwn = requireHasOwnProperty();
		var fails = requireFails();
		var html = requireHtml();
		var arraySlice = requireArraySlice();
		var createElement = requireDocumentCreateElement();
		var validateArgumentsLength = requireValidateArgumentsLength();
		var IS_IOS = requireEnvironmentIsIos();
		var IS_NODE = requireEnvironmentIsNode();
		var set = globalThis.setImmediate;
		var clear = globalThis.clearImmediate;
		var process = globalThis.process;
		var Dispatch = globalThis.Dispatch;
		var Function = globalThis.Function;
		var MessageChannel = globalThis.MessageChannel;
		var String = globalThis.String;
		var counter = 0;
		var queue = {};
		var ONREADYSTATECHANGE = 'onreadystatechange';
		var $location, defer, channel, port;
		fails(function () {
			// Deno throws a ReferenceError on `location` access without `--location` flag
			$location = globalThis.location;
		});
		var run = function run(id) {
			if (hasOwn(queue, id)) {
				var fn = queue[id];
				delete queue[id];
				fn();
			}
		};
		var runner = function runner(id) {
			return function () {
				run(id);
			};
		};
		var eventListener = function eventListener(event) {
			run(event.data);
		};
		var globalPostMessageDefer = function globalPostMessageDefer(id) {
			// old engines have not location.origin
			globalThis.postMessage(String(id), $location.protocol + '//' + $location.host);
		};

		// Node.js 0.9+ & IE10+ has setImmediate, otherwise:
		if (!set || !clear) {
			set = function setImmediate(handler) {
				validateArgumentsLength(arguments.length, 1);
				var fn = isCallable(handler) ? handler : Function(handler);
				var args = arraySlice(arguments, 1);
				queue[++counter] = function () {
					apply(fn, undefined, args);
				};
				defer(counter);
				return counter;
			};
			clear = function clearImmediate(id) {
				delete queue[id];
			};
			// Node.js 0.8-
			if (IS_NODE) {
				defer = function defer(id) {
					process.nextTick(runner(id));
				};
				// Sphere (JS game engine) Dispatch API
			} else if (Dispatch && Dispatch.now) {
				defer = function defer(id) {
					Dispatch.now(runner(id));
				};
				// Browsers with MessageChannel, includes WebWorkers
				// except iOS - https://github.com/zloirock/core-js/issues/624
			} else if (MessageChannel && !IS_IOS) {
				channel = new MessageChannel();
				port = channel.port2;
				channel.port1.onmessage = eventListener;
				defer = bind(port.postMessage, port);
				// Browsers with postMessage, skip WebWorkers
				// IE8 has postMessage, but it's sync & typeof its postMessage is 'object'
			} else if (globalThis.addEventListener && isCallable(globalThis.postMessage) && !globalThis.importScripts && $location && $location.protocol !== 'file:' && !fails(globalPostMessageDefer)) {
				defer = globalPostMessageDefer;
				globalThis.addEventListener('message', eventListener, false);
				// IE8-
			} else if (ONREADYSTATECHANGE in createElement('script')) {
				defer = function defer(id) {
					html.appendChild(createElement('script'))[ONREADYSTATECHANGE] = function () {
						html.removeChild(this);
						run(id);
					};
				};
				// Rest old browsers
			} else {
				defer = function defer(id) {
					setTimeout(runner(id), 0);
				};
			}
		}
		task = {
			set: set,
			clear: clear
		};
		return task;
	}
	var safeGetBuiltIn;
	var hasRequiredSafeGetBuiltIn;
	function requireSafeGetBuiltIn() {
		if (hasRequiredSafeGetBuiltIn) return safeGetBuiltIn;
		hasRequiredSafeGetBuiltIn = 1;
		var globalThis = requireGlobalThis();
		var DESCRIPTORS = requireDescriptors();

		// eslint-disable-next-line es/no-object-getownpropertydescriptor -- safe
		var getOwnPropertyDescriptor = Object.getOwnPropertyDescriptor;

		// Avoid NodeJS experimental warning
		safeGetBuiltIn = function safeGetBuiltIn(name) {
			if (!DESCRIPTORS) return globalThis[name];
			var descriptor = getOwnPropertyDescriptor(globalThis, name);
			return descriptor && descriptor.value;
		};
		return safeGetBuiltIn;
	}
	var queue;
	var hasRequiredQueue;
	function requireQueue() {
		if (hasRequiredQueue) return queue;
		hasRequiredQueue = 1;
		var Queue = function Queue() {
			this.head = null;
			this.tail = null;
		};
		Queue.prototype = {
			add: function add(item) {
				var entry = {
					item: item,
					next: null
				};
				var tail = this.tail;
				if (tail) tail.next = entry;else this.head = entry;
				this.tail = entry;
			},
			get: function get() {
				var entry = this.head;
				if (entry) {
					var next = this.head = entry.next;
					if (next === null) this.tail = null;
					return entry.item;
				}
			}
		};
		queue = Queue;
		return queue;
	}
	var environmentIsIosPebble;
	var hasRequiredEnvironmentIsIosPebble;
	function requireEnvironmentIsIosPebble() {
		if (hasRequiredEnvironmentIsIosPebble) return environmentIsIosPebble;
		hasRequiredEnvironmentIsIosPebble = 1;
		var userAgent = requireEnvironmentUserAgent();
		environmentIsIosPebble = /ipad|iphone|ipod/i.test(userAgent) && typeof Pebble != 'undefined';
		return environmentIsIosPebble;
	}
	var environmentIsWebosWebkit;
	var hasRequiredEnvironmentIsWebosWebkit;
	function requireEnvironmentIsWebosWebkit() {
		if (hasRequiredEnvironmentIsWebosWebkit) return environmentIsWebosWebkit;
		hasRequiredEnvironmentIsWebosWebkit = 1;
		var userAgent = requireEnvironmentUserAgent();
		environmentIsWebosWebkit = /web0s(?!.*chrome)/i.test(userAgent);
		return environmentIsWebosWebkit;
	}
	var microtask_1;
	var hasRequiredMicrotask;
	function requireMicrotask() {
		if (hasRequiredMicrotask) return microtask_1;
		hasRequiredMicrotask = 1;
		var globalThis = requireGlobalThis();
		var safeGetBuiltIn = requireSafeGetBuiltIn();
		var bind = requireFunctionBindContext();
		var macrotask = requireTask().set;
		var Queue = requireQueue();
		var IS_IOS = requireEnvironmentIsIos();
		var IS_IOS_PEBBLE = requireEnvironmentIsIosPebble();
		var IS_WEBOS_WEBKIT = requireEnvironmentIsWebosWebkit();
		var IS_NODE = requireEnvironmentIsNode();
		var MutationObserver = globalThis.MutationObserver || globalThis.WebKitMutationObserver;
		var document = globalThis.document;
		var process = globalThis.process;
		var Promise = globalThis.Promise;
		var microtask = safeGetBuiltIn('queueMicrotask');
		var notify, toggle, node, promise, then;

		// modern engines have queueMicrotask method
		if (!microtask) {
			var queue = new Queue();
			var flush = function flush() {
				var parent, fn;
				if (IS_NODE && (parent = process.domain)) parent.exit();
				while (fn = queue.get()) try {
					fn();
				} catch (error) {
					if (queue.head) notify();
					throw error;
				}
				if (parent) parent.enter();
			};

			// browsers with MutationObserver, except iOS - https://github.com/zloirock/core-js/issues/339
			// also except WebOS Webkit https://github.com/zloirock/core-js/issues/898
			if (!IS_IOS && !IS_NODE && !IS_WEBOS_WEBKIT && MutationObserver && document) {
				toggle = true;
				node = document.createTextNode('');
				new MutationObserver(flush).observe(node, {
					characterData: true
				});
				notify = function notify() {
					node.data = toggle = !toggle;
				};
				// environments with maybe non-completely correct, but existent Promise
			} else if (!IS_IOS_PEBBLE && Promise && Promise.resolve) {
				// Promise.resolve without an argument throws an error in LG WebOS 2
				promise = Promise.resolve(undefined);
				// workaround of WebKit ~ iOS Safari 10.1 bug
				promise.constructor = Promise;
				then = bind(promise.then, promise);
				notify = function notify() {
					then(flush);
				};
				// Node.js without promises
			} else if (IS_NODE) {
				notify = function notify() {
					process.nextTick(flush);
				};
				// for other environments - macrotask based on:
				// - setImmediate
				// - MessageChannel
				// - window.postMessage
				// - onreadystatechange
				// - setTimeout
			} else {
				// `webpack` dev server bug on IE global methods - use bind(fn, global)
				macrotask = bind(macrotask, globalThis);
				notify = function notify() {
					macrotask(flush);
				};
			}
			microtask = function microtask(fn) {
				if (!queue.head) notify();
				queue.add(fn);
			};
		}
		microtask_1 = microtask;
		return microtask_1;
	}
	var hostReportErrors;
	var hasRequiredHostReportErrors;
	function requireHostReportErrors() {
		if (hasRequiredHostReportErrors) return hostReportErrors;
		hasRequiredHostReportErrors = 1;
		hostReportErrors = function hostReportErrors(a, b) {
			try {
				// eslint-disable-next-line no-console -- safe
				arguments.length === 1 ? console.error(a) : console.error(a, b);
			} catch (error) {/* empty */}
		};
		return hostReportErrors;
	}
	var perform;
	var hasRequiredPerform;
	function requirePerform() {
		if (hasRequiredPerform) return perform;
		hasRequiredPerform = 1;
		perform = function perform(exec) {
			try {
				return {
					error: false,
					value: exec()
				};
			} catch (error) {
				return {
					error: true,
					value: error
				};
			}
		};
		return perform;
	}
	var promiseNativeConstructor;
	var hasRequiredPromiseNativeConstructor;
	function requirePromiseNativeConstructor() {
		if (hasRequiredPromiseNativeConstructor) return promiseNativeConstructor;
		hasRequiredPromiseNativeConstructor = 1;
		var globalThis = requireGlobalThis();
		promiseNativeConstructor = globalThis.Promise;
		return promiseNativeConstructor;
	}
	var promiseConstructorDetection;
	var hasRequiredPromiseConstructorDetection;
	function requirePromiseConstructorDetection() {
		if (hasRequiredPromiseConstructorDetection) return promiseConstructorDetection;
		hasRequiredPromiseConstructorDetection = 1;
		var globalThis = requireGlobalThis();
		var NativePromiseConstructor = requirePromiseNativeConstructor();
		var isCallable = requireIsCallable();
		var isForced = requireIsForced();
		var inspectSource = requireInspectSource();
		var wellKnownSymbol = requireWellKnownSymbol();
		var ENVIRONMENT = requireEnvironment();
		var IS_PURE = requireIsPure();
		var V8_VERSION = requireEnvironmentV8Version();
		var NativePromisePrototype = NativePromiseConstructor && NativePromiseConstructor.prototype;
		var SPECIES = wellKnownSymbol('species');
		var SUBCLASSING = false;
		var NATIVE_PROMISE_REJECTION_EVENT = isCallable(globalThis.PromiseRejectionEvent);
		var FORCED_PROMISE_CONSTRUCTOR = isForced('Promise', function () {
			var PROMISE_CONSTRUCTOR_SOURCE = inspectSource(NativePromiseConstructor);
			var GLOBAL_CORE_JS_PROMISE = PROMISE_CONSTRUCTOR_SOURCE !== String(NativePromiseConstructor);
			// V8 6.6 (Node 10 and Chrome 66) have a bug with resolving custom thenables
			// https://bugs.chromium.org/p/chromium/issues/detail?id=830565
			// We can't detect it synchronously, so just check versions
			if (!GLOBAL_CORE_JS_PROMISE && V8_VERSION === 66) return true;
			// We need Promise#{ catch, finally } in the pure version for preventing prototype pollution
			if (IS_PURE && !(NativePromisePrototype['catch'] && NativePromisePrototype['finally'])) return true;
			// We can't use @@species feature detection in V8 since it causes
			// deoptimization and performance degradation
			// https://github.com/zloirock/core-js/issues/679
			if (!V8_VERSION || V8_VERSION < 51 || !/native code/.test(PROMISE_CONSTRUCTOR_SOURCE)) {
				// Detect correctness of subclassing with @@species support
				var promise = new NativePromiseConstructor(function (resolve) {
					resolve(1);
				});
				var FakePromise = function FakePromise(exec) {
					exec(function () {/* empty */}, function () {/* empty */});
				};
				var constructor = promise.constructor = {};
				constructor[SPECIES] = FakePromise;
				SUBCLASSING = promise.then(function () {/* empty */}) instanceof FakePromise;
				if (!SUBCLASSING) return true;
				// Unhandled rejections tracking support, NodeJS Promise without it fails @@species test
			}
			return !GLOBAL_CORE_JS_PROMISE && (ENVIRONMENT === 'BROWSER' || ENVIRONMENT === 'DENO') && !NATIVE_PROMISE_REJECTION_EVENT;
		});
		promiseConstructorDetection = {
			CONSTRUCTOR: FORCED_PROMISE_CONSTRUCTOR,
			REJECTION_EVENT: NATIVE_PROMISE_REJECTION_EVENT,
			SUBCLASSING: SUBCLASSING
		};
		return promiseConstructorDetection;
	}
	var newPromiseCapability = {};
	var hasRequiredNewPromiseCapability;
	function requireNewPromiseCapability() {
		if (hasRequiredNewPromiseCapability) return newPromiseCapability;
		hasRequiredNewPromiseCapability = 1;
		var aCallable = requireACallable();
		var $TypeError = TypeError;
		var PromiseCapability = function PromiseCapability(C) {
			var resolve, reject;
			this.promise = new C(function ($$resolve, $$reject) {
				if (resolve !== undefined || reject !== undefined) throw new $TypeError('Bad Promise constructor');
				resolve = $$resolve;
				reject = $$reject;
			});
			this.resolve = aCallable(resolve);
			this.reject = aCallable(reject);
		};

		// `NewPromiseCapability` abstract operation
		// https://tc39.es/ecma262/#sec-newpromisecapability
		newPromiseCapability.f = function (C) {
			return new PromiseCapability(C);
		};
		return newPromiseCapability;
	}
	var hasRequiredEs_promise_constructor;
	function requireEs_promise_constructor() {
		if (hasRequiredEs_promise_constructor) return es_promise_constructor;
		hasRequiredEs_promise_constructor = 1;
		var $ = require_export();
		var IS_PURE = requireIsPure();
		var IS_NODE = requireEnvironmentIsNode();
		var globalThis = requireGlobalThis();
		var path = requirePath();
		var call = requireFunctionCall();
		var defineBuiltIn = requireDefineBuiltIn();
		var setPrototypeOf = requireObjectSetPrototypeOf();
		var setToStringTag = requireSetToStringTag();
		var setSpecies = requireSetSpecies();
		var aCallable = requireACallable();
		var isCallable = requireIsCallable();
		var isObject = requireIsObject();
		var anInstance = requireAnInstance();
		var speciesConstructor = requireSpeciesConstructor();
		var task = requireTask().set;
		var microtask = requireMicrotask();
		var hostReportErrors = requireHostReportErrors();
		var perform = requirePerform();
		var Queue = requireQueue();
		var InternalStateModule = requireInternalState();
		var NativePromiseConstructor = requirePromiseNativeConstructor();
		var PromiseConstructorDetection = requirePromiseConstructorDetection();
		var newPromiseCapabilityModule = requireNewPromiseCapability();
		var PROMISE = 'Promise';
		var FORCED_PROMISE_CONSTRUCTOR = PromiseConstructorDetection.CONSTRUCTOR;
		var NATIVE_PROMISE_REJECTION_EVENT = PromiseConstructorDetection.REJECTION_EVENT;
		var NATIVE_PROMISE_SUBCLASSING = PromiseConstructorDetection.SUBCLASSING;
		var getInternalPromiseState = InternalStateModule.getterFor(PROMISE);
		var setInternalState = InternalStateModule.set;
		var NativePromisePrototype = NativePromiseConstructor && NativePromiseConstructor.prototype;
		var PromiseConstructor = NativePromiseConstructor;
		var PromisePrototype = NativePromisePrototype;
		var TypeError = globalThis.TypeError;
		var document = globalThis.document;
		var process = globalThis.process;
		var newPromiseCapability = newPromiseCapabilityModule.f;
		var newGenericPromiseCapability = newPromiseCapability;
		var DISPATCH_EVENT = !!(document && document.createEvent && globalThis.dispatchEvent);
		var UNHANDLED_REJECTION = 'unhandledrejection';
		var REJECTION_HANDLED = 'rejectionhandled';
		var PENDING = 0;
		var FULFILLED = 1;
		var REJECTED = 2;
		var HANDLED = 1;
		var UNHANDLED = 2;
		var Internal, OwnPromiseCapability, PromiseWrapper, nativeThen;

		// helpers
		var isThenable = function isThenable(it) {
			var then;
			return isObject(it) && isCallable(then = it.then) ? then : false;
		};
		var callReaction = function callReaction(reaction, state) {
			var value = state.value;
			var ok = state.state === FULFILLED;
			var handler = ok ? reaction.ok : reaction.fail;
			var resolve = reaction.resolve;
			var reject = reaction.reject;
			var domain = reaction.domain;
			var result, then, exited;
			try {
				if (handler) {
					if (!ok) {
						if (state.rejection === UNHANDLED) onHandleUnhandled(state);
						state.rejection = HANDLED;
					}
					if (handler === true) result = value;else {
						if (domain) domain.enter();
						result = handler(value); // can throw
						if (domain) {
							domain.exit();
							exited = true;
						}
					}
					if (result === reaction.promise) {
						reject(new TypeError('Promise-chain cycle'));
					} else if (then = isThenable(result)) {
						call(then, result, resolve, reject);
					} else resolve(result);
				} else reject(value);
			} catch (error) {
				if (domain && !exited) domain.exit();
				reject(error);
			}
		};
		var notify = function notify(state, isReject) {
			if (state.notified) return;
			state.notified = true;
			microtask(function () {
				var reactions = state.reactions;
				var reaction;
				while (reaction = reactions.get()) {
					callReaction(reaction, state);
				}
				state.notified = false;
				if (isReject && !state.rejection) onUnhandled(state);
			});
		};
		var dispatchEvent = function dispatchEvent(name, promise, reason) {
			var event, handler;
			if (DISPATCH_EVENT) {
				event = document.createEvent('Event');
				event.promise = promise;
				event.reason = reason;
				event.initEvent(name, false, true);
				globalThis.dispatchEvent(event);
			} else event = {
				promise: promise,
				reason: reason
			};
			if (!NATIVE_PROMISE_REJECTION_EVENT && (handler = globalThis['on' + name])) handler(event);else if (name === UNHANDLED_REJECTION) hostReportErrors('Unhandled promise rejection', reason);
		};
		var onUnhandled = function onUnhandled(state) {
			call(task, globalThis, function () {
				var promise = state.facade;
				var value = state.value;
				var IS_UNHANDLED = isUnhandled(state);
				var result;
				if (IS_UNHANDLED) {
					result = perform(function () {
						if (IS_NODE) {
							process.emit('unhandledRejection', value, promise);
						} else dispatchEvent(UNHANDLED_REJECTION, promise, value);
					});
					// Browsers should not trigger `rejectionHandled` event if it was handled here, NodeJS - should
					state.rejection = IS_NODE || isUnhandled(state) ? UNHANDLED : HANDLED;
					if (result.error) throw result.value;
				}
			});
		};
		var isUnhandled = function isUnhandled(state) {
			return state.rejection !== HANDLED && !state.parent;
		};
		var onHandleUnhandled = function onHandleUnhandled(state) {
			call(task, globalThis, function () {
				var promise = state.facade;
				if (IS_NODE) {
					process.emit('rejectionHandled', promise);
				} else dispatchEvent(REJECTION_HANDLED, promise, state.value);
			});
		};
		var bind = function bind(fn, state, unwrap) {
			return function (value) {
				fn(state, value, unwrap);
			};
		};
		var internalReject = function internalReject(state, value, unwrap) {
			if (state.done) return;
			state.done = true;
			if (unwrap) state = unwrap;
			state.value = value;
			state.state = REJECTED;
			notify(state, true);
		};
		var _internalResolve = function internalResolve(state, value, unwrap) {
			if (state.done) return;
			state.done = true;
			if (unwrap) state = unwrap;
			try {
				if (state.facade === value) throw new TypeError("Promise can't be resolved itself");
				var then = isThenable(value);
				if (then) {
					microtask(function () {
						var wrapper = {
							done: false
						};
						try {
							call(then, value, bind(_internalResolve, wrapper, state), bind(internalReject, wrapper, state));
						} catch (error) {
							internalReject(wrapper, error, state);
						}
					});
				} else {
					state.value = value;
					state.state = FULFILLED;
					notify(state, false);
				}
			} catch (error) {
				internalReject({
					done: false
				}, error, state);
			}
		};

		// constructor polyfill
		if (FORCED_PROMISE_CONSTRUCTOR) {
			// 25.4.3.1 Promise(executor)
			PromiseConstructor = function Promise(executor) {
				anInstance(this, PromisePrototype);
				aCallable(executor);
				call(Internal, this);
				var state = getInternalPromiseState(this);
				try {
					executor(bind(_internalResolve, state), bind(internalReject, state));
				} catch (error) {
					internalReject(state, error);
				}
			};
			PromisePrototype = PromiseConstructor.prototype;

			// eslint-disable-next-line no-unused-vars -- required for `.length`
			Internal = function Promise(executor) {
				setInternalState(this, {
					type: PROMISE,
					done: false,
					notified: false,
					parent: false,
					reactions: new Queue(),
					rejection: false,
					state: PENDING,
					value: null
				});
			};

			// `Promise.prototype.then` method
			// https://tc39.es/ecma262/#sec-promise.prototype.then
			Internal.prototype = defineBuiltIn(PromisePrototype, 'then', function then(onFulfilled, onRejected) {
				var state = getInternalPromiseState(this);
				var reaction = newPromiseCapability(speciesConstructor(this, PromiseConstructor));
				state.parent = true;
				reaction.ok = isCallable(onFulfilled) ? onFulfilled : true;
				reaction.fail = isCallable(onRejected) && onRejected;
				reaction.domain = IS_NODE ? process.domain : undefined;
				if (state.state === PENDING) state.reactions.add(reaction);else microtask(function () {
					callReaction(reaction, state);
				});
				return reaction.promise;
			});
			OwnPromiseCapability = function OwnPromiseCapability() {
				var promise = new Internal();
				var state = getInternalPromiseState(promise);
				this.promise = promise;
				this.resolve = bind(_internalResolve, state);
				this.reject = bind(internalReject, state);
			};
			newPromiseCapabilityModule.f = newPromiseCapability = function newPromiseCapability(C) {
				return C === PromiseConstructor || C === PromiseWrapper ? new OwnPromiseCapability(C) : newGenericPromiseCapability(C);
			};
			if (!IS_PURE && isCallable(NativePromiseConstructor) && NativePromisePrototype !== Object.prototype) {
				nativeThen = NativePromisePrototype.then;
				if (!NATIVE_PROMISE_SUBCLASSING) {
					// make `Promise#then` return a polyfilled `Promise` for native promise-based APIs
					defineBuiltIn(NativePromisePrototype, 'then', function then(onFulfilled, onRejected) {
						var that = this;
						return new PromiseConstructor(function (resolve, reject) {
							call(nativeThen, that, resolve, reject);
						}).then(onFulfilled, onRejected);
						// https://github.com/zloirock/core-js/issues/640
					}, {
						unsafe: true
					});
				}

				// make `.constructor === Promise` work for native promise-based APIs
				try {
					delete NativePromisePrototype.constructor;
				} catch (error) {/* empty */}

				// make `instanceof Promise` work for native promise-based APIs
				if (setPrototypeOf) {
					setPrototypeOf(NativePromisePrototype, PromisePrototype);
				}
			}
		}

		// `Promise` constructor
		// https://tc39.es/ecma262/#sec-promise-executor
		$({
			global: true,
			constructor: true,
			wrap: true,
			forced: FORCED_PROMISE_CONSTRUCTOR
		}, {
			Promise: PromiseConstructor
		});
		PromiseWrapper = path.Promise;
		setToStringTag(PromiseConstructor, PROMISE, false, true);
		setSpecies(PROMISE);
		return es_promise_constructor;
	}
	var es_promise_all = {};
	var promiseStaticsIncorrectIteration;
	var hasRequiredPromiseStaticsIncorrectIteration;
	function requirePromiseStaticsIncorrectIteration() {
		if (hasRequiredPromiseStaticsIncorrectIteration) return promiseStaticsIncorrectIteration;
		hasRequiredPromiseStaticsIncorrectIteration = 1;
		var NativePromiseConstructor = requirePromiseNativeConstructor();
		var checkCorrectnessOfIteration = requireCheckCorrectnessOfIteration();
		var FORCED_PROMISE_CONSTRUCTOR = requirePromiseConstructorDetection().CONSTRUCTOR;
		promiseStaticsIncorrectIteration = FORCED_PROMISE_CONSTRUCTOR || !checkCorrectnessOfIteration(function (iterable) {
			NativePromiseConstructor.all(iterable).then(undefined, function () {/* empty */});
		});
		return promiseStaticsIncorrectIteration;
	}
	var hasRequiredEs_promise_all;
	function requireEs_promise_all() {
		if (hasRequiredEs_promise_all) return es_promise_all;
		hasRequiredEs_promise_all = 1;
		var $ = require_export();
		var call = requireFunctionCall();
		var aCallable = requireACallable();
		var newPromiseCapabilityModule = requireNewPromiseCapability();
		var perform = requirePerform();
		var iterate = requireIterate();
		var PROMISE_STATICS_INCORRECT_ITERATION = requirePromiseStaticsIncorrectIteration();

		// `Promise.all` method
		// https://tc39.es/ecma262/#sec-promise.all
		$({
			target: 'Promise',
			stat: true,
			forced: PROMISE_STATICS_INCORRECT_ITERATION
		}, {
			all: function all(iterable) {
				var C = this;
				var capability = newPromiseCapabilityModule.f(C);
				var resolve = capability.resolve;
				var reject = capability.reject;
				var result = perform(function () {
					var $promiseResolve = aCallable(C.resolve);
					var values = [];
					var counter = 0;
					var remaining = 1;
					iterate(iterable, function (promise) {
						var index = counter++;
						var alreadyCalled = false;
						remaining++;
						call($promiseResolve, C, promise).then(function (value) {
							if (alreadyCalled) return;
							alreadyCalled = true;
							values[index] = value;
							--remaining || resolve(values);
						}, reject);
					});
					--remaining || resolve(values);
				});
				if (result.error) reject(result.value);
				return capability.promise;
			}
		});
		return es_promise_all;
	}
	var es_promise_catch = {};
	var hasRequiredEs_promise_catch;
	function requireEs_promise_catch() {
		if (hasRequiredEs_promise_catch) return es_promise_catch;
		hasRequiredEs_promise_catch = 1;
		var $ = require_export();
		var IS_PURE = requireIsPure();
		var FORCED_PROMISE_CONSTRUCTOR = requirePromiseConstructorDetection().CONSTRUCTOR;
		var NativePromiseConstructor = requirePromiseNativeConstructor();
		var getBuiltIn = requireGetBuiltIn();
		var isCallable = requireIsCallable();
		var defineBuiltIn = requireDefineBuiltIn();
		var NativePromisePrototype = NativePromiseConstructor && NativePromiseConstructor.prototype;

		// `Promise.prototype.catch` method
		// https://tc39.es/ecma262/#sec-promise.prototype.catch
		$({
			target: 'Promise',
			proto: true,
			forced: FORCED_PROMISE_CONSTRUCTOR,
			real: true
		}, {
			'catch': function _catch(onRejected) {
				return this.then(undefined, onRejected);
			}
		});

		// makes sure that native promise-based APIs `Promise#catch` properly works with patched `Promise#then`
		if (!IS_PURE && isCallable(NativePromiseConstructor)) {
			var method = getBuiltIn('Promise').prototype['catch'];
			if (NativePromisePrototype['catch'] !== method) {
				defineBuiltIn(NativePromisePrototype, 'catch', method, {
					unsafe: true
				});
			}
		}
		return es_promise_catch;
	}
	var es_promise_race = {};
	var hasRequiredEs_promise_race;
	function requireEs_promise_race() {
		if (hasRequiredEs_promise_race) return es_promise_race;
		hasRequiredEs_promise_race = 1;
		var $ = require_export();
		var call = requireFunctionCall();
		var aCallable = requireACallable();
		var newPromiseCapabilityModule = requireNewPromiseCapability();
		var perform = requirePerform();
		var iterate = requireIterate();
		var PROMISE_STATICS_INCORRECT_ITERATION = requirePromiseStaticsIncorrectIteration();

		// `Promise.race` method
		// https://tc39.es/ecma262/#sec-promise.race
		$({
			target: 'Promise',
			stat: true,
			forced: PROMISE_STATICS_INCORRECT_ITERATION
		}, {
			race: function race(iterable) {
				var C = this;
				var capability = newPromiseCapabilityModule.f(C);
				var reject = capability.reject;
				var result = perform(function () {
					var $promiseResolve = aCallable(C.resolve);
					iterate(iterable, function (promise) {
						call($promiseResolve, C, promise).then(capability.resolve, reject);
					});
				});
				if (result.error) reject(result.value);
				return capability.promise;
			}
		});
		return es_promise_race;
	}
	var es_promise_reject = {};
	var hasRequiredEs_promise_reject;
	function requireEs_promise_reject() {
		if (hasRequiredEs_promise_reject) return es_promise_reject;
		hasRequiredEs_promise_reject = 1;
		var $ = require_export();
		var newPromiseCapabilityModule = requireNewPromiseCapability();
		var FORCED_PROMISE_CONSTRUCTOR = requirePromiseConstructorDetection().CONSTRUCTOR;

		// `Promise.reject` method
		// https://tc39.es/ecma262/#sec-promise.reject
		$({
			target: 'Promise',
			stat: true,
			forced: FORCED_PROMISE_CONSTRUCTOR
		}, {
			reject: function reject(r) {
				var capability = newPromiseCapabilityModule.f(this);
				var capabilityReject = capability.reject;
				capabilityReject(r);
				return capability.promise;
			}
		});
		return es_promise_reject;
	}
	var es_promise_resolve = {};
	var promiseResolve;
	var hasRequiredPromiseResolve;
	function requirePromiseResolve() {
		if (hasRequiredPromiseResolve) return promiseResolve;
		hasRequiredPromiseResolve = 1;
		var anObject = requireAnObject();
		var isObject = requireIsObject();
		var newPromiseCapability = requireNewPromiseCapability();
		promiseResolve = function promiseResolve(C, x) {
			anObject(C);
			if (isObject(x) && x.constructor === C) return x;
			var promiseCapability = newPromiseCapability.f(C);
			var resolve = promiseCapability.resolve;
			resolve(x);
			return promiseCapability.promise;
		};
		return promiseResolve;
	}
	var hasRequiredEs_promise_resolve;
	function requireEs_promise_resolve() {
		if (hasRequiredEs_promise_resolve) return es_promise_resolve;
		hasRequiredEs_promise_resolve = 1;
		var $ = require_export();
		var getBuiltIn = requireGetBuiltIn();
		var IS_PURE = requireIsPure();
		var NativePromiseConstructor = requirePromiseNativeConstructor();
		var FORCED_PROMISE_CONSTRUCTOR = requirePromiseConstructorDetection().CONSTRUCTOR;
		var promiseResolve = requirePromiseResolve();
		var PromiseConstructorWrapper = getBuiltIn('Promise');
		var CHECK_WRAPPER = IS_PURE && !FORCED_PROMISE_CONSTRUCTOR;

		// `Promise.resolve` method
		// https://tc39.es/ecma262/#sec-promise.resolve
		$({
			target: 'Promise',
			stat: true,
			forced: IS_PURE || FORCED_PROMISE_CONSTRUCTOR
		}, {
			resolve: function resolve(x) {
				return promiseResolve(CHECK_WRAPPER && this === PromiseConstructorWrapper ? NativePromiseConstructor : this, x);
			}
		});
		return es_promise_resolve;
	}
	var hasRequiredEs_promise;
	function requireEs_promise() {
		if (hasRequiredEs_promise) return es_promise;
		hasRequiredEs_promise = 1;
		// TODO: Remove this module from `core-js@4` since it's split to modules listed below
		requireEs_promise_constructor();
		requireEs_promise_all();
		requireEs_promise_catch();
		requireEs_promise_race();
		requireEs_promise_reject();
		requireEs_promise_resolve();
		return es_promise;
	}
	requireEs_promise();
	var es_string_iterator = {};
	var stringMultibyte;
	var hasRequiredStringMultibyte;
	function requireStringMultibyte() {
		if (hasRequiredStringMultibyte) return stringMultibyte;
		hasRequiredStringMultibyte = 1;
		var uncurryThis = requireFunctionUncurryThis();
		var toIntegerOrInfinity = requireToIntegerOrInfinity();
		var toString = requireToString();
		var requireObjectCoercible = requireRequireObjectCoercible();
		var charAt = uncurryThis(''.charAt);
		var charCodeAt = uncurryThis(''.charCodeAt);
		var stringSlice = uncurryThis(''.slice);
		var createMethod = function createMethod(CONVERT_TO_STRING) {
			return function ($this, pos) {
				var S = toString(requireObjectCoercible($this));
				var position = toIntegerOrInfinity(pos);
				var size = S.length;
				var first, second;
				if (position < 0 || position >= size) return CONVERT_TO_STRING ? '' : undefined;
				first = charCodeAt(S, position);
				return first < 0xD800 || first > 0xDBFF || position + 1 === size || (second = charCodeAt(S, position + 1)) < 0xDC00 || second > 0xDFFF ? CONVERT_TO_STRING ? charAt(S, position) : first : CONVERT_TO_STRING ? stringSlice(S, position, position + 2) : (first - 0xD800 << 10) + (second - 0xDC00) + 0x10000;
			};
		};
		stringMultibyte = {
			// `String.prototype.codePointAt` method
			// https://tc39.es/ecma262/#sec-string.prototype.codepointat
			codeAt: createMethod(false),
			// `String.prototype.at` method
			// https://github.com/mathiasbynens/String.prototype.at
			charAt: createMethod(true)
		};
		return stringMultibyte;
	}
	var hasRequiredEs_string_iterator;
	function requireEs_string_iterator() {
		if (hasRequiredEs_string_iterator) return es_string_iterator;
		hasRequiredEs_string_iterator = 1;
		var charAt = requireStringMultibyte().charAt;
		var toString = requireToString();
		var InternalStateModule = requireInternalState();
		var defineIterator = requireIteratorDefine();
		var createIterResultObject = requireCreateIterResultObject();
		var STRING_ITERATOR = 'String Iterator';
		var setInternalState = InternalStateModule.set;
		var getInternalState = InternalStateModule.getterFor(STRING_ITERATOR);

		// `String.prototype[@@iterator]` method
		// https://tc39.es/ecma262/#sec-string.prototype-@@iterator
		defineIterator(String, 'String', function (iterated) {
			setInternalState(this, {
				type: STRING_ITERATOR,
				string: toString(iterated),
				index: 0
			});
			// `%StringIteratorPrototype%.next` method
			// https://tc39.es/ecma262/#sec-%stringiteratorprototype%.next
		}, function next() {
			var state = getInternalState(this);
			var string = state.string;
			var index = state.index;
			var point;
			if (index >= string.length) return createIterResultObject(undefined, true);
			point = charAt(string, index);
			state.index += point.length;
			return createIterResultObject(point, false);
		});
		return es_string_iterator;
	}
	requireEs_string_iterator();
	var es_string_repeat = {};
	var stringRepeat;
	var hasRequiredStringRepeat;
	function requireStringRepeat() {
		if (hasRequiredStringRepeat) return stringRepeat;
		hasRequiredStringRepeat = 1;
		var toIntegerOrInfinity = requireToIntegerOrInfinity();
		var toString = requireToString();
		var requireObjectCoercible = requireRequireObjectCoercible();
		var $RangeError = RangeError;
		var floor = Math.floor;

		// `String.prototype.repeat` method implementation
		// https://tc39.es/ecma262/#sec-string.prototype.repeat
		stringRepeat = function repeat(count) {
			var str = toString(requireObjectCoercible(this));
			var result = '';
			var n = toIntegerOrInfinity(count);
			if (n < 0 || n === Infinity) throw new $RangeError('Wrong number of repetitions');
			for (; n > 0; (n = floor(n / 2)) && (str += str)) if (n % 2) result += str;
			return result;
		};
		return stringRepeat;
	}
	var hasRequiredEs_string_repeat;
	function requireEs_string_repeat() {
		if (hasRequiredEs_string_repeat) return es_string_repeat;
		hasRequiredEs_string_repeat = 1;
		var $ = require_export();
		var repeat = requireStringRepeat();

		// `String.prototype.repeat` method
		// https://tc39.es/ecma262/#sec-string.prototype.repeat
		$({
			target: 'String',
			proto: true
		}, {
			repeat: repeat
		});
		return es_string_repeat;
	}
	requireEs_string_repeat();
	var es_object_assign = {};
	var objectAssign;
	var hasRequiredObjectAssign;
	function requireObjectAssign() {
		if (hasRequiredObjectAssign) return objectAssign;
		hasRequiredObjectAssign = 1;
		var DESCRIPTORS = requireDescriptors();
		var uncurryThis = requireFunctionUncurryThis();
		var call = requireFunctionCall();
		var fails = requireFails();
		var objectKeys = requireObjectKeys();
		var getOwnPropertySymbolsModule = requireObjectGetOwnPropertySymbols();
		var propertyIsEnumerableModule = requireObjectPropertyIsEnumerable();
		var toObject = requireToObject();
		var IndexedObject = requireIndexedObject();

		// eslint-disable-next-line es/no-object-assign -- safe
		var $assign = Object.assign;
		// eslint-disable-next-line es/no-object-defineproperty -- required for testing
		var defineProperty = Object.defineProperty;
		var concat = uncurryThis([].concat);

		// `Object.assign` method
		// https://tc39.es/ecma262/#sec-object.assign
		objectAssign = !$assign || fails(function () {
			// should have correct order of operations (Edge bug)
			if (DESCRIPTORS && $assign({
				b: 1
			}, $assign(defineProperty({}, 'a', {
				enumerable: true,
				get: function get() {
					defineProperty(this, 'b', {
						value: 3,
						enumerable: false
					});
				}
			}), {
				b: 2
			})).b !== 1) return true;
			// should work with symbols and should have deterministic property order (V8 bug)
			var A = {};
			var B = {};
			// eslint-disable-next-line es/no-symbol -- safe
			var symbol = Symbol('assign detection');
			var alphabet = 'abcdefghijklmnopqrst';
			A[symbol] = 7;
			// eslint-disable-next-line es/no-array-prototype-foreach -- safe
			alphabet.split('').forEach(function (chr) {
				B[chr] = chr;
			});
			return $assign({}, A)[symbol] !== 7 || objectKeys($assign({}, B)).join('') !== alphabet;
		}) ? function assign(target, source) {
			// eslint-disable-line no-unused-vars -- required for `.length`
			var T = toObject(target);
			var argumentsLength = arguments.length;
			var index = 1;
			var getOwnPropertySymbols = getOwnPropertySymbolsModule.f;
			var propertyIsEnumerable = propertyIsEnumerableModule.f;
			while (argumentsLength > index) {
				var S = IndexedObject(arguments[index++]);
				var keys = getOwnPropertySymbols ? concat(objectKeys(S), getOwnPropertySymbols(S)) : objectKeys(S);
				var length = keys.length;
				var j = 0;
				var key;
				while (length > j) {
					key = keys[j++];
					if (!DESCRIPTORS || call(propertyIsEnumerable, S, key)) T[key] = S[key];
				}
			}
			return T;
		} : $assign;
		return objectAssign;
	}
	var hasRequiredEs_object_assign;
	function requireEs_object_assign() {
		if (hasRequiredEs_object_assign) return es_object_assign;
		hasRequiredEs_object_assign = 1;
		var $ = require_export();
		var assign = requireObjectAssign();

		// `Object.assign` method
		// https://tc39.es/ecma262/#sec-object.assign
		// eslint-disable-next-line es/no-object-assign -- required for testing
		$({
			target: 'Object',
			stat: true,
			arity: 2,
			forced: Object.assign !== assign
		}, {
			assign: assign
		});
		return es_object_assign;
	}
	requireEs_object_assign();
	var es_object_entries = {};
	var objectToArray;
	var hasRequiredObjectToArray;
	function requireObjectToArray() {
		if (hasRequiredObjectToArray) return objectToArray;
		hasRequiredObjectToArray = 1;
		var DESCRIPTORS = requireDescriptors();
		var fails = requireFails();
		var uncurryThis = requireFunctionUncurryThis();
		var objectGetPrototypeOf = requireObjectGetPrototypeOf();
		var objectKeys = requireObjectKeys();
		var toIndexedObject = requireToIndexedObject();
		var $propertyIsEnumerable = requireObjectPropertyIsEnumerable().f;
		var propertyIsEnumerable = uncurryThis($propertyIsEnumerable);
		var push = uncurryThis([].push);

		// in some IE versions, `propertyIsEnumerable` returns incorrect result on integer keys
		// of `null` prototype objects
		var IE_BUG = DESCRIPTORS && fails(function () {
			// eslint-disable-next-line es/no-object-create -- safe
			var O = Object.create(null);
			O[2] = 2;
			return !propertyIsEnumerable(O, 2);
		});

		// `Object.{ entries, values }` methods implementation
		var createMethod = function createMethod(TO_ENTRIES) {
			return function (it) {
				var O = toIndexedObject(it);
				var keys = objectKeys(O);
				var IE_WORKAROUND = IE_BUG && objectGetPrototypeOf(O) === null;
				var length = keys.length;
				var i = 0;
				var result = [];
				var key;
				while (length > i) {
					key = keys[i++];
					if (!DESCRIPTORS || (IE_WORKAROUND ? key in O : propertyIsEnumerable(O, key))) {
						push(result, TO_ENTRIES ? [key, O[key]] : O[key]);
					}
				}
				return result;
			};
		};
		objectToArray = {
			// `Object.entries` method
			// https://tc39.es/ecma262/#sec-object.entries
			entries: createMethod(true),
			// `Object.values` method
			// https://tc39.es/ecma262/#sec-object.values
			values: createMethod(false)
		};
		return objectToArray;
	}
	var hasRequiredEs_object_entries;
	function requireEs_object_entries() {
		if (hasRequiredEs_object_entries) return es_object_entries;
		hasRequiredEs_object_entries = 1;
		var $ = require_export();
		var $entries = requireObjectToArray().entries;

		// `Object.entries` method
		// https://tc39.es/ecma262/#sec-object.entries
		$({
			target: 'Object',
			stat: true
		}, {
			entries: function entries(O) {
				return $entries(O);
			}
		});
		return es_object_entries;
	}
	requireEs_object_entries();
	var es_math_hypot = {};
	var hasRequiredEs_math_hypot;
	function requireEs_math_hypot() {
		if (hasRequiredEs_math_hypot) return es_math_hypot;
		hasRequiredEs_math_hypot = 1;
		var $ = require_export();

		// eslint-disable-next-line es/no-math-hypot -- required for testing
		var $hypot = Math.hypot;
		var abs = Math.abs;
		var sqrt = Math.sqrt;

		// Chrome 77 bug
		// https://bugs.chromium.org/p/v8/issues/detail?id=9546
		var FORCED = !!$hypot && $hypot(Infinity, NaN) !== Infinity;

		// `Math.hypot` method
		// https://tc39.es/ecma262/#sec-math.hypot
		$({
			target: 'Math',
			stat: true,
			arity: 2,
			forced: FORCED
		}, {
			// eslint-disable-next-line no-unused-vars -- required for `.length`
			hypot: function hypot(value1, value2) {
				var sum = 0;
				var i = 0;
				var aLen = arguments.length;
				var larg = 0;
				var arg, div;
				while (i < aLen) {
					arg = abs(arguments[i++]);
					if (larg < arg) {
						div = larg / arg;
						sum = sum * div * div + 1;
						larg = arg;
					} else if (arg > 0) {
						div = arg / larg;
						sum += div * div;
					} else sum += arg;
				}
				return larg === Infinity ? Infinity : larg * sqrt(sum);
			}
		});
		return es_math_hypot;
	}
	requireEs_math_hypot();
	var es_math_sign = {};
	var mathSign;
	var hasRequiredMathSign;
	function requireMathSign() {
		if (hasRequiredMathSign) return mathSign;
		hasRequiredMathSign = 1;
		// `Math.sign` method implementation
		// https://tc39.es/ecma262/#sec-math.sign
		// eslint-disable-next-line es/no-math-sign -- safe
		mathSign = Math.sign || function sign(x) {
			var n = +x;
			// eslint-disable-next-line no-self-compare -- NaN check
			return n === 0 || n !== n ? n : n < 0 ? -1 : 1;
		};
		return mathSign;
	}
	var hasRequiredEs_math_sign;
	function requireEs_math_sign() {
		if (hasRequiredEs_math_sign) return es_math_sign;
		hasRequiredEs_math_sign = 1;
		var $ = require_export();
		var sign = requireMathSign();

		// `Math.sign` method
		// https://tc39.es/ecma262/#sec-math.sign
		$({
			target: 'Math',
			stat: true
		}, {
			sign: sign
		});
		return es_math_sign;
	}
	requireEs_math_sign();
	var es_typedArray_fill = {};
	var arrayBufferBasicDetection;
	var hasRequiredArrayBufferBasicDetection;
	function requireArrayBufferBasicDetection() {
		if (hasRequiredArrayBufferBasicDetection) return arrayBufferBasicDetection;
		hasRequiredArrayBufferBasicDetection = 1;
		// eslint-disable-next-line es/no-typed-arrays -- safe
		arrayBufferBasicDetection = typeof ArrayBuffer != 'undefined' && typeof DataView != 'undefined';
		return arrayBufferBasicDetection;
	}
	var arrayBufferViewCore;
	var hasRequiredArrayBufferViewCore;
	function requireArrayBufferViewCore() {
		if (hasRequiredArrayBufferViewCore) return arrayBufferViewCore;
		hasRequiredArrayBufferViewCore = 1;
		var NATIVE_ARRAY_BUFFER = requireArrayBufferBasicDetection();
		var DESCRIPTORS = requireDescriptors();
		var globalThis = requireGlobalThis();
		var isCallable = requireIsCallable();
		var isObject = requireIsObject();
		var hasOwn = requireHasOwnProperty();
		var classof = requireClassof();
		var tryToString = requireTryToString();
		var createNonEnumerableProperty = requireCreateNonEnumerableProperty();
		var defineBuiltIn = requireDefineBuiltIn();
		var defineBuiltInAccessor = requireDefineBuiltInAccessor();
		var isPrototypeOf = requireObjectIsPrototypeOf();
		var getPrototypeOf = requireObjectGetPrototypeOf();
		var setPrototypeOf = requireObjectSetPrototypeOf();
		var wellKnownSymbol = requireWellKnownSymbol();
		var uid = requireUid();
		var InternalStateModule = requireInternalState();
		var enforceInternalState = InternalStateModule.enforce;
		var getInternalState = InternalStateModule.get;
		var Int8Array = globalThis.Int8Array;
		var Int8ArrayPrototype = Int8Array && Int8Array.prototype;
		var Uint8ClampedArray = globalThis.Uint8ClampedArray;
		var Uint8ClampedArrayPrototype = Uint8ClampedArray && Uint8ClampedArray.prototype;
		var TypedArray = Int8Array && getPrototypeOf(Int8Array);
		var TypedArrayPrototype = Int8ArrayPrototype && getPrototypeOf(Int8ArrayPrototype);
		var ObjectPrototype = Object.prototype;
		var TypeError = globalThis.TypeError;
		var TO_STRING_TAG = wellKnownSymbol('toStringTag');
		var TYPED_ARRAY_TAG = uid('TYPED_ARRAY_TAG');
		var TYPED_ARRAY_CONSTRUCTOR = 'TypedArrayConstructor';
		// Fixing native typed arrays in Opera Presto crashes the browser, see #595
		var NATIVE_ARRAY_BUFFER_VIEWS = NATIVE_ARRAY_BUFFER && !!setPrototypeOf && classof(globalThis.opera) !== 'Opera';
		var TYPED_ARRAY_TAG_REQUIRED = false;
		var NAME, Constructor, Prototype;
		var TypedArrayConstructorsList = {
			Int8Array: 1,
			Uint8Array: 1,
			Uint8ClampedArray: 1,
			Int16Array: 2,
			Uint16Array: 2,
			Int32Array: 4,
			Uint32Array: 4,
			Float32Array: 4,
			Float64Array: 8
		};
		var BigIntArrayConstructorsList = {
			BigInt64Array: 8,
			BigUint64Array: 8
		};
		var isView = function isView(it) {
			if (!isObject(it)) return false;
			var klass = classof(it);
			return klass === 'DataView' || hasOwn(TypedArrayConstructorsList, klass) || hasOwn(BigIntArrayConstructorsList, klass);
		};
		var _getTypedArrayConstructor = function getTypedArrayConstructor(it) {
			var proto = getPrototypeOf(it);
			if (!isObject(proto)) return;
			var state = getInternalState(proto);
			return state && hasOwn(state, TYPED_ARRAY_CONSTRUCTOR) ? state[TYPED_ARRAY_CONSTRUCTOR] : _getTypedArrayConstructor(proto);
		};
		var isTypedArray = function isTypedArray(it) {
			if (!isObject(it)) return false;
			var klass = classof(it);
			return hasOwn(TypedArrayConstructorsList, klass) || hasOwn(BigIntArrayConstructorsList, klass);
		};
		var aTypedArray = function aTypedArray(it) {
			if (isTypedArray(it)) return it;
			throw new TypeError('Target is not a typed array');
		};
		var aTypedArrayConstructor = function aTypedArrayConstructor(C) {
			if (isCallable(C) && (!setPrototypeOf || isPrototypeOf(TypedArray, C))) return C;
			throw new TypeError(tryToString(C) + ' is not a typed array constructor');
		};
		var exportTypedArrayMethod = function exportTypedArrayMethod(KEY, property, forced, options) {
			if (!DESCRIPTORS) return;
			if (forced) for (var ARRAY in TypedArrayConstructorsList) {
				var TypedArrayConstructor = globalThis[ARRAY];
				if (TypedArrayConstructor && hasOwn(TypedArrayConstructor.prototype, KEY)) try {
					delete TypedArrayConstructor.prototype[KEY];
				} catch (error) {
					// old WebKit bug - some methods are non-configurable
					try {
						TypedArrayConstructor.prototype[KEY] = property;
					} catch (error2) {/* empty */}
				}
			}
			if (!TypedArrayPrototype[KEY] || forced) {
				defineBuiltIn(TypedArrayPrototype, KEY, forced ? property : NATIVE_ARRAY_BUFFER_VIEWS && Int8ArrayPrototype[KEY] || property, options);
			}
		};
		var exportTypedArrayStaticMethod = function exportTypedArrayStaticMethod(KEY, property, forced) {
			var ARRAY, TypedArrayConstructor;
			if (!DESCRIPTORS) return;
			if (setPrototypeOf) {
				if (forced) for (ARRAY in TypedArrayConstructorsList) {
					TypedArrayConstructor = globalThis[ARRAY];
					if (TypedArrayConstructor && hasOwn(TypedArrayConstructor, KEY)) try {
						delete TypedArrayConstructor[KEY];
					} catch (error) {/* empty */}
				}
				if (!TypedArray[KEY] || forced) {
					// V8 ~ Chrome 49-50 `%TypedArray%` methods are non-writable non-configurable
					try {
						return defineBuiltIn(TypedArray, KEY, forced ? property : NATIVE_ARRAY_BUFFER_VIEWS && TypedArray[KEY] || property);
					} catch (error) {/* empty */}
				} else return;
			}
			for (ARRAY in TypedArrayConstructorsList) {
				TypedArrayConstructor = globalThis[ARRAY];
				if (TypedArrayConstructor && (!TypedArrayConstructor[KEY] || forced)) {
					defineBuiltIn(TypedArrayConstructor, KEY, property);
				}
			}
		};
		for (NAME in TypedArrayConstructorsList) {
			Constructor = globalThis[NAME];
			Prototype = Constructor && Constructor.prototype;
			if (Prototype) enforceInternalState(Prototype)[TYPED_ARRAY_CONSTRUCTOR] = Constructor;else NATIVE_ARRAY_BUFFER_VIEWS = false;
		}
		for (NAME in BigIntArrayConstructorsList) {
			Constructor = globalThis[NAME];
			Prototype = Constructor && Constructor.prototype;
			if (Prototype) enforceInternalState(Prototype)[TYPED_ARRAY_CONSTRUCTOR] = Constructor;
		}

		// WebKit bug - typed arrays constructors prototype is Object.prototype
		if (!NATIVE_ARRAY_BUFFER_VIEWS || !isCallable(TypedArray) || TypedArray === Function.prototype) {
			// eslint-disable-next-line no-shadow -- safe
			TypedArray = function TypedArray() {
				throw new TypeError('Incorrect invocation');
			};
			if (NATIVE_ARRAY_BUFFER_VIEWS) for (NAME in TypedArrayConstructorsList) {
				if (globalThis[NAME]) setPrototypeOf(globalThis[NAME], TypedArray);
			}
		}
		if (!NATIVE_ARRAY_BUFFER_VIEWS || !TypedArrayPrototype || TypedArrayPrototype === ObjectPrototype) {
			TypedArrayPrototype = TypedArray.prototype;
			if (NATIVE_ARRAY_BUFFER_VIEWS) for (NAME in TypedArrayConstructorsList) {
				if (globalThis[NAME]) setPrototypeOf(globalThis[NAME].prototype, TypedArrayPrototype);
			}
		}

		// WebKit bug - one more object in Uint8ClampedArray prototype chain
		if (NATIVE_ARRAY_BUFFER_VIEWS && getPrototypeOf(Uint8ClampedArrayPrototype) !== TypedArrayPrototype) {
			setPrototypeOf(Uint8ClampedArrayPrototype, TypedArrayPrototype);
		}
		if (DESCRIPTORS && !hasOwn(TypedArrayPrototype, TO_STRING_TAG)) {
			TYPED_ARRAY_TAG_REQUIRED = true;
			defineBuiltInAccessor(TypedArrayPrototype, TO_STRING_TAG, {
				configurable: true,
				get: function get() {
					return isObject(this) ? this[TYPED_ARRAY_TAG] : undefined;
				}
			});
			for (NAME in TypedArrayConstructorsList) if (globalThis[NAME]) {
				createNonEnumerableProperty(globalThis[NAME].prototype, TYPED_ARRAY_TAG, NAME);
			}
		}
		arrayBufferViewCore = {
			NATIVE_ARRAY_BUFFER_VIEWS: NATIVE_ARRAY_BUFFER_VIEWS,
			TYPED_ARRAY_TAG: TYPED_ARRAY_TAG_REQUIRED && TYPED_ARRAY_TAG,
			aTypedArray: aTypedArray,
			aTypedArrayConstructor: aTypedArrayConstructor,
			exportTypedArrayMethod: exportTypedArrayMethod,
			exportTypedArrayStaticMethod: exportTypedArrayStaticMethod,
			getTypedArrayConstructor: _getTypedArrayConstructor,
			isView: isView,
			isTypedArray: isTypedArray,
			TypedArray: TypedArray,
			TypedArrayPrototype: TypedArrayPrototype
		};
		return arrayBufferViewCore;
	}
	var toBigInt;
	var hasRequiredToBigInt;
	function requireToBigInt() {
		if (hasRequiredToBigInt) return toBigInt;
		hasRequiredToBigInt = 1;
		var toPrimitive = requireToPrimitive();
		var $TypeError = TypeError;

		// `ToBigInt` abstract operation
		// https://tc39.es/ecma262/#sec-tobigint
		toBigInt = function toBigInt(argument) {
			var prim = toPrimitive(argument, 'number');
			if (typeof prim == 'number') throw new $TypeError("Can't convert number to bigint");
			// eslint-disable-next-line es/no-bigint -- safe
			return BigInt(prim);
		};
		return toBigInt;
	}
	var hasRequiredEs_typedArray_fill;
	function requireEs_typedArray_fill() {
		if (hasRequiredEs_typedArray_fill) return es_typedArray_fill;
		hasRequiredEs_typedArray_fill = 1;
		var ArrayBufferViewCore = requireArrayBufferViewCore();
		var $fill = requireArrayFill();
		var toBigInt = requireToBigInt();
		var classof = requireClassof();
		var call = requireFunctionCall();
		var uncurryThis = requireFunctionUncurryThis();
		var fails = requireFails();
		var aTypedArray = ArrayBufferViewCore.aTypedArray;
		var exportTypedArrayMethod = ArrayBufferViewCore.exportTypedArrayMethod;
		var slice = uncurryThis(''.slice);

		// V8 ~ Chrome < 59, Safari < 14.1, FF < 55, Edge <=18
		var CONVERSION_BUG = fails(function () {
			var count = 0;
			// eslint-disable-next-line es/no-typed-arrays -- safe
			new Int8Array(2).fill({
				valueOf: function valueOf() {
					return count++;
				}
			});
			return count !== 1;
		});

		// `%TypedArray%.prototype.fill` method
		// https://tc39.es/ecma262/#sec-%typedarray%.prototype.fill
		exportTypedArrayMethod('fill', function fill(value /* , start, end */) {
			var length = arguments.length;
			aTypedArray(this);
			var actualValue = slice(classof(this), 0, 3) === 'Big' ? toBigInt(value) : +value;
			return call($fill, this, actualValue, length > 1 ? arguments[1] : undefined, length > 2 ? arguments[2] : undefined);
		}, CONVERSION_BUG);
		return es_typedArray_fill;
	}
	requireEs_typedArray_fill();
	var es_typedArray_from = {};
	var typedArrayConstructorsRequireWrappers;
	var hasRequiredTypedArrayConstructorsRequireWrappers;
	function requireTypedArrayConstructorsRequireWrappers() {
		if (hasRequiredTypedArrayConstructorsRequireWrappers) return typedArrayConstructorsRequireWrappers;
		hasRequiredTypedArrayConstructorsRequireWrappers = 1;
		/* eslint-disable no-new, sonarjs/inconsistent-function-call -- required for testing */
		var globalThis = requireGlobalThis();
		var fails = requireFails();
		var checkCorrectnessOfIteration = requireCheckCorrectnessOfIteration();
		var NATIVE_ARRAY_BUFFER_VIEWS = requireArrayBufferViewCore().NATIVE_ARRAY_BUFFER_VIEWS;
		var ArrayBuffer = globalThis.ArrayBuffer;
		var Int8Array = globalThis.Int8Array;
		typedArrayConstructorsRequireWrappers = !NATIVE_ARRAY_BUFFER_VIEWS || !fails(function () {
			Int8Array(1);
		}) || !fails(function () {
			new Int8Array(-1);
		}) || !checkCorrectnessOfIteration(function (iterable) {
			new Int8Array();
			new Int8Array(null);
			new Int8Array(1.5);
			new Int8Array(iterable);
		}, true) || fails(function () {
			// Safari (11+) bug - a reason why even Safari 13 should load a typed array polyfill
			return new Int8Array(new ArrayBuffer(2), 1, undefined).length !== 1;
		});
		return typedArrayConstructorsRequireWrappers;
	}
	var isBigIntArray;
	var hasRequiredIsBigIntArray;
	function requireIsBigIntArray() {
		if (hasRequiredIsBigIntArray) return isBigIntArray;
		hasRequiredIsBigIntArray = 1;
		var classof = requireClassof();
		isBigIntArray = function isBigIntArray(it) {
			var klass = classof(it);
			return klass === 'BigInt64Array' || klass === 'BigUint64Array';
		};
		return isBigIntArray;
	}
	var typedArrayFrom;
	var hasRequiredTypedArrayFrom;
	function requireTypedArrayFrom() {
		if (hasRequiredTypedArrayFrom) return typedArrayFrom;
		hasRequiredTypedArrayFrom = 1;
		var bind = requireFunctionBindContext();
		var call = requireFunctionCall();
		var aCallable = requireACallable();
		var aConstructor = requireAConstructor();
		var toObject = requireToObject();
		var lengthOfArrayLike = requireLengthOfArrayLike();
		var getIterator = requireGetIteratorInternal();
		var getIteratorMethod = requireGetIteratorMethodInternal();
		var isArrayIteratorMethod = requireIsArrayIteratorMethod();
		var isBigIntArray = requireIsBigIntArray();
		var aTypedArrayConstructor = requireArrayBufferViewCore().aTypedArrayConstructor;
		var toBigInt = requireToBigInt();
		typedArrayFrom = function from(source /* , mapfn, thisArg */) {
			var C = aConstructor(this);
			var argumentsLength = arguments.length;
			var mapfn = argumentsLength > 1 ? arguments[1] : undefined;
			var mapping = mapfn !== undefined;
			if (mapping) aCallable(mapfn);
			var O = toObject(source);
			var iteratorMethod = getIteratorMethod(O);
			var i, length, result, thisIsBigIntArray, value, step, iterator, next;
			if (iteratorMethod && !isArrayIteratorMethod(iteratorMethod)) {
				iterator = getIterator(O, iteratorMethod);
				next = iterator.next;
				O = [];
				while (!(step = call(next, iterator)).done) {
					O.push(step.value);
				}
			}
			if (mapping && argumentsLength > 2) {
				mapfn = bind(mapfn, arguments[2]);
			}
			length = lengthOfArrayLike(O);
			result = new (aTypedArrayConstructor(C))(length);
			thisIsBigIntArray = isBigIntArray(result);
			for (i = 0; length > i; i++) {
				value = mapping ? mapfn(O[i], i) : O[i];
				// FF30- typed arrays doesn't properly convert objects to typed array values
				result[i] = thisIsBigIntArray ? toBigInt(value) : +value;
			}
			return result;
		};
		return typedArrayFrom;
	}
	var hasRequiredEs_typedArray_from;
	function requireEs_typedArray_from() {
		if (hasRequiredEs_typedArray_from) return es_typedArray_from;
		hasRequiredEs_typedArray_from = 1;
		var TYPED_ARRAYS_CONSTRUCTORS_REQUIRES_WRAPPERS = requireTypedArrayConstructorsRequireWrappers();
		var exportTypedArrayStaticMethod = requireArrayBufferViewCore().exportTypedArrayStaticMethod;
		var typedArrayFrom = requireTypedArrayFrom();

		// `%TypedArray%.from` method
		// https://tc39.es/ecma262/#sec-%typedarray%.from
		exportTypedArrayStaticMethod('from', typedArrayFrom, TYPED_ARRAYS_CONSTRUCTORS_REQUIRES_WRAPPERS);
		return es_typedArray_from;
	}
	requireEs_typedArray_from();
	var es_typedArray_map = {};
	var arrayFromConstructorAndList;
	var hasRequiredArrayFromConstructorAndList;
	function requireArrayFromConstructorAndList() {
		if (hasRequiredArrayFromConstructorAndList) return arrayFromConstructorAndList;
		hasRequiredArrayFromConstructorAndList = 1;
		var lengthOfArrayLike = requireLengthOfArrayLike();
		arrayFromConstructorAndList = function arrayFromConstructorAndList(Constructor, list, $length) {
			var index = 0;
			var length = arguments.length > 2 ? $length : lengthOfArrayLike(list);
			var result = new Constructor(length);
			while (length > index) result[index] = list[index++];
			return result;
		};
		return arrayFromConstructorAndList;
	}
	var typedArrayFromSameTypeAndList;
	var hasRequiredTypedArrayFromSameTypeAndList;
	function requireTypedArrayFromSameTypeAndList() {
		if (hasRequiredTypedArrayFromSameTypeAndList) return typedArrayFromSameTypeAndList;
		hasRequiredTypedArrayFromSameTypeAndList = 1;
		var arrayFromConstructorAndList = requireArrayFromConstructorAndList();
		var getTypedArrayConstructor = requireArrayBufferViewCore().getTypedArrayConstructor;
		typedArrayFromSameTypeAndList = function typedArrayFromSameTypeAndList(instance, list) {
			return arrayFromConstructorAndList(getTypedArrayConstructor(instance), list);
		};
		return typedArrayFromSameTypeAndList;
	}
	var hasRequiredEs_typedArray_map;
	function requireEs_typedArray_map() {
		if (hasRequiredEs_typedArray_map) return es_typedArray_map;
		hasRequiredEs_typedArray_map = 1;
		var ArrayBufferViewCore = requireArrayBufferViewCore();
		var $map = requireArrayIteration().map;
		var fromSameTypeAndList = requireTypedArrayFromSameTypeAndList();
		var aTypedArray = ArrayBufferViewCore.aTypedArray;
		var exportTypedArrayMethod = ArrayBufferViewCore.exportTypedArrayMethod;

		// `%TypedArray%.prototype.map` method
		// https://tc39.es/ecma262/#sec-%typedarray%.prototype.map
		exportTypedArrayMethod('map', function map(mapfn /* , thisArg */) {
			var list = $map(aTypedArray(this), mapfn, arguments.length > 1 ? arguments[1] : undefined);
			return fromSameTypeAndList(this, list);
		});
		return es_typedArray_map;
	}
	requireEs_typedArray_map();
	var es_typedArray_slice = {};
	var hasRequiredEs_typedArray_slice;
	function requireEs_typedArray_slice() {
		if (hasRequiredEs_typedArray_slice) return es_typedArray_slice;
		hasRequiredEs_typedArray_slice = 1;
		var ArrayBufferViewCore = requireArrayBufferViewCore();
		var fails = requireFails();
		var arraySlice = requireArraySlice();
		var aTypedArray = ArrayBufferViewCore.aTypedArray;
		var getTypedArrayConstructor = ArrayBufferViewCore.getTypedArrayConstructor;
		var exportTypedArrayMethod = ArrayBufferViewCore.exportTypedArrayMethod;
		var FORCED = fails(function () {
			// eslint-disable-next-line es/no-typed-arrays -- required for testing
			new Int8Array(1).slice();
		});

		// `%TypedArray%.prototype.slice` method
		// https://tc39.es/ecma262/#sec-%typedarray%.prototype.slice
		exportTypedArrayMethod('slice', function slice(start, end) {
			var list = arraySlice(aTypedArray(this), start, end);
			var C = getTypedArrayConstructor(this);
			var index = 0;
			var length = list.length;
			var result = new C(length);
			while (length > index) result[index] = list[index++];
			return result;
		}, FORCED);
		return es_typedArray_slice;
	}
	requireEs_typedArray_slice();
	var es_typedArray_iterator = {};
	var hasRequiredEs_typedArray_iterator;
	function requireEs_typedArray_iterator() {
		if (hasRequiredEs_typedArray_iterator) return es_typedArray_iterator;
		hasRequiredEs_typedArray_iterator = 1;
		var globalThis = requireGlobalThis();
		var fails = requireFails();
		var uncurryThis = requireFunctionUncurryThis();
		var ArrayBufferViewCore = requireArrayBufferViewCore();
		var ArrayIterators = requireEs_array_iterator();
		var wellKnownSymbol = requireWellKnownSymbol();
		var ITERATOR = wellKnownSymbol('iterator');
		var Uint8Array = globalThis.Uint8Array;
		var arrayValues = uncurryThis(ArrayIterators.values);
		var arrayKeys = uncurryThis(ArrayIterators.keys);
		var arrayEntries = uncurryThis(ArrayIterators.entries);
		var aTypedArray = ArrayBufferViewCore.aTypedArray;
		var exportTypedArrayMethod = ArrayBufferViewCore.exportTypedArrayMethod;
		var TypedArrayPrototype = Uint8Array && Uint8Array.prototype;
		var GENERIC = !fails(function () {
			TypedArrayPrototype[ITERATOR].call([1]);
		});
		var ITERATOR_IS_VALUES = !!TypedArrayPrototype && TypedArrayPrototype.values && TypedArrayPrototype[ITERATOR] === TypedArrayPrototype.values && TypedArrayPrototype.values.name === 'values';
		var typedArrayValues = function values() {
			return arrayValues(aTypedArray(this));
		};

		// `%TypedArray%.prototype.entries` method
		// https://tc39.es/ecma262/#sec-%typedarray%.prototype.entries
		exportTypedArrayMethod('entries', function entries() {
			return arrayEntries(aTypedArray(this));
		}, GENERIC);
		// `%TypedArray%.prototype.keys` method
		// https://tc39.es/ecma262/#sec-%typedarray%.prototype.keys
		exportTypedArrayMethod('keys', function keys() {
			return arrayKeys(aTypedArray(this));
		}, GENERIC);
		// `%TypedArray%.prototype.values` method
		// https://tc39.es/ecma262/#sec-%typedarray%.prototype.values
		exportTypedArrayMethod('values', typedArrayValues, GENERIC || !ITERATOR_IS_VALUES, {
			name: 'values'
		});
		// `%TypedArray%.prototype[@@iterator]` method
		// https://tc39.es/ecma262/#sec-%typedarray%.prototype-@@iterator
		exportTypedArrayMethod(ITERATOR, typedArrayValues, GENERIC || !ITERATOR_IS_VALUES, {
			name: 'values'
		});
		return es_typedArray_iterator;
	}
	requireEs_typedArray_iterator();

	/* 공용 수학 도구와 1차원 분할 */
	var clamp = function clamp(v, a, b) {
		return v < a ? a : v > b ? b : v;
	};

	/* ───────── 1. 1차원 분할 (동적계획법) ─────────
		 pos: 정렬된 줄(행 또는 열) 위치, K: 셀당 칸 수(열 2, 행 3/4), d: 칸 간격, P: 셀 간격, S: 빈칸 폭 */
	function segment(pos, wt, K, d, P, S, o) {
		// off[r]: 칸 r 의 위치. o.shift 이면 '오른쪽 점만 있는 글자가 왼쪽으로 밀려 그려지는' 글꼴(SimBraille)용 칸을 하나 더 둔다
		var n = pos.length,
			tol = o.tol * d,
			back = o.back || 6,
			M = o.max || 5,
			R = o.shift ? K + 1 : K;
		var off = Array.from({
				length: R
			}, function (_, r) {
				return r < K ? r * d : (K - 1.22) * d;
			}),
			slot = function slot(r) {
				return Math.min(r, K - 1);
			};
		var C = new Float64Array(n * R).fill(1e9),
			F = new Int32Array(n * R).fill(-1);
		var drop = new Float64Array(n + 1);
		for (var i = 0; i < n; i++) drop[i + 1] = drop[i] + wt[i];
		var start = function start(i, r) {
			var c = drop[i] + (o.full ? slot(r) * 1.2 : slot(r) * .12) + (r >= K ? .8 : 0);
			if (o.phase != null) {
				var q = (pos[i] - off[r] - o.phase) / P;
				q -= Math.round(q);
				c += Math.min(1, Math.abs(q) / .15) * o.phaseW;
			}
			return c;
		};
		var endMiss = function endMiss(r) {
			return o.full ? (K - 1 - slot(r)) * 1.2 : 0;
		};
		for (var _i = 0; _i < n; _i++) for (var r = 0; r < R; r++) {
			var b = start(_i, r),
				f = -1;
			for (var j = _i - 1; j >= 0 && _i - j <= back; j--) {
				var gap = drop[_i] - drop[j + 1],
					D = pos[_i] - pos[j];
				for (var q = 0; q < R; q++) {
					var base = C[j * R + q] + gap + (r >= K ? .6 : 0);
					if (base >= b) continue;
					if (q < r && r < K) {
						var _e = (D - off[r] + off[q]) / tol;
						if (_e * _e < M) {
							var _c = base + _e * _e * .5 + (o.full ? (r - q - 1) * 1.2 : 0);
							if (_c < b) {
								b = _c;
								f = j * R + q;
							}
						}
					}
					var O = D - off[r] + off[q],
						miss = o.full ? (slot(r) + K - 1 - slot(q)) * 1.2 : 0;
					if (O < P - Math.max(tol * 1.5, P * .06, d * .26)) continue;
					var c = o.free;
					var k = Math.max(0, Math.round((O - P) / S)),
						e = (O - P - k * S) / (tol * (1 + .15 * Math.min(k, 6)));
					if (e * e < M) c = Math.min(c, e * e * .5 + (k ? .12 + .02 * Math.min(k, 8) : 0));
					c += base + miss;
					if (c < b) {
						b = c;
						f = j * R + q;
					}
				}
			}
			C[_i * R + r] = b;
			F[_i * R + r] = f;
		}
		var best = drop[n],
			s = -1;
		for (var _i2 = 0; _i2 < n; _i2++) for (var _r = 0; _r < R; _r++) {
			var _c2 = C[_i2 * R + _r] + drop[n] - drop[_i2 + 1] + endMiss(_r);
			if (_c2 < best) {
				best = _c2;
				s = _i2 * R + _r;
			}
		}
		var G = [];
		var cur = null,
			prev = -1;
		var path = [];
		while (s >= 0) {
			path.push(s);
			s = F[s];
		}
		path.reverse();
		for (var _i3 = 0, _path = path; _i3 < _path.length; _i3++) {
			var st = _path[_i3];
			var _i4 = st / R | 0,
				_r2 = st % R,
				o2 = pos[_i4] - off[_r2];
			var same = cur && _r2 < K && _r2 > prev && Math.abs(o2 - cur.o) < tol * 2.3 + d * .1 && o2 - cur.o < P * .7;
			if (!same) {
				cur = {
					slots: Array(K).fill(-1),
					o: o2,
					n: 0,
					s: 0
				};
				G.push(cur);
			}
			cur.slots[slot(_r2)] = _i4;
			cur.s += o2;
			cur.n++;
			cur.o = cur.s / cur.n;
			prev = _r2;
		}
		return {
			cost: best,
			groups: G,
			dropped: drop[n]
		};
	}
	function peaks1d(vals, ws, sigma, sep) {
		if (!vals.length) return [];
		var lo = Infinity,
			hi = -Infinity;
		var _iterator = _createForOfIteratorHelper(vals),
			_step;
		try {
			for (_iterator.s(); !(_step = _iterator.n()).done;) {
				var v = _step.value;
				if (v < lo) lo = v;
				if (v > hi) hi = v;
			}
		} catch (err) {
			_iterator.e(err);
		} finally {
			_iterator.f();
		}
		var bin = sigma / 2.5,
			N = Math.ceil((hi - lo) / bin) + 17,
			h = new Float64Array(N);
		for (var i = 0; i < vals.length; i++) {
			var c = (vals[i] - lo) / bin + 8,
				a = Math.round(c);
			for (var k = a - 8; k <= a + 8; k++) if (k >= 0 && k < N) {
				var z = (k - c) / 2.5;
				h[k] += ws[i] * Math.exp(-z * z / 2);
			}
		}
		var cand = [];
		for (var _k = 1; _k < N - 1; _k++) if (h[_k] > 0 && h[_k] >= h[_k - 1] && h[_k] > h[_k + 1]) cand.push(_k);
		cand.sort(function (a, b) {
			return h[b] - h[a];
		});
		var keep = [],
			s = sep / bin;
		var _loop = function _loop() {
			var k = _cand[_i5];
			if (keep.every(function (q) {
				return Math.abs(q - k) >= s;
			})) keep.push(k);
		};
		for (var _i5 = 0, _cand = cand; _i5 < _cand.length; _i5++) {
			_loop();
		}
		return keep.sort(function (a, b) {
			return a - b;
		}).map(function (k) {
			return {
				p: lo + (k - 8) * bin,
				h: h[k]
			};
		});
	}
	function neighbors(P, R, cap) {
		// 격자 해시 이웃 쌍 [i,j], i<j in x or y order
		var g = new Map(),
			key = function key(a, b) {
				return a * 73856 + b;
			};
		P.forEach(function (p, i) {
			var k = key(Math.floor(p.x / R), Math.floor(p.y / R));
			(g.get(k) || g.set(k, []).get(k)).push(i);
		});
		var out = [];
		P.forEach(function (p, i) {
			var cx = Math.floor(p.x / R),
				cy = Math.floor(p.y / R);
			var c = [];
			for (var a = -1; a <= 1; a++) for (var b = -1; b <= 1; b++) {
				var _iterator2 = _createForOfIteratorHelper(g.get(key(cx + a, cy + b)) || []),
					_step2;
				try {
					for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
						var j = _step2.value;
						if (j !== i) {
							var q = P[j],
								D = Math.pow(q.x - p.x, 2) + Math.pow(q.y - p.y, 2);
							if (D < R * R) c.push([D, j]);
						}
					}
				} catch (err) {
					_iterator2.e(err);
				} finally {
					_iterator2.f();
				}
			}
			c.sort(function (a, b) {
				return a[0] - b[0];
			});
			if (c.length > cap) c.length = cap;
			out.push(c);
		});
		return out;
	}
	function mode(vals, bin, lowFirst) {
		if (!vals.length) return null;
		var pk = peaks1d(vals, vals.map(function () {
			return 1;
		}), bin, bin * 2.5);
		if (!pk.length) return null;
		var mx = _callSpread(Math.max, Math, _toConsumableArray(pk.map(function (p) {
			return p.h;
		})));
		var p = lowFirst ? pk.find(function (p) {
			return p.h >= mx * lowFirst;
		}) : pk.find(function (p) {
			return p.h === mx;
		});
		var s = 0,
			n = 0;
		var _iterator3 = _createForOfIteratorHelper(vals),
			_step3;
		try {
			for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
				var v = _step3.value;
				if (Math.abs(v - p.p) < bin * 2) {
					s += v;
					n++;
				}
			}
		} catch (err) {
			_iterator3.e(err);
		} finally {
			_iterator3.f();
		}
		return n ? {
			v: s / n,
			n: n,
			total: vals.length
		} : null;
	}
	function solve(A, b) {
		var n = b.length;
		for (var i = 0; i < n; i++) {
			var m = i;
			for (var j = i + 1; j < n; j++) if (Math.abs(A[j][i]) > Math.abs(A[m][i])) m = j;
			var _ref = [A[m], A[i]];
			A[i] = _ref[0];
			A[m] = _ref[1];
			var _ref2 = [b[m], b[i]];
			b[i] = _ref2[0];
			b[m] = _ref2[1];
			for (var _j = i + 1; _j < n; _j++) {
				var f = A[_j][i] / A[i][i];
				if (f) {
					for (var k = i; k < n; k++) A[_j][k] -= f * A[i][k];
					b[_j] -= f * b[i];
				}
			}
		}
		for (var _i6 = n - 1; _i6 >= 0; _i6--) {
			for (var _k2 = _i6 + 1; _k2 < n; _k2++) b[_i6] -= A[_i6][_k2] * b[_k2];
			b[_i6] /= A[_i6][_i6];
		}
		return b;
	}

	/* ───────── 2. 휘어진 종이 펴기: 같은 행/열에 있는 점들이 나란해지는 다항식 왜곡장 ───────── */
	function straighten(P, u, axis) {
		// axis 'y': 행을 수평으로 (y 보정), 'x': 열을 수직으로
		var A = axis === 'y' ? function (p) {
				return p.x;
			} : function (p) {
				return p.y;
			},
			B = axis === 'y' ? function (p) {
				return p.y;
			} : function (p) {
				return p.x;
			};
		var ca = 0,
			cb = 0;
		var _iterator4 = _createForOfIteratorHelper(P),
			_step4;
		try {
			for (_iterator4.s(); !(_step4 = _iterator4.n()).done;) {
				var _p = _step4.value;
				ca += A(_p);
				cb += B(_p);
			}
		} catch (err) {
			_iterator4.e(err);
		} finally {
			_iterator4.f();
		}
		ca /= P.length;
		cb /= P.length;
		var R = 1;
		var _iterator5 = _createForOfIteratorHelper(P),
			_step5;
		try {
			for (_iterator5.s(); !(_step5 = _iterator5.n()).done;) {
				var _p2 = _step5.value;
				R = Math.max(R, Math.abs(A(_p2) - ca), Math.abs(B(_p2) - cb));
			}
		} catch (err) {
			_iterator5.e(err);
		} finally {
			_iterator5.f();
		}
		var nb = neighbors(P, 6.5 * u, 40),
			pr = [];
		P.forEach(function (p, i) {
			return nb[i].forEach(function (_ref3) {
				var _ref4 = _slicedToArray(_ref3, 2),
					j = _ref4[1];
				var da = A(P[j]) - A(p),
					db = B(P[j]) - B(p);
				if (da > .6 * u && Math.abs(db) < .62 * da + .3 * u) pr.push([da, db, ((A(p) + A(P[j])) / 2 - ca) / R, ((B(p) + B(P[j])) / 2 - cb) / R]);
			});
		});
		if (pr.length < 6) return function () {
			return 0;
		};
		var step = Math.max(1, Math.floor(pr.length / 9000)),
			Q = pr.filter(function (_, i) {
				return i % step === 0;
			});
		var score = function score(a, p, q, s) {
			var t = 0;
			var k = 1 / (2 * s * s);
			var _iterator6 = _createForOfIteratorHelper(Q),
				_step6;
			try {
				for (_iterator6.s(); !(_step6 = _iterator6.n()).done;) {
					var e = _step6.value;
					var r = e[1] - (a + p * e[3] + q * e[2]) * e[0],
						z = r * r * k;
					if (z < 6) t += Math.exp(-z);
				}
			} catch (err) {
				_iterator6.e(err);
			} finally {
				_iterator6.f();
			}
			return t;
		};
		var best = [0, 0, 0],
			bs = -1;
		var s0 = .17 * u,
			lim = .36;
		for (var a = -lim; a <= lim + 1e-9; a += .012) {
			var t = score(a, 0, 0, s0) * (1 - .25 * Math.abs(a) / lim);
			if (t > bs) {
				bs = t;
				best = [a, 0, 0];
			}
		}
		var a0 = best[0];
		bs = score(a0, 0, 0, s0);
		for (var _a = a0 - .06; _a <= a0 + .061; _a += .02) for (var p = -0.18; p <= .181; p += .03) for (var q = -0.18; q <= .181; q += .03) {
			var _t = score(_a, p, q, s0) * (1 - .3 * (Math.abs(p) + Math.abs(q)));
			if (_t > bs) {
				bs = _t;
				best = [_a, p, q];
			}
		}
		var st = [.01, .015, .015];
		bs = score.apply(void 0, _toConsumableArray(best).concat([s0 * .8]));
		for (var it = 0; it < 24; it++) {
			var im = false;
			for (var k = 0; k < 3; k++) for (var _i7 = 0, _arr = [-1, 1]; _i7 < _arr.length; _i7++) {
				var sg = _arr[_i7];
				var _c3 = best.slice();
				_c3[k] += sg * st[k];
				var _t2 = score.apply(void 0, _toConsumableArray(_c3).concat([s0 * .8]));
				if (_t2 > bs) {
					bs = _t2;
					best = _c3;
					im = true;
				}
			}
			if (!im) {
				st = st.map(function (v) {
					return v / 2;
				});
				if (st[0] < .0008) break;
			}
		}
		// f(a,b): 항 a, a², ab, a³, a²b, ab², a⁴, a³b
		var T = function T(a, b) {
			return [a, a * a, a * b, a * a * a, a * a * b, a * b * b, a * a * a * a, a * a * a * b];
		};
		var nT = 8;
		var c = [best[0] * R, best[2] * R / 2, best[1] * R, 0, 0, 0, 0, 0];
		var X = P.map(function (p) {
				return T((A(p) - ca) / R, (B(p) - cb) / R);
			}),
			ord = P.map(function (_, i) {
				return i;
			}).sort(function (i, j) {
				return A(P[i]) - A(P[j]);
			});
		var f = function f(t) {
			var s = 0;
			for (var _k3 = 0; _k3 < nT; _k3++) s += c[_k3] * t[_k3];
			return s;
		};
		var _loop2 = function _loop2() {
				var _arr2$_i = _slicedToArray(_arr2[_i8], 3),
					rng = _arr2$_i[0],
					gate = _arr2$_i[1],
					reg = _arr2$_i[2];
				var fv = X.map(f),
					M = Array.from({
						length: nT
					}, function () {
						return new Float64Array(nT);
					}),
					v = new Float64Array(nT);
				var yy = P.map(function (p, i) {
					return B(p) - fv[i];
				});
				var W = 0;
				var byRow = ord.slice().sort(function (i, j) {
					return yy[i] - yy[j];
				});
				var pos = new Int32Array(P.length);
				byRow.forEach(function (i, k) {
					return pos[i] = k;
				});
				var _iterator7 = _createForOfIteratorHelper(ord),
					_step7;
				try {
					for (_iterator7.s(); !(_step7 = _iterator7.n()).done;) {
						var i = _step7.value;
						var cnt = 0;
						for (var _i9 = 0, _arr3 = [-1, 1]; _i9 < _arr3.length; _i9++) {
							var dir = _arr3[_i9];
							for (var _k4 = pos[i] + dir, z = 0; _k4 >= 0 && _k4 < P.length && z < 260; _k4 += dir, z++) {
								var j = byRow[_k4];
								if (Math.abs(yy[j] - yy[i]) > gate * u) break;
								var da = A(P[j]) - A(P[i]);
								if (da <= .5 * u || da > rng * u) continue;
								var r = yy[j] - yy[i],
									w = Math.exp(-r * r / (2 * Math.pow(gate * u * .5, 2)));
								W += w;
								if (++cnt > 24) break;
								var e = B(P[j]) - B(P[i]);
								for (var _a3 = 0; _a3 < nT; _a3++) {
									var ta = X[j][_a3] - X[i][_a3];
									v[_a3] += w * ta * e;
									for (var _b = 0; _b <= _a3; _b++) M[_a3][_b] += w * ta * (X[j][_b] - X[i][_b]);
								}
							}
						}
					}
				} catch (err) {
					_iterator7.e(err);
				} finally {
					_iterator7.f();
				}
				if (W < 4) return 0; // break
				var rg = [1e-6, .0004, .0002, .002, .002, .002, .006, .006];
				for (var _a2 = 0; _a2 < nT; _a2++) {
					for (var b = 0; b < _a2; b++) M[b][_a2] = M[_a2][b];
					M[_a2][_a2] += rg[_a2] * reg * W * Math.pow(rng * u / R, 2) * 10 + 1e-9;
				}
				var s = solve(M.map(function (r) {
					return Array.from(r);
				}), Array.from(v));
				if (s.some(function (v) {
					return !isFinite(v);
				})) return 0; // break
				c = s;
			},
			_ret;
		for (var _i8 = 0, _arr2 = [[5, .34, 3], [8, .3, 1], [14, .28, .5], [26, .26, .3], [26, .22, .2]]; _i8 < _arr2.length; _i8++) {
			_ret = _loop2();
			if (_ret === 0) break;
		}
		return function (x, y) {
			var a = axis === 'y' ? x : y,
				b = axis === 'y' ? y : x;
			return f(T((a - ca) / R, (b - cb) / R));
		};
	}

	/* 위치에 따라 달라지는 간격(원근)을 일정하게 */
	function evenScale(P, u, key, oth) {
		var nb = neighbors(P, 1.9 * u, 12),
			S = [];
		P.forEach(function (p, i) {
			return nb[i].forEach(function (_ref5) {
				var _ref6 = _slicedToArray(_ref5, 2),
					j = _ref6[1];
				var d = P[j][key] - p[key];
				if (d > .65 * u && d < 1.32 * u && Math.abs(P[j][oth] - p[oth]) < .22 * u) S.push([(p[key] + P[j][key]) / 2, d]);
			});
		});
		if (S.length < 40) return function (v) {
			return v;
		};
		var xs = S.map(function (s) {
				return s[0];
			}),
			lo = Math.min.apply(Math, _toConsumableArray(xs)),
			hi = Math.max.apply(Math, _toConsumableArray(xs)),
			c = (lo + hi) / 2,
			R = Math.max(1, (hi - lo) / 2);
		var m = mode(S.map(function (s) {
				return s[1];
			}), .06 * u).v,
			k = 0;
		for (var it = 0; it < 8; it++) {
			var a = 0,
				b = 0,
				d = 0,
				e = 0,
				f = 0;
			var _iterator8 = _createForOfIteratorHelper(S),
				_step8;
			try {
				for (_iterator8.s(); !(_step8 = _iterator8.n()).done;) {
					var _step8$value = _slicedToArray(_step8.value, 2),
						x = _step8$value[0],
						v = _step8$value[1];
					var t = (x - c) / R,
						_r3 = v - (m + k * t);
					if (Math.abs(_r3) > (it < 3 ? .2 : .13) * u) continue;
					a++;
					b += t;
					d += t * t;
					e += v;
					f += v * t;
				}
			} catch (err) {
				_iterator8.e(err);
			} finally {
				_iterator8.f();
			}
			d += a * .02;
			var D = a * d - b * b;
			if (a < 20 || D <= 0) return function (v) {
				return v;
			};
			m = (e * d - f * b) / D;
			k = (a * f - b * e) / D;
		}
		var r = clamp(k / m, -0.35, .35);
		if (Math.abs(r) < .004) return function (v) {
			return v;
		};
		return function (v) {
			var t = clamp((v - c) / R, -1.3, 1.3);
			return c + R * Math.log(1 + r * t) / r + (v - c - R * t);
		};
	}

	/* 말린 종이: 믿을 수 있는 점에서 시작해 이웃으로 번져 가며 남은 어긋남(국소 평면)을 편다 */
	function growAlign(Q, S, u, key, d) {
		var n = S.length;
		if (n < 30) return;
		var rowsOf = function rowsOf(L) {
			var pk = peaks1d(L.map(function (p) {
					return p[key];
				}), L.map(function (p) {
					return p.s;
				}), .13 * d, .6 * d),
				mx = pk.map(function (p) {
					return p.h;
				}).sort(function (a, b) {
					return b - a;
				})[Math.floor(pk.length * .25)] || 1;
			return pk.filter(function (p) {
				return p.h > mx * .12;
			}).map(function (p) {
				return p.p;
			});
		};
		var near = function near(R, v) {
			var lo = 0,
				hi = R.length - 1;
			while (lo < hi) {
				var m = lo + hi >> 1;
				if (R[m] < v) lo = m + 1;else hi = m;
			}
			return lo && Math.abs(R[lo - 1] - v) < Math.abs(R[lo] - v) ? R[lo - 1] : R[lo];
		};
		var nb = neighbors(S, 6 * u, 36);
		var R = rowsOf(S);
		if (!R.length) return;
		var r0 = S.map(function (p) {
				return p[key] - near(R, p[key]);
			}),
			rough = nb.map(function (c, i) {
				var t = Math.abs(r0[i]),
					k = 1;
				var _iterator9 = _createForOfIteratorHelper(c),
					_step9;
				try {
					for (_iterator9.s(); !(_step9 = _iterator9.n()).done;) {
						var _step9$value = _slicedToArray(_step9.value, 2),
							j = _step9$value[1];
						t += Math.abs(r0[j]);
						k++;
					}
				} catch (err) {
					_iterator9.e(err);
				} finally {
					_iterator9.f();
				}
				return t / k;
			});
		var off = new Float64Array(n).fill(NaN);
		S.forEach(function (p, i) {
			if (rough[i] < .13 * d && Math.abs(r0[i]) < .24 * d) off[i] = r0[i];
		});
		var core = S.filter(function (p, i) {
			return off[i] === off[i];
		});
		if (core.length < Math.max(12, n * .15)) return;
		R = rowsOf(core);
		if (!R.length) return;
		S.forEach(function (p, i) {
			if (off[i] === off[i]) off[i] = p[key] - near(R, p[key]);
		});
		var plane = function plane(x, y, list, at) {
			// 가중 국소 평면
			var w0 = 0,
				a = 0,
				b = 0,
				c = 0,
				aa = 0,
				ab = 0,
				bb = 0,
				ac = 0,
				bc = 0,
				k = 0;
			var _iterator0 = _createForOfIteratorHelper(list),
				_step0;
			try {
				for (_iterator0.s(); !(_step0 = _iterator0.n()).done;) {
					var j = _step0.value;
					var o = at(j);
					if (o !== o) continue;
					var dx = (S[j].x - x) / u,
						dy = (S[j].y - y) / u,
						w = Math.exp(-(dx * dx + dy * dy) / 14);
					k++;
					w0 += w;
					a += w * dx;
					b += w * dy;
					c += w * o;
					aa += w * dx * dx;
					ab += w * dx * dy;
					bb += w * dy * dy;
					ac += w * dx * o;
					bc += w * dy * o;
				}
			} catch (err) {
				_iterator0.e(err);
			} finally {
				_iterator0.f();
			}
			if (k < 3) return null;
			var m = solve([[w0 + 1e-6, a, b], [a, aa + .6 + .3 * w0, ab], [b, ab, bb + .6 + .3 * w0]], [c, ac, bc]);
			return isFinite(m[0]) ? m[0] : null;
		};
		var _loop3 = function _loop3() {
			var add = [];
			S.forEach(function (p, i) {
				if (off[i] === off[i]) return;
				var L = nb[i].filter(function (_ref7) {
					var _ref8 = _slicedToArray(_ref7, 2),
						q = _ref8[0],
						j = _ref8[1];
					return off[j] === off[j];
				}).slice(0, 14).map(function (q) {
					return q[1];
				});
				if (L.length < 3) return;
				var f = plane(p.x, p.y, L, function (j) {
					return off[j];
				});
				if (f == null) return;
				var v = p[key] - f,
					r = v - near(R, v);
				if (Math.abs(r) < .24 * d) add.push([i, f + r]);
			});
			if (!add.length) return 1; // break
			for (var _i0 = 0, _add = add; _i0 < _add.length; _i0++) {
				var _add$_i = _slicedToArray(_add[_i0], 2),
					i = _add$_i[0],
					o = _add$_i[1];
				off[i] = o;
			}
		};
		for (var it = 0; it < 60; it++) {
			if (_loop3()) break;
		}
		var mv = S.map(function (p, i) {
			var L = nb[i].map(function (q) {
				return q[1];
			});
			L.push(i);
			return plane(p.x, p.y, L, function (j) {
				return off[j];
			});
		});
		var g = new Map(S.map(function (p, i) {
			return [p, mv[i]];
		}));
		var hash = new Map(),
			k2 = function k2(a, b) {
				return a * 73856 + b;
			},
			H = 4 * u;
		S.forEach(function (p, i) {
			var k = k2(Math.floor(p.x / H), Math.floor(p.y / H));
			(hash.get(k) || hash.set(k, []).get(k)).push(i);
		});
		var upd = Q.map(function (p) {
			if (g.has(p)) return g.get(p);
			var L = [],
				cx = Math.floor(p.x / H),
				cy = Math.floor(p.y / H);
			for (var a = -1; a <= 1; a++) for (var b = -1; b <= 1; b++) _callSpread(L.push, L, _toConsumableArray(hash.get(k2(cx + a, cy + b)) || []));
			return plane(p.x, p.y, L, function (j) {
				return off[j];
			});
		});
		Q.forEach(function (p, i) {
			if (upd[i] != null) p[key] -= upd[i];
		});
	}

	/* ───────── 3. 점 집합 → 줄/셀 ─────────
		 pts: {x,y,g(가이드?),s(세기 0..1)} */
	function fitLattice(pts, o) {
		var photo = !!o.photo;
		if (pts.length < 2) return null;
		var strong = pts.filter(function (p) {
			return p.s >= (o.strong || 0);
		});
		if (strong.length < 2) return null;
		// 기본 간격
		var nn0 = neighbors(strong, o.R || 60, 1).map(function (c) {
			return c.length ? Math.sqrt(c[0][0]) : null;
		}).filter(function (v) {
			return v;
		});
		if (!nn0.length) return null;
		var med = nn0.slice().sort(function (a, b) {
			return a - b;
		})[nn0.length >> 1];
		var m0 = mode(nn0, med * .07);
		var u = m0 ? m0.v : med;
		if (m0 && m0.n < nn0.length * .2) u = med;
		var Q = pts.map(function (p) {
			return _objectSpread(_objectSpread({}, p), {}, {
				X: p.x,
				Y: p.y
			});
		});
		if (photo || o.skew) {
			var fy = straighten(strong, u, 'y'),
				fx = straighten(strong, u, 'x');
			var _iterator1 = _createForOfIteratorHelper(Q),
				_step1;
			try {
				for (_iterator1.s(); !(_step1 = _iterator1.n()).done;) {
					var p = _step1.value;
					var a = fy(p.x, p.y),
						b = fx(p.x, p.y);
					p.y -= a;
					p.x -= b;
				}
			} catch (err) {
				_iterator1.e(err);
			} finally {
				_iterator1.f();
			}
		}
		var S = Q.filter(function (p) {
			return p.s >= (o.strong || 0);
		});
		if (photo) {
			var ey = evenScale(S, u, 'y', 'x');
			var _iterator10 = _createForOfIteratorHelper(Q),
				_step10;
			try {
				for (_iterator10.s(); !(_step10 = _iterator10.n()).done;) {
					var _p3 = _step10.value;
					_p3.y = ey(_p3.y);
				}
			} catch (err) {
				_iterator10.e(err);
			} finally {
				_iterator10.f();
			}
			var ex = evenScale(S, u, 'x', 'y');
			var _iterator11 = _createForOfIteratorHelper(Q),
				_step11;
			try {
				for (_iterator11.s(); !(_step11 = _iterator11.n()).done;) {
					var _p4 = _step11.value;
					_p4.x = ex(_p4.x);
				}
			} catch (err) {
				_iterator11.e(err);
			} finally {
				_iterator11.f();
			}
			if (o.grow !== 0) {
				growAlign(Q, S, u, 'y', u);
				if (o.grow === 2) growAlign(Q, S, u, 'x', u);
				growAlign(Q, S, u, 'y', u);
			}
		}
		var nb = neighbors(S, 1.75 * u, 14),
			dv = [],
			dh = [];
		var al = photo ? .2 : .12;
		S.forEach(function (p, i) {
			return nb[i].forEach(function (_ref9) {
				var _ref0 = _slicedToArray(_ref9, 2),
					j = _ref0[1];
				var a = S[j].x - p.x,
					b = S[j].y - p.y;
				if (Math.abs(a) < al * u && b > .55 * u && b < 1.5 * u) dv.push(b);
				if (Math.abs(b) < al * u && a > .55 * u && a < 1.7 * u) dh.push(a);
			});
		});
		var sg = (photo ? .06 : .03) * u;
		var mv = mode(dv, sg, .5),
			mh = mode(dh, sg, .4);
		var dy = mv ? mv.v : null,
			dx = mh ? mh.v : null;
		if (!dy && !dx) dy = dx = u;
		if (!dy) dy = dx;
		if (!dx) dx = dy;
		if (dx > 1.38 * dy) dx = dy;
		if (dy > 1.38 * dx) dy = dx; // 한 열짜리 글자만 있을 때
		// 행
		var rs = photo ? .13 * dy : Math.max(.07 * dy, .35);
		var rows = peaks1d(S.map(function (p) {
			return p.y;
		}), S.map(function (p) {
			return 1;
		}), rs, .6 * dy);
		var assign = function assign(list, v, t) {
			var lo = 0,
				hi = list.length - 1;
			while (lo < hi) {
				var m = lo + hi >> 1;
				if (list[m].p < v) lo = m + 1;else hi = m;
			}
			var b = lo;
			if (lo > 0 && Math.abs(list[lo - 1].p - v) < Math.abs(list[lo].p - v)) b = lo - 1;
			return Math.abs(list[b].p - v) <= t ? b : -1;
		};
		rows.forEach(function (r) {
			r.s = 0;
			r.n = 0;
		});
		var _iterator12 = _createForOfIteratorHelper(S),
			_step12;
		try {
			for (_iterator12.s(); !(_step12 = _iterator12.n()).done;) {
				var _p9 = _step12.value;
				var _k5 = assign(rows, _p9.y, .34 * dy);
				if (_k5 >= 0) {
					rows[_k5].s += _p9.y;
					rows[_k5].n++;
				}
			}
		} catch (err) {
			_iterator12.e(err);
		} finally {
			_iterator12.f();
		}
		rows = rows.filter(function (r) {
			return r.n;
		});
		rows.forEach(function (r) {
			return r.p = r.s / r.n;
		});
		var big = rows.map(function (r) {
			return r.n;
		}).sort(function (a, b) {
			return b - a;
		})[Math.floor(rows.length * .3)] || 1;
		var rw = rows.map(function (r) {
				return 3.2 * Math.min(1, r.n / (big * .5)) + .15 * Math.min(3, r.n);
			}),
			rp = rows.map(function (r) {
				return r.p;
			});
		var full = !!o.guides;
		var bestV = null;
		for (var _i1 = 0, _arr4 = o.dots8 === true ? [4] : o.dots8 === false ? [3] : [3, 4]; _i1 < _arr4.length; _i1++) {
			var _K = _arr4[_i1];
			var ro = {
				tol: photo ? .2 : .12,
				free: 2.2,
				full: full,
				back: 8
			};
			for (var B = photo ? _K + .45 : _K * .965; B < _K + 5.6; B += .05) {
				var r = segment(rp, rw, _K, dy, B * dy, B * dy, ro);
				var c = r.cost + (_K === 4 ? full ? .1 : 1.2 + rows.length * .12 : 0) + .05 * Math.abs(B - _K - 1) + (B < _K + .25 && !full ? .6 : 0);
				if (_K === 4) {
					// 8점은 네 행이 실제로 고르게 차 있을 때만
					var f = r.groups.filter(function (g) {
						return g.slots.every(function (s) {
							return s >= 0;
						});
					}).length;
					if (f < r.groups.length * .6) c += 50;
				}
				if (!bestV || c < bestV.c) bestV = {
					c: c,
					K: _K,
					B: B * dy,
					groups: r.groups
				};
			}
		}
		var K = bestV.K,
			lines = [];
		bestV.groups.sort(function (a, b) {
			return a.o - b.o;
		});
		var slotOf = new Map();
		bestV.groups.forEach(function (g, li) {
			return g.slots.forEach(function (r, k) {
				if (r >= 0) slotOf.set(r, [li, k]);
			});
		});
		bestV.groups.forEach(function (g) {
			return lines.push({
				o: g.o,
				y: Array.from({
					length: K
				}, function (_, k) {
					return g.slots[k] >= 0 ? rp[g.slots[k]] : g.o + k * dy;
				}),
				pts: [],
				weak: []
			});
		});
		var lost = 0;
		var _iterator13 = _createForOfIteratorHelper(Q),
			_step13;
		try {
			for (_iterator13.s(); !(_step13 = _iterator13.n()).done;) {
				var _p0 = _step13.value;
				var best = null,
					bd = .36 * dy;
				for (var li = 0; li < lines.length; li++) {
					var _L4 = lines[li];
					if (_p0.y < _L4.o - dy || _p0.y > _L4.o + K * dy) continue;
					for (var _k6 = 0; _k6 < K; _k6++) {
						var d = Math.abs(_p0.y - _L4.y[_k6]);
						if (d < bd) {
							bd = d;
							best = [li, _k6];
						}
					}
				}
				if (!best) {
					if (_p0.s >= (o.strong || 0)) lost++;
					continue;
				}
				_p0.k = best[1];
				(_p0.s >= (o.strong || 0) ? lines[best[0]].pts : lines[best[0]].weak).push(_p0);
			}
			// 열
		} catch (err) {
			_iterator13.e(err);
		} finally {
			_iterator13.f();
		}
		var cs = photo ? .13 * dx : Math.max(.07 * dx, .35);
		var _loop4 = function _loop4() {
			var L = _lines[_i10];
			var c = peaks1d(L.pts.map(function (p) {
				return p.x;
			}), L.pts.map(function (p) {
				return .5 + .5 * p.s;
			}), cs, .55 * dx);
			c.forEach(function (r) {
				r.s = 0;
				r.n = 0;
				r.g = 0;
			});
			var _iterator14 = _createForOfIteratorHelper(L.pts),
				_step14;
			try {
				for (_iterator14.s(); !(_step14 = _iterator14.n()).done;) {
					var _p5 = _step14.value;
					var k = assign(c, _p5.x, .32 * dx);
					_p5.c = k;
					if (k >= 0) {
						var w = .2 + _p5.s;
						c[k].s += _p5.x * w;
						c[k].g += w;
						c[k].n++;
					}
				}
			} catch (err) {
				_iterator14.e(err);
			} finally {
				_iterator14.f();
			}
			var keep = c.map(function (r) {
				return r.n > 0;
			});
			var map = [];
			var z = 0;
			keep.forEach(function (v, i) {
				return map[i] = v ? z++ : -1;
			});
			var _iterator15 = _createForOfIteratorHelper(L.pts),
				_step15;
			try {
				for (_iterator15.s(); !(_step15 = _iterator15.n()).done;) {
					var _p6 = _step15.value;
					if (_p6.c >= 0) _p6.c = map[_p6.c];
				}
			} catch (err) {
				_iterator15.e(err);
			} finally {
				_iterator15.f();
			}
			c = c.filter(function (_, i) {
				return keep[i];
			});
			c.forEach(function (r) {
				return r.p = r.s / r.g;
			});
			L.cols = c;
			L.cp = c.map(function (r) {
				return r.p;
			});
			L.cw = c.map(function (r) {
				return photo ? .9 + .9 * r.n : 5 + 1.5 * r.n;
			});
		};
		for (var _i10 = 0, _lines = lines; _i10 < _lines.length; _i10++) {
			_loop4();
		}
		var co = {
			tol: photo ? .19 : full ? .2 : .11,
			free: photo ? 1.6 : 2.6,
			full: full,
			back: 7,
			max: photo ? 5 : 7,
			shift: !photo && !full
		};
		var dxBase = dx;
		var nCols = lines.reduce(function (s, L) {
			return s + L.cp.length;
		}, 0) || 1;
		var use = lines.filter(function (L) {
			return L.cp.length > 1;
		}).sort(function (a, b) {
			return b.cp.length - a.cp.length;
		}).slice(0, 40);
		var total = function total(A, S) {
			var c = 0;
			if (photo) co.tol = .19 * dxBase / dx;
			var _iterator16 = _createForOfIteratorHelper(use),
				_step16;
			try {
				for (_iterator16.s(); !(_step16 = _iterator16.n()).done;) {
					var L = _step16.value;
					c += segment(L.cp, L.cw, 2, dx, A, S, co).cost;
				}
			} catch (err) {
				_iterator16.e(err);
			} finally {
				_iterator16.f();
			}
			return c;
		};
		var bestH = {
			c: Infinity,
			A: 2.45 * dx
		};
		var prior = function prior(a) {
			return .35 * Math.max(0, Math.abs(a - 2.5) - .25);
		};
		var cand = [],
			dx0 = dx,
			tight = function tight(a) {
				return photo ? Math.max(0, 2.04 - a) * use.length * 4 : 0;
			};
		for (var _i11 = 0, _arr5 = photo ? [.84, .89, .94, 1, 1.06] : [1]; _i11 < _arr5.length; _i11++) {
			var z = _arr5[_i11];
			dx = dx0 * z;
			var cd = [];
			for (var _a4 = 1.94; _a4 <= 3.6; _a4 += .03) cd.push([total(_a4 * dx, _a4 * dx) + (prior(_a4) + .15 * Math.abs(z - 1) * 5) * (1 + use.length * .3) + tight(_a4), _a4]);
			cd.sort(function (a, b) {
				return a[0] - b[0];
			});
			if (!photo) cand.push.apply(cand, cd);
			var _iterator17 = _createForOfIteratorHelper(cd.slice(0, 4)),
				_step17;
			try {
				for (_iterator17.s(); !(_step17 = _iterator17.n()).done;) {
					var _step17$value = _slicedToArray(_step17.value, 2),
						a0 = _step17$value[1];
					for (var _a5 = a0 - .024; _a5 <= a0 + .025; _a5 += .008) {
						var _c4 = total(_a5 * dx, _a5 * dx) + (prior(_a5) + .15 * Math.abs(z - 1) * 5) * (1 + use.length * .3) + tight(_a5);
						if (_c4 < bestH.c) bestH = {
							c: _c4,
							A: _a5 * dx,
							S: _a5 * dx,
							a: _a5,
							dx: dx
						};
					}
				}
			} catch (err) {
				_iterator17.e(err);
			} finally {
				_iterator17.f();
			}
		}
		dx = bestH.dx || dx0;
		if (photo) co.tol = .19 * dx0 / dx;
		if (!photo) {
			// 일반 공백(0x20) 폭이 점자 폭과 다른 글꼴
			var seen = [];
			var _iterator18 = _createForOfIteratorHelper(cand),
				_step18;
			try {
				var _loop5 = function _loop5() {
					var _step18$value = _slicedToArray(_step18.value, 2),
						a = _step18$value[1];
					if (seen.every(function (s) {
						return Math.abs(s - a) > .05;
					})) seen.push(a);
					if (seen.length >= 5) return 1; // break
				};
				for (_iterator18.s(); !(_step18 = _iterator18.n()).done;) {
					if (_loop5()) break;
				}
			} catch (err) {
				_iterator18.e(err);
			} finally {
				_iterator18.f();
			}
			seen.push(bestH.a);
			for (var _i12 = 0, _seen = seen; _i12 < _seen.length; _i12++) {
				var _a6 = _seen[_i12];
				for (var s = .5; s <= 3.2; s += .05) {
					if (Math.abs(s - _a6) < .04) continue;
					var _c5 = total(_a6 * dx, s * dx) + prior(_a6) * (1 + use.length * .3) + 2.5 + .25 * use.length;
					if (_c5 < bestH.c - 1e-6) bestH = {
						c: _c5,
						A: _a6 * dx,
						S: s * dx,
						a: _a6
					};
				}
			}
		}
		if (!photo && lines.length > 1) {
			var rowsOf = function rowsOf(L) {
					return new Set(L.pts.map(function (p) {
						return p.k;
					})).size;
				},
				rich = lines.filter(function (L) {
					return rowsOf(L) > 1 && L.cp.length > 3;
				});
			var _iterator19 = _createForOfIteratorHelper(lines),
				_step19;
			try {
				var _loop6 = function _loop6() {
					var L = _step19.value;
					if (rich.length && rowsOf(L) === 1 && L.cp.length < 8) {
						var near = rich.reduce(function (a, b) {
								return b !== L && Math.abs(b.o - L.o) < Math.abs(a.o - L.o) ? b : a;
							}, rich[0]),
							q = Math.abs(near.o - L.o) / bestV.B;
						if (Math.abs(q - Math.round(q)) > .05) {
							lost += L.pts.length;
							L.pts = [];
							L.cp = [];
							L.cw = [];
							L.cols = [];
						}
					}
				};
				for (_iterator19.s(); !(_step19 = _iterator19.n()).done;) {
					_loop6();
				}
			} catch (err) {
				_iterator19.e(err);
			} finally {
				_iterator19.f();
			}
		}
		var _bestH = bestH,
			A = _bestH.A,
			Sp = _bestH.S;
		for (var _i13 = 0, _lines2 = lines; _i13 < _lines2.length; _i13++) {
			var L = _lines2[_i13];
			L.seg = segment(L.cp, L.cw, 2, dx, A, Sp, co);
		}
		// 위상(왼쪽 여백) 맞추기: 확실한 줄의 셀 위치로 애매한 줄을 교정
		var votes = [];
		for (var _i14 = 0, _lines3 = lines; _i14 < _lines3.length; _i14++) {
			var _L = _lines3[_i14];
			var _iterator20 = _createForOfIteratorHelper(_L.seg.groups),
				_step20;
			try {
				for (_iterator20.s(); !(_step20 = _iterator20.n()).done;) {
					var g = _step20.value;
					if (g.slots[0] >= 0 && g.slots[1] >= 0) votes.push([g.o, 1]);
				}
			} catch (err) {
				_iterator20.e(err);
			} finally {
				_iterator20.f();
			}
		}
		if (lines.length > 1 && votes.length >= 3) {
			var mono = Math.abs(Sp - A) < 1e-6;
			var ph = null,
				frac = 0;
			if (mono) {
				var bh = -1;
				for (var k = 0; k < 60; k++) {
					var t = k / 60 * A;
					var h = 0;
					var _iterator21 = _createForOfIteratorHelper(votes),
						_step21;
					try {
						for (_iterator21.s(); !(_step21 = _iterator21.n()).done;) {
							var _step21$value = _slicedToArray(_step21.value, 1),
								o2 = _step21$value[0];
							var q = (o2 - t) / A;
							q -= Math.round(q);
							h += Math.exp(-q * q / .005);
						}
					} catch (err) {
						_iterator21.e(err);
					} finally {
						_iterator21.f();
					}
					if (h > bh) {
						bh = h;
						ph = t;
					}
				}
				frac = bh / votes.length;
			} else {
				// 줄머리만 공통
				var st = lines.filter(function (L) {
						return L.seg.groups.length;
					}).map(function (L) {
						return L.seg.groups[0].o;
					}),
					m = mode(st, .1 * dx);
				if (m && m.n >= 2) {
					ph = m.v;
					frac = m.n / st.length;
				}
			}
			if (ph != null && frac > .45) {
				var _iterator22 = _createForOfIteratorHelper(lines),
					_step22;
				try {
					for (_iterator22.s(); !(_step22 = _iterator22.n()).done;) {
						var _L2 = _step22.value;
						_L2.seg = segment(_L2.cp, _L2.cw, 2, dx, A, Sp, _objectSpread(_objectSpread({}, co), {}, {
							phase: ph,
							phaseW: mono ? photo ? 3 * frac : 1.2 : 1
						}));
					}
				} catch (err) {
					_iterator22.e(err);
				} finally {
					_iterator22.f();
				}
			}
		}
		// 셀 만들기
		var used = 0,
			res = 0,
			nres = 0,
			filled = 0,
			nCells = 0;
		var minO = _callSpread(Math.min, Math, _toConsumableArray(lines.filter(function (L) {
			return L.seg.groups.length;
		}).map(function (L) {
			return L.seg.groups[0].o;
		})));
		var outLines = [];
		// 자간이 자유로운 글(양쪽 정렬, 일반 공백)에서는 흔한 공백 폭을 한 칸으로 본다
		var isMono = Math.abs(Sp - A) < 1e-6;
		var gapU = Sp;
		if (!photo) {
			var gs = [];
			var _iterator23 = _createForOfIteratorHelper(lines),
				_step23;
			try {
				for (_iterator23.s(); !(_step23 = _iterator23.n()).done;) {
					var _L3 = _step23.value;
					_L3.seg.groups.forEach(function (g, i, G) {
						if (i) {
							var e = g.o - G[i - 1].o - A;
							if (e > .3 * dx) gs.push(e);
						}
					});
				}
			} catch (err) {
				_iterator23.e(err);
			} finally {
				_iterator23.f();
			}
			gs.sort(function (a, b) {
				return a - b;
			});
			var off = gs.filter(function (e) {
				var q = e / Sp;
				return Math.abs(q - Math.round(q)) * Sp > .2 * dx;
			}).length;
			if (gs.length && (!isMono || off > gs.length * .3)) gapU = gs[Math.floor(gs.length * .4)];
		}
		var _loop7 = function _loop7() {
			var L = _lines4[_i15];
			var colSlot = new Map();
			L.seg.groups.forEach(function (g, gi) {
				return g.slots.forEach(function (c, r) {
					if (c >= 0) colSlot.set(c, [gi, r]);
				});
			});
			var cells = L.seg.groups.map(function (g) {
				return {
					mask: 0,
					o: g.o,
					lo: 1,
					occ: new Set(),
					g: 0,
					pts: {},
					col: 0
				};
			});
			var bitOf = function bitOf(k, r) {
				return k < 3 ? r * 3 + k : 6 + r;
			};
			var _iterator24 = _createForOfIteratorHelper(L.pts),
				_step24;
			try {
				for (_iterator24.s(); !(_step24 = _iterator24.n()).done;) {
					var _p7 = _step24.value;
					var cs2 = _p7.c >= 0 ? colSlot.get(_p7.c) : null;
					if (!cs2) {
						lost++;
						continue;
					}
					var _c6 = cells[cs2[0]],
						_b2 = bitOf(_p7.k, cs2[1]);
					used++;
					_p7.on = 1;
					_c6.occ.add(_b2);
					res += Math.abs(_p7.x - _c6.o - cs2[1] * dx) / dx;
					nres++;
					if (_p7.g) {
						_c6.g++;
					} else {
						_c6.mask |= 1 << _b2;
						_c6.pts[_b2] = _p7;
						_c6.lo = Math.min(_c6.lo, _p7.s);
					}
				}
			} catch (err) {
				_iterator24.e(err);
			} finally {
				_iterator24.f();
			}
			var _iterator25 = _createForOfIteratorHelper(L.weak),
				_step25;
			try {
				for (_iterator25.s(); !(_step25 = _iterator25.n()).done;) {
					var _p8 = _step25.value;
					// 격자 위에 놓인 약한 점 복구
					if (_p8.s < (o.weak || .2)) continue;
					var _iterator27 = _createForOfIteratorHelper(cells),
						_step27;
					try {
						for (_iterator27.s(); !(_step27 = _iterator27.n()).done;) {
							var _c7 = _step27.value;
							for (var _r4 = 0; _r4 < 2; _r4++) if (Math.abs(_p8.x - _c7.o - _r4 * dx) < .24 * dx) {
								var _b3 = bitOf(_p8.k, _r4);
								if (!(_c7.mask >> _b3 & 1)) {
									_c7.mask |= 1 << _b3;
									_c7.pts[_b3] = _p8;
									_c7.lo = Math.min(_c7.lo, _p8.s);
								}
							}
						}
					} catch (err) {
						_iterator27.e(err);
					} finally {
						_iterator27.f();
					}
				}
			} catch (err) {
				_iterator25.e(err);
			} finally {
				_iterator25.f();
			}
			var prev = null;
			var list = [];
			var _iterator26 = _createForOfIteratorHelper(cells),
				_step26;
			try {
				for (_iterator26.s(); !(_step26 = _iterator26.n()).done;) {
					var _c8 = _step26.value;
					var sp = void 0;
					if (prev === null) sp = Math.max(0, Math.round((_c8.o - minO) / (gapU === Sp && isMono ? A : Math.max(gapU, A))));else {
						var e = _c8.o - prev - A;
						sp = Math.max(0, Math.round(e / gapU));
						if (gapU !== Sp && e < 2.2 * gapU) sp = Math.min(sp, 1);
						if (sp === 0 && e > .3 * dx + .1 * A) sp = 1;
					}
					if (sp > 60) sp = 60;
					_c8.blank = sp;
					prev = _c8.o;
					nCells++;
					filled += _c8.occ.size;
					list.push(_c8);
				}
			} catch (err) {
				_iterator26.e(err);
			} finally {
				_iterator26.f();
			}
			outLines.push({
				y: L.y,
				cells: list
			});
		};
		for (var _i15 = 0, _lines4 = lines; _i15 < _lines4.length; _i15++) {
			_loop7();
		}
		var tot = S.length,
			inl = used / tot,
			avg = nres ? res / nres : 1,
			occ = nCells ? filled / (nCells * K * 2) : 0;
		return {
			lines: outLines,
			dx: dx,
			dy: dy,
			A: A,
			S: Sp,
			B: bestV.B,
			K: K,
			u: u,
			used: used,
			total: tot,
			inl: inl,
			resid: avg,
			occ: occ,
			nCells: nCells,
			Q: Q,
			costH: bestH.c / nCols,
			costV: bestV.c / Math.max(1, rows.length),
			spread: lines.length
		};
	}

	/* 펴진 좌표 → 원본 좌표 역변환: 가까운 실제 점들로 국소 아핀 추정 */
	function unwarpFn(Q) {
		var P = Q.filter(function (p) {
			return !p.off;
		});
		return function (x, y) {
			var c = [];
			var _iterator28 = _createForOfIteratorHelper(P),
				_step28;
			try {
				for (_iterator28.s(); !(_step28 = _iterator28.n()).done;) {
					var _p1 = _step28.value;
					var _d = Math.pow(_p1.x - x, 2) + Math.pow(_p1.y - y, 2);
					if (c.length < 8) {
						c.push([_d, _p1]);
						c.sort(function (a, b) {
							return a[0] - b[0];
						});
					} else if (_d < c[7][0]) {
						c[7] = [_d, _p1];
						c.sort(function (a, b) {
							return a[0] - b[0];
						});
					}
				}
			} catch (err) {
				_iterator28.e(err);
			} finally {
				_iterator28.f();
			}
			var w = 0,
				a = 0,
				b = 0;
			var h = c.length ? c[Math.min(3, c.length - 1)][0] + 1 : 1;
			for (var _i16 = 0, _c9 = c; _i16 < _c9.length; _i16++) {
				var _c9$_i = _slicedToArray(_c9[_i16], 2),
					d = _c9$_i[0],
					p = _c9$_i[1];
				var k = 1 / (d + .05 * h);
				w += k;
				a += k * (p.X - p.x);
				b += k * (p.Y - p.y);
			}
			return w ? [x + a / w, y + b / w] : [x, y];
		};
	}
	function pruneStray(fit) {
		// 종이 자국, 물건 무늬처럼 외따로 떨어진 점 하나짜리 셀은 버린다
		var bits = function bits(m) {
			var n = 0;
			while (m) {
				n += m & 1;
				m >>= 1;
			}
			return n;
		};
		if (fit.nCells < 12) return;
		var _iterator29 = _createForOfIteratorHelper(fit.lines),
			_step29;
		try {
			for (_iterator29.s(); !(_step29 = _iterator29.n()).done;) {
				var L = _step29.value;
				for (var k = 0; k < 2; k++) {
					while (L.cells.length > 1 && bits(L.cells[L.cells.length - 1].mask) <= 1 && L.cells[L.cells.length - 1].blank > 4) L.cells.pop();
					while (L.cells.length > 1 && bits(L.cells[0].mask) <= 1 && L.cells[1].blank > 4) {
						var c = L.cells.shift();
						L.cells[0].blank += c.blank + 1;
					}
				}
				if (L.cells.reduce(function (s, c) {
					return s + bits(c.mask);
				}, 0) <= 2) L.cells = [];
			}
		} catch (err) {
			_iterator29.e(err);
		} finally {
			_iterator29.f();
		}
	}
	function finish(fit, opt) {
		if (opt.photo) pruneStray(fit);
		var inv = unwarpFn(fit.Q),
			K = fit.K,
			sc = opt.scale || 1,
			ox = opt.ox || 0,
			oy = opt.oy || 0,
			lines = [];
		var _iterator30 = _createForOfIteratorHelper(fit.lines),
			_step30;
		try {
			for (_iterator30.s(); !(_step30 = _iterator30.n()).done;) {
				var L = _step30.value;
				if (!L.cells.length) continue;
				var cells = [];
				var col = 0;
				var _iterator31 = _createForOfIteratorHelper(L.cells),
					_step31;
				try {
					for (_iterator31.s(); !(_step31 = _iterator31.n()).done;) {
						var c = _step31.value;
						var pos = [];
						for (var b = 0; b < K * 2; b++) {
							var r = b < 6 ? b / 3 | 0 : b - 6,
								k = b < 6 ? b % 3 : 3,
								p = c.pts[b];
							var q = p ? [p.X, p.Y] : inv(c.o + r * fit.dx, L.y[k]);
							pos.push([q[0] * sc + ox, q[1] * sc + oy]);
						}
						var mx = Math.min((fit.A - fit.dx) / 2 * .94, .6 * fit.dy),
							y0 = L.y[0] - .55 * fit.dy,
							y1 = L.y[K - 1] + .55 * fit.dy;
						var quad = [[c.o - mx, y0], [c.o + fit.dx + mx, y0], [c.o + fit.dx + mx, y1], [c.o - mx, y1]].map(function (_ref1) {
							var _ref10 = _slicedToArray(_ref1, 2),
								x = _ref10[0],
								y = _ref10[1];
							var q = inv(x, y);
							return [q[0] * sc + ox, q[1] * sc + oy];
						});
						var conf = opt.photo ? clamp((c.lo - .2) / .5, 0, 1) : 1;
						col += c.blank;
						cells.push({
							mask: c.mask,
							blank: c.blank,
							pos: pos,
							quad: quad,
							conf: conf
						});
						col++;
					}
				} catch (err) {
					_iterator31.e(err);
				} finally {
					_iterator31.f();
				}
				lines.push({
					cells: cells
				});
			}
		} catch (err) {
			_iterator30.e(err);
		} finally {
			_iterator30.f();
		}
		return {
			lines: lines,
			dots8: K === 4,
			pitch: (fit.dx + fit.dy) / 2 * sc,
			guides: !!opt.guides
		};
	}

	/* ───────── 4. 스크린샷: 배경과의 색상 차이 ───────── */
	function bgDistance(px, w, h, local) {
		var n = w * h,
			D = new Float32Array(n),
			q = function q(i) {
				return px[i] >> 3 << 10 | px[i + 1] >> 3 << 5 | px[i + 2] >> 3;
			};
		var cnt = new Int32Array(32768),
			sr = new Float64Array(32768),
			sg = new Float64Array(32768),
			sb = new Float64Array(32768);
		var modeOf = function modeOf(x0, y0, x1, y1, st) {
			var seen = [];
			for (var y = y0; y < y1; y += st) for (var x = x0; x < x1; x += st) {
				var i = (y * w + x) * 4,
					k = q(i);
				if (!cnt[k]) seen.push(k);
				cnt[k]++;
				sr[k] += px[i];
				sg[k] += px[i + 1];
				sb[k] += px[i + 2];
			}
			var b = seen[0];
			for (var _i17 = 0, _seen2 = seen; _i17 < _seen2.length; _i17++) {
				var _k7 = _seen2[_i17];
				if (cnt[_k7] > cnt[b]) b = _k7;
			}
			var c = [sr[b] / cnt[b], sg[b] / cnt[b], sb[b] / cnt[b]];
			for (var _i18 = 0, _seen3 = seen; _i18 < _seen3.length; _i18++) {
				var _k8 = _seen3[_i18];
				cnt[_k8] = sr[_k8] = sg[_k8] = sb[_k8] = 0;
			}
			return c;
		};
		var dist = function dist(i, c) {
			var a = px[i] - c[0],
				b = px[i + 1] - c[1],
				d = px[i + 2] - c[2];
			return Math.sqrt(a * a + b * b + d * d);
		};
		if (!local) {
			var c = modeOf(0, 0, w, h, Math.max(1, Math.round(Math.sqrt(n / 250000))));
			for (var i = 0; i < n; i++) D[i] = dist(i * 4, c);
			return D;
		}
		var S = local,
			W = S * 3 >> 1,
			nx = Math.ceil(w / S),
			ny = Math.ceil(h / S);
		for (var by = 0; by < ny; by++) for (var bx = 0; bx < nx; bx++) {
			var _c0 = modeOf(Math.max(0, bx * S + S / 2 - W | 0), Math.max(0, by * S + S / 2 - W | 0), Math.min(w, bx * S + S / 2 + W | 0), Math.min(h, by * S + S / 2 + W | 0), Math.max(1, S >> 4));
			for (var y = by * S; y < Math.min(h, (by + 1) * S); y++) for (var x = bx * S; x < Math.min(w, (bx + 1) * S); x++) D[y * w + x] = dist((y * w + x) * 4, _c0);
		}
		return D;
	}
	function upscale(D, w, h, k) {
		var W = w * k,
			H = h * k,
			O = new Float32Array(W * H);
		for (var y = 0; y < H; y++) {
			var fy = clamp((y + .5) / k - .5, 0, h - 1),
				y0 = fy | 0,
				y1 = Math.min(h - 1, y0 + 1),
				ty = fy - y0;
			for (var x = 0; x < W; x++) {
				var fx = clamp((x + .5) / k - .5, 0, w - 1),
					x0 = fx | 0,
					x1 = Math.min(w - 1, x0 + 1),
					tx = fx - x0;
				var a = D[y0 * w + x0] * (1 - tx) + D[y0 * w + x1] * tx,
					b = D[y1 * w + x0] * (1 - tx) + D[y1 * w + x1] * tx;
				O[y * W + x] = a * (1 - ty) + b * ty;
			}
		}
		return O;
	}
	function roundBlobs(D, w, h) {
		// 지역 최대 대비의 절반을 문턱으로
		var S = 24,
			nx = Math.ceil(w / S),
			ny = Math.ceil(h / S),
			mx = new Float32Array(nx * ny);
		for (var y = 0; y < h; y++) {
			var b = (y / S | 0) * nx;
			for (var x = 0; x < w; x++) {
				var k = b + (x / S | 0),
					v = D[y * w + x];
				if (v > mx[k]) mx[k] = v;
			}
		}
		var ref = new Float32Array(nx * ny);
		for (var _y = 0; _y < ny; _y++) for (var _x = 0; _x < nx; _x++) {
			var m = mx[_y * nx + _x];
			for (var a = -1; a <= 1; a++) for (var _b4 = -1; _b4 <= 1; _b4++) {
				var X = _x + a,
					Y = _y + _b4;
				if (X >= 0 && Y >= 0 && X < nx && Y < ny) m = Math.max(m, mx[Y * nx + X]);
			}
			ref[_y * nx + _x] = Math.max(22, m * .42);
		}
		var L = new Int32Array(w * h),
			st = new Int32Array(w * h),
			out = [];
		var id = 0;
		var on = new Uint8Array(w * h);
		for (var _y2 = 0; _y2 < h; _y2++) {
			var _b5 = (_y2 / S | 0) * nx;
			for (var _x2 = 0; _x2 < w; _x2++) if (D[_y2 * w + _x2] >= ref[_b5 + (_x2 / S | 0)]) on[_y2 * w + _x2] = 1;
		}
		var lim = Math.min(w, h) * .5;
		for (var i0 = 0; i0 < w * h; i0++) {
			if (!on[i0] || L[i0]) continue;
			id++;
			var t = 0;
			st[t++] = i0;
			L[i0] = id;
			var x0 = w,
				x1 = 0,
				y0 = h,
				y1 = 0,
				n = 0,
				_m = 0,
				sx = 0,
				sy = 0,
				pk = 0;
			while (t) {
				var i = st[--t],
					_x3 = i % w,
					_y3 = i / w | 0,
					_v = D[i];
				n++;
				_m += _v;
				sx += _v * _x3;
				sy += _v * _y3;
				if (_v > pk) pk = _v;
				if (_x3 < x0) x0 = _x3;
				if (_x3 > x1) x1 = _x3;
				if (_y3 < y0) y0 = _y3;
				if (_y3 > y1) y1 = _y3;
				if (_x3 > 0 && on[i - 1] && !L[i - 1]) {
					L[i - 1] = id;
					st[t++] = i - 1;
				}
				if (_x3 < w - 1 && on[i + 1] && !L[i + 1]) {
					L[i + 1] = id;
					st[t++] = i + 1;
				}
				if (_y3 > 0 && on[i - w] && !L[i - w]) {
					L[i - w] = id;
					st[t++] = i - w;
				}
				if (_y3 < h - 1 && on[i + w] && !L[i + w]) {
					L[i + w] = id;
					st[t++] = i + w;
				}
			}
			var bw = x1 - x0 + 1,
				bh = y1 - y0 + 1;
			if (bw > lim || bh > lim) continue;
			var big = Math.max(bw, bh);
			if (Math.abs(bw - bh) > Math.max(1, big * .22)) continue;
			var ext = n / (bw * bh);
			var cx = sx / _m,
				cy = sy / _m;
			var ctr = D[Math.round((y0 + y1) / 2) * w + Math.round((x0 + x1) / 2)],
				hole = big >= 5 && ctr < pk * .45;
			if (big >= 5 && !hole && ext < .62) continue;
			if (hole && ext < .3) continue;
			if (hole) {
				cx = (x0 + x1) / 2;
				cy = (y0 + y1) / 2;
				if (big >= 7 && Math.abs(sx / _m - cx) + Math.abs(sy / _m - cy) > big * .12) continue;
			}
			// 질량: 안티앨리어싱 가장자리까지 포함
			var M = 0,
				gx = 0,
				gy = 0;
			for (var _y4 = Math.max(0, y0 - 1); _y4 <= Math.min(h - 1, y1 + 1); _y4++) for (var _x4 = Math.max(0, x0 - 1); _x4 <= Math.min(w - 1, x1 + 1); _x4++) {
				var _i19 = _y4 * w + _x4;
				if (L[_i19] === id || !on[_i19]) {
					var _v2 = D[_i19];
					M += _v2;
					gx += _v2 * _x4;
					gy += _v2 * _y4;
				}
			}
			if (!hole) {
				cx = gx / M;
				cy = gy / M;
			}
			out.push({
				x: cx,
				y: cy,
				m: M,
				d: Math.sqrt(M / pk),
				pk: pk,
				big: big,
				hole: hole
			});
		}
		return out;
	}
	function sizeClusters(B) {
		var C = [];
		var _loop8 = function _loop8() {
			var hole = _arr6[_i20];
			// 속 빈 점은 크기가 같아도 따로 묶는다
			var H = B.filter(function (b) {
				return b.hole === hole;
			});
			if (!H.length) return 1; // continue
			var v = H.map(function (b) {
					return Math.log(b.m);
				}),
				K = peaks1d(v, v.map(function () {
					return 1;
				}), .1, .42).map(function (p) {
					return {
						p: p.p,
						b: [],
						hole: hole
					};
				});
			var _iterator32 = _createForOfIteratorHelper(H),
				_step32;
			try {
				var _loop9 = function _loop9() {
					var b = _step32.value;
					var l = Math.log(b.m);
					var k = -1,
						d = .36;
					K.forEach(function (c, i) {
						var e = Math.abs(c.p - l);
						if (e < d) {
							d = e;
							k = i;
						}
					});
					if (k >= 0) K[k].b.push(b);
				};
				for (_iterator32.s(); !(_step32 = _iterator32.n()).done;) {
					_loop9();
				}
			} catch (err) {
				_iterator32.e(err);
			} finally {
				_iterator32.f();
			}
			C.push.apply(C, _toConsumableArray(K));
		};
		for (var _i20 = 0, _arr6 = [false, true]; _i20 < _arr6.length; _i20++) {
			if (_loop8()) continue;
		}
		return C.filter(function (c) {
			return c.b.length >= 2;
		}).sort(function (a, b) {
			return b.b.length - a.b.length;
		}).slice(0, 6);
	}
	function screenScore(f, guides) {
		if (!f || !f.nCells) return 0;
		var al = Math.max(0, 1 - f.resid / .16),
			q = Math.max(0, (f.inl - .45) / .55);
		var s = f.used * q * q * al * Math.exp(-f.costH * .55) * Math.exp(-f.costV * .12);
		if (guides) s *= Math.max(0, (f.occ - .62) / .38) * 1.15;
		return s;
	}

	/* 격자 칸마다 색 차이를 직접 재서 놓친 점과 잘못 켜진 점을 바로잡는다 */
	function refineScreen(b) {
		var f = b.f,
			D = b.D,
			W = b.W,
			H = b.H,
			R = .26 * f.dx;
		unwarpFn(f.Q.filter(function (p, i, a) {
			return a.length < 3000 || i % Math.ceil(a.length / 3000) === 0;
		}));
		var disc = function disc(x, y) {
			var s = 0,
				n = 0;
			for (var v = Math.ceil(y - R); v <= y + R; v++) for (var u = Math.ceil(x - R); u <= x + R; u++) if (u >= 0 && v >= 0 && u < W && v < H && Math.pow(u - x, 2) + Math.pow(v - y, 2) <= R * R) {
				s += D[v * W + u];
				n++;
			}
			return n ? s / n : 0;
		};
		var on = [];
		var _iterator33 = _createForOfIteratorHelper(f.lines),
			_step33;
		try {
			for (_iterator33.s(); !(_step33 = _iterator33.n()).done;) {
				var L = _step33.value;
				var _iterator35 = _createForOfIteratorHelper(L.cells),
					_step35;
				try {
					for (_iterator35.s(); !(_step35 = _iterator35.n()).done;) {
						var c = _step35.value;
						for (var k in c.pts) {
							var p = c.pts[k];
							if (!p.g) on.push(p.v = disc(p.X, p.Y));
						}
					}
				} catch (err) {
					_iterator35.e(err);
				} finally {
					_iterator35.f();
				}
			}
		} catch (err) {
			_iterator33.e(err);
		} finally {
			_iterator33.f();
		}
		if (on.length < 4) return;
		on.sort(function (x, y) {
			return x - y;
		});
		var m = on[on.length >> 1];
		var _iterator34 = _createForOfIteratorHelper(f.lines),
			_step34;
		try {
			for (_iterator34.s(); !(_step34 = _iterator34.n()).done;) {
				var _L5 = _step34.value;
				var _iterator36 = _createForOfIteratorHelper(_L5.cells),
					_step36;
				try {
					for (_iterator36.s(); !(_step36 = _iterator36.n()).done;) {
						var _c1 = _step36.value;
						var sx = 0,
							n = 0;
						for (var _k9 in _c1.pts) {
							sx += _c1.pts[_k9].x - _c1.o - (_k9 < 6 ? _k9 / 3 | 0 : _k9 - 6) * f.dx;
							n++;
						}
						var off = n ? sx / n : 0;
						for (var _k0 = 0; _k0 < f.K * 2; _k0++) {
							var _p10 = _c1.pts[_k0];
							if (_p10) {
								if (b.g && _p10.v < .62 * m) {
									_c1.mask &= ~(1 << _k0);
									delete _c1.pts[_k0];
								}
								continue;
							}
							if (_c1.occ.has(_k0)) continue;
							var x = _c1.o + (_k0 < 6 ? _k0 / 3 | 0 : _k0 - 6) * f.dx + off,
								y = _L5.y[_k0 < 6 ? _k0 % 3 : 3],
								v = disc(x, y);
							if (v > .66 * m && v < 1.6 * m) {
								_c1.mask |= 1 << _k0;
								_c1.pts[_k0] = {
									X: x,
									Y: y,
									x: x,
									y: y,
									s: 1
								};
							}
						}
					}
				} catch (err) {
					_iterator36.e(err);
				} finally {
					_iterator36.f();
				}
			}
		} catch (err) {
			_iterator34.e(err);
		} finally {
			_iterator34.f();
		}
	}
	function recognizeScreen(px, w, h) {
		var o = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : {};
		var best = null;
		var t0 = Date.now();
		var tryAll = function tryAll(D, W, H, k, tag) {
			var B = roundBlobs(D, W, H);
			if (B.length < 1 || B.length > 60000) return;
			var C = sizeClusters(B);
			if (!C.length) {
				if (B.length === 1 && !best) best = {
					one: B[0],
					k: k,
					s: .01
				};
				return;
			}
			var test = function test(dots, gd, mix, hollow, hp) {
				if (dots.length + gd.length < 2) return;
				if (dots.length > 16000) return;
				var md = dots.reduce(function (s, b) {
					return s + b.big;
				}, 0) / dots.length;
				var P = dots.map(function (b) {
					return {
						x: b.x,
						y: b.y,
						s: 1,
						g: false
					};
				}).concat(gd.map(function (b) {
					return {
						x: b.x,
						y: b.y,
						s: 1,
						g: true
					};
				}));
				var f = fitLattice(P, {
					guides: gd.length > 0,
					R: Math.max(40, md * 12),
					dots8: o.dots8
				});
				if (!f) return;
				if (mix && f.occ > .9) return; // 모든 칸이 찬 격자 = 가이드 글꼴
				if (f.u < md * 1.05) return; // 점끼리 겹칠 수 없다
				if (f.u > md * 9) return;
				var pen = 1;
				if (!gd.length && dots.length >= 24) {
					// 모든 칸이 가득 찬 격자인데 가이드로 보지 않았다면 의심
					var nb = neighbors(P, 1.3 * Math.max(f.dx, f.dy), 8);
					var t = 0;
					nb.forEach(function (c, i) {
						var h = 0,
							v = 0;
						var _iterator37 = _createForOfIteratorHelper(c),
							_step37;
						try {
							for (_iterator37.s(); !(_step37 = _iterator37.n()).done;) {
								var _step37$value = _slicedToArray(_step37.value, 2),
									j = _step37$value[1];
								var a = Math.abs(P[j].x - P[i].x),
									b = Math.abs(P[j].y - P[i].y);
								if (b < .2 * f.dy && a > .75 * f.dx) h = 1;
								if (a < .2 * f.dx && b > .75 * f.dy) v = 1;
							}
						} catch (err) {
							_iterator37.e(err);
						} finally {
							_iterator37.f();
						}
						t += h && v;
					});
					if (t > .58 * P.length) pen = .15;
				}
				if (!gd.length && !mix) {
					var _iterator38 = _createForOfIteratorHelper(C),
						_step38;
					try {
						var _loop0 = function _loop0() {
							var c = _step38.value;
							// 같은 격자 위에 더 큰 점들이 있으면 지금 고른 점은 가이드다
							if (c.b === dots || c.hole || c.p < hp + .28 || c.b.length < Math.max(2, dots.length * .08)) return 1; // continue
							var all = c.b.map(function (b) {
									return {
										x: b.x,
										y: b.y
									};
								}),
								m = all.length,
								nb = neighbors(all.concat(P), 1.25 * Math.max(f.dx, f.dy), 8).slice(0, m);
							var t = nb.filter(function (L, i) {
								return L.some(function (_ref11) {
									var _ref12 = _slicedToArray(_ref11, 2),
										j = _ref12[1];
									if (j < m) return false;
									var q = P[j - m],
										a = Math.abs(q.x - all[i].x) / f.dx,
										b = Math.abs(q.y - all[i].y) / f.dy;
									return a < .16 && Math.abs(b - 1) < .16 || b < .16 && Math.abs(a - 1) < .16;
								});
							}).length;
							if (t > .6 * m) pen *= .1;
						};
						for (_iterator38.s(); !(_step38 = _iterator38.n()).done;) {
							if (_loop0()) continue;
						}
					} catch (err) {
						_iterator38.e(err);
					} finally {
						_iterator38.f();
					}
				}
				var s = pen * screenScore(f, gd.length > 0) * (hollow ? .5 : 1) * Math.sqrt(Math.min(1, f.used / B.length));
				if (!best || s > best.s) best = {
					f: f,
					s: s,
					k: k,
					g: gd.length > 0,
					tag: tag,
					md: md,
					D: D,
					W: W,
					H: H
				};
			};
			var _iterator39 = _createForOfIteratorHelper(C),
				_step39;
			try {
				for (_iterator39.s(); !(_step39 = _iterator39.n()).done;) {
					var a = _step39.value;
					test(a.b, [], false, a.hole, a.p);
					var _iterator40 = _createForOfIteratorHelper(C),
						_step40;
					try {
						for (_iterator40.s(); !(_step40 = _iterator40.n()).done;) {
							var b = _step40.value;
							if (b !== a) {
								var _r5 = Math.exp(b.p - a.p);
								if (!a.hole && (_r5 < .78 || b.hole)) test(a.b, b.b); // 작은/옅은/속 빈 점 = 가이드
								if (C.indexOf(b) > C.indexOf(a) && a.hole === b.hole && _r5 > .4 && _r5 < 2.5) test(a.b.concat(b.b), [], true); // 여러 색 글자
							}
						}
					} catch (err) {
						_iterator40.e(err);
					} finally {
						_iterator40.f();
					}
				}
			} catch (err) {
				_iterator39.e(err);
			} finally {
				_iterator39.f();
			}
		};
		for (var _i21 = 0, _arr7 = [0, 48]; _i21 < _arr7.length; _i21++) {
			var loc = _arr7[_i21];
			var D = bgDistance(px, w, h, loc);
			if (w * h < 8e6) tryAll(D, w, h, 1, loc + 'x1');
			var small = !best || !best.f || best.md < 7;
			if (small && w * h < 2.2e6) {
				var _k1 = w * h < 9e5 ? 3 : 2;
				tryAll(upscale(D, w, h, _k1), w * _k1, h * _k1, _k1, loc + 'x' + _k1);
			}
			if (best && best.f && best.f.inl > .97 && best.f.costH < .25) break;
		}
		if (!best || !best.f) return {
			lines: [],
			mode: 'screen',
			score: 0
		};
		refineScreen(best);
		var k = best.k,
			r = finish(best.f, {
				scale: 1 / k,
				ox: .5 / k - .5 + .5,
				oy: .5 / k,
				guides: best.g
			});
		r.mode = 'screen';
		r.score = best.s;
		r.quality = best.f.inl;
		r.dbg = {
			tag: best.tag,
			dx: best.f.dx,
			dy: best.f.dy,
			A: best.f.A / best.f.dx,
			S: best.f.S / best.f.dx,
			B: best.f.B / best.f.dy,
			inl: best.f.inl,
			occ: best.f.occ,
			cH: best.f.costH,
			cV: best.f.costV,
			g: best.g,
			ms: Date.now() - t0
		};
		return r;
	}

	/* 배율별 점 검출. 긴 글 해석과 짧은 점자 해석이 결과를 함께 쓴다 */

	function makeDetector(g, w, h, net, onStep) {
		var big = Math.max(w, h),
			runs = [];
		return {
			g: g,
			w: w,
			h: h,
			big: big,
			runs: runs,
			cap: function cap(s) {
				return Math.min(s, 3.4, Math.sqrt(3.2e6 / (w * h)));
			},
			seen: function seen(s, tol) {
				return runs.some(function (d) {
					return Math.abs(d.s / s - 1) < tol;
				});
			},
			at: function at(s) {
				var _arguments = arguments;
				return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
					var tol, old, r, N, d, _t3, _t4, _t5, _t6, _t7, _t8, _t9;
					return _regenerator().w(function (_context) {
						while (1) switch (_context.n) {
							case 0:
								tol = _arguments.length > 1 && _arguments[1] !== undefined ? _arguments[1] : .07;
								old = runs.filter(function (d) {
									return Math.abs(d.s / s - 1) < tol;
								}).sort(function (a, b) {
									return Math.abs(a.s / s - 1) - Math.abs(b.s / s - 1);
								})[0];
								if (!old) {
									_context.n = 1;
									break;
								}
								return _context.a(2, old);
							case 1:
								r = resize(g, w, h, s);
								N = localNorm(r.g, r.w, r.h);
								_t3 = r.w / w;
								_t4 = N;
								_t5 = r.g;
								_t6 = r.w;
								_t7 = r.h;
								_t8 = heatPeaks;
								_context.n = 2;
								return net(N, r.w, r.h);
							case 2:
								_t9 = _t8(_context.v, .12);
								d = {
									s: _t3,
									N: _t4,
									g: _t5,
									w: _t6,
									h: _t7,
									P: _t9
								};
								runs.push(d);
								onStep === null || onStep === void 0 || onStep(runs.length);
								return _context.a(2, d);
						}
					}, _callee);
				}))();
			}
		};
	}

	/* ───────── 6. 사진: 볼록한 점 검출 (작은 합성곱 신경망) ───────── */
	var toGray = function toGray(px, n) {
		var g = new Float32Array(n);
		for (var i = 0; i < n; i++) g[i] = .299 * px[i * 4] + .587 * px[i * 4 + 1] + .114 * px[i * 4 + 2];
		return g;
	};
	function resize(g, w, h, s) {
		var sy = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : s;
		// 면적 평균 축소 / 쌍선형 확대 (sy: 세로 배율을 따로 줄 때)
		var W = Math.max(8, Math.round(w * s)),
			H = Math.max(8, Math.round(h * sy));
		var pass = function pass(src, n, m, N, get) {
			// n→N, m 줄
			var out = new Float32Array(N * m),
				r = n / N;
			for (var i = 0; i < N; i++) {
				var c = (i + .5) * r - .5,
					hw = Math.max(1, r * 1.0),
					_a7 = Math.ceil(c - hw),
					_b6 = Math.floor(c + hw);
				var W0 = 0;
				var k = [],
					id = [];
				for (var j = _a7; j <= _b6; j++) {
					var t = 1 - Math.abs(j - c) / hw;
					if (t > 1e-6) {
						k.push(t);
						id.push(clamp(j, 0, n - 1));
						W0 += t;
					}
				}
				for (var y = 0; y < m; y++) {
					var v = 0;
					for (var q = 0; q < k.length; q++) v += k[q] * src[get(id[q], y)];
					out[y * N + i] = v / W0;
				}
			}
			return out;
		};
		var a = pass(g, w, h, W, function (x, y) {
			return y * w + x;
		}); // W×h
		var b = pass(a, h, W, H, function (y, x) {
			return y * W + x;
		}); // 전치: x줄 × H
		var o = new Float32Array(W * H);
		for (var x = 0; x < W; x++) for (var y = 0; y < H; y++) o[y * W + x] = b[x * H + y];
		return {
			g: o,
			w: W,
			h: H
		};
	}
	function boxBlur(g, w, h, r) {
		var t = new Float32Array(w * h),
			o = new Float32Array(w * h),
			k = 1 / (2 * r + 1);
		for (var y = 0; y < h; y++) {
			var b = y * w;
			var _s = 0;
			for (var x = -r; x <= r; x++) _s += g[b + clamp(x, 0, w - 1)];
			for (var _x5 = 0; _x5 < w; _x5++) {
				t[b + _x5] = _s * k;
				_s += g[b + Math.min(w - 1, _x5 + r + 1)] - g[b + Math.max(0, _x5 - r)];
			}
		}
		var s = new Float64Array(w);
		for (var _y5 = -r; _y5 <= r; _y5++) {
			var _b7 = clamp(_y5, 0, h - 1) * w;
			for (var _x6 = 0; _x6 < w; _x6++) s[_x6] += t[_b7 + _x6];
		}
		for (var _y6 = 0; _y6 < h; _y6++) {
			var _b8 = _y6 * w,
				p = Math.min(h - 1, _y6 + r + 1) * w,
				q = Math.max(0, _y6 - r) * w;
			for (var _x7 = 0; _x7 < w; _x7++) {
				o[_b8 + _x7] = s[_x7] * k;
				s[_x7] += t[p + _x7] - t[q + _x7];
			}
		}
		return o;
	}
	function localNorm(g, w, h) {
		var m = boxBlur(g, w, h, 12),
			d = new Float32Array(w * h),
			q = new Float32Array(w * h);
		for (var i = 0; i < d.length; i++) {
			d[i] = g[i] - m[i];
			q[i] = d[i] * d[i];
		}
		var v = boxBlur(q, w, h, 24);
		for (var _i22 = 0; _i22 < d.length; _i22++) d[_i22] = clamp(d[_i22] / (Math.sqrt(Math.max(0, v[_i22])) + 2), -4, 4);
		return d;
	}
	function heatPeaks(H, thr) {
		var p = H.p,
			w = H.w,
			h = H.h,
			out = [];
		for (var y = 1; y < h - 1; y++) for (var x = 1; x < w - 1; x++) {
			var i = y * w + x,
				v = p[i];
			if (v < thr || v < p[i - 1] || v <= p[i + 1] || v < p[i - w] || v <= p[i + w] || v < p[i - w - 1] || v < p[i - w + 1] || v < p[i + w - 1] || v < p[i + w + 1]) continue;
			var s = 0,
				sx = 0,
				sy = 0;
			for (var a = -1; a <= 1; a++) for (var b = -1; b <= 1; b++) {
				var q = p[i + a * w + b];
				s += q;
				sx += q * b;
				sy += q * a;
			}
			out.push({
				x: 2 * (x + sx / s) + .5,
				y: 2 * (y + sy / s) + .5,
				s: v
			});
		}
		out.sort(function (a, b) {
			return b.s - a.s;
		});
		var keep = [],
			g = new Map(),
			R = 5.5;
		for (var _i23 = 0, _out = out; _i23 < _out.length; _i23++) {
			var _q = _out[_i23];
			var cx = Math.floor(_q.x / R),
				cy = Math.floor(_q.y / R);
			var ok = true;
			for (var _a8 = -1; _a8 <= 1 && ok; _a8++) for (var _b9 = -1; _b9 <= 1 && ok; _b9++) {
				var _iterator41 = _createForOfIteratorHelper(g.get((cx + _a8) * 9973 + cy + _b9) || []),
					_step41;
				try {
					for (_iterator41.s(); !(_step41 = _iterator41.n()).done;) {
						var r = _step41.value;
						if (Math.pow(r.x - _q.x, 2) + Math.pow(r.y - _q.y, 2) < R * R) ok = false;
					}
				} catch (err) {
					_iterator41.e(err);
				} finally {
					_iterator41.f();
				}
			}
			if (ok) {
				keep.push(_q);
				var k = cx * 9973 + cy;
				(g.get(k) || g.set(k, []).get(k)).push(_q);
			}
		}
		return keep;
	}

	/* 이 사진에서 확실한 점들의 평균 모양(빛 방향이 담긴 본)으로 모든 후보를 다시 판정 */
	function adapt(N, w, h, P, f) {
		var R = 6,
			K = 2 * R + 1,
			win = new Float32Array(K * K);
		for (var a = -R; a <= R; a++) for (var b = -R; b <= R; b++) win[(a + R) * K + b + R] = Math.exp(-(a * a + b * b) / 22);
		var patch = function patch(x, y, o) {
			var m = 0,
				W = 0;
			for (var _a9 = -R; _a9 <= R; _a9++) for (var _b0 = -R; _b0 <= R; _b0++) {
				var i = (_a9 + R) * K + _b0 + R,
					v = N[clamp(y + _a9, 0, h - 1) * w + clamp(x + _b0, 0, w - 1)];
				o[i] = v;
				m += v * win[i];
				W += win[i];
			}
			m /= W;
			var e = 0;
			for (var _i24 = 0; _i24 < K * K; _i24++) {
				o[_i24] = o[_i24] - m;
				e += o[_i24] * o[_i24] * win[_i24];
			}
			e = Math.sqrt(e) + 1.5;
			for (var _i25 = 0; _i25 < K * K; _i25++) o[_i25] /= e;
		};
		var inl = f.Q.filter(function (p) {
			return p.on && p.s > .4;
		}).sort(function (a, b) {
			return b.s - a.s;
		});
		if (inl.length < 12) return null;
		var top = inl.slice(0, Math.max(12, Math.ceil(inl.length * .6))),
			t = new Float32Array(K * K),
			o = new Float32Array(K * K);
		var ncc = function ncc(x, y, r) {
			var b = -1;
			for (var _a0 = -r; _a0 <= r; _a0++) for (var c = -r; c <= r; c++) {
				patch(x + c, y + _a0, o);
				var s = 0;
				for (var i = 0; i < K * K; i++) s += o[i] * t[i] * win[i];
				if (s > b) b = s;
			}
			return b;
		};
		var use = top;
		for (var it = 0; it < 3; it++) {
			// 본에 안 맞는 점은 빼면서 다듬는다
			var z = new Float32Array(K * K);
			var _iterator42 = _createForOfIteratorHelper(use),
				_step42;
			try {
				for (_iterator42.s(); !(_step42 = _iterator42.n()).done;) {
					var p = _step42.value;
					patch(Math.round(p.X), Math.round(p.Y), o);
					for (var _i27 = 0; _i27 < K * K; _i27++) z[_i27] += o[_i27];
				}
			} catch (err) {
				_iterator42.e(err);
			} finally {
				_iterator42.f();
			}
			var e = 0;
			for (var i = 0; i < K * K; i++) e += z[i] * z[i] * win[i];
			e = Math.sqrt(e) || 1;
			for (var _i26 = 0; _i26 < K * K; _i26++) t[_i26] = z[_i26] / e;
			var sc = top.map(function (p) {
				return [ncc(Math.round(p.X), Math.round(p.Y), 0), p];
			}).sort(function (a, b) {
				return b[0] - a[0];
			});
			use = sc.slice(0, Math.ceil(sc.length * .7)).map(function (a) {
				return a[1];
			});
		}
		return P.map(function (p) {
			var c = ncc(Math.round(p.x), Math.round(p.y), 1),
				l = Math.log(p.s / (1 - p.s + 1e-6));
			return _objectSpread(_objectSpread({}, p), {}, {
				s0: p.s,
				c: c,
				s: 1 / (1 + Math.exp(-(AD[0] * l + AD[1] * c + AD[2])))
			});
		});
	}
	var AD = [4, 5.5, -4];
	function photoScore(f, P) {
		if (!f || f.nCells < 1) return 0;
		var s = P.filter(function (p) {
			return p.s > .45;
		});
		var m = s.reduce(function (a, p) {
			return a + p.s;
		}, 0) / (s.length || 1);
		var pitch = Math.exp(-Math.pow(Math.log(f.u / 12), 2) / (2 * Math.pow(.3, 2)));
		return f.used * Math.pow(Math.max(0, f.inl - .3), 1.5) * m * m * Math.max(0, 1 - f.resid / .25) * (.35 + .65 * pitch);
	}
	function recognizePhoto(_x8, _x9, _x0) {
		return _recognizePhoto.apply(this, arguments);
	}
	function _recognizePhoto() {
		_recognizePhoto = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4(px, w, h) {
			var o,
				t0,
				det,
				big,
				best,
				log,
				done,
				run,
				_i42,
				_arr13,
				L,
				c,
				k,
				_r9,
				A,
				top,
				_i43,
				_arr14,
				_o$dots2,
				_arr14$_i,
				st,
				wk,
				_k14,
				f,
				sc,
				r,
				_args4 = arguments;
			return _regenerator().w(function (_context4) {
				while (1) switch (_context4.n) {
					case 0:
						o = _args4.length > 3 && _args4[3] !== undefined ? _args4[3] : {};
						t0 = Date.now(), det = o.det || makeDetector(toGray(px, w * h), w, h, o.net), big = Math.max(w, h);
						best = null;
						log = [], done = [];
						run = /*#__PURE__*/function () {
							var _ref28 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(s) {
								var _o$dots;
								var _yield$det$at, P0, NI, s1, rw, rh, P, f, c;
								return _regenerator().w(function (_context3) {
									while (1) switch (_context3.n) {
										case 0:
											s = Math.min(s, 2600 / big, 3);
											if (!done.some(function (d) {
												return Math.abs(d / s - 1) < .04;
											})) {
												_context3.n = 1;
												break;
											}
											return _context3.a(2, null);
										case 1:
											done.push(s);
											_context3.n = 2;
											return det.at(s, .035);
										case 2:
											_yield$det$at = _context3.v;
											P0 = _yield$det$at.P;
											NI = _yield$det$at.N;
											s1 = _yield$det$at.s;
											rw = _yield$det$at.w;
											rh = _yield$det$at.h;
											P = P0.map(function (p) {
												return _objectSpread({}, p);
											});
											s = s1;
											if (!(P.filter(function (p) {
												return p.s > .45;
											}).length < 2 || P.length > 14000)) {
												_context3.n = 3;
												break;
											}
											log.push([s, P.length]);
											return _context3.a(2, null);
										case 3:
											f = fitLattice(P, {
												photo: true,
												grow: o.grow,
												strong: .45,
												weak: .2,
												R: 45,
												dots8: (_o$dots = o.dots8) !== null && _o$dots !== void 0 ? _o$dots : false
											});
											if (f) {
												_context3.n = 4;
												break;
											}
											return _context3.a(2, null);
										case 4:
											c = {
												f: f,
												P: P,
												s: s,
												sc: photoScore(f, P),
												N: NI,
												w: rw,
												h: rh
											};
											log.push([+s.toFixed(3), P.length, +f.u.toFixed(1), +f.inl.toFixed(2), +f.resid.toFixed(2), +c.sc.toFixed(1)]);
											if (!best || c.sc > best.sc) best = c;
											return _context3.a(2, c);
									}
								}, _callee3);
							}));
							return function run(_x26) {
								return _ref28.apply(this, arguments);
							};
						}();
						_i42 = 0, _arr13 = [1050, 620, 360];
					case 1:
						if (!(_i42 < _arr13.length)) {
							_context4.n = 4;
							break;
						}
						L = _arr13[_i42];
						_context4.n = 2;
						return run(L / big);
					case 2:
						c = _context4.v;
						if (!(c && c.f.inl > .9 && c.f.u > 9.5 && c.f.u < 15 && c.f.used > 60)) {
							_context4.n = 3;
							break;
						}
						return _context4.a(3, 4);
					case 3:
						_i42++;
						_context4.n = 1;
						break;
					case 4:
						if (!(!best || best.f.u < 8.5 || best.f.inl < .8 || best.sc < 25)) {
							_context4.n = 5;
							break;
						}
						_context4.n = 5;
						return run(Math.min(1.6, 1700 / big));
					case 5:
						k = 0;
					case 6:
						if (!(k < 2 && best)) {
							_context4.n = 10;
							break;
						}
						_r9 = 12.5 / best.f.u;
						if (!(Math.abs(_r9 - 1) > .12)) {
							_context4.n = 8;
							break;
						}
						_context4.n = 7;
						return run(best.s * _r9);
					case 7:
						_context4.n = 9;
						break;
					case 8:
						return _context4.a(3, 10);
					case 9:
						k++;
						_context4.n = 6;
						break;
					case 10:
						if (best) {
							_context4.n = 11;
							break;
						}
						return _context4.a(2, {
							lines: [],
							mode: 'photo',
							score: 0,
							dbg: {
								log: log
							}
						});
					case 11:
						// 사진별 재판정 후, 흐린 사진이면 문턱을 낮춘 해석도 비교
						A = adapt(best.N, best.w, best.h, best.P, best.f);
						if (!A) {
							_context4.n = 16;
							break;
						}
						top = null;
						_i43 = 0, _arr14 = [[.5, .3, 1], [.22, .12, .93], [.8, .45, .95]];
					case 12:
						if (!(_i43 < _arr14.length)) {
							_context4.n = 15;
							break;
						}
						_arr14$_i = _slicedToArray(_arr14[_i43], 3), st = _arr14$_i[0], wk = _arr14$_i[1], _k14 = _arr14$_i[2];
						f = fitLattice(A.map(function (p) {
							return _objectSpread({}, p);
						}), {
							photo: true,
							grow: o.grow,
							strong: st,
							weak: wk,
							R: 45,
							dots8: (_o$dots2 = o.dots8) !== null && _o$dots2 !== void 0 ? _o$dots2 : false
						});
						if (f) {
							_context4.n = 13;
							break;
						}
						return _context4.a(3, 14);
					case 13:
						sc = _k14 * f.used * Math.pow(Math.max(0, f.inl - .3), 1.5) * Math.max(0, 1 - f.resid / .25) * Math.exp(-f.costH * .6 - f.costV * .15);
						log.push([st, f.used, +f.inl.toFixed(2), +f.costH.toFixed(2), +sc.toFixed(1)]);
						if (!top || sc > top.sc) top = {
							f: f,
							sc: sc
						};
					case 14:
						_i43++;
						_context4.n = 12;
						break;
					case 15:
						if (top) best = _objectSpread(_objectSpread({}, best), {}, {
							f: top.f
						});
					case 16:
						r = finish(best.f, {
							scale: 1 / best.s,
							ox: .5 / best.s,
							oy: .5 / best.s,
							photo: true
						});
						r.mode = 'photo';
						r.score = best.sc;
						r.quality = best.f.inl;
						r.dots = best.f.used;
						r.net = best.f.used * .85 - 1.1 * (best.f.total - best.f.used) - best.f.costH * best.f.used * .3;
						r.dbg = {
							log: log,
							ms: Date.now() - t0,
							dx: best.f.dx,
							dy: best.f.dy,
							A: best.f.A / best.f.dx,
							B: best.f.B / best.f.dy,
							inl: best.f.inl,
							cH: best.f.costH,
							cV: best.f.costV
						};
						return _context4.a(2, r);
				}
			}, _callee4);
		}));
		return _recognizePhoto.apply(this, arguments);
	}
	/* 짧은 점자(캔, 손잡이, 안내판, 포장): 기울기와 크기를 모르는 몇 글자짜리 줄 찾기.
		 전제 1. 한 줄의 셀은 크기와 간격이 일정하므로 서로 겹치지 않는다.
		 전제 2. 한 사진의 점자는 크기가 같고, 줄끼리도 겹치지 않는다.
		 전제 3. 점자는 같은 방향으로 이어진다. 흩어진 점은 점자가 아니다. */
	var flip6 = function flip6(m) {
		return (m & 1) << 5 | (m >> 1 & 1) << 4 | (m >> 2 & 1) << 3 | (m >> 3 & 1) << 2 | (m >> 4 & 1) << 1 | m >> 5 & 1;
	};
	function vocabScore(ms, V) {
		// 자주 쓰는 표기와 겹치는 셀 수 (순위 결정에만 사용)
		var t = ms.map(function (m) {
				return String.fromCharCode(0x2800 + m);
			}).join(''),
			hit = new Uint8Array(t.length);
		var full = 0;
		var _iterator43 = _createForOfIteratorHelper(V),
			_step43;
		try {
			for (_iterator43.s(); !(_step43 = _iterator43.n()).done;) {
				var w = _step43.value;
				var i = t.indexOf(w);
				while (i >= 0) {
					for (var k = 0; k < w.length; k++) hit[i + k] = Math.max(hit[i + k], w.length);
					if (w.length === t.length) full = 1;
					i = t.indexOf(w, i + 1);
				}
			}
		} catch (err) {
			_iterator43.e(err);
		} finally {
			_iterator43.f();
		}
		var s = 0;
		var _iterator44 = _createForOfIteratorHelper(hit),
			_step44;
		try {
			for (_iterator44.s(); !(_step44 = _iterator44.n()).done;) {
				var h = _step44.value;
				s += h >= 3 ? 1 : h === 2 ? .45 : 0;
			}
		} catch (err) {
			_iterator44.e(err);
		} finally {
			_iterator44.f();
		}
		return s + (full ? 1 : 0);
	}

	/* 열 위치들을 하나의 등간격 격자 o + n·A + r·dx 에 맞춘다 (셀 겹침이 원천적으로 없다) */
	var TOL = .125,
		FULL = 6;
	/* 사진이 비스듬하거나 가로세로 비율이 바뀐 이미지는 점의 가로 간격이 세로 간격과 다르다.
		보통 비율로 잘 맞지 않으면 가로 배율 g 를 바꿔 다시 맞추고, 바꾼 만큼 비용을 더한다 */
	var STRETCH = [.8, .68, 1.22, 1.45];
	function fitColumns(C, X, Off, dy, V, like) {
		var strong = arguments.length > 6 && arguments[6] !== undefined ? arguments[6] : .45;
		var base = arguments.length > 7 && arguments[7] !== undefined ? arguments[7] : fitGrid(C, X, Off, dy, V, like, strong);
		if (base.length && base[0].cost <= .45 * C.length && base[0].dx / dy > .83 && base[0].A / dy > 1.93) return base;
		var all = base;
		var _iterator45 = _createForOfIteratorHelper(STRETCH),
			_step45;
		try {
			var _loop1 = function _loop1() {
				var g = _step45.value;
				var pen = 2 * Math.abs(Math.log(g)) / .22;
				all = all.concat(fitGrid(C, X, Off, dy * g, V, like && {
					dx: like.dx / g,
					A: like.A / g
				}, strong).map(function (a) {
					return _objectSpread(_objectSpread({}, a), {}, {
						sig: g,
						cost: a.cost + pen,
						rank: a.rank - .6 * pen
					});
				}));
			};
			for (_iterator45.s(); !(_step45 = _iterator45.n()).done;) {
				_loop1();
			}
		} catch (err) {
			_iterator45.e(err);
		} finally {
			_iterator45.f();
		}
		var seen = new Set();
		return all.sort(function (a, b) {
			return b.rank - a.rank;
		}).filter(function (a) {
			var k = a.cells.map(function (c) {
				return c.blank + '.' + c.m;
			}).join();
			if (seen.has(k)) return false;
			seen.add(k);
			return true;
		}).slice(0, 12);
	}
	function fitGrid(C, X, Off, dy, V, like, strong, quick) {
		// quick: 낱말 사이 벌어짐은 따지지 않는 빠른 평가
		var pos = C.map(function (c) {
				return c.p / dy;
			}),
			wt = C.map(function (c) {
				return clamp(.45 + .55 * c.w, .5, 1.8);
			}),
			N = pos.length,
			alts = new Map();
		var split = new Float64Array(0);
		var gap = function gap(p, o, A, dx) {
			var b = Infinity;
			var n0 = Math.floor((p - o) / A + 1e-9);
			for (var n = n0 - 1; n <= n0 + 1; n++) for (var r = 0; r < 2; r++) {
				var e = Math.abs(p - o - n * A - r * dx);
				if (e < b) b = e;
			}
			return b;
		}; // assign 과 같은 계산의 오차만
		var assign = function assign(o, A, dx) {
			return pos.map(function (p) {
				var b = null;
				var n0 = Math.floor((p - o) / A + 1e-9);
				for (var n = n0 - 1; n <= n0 + 1; n++) for (var r = 0; r < 2; r++) {
					var e = Math.abs(p - o - n * A - r * dx);
					if (!b || e < b[2]) b = [n, r, e];
				}
				return b;
			});
		};
		var cost = function cost(a, A, dx) {
			var c = 0;
			var seen = new Set();
			a.forEach(function (t, i) {
				var e = t[2] / TOL;
				c += wt[i] * Math.min(e * e / 2, 4.5);
				var k = t[0] * 2 + t[1];
				if (seen.has(k)) c += 4;
				seen.add(k);
			});
			c += .35 * Math.pow((dx - 1) / .15, 2) + .3 * Math.pow((A - 2.38) / .28, 2) + 6 * Math.pow(Math.max(0, 1.98 * dx - A), 2) * 10;
			if (like) c += .5 * Math.pow((dx - like.dx) / .09, 2) + .5 * Math.pow((A - like.A) / .12, 2);
			return c;
		};
		var seenA = new Map();
		var floor = 1e9;
		var build = function build(or, rs, bad, c0, dx, A) {
			if (c0 > floor + 15) return;
			if (c0 < floor) floor = c0;
			var id = rs.join(''),
				lo = null;
			or.forEach(function (o, i) {
				if (!bad[i]) {
					lo !== null && lo !== void 0 ? lo : lo = o;
					id += ',' + Math.round((o - lo) / A * 3);
				} else id += ',x';
			});
			var z0 = seenA.get(id);
			if (z0 <= c0) return;
			seenA.set(id, c0); // 열별 (셀 원점, 좌우) → 셀 목록
			var raw = [];
			var lost = 0;
			var at = [];
			pos.forEach(function (_, i) {
				if (bad[i]) {
					at[i] = -1;
					return;
				}
				var z = raw[raw.length - 1];
				if (z && Math.abs(z.o - or[i]) < .3 * A) {
					if (z.r.includes(rs[i])) c0 += 4;
					z.r.push(rs[i]);
					at[i] = raw.length - 1;
				} else {
					if (z && or[i] - z.o < .94 * A) {
						c0 = 1e9;
					}
					raw.push({
						o: or[i],
						r: [rs[i]],
						m: 0,
						w: 0,
						n: 0,
						soft: 0
					});
					at[i] = raw.length - 1;
				}
			});
			if (c0 > 1e8 || !raw.length) return;
			var _iterator46 = _createForOfIteratorHelper(X),
				_step46;
			try {
				for (_iterator46.s(); !(_step46 = _iterator46.n()).done;) {
					var p = _step46.value;
					var t = raw[at[p.c]];
					if (!t) {
						lost += p.s;
						continue;
					}
					t.m |= 1 << rs[p.c] * 3 + p.k;
					t.w += Math.max(0, p.w);
					t.n++;
				}
				// 격자에서 조금 비껴 잡힌 또렷한 점: 가장 가까운 빈 칸에 넣고 '확인 필요'로 표시 (이미 있는 점의 중복 검출이면 무시)
			} catch (err) {
				_iterator46.e(err);
			} finally {
				_iterator46.f();
			}
			var add = 0;
			var has = X.filter(function (p) {
					return at[p.c] >= 0;
				}).map(function (p) {
					return [p.x / dy, p.k];
				}),
				stray = Off.map(function (_ref13) {
					var _ref14 = _slicedToArray(_ref13, 5),
						u = _ref14[0],
						z = _ref14[3],
						s = _ref14[4];
					return [u / dy, z, s];
				});
			X.forEach(function (p) {
				if (at[p.c] < 0) stray.push([p.x / dy, p.k, p.s, p]);
			});
			var _iterator47 = _createForOfIteratorHelper(stray.sort(function (a, b) {
					return b[2] - a[2];
				})),
				_step47;
			try {
				var _loop10 = function _loop10() {
					var _step47$value = _slicedToArray(_step47.value, 4),
						u = _step47$value[0],
						z = _step47$value[1],
						s = _step47$value[2],
						p = _step47$value[3];
					if (s < strong || z < -0.5 || z > 2.5 || has.some(function (q) {
						return Math.pow(q[0] - u, 2) + Math.pow(q[1] - z, 2) < .34;
					})) return 1; // continue
					var best = null,
						bd = .5;
					for (var _i29 = 0, _raw = raw; _i29 < _raw.length; _i29++) {
						var _t0 = _raw[_i29];
						for (var r = 0; r < 2; r++) for (var k = 0; k < 3; k++) {
							var d = Math.hypot(u - _t0.o - r * dx, z - k);
							if (d < bd) {
								bd = d;
								best = [_t0, r * 3 + k];
							}
						}
					}
					if (best && !(best[0].m >> best[1] & 1)) {
						best[0].m |= 1 << best[1];
						best[0].soft = 1;
						add += .2 + bd;
						has.push([u, z]);
						if (p) lost -= p.s;
					}
				};
				for (_iterator47.s(); !(_step47 = _iterator47.n()).done;) {
					if (_loop10()) continue;
				}
			} catch (err) {
				_iterator47.e(err);
			} finally {
				_iterator47.f();
			}
			var cells = raw.filter(function (t) {
				return t.m;
			});
			while (cells.length > 2 && cells[cells.length - 1].w / Math.max(1, cells[cells.length - 1].n) < .33) lost += cells.pop().w;
			while (cells.length > 2 && cells[0].w / Math.max(1, cells[0].n) < .33) lost += cells.shift().w;
			if (!cells.length) return;
			var bits = function bits(m) {
					var n = 0;
					for (; m; m &= m - 1) n++;
					return n;
				},
				emit = function emit(cells, extra) {
					var gaps = 0;
					var out = cells.map(function (t, i) {
						var bl = i ? Math.max(0, Math.round((t.o - cells[i - 1].o) / A - 1)) : 0;
						if (bl) gaps += .12 + .7 * (bl - 1);
						return {
							m: t.m,
							blank: bl,
							o: t.o * dy,
							soft: t.soft
						};
					});
					var c = c0 + add + gaps + 1.2 * lost + extra,
						key = out.map(function (c) {
							return '.'.repeat(c.blank) + c.m;
						}).join(','),
						old = alts.get(key);
					if (!old || c < old.cost) alts.set(key, {
						cost: c,
						cells: out,
						dx: dx * dy,
						A: A * dy
					});
				};
			// 줄 끝에 빈칸을 두고 홀로 떨어진 흐릿한 셀은 무늬일 때가 많다: 뺀 해석도 함께 낸다
			var keep = 0;
			var n = cells.length;
			if (n > 3) for (var _i28 = 0, _arr8 = [[cells[0], cells[1], cells.slice(1)], [cells[n - 1], cells[n - 2], cells.slice(0, -1)]]; _i28 < _arr8.length; _i28++) {
				var _arr8$_i = _slicedToArray(_arr8[_i28], 3),
					e = _arr8$_i[0],
					q = _arr8$_i[1],
					cut = _arr8$_i[2];
				if (Math.abs(e.o - q.o) > 1.6 * A && bits(e.m) <= 3) {
					keep += 2.2 - 1.6 * Math.min(1, e.w / Math.max(1, e.n));
					emit(cut, 1);
				}
			}
			emit(cells, keep);
		};
		for (var dx = .8; dx <= 1.34; dx += .05) {
			var _loop11 = function _loop11(A) {
				var tried = new Set();
				for (var s = 0; s < Math.min(4, N); s++) {
					var _loop12 = function _loop12() {
							var o = pos[s] - r * dx;
							var q = Math.round((o - Math.floor(o / A) * A) / .07);
							if (tried.has(q)) return 0; // continue
							tried.add(q);
							var a = assign(o, A, dx);
							if (cost(a, A, dx) > 4 + 2.2 * N) return 0; // continue
							var O = o,
								D = dx,
								B = A;
							var _loop13 = function _loop13() {
								// 최소제곱 다듬기
								var M = [[1e-6, 0, 0], [0, 1.5, 0], [0, 0, 1.2]],
									y = [0, 1.5 * A, 1.2 * dx];
								a.forEach(function (t, i) {
									if (t[2] > .4) return;
									var f = [1, t[0], t[1]],
										w = wt[i];
									for (var x = 0; x < 3; x++) {
										y[x] += w * f[x] * pos[i];
										for (var _z = 0; _z < 3; _z++) M[x][_z] += w * f[x] * f[_z];
									}
								});
								var z = solve(M, y);
								if (z.some(function (v) {
									return !isFinite(v);
								}) || z[1] < 1.86 || z[1] > 3.15 || z[2] < .74 || z[2] > 1.4) return 1; // break
								var _z2 = _slicedToArray(z, 3);
								O = _z2[0];
								B = _z2[1];
								D = _z2[2];
								a = assign(O, B, D);
							};
							for (var it = 0; it < 2; it++) {
								if (_loop13()) break;
							}
							build(a.map(function (t) {
								return O + t[0] * B;
							}), a.map(function (t) {
								return t[1];
							}), a.map(function (t) {
								return t[2] > .36;
							}), cost(a, B, D), D, B);
						},
						_ret2;
					for (var r = 0; r < 2; r++) {
						_ret2 = _loop12();
						if (_ret2 === 0) continue;
					}
				}
				var pr0 = N >= 5 && !quick ? cost([], A, dx) : 0;
				if (N >= 5 && !quick && pr0 + 2.4 <= Math.min(1.2 * N, floor + 15)) {
					// 낱말 사이가 한 곳 더 벌어진 경우: 좌우 조각을 따로 맞춘다 (좁아지는 쪽은 겹치므로 허용하지 않는다). 사전 비용만으로 버려질 간격은 건너뛴다
					var Os = [];
					for (var _s2 = 0; _s2 < N; _s2++) for (var _r6 = 0; _r6 < 2; _r6++) Os.push(pos[_s2] - _r6 * dx);
					// 각 원점 후보마다 열 오차의 누적합만 숫자 배열에 담는다 (배정 목록은 고른 두 후보만 만든다)
					var M = Os.length,
						W = N + 1,
						pre = split.length >= M * W ? split : split = new Float64Array(M * W),
						pr = pr0;
					for (var q = 0; q < M; q++) {
						var o = Os[q],
							b = q * W;
						var c = 0;
						pre[b] = 0;
						for (var i = 0; i < N; i++) {
							var e = gap(pos[i], o, A, dx) / TOL;
							c += wt[i] * Math.min(e * e / 2, 4.5);
							pre[b + i + 1] = c;
						}
					}
					var _loop14 = function _loop14(k) {
						var l = 0,
							r = 0;
						for (var _q2 = 1; _q2 < M; _q2++) {
							if (pre[_q2 * W + k] < pre[l * W + k]) l = _q2;
							if (pre[_q2 * W + N] - pre[_q2 * W + k] < pre[r * W + N] - pre[r * W + k]) r = _q2;
						}
						var c = pre[l * W + k] + pre[r * W + N] - pre[r * W + k] + pr + 2.4;
						if (c > 1.2 * N) return 1; // continue
						var Tl = assign(Os[l], A, dx),
							Tr = assign(Os[r], A, dx),
							T = function T(i) {
								return i < k ? Tl[i] : Tr[i];
							};
						build(pos.map(function (_, i) {
							return Os[i < k ? l : r] + T(i)[0] * A;
						}), pos.map(function (_, i) {
							return T(i)[1];
						}), pos.map(function (_, i) {
							return T(i)[2] > .36;
						}), c, dx, A);
					};
					for (var k = 2; k <= N - 2; k++) {
						if (_loop14(k)) continue;
					}
				}
			};
			for (var A = Math.max(1.9, 1.86 * dx); A <= 3.05; A += .035) {
				_loop11(A);
			}
		}
		return _toConsumableArray(alts.values()).map(function (a) {
			var ms = a.cells.map(function (c) {
					return c.m;
				}),
				up = vocabScore(ms, V),
				dn = vocabScore(ms.slice().reverse().map(flip6), V),
				turn = dn > up + 1.5,
				voc = turn ? dn : up;
			return _objectSpread(_objectSpread({}, a), {}, {
				voc: voc,
				turn: turn,
				rank: -a.cost * .6 + 1.05 * voc
			});
		}).sort(function (a, b) {
			return b.rank - a.rank;
		}).slice(0, 12);
	}
	function shortLines(P0, V, im) {
		var P = P0.filter(function (p) {
			return p.s >= .18;
		});
		if (P.length < 3 || P.length > 1600) return {
			lines: [],
			score: 0
		};
		var R = 5,
			K = 2 * R + 1;
		var patch = function patch(px, py) {
			var o = new Float32Array(K * K),
				x = Math.round(px),
				y = Math.round(py);
			var m = 0,
				e = 0;
			for (var a = -R; a <= R; a++) for (var b = -R; b <= R; b++) m += o[(a + R) * K + b + R] = im.N[clamp(y + a, 0, im.h - 1) * im.w + clamp(x + b, 0, im.w - 1)];
			m /= K * K;
			for (var i = 0; i < K * K; i++) {
				o[i] -= m;
				e += o[i] * o[i];
			}
			e = Math.sqrt(e) + 1.5;
			for (var _i30 = 0; _i30 < K * K; _i30++) o[_i30] /= e;
			return o;
		};
		// 점 주변의 명암 무늬: 같은 줄의 점은 빛을 똑같이 받으므로 서로 닮아야 한다
		var pat = im ? P.map(function (p) {
			return patch(p.x, p.y);
		}) : null;
		var alike = function alike(a, b) {
			var s = 0;
			for (var i = 0; i < a.length; i++) s += a[i] * b[i];
			return s;
		};
		var memo = new Map(),
			nb = neighbors(P, 19, 9),
			near = neighbors(P, 430, 600),
			taken = new Uint8Array(P.length);
		var band = function band(i, th, dy, v0, wide) {
			var kp = arguments.length > 5 && arguments[5] !== undefined ? arguments[5] : 0;
			// i 를 지나는 줄의 안/밖 점
			var c = Math.cos(th),
				s = Math.sin(th),
				p = P[i],
				In = [],
				Off = [];
			var put = function put(j) {
				if (taken[j]) return;
				var q = P[j],
					x = q.x - p.x,
					y = q.y - p.y,
					u = x * c + y * s,
					m = 1 + kp * u;
				if (m < .4) return;
				var z = (-x * s + y * c - v0) / (dy * m),
					k = Math.round(z);
				if (z < -0.95 || z > 2.95) return;
				if (k >= 0 && k < 3 && Math.abs(z - k) < (wide ? .27 : .22)) In.push([u, -x * s + y * c - v0, k, j]);else Off.push([u, z < -0.55 || z > 2.55 ? .35 : 1.1, j, z, q.s]);
			};
			put(i);
			var _iterator48 = _createForOfIteratorHelper(near[i]),
				_step48;
			try {
				for (_iterator48.s(); !(_step48 = _iterator48.n()).done;) {
					var _step48$value = _slicedToArray(_step48.value, 2),
						j = _step48$value[1];
					put(j);
				}
			} catch (err) {
				_iterator48.e(err);
			} finally {
				_iterator48.f();
			}
			In.sort(function (a, b) {
				return a[0] - b[0];
			});
			var z = In.findIndex(function (a) {
				return a[3] === i;
			});
			if (z < 0) return null;
			var a = z,
				b = z;
			while (a > 0 && In[a][0] - In[a - 1][0] < 4.9 * dy) a--;
			while (b < In.length - 1 && In[b + 1][0] - In[b][0] < 4.9 * dy) b++;
			return sum(In.slice(a, b + 1), Off, dy, function (j) {
				return P[j].s;
			});
		};
		var sum = function sum(I, Off, dy, wt) {
			var lo = I[0][0] - .75 * dy,
				hi = I[I.length - 1][0] + .75 * dy,
				rows = [0, 0, 0];
			var raw = 0,
				pen = 0;
			var _iterator49 = _createForOfIteratorHelper(I),
				_step49;
			try {
				for (_iterator49.s(); !(_step49 = _iterator49.n()).done;) {
					var t = _step49.value;
					var w = wt(t[3]);
					raw += w;
					rows[t[2]] += w;
				}
			} catch (err) {
				_iterator49.e(err);
			} finally {
				_iterator49.f();
			}
			var _iterator50 = _createForOfIteratorHelper(Off),
				_step50;
			try {
				for (_iterator50.s(); !(_step50 = _iterator50.n()).done;) {
					var _t1 = _step50.value;
					if (_t1[0] > lo && _t1[0] < hi) pen += _t1[4] * _t1[1];
				}
			} catch (err) {
				_iterator50.e(err);
			} finally {
				_iterator50.f();
			}
			return {
				I: I,
				sc: raw - pen,
				raw: Math.max(raw, .01),
				rows: rows,
				lo: lo,
				hi: hi,
				Off: Off
			};
		};
		var refineBand = function refineBand(b, dy) {
			var I = b.I,
				wt = function wt(j) {
					return P[j].s;
				},
				tpl = null;
			if (I.length < 3) return b;
			if (pat) {
				// 서로 가장 닮은 무리의 평균 무늬
				var J = I.map(function (t) {
					return t[3];
				});
				var bi = -1,
					bv = -1;
				var _iterator51 = _createForOfIteratorHelper(J),
					_step51;
				try {
					for (_iterator51.s(); !(_step51 = _iterator51.n()).done;) {
						var j = _step51.value;
						var v = 0;
						var _iterator52 = _createForOfIteratorHelper(J),
							_step52;
						try {
							for (_iterator52.s(); !(_step52 = _iterator52.n()).done;) {
								var k = _step52.value;
								v += Math.max(0, alike(pat[j], pat[k])) * P[k].s;
							}
						} catch (err) {
							_iterator52.e(err);
						} finally {
							_iterator52.f();
						}
						v *= .3 + P[j].s;
						if (v > bv) {
							bv = v;
							bi = j;
						}
					}
				} catch (err) {
					_iterator51.e(err);
				} finally {
					_iterator51.f();
				}
				var t = pat[bi];
				var _loop15 = function _loop15() {
					var z = new Float32Array(K * K);
					var _iterator53 = _createForOfIteratorHelper(J),
						_step53;
					try {
						for (_iterator53.s(); !(_step53 = _iterator53.n()).done;) {
							var _j2 = _step53.value;
							var c = alike(pat[_j2], t);
							if (c > .35) for (var i = 0; i < K * K; i++) z[i] += c * P[_j2].s * pat[_j2][i];
						}
					} catch (err) {
						_iterator53.e(err);
					} finally {
						_iterator53.f();
					}
					var e = 0;
					var _iterator54 = _createForOfIteratorHelper(z),
						_step54;
					try {
						for (_iterator54.s(); !(_step54 = _iterator54.n()).done;) {
							var _v3 = _step54.value;
							e += _v3 * _v3;
						}
					} catch (err) {
						_iterator54.e(err);
					} finally {
						_iterator54.f();
					}
					e = Math.sqrt(e) || 1;
					t = z.map(function (v) {
						return v / e;
					});
				};
				for (var it = 0; it < 2; it++) {
					_loop15();
				}
				tpl = t;
				wt = function wt(j) {
					return P[j].s * clamp((alike(pat[j], t) - .15) / .4, -0.6, 1);
				};
			}
			var E = I.map(function (t) {
				return [t[0], wt(t[3]), t];
			}).concat(b.Off.filter(function (t) {
				return t[0] > b.lo && t[0] < b.hi;
			}).map(function (t) {
				return [t[0], -t[4] * t[1], null];
			})).sort(function (a, c) {
				return a[0] - c[0];
			});
			var best = -1,
				bs = 0,
				be = -1,
				cur = 0,
				st = 0,
				last = null;
			E.forEach(function (e, i) {
				if (cur <= 0) {
					cur = 0;
					st = i;
					last = null;
				}
				if (last !== null && e[2]) {
					var g = (e[0] - last) / dy;
					if (g > 3.2) cur -= .45 * (g - 2.5);
					if (cur < 0) {
						cur = 0;
						st = i;
					}
				}
				cur += e[1];
				if (e[2]) last = e[0];
				if (cur > best) {
					best = cur;
					bs = st;
					be = i;
				}
			});
			I = E.slice(bs, be + 1).filter(function (e) {
				return e[2];
			}).map(function (e) {
				return e[2];
			});
			if (I.length < 2) return null;
			I = I.filter(function (t, i) {
				return wt(t[3]) > .06 || P[t[3]].s > .28 && i > 0 && i < I.length - 1;
			});
			if (I.length < 2) return null;
			var q = sum(I, b.Off, dy, function (j) {
				return Math.max(.1, wt(j));
			});
			q.tpl = tpl;
			q.wt = wt;
			return q;
		};
		var search = function search(first) {
			// 남은 점에서 가장 좋은 줄 하나
			var H = new Map(),
				seen = new Set();
			var tryH = function tryH(i, th, dy, r) {
				if (Math.abs(th) > 1.1 || dy < 6.5 || dy > 18.5) return;
				if (first && (Math.abs(Math.log(dy / first.dy)) > .16 || Math.abs(th - first.th) > .6)) return;
				var key = i + ',' + Math.round(th / .05) + ',' + Math.round(Math.log(dy) / .06) + ',' + r;
				if (seen.has(key)) return;
				seen.add(key);
				var b = band(i, th, dy, -r * dy);
				if (!b || b.I.length < 3 || b.sc < 1.4) return;
				var sig = b.I.map(function (t) {
						return t[3];
					}).sort(function (a, c) {
						return a - c;
					}).join(),
					o = H.get(sig);
				if (!o || b.sc > o.sc) H.set(sig, _objectSpread({
					i: i,
					th: th,
					dy: dy,
					v0: -r * dy
				}, b));
			};
			P.forEach(function (p, i) {
				if (taken[i] || p.s < .35) return;
				var _iterator55 = _createForOfIteratorHelper(nb[i]),
					_step55;
				try {
					for (_iterator55.s(); !(_step55 = _iterator55.n()).done;) {
						var _step55$value = _slicedToArray(_step55.value, 2),
							d2 = _step55$value[0],
							j = _step55$value[1];
						var q = P[j];
						if (taken[j] || q.s < .3) continue;
						var d = Math.sqrt(d2),
							a = q.x - p.x,
							b = q.y - p.y;
						if (d < 6.5) continue;
						if (b > 0) for (var _i31 = 0, _arr9 = [0, 1]; _i31 < _arr9.length; _i31++) {
							var r = _arr9[_i31];
							tryH(i, Math.atan2(-a, b), d, r);
						}
						if (a > 0) for (var _i32 = 0, _arr0 = [.8, .9, 1, 1.12]; _i32 < _arr0.length; _i32++) {
							var k = _arr0[_i32];
							for (var _i33 = 0, _arr1 = [0, 1, 2]; _i33 < _arr1.length; _i33++) {
								var _r7 = _arr1[_i33];
								tryH(i, Math.atan2(b, a), d * k, _r7);
							}
						}
					}
				} catch (err) {
					_iterator55.e(err);
				} finally {
					_iterator55.f();
				}
			});
			// 후보 줄을 먼저 빠르게 평가하고, 점수가 높은 몇 개만 끝까지 맞춘다
			var quick = [];
			var _iterator56 = _createForOfIteratorHelper(_toConsumableArray(H.values()).sort(function (a, b) {
					return b.sc - a.sc;
				}).slice(0, first ? 24 : 48)),
				_step56;
			try {
				for (_iterator56.s(); !(_step56 = _iterator56.n()).done;) {
					var h = _step56.value;
					var c = line(h, first, true);
					if (c && (!first || clear(c))) quick.push([c.score, h]);
				}
			} catch (err) {
				_iterator56.e(err);
			} finally {
				_iterator56.f();
			}
			var best = null;
			var _iterator57 = _createForOfIteratorHelper(quick.sort(function (a, b) {
					return b[0] - a[0];
				}).slice(0, FULL)),
				_step57;
			try {
				for (_iterator57.s(); !(_step57 = _iterator57.n()).done;) {
					var _step57$value = _slicedToArray(_step57.value, 2),
						_h = _step57$value[1];
					var _c10 = line(_h, first);
					if (_c10 && (!first || clear(_c10)) && (!best || _c10.score > best.score)) best = _c10;
				}
			} catch (err) {
				_iterator57.e(err);
			} finally {
				_iterator57.f();
			}
			return best && best.stretch();
		};
		var line = function line(h, first, quick) {
			var th = h.th,
				dy = h.dy,
				v0 = h.v0,
				b = h,
				kp = 0;
			for (var it = 0; it < 4; it++) {
				// 각도, 행 간격, 원근(한쪽으로 갈수록 작아짐) 정밀화
				var M = [[1e-6, 0, 0, 0], [0, .3, 0, 0], [0, 0, 2, 0], [0, 0, 0, 5]],
					y = [0, .3 * dy, 0, 0];
				var _iterator58 = _createForOfIteratorHelper(b.I),
					_step58;
				try {
					for (_iterator58.s(); !(_step58 = _iterator58.n()).done;) {
						var _step58$value = _slicedToArray(_step58.value, 4),
							u = _step58$value[0],
							v = _step58$value[1],
							_k10 = _step58$value[2],
							j = _step58$value[3];
						var w = P[j].s,
							f = [1, _k10, u / dy, _k10 * u / (10 * dy)],
							g = v + v0;
						for (var a = 0; a < 4; a++) {
							y[a] += w * f[a] * g;
							for (var c = 0; c < 4; c++) M[a][c] += w * f[a] * f[c];
						}
					}
				} catch (err) {
					_iterator58.e(err);
				} finally {
					_iterator58.f();
				}
				var _s3 = solve(M, y);
				if (_s3.some(function (z) {
					return !isFinite(z);
				}) || _s3[1] < 6 || _s3[1] > 20) break;
				var nt = th + Math.atan(_s3[2] / dy),
					nk = it ? clamp(_s3[3] / (10 * dy * _s3[1]), -0.035 / _s3[1] * 1.2, .035 / _s3[1] * 1.2) : 0,
					n = band(h.i, nt, _s3[1], _s3[0], true, nk);
				if (!n || n.sc < b.sc - .8) break;
				th = nt;
				dy = _s3[1];
				v0 = _s3[0];
				kp = nk;
				b = n;
			}
			b = refineBand(b, dy);
			if (!b) return null;
			var ss = b.I.map(function (t) {
					return P[t[3]].s;
				}).sort(function (a, c) {
					return c - a;
				}),
				cut = .56 * ss[Math.floor(ss.length * .4)]; // 이 줄의 뚜렷한 점에 비해 한참 흐린 것은 잡음
			{
				var I = b.I.filter(function (t) {
					return P[t[3]].s >= cut;
				});
				if (I.length < 3) return null;
				var _b1 = b,
					tpl = _b1.tpl,
					wt = _b1.wt;
				b = _objectSpread(_objectSpread({}, sum(I, b.Off, dy, wt ? function (j) {
					return Math.max(.1, wt(j));
				} : function (j) {
					return P[j].s;
				})), {}, {
					tpl: tpl,
					wt: wt
				});
			}
			if (first && first.tpl && b.tpl && alike(first.tpl, b.tpl) < -0.1) return null; // 같은 빛 아래의 점이라면 무늬가 비슷해야 한다
			var T = function T(u) {
					return u / (1 + kp * u);
				},
				iT = function iT(t) {
					return t / (1 - kp * t);
				}; // 원근을 편 좌표
			b.I = b.I.map(function (t) {
				return [T(t[0])].concat(_toConsumableArray(t.slice(1)));
			});
			b.Off = b.Off.map(function (t) {
				return [T(t[0])].concat(_toConsumableArray(t.slice(1)));
			});
			b.lo = T(b.lo);
			b.hi = T(b.hi);
			var sh = [];
			var _iterator59 = _createForOfIteratorHelper(b.I),
				_step59;
			try {
				for (_iterator59.s(); !(_step59 = _iterator59.n()).done;) {
					var _a1 = _step59.value;
					var _iterator61 = _createForOfIteratorHelper(b.I),
						_step61;
					try {
						for (_iterator61.s(); !(_step61 = _iterator61.n()).done;) {
							var _c11 = _step61.value;
							if (_c11[2] > _a1[2] && Math.abs(_c11[0] - _a1[0]) < .36 * dy * (_c11[2] - _a1[2])) sh.push((_c11[0] - _a1[0]) / ((_c11[2] - _a1[2]) * dy));
						}
					} catch (err) {
						_iterator61.e(err);
					} finally {
						_iterator61.f();
					}
				}
			} catch (err) {
				_iterator59.e(err);
			} finally {
				_iterator59.f();
			}
			sh.sort(function (a, c) {
				return a - c;
			});
			var shear = sh.length >= 2 ? clamp(sh[sh.length >> 1], -0.3, .3) : 0;
			var X = b.I.map(function (_ref15) {
				var _ref16 = _slicedToArray(_ref15, 4),
					u = _ref16[0],
					k = _ref16[2],
					j = _ref16[3];
				return {
					x: u - shear * k * dy,
					k: k,
					j: j,
					s: P[j].s,
					w: b.wt ? b.wt(j) : P[j].s
				};
			});
			var C = peaks1d(X.map(function (p) {
				return p.x;
			}), X.map(function (p) {
				return p.s;
			}), .13 * dy, .5 * dy).map(function (p) {
				return {
					p: p.p,
					s: 0,
					w: 0
				};
			});
			var _iterator60 = _createForOfIteratorHelper(X),
				_step60;
			try {
				var _loop16 = function _loop16() {
					var p = _step60.value;
					var z = 0;
					C.forEach(function (c, i) {
						if (Math.abs(c.p - p.x) < Math.abs(C[z].p - p.x)) z = i;
					});
					p.c = z;
					C[z].s += p.x * p.s;
					C[z].w += p.s;
				};
				for (_iterator60.s(); !(_step60 = _iterator60.n()).done;) {
					_loop16();
				}
			} catch (err) {
				_iterator60.e(err);
			} finally {
				_iterator60.f();
			}
			var mp = [];
			var z = 0;
			C.forEach(function (c, i) {
				return mp[i] = c.w > 0 ? z++ : -1;
			});
			X.forEach(function (p) {
				return p.c = mp[p.c];
			});
			C = C.filter(function (c) {
				return c.w > 0;
			});
			C.forEach(function (c) {
				return c.p = c.s / c.w;
			});
			if (C.length < 2 || X.length < 3) return null;
			var Off = b.Off.filter(function (t) {
				return t[0] > b.lo && t[0] < b.hi;
			}).map(function (t) {
				return [t[0] - shear * t[3] * dy, t[1], t[2], t[3], t[4]];
			});
			var like = first && {
					dx: first.list[0].dx / dy,
					A: first.list[0].A / dy
				},
				key = [dy.toFixed(2), cut.toFixed(2), like ? like.dx.toFixed(3) + ',' + like.A.toFixed(3) : '', C.map(function (c) {
					return (c.p / dy).toFixed(2) + ':' + c.w.toFixed(2);
				}), X.map(function (p) {
					return p.c + ':' + p.k + ':' + (p.x / dy).toFixed(2) + ':' + p.s.toFixed(2) + ':' + p.w.toFixed(2);
				}), Off.map(function (t) {
					return (t[0] / dy).toFixed(2) + ':' + t[1] + ':' + t[3].toFixed(2) + ':' + t[4].toFixed(2);
				})].join('|'),
				list = memo.get(key + quick) || memo.set(key + quick, fitGrid(C, X, Off, dy, V, like, Math.max(.3, cut), quick)).get(key + quick);
			if (!list.length) return null; // 같은 점 묶음은 다시 맞추지 않는다
			// 줄 양끝에 붙은, 다른 점과 닮지 않은 외톨이 점은 떼어 낸다
			var pur = b.sc / b.raw,
				nr = b.rows.filter(function (v) {
					return v > .3;
				}).length,
				d = X.length,
				fit = Math.exp(-Math.pow(Math.log(dy / 12), 2) / (2 * Math.pow(.28, 2)));
			list[0].cells.length;
			var p = P[h.i],
				k = Math.cos(th),
				s = Math.sin(th),
				inv = function inv(t, r) {
					var U = iT(t + shear * r * dy),
						v = v0 + r * dy * (1 + kp * U);
					return [p.x + U * k - v * s, p.y + U * s + v * k];
				};
			var loc = function loc(x, y) {
				var X = x - p.x,
					Y = y - p.y,
					u = X * k + Y * s,
					v = -X * s + Y * k,
					r = (v - v0) / (dy * (1 + kp * u));
				return [u / (1 + kp * u) - shear * r * dy, r];
			};
			// 원본 명암 대비(주변 9×9 표준편차)를 이 줄 점들의 중앙값으로 나눈 값
			var dev = function dev(x, y) {
				var m = 0,
					q = 0;
				x = Math.round(x);
				y = Math.round(y);
				for (var i = -4; i <= 4; i++) for (var _j3 = -4; _j3 <= 4; _j3++) {
					var _v4 = im.g[clamp(y + i, 0, im.h - 1) * im.w + clamp(x + _j3, 0, im.w - 1)];
					m += _v4;
					q += _v4 * _v4;
				}
				m /= 81;
				return Math.sqrt(Math.max(0, q / 81 - m * m));
			};
			var ref = 1;
			if (im !== null && im !== void 0 && im.g) {
				var e = b.I.map(function (t) {
					return dev(P[t[3]].x, P[t[3]].y);
				}).sort(function (a, c) {
					return a - c;
				});
				ref = e[e.length >> 1] + .5;
			}
			var contrast = function contrast(x, y) {
				return im !== null && im !== void 0 && im.g ? dev(x, y) / ref : 1;
			};
			return {
				loc: loc,
				contrast: contrast,
				tpl: b.tpl,
				th: th,
				dy: dy,
				inv: inv,
				X: X,
				C: C,
				list: list,
				n: d,
				pur: pur,
				reg: list[0].cost / C.length,
				mean: b.raw / d,
				ends: [inv(b.lo, 1), inv(b.hi, 1)],
				js: b.I.map(function (t) {
					return t[3];
				}),
				score: 0,
				rate: function rate() {
					this.reg = this.list[0].cost / C.length;
					this.score = (b.raw * clamp((pur - .4) / .55, 0, 1) - .35 * Math.min(this.list[0].cost, 12) + .5 * this.list[0].voc - (nr < 2 ? 2 : 0) - (d < 4 ? 1 : 0)) * (.5 + .5 * fit);
					return this;
				},
				stretch: function stretch() {
					this.list = fitColumns(C, X, Off, dy, V, like, Math.max(.3, cut), this.list);
					return this.rate();
				}
			}.rate();
		};
		var out = [];
		var clear = function clear(c) {
			return out.every(function (o) {
				// 이미 찾은 줄과 겹치지 않는가
				var k = Math.cos(o.th),
					s = Math.sin(o.th),
					T = function T(_ref17) {
						var _ref18 = _slicedToArray(_ref17, 2),
							x = _ref18[0],
							y = _ref18[1];
						return [(x - o.ends[0][0]) * k + (y - o.ends[0][1]) * s, -(x - o.ends[0][0]) * s + (y - o.ends[0][1]) * k];
					},
					W = (o.ends[1][0] - o.ends[0][0]) * k + (o.ends[1][1] - o.ends[0][1]) * s;
				for (var t = 0; t <= 1.001; t += .25) {
					var _T = T([c.ends[0][0] + (c.ends[1][0] - c.ends[0][0]) * t, c.ends[0][1] + (c.ends[1][1] - c.ends[0][1]) * t]),
						_T2 = _slicedToArray(_T, 2),
						u = _T2[0],
						v = _T2[1];
					if (u > -0.5 * o.dy && u < W + .5 * o.dy && Math.abs(v) < 2.75 * o.dy) return false;
				}
				return true;
			});
		};
		for (var it = 0; it < 12; it++) {
			var c = search(out[0]);
			if (!c || c.score < (out.length ? Math.max(1.8, out[0].score * .2) : 2)) break;
			out.push(c);
			1.6 * c.dy;
			var _iterator62 = _createForOfIteratorHelper(c.js),
				_step62;
			try {
				for (_iterator62.s(); !(_step62 = _iterator62.n()).done;) {
					var j = _step62.value;
					taken[j] = 1;
				}
			} catch (err) {
				_iterator62.e(err);
			} finally {
				_iterator62.f();
			}
		}
		var left = 0,
			loud = 0;
		P.forEach(function (p, j) {
			if (!taken[j]) {
				left += p.s;
				if (p.s > .45) loud++;
			}
		});
		return {
			loud: loud,
			lines: out,
			score: out.reduce(function (s, c, i) {
				return s + c.score * (i ? c.pur > .75 ? .7 : .2 : 1);
			}, 0) - Math.min(4, .012 * left)
		};
	}

	/* 점자라고 믿을 만한 줄인가: 이어진 셀, 깨끗한 줄, 고른 간격. lead = 이미 믿기로 한 첫 줄 */
	function solid(c, loud, lead) {
		var a = c.list[0];
		a.cells.length;
		var known = a.voc >= 2;
		var run = 1,
			best = 1;
		a.cells.forEach(function (q, i) {
			if (i) {
				run = q.blank < 2 ? run + 1 : 1;
				best = Math.max(best, run);
			}
		});
		var beside = false;
		if (lead) {
			// 첫 줄과 크기와 방향이 같고 바로 위아래로 나란한 줄
			var S = c.S || 1,
				T = lead.S || 1,
				e = lead.ends.map(function (p) {
					return [p[0] / T, p[1] / T];
				}),
				q = c.ends.map(function (p) {
					return [p[0] / S, p[1] / S];
				}),
				dy = lead.dy / T,
				k = Math.cos(lead.th),
				s = Math.sin(lead.th),
				m = [(q[0][0] + q[1][0]) / 2 - e[0][0], (q[0][1] + q[1][1]) / 2 - e[0][1]],
				u = m[0] * k + m[1] * s,
				v = Math.abs(-m[0] * s + m[1] * k),
				W = (e[1][0] - e[0][0]) * k + (e[1][1] - e[0][1]) * s;
			beside = Math.abs(c.th - lead.th) < .14 && Math.abs(Math.log(c.dy / S / dy)) < .14 && v < 6.5 * dy && v > 2.6 * dy && u > -2 * dy && u < W + 2 * dy;
		}
		if (best < (known || beside ? 2 : 3)) return false;
		var clean = c.pur > .9 && loud < .8 * c.n && c.n >= 8; // 주변에 헷갈릴 것이 없다
		if (!known && !beside && c.n < 10 && loud > 4 * c.n) return false; // 점 비슷한 것이 온 사방에 있으면 짧은 줄은 우연이다
		if (beside && !known) return c.pur > .74 && c.mean > .36 && c.reg < 1.5 && c.n >= 4;
		return c.pur > (known ? .5 : .68) && c.mean > (known ? .3 : .42) && c.reg < (known ? 1.6 : clean ? 2.4 : .95);
	}
	function recognizeShort(_x1, _x10, _x11, _x12) {
		return _recognizeShort.apply(this, arguments);
	}
	function _recognizeShort() {
		_recognizeShort = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6(g, w, h, o) {
			var V, log, det, used, best, cap, detect, found, linesOf, read, drop, _iterator72, _step72, _loop23, _ret3, _loop21, k, s0, D, _i44, _arr15, t, _iterator73, _step73, _c21, lead, dy0, src, _iterator74, _step74, d, _iterator79, _step79, _loop24, res, sg, pick, x0, y0, x1, y1, _iterator75, _step75, _c20, S, m, _iterator78, _step78, e, cw, ch, sub, y, _loop22, _i45, _arr16, _pick, r, z, f, s1, _k15, done, back, _iterator76, _step76, L, _i46, _arr17, A, _iterator77, _step77, c, _t16, _t17, _t18, _t19;
			return _regenerator().w(function (_context0) {
				while (1) switch (_context0.p = _context0.n) {
					case 0:
						V = o.vocab || [], log = [], det = o.det || makeDetector(g, w, h, o.net), used = [];
						best = null;
						cap = function cap(L) {
							return det.cap(L / det.big);
						}, detect = /*#__PURE__*/function () {
							var _ref29 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5(s, tol) {
								var d;
								return _regenerator().w(function (_context5) {
									while (1) switch (_context5.n) {
										case 0:
											_context5.n = 1;
											return det.at(s, tol);
										case 1:
											d = _context5.v;
											used.push(d);
											return _context5.a(2, d);
									}
								}, _callee5);
							}));
							return function detect(_x27, _x28) {
								return _ref29.apply(this, arguments);
							};
						}();
						found = new Map(), linesOf = function linesOf(d) {
							return found.get(d) || found.set(d, shortLines(d.P, V, d)).get(d);
						}; // 같은 검출 결과는 한 번만 해석한다
						read = function read(d, P, tag) {
							var _f$lines$;
							var f = linesOf(d);
							log.push([+d.s.toFixed(3) + '', P.length, f.lines.length, +f.score.toFixed(1), +(((_f$lines$ = f.lines[0]) === null || _f$lines$ === void 0 ? void 0 : _f$lines$.dy) || 0).toFixed(1)]);
							return f;
						};
						drop = 0;
						_iterator72 = _createForOfIteratorHelper(o.near || [125, 180, 260, 370, 530, 750, 1070, 1520, 2150].map(cap));
						_context0.p = 1;
						_loop23 = /*#__PURE__*/_regenerator().m(function _loop23() {
							var s, d, f;
							return _regenerator().w(function (_context7) {
								while (1) switch (_context7.n) {
									case 0:
										s = _step72.value;
										if (!used.some(function (d) {
											return Math.abs(d.s / s - 1) < .07;
										})) {
											_context7.n = 1;
											break;
										}
										return _context7.a(2, 0);
									case 1:
										_context7.n = 2;
										return detect(s);
									case 2:
										d = _context7.v;
										f = read(d, d.P);
										drop++;
										if (f.lines.length && (!best || f.score > best.f.score)) {
											best = {
												f: f,
												s: d.s
											};
											drop = 0;
										}
										if (!(best && best.f.score > 8 && drop >= 2)) {
											_context7.n = 3;
											break;
										}
										return _context7.a(2, 1);
									case 3:
										return _context7.a(2);
								}
							}, _loop23);
						});
						_iterator72.s();
					case 2:
						if ((_step72 = _iterator72.n()).done) {
							_context0.n = 6;
							break;
						}
						return _context0.d(_regeneratorValues(_loop23()), 3);
					case 3:
						_ret3 = _context0.v;
						if (!(_ret3 === 0)) {
							_context0.n = 4;
							break;
						}
						return _context0.a(3, 5);
					case 4:
						if (!(_ret3 === 1)) {
							_context0.n = 5;
							break;
						}
						return _context0.a(3, 6);
					case 5:
						_context0.n = 2;
						break;
					case 6:
						_context0.n = 8;
						break;
					case 7:
						_context0.p = 7;
						_t16 = _context0.v;
						_iterator72.e(_t16);
					case 8:
						_context0.p = 8;
						_iterator72.f();
						return _context0.f(8);
					case 9:
						if (best) {
							_context0.n = 10;
							break;
						}
						return _context0.a(2, {
							lines: [],
							mode: 'photo',
							score: 0,
							quality: 0,
							short: true,
							dbg: {
								log: log
							}
						});
					case 10:
						_loop21 = /*#__PURE__*/_regenerator().m(function _loop21() {
							var s, d, f;
							return _regenerator().w(function (_context8) {
								while (1) switch (_context8.n) {
									case 0:
										s = best.s * 12 / best.f.lines[0].dy;
										if (!used.some(function (d) {
											return Math.abs(d.s / s - 1) < .07;
										})) {
											_context8.n = 1;
											break;
										}
										return _context8.a(2, 1);
									case 1:
										_context8.n = 2;
										return detect(Math.min(s, cap(1e9)));
									case 2:
										d = _context8.v;
										f = read(d, d.P);
										if (f.lines.length && f.score > best.f.score) best = {
											f: f,
											s: d.s
										};
									case 3:
										return _context8.a(2);
								}
							}, _loop21);
						});
						k = 0;
					case 11:
						if (!(k < 2)) {
							_context0.n = 14;
							break;
						}
						return _context0.d(_regeneratorValues(_loop21()), 12);
					case 12:
						if (!_context0.v) {
							_context0.n = 13;
							break;
						}
						return _context0.a(3, 14);
					case 13:
						k++;
						_context0.n = 11;
						break;
					case 14:
						// 격자가 정해졌으니 각 칸을 세 배율(점 간격 9.6, 12, 15 픽셀)에서 다시 본다
						s0 = best.s / best.f.lines[0].dy, D = [];
						_i44 = 0, _arr15 = [12, 9.6, 15];
					case 15:
						if (!(_i44 < _arr15.length)) {
							_context0.n = 18;
							break;
						}
						t = _arr15[_i44];
						_t17 = D;
						_context0.n = 16;
						return detect(Math.min(s0 * t, cap(1e9)), .08);
					case 16:
						_t17.push.call(_t17, _context0.v);
					case 17:
						_i44++;
						_context0.n = 15;
						break;
					case 18:
						best.views = _toConsumableArray(new Set([].concat(_toConsumableArray(D), _toConsumableArray(det.runs.filter(function (d) {
							var q = d.s / s0;
							return q > 8.6 && q < 17.5;
						}))))).slice(0, 6);
						// 다른 배율에서만 보인 줄 보태기: 첫 줄과 크기와 방향이 같고 겹치지 않아야 한다
						_iterator73 = _createForOfIteratorHelper(best.f.lines);
						try {
							for (_iterator73.s(); !(_step73 = _iterator73.n()).done;) {
								_c21 = _step73.value;
								_c21.S = best.s;
							}
						} catch (err) {
							_iterator73.e(err);
						} finally {
							_iterator73.f();
						}
						lead = best.f.lines[0];
						best.f.lines = best.f.lines.filter(function (c, i) {
							return !i || solid(c, best.f.loud, lead);
						});
						dy0 = lead.dy / lead.S, src = function src(c) {
							return c.ends.map(function (e) {
								return [(e[0] + .5) / c.S, (e[1] + .5) / c.S];
							});
						};
						_iterator74 = _createForOfIteratorHelper(best.views);
						_context0.p = 19;
						_iterator74.s();
					case 20:
						if ((_step74 = _iterator74.n()).done) {
							_context0.n = 29;
							break;
						}
						d = _step74.value;
						if (!(d.s !== best.s)) {
							_context0.n = 28;
							break;
						}
						_iterator79 = _createForOfIteratorHelper(linesOf(d).lines);
						_context0.p = 21;
						_loop24 = /*#__PURE__*/_regenerator().m(function _loop24() {
							var c, _src, _src2, a, b;
							return _regenerator().w(function (_context9) {
								while (1) switch (_context9.n) {
									case 0:
										c = _step79.value;
										c.S = d.s;
										if (!(Math.abs(Math.log(c.dy / c.S / dy0)) > .15 || Math.abs(c.th - lead.th) > .25 || !solid(c, 0, lead))) {
											_context9.n = 1;
											break;
										}
										return _context9.a(2, 1);
									case 1:
										_src = src(c), _src2 = _slicedToArray(_src, 2), a = _src2[0], b = _src2[1];
										if (best.f.lines.every(function (q) {
											var _src3 = src(q),
												_src4 = _slicedToArray(_src3, 2),
												e = _src4[0],
												g = _src4[1],
												k = Math.cos(q.th),
												s = Math.sin(q.th),
												W = (g[0] - e[0]) * k + (g[1] - e[1]) * s;
											for (var _t15 = 0; _t15 <= 1.001; _t15 += .25) {
												var x = a[0] + (b[0] - a[0]) * _t15 - e[0],
													_y8 = a[1] + (b[1] - a[1]) * _t15 - e[1],
													u = x * k + _y8 * s,
													v = -x * s + _y8 * k;
												if (u > -dy0 && u < W + dy0 && Math.abs(v) < 2.75 * dy0) return false;
											}
											return true;
										})) best.f.lines.push(c);
									case 2:
										return _context9.a(2);
								}
							}, _loop24);
						});
						_iterator79.s();
					case 22:
						if ((_step79 = _iterator79.n()).done) {
							_context0.n = 25;
							break;
						}
						return _context0.d(_regeneratorValues(_loop24()), 23);
					case 23:
						if (!_context0.v) {
							_context0.n = 24;
							break;
						}
						return _context0.a(3, 24);
					case 24:
						_context0.n = 22;
						break;
					case 25:
						_context0.n = 27;
						break;
					case 26:
						_context0.p = 26;
						_t18 = _context0.v;
						_iterator79.e(_t18);
					case 27:
						_context0.p = 27;
						_iterator79.f();
						return _context0.f(27);
					case 28:
						_context0.n = 20;
						break;
					case 29:
						_context0.n = 31;
						break;
					case 30:
						_context0.p = 30;
						_t19 = _context0.v;
						_iterator74.e(_t19);
					case 31:
						_context0.p = 31;
						_iterator74.f();
						return _context0.f(31);
					case 32:
						res = shortResult(best, {
							log: log
						}, .5), sg = lead.list[0].sig;
						/* 점이 납작하게 찍힌 사진: 검출기가 점 하나를 둘로 보거나 놓치므로, 세로 배율을 바꿔 점을 둥글게 만든 뒤 다시 읽는다 */
						if (!(sg && !o.stretched && det.g && !(res.lines.length && res.reg < .3))) {
							_context0.n = 37;
							break;
						}
						// 이미 잘 맞으면 그대로
						/* 점이 둘로 잡히면 방향을 거꾸로 추정할 수 있어 역수 배율도 해 본다 */
						pick = null; // 찾은 줄들 둘레만 잘라 본다
						x0 = w, y0 = h, x1 = 0, y1 = 0;
						_iterator75 = _createForOfIteratorHelper(best.f.lines);
						try {
							for (_iterator75.s(); !(_step75 = _iterator75.n()).done;) {
								_c20 = _step75.value;
								S = _c20.S || best.s, m = 4.5 * _c20.dy / S;
								_iterator78 = _createForOfIteratorHelper(_c20.ends);
								try {
									for (_iterator78.s(); !(_step78 = _iterator78.n()).done;) {
										e = _step78.value;
										x0 = Math.min(x0, e[0] / S - 1.5 * m);
										x1 = Math.max(x1, e[0] / S + 1.5 * m);
										y0 = Math.min(y0, e[1] / S - m);
										y1 = Math.max(y1, e[1] / S + m);
									}
								} catch (err) {
									_iterator78.e(err);
								} finally {
									_iterator78.f();
								}
							}
						} catch (err) {
							_iterator75.e(err);
						} finally {
							_iterator75.f();
						}
						x0 = Math.max(0, Math.floor(x0));
						y0 = Math.max(0, Math.floor(y0));
						x1 = Math.min(w, Math.ceil(x1));
						y1 = Math.min(h, Math.ceil(y1));
						cw = x1 - x0, ch = y1 - y0, sub = new Float32Array(cw * ch);
						for (y = 0; y < ch; y++) sub.set(det.g.subarray((y + y0) * w + x0, (y + y0) * w + x1), y * cw);
						_loop22 = /*#__PURE__*/_regenerator().m(function _loop22() {
							var f, z, dz, s1, r;
							return _regenerator().w(function (_context6) {
								while (1) switch (_context6.n) {
									case 0:
										f = _arr16[_i45];
										if (!(pick && pick.r.reg < .5)) {
											_context6.n = 1;
											break;
										}
										return _context6.a(2, 1);
									case 1:
										// 첫 방향으로 충분하면 반대는 건너뛴다
										z = resize(sub, cw, ch, 1, f), dz = makeDetector(z.g, z.w, z.h, o.net, o.progress), s1 = Math.min(dz.cap(1e9), 12 * lead.S / (lead.dy * f));
										_context6.n = 2;
										return recognizeShort(null, z.w, z.h, _objectSpread(_objectSpread({}, o), {}, {
											stretched: f,
											near: [s1, s1 * .8, s1 * 1.25].map(function (v) {
												return Math.min(v, dz.cap(1e9));
											}),
											det: dz
										}));
									case 2:
										r = _context6.v;
										if (r.lines.length && (!pick || r.reg < pick.r.reg)) pick = {
											r: r,
											z: z,
											f: f,
											s1: s1
										}; // 격자에 더 잘 맞는 쪽
									case 3:
										return _context6.a(2);
								}
							}, _loop22);
						});
						_i45 = 0, _arr16 = [sg, 1 / sg];
					case 33:
						if (!(_i45 < _arr16.length)) {
							_context0.n = 36;
							break;
						}
						return _context0.d(_regeneratorValues(_loop22()), 34);
					case 34:
						if (!_context0.v) {
							_context0.n = 35;
							break;
						}
						return _context0.a(3, 36);
					case 35:
						_i45++;
						_context0.n = 33;
						break;
					case 36:
						if (!(pick && (!res.lines.length || pick.r.reg < res.reg - .08))) {
							_context0.n = 37;
							break;
						}
						_pick = pick, r = _pick.r, z = _pick.z, f = _pick.f, s1 = _pick.s1, _k15 = ch / z.h, done = new Set(), back = function back(p) {
							return [p[0] + x0, (p[1] + .5) * _k15 - .5 + y0];
						};
						_iterator76 = _createForOfIteratorHelper(r.lines);
						try {
							for (_iterator76.s(); !(_step76 = _iterator76.n()).done;) {
								L = _step76.value;
								for (_i46 = 0, _arr17 = [L.cells].concat(_toConsumableArray(L.alts || [])); _i46 < _arr17.length; _i46++) {
									A = _arr17[_i46];
									_iterator77 = _createForOfIteratorHelper(A);
									try {
										for (_iterator77.s(); !(_step77 = _iterator77.n()).done;) {
											c = _step77.value;
											if (!done.has(c)) {
												done.add(c);
												c.pos = c.pos.map(back);
												c.quad = c.quad.map(back);
											}
										}
									} catch (err) {
										_iterator77.e(err);
									} finally {
										_iterator77.f();
									}
								}
							}
						} catch (err) {
							_iterator76.e(err);
						} finally {
							_iterator76.f();
						}
						r.pitch *= _k15;
						r.dbg.stretch = [f, +lead.S.toFixed(3), +lead.dy.toFixed(1), +s1.toFixed(3)];
						r.dbg.first = log;
						r.dbg.before = +res.reg.toFixed(2);
						return _context0.a(2, r);
					case 37:
						return _context0.a(2, res);
				}
			}, _callee6, null, [[21, 26, 27, 28], [19, 30, 31, 32], [1, 7, 8, 9]]);
		}));
		return _recognizeShort.apply(this, arguments);
	}
	/* 여러 배율의 점 목록을 격자 칸에 배정해 점형을 확정한다.
		 칸 값(상위 두 배율 평균 ÷ 그 줄 점들의 중앙값)은 실측에서 진짜 점 99.5%가 0.71 이상, 빈 칸 99.5%가 0.41 이하였다 */
	function recheck(c, a, views, S) {
		var n = a.cells.length,
			gapAt = [],
			idx = [],
			os = [a.cells[0].o - a.A];
		a.cells.forEach(function (q, i) {
			if (i && q.blank && q.blank < 3) {
				var p = a.cells[i - 1].o,
					st = (q.o - p) / (q.blank + 1);
				for (var j = 1; j <= q.blank; j++) {
					gapAt.push([i, j, os.length]);
					os.push(p + st * j);
				}
			}
			idx.push(os.length);
			os.push(q.o);
		});
		os.push(a.cells[n - 1].o + a.A);
		var far = os.length;
		var val = os.map(function () {
			return Array.from({
				length: 6
			}, function () {
				return views.map(function () {
					return 0;
				});
			});
		});
		views.forEach(function (d, q) {
			var _iterator63 = _createForOfIteratorHelper(d.P),
				_step63;
			try {
				for (_iterator63.s(); !(_step63 = _iterator63.n()).done;) {
					var p = _step63.value;
					var _c$loc = c.loc((p.x + .5) * S / d.s - .5, (p.y + .5) * S / d.s - .5),
						_c$loc2 = _slicedToArray(_c$loc, 2),
						u = _c$loc2[0],
						r = _c$loc2[1];
					if (!(r > -0.5 && r < 2.5)) continue;
					var b = null,
						bd = .43;
					for (var i = 0; i < os.length; i++) for (var k = 0; k < 6; k++) {
						var e = Math.hypot((u - os[i] - (k / 3 | 0) * a.dx) / c.dy, r - k % 3);
						if (e < bd) {
							bd = e;
							b = val[i][k];
						}
					}
					if (b) b[q] = Math.max(b[q], p.s);
				}
			} catch (err) {
				_iterator63.e(err);
			} finally {
				_iterator63.f();
			}
		});
		var V = val.map(function (c) {
				return c.map(function (v) {
					var _z$;
					var z = v.slice().sort(function (a, b) {
						return b - a;
					});
					return (z[0] + ((_z$ = z[1]) !== null && _z$ !== void 0 ? _z$ : z[0])) / 2;
				});
			}),
			on = [];
		a.cells.forEach(function (q, i) {
			for (var k = 0; k < 6; k++) if (q.m >> k & 1) on.push(V[idx[i]][k]);
		});
		on.sort(function (x, y) {
			return x - y;
		});
		var ink = function ink(i, k) {
			var p = c.inv(os[i] + (k / 3 | 0) * a.dx, k % 3);
			return c.contrast(p[0], p[1]);
		}; // 같은 재질이면 점의 명암 대비도 비슷하다
		var same = function same(o, m) {
			var t = 0,
				n = 0;
			for (var k = 0; k < 6; k++) if (m >> k & 1) {
				var p = c.inv(o + (k / 3 | 0) * a.dx, k % 3);
				t += c.contrast(p[0], p[1]);
				n++;
			}
			return t / n;
		};
		var med = on[on.length >> 1];
		if (!(med > .3)) return a;
		var flips = 0;
		var read = function read(i, was) {
			var m = 0,
				soft = 0;
			for (var k = 0; k < 6; k++) {
				var v = V[i][k] / med,
					w = was >> k & 1,
					is = v > .75 || v > (w ? .6 : .64) && ink(i, k) > .5;
				if (is) m |= 1 << k;
				if (is !== !!w) flips++;
				if (v > .52 && v < .7) soft = 1;
			}
			return [m, soft];
		};
		var cells = a.cells.map(function (q, i) {
			var _read = read(idx[i], q.m),
				_read2 = _slicedToArray(_read, 2),
				m = _read2[0],
				soft = _read2[1];
			return _objectSpread(_objectSpread({}, q), {}, {
				m: m || q.m,
				soft: soft || !m
			});
		});
		if (flips > on.length * .34) return a;
		// 빈칸으로 본 자리나 줄 끝에 바로 붙은 셀을 놓쳤으면 보탠다
		var L = read(0, 0),
			R = read(os.length - 1, 0);
		var ok = function ok(o, m) {
			if (!m) return false;
			var t = same(o, m);
			return t > .55 && t < 1.45;
		};
		var _iterator64 = _createForOfIteratorHelper(gapAt.slice().reverse()),
			_step64;
		try {
			for (_iterator64.s(); !(_step64 = _iterator64.n()).done;) {
				var _step64$value = _slicedToArray(_step64.value, 3),
					i = _step64$value[0],
					j = _step64$value[1],
					_k11 = _step64$value[2];
				var _t10 = read(_k11, 0);
				if (ok(os[_k11], _t10[0])) {
					var at = cells.indexOf(cells[i]);
					cells.splice(at, 0, {
						m: _t10[0],
						blank: j - 1,
						o: os[_k11],
						soft: _t10[1]
					});
					cells[at + 1] = _objectSpread(_objectSpread({}, cells[at + 1]), {}, {
						blank: cells[at + 1].blank - j
					});
				}
			}
		} catch (err) {
			_iterator64.e(err);
		} finally {
			_iterator64.f();
		}
		var Ri = far - 1;
		if (ok(os[Ri], R[0])) cells.push({
			m: R[0],
			blank: 0,
			o: os[Ri],
			soft: R[1]
		});
		if (ok(os[0], L[0])) {
			cells[0] = _objectSpread(_objectSpread({}, cells[0]), {}, {
				blank: 0
			});
			cells.unshift({
				m: L[0],
				blank: 0,
				o: os[0],
				soft: L[1]
			});
		}
		/* 줄 바깥으로 이어지는 낱말: 빛이 달라 검출이 약해도 같은 줄의 격자 자리에 있고 명암 대비가 비슷하면 셀로 본다.
			 셀 하나씩 바깥으로 걸어가며 그 자리에서 조금씩 밀어 가장 잘 맞는 곳을 찾는다. 빈 칸이 둘 이어지면 멈춘다. 줄과 빈칸 하나를 두고 빈틈없이 이어지는 두 셀 이상, 점 다섯 개 이상의 낱말만 받는다 */
		var lo = a.cells[0].o - 8.5 * a.A,
			hi = a.cells[n - 1].o + 8.5 * a.A,
			pts = views.map(function (d) {
				return d.P.map(function (p) {
					var _c$loc3 = c.loc((p.x + .5) * S / d.s - .5, (p.y + .5) * S / d.s - .5),
						_c$loc4 = _slicedToArray(_c$loc3, 2),
						u = _c$loc4[0],
						r = _c$loc4[1];
					return [u, r, p.s];
				}).filter(function (_ref19) {
					var _ref20 = _slicedToArray(_ref19, 2),
						u = _ref20[0],
						r = _ref20[1];
					return u > lo && u < hi && r > -0.5 && r < 2.5;
				});
			});
		var need = Math.ceil(.75 * views.length); // 여러 배율에서 거듭 잡힌 점만 (반사 얼룩은 몇 배율에서만 잡힌다)
		var cellAt = function cellAt(o) {
			var v = [];
			var _loop17 = function _loop17() {
				var _best$;
				var x = o + (k / 3 | 0) * a.dx,
					y = k % 3;
				var hits = 0;
				var best = pts.map(function (P) {
					var m = 0;
					var _iterator65 = _createForOfIteratorHelper(P),
						_step65;
					try {
						for (_iterator65.s(); !(_step65 = _iterator65.n()).done;) {
							var _step65$value = _slicedToArray(_step65.value, 3),
								u = _step65$value[0],
								r = _step65$value[1],
								s = _step65$value[2];
							if (s > m && Math.hypot((u - x) / c.dy, r - y) < .36) m = s;
						}
					} catch (err) {
						_iterator65.e(err);
					} finally {
						_iterator65.f();
					}
					if (m > .15) hits++;
					return m;
				}).sort(function (p, q) {
					return q - p;
				});
				v.push(hits >= need ? (best[0] + ((_best$ = best[1]) !== null && _best$ !== void 0 ? _best$ : best[0])) / 2 / med : 0);
			};
			for (var k = 0; k < 6; k++) {
				_loop17();
			}
			return v;
		};
		var inkAt = function inkAt(o, k) {
			var p = c.inv(o + (k / 3 | 0) * a.dx, k % 3);
			return c.contrast(p[0], p[1]);
		};
		var faint = function faint(o) {
			var v = cellAt(o);
			var m = 0,
				top = 0,
				sum = 0;
			for (var k = 0; k < 6; k++) if (v[k] > .38 && inkAt(o, k) > .5) {
				m |= 1 << k;
				top = Math.max(top, v[k]);
				sum += v[k];
			}
			return top > .55 && ok(o, m) ? [m, sum] : [0, 0];
		};
		for (var _i34 = 0, _arr10 = [0, 1]; _i34 < _arr10.length; _i34++) {
			var side = _arr10[_i34];
			var dir = side ? 1 : -1,
				add = [];
			var o = (side ? cells[cells.length - 1] : cells[0]).o,
				miss = 0,
				dots = 0;
			for (var k = 1; k <= 8 && miss < 2; k++) {
				var best = null;
				for (var t = -0.2; t <= .201; t += .05) {
					var q = o + dir * (1 + t) * a.A,
						_faint = faint(q),
						_faint2 = _slicedToArray(_faint, 2),
						m = _faint2[0],
						sum = _faint2[1],
						sc = sum - 4 * Math.abs(t);
					if (m && (!best || sc > best.sc)) best = {
						q: q,
						m: m,
						sc: sc
					};
				} // 많이 밀수록 감점
				if (best) {
					add.push({
						m: best.m,
						o: best.q,
						gap: miss
					});
					o = best.q;
					miss = 0;
					for (var b = best.m; b; b &= b - 1) dots++;
				} else {
					o += dir * a.A;
					miss++;
				}
			}
			if (dots < 5 || add.length < 2 || add[0].gap !== 1 || add.some(function (q, i) {
				return i && q.gap;
			})) continue; // 빈칸 하나 뒤에 빈틈없이 이어지는 낱말만
			if (side) {
				var _iterator66 = _createForOfIteratorHelper(add),
					_step66;
				try {
					for (_iterator66.s(); !(_step66 = _iterator66.n()).done;) {
						var _q3 = _step66.value;
						cells.push({
							m: _q3.m,
							blank: _q3.gap,
							o: _q3.o,
							soft: 1
						});
					}
				} catch (err) {
					_iterator66.e(err);
				} finally {
					_iterator66.f();
				}
			} else {
				cells[0] = _objectSpread(_objectSpread({}, cells[0]), {}, {
					blank: add[0].gap
				});
				for (var _q4 = 0; _q4 < add.length; _q4++) cells.unshift({
					m: add[_q4].m,
					blank: _q4 + 1 < add.length ? add[_q4 + 1].gap : 0,
					o: add[_q4].o,
					soft: 1
				});
			}
		}
		return _objectSpread(_objectSpread({}, a), {}, {
			cells: cells
		});
	}

	/* 같은 셀이나 2~3셀 묶음이 8셀 넘게 되풀이되는 줄은 글이 아니라 무늬다 (점자 단말기의 핀, 구멍 뚫린 판 등) */
	function texture(cells) {
		var m = cells.map(function (c) {
			return c.blank ? -1 : c.mask;
		});
		for (var p = 1; p <= 3; p++) {
			var _run = 0;
			for (var i = p; i < m.length; i++) {
				_run = m[i] >= 0 && m[i] === m[i - p] ? _run + 1 : 0;
				if (_run + p >= 8) return true;
			}
		}
		return false;
	}
	function shortResult(best, dbg, half, manual) {
		var S0 = best.s;
		var _iterator67 = _createForOfIteratorHelper(best.f.lines),
			_step67;
		try {
			for (_iterator67.s(); !(_step67 = _iterator67.n()).done;) {
				var _c$S;
				var c = _step67.value;
				(_c$S = c.S) !== null && _c$S !== void 0 ? _c$S : c.S = S0;
			}
		} catch (err) {
			_iterator67.e(err);
		} finally {
			_iterator67.f();
		}
		var sc = best.f.lines.map(function (c) {
			return [+c.score.toFixed(1), c.n, 'pur' + c.pur.toFixed(2), 'reg' + c.reg.toFixed(2), 'm' + c.mean.toFixed(2), +(c.th * 57.3).toFixed(0), +c.dy.toFixed(1), c.C.map(function (k) {
				return (k.p / c.dy).toFixed(2);
			}).join(',')].concat(_toConsumableArray(c.list.slice(0, 4).map(function (a) {
				return a.cells.map(function (q) {
					return "\u2800".repeat(q.blank) + String.fromCharCode(0x2800 + q.m);
				}).join('') + ' ' + a.rank.toFixed(1) + ' c' + a.cost.toFixed(1) + ' dx' + (a.dx / c.dy).toFixed(2) + ' A' + (a.A / c.dy).toFixed(2);
			})));
		});
		var at = function at(S) {
				return function (t) {
					return [(t[0] + half) / S, (t[1] + half) / S];
				};
			},
			lead = best.f.lines[0],
			ok0 = manual || solid(lead, best.f.loud),
			keep = best.f.lines.filter(function (c, i) {
				return manual || (i ? solid(c, best.f.loud, ok0 ? lead : null) : ok0);
			});
		var conv = function conv(c, a) {
			var back = at(c.S); // 해석 하나 → 셀 목록 (quad: 줄 기울기를 따르는 셀 테두리)
			var mx = Math.min((a.A - a.dx) / 2 * .94, .6 * c.dy),
				cells = a.cells.map(function (_ref21) {
					var m = _ref21.m,
						blank = _ref21.blank,
						o = _ref21.o,
						soft = _ref21.soft;
					var pos = [];
					var _loop18 = function _loop18(b) {
						var r = b / 3 | 0,
							q = c.X.find(function (p) {
								return p.k === b % 3 && m >> b & 1 && Math.abs(c.C[p.c].p - o - r * a.dx) < .4 * a.dx;
							});
						pos.push(back(c.inv(q ? c.C[q.c].p : o + r * a.dx, b % 3)));
					};
					for (var b = 0; b < 6; b++) {
						_loop18(b);
					}
					return {
						mask: m,
						blank: blank,
						pos: pos,
						conf: soft ? .2 : 1,
						quad: [[-mx, -0.55], [a.dx + mx, -0.55], [a.dx + mx, 2.55], [-mx, 2.55]].map(function (_ref22) {
							var _ref23 = _slicedToArray(_ref22, 2),
								u = _ref23[0],
								r = _ref23[1];
							return back(c.inv(o + u, r));
						})
					};
				});
			if (!a.turn) return cells;
			var n = cells.length;
			return cells.map(function (_, i) {
				var z = cells[n - 1 - i];
				return _objectSpread(_objectSpread({}, z), {}, {
					mask: flip6(z.mask),
					blank: i ? cells[n - i].blank : 0,
					pos: z.pos.slice().reverse()
				});
			});
		};
		var raw = keep.map(function (c) {
			var alts = c.list.filter(function (a) {
					return a.rank > c.list[0].rank - 7 || a.cost < c.list[0].cost + 3.5;
				}).slice(0, 5).map(function (a) {
					return conv(c, best.views ? recheck(c, a, best.views, c.S) : a);
				}).filter(function (A, i, all) {
					var k = function k(B) {
						return B.map(function (q) {
							return q.blank + '.' + q.mask;
						}).join();
					};
					return all.findIndex(function (B) {
						return k(B) === k(A);
					}) === i;
				}),
				m = c.ends[0].map(function (v, i) {
					return (v + c.ends[1][i]) / 2;
				});
			return {
				cells: alts[0],
				alts: alts,
				y: m[1] / c.S,
				x: m[0] / c.S,
				dy: c.dy / c.S,
				c: c,
				A: c.list[0].A / c.S,
				turn: c.list[0].turn
			};
		}).sort(function (a, b) {
			return Math.abs(a.y - b.y) < 1.2 * a.dy ? a.x - b.x : a.y - b.y;
		});
		var L = [];
		var _iterator68 = _createForOfIteratorHelper(raw),
			_step68;
		try {
			var _loop19 = function _loop19() {
				var q = _step68.value;
				// 띄어쓰기로 갈라진 같은 줄 합치기
				var p = L[L.length - 1];
				if (p && !p.turn && !q.turn && Math.abs(p.c.th - q.c.th) < .14) {
					var a = p.cells[p.cells.length - 1].quad[0],
						b = q.cells[0].quad[0],
						k = Math.cos(p.c.th),
						s = Math.sin(p.c.th),
						x = b[0] - a[0],
						y = b[1] - a[1],
						u = x * k + y * s,
						v = -x * s + y * k;
					// 멀리 떨어진 조각(화살표 등)은 빈칸 하나로 잇는다
					if (Math.abs(v) < .45 * p.dy && u > 1.5 * p.A && u < 16 * p.A) {
						var bl = u > 5.5 * p.A ? 1 : Math.max(1, Math.round(u / p.A - 1)),
							j = function j(l, r) {
								return l.concat(r.map(function (c, i) {
									return i ? c : _objectSpread(_objectSpread({}, c), {}, {
										blank: bl
									});
								}));
							};
						p.alts = [j(p.alts[0], q.alts[0])].concat(_toConsumableArray(p.alts.slice(1).map(function (a) {
							return j(a, q.alts[0]);
						})), _toConsumableArray(q.alts.slice(1).map(function (b) {
							return j(p.alts[0], b);
						}))).slice(0, 6);
						p.cells = p.alts[0];
						return 1; // continue
					}
				}
				L.push(q);
			};
			for (_iterator68.s(); !(_step68 = _iterator68.n()).done;) {
				if (_loop19()) continue;
			}
		} catch (err) {
			_iterator68.e(err);
		} finally {
			_iterator68.f();
		}
		var T = L.filter(function (q) {
			return manual || !texture(q.cells);
		});
		if (T.length < L.length && T.length) _callSpread(L.splice, L, [0, L.length].concat(_toConsumableArray(T)));
		return {
			lines: L.map(function (_ref24) {
				var cells = _ref24.cells,
					alts = _ref24.alts;
				return {
					cells: cells,
					alts: alts
				};
			}),
			weak: !keep.length && best.f.lines.length > 0,
			dots8: false,
			guides: false,
			short: true,
			pitch: best.f.lines[0].dy / best.f.lines[0].S,
			mode: 'photo',
			score: best.f.score,
			reg: best.f.lines[0].reg,
			quality: .7,
			dbg: _objectSpread(_objectSpread({}, dbg), {}, {
				loud: best.f.loud,
				np: best.f.np,
				sc: sc
			})
		};
	}

	/* 학습된 가중치(16비트 정수)와 wasm 바이너리. 학습 자료: Angelina Braille Images Dataset (CC BY 4.0) + 합성 */
	var MODEL = {
		"ch": 32,
		"dil": [1, 2, 3, 2, 1],
		"scales": [2.7536287234397605e-05, 2.5047222152352333e-05, 2.9304488634807058e-05, 2.9085933419992216e-05, 2.1868139810976572e-05, 3.314926289021969e-05, 3.639383794507012e-05, 4.865895607508719e-05, 2.9797312890877947e-05, 3.292645124020055e-05, 8.108079055091366e-05, 3.650435246527195e-05, 3.2173815270652995e-05, 8.884018461685628e-05, 3.609530904213898e-05, 2.5672568881418556e-05, 0.00018902335432358086, 3.457344064372592e-05, 6.552003469550982e-06, 3.236535485484637e-05, 3.332557753310539e-05, 1.0702578947530128e-05, 7.490857387892902e-05],
		"data": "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"
	};
	var WASM = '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';

	/* 점 검출망: 순수 JavaScript (마지막 예비) */
	function runNet(N, g, w, h) {
		var C = N.ch,
			W = w + 1 >> 1,
			H = h + 1 >> 1,
			n = W * H;
		var X = new Float32Array(C * n),
			Y = new Float32Array(C * n);
		for (var c = 0; c < C; c++) {
			// 5×5, 보폭 2
			var k = N.c1.subarray(c * 25, c * 25 + 25),
				b = N.b1[c],
				o = c * n;
			for (var y = 0; y < H; y++) for (var x = 0; x < W; x++) {
				var s = b;
				var cy = y * 2,
					cx = x * 2;
				if (cy > 1 && cx > 1 && cy < h - 2 && cx < w - 2) {
					var q = (cy - 2) * w + cx - 2,
						z = 0;
					for (var a = 0; a < 5; a++, q += w, z += 5) s += k[z] * g[q] + k[z + 1] * g[q + 1] + k[z + 2] * g[q + 2] + k[z + 3] * g[q + 3] + k[z + 4] * g[q + 4];
				} else for (var _a10 = 0; _a10 < 5; _a10++) for (var e = 0; e < 5; e++) {
					var yy = cy + _a10 - 2,
						xx = cx + e - 2;
					if (yy >= 0 && xx >= 0 && yy < h && xx < w) s += k[_a10 * 5 + e] * g[yy * w + xx];
				}
				X[o + y * W + x] = s > 0 ? s : 0;
			}
		}
		var D = new Float32Array(C * W),
			acc = new Float32Array(W);
		N.blocks.forEach(function (B, bi) {
			var d = B.d;
			for (var _y7 = 0; _y7 < H; _y7++) {
				D.fill(0);
				for (var _c12 = 0; _c12 < C; _c12++) {
					var _o = _c12 * n,
						t = _c12 * W;
					for (var _a11 = 0; _a11 < 3; _a11++) {
						var _yy = _y7 + (_a11 - 1) * d;
						if (_yy < 0 || _yy >= H) continue;
						var r = _o + _yy * W,
							k0 = B.dw[_c12 * 9 + _a11 * 3],
							k1 = B.dw[_c12 * 9 + _a11 * 3 + 1],
							k2 = B.dw[_c12 * 9 + _a11 * 3 + 2];
						for (var _x13 = 0; _x13 < d; _x13++) D[t + _x13] += k1 * X[r + _x13] + k2 * X[r + _x13 + d];
						for (var _x14 = d; _x14 < W - d; _x14++) D[t + _x14] += k0 * X[r + _x14 - d] + k1 * X[r + _x14] + k2 * X[r + _x14 + d];
						for (var _x15 = W - d; _x15 < W; _x15++) D[t + _x15] += k0 * X[r + _x15 - d] + k1 * X[r + _x15];
					}
				}
				for (var _c13 = 0; _c13 < C; _c13++) {
					acc.fill(B.b[_c13]);
					var K = _c13 * C;
					for (var i = 0; i < C; i += 4) {
						var _a12 = B.pw[K + i],
							_b10 = B.pw[K + i + 1],
							_e2 = B.pw[K + i + 2],
							f = B.pw[K + i + 3],
							p = i * W,
							_q5 = p + W,
							_r8 = _q5 + W,
							_s4 = _r8 + W;
						for (var _x16 = 0; _x16 < W; _x16++) acc[_x16] += _a12 * D[p + _x16] + _b10 * D[_q5 + _x16] + _e2 * D[_r8 + _x16] + f * D[_s4 + _x16];
					}
					var _o2 = _c13 * n + _y7 * W;
					for (var _x17 = 0; _x17 < W; _x17++) {
						var v = acc[_x17] + X[_o2 + _x17];
						Y[_o2 + _x17] = v > 0 ? v : 0;
					}
				}
			}
			var _ref25 = [Y, X];
			X = _ref25[0];
			Y = _ref25[1];
			if (bi === 1) {
				// 화면 전체의 조명 방향 같은 전역 정보
				var m = new Float32Array(C),
					_z3 = new Float32Array(C);
				for (var _c14 = 0; _c14 < C; _c14++) {
					var _s5 = 0;
					for (var _i35 = _c14 * n; _i35 < _c14 * n + n; _i35++) _s5 += X[_i35];
					m[_c14] = _s5 / n;
				}
				for (var _c15 = 0; _c15 < C; _c15++) {
					var _s6 = N.f1b[_c15];
					for (var _i36 = 0; _i36 < C; _i36++) _s6 += N.f1[_c15 * C + _i36] * m[_i36];
					_z3[_c15] = _s6 > 0 ? _s6 : 0;
				}
				for (var _c16 = 0; _c16 < C; _c16++) {
					var _s7 = N.f2b[_c16];
					for (var _i37 = 0; _i37 < C; _i37++) _s7 += N.f2[_c16 * C + _i37] * _z3[_i37];
					for (var _i38 = _c16 * n; _i38 < _c16 * n + n; _i38++) X[_i38] *= _s7;
				}
			}
		});
		var O = new Float32Array(n).fill(N.ob);
		for (var _c17 = 0; _c17 < C; _c17++) {
			var _k12 = N.o[_c17],
				_o3 = _c17 * n;
			for (var i = 0; i < n; i++) O[i] += _k12 * X[_o3 + i];
		}
		for (var _i39 = 0; _i39 < n; _i39++) O[_i39] = 1 / (1 + Math.exp(-O[_i39]));
		return {
			p: O,
			w: W,
			h: H
		};
	}
	function loadNet(j) {
		var bin = Uint8Array.from(atob(j.data), function (c) {
			return c.charCodeAt(0);
		});
		var i16 = new Int16Array(bin.buffer),
			N = {
				ch: j.ch,
				blocks: []
			};
		var p = 0;
		var take = function take(n, s) {
			var o = new Float32Array(n);
			for (var i = 0; i < n; i++) o[i] = i16[p++] * s;
			return o;
		};
		var q = 0;
		var t = function t(n) {
				return take(n, j.scales[q++]);
			},
			C = j.ch;
		N.c1 = t(C * 25);
		N.b1 = t(C);
		var _iterator69 = _createForOfIteratorHelper(j.dil),
			_step69;
		try {
			for (_iterator69.s(); !(_step69 = _iterator69.n()).done;) {
				var d = _step69.value;
				N.blocks.push({
					d: d,
					dw: t(C * 9),
					pw: t(C * C),
					b: t(C)
				});
			}
		} catch (err) {
			_iterator69.e(err);
		} finally {
			_iterator69.f();
		}
		N.f1 = t(C * C);
		N.f1b = t(C);
		N.f2 = t(C * C);
		N.f2b = t(C);
		N.o = t(C);
		N.ob = t(1)[0];
		return N;
	}

	/* 신경망 연산 가속 (WebAssembly SIMD). 쓸 수 없으면 null → runNet(JS) 사용 */
	function makeWasmNet() {
		var bytes = Uint8Array.from(atob(WASM), function (c) {
			return c.charCodeAt(0);
		});
		var ex;
		try {
			ex = new WebAssembly.Instance(new WebAssembly.Module(bytes), {}).exports;
		} catch (e) {
			return null;
		}
		return function (N, g, w, h) {
			var C = N.ch,
				W = w + 1 >> 1,
				H = h + 1 >> 1,
				n = W * H;
			ex.reset();
			var al = function al(k) {
					var p = ex.alloc(k);
					if (!p) throw new Error('mem');
					return p;
				},
				put = function put(a) {
					var p = al(a.length);
					return [p, a];
				};
			var G = put(g),
				w5 = put(N.c1),
				b5 = put(N.b1),
				B = N.blocks.map(function (b) {
					return [put(b.dw), put(b.pw), put(b.b)];
				}),
				o = put(N.o),
				O = al(n),
				D = al(C * W + 16);
			var X = al(C * n),
				Y = al(C * n);
			var M = new Float32Array(ex.memory.buffer);
			for (var _i40 = 0, _arr11 = [G, w5, b5].concat(_toConsumableArray(B.flat()), [o]); _i40 < _arr11.length; _i40++) {
				var _arr11$_i = _slicedToArray(_arr11[_i40], 2),
					p = _arr11$_i[0],
					a = _arr11$_i[1];
				M.set(a, p >> 2);
			}
			ex.conv5(G[0], w, h, X, C, w5[0], b5[0]);
			N.blocks.forEach(function (b, i) {
				ex.sep(X, Y, D, W, H, C, b.d, B[i][0][0], B[i][1][0], B[i][2][0]);
				var _ref26 = [Y, X];
				X = _ref26[0];
				Y = _ref26[1];
				if (i === 1) {
					var m = [],
						z = [];
					for (var c = 0; c < C; c++) m.push(ex.mean(X + c * n * 4, n));
					for (var _c18 = 0; _c18 < C; _c18++) {
						var s = N.f1b[_c18];
						for (var k = 0; k < C; k++) s += N.f1[_c18 * C + k] * m[k];
						z.push(Math.max(0, s));
					}
					for (var _c19 = 0; _c19 < C; _c19++) {
						var _s8 = N.f2b[_c19];
						for (var _k13 = 0; _k13 < C; _k13++) _s8 += N.f2[_c19 * C + _k13] * z[_k13];
						ex.scale(X + _c19 * n * 4, n, _s8);
					}
				}
			});
			ex.head(X, O, n, C, o[0], N.ob);
			var P = new Float32Array(ex.memory.buffer, O, n).slice();
			for (var i = 0; i < n; i++) P[i] = 1 / (1 + Math.exp(-P[i]));
			return {
				p: P,
				w: W,
				h: H
			};
		};
	}

	/* 점 검출망: WebGPU 연산 셰이더. 채널 4개씩 vec4 로 묶어 처리한다 */

	var HEAD = function HEAD(P) {
		return "const P=".concat(P, "u; struct U{W:u32,H:u32,n:u32,d:u32,w:u32,h:u32,a:u32,b:u32}; @group(0) @binding(0) var<uniform> u:U;\n");
	};
	var CONV = function CONV(P) {
		return HEAD(P) + "\n@group(0) @binding(1) var<storage,read> g:array<f32>; @group(0) @binding(2) var<storage,read_write> Y:array<vec4f>; @group(0) @binding(3) var<storage,read> K:array<vec4f>;\n@compute @workgroup_size(8,8) fn main(@builtin(global_invocation_id) id:vec3u){\n if(id.x>=u.W||id.y>=u.H){return;} var t:array<vec4f,P>; for(var p=0u;p<P;p++){t[p]=K[25u*P+p];}\n for(var a=0u;a<5u;a++){ let y=i32(id.y*2u+a)-2; if(y<0||y>=i32(u.h)){continue;}\n\tfor(var e=0u;e<5u;e++){ let x=i32(id.x*2u+e)-2; if(x<0||x>=i32(u.w)){continue;} let v=g[u32(y)*u.w+u32(x)]; let k=(a*5u+e)*P; for(var p=0u;p<P;p++){t[p]+=v*K[k+p];} } }\n let i=id.y*u.W+id.x; for(var p=0u;p<P;p++){Y[p*u.n+i]=max(t[p],vec4f(0.));}\n}";
	};
	var SEP = function SEP(P) {
		return HEAD(P) + "\n@group(0) @binding(1) var<storage,read> X:array<vec4f>; @group(0) @binding(2) var<storage,read_write> Y:array<vec4f>; @group(0) @binding(3) var<storage,read> K:array<vec4f>; @group(0) @binding(4) var<storage,read> G:array<vec4f>;\n@compute @workgroup_size(8,8) fn main(@builtin(global_invocation_id) id:vec3u){\n if(id.x>=u.W||id.y>=u.H){return;} var t:array<vec4f,P>; let d=i32(u.d);\n for(var a=0;a<3;a++){ let y=i32(id.y)+(a-1)*d; if(y<0||y>=i32(u.H)){continue;}\n\tfor(var e=0;e<3;e++){ let x=i32(id.x)+(e-1)*d; if(x<0||x>=i32(u.W)){continue;} let j=u32(y)*u.W+u32(x); let k=u32(a*3+e)*P; for(var p=0u;p<P;p++){t[p]+=K[k+p]*X[p*u.n+j];} } }\n for(var p=0u;p<P;p++){t[p]*=G[p];}\n let i=id.y*u.W+id.x; let B=9u*P+4u*P*P;\n for(var o=0u;o<P;o++){ var v=K[B+o]+X[o*u.n+i]*G[o]; for(var p=0u;p<P;p++){ let k=9u*P+(o*P+p)*4u; let s=t[p]; v+=K[k]*s.x+K[k+1u]*s.y+K[k+2u]*s.z+K[k+3u]*s.w; } Y[o*u.n+i]=max(v,vec4f(0.)); }\n}";
	};
	var ROWSUM = function ROWSUM(P) {
		return HEAD(P) + "\n@group(0) @binding(1) var<storage,read> X:array<vec4f>; @group(0) @binding(2) var<storage,read_write> R:array<vec4f>;\n@compute @workgroup_size(16,1) fn main(@builtin(global_invocation_id) id:vec3u){ if(id.x>=u.H||id.y>=P){return;} var s=vec4f(0.); let b=id.y*u.n+id.x*u.W; for(var x=0u;x<u.W;x++){s+=X[b+x];} R[id.y*u.H+id.x]=s; }";
	};
	var GATE = function GATE(P) {
		return HEAD(P) + "\n@group(0) @binding(1) var<storage,read> R:array<vec4f>; @group(0) @binding(2) var<storage,read_write> G:array<vec4f>; @group(0) @binding(3) var<storage,read> K:array<f32>;\n@compute @workgroup_size(1) fn main(){ const C=P*4u; var m:array<f32,C>; var z:array<f32,C>;\n for(var p=0u;p<P;p++){ var s=vec4f(0.); for(var y=0u;y<u.H;y++){s+=R[p*u.H+y];} s/=f32(u.n); for(var k=0u;k<4u;k++){m[p*4u+k]=s[k];} }\n for(var c=0u;c<C;c++){ var s=K[C*C+c]; for(var i=0u;i<C;i++){s+=K[c*C+i]*m[i];} z[c]=max(s,0.); }\n let o=C*C+C; for(var p=0u;p<P;p++){ var v=vec4f(0.); for(var k=0u;k<4u;k++){ let c=p*4u+k; var s=K[o+C*C+c]; for(var i=0u;i<C;i++){s+=K[o+c*C+i]*z[i];} v[k]=s; } G[p]=v; } }";
	};
	var OUT = function OUT(P) {
		return HEAD(P) + "\n@group(0) @binding(1) var<storage,read> X:array<vec4f>; @group(0) @binding(2) var<storage,read_write> O:array<f32>; @group(0) @binding(3) var<storage,read> K:array<vec4f>;\n@compute @workgroup_size(64) fn main(@builtin(global_invocation_id) id:vec3u){ let i=id.y*u.a+id.x; if(id.x>=u.a||i>=u.n){return;} var s=K[P].x; for(var p=0u;p<P;p++){s+=dot(K[p],X[p*u.n+i]);} O[i]=1./(1.+exp(-s)); }";
	};
	function makeGpuNet(_x18) {
		return _makeGpuNet.apply(this, arguments);
	}
	function _makeGpuNet() {
		_makeGpuNet = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee9(N) {
			var _globalThis$navigator, _ad$info;
			var _ref30,
				_ref30$allowSoftware,
				allowSoftware,
				gpu,
				ad,
				software,
				dev,
				dead,
				C,
				P,
				S,
				pipe,
				_yield$Promise$all,
				_yield$Promise$all2,
				conv,
				sep,
				rowsum,
				gate,
				out,
				buf,
				k5,
				c,
				t,
				blocks,
				kg,
				ko,
				W5,
				WG,
				WO,
				ONE,
				G,
				uni,
				mem,
				alloc,
				run,
				w,
				h,
				g,
				s,
				i,
				a,
				b,
				_i48,
				_args11 = arguments;
			return _regenerator().w(function (_context11) {
				while (1) switch (_context11.n) {
					case 0:
						_ref30 = _args11.length > 1 && _args11[1] !== undefined ? _args11[1] : {}, _ref30$allowSoftware = _ref30.allowSoftware, allowSoftware = _ref30$allowSoftware === void 0 ? false : _ref30$allowSoftware;
						gpu = (_globalThis$navigator = globalThis.navigator) === null || _globalThis$navigator === void 0 ? void 0 : _globalThis$navigator.gpu;
						if (gpu) {
							_context11.n = 1;
							break;
						}
						throw new Error('WebGPU 없음');
					case 1:
						_context11.n = 2;
						return gpu.requestAdapter({
							powerPreference: 'high-performance'
						});
					case 2:
						ad = _context11.v;
						if (ad) {
							_context11.n = 3;
							break;
						}
						throw new Error('GPU 어댑터 없음');
					case 3:
						software = !!(ad.isFallbackAdapter || (_ad$info = ad.info) !== null && _ad$info !== void 0 && _ad$info.isFallbackAdapter);
						if (!(software && !allowSoftware)) {
							_context11.n = 4;
							break;
						}
						throw new Error('소프트웨어 GPU');
					case 4:
						_context11.n = 5;
						return ad.requestDevice({
							requiredLimits: {
								maxStorageBufferBindingSize: ad.limits.maxStorageBufferBindingSize,
								maxBufferSize: ad.limits.maxBufferSize
							}
						});
					case 5:
						dev = _context11.v;
						dead = null;
						dev.lost.then(function (i) {
							dead = i.message || 'GPU 연결 끊김';
						});
						C = N.ch, P = C / 4, S = GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST;
						pipe = /*#__PURE__*/function () {
							var _ref31 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee7(code) {
								return _regenerator().w(function (_context1) {
									while (1) switch (_context1.n) {
										case 0:
											return _context1.a(2, dev.createComputePipelineAsync({
												layout: 'auto',
												compute: {
													module: dev.createShaderModule({
														code: code
													}),
													entryPoint: 'main'
												}
											}));
									}
								}, _callee7);
							}));
							return function pipe(_x29) {
								return _ref31.apply(this, arguments);
							};
						}();
						_context11.n = 6;
						return Promise.all([CONV, SEP, ROWSUM, GATE, OUT].map(function (f) {
							return pipe(f(P));
						}));
					case 6:
						_yield$Promise$all = _context11.v;
						_yield$Promise$all2 = _slicedToArray(_yield$Promise$all, 5);
						conv = _yield$Promise$all2[0];
						sep = _yield$Promise$all2[1];
						rowsum = _yield$Promise$all2[2];
						gate = _yield$Promise$all2[3];
						out = _yield$Promise$all2[4];
						buf = function buf(a) {
							var b = dev.createBuffer({
								size: a.byteLength,
								usage: S
							});
							dev.queue.writeBuffer(b, 0, a);
							return b;
						}; // 가중치 재배열: 채널축을 vec4 로
						k5 = new Float32Array(26 * C);
						for (c = 0; c < C; c++) {
							for (t = 0; t < 25; t++) k5[t * C + c] = N.c1[c * 25 + t];
							k5[25 * C + c] = N.b1[c];
						}
						blocks = N.blocks.map(function (b) {
							var k = new Float32Array(9 * C + C * C + C);
							for (var _c22 = 0; _c22 < C; _c22++) for (var _t20 = 0; _t20 < 9; _t20++) k[_t20 * C + _c22] = b.dw[_c22 * 9 + _t20];
							for (var o = 0; o < P; o++) for (var p = 0; p < P; p++) for (var j = 0; j < 4; j++) for (var i = 0; i < 4; i++) k[9 * C + ((o * P + p) * 4 + j) * 4 + i] = b.pw[(o * 4 + i) * C + p * 4 + j];
							k.set(b.b, 9 * C + C * C);
							return {
								d: b.d,
								k: buf(k)
							};
						});
						kg = new Float32Array(2 * (C * C + C));
						kg.set(N.f1, 0);
						kg.set(N.f1b, C * C);
						kg.set(N.f2, C * C + C);
						kg.set(N.f2b, 2 * C * C + C);
						ko = new Float32Array(C + 4);
						ko.set(N.o, 0);
						ko[C] = N.ob;
						W5 = buf(k5), WG = buf(kg), WO = buf(ko), ONE = buf(new Float32Array(C).fill(1)), G = dev.createBuffer({
							size: C * 4,
							usage: S
						});
						uni = N.blocks.map(function () {
							return dev.createBuffer({
								size: 32,
								usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
							});
						});
						mem = null;
						alloc = function alloc(n, gn, H) {
							if (mem && mem.n >= n && mem.gn >= gn && mem.H >= H) return mem;
							if (mem) for (var _i47 = 0, _arr18 = [mem.A, mem.B, mem.g, mem.O, mem.R, mem.rd]; _i47 < _arr18.length; _i47++) {
								var _b11 = _arr18[_i47];
								_b11.destroy();
							}
							n = Math.max(n, (mem === null || mem === void 0 ? void 0 : mem.n) || 0);
							gn = Math.max(gn, (mem === null || mem === void 0 ? void 0 : mem.gn) || 0);
							H = Math.max(H, (mem === null || mem === void 0 ? void 0 : mem.H) || 0);
							var mk = function mk(s, u) {
								return dev.createBuffer({
									size: s,
									usage: u
								});
							};
							return mem = {
								n: n,
								gn: gn,
								H: H,
								A: mk(n * C * 4, S),
								B: mk(n * C * 4, S),
								g: mk(gn * 4, S),
								R: mk(H * C * 4, S),
								O: mk(n * 4, S | GPUBufferUsage.COPY_SRC),
								rd: mk(n * 4, GPUBufferUsage.MAP_READ | GPUBufferUsage.COPY_DST)
							};
						};
						run = /*#__PURE__*/function () {
							var _ref32 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee8(_, g, w, h) {
								var W, H, n, M, gw, enc, pass, go, cx, cy, X, Y, gain, e1, e2, p;
								return _regenerator().w(function (_context10) {
									while (1) switch (_context10.n) {
										case 0:
											if (!dead) {
												_context10.n = 1;
												break;
											}
											throw new Error(dead);
										case 1:
											W = w + 1 >> 1, H = h + 1 >> 1, n = W * H;
											if (!(n * C * 4 > dev.limits.maxStorageBufferBindingSize)) {
												_context10.n = 2;
												break;
											}
											throw new RangeError('GPU 버퍼 한도 초과');
										case 2:
											dev.pushErrorScope('out-of-memory');
											dev.pushErrorScope('validation');
											M = alloc(n, w * h, H), gw = Math.min(64 * 1024, n);
											dev.queue.writeBuffer(M.g, 0, g, 0, w * h);
											N.blocks.forEach(function (b, i) {
												return dev.queue.writeBuffer(uni[i], 0, new Uint32Array([W, H, n, b.d, w, h, gw, 0]));
											});
											enc = dev.createCommandEncoder(), pass = enc.beginComputePass();
											go = function go(p, bs, x) {
												var y = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : 1;
												pass.setPipeline(p);
												pass.setBindGroup(0, dev.createBindGroup({
													layout: p.getBindGroupLayout(0),
													entries: bs.map(function (b, i) {
														return {
															binding: i,
															resource: {
																buffer: b
															}
														};
													})
												}));
												pass.dispatchWorkgroups(x, y);
											};
											cx = Math.ceil(W / 8), cy = Math.ceil(H / 8);
											X = M.A, Y = M.B;
											go(conv, [uni[0], M.g, X, W5], cx, cy);
											gain = ONE;
											blocks.forEach(function (b, i) {
												go(sep, [uni[i], X, Y, b.k, gain], cx, cy);
												var _ref33 = [Y, X];
												X = _ref33[0];
												Y = _ref33[1];
												gain = ONE;
												if (i === 1) {
													go(rowsum, [uni[0], X, M.R], Math.ceil(H / 16), P);
													go(gate, [uni[0], M.R, G, WG], 1);
													gain = G;
												}
											});
											// 마지막 층은 게인을 쓰지 않는다
											pass.setPipeline(out);
											pass.setBindGroup(0, dev.createBindGroup({
												layout: out.getBindGroupLayout(0),
												entries: [uni[0], X, M.O, WO].map(function (b, i) {
													return {
														binding: i,
														resource: {
															buffer: b
														}
													};
												})
											}));
											pass.dispatchWorkgroups(Math.ceil(gw / 64), Math.ceil(n / gw));
											pass.end();
											enc.copyBufferToBuffer(M.O, 0, M.rd, 0, n * 4);
											dev.queue.submit([enc.finish()]);
											_context10.n = 3;
											return dev.popErrorScope();
										case 3:
											e1 = _context10.v;
											_context10.n = 4;
											return dev.popErrorScope();
										case 4:
											e2 = _context10.v;
											if (!(e1 || e2)) {
												_context10.n = 5;
												break;
											}
											throw new Error((e1 || e2).message);
										case 5:
											_context10.n = 6;
											return M.rd.mapAsync(GPUMapMode.READ, 0, n * 4);
										case 6:
											p = new Float32Array(M.rd.getMappedRange(0, n * 4).slice(0));
											M.rd.unmap();
											return _context10.a(2, {
												p: p,
												w: W,
												h: H
											});
									}
								}, _callee8);
							}));
							return function run(_x30, _x31, _x32, _x33) {
								return _ref32.apply(this, arguments);
							};
						}(); // 자가 점검: 작은 입력에서 JS 결과와 같아야 쓴다
						w = 70, h = 54, g = new Float32Array(w * h);
						s = 7;
						for (i = 0; i < g.length; i++) {
							s = s * 16807 % 2147483647;
							g[i] = (s / 2147483647 - .5) * 5;
						}
						_context11.n = 7;
						return run(N, g, w, h);
					case 7:
						a = _context11.v;
						b = runNet(N, g, w, h);
						_i48 = 0;
					case 8:
						if (!(_i48 < b.p.length)) {
							_context11.n = 10;
							break;
						}
						if (Math.abs(a.p[_i48] - b.p[_i48]) < .01) {
							_context11.n = 9;
							break;
						}
						throw new Error('GPU 계산 불일치');
					case 9:
						_i48++;
						_context11.n = 8;
						break;
					case 10:
						run.software = software;
						return _context11.a(2, run);
				}
			}, _callee9);
		}));
		return _makeGpuNet.apply(this, arguments);
	}
	/* 계산 장치: WebGPU → WebAssembly → JavaScript 순서로 쓰고, 실패하면 다음으로 넘어간다 */
	var NAMES = {
			webgpu: 'WebGPU',
			wasm: 'WebAssembly',
			js: 'JavaScript'
		},
		ORDER = ['webgpu', 'wasm', 'js'];
	var made = {},
		why = {};
	var NET = loadNet(MODEL);
	function make(_x19, _x20) {
		return _make.apply(this, arguments);
	}
	function _make() {
		_make = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee0(kind, forced) {
			var f;
			return _regenerator().w(function (_context12) {
				while (1) switch (_context12.n) {
					case 0:
						if (!(kind === 'webgpu')) {
							_context12.n = 1;
							break;
						}
						return _context12.a(2, makeGpuNet(NET, {
							allowSoftware: forced
						}));
					case 1:
						if (!(kind === 'wasm')) {
							_context12.n = 3;
							break;
						}
						f = makeWasmNet();
						if (f) {
							_context12.n = 2;
							break;
						}
						throw new Error('WebAssembly SIMD 없음');
					case 2:
						return _context12.a(2, f);
					case 3:
						return _context12.a(2, runNet);
				}
			}, _callee0);
		}));
		return _make.apply(this, arguments);
	}
	function backend() {
		var _made$webgpu;
		var pref = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 'auto';
		var k = pref === 'auto' ? 0 : Math.max(0, ORDER.indexOf(pref));
		var _used = new Set(),
			forced = pref === 'webgpu';
		if (forced) delete why.webgpu;else if ((_made$webgpu = made.webgpu) !== null && _made$webgpu !== void 0 && _made$webgpu.software) {
			made.webgpu = null;
			why.webgpu = '소프트웨어 GPU';
		} // 직접 고르면 소프트웨어 GPU 라도 다시 시도
		var run = /*#__PURE__*/function () {
			var _ref27 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(g, w, h) {
				var i, kind, f, r, _t11, _t12, _t13, _t14;
				return _regenerator().w(function (_context2) {
					while (1) switch (_context2.p = _context2.n) {
						case 0:
							i = k;
						case 1:
							if (!(i < ORDER.length)) {
								_context2.n = 9;
								break;
							}
							kind = ORDER[i];
							if (!why[kind]) {
								_context2.n = 2;
								break;
							}
							return _context2.a(3, 8);
						case 2:
							_context2.p = 2;
							_t11 = made[kind];
							if (_t11) {
								_context2.n = 4;
								break;
							}
							_t12 = made;
							_t13 = kind;
							_context2.n = 3;
							return make(kind, forced);
						case 3:
							_t11 = _t12[_t13] = _context2.v;
						case 4:
							f = _t11;
							_context2.n = 5;
							return f(NET, g, w, h);
						case 5:
							r = _context2.v;
							_used.add(NAMES[kind]);
							return _context2.a(2, r);
						case 6:
							_context2.p = 6;
							_t14 = _context2.v;
							if (!(_t14 instanceof RangeError)) {
								_context2.n = 7;
								break;
							}
							return _context2.a(3, 8);
						case 7:
							/* 이 크기만 다음 장치로 */why[kind] = String((_t14 === null || _t14 === void 0 ? void 0 : _t14.message) || _t14);
							made[kind] = null;
						case 8:
							i++;
							_context2.n = 1;
							break;
						case 9:
							throw new Error('계산할 수 있는 장치가 없습니다');
						case 10:
							return _context2.a(2);
					}
				}, _callee2, null, [[2, 6]]);
			}));
			return function run(_x21, _x22, _x23) {
				return _ref27.apply(this, arguments);
			};
		}();
		return {
			run: run,
			used: function used() {
				return _toConsumableArray(_used).join(' + ');
			},
			why: why
		};
	}

	/* 시설물·생활용품에 자주 쓰는 표기. 셀 경계가 애매할 때 순위 결정에만 쓴다 */
	var VOCAB = ["⠑⠗⠁⠨⠍", "⠪⠢⠐⠬", "⠓⠒⠇⠒", "⠓⠒⠇⠒⠪⠢⠐⠬", "⠠⠥⠨⠍", "⠨⠍⠠⠪", "⠋⠎⠙⠕", "⠍⠩", "⠊⠍⠩", "⠠⠗⠶⠠⠍", "⠑⠯", "⠰⠣", "⠉⠭⠰⠣", "⠋⠥⠂⠐⠣", "⠇⠕⠊", "⠓⠝⠐⠣", "⠋⠠⠪", "⠚⠣⠕⠓⠪", "⠰⠣⠢⠕⠠⠮", "⠑⠁⠈⠞⠐⠕", "⠕⠷⠪⠢⠐⠬", "⠝⠉⠎⠨⠕", "⠚⠣⠕⠘⠥⠂", "⠠⠷⠨⠃⠕", "⠰⠯⠕⠃⠑⠛", "⠨⠊⠿⠑⠛", "⠘⠕⠇⠶⠑⠛", "⠘⠶⠚⠧⠑⠛", "⠰⠯⠕⠃⠈⠍", "⠕⠃⠈⠍", "⠰⠯⠈⠍", "⠘⠕⠇⠶⠈⠍", "⠉⠫⠉⠵⠈⠥⠄", "⠉⠫⠉⠵", "⠈⠥⠄", "⠊⠮⠎⠫⠉⠵", "⠥⠂⠐⠣⠫⠉⠵", "⠉⠗⠐⠱⠫⠉⠵", "⠥⠂⠐⠣⠫⠉⠵⠈⠥⠄", "⠉⠗⠐⠱⠫⠉⠵⠈⠥⠄", "⠥⠂⠐⠣⠫⠢", "⠉⠗⠐⠱⠫⠢", "⠈⠌⠊⠒", "⠈⠻⠇⠐⠥", "⠠⠪⠶⠫⠶⠈⠕", "⠝⠂⠐⠕⠘⠝⠕⠓⠎", "⠝⠠⠪⠋⠞⠐⠝⠕⠓⠎", "⠠⠪⠶⠫⠶⠨⠶", "⠓⠉⠵⠈⠥⠄", "⠓⠉⠵", "⠘⠶⠑⠡", "⠘⠶⠚⠜⠶", "⠚⠧⠨⠶⠠⠕⠂", "⠉⠢⠨", "⠱⠨", "⠉⠢⠨⠚⠧⠨⠶⠠⠕⠂", "⠱⠨⠚⠧⠨⠶⠠⠕⠂", "⠨⠶⠗⠟", "⠨⠶⠗⠟⠚⠧⠨⠶⠠⠕⠂", "⠊⠑⠭⠨⠹", "⠣⠒⠉⠗", "⠣⠒⠉⠗⠠⠥", "⠑⠗⠙⠬⠠⠥", "⠈⠗⠰⠣⠂⠈⠍", "⠘⠂⠑⠗⠈⠕", "⠨⠻⠠⠍⠈⠕", "⠚⠩⠈⠝⠠⠕⠂", "⠠⠍⠩⠠⠕⠂", "⠇⠑⠍⠠⠕⠂", "⠚⠽⠺⠠⠕⠂", "⠫⠶⠺⠠⠕⠂", "⠈⠬⠠⠕⠂", "⠈⠬⠑⠍⠠⠕⠂", "⠊⠥⠠⠎⠈⠧⠒", "⠠⠕⠁⠊⠶", "⠑⠗⠨⠎⠢", "⠨⠍⠰⠣⠨⠶", "⠨⠕⠚", "⠨⠕⠇⠶", "⠐⠥⠘⠕", "⠭⠇⠶", "⠰⠪⠶", "⠚⠥", "⠘⠾", "⠳⠐⠕⠢", "⠊⠔⠚⠕⠢", "⠘⠕⠇⠶", "⠘⠕⠇⠶⠘⠝⠂", "⠚⠥⠰⠯", "⠍⠗", "⠣⠐⠗", "⠨⠧⠰⠪⠁", "⠍⠰⠪⠁", "⠽⠒⠠⠨⠭", "⠥⠐⠵⠠⠨⠭", "⠋⠱⠨⠕⠢", "⠠⠈⠎⠨⠕⠢", "⠨⠾⠏⠒", "⠠⠕⠨⠁", "⠨⠻⠨⠕", "⠰⠍⠗⠠⠥", "⠚⠧⠁⠟", "⠑⠯⠉⠗⠐⠕⠢", "⠠⠝⠨⠻", "⠚⠩⠨⠕", "⠘⠕⠉⠍", "⠷⠠⠍", "⠉⠗⠶⠠⠍", "⠊⠶⠈⠕⠠⠝⠬", "⠑⠕⠠⠝⠬", "⠉⠍⠐⠪⠠⠝⠬", "⠨⠍⠺", "⠍⠗⠚⠎⠢", "⠈⠪⠢⠨⠕", "⠨⠎⠢⠨", "⠨⠾⠚⠧", "⠈⠻⠰⠣⠂", "⠠⠥⠚⠧⠈⠕", "⠠⠥⠚⠧⠨⠾", "⠘⠝⠂", "⠑⠛", "⠫⠶⠉⠢", "⠠⠕⠰⠻", "⠠⠎⠯⠱⠁", "⠱⠁⠇⠢", "⠨⠢⠠⠕⠂", "⠇⠊⠶", "⠠⠟⠊⠥⠐⠕⠢", "⠚⠿⠊⠗⠕⠃⠈⠍", "⠠⠻⠠⠍", "⠈⠬⠊⠗", "⠈⠾⠊⠗⠕⠃⠈⠍", "⠨⠿⠐⠥", "⠊⠿⠊⠗⠑⠛", "⠕⠂⠚⠥⠠⠾", "⠺⠇", "⠜⠁", "⠫⠢⠈⠕⠜⠁", "⠚⠗⠳⠨⠝", "⠡⠈⠥", "⠠⠥⠚⠧⠨⠝", "⠠⠜⠢⠙⠍", "⠐⠟⠠⠪", "⠉⠫⠉⠵⠀⠈⠥⠄", "⠊⠮⠎⠫⠉⠵⠀⠈⠥⠄", "⠥⠂⠐⠣⠫⠉⠵⠀⠈⠥⠄", "⠉⠗⠐⠱⠫⠉⠵⠀⠈⠥⠄", "⠓⠉⠵⠀⠈⠥⠄", "⠕⠂⠘⠒⠪⠢⠠⠕⠁⠨⠎⠢", "⠚⠩⠈⠝⠪⠢⠠⠕⠁⠨⠎⠢", "⠪⠢⠠⠕⠁⠨⠎⠢", "⠰⠕⠜⠁", "⠰⠕⠄⠠⠥⠂", "⠙⠠⠪", "⠘⠗⠒⠊⠪", "⠠⠥⠊⠭⠜⠁", "⠣⠒⠜⠁", "⠊⠍⠓⠿⠜⠁", "⠨⠟⠓⠿⠨⠝", "⠻⠜⠶⠨⠝", "⠘⠕⠓⠑⠟", "⠐⠣⠑⠡", "⠋⠎⠃⠐⠣⠑⠡", "⠑⠯⠓⠕⠠⠩", "⠠⠝⠨⠝", "⠙⠬⠘⠗⠁⠨⠝", "⠊⠗⠚⠃⠠⠕⠂", "⠈⠥⠈⠗⠁⠠⠝⠒⠓⠎", "⠚⠍⠠⠕⠊⠟", "⠑⠊⠝⠋⠠⠥⠂", "⠓⠣⠕⠐⠝⠉⠥⠂", "⠈⠝⠘⠥⠐⠟", "⠙⠒⠋⠥⠂", "⠙⠒⠙⠕⠐⠟", "⠘⠁⠋⠠⠪", "⠋⠝⠂⠐⠕", "⠓⠥⠐⠝⠓", "⠙⠥⠋⠐⠕⠠⠪⠏⠗⠓⠪", "⠙⠣⠏⠝⠕⠊⠪", "⠈⠝⠓⠥⠐⠝⠕", "⠙⠝⠃⠠⠕", "⠚⠧⠒⠓", "⠑⠕⠂⠋⠕⠠⠪", "⠏⠗⠂⠰⠕⠠⠪", "⠠⠕⠁⠚⠌", "⠚⠿⠰⠣", "⠘⠥⠐⠕⠰⠣", "⠭⠠⠍⠠⠍⠠⠍⠱⠢⠰⠣", "⠕⠂⠰⠪⠶", "⠕⠰⠪⠶", "⠇⠢⠰⠪⠶", "⠇⠰⠪⠶", "⠥⠰⠪⠶", "⠨⠕⠚⠣⠕⠂⠰⠪⠶", "⠈⠌⠇⠒⠊⠗", "⠨⠎⠃⠠⠍", "⠠⠍⠉⠃", "⠨⠟⠐⠬⠠⠕⠂", "⠜⠁⠈⠍⠁", "⠵⠚⠗⠶", "⠍⠰⠝⠈⠍⠁", "⠑⠟⠏⠒⠠⠕⠂", "⠇⠶⠊⠢⠠⠕⠂", "⠘⠥⠈⠾⠠⠕⠂", "⠈⠪⠃⠠⠕⠁⠠⠕⠂", "⠰⠝⠩⠁⠈⠧⠒", "⠫⠶⠊⠶", "⠠⠝⠑⠡⠊⠗", "⠜⠶⠘⠡⠈⠕", "⠠⠥⠘⠡⠈⠕", "⠠⠜⠏⠠⠕⠂", "⠓⠂⠺⠠⠕⠂", "⠘⠥⠈⠧⠒⠚⠢", "⠠⠪⠶⠫⠶⠨⠶⠣⠒⠨⠾⠑⠛", "⠳⠰⠣", "⠘⠎⠠⠪", "⠨⠻⠐⠩⠨⠶", "⠚⠧⠒⠠⠪⠶", "⠉⠫⠉⠵⠑⠛", "⠊⠮⠎⠫⠉⠵⠑⠛", "⠑⠕⠠⠕⠉⠵⠀⠑⠛", "⠊⠶⠈⠕⠠⠕⠥", "⠑⠕⠠⠕⠥", "⠠⠷⠊⠗⠨⠕⠀⠑⠠⠕⠥"];

	/* 진입점: 스크린샷 / 사진(긴 글, 짧은 점자) / 직접 찍은 점 */

	function flatShare(px, n) {
		// 흔한 색 4개가 차지하는 비율: 화면 캡처는 높고 사진은 낮다
		var c = new Int32Array(262144),
			st = Math.max(1, Math.floor(n / 400000));
		var t = 0;
		for (var i = 0; i < n; i += st) {
			var k = i * 4;
			c[px[k] >> 2 << 12 | px[k + 1] >> 2 << 6 | px[k + 2] >> 2]++;
			t++;
		}
		var a = [0, 0, 0, 0];
		var _iterator70 = _createForOfIteratorHelper(c),
			_step70;
		try {
			for (_iterator70.s(); !(_step70 = _iterator70.n()).done;) {
				var v = _step70.value;
				if (v > a[3]) {
					a[3] = v;
					a.sort(function (x, y) {
						return y - x;
					});
				}
			}
		} catch (err) {
			_iterator70.e(err);
		} finally {
			_iterator70.f();
		}
		return (a[0] + a[1] + a[2] + a[3]) / t;
	}
	function readPoints(pts) {
		// 사람이 찍은 점만으로 해석
		var none = {
			lines: [],
			mode: 'photo',
			short: true,
			manual: true
		};
		if (pts.length < 2) return none;
		var nn = neighbors(pts.map(function (p) {
				return {
					x: p[0],
					y: p[1]
				};
			}), 1e5, 1).map(function (c) {
				return Math.sqrt(c[0][0]);
			}).sort(function (a, b) {
				return a - b;
			}),
			d = nn[nn.length >> 1];
		var best = null;
		var _loop20 = function _loop20() {
			var t = _arr12[_i41];
			var k = t / d,
				f = shortLines(pts.map(function (p) {
					return {
						x: p[0] * k,
						y: p[1] * k,
						s: 1
					};
				}), VOCAB);
			if (f.lines.length && (!best || f.score > best.f.score + .3)) best = {
				f: f,
				s: k
			};
		};
		for (var _i41 = 0, _arr12 = [12, 10.5, 14, 8.5, 17]; _i41 < _arr12.length; _i41++) {
			_loop20();
		}
		return best ? _objectSpread(_objectSpread({}, shortResult(best, {}, 0, true)), {}, {
			manual: true
		}) : none;
	}
	var cellsOf = function cellsOf(r) {
		return r.lines.reduce(function (s, L) {
			return s + L.cells.filter(function (c) {
				return c.mask;
			}).length;
		}, 0);
	};

	/* 결과가 점자다운가. 점자는 같은 방향으로 여러 셀이 이어진다.
		 기준값은 실제 점자 문서 89장과 스크린샷 317장의 최솟값/최댓값보다 조금 느슨하게 잡았다 */
	function stats(r) {
		var n = 0,
			joined = 0,
			blank = 0,
			full = 0,
			single = 0,
			dots = 0;
		var _iterator71 = _createForOfIteratorHelper(r.lines),
			_step71;
		try {
			for (_iterator71.s(); !(_step71 = _iterator71.n()).done;) {
				var C = _step71.value.cells;
				var i = 0;
				while (i < C.length) {
					var j = i;
					while (j + 1 < C.length && C[j + 1].blank <= 2) j++;
					if (j - i >= 2) joined += j - i + 1;
					i = j + 1;
				}
				C.forEach(function (c, i) {
					n++;
					if (i) blank += c.blank;
					var m = c.mask;
					if ((m & 63) === 63) full++;
					if (m && !(m & m - 1)) single++;
					for (var b = m; b; b &= b - 1) dots++;
				});
			}
		} catch (err) {
			_iterator71.e(err);
		} finally {
			_iterator71.f();
		}
		return n ? {
			n: n,
			joined: joined / n,
			blank: blank / n,
			full: full / n,
			single: single / n,
			dots: dots / n
		} : {
			n: 0
		};
	}
	function pageOk(r) {
		var s = stats(r),
			d = r.dbg || {};
		return s.n >= 9 && s.joined >= .8 && s.blank <= .9 && s.single <= .4 && s.dots >= 2.1 && r.quality >= .88 && d.cH <= .36 && d.cV <= .7;
	}
	function screenOk(r, sure) {
		var s = stats(r),
			d = r.dbg || {};
		if (!s.n) return false;
		if (s.n < 9) return sure || r.quality > .97 && d.cV < .25 && s.n >= 3 && s.joined > 0;
		return s.full < .4 && s.joined >= .6 && s.blank <= 1.2 && d.cV <= .6 && r.quality >= (sure ? .7 : .95);
	}
	function handle(_x24, _x25) {
		return _handle.apply(this, arguments);
	}
	function _handle() {
		_handle = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee11(m, progress) {
			var px, n, dev, o, weak, fail, photo, screen, val, pick, r;
			return _regenerator().w(function (_context15) {
				while (1) switch (_context15.n) {
					case 0:
						if (!(m.mode === 'points')) {
							_context15.n = 1;
							break;
						}
						return _context15.a(2, readPoints(m.pts));
					case 1:
						px = new Uint8ClampedArray(m.buf), n = m.w * m.h, dev = backend(m.device), o = {
							dots8: m.dots8,
							progress: progress,
							net: dev.run,
							vocab: VOCAB
						};
						weak = false;
						fail = function fail(mode) {
							return {
								lines: [],
								mode: mode,
								quality: 0,
								score: 0,
								fail: weak ? 'weak' : 'none'
							};
						};
						photo = /*#__PURE__*/function () {
							var _ref34 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee1() {
								var det, page, good, sh;
								return _regenerator().w(function (_context13) {
									while (1) switch (_context13.n) {
										case 0:
											det = makeDetector(toGray(px, n), m.w, m.h, dev.run, progress);
											_context13.n = 1;
											return recognizePhoto(px, m.w, m.h, _objectSpread(_objectSpread({}, o), {}, {
												det: det
											}));
										case 1:
											page = _context13.v;
											good = page.lines.length && pageOk(page);
											if (!(good && page.dots >= 90)) {
												_context13.n = 2;
												break;
											}
											return _context13.a(2, page);
										case 2:
											_context13.n = 3;
											return recognizeShort(null, m.w, m.h, _objectSpread(_objectSpread({}, o), {}, {
												det: det
											}));
										case 3:
											sh = _context13.v;
											if (page.lines.length || sh.weak) weak = true;
											if (!(good && page.dots > 40 && (!sh.lines.length || page.net > sh.score * 1.15))) {
												_context13.n = 4;
												break;
											}
											return _context13.a(2, page);
										case 4:
											return _context13.a(2, sh.lines.length ? sh : fail('photo'));
									}
								}, _callee1);
							}));
							return function photo() {
								return _ref34.apply(this, arguments);
							};
						}();
						screen = function screen(sure) {
							var r = recognizeScreen(px, m.w, m.h, o);
							return screenOk(r, sure) ? r : fail('screen');
						};
						val = function val(r) {
							return cellsOf(r) * Math.max(0, (r.quality || 0) - .5);
						};
						pick = /*#__PURE__*/function () {
							var _ref35 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee10() {
								var fl, first, a, _b12, b, _t21, _t22;
								return _regenerator().w(function (_context14) {
									while (1) switch (_context14.n) {
										case 0:
											if (!(m.mode === 'screen')) {
												_context14.n = 1;
												break;
											}
											return _context14.a(2, screen(true));
										case 1:
											if (!(m.mode === 'photo')) {
												_context14.n = 2;
												break;
											}
											return _context14.a(2, photo());
										case 2:
											fl = flatShare(px, n);
											first = fl > .48;
											if (!first) {
												_context14.n = 3;
												break;
											}
											_t21 = screen(fl > .75);
											_context14.n = 5;
											break;
										case 3:
											_context14.n = 4;
											return photo();
										case 4:
											_t21 = _context14.v;
										case 5:
											a = _t21;
											if (!(first && fl < .9 && a.lines.length && stats(a).blank > .4)) {
												_context14.n = 7;
												break;
											}
											_context14.n = 6;
											return photo();
										case 6:
											_b12 = _context14.v;
											if (!(_b12.lines.length && _b12.reg < .35)) {
												_context14.n = 7;
												break;
											}
											return _context14.a(2, _b12);
										case 7:
											if (!((cellsOf(a) >= 2 || fl > .75 && cellsOf(a)) && (a.quality > .75 || !first && a.lines.length))) {
												_context14.n = 8;
												break;
											}
											return _context14.a(2, a);
										case 8:
											if (!first) {
												_context14.n = 10;
												break;
											}
											_context14.n = 9;
											return photo();
										case 9:
											_t22 = _context14.v;
											_context14.n = 11;
											break;
										case 10:
											_t22 = screen(false);
										case 11:
											b = _t22;
											if (!(!a.lines.length && !b.lines.length)) {
												_context14.n = 12;
												break;
											}
											return _context14.a(2, first ? b : a);
										case 12:
											return _context14.a(2, val(b) > val(a) * 1.2 ? b : a);
									}
								}, _callee10);
							}));
							return function pick() {
								return _ref35.apply(this, arguments);
							};
						}();
						_context15.n = 2;
						return pick();
					case 2:
						r = _context15.v;
						r.device = r.mode === 'photo' ? dev.used() : 'CPU';
						r.why = dev.why;
						return _context15.a(2, r);
				}
			}, _callee11);
		}));
		return _handle.apply(this, arguments);
	}
	/* 워커 진입점. <script> 로 불러오면(워커를 못 쓰는 환경) window.BrailleEngine.run 으로 같은 엔진을 쓴다 */
	function run(m, done) {
		var t = Date.now();
		var finish = function finish(r) {
			r.ms = Date.now() - t;
			done(r);
		};
		try {
			handle(m).then(finish, function (e) {
				return finish({
					lines: [],
					fail: 'none',
					err: String(e && e.stack || e)
				});
			});
		} catch (e) {
			finish({
				lines: [],
				fail: 'none',
				err: String(e)
			});
		}
	}
	if (typeof document === 'undefined') {
		self.onmessage = function (e) {
			var m = e.data;
			run(m, function (r) {
				return self.postMessage({
					id: m.id,
					r: r
				});
			});
		};
	} else {
		window.BrailleEngine = {
			run: run
		};
	}
})();