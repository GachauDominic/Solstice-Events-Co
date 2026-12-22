(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/components/QrScanner.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>QrScanner
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$6_$40$types$2b$node$40$26$2e$_7d7ff596ae7f4664bcc5f907bc4d2ae0$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.3.6_@types+node@26._7d7ff596ae7f4664bcc5f907bc4d2ae0/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$6_$40$types$2b$node$40$26$2e$_7d7ff596ae7f4664bcc5f907bc4d2ae0$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.3.6_@types+node@26._7d7ff596ae7f4664bcc5f907bc4d2ae0/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
const ELEMENT_ID = "qr-reader";
function QrScanner({ active, onDecoded }) {
    _s();
    const scannerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$6_$40$types$2b$node$40$26$2e$_7d7ff596ae7f4664bcc5f907bc4d2ae0$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const runningRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$6_$40$types$2b$node$40$26$2e$_7d7ff596ae7f4664bcc5f907bc4d2ae0$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$6_$40$types$2b$node$40$26$2e$_7d7ff596ae7f4664bcc5f907bc4d2ae0$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "QrScanner.useEffect": ()=>{
            let cancelled = false;
            async function start() {
                const { Html5Qrcode } = await __turbopack_context__.A("[project]/node_modules/.pnpm/html5-qrcode@2.3.8/node_modules/html5-qrcode/esm/index.js [app-client] (ecmascript, async loader)");
                if (cancelled) return;
                const scanner = new Html5Qrcode(ELEMENT_ID, /* verbose= */ false);
                scannerRef.current = scanner;
                try {
                    await scanner.start({
                        facingMode: "environment"
                    }, {
                        fps: 10,
                        qrbox: {
                            width: 260,
                            height: 260
                        }
                    }, {
                        "QrScanner.useEffect.start": (decodedText)=>onDecoded(decodedText)
                    }["QrScanner.useEffect.start"], undefined // ignore per-frame decode failures (normal while aiming)
                    );
                    runningRef.current = true;
                } catch (err) {
                    console.error("Could not start camera scanner", err);
                }
            }
            start();
            return ({
                "QrScanner.useEffect": ()=>{
                    cancelled = true;
                    if (runningRef.current && scannerRef.current) {
                        scannerRef.current.stop().then({
                            "QrScanner.useEffect": ()=>scannerRef.current?.clear()
                        }["QrScanner.useEffect"]).catch({
                            "QrScanner.useEffect": ()=>undefined
                        }["QrScanner.useEffect"]);
                        runningRef.current = false;
                    }
                }
            })["QrScanner.useEffect"];
        // eslint-disable-next-line react-hooks/exhaustive-deps
        }
    }["QrScanner.useEffect"], []);
    // Pause/resume the live decode loop while a scan is being processed, so
    // the same badge held in front of the camera doesn't fire a second
    // check-in request before the first one resolves.
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$6_$40$types$2b$node$40$26$2e$_7d7ff596ae7f4664bcc5f907bc4d2ae0$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "QrScanner.useEffect": ()=>{
            const scanner = scannerRef.current;
            if (!scanner || !runningRef.current) return;
            if (!active) {
                scanner.pause(true);
            } else {
                scanner.resume();
            }
        }
    }["QrScanner.useEffect"], [
        active
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$6_$40$types$2b$node$40$26$2e$_7d7ff596ae7f4664bcc5f907bc4d2ae0$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$3$2e$6_$40$types$2b$node$40$26$2e$_7d7ff596ae7f4664bcc5f907bc4d2ae0$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            id: ELEMENT_ID,
            style: {
                borderRadius: 3,
                overflow: "hidden"
            }
        }, void 0, false, {
            fileName: "[project]/components/QrScanner.tsx",
            lineNumber: 69,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/QrScanner.tsx",
        lineNumber: 68,
        columnNumber: 5
    }, this);
}
_s(QrScanner, "Ei+riSsrn/Xy59Vfj7w8vuXmR+E=");
_c = QrScanner;
var _c;
__turbopack_context__.k.register(_c, "QrScanner");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/QrScanner.tsx [app-client] (ecmascript, next/dynamic entry)", (function(__turbopack_context__){

__turbopack_context__.n(__turbopack_context__.i("[project]/components/QrScanner.tsx [app-client] (ecmascript)"));
}),
]);

//# sourceMappingURL=components_QrScanner_tsx_17e5dzd._.js.map