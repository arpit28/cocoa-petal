(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,"[project]/node_modules/clsx/dist/clsx.mjs [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "clsx",
    ()=>clsx,
    "default",
    ()=>__TURBOPACK__default__export__
]);
function r(e) {
    var t, f, n = "";
    if ("string" == typeof e || "number" == typeof e) n += e;
    else if ("object" == typeof e) if (Array.isArray(e)) {
        var o = e.length;
        for(t = 0; t < o; t++)e[t] && (f = r(e[t])) && (n && (n += " "), n += f);
    } else for(f in e)e[f] && (n && (n += " "), n += f);
    return n;
}
function clsx() {
    for(var e, t, f = 0, n = "", o = arguments.length; f < o; f++)(e = arguments[f]) && (t = r(e)) && (n && (n += " "), n += t);
    return n;
}
const __TURBOPACK__default__export__ = clsx;
}),"[project]/src/components/CategoryChips.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>CategoryChips
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/clsx/dist/clsx.mjs [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
const categories = [
    {
        label: "Cakes",
        id: "cakes"
    },
    {
        label: "Jar Cakes",
        id: "jar-cakes"
    },
    {
        label: "Dry Cakes",
        id: "dry-cakes"
    },
    {
        label: "Cookie Tins",
        id: "cookie-tins"
    },
    {
        label: "Brownies",
        id: "brownies"
    },
    {
        label: "Bouquets",
        id: "chocolate-bouquets"
    },
    {
        label: "Hampers",
        id: "custom-hampers"
    },
    {
        label: "Custom Cakes",
        id: "custom-cakes"
    }
];
function CategoryChips() {
    _s();
    const [active, setActive] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("cakes");
    const refs = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])({});
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CategoryChips.useEffect": ()=>{
            const observer = new IntersectionObserver({
                "CategoryChips.useEffect": (entries)=>{
                    entries.forEach({
                        "CategoryChips.useEffect": (entry)=>{
                            if (entry.isIntersecting) {
                                setActive(entry.target.id);
                            }
                        }
                    }["CategoryChips.useEffect"]);
                }
            }["CategoryChips.useEffect"], {
                rootMargin: "-20% 0px -60% 0px"
            });
            Object.values(refs.current).forEach({
                "CategoryChips.useEffect": (el)=>el && observer.observe(el)
            }["CategoryChips.useEffect"]);
            return ({
                "CategoryChips.useEffect": ()=>observer.disconnect()
            })["CategoryChips.useEffect"];
        }
    }["CategoryChips.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
        "aria-label": "Categories",
        className: "sticky top-0 z-40 bg-background/90 backdrop-blur-md border-b border-cocoa/5 py-2 md:py-3 overflow-x-auto",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex gap-2 container mx-auto px-4 whitespace-nowrap",
            children: categories.map((c)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                    href: `#${c.id}`,
                    className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clsx"])("shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 min-h-[32px]", active === c.id ? "bg-cocoa text-white shadow-md" : "bg-white text-cocoa hover:bg-cocoa/5 border border-cocoa/10"),
                    children: c.label
                }, c.id, false, {
                    fileName: "[project]/src/components/CategoryChips.tsx",
                    lineNumber: 45,
                    columnNumber: 11
                }, this))
        }, void 0, false, {
            fileName: "[project]/src/components/CategoryChips.tsx",
            lineNumber: 43,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/CategoryChips.tsx",
        lineNumber: 39,
        columnNumber: 5
    }, this);
}
_s(CategoryChips, "oGsZMSqfDKe4OOt6wdVEveZAtPM=");
_c = CategoryChips;
var _c;
__turbopack_context__.k.register(_c, "CategoryChips");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
})]);})()

//# sourceMappingURL=_1oxaa3i_aw7kg._.js.map