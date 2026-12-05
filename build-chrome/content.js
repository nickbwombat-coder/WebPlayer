(() => {
    if (window.__webPlayerInjected) return;
    window.__webPlayerInjected = true;

    const getRootContainer = () => document.body || document.documentElement;

    // Bug #10: Global YT-hiding styles are in overlay.css (loaded via manifest).
    // No inline duplicate needed here.

    const IC = {
        play:     `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="0" stroke-linecap="round" stroke-linejoin="round"><path d="M6.906 4.537A1 1 0 0 0 5.5 5.411v13.178a1 1 0 0 0 1.406.874l12.588-6.59a1 1 0 0 0 0-1.746L6.906 4.537Z" fill="currentColor"/></svg>`,
        pause:    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><rect x="5.5" y="3.5" width="4.5" height="17" rx="2"/><rect x="14" y="3.5" width="4.5" height="17" rx="2"/></svg>`,
        skipBack: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20" fill="none"><path d="M12.5 4.5V2L8 5.5l4.5 3.5V6.5a6 6 0 1 1-6 6H5a7.5 7.5 0 1 0 7.5-8Z" fill="currentColor"/><text x="12.5" y="15.5" text-anchor="middle" font-family="Inter, system-ui, -apple-system, sans-serif" font-size="6.5" font-weight="700" fill="currentColor">10</text></svg>`,
        skipFwd:  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20" fill="none"><path d="M11.5 4.5V2l4.5 3.5-4.5 3.5V6.5a6 6 0 1 0 6 6H19a7.5 7.5 0 1 1-7.5-8Z" fill="currentColor"/><text x="11.5" y="15.5" text-anchor="middle" font-family="Inter, system-ui, -apple-system, sans-serif" font-size="6.5" font-weight="700" fill="currentColor">10</text></svg>`,
        pip:      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="18" rx="3"/><rect x="11" y="10" width="10" height="8" rx="2" fill="currentColor" stroke="none"/></svg>`,
        fullscreen:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V5.5A1.5 1.5 0 0 1 5.5 4H9"/><path d="M15 4h3.5A1.5 1.5 0 0 1 20 5.5V9"/><path d="M20 15v3.5a1.5 1.5 0 0 1-1.5 1.5H15"/><path d="M9 20H5.5A1.5 1.5 0 0 1 4 18.5V15"/></svg>`,
        fullscreenExit:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4v3.5A1.5 1.5 0 0 1 7.5 9H4"/><path d="M15 4v3.5A1.5 1.5 0 0 0 16.5 9H20"/><path d="M20 15h-3.5A1.5 1.5 0 0 0 15 16.5V20"/><path d="M9 20v-3.5A1.5 1.5 0 0 0 7.5 15H4"/></svg>`,
        rotate:   `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12a8 8 0 0 1 14.3-4.9" stroke="currentColor"/><path d="M20 4v4h-4" stroke="currentColor"/><path d="M20 12a8 8 0 0 1-14.3 4.9" stroke="currentColor"/><path d="M4 20v-4h4" stroke="currentColor"/></svg>`,
        close:    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/></svg>`,
        launch:   `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M6.906 4.537A1 1 0 0 0 5.5 5.411v13.178a1 1 0 0 0 1.406.874l12.588-6.59a1 1 0 0 0 0-1.746L6.906 4.537Z"/></svg>`,
        enhance:  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2l1.8 5.4L19.2 9l-5.4 1.8L12 16.2l-1.8-5.4L4.8 9l5.4-1.8L12 2z"/><path d="M18 14l.9 2.7L21.6 18l-2.7.9L18 21.6l-.9-2.7L14.4 18l2.7-.9L18 14z" opacity="0.7"/><path d="M6 16l.6 1.8 1.8.6-1.8.6L6 20.8l-.6-1.8-1.8-.6 1.8-.6L6 16z" opacity="0.5"/></svg>`,
        volumeUp: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>`,
        volumeOff:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/></svg>`,
        volumeDown:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M18.5 12c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM5 9v6h4l5 5V4L9 9H5z"/></svg>`,
        eq:       `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M10 20h4V4h-4v16zm-6-6h4v-4H4v4zM16 9v6h4V9h-4z"/></svg>`,
    };

    const buttonRegistry = new WeakMap();
    const activeOverlays = new Map();
    const interceptedUrls = new Set();
    const interceptedUrlTimers = new Map();
    const INTERCEPT_DEDUPE_TTL_MS = 5 * 60 * 1000;
    let latestInterceptedUrl = null;
    let latestInterceptedEmbedUrl = "";
    let lastActiveOverlayVideo = null;
    let findVideosTimer = null;

    const isCoarseDevice = () => !!(
        window.matchMedia?.("(any-pointer: coarse)")?.matches ||
        window.matchMedia?.("(pointer: coarse)")?.matches
    );

    function markIntercepted(url) {
        if (!url) return;
        interceptedUrls.add(url);
        const existing = interceptedUrlTimers.get(url);
        if (existing) clearTimeout(existing);
        const t = setTimeout(() => {
            interceptedUrls.delete(url);
            interceptedUrlTimers.delete(url);
            if (latestInterceptedUrl === url) {
                latestInterceptedUrl = null;
                latestInterceptedEmbedUrl = "";
            }
        }, INTERCEPT_DEDUPE_TTL_MS);
        interceptedUrlTimers.set(url, t);
    }

    function clearInterceptedTimers() {
        for (const t of interceptedUrlTimers.values()) clearTimeout(t);
        interceptedUrlTimers.clear();
    }
    window.addEventListener("pagehide", clearInterceptedTimers, { once: true });

    function hasValidExtensionContext() {
        return typeof chrome !== 'undefined' && !!chrome.runtime?.id && typeof chrome.runtime.sendMessage === 'function';
    }

    function getRuntimeLastErrorMessage() {
        try {
            return chrome?.runtime?.lastError?.message || "";
        } catch (_) {
            return "";
        }
    }

    function clearPendingStream(url) {
        if (!hasValidExtensionContext()) return;
        try {
            chrome.runtime.sendMessage({ action: "clear_pending_stream", url }, () => {
                const errMsg = getRuntimeLastErrorMessage();
                if (errMsg) console.debug("[WebPlayer] clear_pending_stream ignored:", errMsg);
            });
        } catch (_) {}
    }

    if (hasValidExtensionContext()) {
        try {
            chrome.runtime.onMessage.addListener((msg) => {
                if (msg.action === "stream_detected" && msg.url && !interceptedUrls.has(msg.url)) {
                    latestInterceptedUrl = msg.url;
                    latestInterceptedEmbedUrl = msg.embedUrl || "";
                    markIntercepted(msg.url);

                    // Only show popup in the top-level frame to prevent duplicates
                    if (window !== window.top) return;

                    // Don't show popup if overlay is already active on any video
                    if (document.querySelector('video[data-custom-player-active="true"]')) return;
                    // UX 1: Remove any existing stream prompts to prevent stacking
                    document.querySelectorAll('.wp-stream-prompt').forEach(p => p.remove());
                    const prompt = document.createElement("div");
                    prompt.className = "wp-stream-prompt";
                    prompt.style.cssText = `
                        position: fixed; bottom: calc(20px + env(safe-area-inset-bottom, 0px)); right: calc(20px + env(safe-area-inset-right, 0px)); z-index: 2147483647;
                        background: rgba(20, 20, 30, 0.9); backdrop-filter: blur(8px);
                        border: 1px solid rgba(255,255,255,0.1); border-radius: 12px;
                        padding: 12px 20px; color: white; display: flex; flex-direction: column; gap: 8px;
                        box-shadow: 0 8px 24px rgba(0,0,0,0.3); font-family: system-ui, sans-serif;
                        animation: wp-slide-in 0.3s ease-out; max-width: calc(100vw - 40px);
                    `;
                    // Bug 4: Use createElement instead of DOMParser for proper document context
                    const contentRow = document.createElement("div");
                    contentRow.style.cssText = "display:flex; align-items:center; gap:12px;";
                    const textCol = document.createElement("div");
                    textCol.style.cssText = "display:flex; flex-direction:column;";
                    const titleSpan = document.createElement("span");
                    titleSpan.style.cssText = "font-weight: 600; font-size: 14px;";
                    titleSpan.textContent = "Stream Detected";
                    const subtitleSpan = document.createElement("span");
                    subtitleSpan.style.cssText = "font-size: 12px; color: #aaa;";
                    subtitleSpan.textContent = "HLS/DASH stream available";
                    textCol.appendChild(titleSpan);
                    textCol.appendChild(subtitleSpan);
                    const btnGroup = document.createElement("div");
                    btnGroup.style.cssText = "display:flex; gap: 8px;";
                    const ignoreBtn = document.createElement("button");
                    ignoreBtn.className = "wp-prompt-ignore";
                    ignoreBtn.style.cssText = "background: rgba(255,255,255,0.1); border: none; padding: 6px 12px; border-radius: 6px; color: white; cursor: pointer; font-size: 12px; transition: 0.2s;";
                    ignoreBtn.textContent = "Ignore";
                    const launchBtn = document.createElement("button");
                    launchBtn.className = "wp-prompt-launch";
                    launchBtn.style.cssText = "background: #4A9EFF; border: none; padding: 6px 12px; border-radius: 6px; color: white; cursor: pointer; font-size: 12px; font-weight: bold; transition: 0.2s;";
                    if (isCoarseDevice()) {
                        [ignoreBtn, launchBtn].forEach(btn => {
                            btn.style.minWidth = "44px";
                            btn.style.minHeight = "44px";
                        });
                    }
                    launchBtn.textContent = "Launch Player";
                    btnGroup.appendChild(ignoreBtn);
                    btnGroup.appendChild(launchBtn);
                    contentRow.appendChild(textCol);
                    contentRow.appendChild(btnGroup);
                    prompt.appendChild(contentRow);
                    // UI 2: Countdown progress bar so users know the popup will auto-dismiss
                    const progressBar = document.createElement("div");
                    progressBar.style.cssText = "width: 100%; height: 3px; border-radius: 2px; background: rgba(255,255,255,0.1); overflow: hidden;";
                    const progressFill = document.createElement("div");
                    progressFill.style.cssText = "height: 100%; width: 100%; background: #4A9EFF; border-radius: 2px; transition: width 15s linear;";
                    progressBar.appendChild(progressFill);
                    prompt.appendChild(progressBar);
                    
                    if (!document.getElementById("wp-prompt-style")) {
                        const s = document.createElement("style");
                        s.id = "wp-prompt-style";
                        s.textContent = "@keyframes wp-slide-in { from { transform: translateY(20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }";
                        getRootContainer()?.appendChild(s);
                    }
                    
                    getRootContainer()?.appendChild(prompt);
                    // Trigger the countdown animation after a frame so the transition takes effect
                    requestAnimationFrame(() => { progressFill.style.width = "0%"; });
                    
                    let _promptDismissTimer;
                    const closePrompt = () => {
                        clearTimeout(_promptDismissTimer);
                        prompt.style.opacity = "0";
                        prompt.style.transform = "translateY(20px)";
                        prompt.style.transition = "all 0.3s ease-in";
                        setTimeout(() => prompt.remove(), 300);
                    };
                    
                    ignoreBtn.onclick = () => {
                        clearPendingStream(msg.url);
                        closePrompt();
                    };
                    launchBtn.onclick = () => {
                        closePrompt();
                        clearPendingStream(msg.url);
                        if (!hasValidExtensionContext()) return;
                        try {
                            chrome.runtime.sendMessage({
                                action:    "open_player",
                                videoSrc:  msg.url,
                                pageTitle: document.title,
                                pageUrl:   window.location.href,
                                embedUrl:  msg.embedUrl || ""
                            }, () => {
                                const errMsg = getRuntimeLastErrorMessage();
                                if (errMsg) console.warn("[WebPlayer] Cannot send launch message:", errMsg);
                            });
                        } catch (e) {
                            console.warn("[WebPlayer] Cannot send launch message:", e);
                        }
                    };
                    // UI 3: Allow clicking outside the popup to dismiss it
                    const outsideClickHandler = (e) => {
                        if (!prompt.contains(e.target)) {
                            document.removeEventListener("pointerdown", outsideClickHandler, true);
                            clearPendingStream(msg.url);
                            closePrompt();
                        }
                    };
                    setTimeout(() => document.addEventListener("pointerdown", outsideClickHandler, true), 100);
                    
                    _promptDismissTimer = setTimeout(() => {
                        document.removeEventListener("pointerdown", outsideClickHandler, true);
                        closePrompt();
                    }, 15000);
                }
            });
        } catch (e) {
            console.warn("[WebPlayer] Message listener initialization error:", e);
        }
    }

    function findVideos() {
        try {
            document.querySelectorAll("video").forEach(video => {
                if (buttonRegistry.has(video) || video.dataset.customPlayerActive === "true") return;
                const r = video.getBoundingClientRect();
                if (r.width < 100 || r.height < 80) return;
                addPlayerButton(video);
            });
        } catch (err) {}
    }

    function addPlayerButton(video) {
        if (!video || !document.contains(video) || buttonRegistry.has(video) || video.dataset.customPlayerActive === "true") return;
        const isCoarse = isCoarseDevice();
        const btn = document.createElement("button");
        btn.title = "Launch WebPlayer";
        btn.setAttribute("aria-label", "Launch WebPlayer");

        const iconEl = document.createElement("span");
        setSVG(iconEl, IC.launch);
        iconEl.style.cssText = "display:flex;align-items:center;flex-shrink:0;";

        const labelEl = document.createElement("span");
        labelEl.textContent = "Launch WebPlayer";
        labelEl.style.cssText = isCoarse
            ? "max-width: 180px; overflow: hidden; opacity: 1; white-space: nowrap; transition: max-width 0.25s ease, opacity 0.2s ease, margin-left 0.25s ease; margin-left: 5px;"
            : "max-width: 0; overflow: hidden; opacity: 0; white-space: nowrap; transition: max-width 0.25s ease, opacity 0.2s ease, margin-left 0.25s ease; margin-left: 0;";

        btn.appendChild(iconEl);
        btn.appendChild(labelEl);
        btn.style.cssText = `
            position: fixed; z-index: 2147483647; background: rgba(20, 20, 30, 0.65);
            backdrop-filter: blur(4px); color: white; border: 1px solid rgba(255,255,255,0.12);
            padding: ${isCoarse ? "10px 14px" : "6px 10px"}; min-height: ${isCoarse ? "44px" : "0"}; min-width: ${isCoarse ? "44px" : "0"};
            border-radius: 8px; font-size: 12px; cursor: pointer;
            display: flex; align-items: center; transition: background 0.2s;
            touch-action: manipulation;
        `;

        btn.onmouseover = () => {
            labelEl.style.maxWidth   = "180px";
            labelEl.style.opacity    = "1";
            labelEl.style.marginLeft = "5px";
            btn.style.background     = "rgba(74, 158, 255, 0.9)";
        };
        btn.onmouseout = () => {
            if (!isCoarse) {
                labelEl.style.maxWidth   = "0";
                labelEl.style.opacity    = "0";
                labelEl.style.marginLeft = "0";
            }
            btn.style.background = "rgba(20, 20, 30, 0.65)";
        };
        btn.onfocus = btn.onmouseover;
        btn.onblur = btn.onmouseout;

        getRootContainer()?.appendChild(btn);

        // B6: Use IntersectionObserver + ResizeObserver + scroll instead of continuous rAF
        let btnVisible = false;
        const cleanupBtn = () => {
            btnIO.disconnect(); btnRO.disconnect();
            window.removeEventListener("scroll", updateBtnPos, true);
            window.removeEventListener("resize", updateBtnPos);
            btn.remove(); buttonRegistry.delete(video);
        };
        const updateBtnPos = () => {
            try {
                if (!document.contains(video) || video.dataset.customPlayerActive === "true") { cleanupBtn(); return; }
                const r = video.getBoundingClientRect();
                const vw = window.innerWidth;
                const vh = window.innerHeight;
                if (r.width < 100 || r.height < 80 || r.bottom < 56 || r.right < 56 || r.top > vh - 10 || r.left > vw - 10) {
                    btn.style.display = "none";
                    return;
                }
                btn.style.display = btnVisible ? "flex" : "none";
                const leftPx = Math.max(0, Math.min(r.left + 10, vw - 54));
                const topPx  = Math.max(0, Math.min(r.top + 10, vh - 54));
                btn.style.left = `max(calc(10px + env(safe-area-inset-left, 0px)), ${Math.round(leftPx)}px)`;
                btn.style.top  = `max(calc(10px + env(safe-area-inset-top, 0px)), ${Math.round(topPx)}px)`;
            } catch (_) { cleanupBtn(); }
        };
        const btnIO = new IntersectionObserver(entries => {
            btnVisible = entries[0]?.isIntersecting ?? false;
            updateBtnPos();
        }, { threshold: [0, 0.05] });
        const btnRO = new ResizeObserver(updateBtnPos);
        buttonRegistry.set(video, { btn });
        btnIO.observe(video); btnRO.observe(video);
        window.addEventListener("scroll", updateBtnPos, { capture: true, passive: true });
        window.addEventListener("resize", updateBtnPos, { passive: true });
        updateBtnPos();

        btn.addEventListener("click", e => {
            e.preventDefault(); e.stopPropagation();
            if (buttonRegistry.has(video)) { cleanupBtn(); injectCustomPlayer(video); }
        });
    }

    function safeSeekForward(video, seconds) {
        try {
            const t = (video.currentTime || 0) + seconds;
            if (isFinite(video.duration)) {
                video.currentTime = Math.min(video.duration, t);
                return true;
            }
            if (video.seekable && video.seekable.length > 0) {
                const maxSeek = video.seekable.end(video.seekable.length - 1);
                video.currentTime = Math.min(maxSeek, t);
                return true;
            }
        } catch (e) {}
        return false;
    }

    function safeSeekBackward(video, seconds) {
        try {
            const t = (video.currentTime || 0) - seconds;
            if (isFinite(video.duration)) {
                video.currentTime = Math.max(0, t);
                return true;
            }
            if (video.seekable && video.seekable.length > 0) {
                const minSeek = video.seekable.start(0);
                video.currentTime = Math.max(minSeek, t);
                return true;
            }
        } catch (e) {}
        return false;
    }

    // B1: Track play() promise per-video to prevent AbortError on rapid play/pause
    function safePlay(video) {
        try {
            const p = video.play();
            video.__wpPlayPromise = p;
            if (p && typeof p.catch === "function") {
                p.catch(() => {}).finally(() => { if (video.__wpPlayPromise === p) video.__wpPlayPromise = null; });
            }
        } catch (err) { video.__wpPlayPromise = null; }
    }
    async function safePause(video) {
        const p = video.__wpPlayPromise;
        if (p) { try { await p; } catch (_) {} if (video.__wpPlayPromise === p) video.__wpPlayPromise = null; }
        video.pause();
    }

    // B8: Defensive SVG injection via DOMParser
    const setSVG = (el, svgStr) => {
        el.textContent = '';
        try {
            const doc = new DOMParser().parseFromString(svgStr, 'image/svg+xml');
            if (doc.querySelector("parsererror")) throw new Error("SVG parse error");
            el.appendChild(document.importNode(doc.documentElement, true));
        } catch (_) { console.warn("SVG error"); }
    };

    function injectCustomPlayer(video) {
        if (!video || !video.isConnected || !video.parentElement || video.dataset.customPlayerActive) return;
        if (video.__wpOverlayAbortController) {
            try { video.__wpOverlayAbortController.abort(); } catch (_) {}
        }
        const overlayController = new AbortController();
        const overlaySignal = overlayController.signal;
        video.__wpOverlayAbortController = overlayController;
        const on = (target, type, handler, options = {}) => {
            if (!target) return;
            target.addEventListener(type, handler, { ...options, signal: overlaySignal });
        };

        let isCleanedUp = false;
        let rot = 0;
        lastActiveOverlayVideo = video;

        video.dataset.customPlayerActive = "true";
        video.dataset.originalControls   = video.controls;
        video.dataset.wpOriginalTransform = video.style.transform || "";
        video.dataset.wpOriginalTransition = video.style.transition || "";
        video.dataset.wpOriginalFilter = video.style.filter || "";
        video.controls = false;
        // Mobile M-O3: Ensure inline playback on iOS Safari to prevent system player takeover
        if (!video.hasAttribute("playsinline")) video.setAttribute("playsinline", "");
        if (!video.hasAttribute("webkit-playsinline")) video.setAttribute("webkit-playsinline", "");

        const root = getRootContainer();
        if (root) root.classList.add("webplayer-active");

        if (getComputedStyle(video.parentElement).position === "static") {
            video.parentElement.style.position = "relative";
        }

        const shadowHost = document.createElement("div");
        shadowHost.style.cssText = "position: absolute; pointer-events: none; z-index: 2147483647;";
        
        // Prevent pointer, touch, and mouse events from bubbling to host players
        const stopProp = e => e.stopPropagation();
        [
            'pointerdown', 'pointermove', 'pointerup',
            'touchstart', 'touchmove', 'touchend',
            'mousedown', 'mousemove', 'mouseup',
            'click', 'dblclick', 'contextmenu'
        ].forEach(evt => {
            shadowHost.addEventListener(evt, stopProp);
        });
        
        video.parentElement.appendChild(shadowHost);

        let gestureZone = null;
        let uiWrapper = null;
        const syncOverlay = () => {
            if (isCleanedUp) return;
            const parent = video.parentElement;
            if (!parent || !video.isConnected) return;

            let hostLeft, hostTop, hostW, hostH;
            if (video.offsetParent === parent && video.offsetWidth > 0 && video.offsetHeight > 0) {
                hostLeft = video.offsetLeft;
                hostTop  = video.offsetTop;
                hostW    = video.offsetWidth;
                hostH    = video.offsetHeight;
            } else {
                const vr = video.getBoundingClientRect();
                const pr = parent.getBoundingClientRect();
                const sx = (parent.offsetWidth  > 0 ? (pr.width  / parent.offsetWidth)  : 1) || 1;
                const sy = (parent.offsetHeight > 0 ? (pr.height / parent.offsetHeight) : 1) || 1;
                const unrotW = (rot % 180 !== 0 && video.offsetWidth > 0) ? video.offsetWidth : (vr.width / sx);
                const unrotH = (rot % 180 !== 0 && video.offsetHeight > 0) ? video.offsetHeight : (vr.height / sy);
                const centerX = ((vr.left + vr.width / 2) - pr.left) / sx - (parent.clientLeft || 0);
                const centerY = ((vr.top + vr.height / 2) - pr.top) / sy - (parent.clientTop || 0);
                hostW = unrotW;
                hostH = unrotH;
                hostLeft = centerX - hostW / 2;
                hostTop  = centerY - hostH / 2;
            }

            shadowHost.style.left   = `${hostLeft}px`;
            shadowHost.style.top    = `${hostTop}px`;
            shadowHost.style.width  = `${hostW}px`;
            shadowHost.style.height = `${hostH}px`;
            shadowHost.style.setProperty("--wp-host-w", `${Math.round(hostW)}px`);
            shadowHost.style.setProperty("--wp-host-h", `${Math.round(hostH)}px`);

            if (gestureZone) {
                gestureZone.classList.toggle("wp-compact", hostW <= 840);
                gestureZone.classList.toggle("wp-tiny", hostW <= 380);
                gestureZone.classList.toggle("wp-short", hostH < 280);
                gestureZone.classList.toggle("wp-micro", hostH < 160);
                gestureZone.classList.toggle("wp-short-popover", hostH < 380);
            }
        };
        syncOverlay();
        let updateTouchAction = () => {};
        const ro = new ResizeObserver(() => {
            if (isCleanedUp) return;
            if (!video.isConnected) { cleanup(); return; }
            syncOverlay();
            updateTouchAction();
        });
        ro.observe(video);
        ro.observe(video.parentElement);

        const shadow = shadowHost.attachShadow({ mode: "closed" });
        const getActiveEl = () => shadow.activeElement || document.activeElement;

        const styles = document.createElement("style");
        styles.textContent = `
            * { box-sizing: border-box; font-family: system-ui, sans-serif; }
            .webplayer-ui-wrapper {
                position: absolute; bottom: 18px; left: 50%; transform: translateX(-50%);
                background: rgba(26, 29, 36, 0.85); backdrop-filter: blur(24px); -webkit-backdrop-filter: blur(24px);
                padding: 16px 24px; border-radius: 28px; display: flex; flex-direction: column; gap: 12px; opacity: 0;
                transition: opacity 0.4s ease, transform 0.4s ease; pointer-events: none; border: 1px solid rgba(255,255,255,0.08);
                width: 95%; max-width: 800px; color: #E3E3E3; box-shadow: 0px 8px 16px 2px rgba(0,0,0,0.2);
                z-index: 30; user-select: none; -webkit-user-select: none; -webkit-touch-callout: none;
            }
            @supports (backdrop-filter: blur(24px)) {
                .webplayer-ui-wrapper {
                    background: rgba(26, 29, 36, 0.65);
                }
            }
            .webplayer-gesture-zone.wp-fullscreen .webplayer-ui-wrapper {
                bottom: max(24px, calc(12px + env(safe-area-inset-bottom, 0px)));
                width: calc(95% - env(safe-area-inset-left, 0px) - env(safe-area-inset-right, 0px));
            }
            .wp-controls-visible { opacity: 1; transform: translateX(-50%); pointer-events: auto; }
            .wp-progress-row { display: flex; align-items: center; gap: 12px; width: 100%; font-size: 14px; font-variant-numeric: tabular-nums; font-weight: 500; color: #C4C7C5; }
            .wp-time-display { white-space: nowrap; flex-shrink: 0; }
            input[type=range] { 
                -webkit-appearance: none; appearance: none; flex: 1; 
                background: rgba(255,255,255,0.15); height: 6px; border-radius: 3px; 
                cursor: pointer; outline: none; margin: 12px 0; touch-action: none;
            }
            #wp-progress {
                height: 6px;
                margin: 0;
                border-radius: 4px;
            }
            input[type=range]::-webkit-slider-thumb {
                -webkit-appearance: none; appearance: none;
                width: 16px; height: 16px; border-radius: 50%; background: var(--wp-primary, #A8C7FA); 
                cursor: pointer; box-shadow: 0 0 8px rgba(0,0,0,0.4); transition: transform 0.2s cubic-bezier(0.4, 0, 0.2, 1);
            }
            #wp-progress::-webkit-slider-thumb {
                width: 14px;
                height: 14px;
            }
            input[type=range]:active::-webkit-slider-thumb { transform: scale(1.3); }
            input[type=range]::-moz-range-thumb {
                width: 16px; height: 16px; border-radius: 50%; background: var(--wp-primary, #A8C7FA); 
                cursor: pointer; border: none; box-shadow: 0 0 8px rgba(0,0,0,0.4); transition: transform 0.2s cubic-bezier(0.4, 0, 0.2, 1);
            }
            #wp-progress::-moz-range-thumb {
                width: 14px;
                height: 14px;
            }
            input[type=range]:active::-moz-range-thumb { transform: scale(1.3); }
            .wp-center-row { display: flex; justify-content: center; align-items: center; gap: 16px; margin-top: 2px; flex-wrap: nowrap; }
            button { background: rgba(255,255,255,0.0); border: none; color: #E3E3E3; cursor: pointer; padding: 8px; display: flex; align-items: center; justify-content: center; border-radius: 50%; transition: all 0.2s ease; width: 44px; height: 44px; flex-shrink: 0; touch-action: manipulation; }
            @media (hover: hover) and (pointer: fine) {
                button:hover { background: rgba(255,255,255,0.12); transform: scale(1.05); }
            }
            @media (pointer: coarse), (any-pointer: coarse) {
                #wp-progress { height: 8px; }
                #wp-progress::-webkit-slider-thumb { width: 22px; height: 22px; }
                #wp-progress::-moz-range-thumb { width: 22px; height: 22px; }
                input[type=range]::-webkit-slider-thumb { width: 20px; height: 20px; }
                input[type=range]::-moz-range-thumb { width: 20px; height: 20px; }
                .wp-progress-wrapper { min-height: 44px; }
                .speed-pill, .eq-preset-pill { min-width: 44px; min-height: 44px; }
                .quality-option, .popover-close, #wp-enhance-reset-btn,
                .wp-skip-undo, .wp-error-retry { min-height: 44px; }
                .popover-close { min-width: 44px; }
            }
            .webplayer-gesture-zone.wp-compact .webplayer-ui-wrapper {
                bottom: 10px; padding: 10px 14px; border-radius: 20px; gap: 8px; width: calc(100% - 16px);
            }
            .webplayer-gesture-zone.wp-compact.wp-fullscreen .webplayer-ui-wrapper {
                bottom: max(14px, calc(8px + env(safe-area-inset-bottom, 0px)));
                width: calc(100% - 20px - env(safe-area-inset-left, 0px) - env(safe-area-inset-right, 0px));
            }
            .webplayer-gesture-zone.wp-compact .wp-center-row {
                flex-wrap: nowrap; overflow-x: auto; justify-content: flex-start; gap: 8px;
                padding-bottom: 2px; scrollbar-width: none; scroll-snap-type: x proximity;
            }
            .webplayer-gesture-zone.wp-compact .wp-center-row::-webkit-scrollbar { display: none; }
            .webplayer-gesture-zone.wp-compact .wp-center-row > * { scroll-snap-align: center; }
            .webplayer-gesture-zone.wp-compact .wp-center-row.can-scroll-right { -webkit-mask-image: linear-gradient(to right, black calc(100% - 24px), transparent); mask-image: linear-gradient(to right, black calc(100% - 24px), transparent); }
            .webplayer-gesture-zone.wp-compact .wp-center-row.can-scroll-left { -webkit-mask-image: linear-gradient(to right, transparent, black 24px, black 100%); mask-image: linear-gradient(to right, transparent, black 24px, black 100%); }
            .webplayer-gesture-zone.wp-compact .wp-center-row.can-scroll-left.can-scroll-right { -webkit-mask-image: linear-gradient(to right, transparent, black 24px, black calc(100% - 24px), transparent); mask-image: linear-gradient(to right, transparent, black 24px, black calc(100% - 24px), transparent); }
            .webplayer-gesture-zone.wp-compact .wp-progress-row { font-size: 13px; gap: 8px; }
            .webplayer-gesture-zone.wp-short .webplayer-ui-wrapper { bottom: 8px; padding: 8px 12px; gap: 6px; border-radius: 16px; }
            .webplayer-gesture-zone.wp-short .wp-progress-wrapper { min-height: 28px; }
            .webplayer-gesture-zone.wp-micro .webplayer-ui-wrapper { bottom: 4px; padding: 6px 8px; gap: 4px; border-radius: 12px; }
            .webplayer-gesture-zone.wp-micro .wp-progress-wrapper { min-height: 22px; }
            .webplayer-gesture-zone.wp-tiny .webplayer-ui-wrapper { padding: 8px 10px; }
            .webplayer-gesture-zone.wp-tiny .preamp-row { flex-direction: column; align-items: stretch; gap: 4px; }
            .speed-pills { display: flex; align-items: center; gap: 6px; margin: 0; flex-wrap: wrap; }
            .speed-pill { font-size: 13px; font-weight: 600; padding: 0 12px; height: 32px; border-radius: 16px; background: rgba(255,255,255,0.06); color: #C4C7C5; transition: all 0.3s ease; border: 1px solid rgba(255,255,255,0.08); width: auto; display: flex; align-items: center; }
            .speed-pill:hover { background: rgba(255,255,255,0.15); color: #E3E3E3; transform: scale(1); }
            .speed-pill.active { background: var(--wp-primary, #A8C7FA); color: #062E6F; border-color: transparent; box-shadow: 0 0 14px rgba(168, 199, 250, 0.5); box-shadow: 0 0 14px color-mix(in srgb, var(--wp-primary, #A8C7FA) 55%, transparent); }
            .popover-card {
                position: absolute; bottom: calc(100% + 12px); right: 0; left: auto;
                background: rgba(26, 29, 36, 0.95); backdrop-filter: blur(24px); -webkit-backdrop-filter: blur(24px);
                border: 1px solid rgba(255,255,255,0.08); border-radius: 16px; padding: 16px;
                display: none; flex-direction: column; gap: 16px; z-index: 60;
                box-shadow: 0px 8px 16px 2px rgba(0,0,0,0.2);
                max-width: 100%;
                max-height: max(120px, calc(var(--wp-host-h, 60vh) - 140px));
                overflow-y: auto; overscroll-behavior: contain;
            }
            .popover-card.active { display: flex; animation: wp-slideUp 0.2s cubic-bezier(0.4,0,0.2,1); }
            .popover-header {
                display: flex; align-items: center; justify-content: space-between; gap: 12px;
                font-size: 16px; font-weight: 600; color: #E3E3E3;
            }
            .popover-close {
                width: 36px; height: 36px; border-radius: 50%;
                opacity: 0.8; transition: opacity 0.2s ease;
            }
            .popover-close:hover { opacity: 1; }
            .speed-popover { width: min(340px, 100%); right: 0; gap: 16px; }
            .speed-fine-tune {
                display: flex; flex-direction: column; gap: 10px;
                background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.08);
                border-radius: 12px; padding: 12px;
            }
            #wp-speed-micro-label {
                font-size: 1.15rem; font-weight: 700; color: var(--wp-primary, #A8C7FA);
                font-variant-numeric: tabular-nums;
            }
            #wp-speed-micro-range {
                width: 100%; cursor: pointer; height: 6px;
            }
            .webplayer-feedback {
                position: absolute; top: 18%;
                background: rgba(10, 10, 15, 0.75); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
                padding: 10px 24px; border-radius: 32px; font-size: 1.05rem; font-weight: 600;
                opacity: 0; pointer-events: none; transition: opacity 0.2s cubic-bezier(0.4, 0, 0.2, 1), left 0.15s ease, right 0.15s ease;
                z-index: 20; white-space: nowrap; border: 1px solid rgba(255,255,255,0.08); box-shadow: 0px 8px 16px 2px rgba(0,0,0,0.2); color: white;
                left: 50%; transform: translateX(-50%); max-width: calc(100% - 24px); overflow: hidden; text-overflow: ellipsis;
            }
            .webplayer-gesture-zone.wp-fullscreen .webplayer-feedback {
                top: max(18%, calc(env(safe-area-inset-top, 0px) + 12px));
            }
            .webplayer-feedback.feedback-left  { left: 12%; right: auto; transform: none; }
            .webplayer-feedback.feedback-right { left: auto; right: 12%; transform: none; }
            .webplayer-gesture-zone {
                position: absolute; inset: 0; pointer-events: auto;
                touch-action: pan-y pinch-zoom; user-select: none; -webkit-user-select: none; -webkit-touch-callout: none;
                overflow: hidden;
                z-index: 10;
            }
            .wp-ripple {
                position: absolute; border-radius: 50%; background: var(--wp-primary, #A8C7FA);
                transform: scale(0); opacity: 0.5; pointer-events: none;
                animation: wp-ripple-anim 0.5s cubic-bezier(0.4, 0, 0.2, 1) forwards;
                box-shadow: 0 0 20px rgba(168, 199, 250, 0.6);
                box-shadow: 0 0 20px color-mix(in srgb, var(--wp-primary, #A8C7FA) 60%, transparent);
            }
            @keyframes wp-ripple-anim { to { transform: scale(4.5); opacity: 0; } }
            .quality-dropdown { 
                position: absolute; bottom: calc(100% + 12px); right: 0; left: auto;
                background: rgba(26, 29, 36, 0.95); backdrop-filter: blur(24px); -webkit-backdrop-filter: blur(24px);
                border: 1px solid rgba(255,255,255,0.08); border-radius: 16px; padding: 8px; flex-direction: column; gap: 4px; 
                z-index: 60; box-shadow: 0px 8px 16px 2px rgba(0,0,0,0.2); min-width: 140px; max-width: 100%; display: none; 
                max-height: max(120px, calc(var(--wp-host-h, 60vh) - 140px)); overflow-y: auto; overscroll-behavior: contain;
            }
            .webplayer-gesture-zone.wp-short-popover .popover-card,
            .webplayer-gesture-zone.wp-short-popover .quality-dropdown {
                bottom: 0;
                max-height: max(100px, calc(var(--wp-host-h, 220px) - 20px));
            }
            .quality-dropdown.open { display: flex; animation: wp-slideUp 0.2s cubic-bezier(0.4,0,0.2,1); }
            @keyframes wp-slideUp { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
            .quality-option { font-size: 13px; font-weight: 500; padding: 10px 16px; border-radius: 10px; width: 100%; text-align: left; background: none; color: #C4C7C5; border: none; cursor: pointer; transition: 0.2s; display: flex; align-items: center; justify-content: flex-start; }
            .quality-option:hover { background: rgba(255,255,255,0.1); color: #E3E3E3; }
            .quality-option.active { color: var(--wp-primary, #A8C7FA); background: rgba(255,255,255,0.05); }
            .eq-presets { display: flex; gap: 8px; flex-wrap: wrap; justify-content: center; }
            .eq-preset-pill { font-size: 13px; font-weight: 600; padding: 0 12px; height: 32px; border-radius: 16px; background: rgba(255,255,255,0.06); color: #C4C7C5; transition: all 0.3s ease; border: 1px solid rgba(255,255,255,0.08); display: flex; align-items: center; justify-content: center; cursor: pointer; }
            .eq-preset-pill:hover { background: rgba(255,255,255,0.15); color: #E3E3E3; transform: scale(1); }
            .eq-preset-pill.active { background: var(--wp-primary, #A8C7FA); color: #062E6F; border-color: transparent; box-shadow: 0 0 12px rgba(168, 199, 250, 0.4); box-shadow: 0 0 12px color-mix(in srgb, var(--wp-primary, #A8C7FA) 45%, transparent); }
            .eq-sliders { display: flex; flex-direction: column; gap: 10px; margin-top: 10px; }
            .preamp-row { display: flex; align-items: center; gap: 12px; font-size: 13px; font-weight: 500; color: #E3E3E3; }
            #wp-enhance-reset-btn { width: 100%; padding: 8px; border-radius: 12px; background: rgba(255,255,255,0.06); color: #C4C7C5; font-size: 13px; font-weight: 600; border: 1px solid rgba(255,255,255,0.08); transition: all 0.2s; margin-top: 8px; justify-content: center; cursor: pointer; }
            #wp-enhance-reset-btn:hover { background: rgba(255,255,255,0.12); color: #E3E3E3; }
            .enhance-popover { width: min(340px, 100%); right: 0; gap: 12px; }
            button.has-active-effect { position: relative; }
            button.has-active-effect::after {
                content: ''; position: absolute; bottom: 3px; right: 3px;
                width: 6px; height: 6px; border-radius: 50%;
                background: var(--wp-primary, #A8C7FA);
                box-shadow: 0 0 6px rgba(168, 199, 250, 0.6);
            }
            @media (prefers-reduced-motion: reduce) {
                *, *::before, *::after {
                    animation-duration: 0.01ms !important;
                    animation-iteration-count: 1 !important;
                    transition-duration: 0.01ms !important;
                }
            }
            [data-tooltip] { position: relative; }
            @media (hover: hover) and (pointer: fine) {
                [data-tooltip]:hover::after {
                    content: attr(data-tooltip);
                    position: absolute; bottom: calc(100% + 8px); left: 50%; transform: translateX(-50%);
                    background: rgba(26, 29, 36, 0.92); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
                    padding: 6px 12px; border-radius: 8px; font-size: 12px; font-weight: 500; color: #E3E3E3;
                    white-space: nowrap; pointer-events: none; z-index: 100;
                    border: 1px solid rgba(255,255,255,0.08); box-shadow: 0 4px 12px rgba(0,0,0,0.3);
                    animation: wp-tooltipIn 0.15s ease-out;
                }
            }
            @keyframes wp-tooltipIn { from { opacity: 0; transform: translateX(-50%) translateY(4px); } to { opacity: 1; transform: translateX(-50%) translateY(0); } }
            .popover-card.closing { animation: wp-slideDown 0.2s cubic-bezier(0.4, 0, 0.2, 1) forwards; pointer-events: none; }
            .quality-dropdown.closing { animation: wp-slideDown 0.2s cubic-bezier(0.4, 0, 0.2, 1) forwards; pointer-events: none; }
            @keyframes wp-slideDown { from { opacity: 1; transform: translateY(0); } to { opacity: 0; transform: translateY(10px); } }
            .wp-progress-wrapper { position: relative; flex: 1; display: flex; align-items: center; }
            .wp-progress-wrapper input[type=range] { width: 100%; z-index: 2; }
            .sb-segment-marker { position: absolute; top: 50%; transform: translateY(-50%); height: 6px; pointer-events: none; z-index: 1; border-radius: 2px; opacity: 0.7; }
            .wp-seek-tooltip {
                position: absolute; bottom: calc(100% + 10px); transform: translateX(-50%);
                background: rgba(26, 29, 36, 0.92); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
                padding: 5px 10px; border-radius: 8px; font-size: 13px; font-weight: 600; color: #E3E3E3;
                white-space: nowrap; pointer-events: none; z-index: 100; opacity: 0; transition: opacity 0.15s;
                border: 1px solid rgba(255,255,255,0.08); font-variant-numeric: tabular-nums;
            }
            .wp-seek-tooltip.visible { opacity: 1; }
            .wp-volume-group { display: flex; align-items: center; gap: 2px; }
            .wp-volume-slider {
                width: 0; opacity: 0; transition: width 0.2s ease, opacity 0.2s ease; overflow: hidden;
                margin: 0 !important; height: 4px !important;
            }
            .wp-volume-group:hover .wp-volume-slider,
            .wp-volume-slider:focus-within { width: 72px; opacity: 1; }
            @media (hover: none), (pointer: coarse) {
                .wp-volume-slider { width: 0 !important; opacity: 0 !important; margin: 0 !important; pointer-events: none; }
            }
            .wp-badges-container {
                position: absolute; top: 12px; right: 12px;
                display: flex; flex-direction: column; align-items: flex-end; gap: 6px;
                z-index: 25; pointer-events: none;
            }
            .webplayer-gesture-zone.wp-fullscreen .wp-badges-container {
                top: calc(12px + env(safe-area-inset-top, 0px));
                right: calc(12px + env(safe-area-inset-right, 0px));
            }
            .wp-skip-badge {
                background: var(--wp-primary, #A8C7FA); color: #062E6F;
                padding: 8px 16px; border-radius: 20px; font-size: 13px; font-weight: 600;
                display: none; opacity: 0; transition: opacity 0.2s; pointer-events: none;
                white-space: nowrap;
            }
            .wp-skip-badge.showing { opacity: 1; }
            .wp-skip-undo {
                background: rgba(26, 29, 36, 0.85); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
                border: 1px solid rgba(255,255,255,0.15); color: #E3E3E3;
                padding: 6px 16px; border-radius: 16px; font-size: 13px; font-weight: 600;
                display: none; opacity: 0; transition: opacity 0.2s; cursor: pointer;
                white-space: nowrap; width: auto; height: auto; pointer-events: none;
            }
            .wp-skip-undo.showing { opacity: 1; pointer-events: auto; }
            .wp-skip-undo:hover { background: rgba(255,255,255,0.15); }
            .wp-error-overlay {
                position: absolute; inset: 0; display: none; flex-direction: column; align-items: center; justify-content: center;
                background: rgba(10, 10, 15, 0.85); z-index: 50; gap: 12px; padding: 24px; text-align: center;
            }
            .wp-error-overlay.visible { display: flex; }
            .wp-error-type { font-size: 16px; font-weight: 700; color: #F28B82; }
            .wp-error-msg { font-size: 14px; color: #C4C7C5; max-width: 400px; line-height: 1.5; }
            .wp-error-retry {
                padding: 8px 24px; border-radius: 20px; background: var(--wp-primary, #A8C7FA); color: #062E6F;
                font-size: 14px; font-weight: 600; cursor: pointer; border: none; margin-top: 8px; transition: transform 0.15s;
                width: auto; height: auto;
            }
            .wp-error-retry:hover { transform: scale(1.05); background: var(--wp-primary, #A8C7FA); }
        `;
        shadow.appendChild(styles);

        // U6: Sync theme (storage key is "purple"; accept legacy "amethyst")
        const applyThemeColor = (themeName) => {
            if (isCleanedUp) return;
            const key = themeName === "amethyst" ? "purple" : themeName;
            const colors = { blue: "#A8C7FA", purple: "#D0BCFF", emerald: "#82C99E" };
            shadowHost.style.setProperty("--wp-primary", colors[key] || colors.blue);
        };
        // Bug #4: Track storage listeners so cleanup can remove them
        const _wpThemeChangeHandler = (changes) => {
            if (changes.wp_theme) applyThemeColor(changes.wp_theme.newValue);
        };
        if (hasValidExtensionContext()) {
            try {
                chrome.storage.local.get(["wp_theme"], (res) => {
                    if (getRuntimeLastErrorMessage() || isCleanedUp) return;
                    applyThemeColor(res?.wp_theme);
                });
                chrome.storage.onChanged.addListener(_wpThemeChangeHandler);
            } catch (_) {}
        }

        uiWrapper = document.createElement("div");
        uiWrapper.className = "webplayer-ui-wrapper";
        // Bug 4: Use createContextualFragment instead of DOMParser for proper document context
        const range = document.createRange();
        range.selectNode(getRootContainer() || document.documentElement); // OB4: Safely handle missing body in iframes
        const fragment = range.createContextualFragment(`
            <div class="wp-progress-row">
                <span class="wp-time-display"><span id="wp-time-cur">0:00</span> / <span id="wp-time-dur">--:--</span></span>
                <div class="wp-progress-wrapper" id="wp-progress-wrapper">
                    <input type="range" id="wp-progress" min="0" max="100" step="0.1" value="0">
                    <div class="wp-seek-tooltip" id="wp-seek-tooltip">0:00</div>
                </div>
            </div>
            <div class="wp-center-row">
                <div class="wp-volume-group">
                    <button id="wp-mute" title="Mute" aria-label="Mute"></button>
                    <input type="range" class="wp-volume-slider" id="wp-volume" min="0" max="1" step="0.01" value="1" aria-label="Volume">
                </div>
                <button id="wp-skip-back" title="Seek back 10 seconds" aria-label="Seek back 10 seconds"></button>
                <button id="wp-play" title="Play / Pause" aria-label="Play"></button>
                <button id="wp-skip-fwd" title="Seek forward 10 seconds" aria-label="Seek forward 10 seconds"></button>
                <div class="quality-container" id="wp-quality-container" style="display:none;">
                    <button id="wp-quality-btn" title="Quality" aria-label="Quality">
                        <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.06-.94l2.03-1.58c.18-.14.23-.41.12-.61l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94L14.4 2.81c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.43.17-.47.41L9.25 5.35C8.66 5.59 8.12 5.92 7.63 6.29L5.24 5.33c-.22-.08-.47 0-.59.22L2.73 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.08.62-.08.94s.03.64.08.94l-2.03 1.58c-.18.14-.23.41-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .43-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.49-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z"/></svg>
                    </button>
                </div>
                <button id="wp-speed-toggle-btn" title="Playback speed" aria-label="Playback speed">
                    <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M8 5v14l11-7L8 5zm-3 0h2v14H5V5zm16.5 7l-2.5-2.5V11h-2v2h2v1.5L21.5 12z"/></svg>
                </button>
                <button id="wp-enhance-toggle-btn" title="Video Enhancer" aria-label="Video Enhancer"></button>
                <button id="wp-standalone" title="Launch Standalone Player" aria-label="Launch Standalone Player"></button>
                <button id="wp-pip" title="Picture in picture" aria-label="Picture in picture"></button>
                <button id="wp-fs" title="Fullscreen" aria-label="Fullscreen"></button>
                <button id="wp-rotate" title="Rotate" aria-label="Rotate"></button>
                <button id="wp-exit" title="Exit WebPlayer" aria-label="Exit WebPlayer"></button>
            </div>
            <div class="quality-dropdown" id="wp-quality-dropdown"></div>
            <div class="popover-card speed-popover" id="wp-speed-popover">
                <div class="popover-header">
                    <span>Playback Speed</span>
                    <button class="popover-close" id="wp-speed-close-btn" title="Close playback speed" aria-label="Close playback speed"></button>
                </div>
                <div class="speed-pills" id="wp-speed-pills">
                    <button class="speed-pill" data-speed="0.25">0.25×</button>
                    <button class="speed-pill" data-speed="0.5">0.5×</button>
                    <button class="speed-pill active" data-speed="1">1×</button>
                    <button class="speed-pill" data-speed="1.5">1.5×</button>
                    <button class="speed-pill" data-speed="2">2×</button>
                    <button class="speed-pill" data-speed="3">3×</button>
                </div>
                <div class="speed-fine-tune">
                    <span id="wp-speed-micro-label">1.00×</span>
                    <input type="range" id="wp-speed-micro-range" min="0.25" max="3" step="0.05" value="1" aria-label="Fine-tune playback speed">
                </div>
            </div>
            <div class="popover-card enhance-popover" id="wp-enhance-popover">
                <div class="popover-header">
                    <span>Video Enhancer</span>
                    <button class="popover-close" id="wp-enhance-close-btn" title="Close enhancer" aria-label="Close enhancer"></button>
                </div>
                <div class="eq-presets" id="wp-enhance-presets">
                    <button class="eq-preset-pill active" data-preset="reset">Reset</button>
                    <button class="eq-preset-pill" data-preset="anime">Anime</button>
                    <button class="eq-preset-pill" data-preset="cinema">Cinema</button>
                    <button class="eq-preset-pill" data-preset="sports">Sports</button>
                </div>
                <div class="eq-sliders">
                    <div class="preamp-row">
                        <label style="flex:1" for="wp-enhance-sharpen">Sharpen (<span id="wp-enhance-sharpen-val">0.0</span>)</label>
                        <input type="range" id="wp-enhance-sharpen" min="0" max="2" step="0.1" value="0" style="flex:2" aria-label="Sharpen">
                    </div>
                    <div class="preamp-row">
                        <label style="flex:1" for="wp-enhance-saturate">Saturation (<span id="wp-enhance-saturate-val">1.0</span>)</label>
                        <input type="range" id="wp-enhance-saturate" min="0" max="3" step="0.1" value="1" style="flex:2" aria-label="Saturation">
                    </div>
                    <div class="preamp-row">
                        <label style="flex:1" for="wp-enhance-contrast">Contrast (<span id="wp-enhance-contrast-val">1.0</span>)</label>
                        <input type="range" id="wp-enhance-contrast" min="0.5" max="2.5" step="0.1" value="1" style="flex:2" aria-label="Contrast">
                    </div>
                    <div class="preamp-row">
                        <label style="flex:1" for="wp-enhance-brightness">Brightness (<span id="wp-enhance-brightness-val">1.0</span>)</label>
                        <input type="range" id="wp-enhance-brightness" min="0.1" max="2.5" step="0.1" value="1" style="flex:2" aria-label="Brightness">
                    </div>
                </div>
                <button id="wp-enhance-reset-btn">Reset Enhancer</button>
            </div>
        `);
        uiWrapper.appendChild(fragment);

        // U12: Add hidden SVG filter for Video Enhancer sharpening
        // B4: Append to main document (not shadow DOM) so CSS url(#...) resolves correctly on the video element
        if (!document.getElementById("wp-sharpen-svg-content")) {
            const svgNS = "http://www.w3.org/2000/svg";
            const wpSvg = document.createElementNS(svgNS, "svg");
            wpSvg.id = "wp-sharpen-svg-content";
            wpSvg.style.cssText = "position:absolute;pointer-events:none;width:0;height:0;";
            const wpFilter = document.createElementNS(svgNS, "filter");
            wpFilter.id = "wp-sharpen-content";
            const wpMatrix = document.createElementNS(svgNS, "feConvolveMatrix");
            wpMatrix.id = "wp-sharpen-matrix-content";
            wpMatrix.setAttribute("order", "3 3");
            wpMatrix.setAttribute("preserveAlpha", "true");
            wpMatrix.setAttribute("kernelMatrix", "0 0 0 0 1 0 0 0 0");
            wpFilter.appendChild(wpMatrix);
            wpSvg.appendChild(wpFilter);
            getRootContainer()?.appendChild(wpSvg);
        }
        setSVG(uiWrapper.querySelector("#wp-skip-back"), IC.skipBack);
        setSVG(uiWrapper.querySelector("#wp-play"), IC.play);
        setSVG(uiWrapper.querySelector("#wp-skip-fwd"), IC.skipFwd);
        setSVG(uiWrapper.querySelector("#wp-standalone"), IC.launch);
        setSVG(uiWrapper.querySelector("#wp-pip"), IC.pip);
        setSVG(uiWrapper.querySelector("#wp-fs"), IC.fullscreen);
        setSVG(uiWrapper.querySelector("#wp-rotate"), IC.rotate);
        setSVG(uiWrapper.querySelector("#wp-exit"), IC.close);
        setSVG(uiWrapper.querySelector("#wp-speed-close-btn"), IC.close);
        setSVG(uiWrapper.querySelector("#wp-enhance-toggle-btn"), IC.enhance);
        setSVG(uiWrapper.querySelector("#wp-enhance-close-btn"), IC.close);
        setSVG(uiWrapper.querySelector("#wp-mute"), IC.volumeUp);

        // U4: Convert title attrs to glassmorphic data-tooltip
        uiWrapper.querySelectorAll('[title]').forEach(el => {
            el.setAttribute('data-tooltip', el.getAttribute('title'));
            el.removeAttribute('title');
        });

        const feedbackOverlay = document.createElement("div");
        feedbackOverlay.className = "webplayer-feedback";

        gestureZone = document.createElement("div");
        gestureZone.className = "webplayer-gesture-zone";

        // DOM structure: gestureZone is the root interaction layer.
        // uiWrapper, feedbackOverlay, etc. are CHILDREN of gestureZone so that
        // touch events on buttons bubble through gestureZone and we can check
        // e.target to distinguish control taps from gesture taps.
        gestureZone.appendChild(uiWrapper);
        gestureZone.appendChild(feedbackOverlay);
        shadow.appendChild(gestureZone);

        // U9: Skip badge + undo button inside a dedicated stack container
        const badgesContainer = document.createElement("div");
        badgesContainer.className = "wp-badges-container";
        const skipBadge = document.createElement("div");
        skipBadge.className = "wp-skip-badge";
        const skipUndoBtn = document.createElement("button");
        skipUndoBtn.className = "wp-skip-undo";
        skipUndoBtn.textContent = "Undo";
        badgesContainer.appendChild(skipBadge);
        badgesContainer.appendChild(skipUndoBtn);
        gestureZone.appendChild(badgesContainer);

        // U2: Error overlay (Bug 2: use createElement instead of innerHTML to avoid XSS risk)
        const errorOverlay = document.createElement("div");
        errorOverlay.className = "wp-error-overlay";
        const errTypeDiv = document.createElement("div");
        errTypeDiv.className = "wp-error-type";
        errTypeDiv.id = "wp-error-type";
        errTypeDiv.textContent = "Error";
        const errMsgDiv = document.createElement("div");
        errMsgDiv.className = "wp-error-msg";
        errMsgDiv.id = "wp-error-msg";
        const errRetryButton = document.createElement("button");
        errRetryButton.className = "wp-error-retry";
        errRetryButton.id = "wp-error-retry";
        errRetryButton.textContent = "Retry";
        errorOverlay.appendChild(errTypeDiv);
        errorOverlay.appendChild(errMsgDiv);
        errorOverlay.appendChild(errRetryButton);
        gestureZone.appendChild(errorOverlay);

        let brightnessChangedByGesture = false;

        // --- Video Enhancer Sync ---
        const sharpenMatrixContent = document.getElementById("wp-sharpen-matrix-content"); // B4: Query from main document
        let enhanceStateContent = { sharpen: 0, saturate: 1, contrast: 1, brightness: 1 };
        
        const applyContentEnhancements = (settings) => {
            if (!settings || isCleanedUp || !video.isConnected) return;
            enhanceStateContent = { ...enhanceStateContent, ...settings };
            const { sharpen, saturate, contrast, brightness } = enhanceStateContent;
            
            if (sharpen > 0 && sharpenMatrixContent) {
                const center = 1 + (4 * sharpen);
                const edge = -sharpen;
                sharpenMatrixContent.setAttribute("kernelMatrix", `0 ${edge} 0 ${edge} ${center} ${edge} 0 ${edge} 0`);
            }

            let filterStr = "";
            if (brightness !== 1) filterStr += `brightness(${brightness}) `;
            if (contrast !== 1)   filterStr += `contrast(${contrast}) `;
            if (saturate !== 1)   filterStr += `saturate(${saturate}) `;
            if (sharpen > 0)      filterStr += `url(#wp-sharpen-content) `;

            // Apply directly to the injected video element
            video.style.filter = filterStr.trim() || video.dataset.wpOriginalFilter || "";

            // U11: Toggle active-effect indicator on enhance button
            const isEnhanceActive = sharpen !== 0 || saturate !== 1 || contrast !== 1 || brightness !== 1;
            if (enhanceToggleBtn) enhanceToggleBtn.classList.toggle("has-active-effect", isEnhanceActive);
            
            // Sync with local swipe variable
            currentBrightness = brightness;
            if (typeof syncEnhanceUIContent === "function") syncEnhanceUIContent();
        };

        const enhanceSharpen = uiWrapper.querySelector("#wp-enhance-sharpen");
        const enhanceSaturate = uiWrapper.querySelector("#wp-enhance-saturate");
        const enhanceContrast = uiWrapper.querySelector("#wp-enhance-contrast");
        const enhanceBrightness = uiWrapper.querySelector("#wp-enhance-brightness");
        const enhancePresets = uiWrapper.querySelectorAll("#wp-enhance-presets .eq-preset-pill");
        const enhanceResetBtn = uiWrapper.querySelector("#wp-enhance-reset-btn");

        const ENHANCE_PRESETS = {
            reset:  { sharpen: 0,   saturate: 1.0, contrast: 1.0, brightness: 1.0 },
            anime:  { sharpen: 0.8, saturate: 1.3, contrast: 1.1, brightness: 1.0 },
            cinema: { sharpen: 0.3, saturate: 0.9, contrast: 1.2, brightness: 1.0 },
            sports: { sharpen: 0.5, saturate: 1.2, contrast: 1.1, brightness: 1.1 },
        };

        const syncEnhanceUIContent = () => {
            if (!enhanceSharpen) return;
            enhanceSharpen.value = enhanceStateContent.sharpen;
            enhanceSaturate.value = enhanceStateContent.saturate;
            enhanceContrast.value = enhanceStateContent.contrast;
            enhanceBrightness.value = enhanceStateContent.brightness;
            
            const _sharpVal = uiWrapper.querySelector("#wp-enhance-sharpen-val");
            const _satVal = uiWrapper.querySelector("#wp-enhance-saturate-val");
            const _contVal = uiWrapper.querySelector("#wp-enhance-contrast-val");
            const _brightVal = uiWrapper.querySelector("#wp-enhance-brightness-val");
            if (_sharpVal) _sharpVal.textContent = parseFloat(enhanceStateContent.sharpen).toFixed(1);
            if (_satVal) _satVal.textContent = parseFloat(enhanceStateContent.saturate).toFixed(1);
            if (_contVal) _contVal.textContent = parseFloat(enhanceStateContent.contrast).toFixed(1);
            if (_brightVal) _brightVal.textContent = parseFloat(enhanceStateContent.brightness).toFixed(1);

            enhancePresets.forEach(btn => {
                btn.classList.toggle("active", btn.dataset.preset === (enhanceStateContent.preset || "reset"));
            });
        };

        let _enhanceStorageDebounce;
        const updateEnhanceValContent = (key, val, fromGesture = false) => {
            if (key === "brightness" && !fromGesture) brightnessChangedByGesture = false;
            enhanceStateContent[key] = parseFloat(val);
            enhanceStateContent.preset = null;
            clearTimeout(_enhanceStorageDebounce);
            // Bug 11: Increased debounce to 600ms to reduce storage writes during rapid slider dragging
            _enhanceStorageDebounce = setTimeout(() => {
                if (!hasValidExtensionContext() || isCleanedUp) return;
                try { chrome.storage.local.set({ wp_enhancer_settings: enhanceStateContent }, () => { getRuntimeLastErrorMessage(); }); } catch (_) {}
            }, 600);
            applyContentEnhancements(enhanceStateContent);
        };

        [enhanceSharpen, enhanceSaturate, enhanceContrast, enhanceBrightness].forEach(el => {
            if (!el) return;
            on(el, "input", () => {
                if (el === enhanceSharpen) updateEnhanceValContent("sharpen", el.value);
                if (el === enhanceSaturate) updateEnhanceValContent("saturate", el.value);
                if (el === enhanceContrast) updateEnhanceValContent("contrast", el.value);
                if (el === enhanceBrightness) updateEnhanceValContent("brightness", el.value);
            });
        });

        enhancePresets.forEach(btn => {
            on(btn, "click", () => {
                const p = btn.dataset.preset;
                brightnessChangedByGesture = false;
                enhanceStateContent = { ...ENHANCE_PRESETS[p], preset: p };
                if (hasValidExtensionContext()) {
                    try { chrome.storage.local.set({ wp_enhancer_settings: enhanceStateContent }, () => { getRuntimeLastErrorMessage(); }); } catch (_) {}
                }
                applyContentEnhancements(enhanceStateContent);
            });
        });

        if (enhanceResetBtn) {
            on(enhanceResetBtn, "click", () => {
                brightnessChangedByGesture = false;
                enhanceStateContent = { ...ENHANCE_PRESETS["reset"], preset: "reset" };
                if (hasValidExtensionContext()) {
                    try { chrome.storage.local.set({ wp_enhancer_settings: enhanceStateContent }, () => { getRuntimeLastErrorMessage(); }); } catch (_) {}
                }
                applyContentEnhancements(enhanceStateContent);
            });
        }

        // Bug #4: Track storage listener for cleanup
        const _wpEnhanceChangeHandler = (changes) => {
            if (changes.wp_enhancer_settings) applyContentEnhancements(changes.wp_enhancer_settings.newValue);
        };
        if (hasValidExtensionContext()) {
            try {
                chrome.storage.local.get(["wp_enhancer_settings"], (res) => {
                    if (getRuntimeLastErrorMessage() || isCleanedUp) return;
                    applyContentEnhancements(res?.wp_enhancer_settings);
                });
                chrome.storage.onChanged.addListener(_wpEnhanceChangeHandler);
            } catch (_) {}
        }
        // ---------------------------

        const ytPlayer = video.closest('.html5-video-player');
        const qDropdown = uiWrapper.querySelector("#wp-quality-dropdown");
        const qContainer = uiWrapper.querySelector("#wp-quality-container");
        const centerRow = uiWrapper.querySelector('.wp-center-row');
        let updateScrollIndicator = () => {};
        qDropdown.setAttribute("role", "listbox");

        if (ytPlayer && ytPlayer.getAvailableQualityLevels) {
            const updateQualityMenu = () => {
                const levels = ytPlayer.getAvailableQualityLevels();
                if (levels && levels.length > 0) {
                    qContainer.style.display = "flex";
                    qDropdown.textContent = "";
                    
                    // Add Auto if not present or just list all
                    if (levels.length > 1 && !levels.includes("auto")) {
                        const autoBtn = document.createElement("button");
                        autoBtn.className = "quality-option active";
                        autoBtn.textContent = "Auto";
                        autoBtn.dataset.value = "auto";
                        autoBtn.setAttribute("role", "option");
                        autoBtn.setAttribute("aria-selected", "true");
                        autoBtn.tabIndex = 0;
                        qDropdown.appendChild(autoBtn);
                    }

                    levels.forEach(l => {
                        if (l === "auto" && levels.length === 1) return; // Skip if it's only auto
                        const btn = document.createElement("button");
                        btn.className = "quality-option" + (l === "auto" ? " active" : "");
                        btn.textContent = l === "auto" ? "Auto" : l;
                        btn.dataset.value = l;
                        btn.setAttribute("role", "option");
                        btn.setAttribute("aria-selected", l === "auto" ? "true" : "false");
                        btn.tabIndex = 0;
                        qDropdown.appendChild(btn);
                    });
                    requestAnimationFrame(updateScrollIndicator);
                }
            };
            updateQualityMenu();
            on(video, "loadedmetadata", updateQualityMenu);
            on(qDropdown, "click", e => {
                const btn = e.target.closest(".quality-option");
                if (!btn) return;
                qDropdown.querySelectorAll(".quality-option").forEach(b => {
                    b.classList.remove("active");
                    b.setAttribute("aria-selected", "false");
                });
                btn.classList.add("active");
                btn.setAttribute("aria-selected", "true");
                ytPlayer.setPlaybackQualityRange(btn.dataset.value);
                qDropdown.classList.remove("open");
                qBtn.setAttribute("aria-expanded", "false");
                showControls();
            });
        }

        const qBtn = uiWrapper.querySelector("#wp-quality-btn");
        const speedToggleBtn = uiWrapper.querySelector("#wp-speed-toggle-btn");
        const speedPopover = uiWrapper.querySelector("#wp-speed-popover");
        const speedCloseBtn = uiWrapper.querySelector("#wp-speed-close-btn");
        const speedPillsEl = uiWrapper.querySelector("#wp-speed-pills");
        const speedMicroRange = uiWrapper.querySelector("#wp-speed-micro-range");
        const speedMicroLabel = uiWrapper.querySelector("#wp-speed-micro-label");
        qBtn.setAttribute("aria-haspopup", "listbox");
        qBtn.setAttribute("aria-expanded", "false");
        qBtn.setAttribute("aria-controls", "wp-quality-dropdown");
        speedToggleBtn.setAttribute("aria-haspopup", "dialog");
        speedToggleBtn.setAttribute("aria-expanded", "false");
        speedToggleBtn.setAttribute("aria-controls", "wp-speed-popover");
        
        const enhanceToggleBtn = uiWrapper.querySelector("#wp-enhance-toggle-btn");
        const enhancePopover = uiWrapper.querySelector("#wp-enhance-popover");
        const enhanceCloseBtn = uiWrapper.querySelector("#wp-enhance-close-btn");
        if (enhanceToggleBtn) {
            enhanceToggleBtn.setAttribute("aria-haspopup", "dialog");
            enhanceToggleBtn.setAttribute("aria-expanded", "false");
            enhanceToggleBtn.setAttribute("aria-controls", "wp-enhance-popover");
        }

        // U8: Animated popover close helper
        // Bug 1: Use a coordinated cleanup + timeout fallback to prevent
        // hanging in "closing" state if prefers-reduced-motion changes mid-session.
        const closeOverlayPopover = (popoverEl, toggleBtn) => {
            if (!popoverEl) return;
            // If stuck in 'closing' state, force-complete the close immediately
            if (popoverEl.classList.contains("closing")) {
                popoverEl.classList.remove("active", "closing");
                if (toggleBtn) toggleBtn.setAttribute("aria-expanded", "false");
                return;
            }
            if (!popoverEl.classList.contains("active")) return;
            popoverEl.classList.add("closing");
            if (toggleBtn) toggleBtn.setAttribute("aria-expanded", "false");
            let fallback = null;
            const finishClose = (e) => {
                if (e && e.target !== popoverEl) return;
                clearTimeout(fallback);
                popoverEl.removeEventListener("animationend", finishClose);
                popoverEl.classList.remove("active", "closing");
            };
            fallback = setTimeout(() => finishClose(), 300);
            popoverEl.addEventListener("animationend", finishClose);
        };

        const closeAllDropdownsExcept = (keepOpenBtn) => {
            if (keepOpenBtn !== qBtn) { qDropdown.classList.remove("open"); qBtn.setAttribute("aria-expanded", "false"); }
            if (keepOpenBtn !== speedToggleBtn) { closeOverlayPopover(speedPopover, speedToggleBtn); }
            if (keepOpenBtn !== enhanceToggleBtn) { closeOverlayPopover(enhancePopover, enhanceToggleBtn); }
        };

        on(qBtn, "click", e => {
            e.stopPropagation();
            closeAllDropdownsExcept(qBtn);
            qDropdown.classList.toggle("open");
            qBtn.setAttribute("aria-expanded", qDropdown.classList.contains("open") ? "true" : "false");
            showControls();
        });
        on(speedToggleBtn, "click", e => {
            e.stopPropagation();
            const wasActive = speedPopover.classList.contains("active") && !speedPopover.classList.contains("closing");
            closeAllDropdownsExcept(speedToggleBtn);
            if (!wasActive) {
                speedPopover.classList.remove("closing");
                speedPopover.classList.add("active");
                speedToggleBtn.setAttribute("aria-expanded", "true");
            } else {
                closeOverlayPopover(speedPopover, speedToggleBtn);
            }
            showControls();
        });
        on(speedCloseBtn, "click", () => {
            closeOverlayPopover(speedPopover, speedToggleBtn);
            speedToggleBtn.focus();
            showControls();
        });
        if (enhanceToggleBtn) {
            on(enhanceToggleBtn, "click", e => {
                e.stopPropagation();
                const wasActive = enhancePopover.classList.contains("active") && !enhancePopover.classList.contains("closing");
                closeAllDropdownsExcept(enhanceToggleBtn);
                if (!wasActive) {
                    enhancePopover.classList.remove("closing");
                    enhancePopover.classList.add("active");
                    enhanceToggleBtn.setAttribute("aria-expanded", "true");
                } else {
                    closeOverlayPopover(enhancePopover, enhanceToggleBtn);
                }
                showControls();
            });
            on(enhanceCloseBtn, "click", () => {
                closeOverlayPopover(enhancePopover, enhanceToggleBtn);
                enhanceToggleBtn.focus();
                showControls();
            });
        }
        on(uiWrapper, "click", e => {
            // Don't close popovers when interacting with elements inside them
            const path = e.composedPath ? e.composedPath() : [];
            const isInsideQuality = e.target.closest("#wp-quality-dropdown") || e.target.closest("#wp-quality-container") || e.target.closest("#wp-quality-btn") || path.some(el => el.id === 'wp-quality-dropdown' || el.id === 'wp-quality-container' || el.id === 'wp-quality-btn');
            const isInsideSpeed = e.target.closest("#wp-speed-popover") || e.target.closest("#wp-speed-toggle-btn") || path.some(el => el.id === 'wp-speed-popover' || el.id === 'wp-speed-toggle-btn');
            const isInsideEnhance = e.target.closest("#wp-enhance-popover") || e.target.closest("#wp-enhance-toggle-btn") || path.some(el => el.id === 'wp-enhance-popover' || el.id === 'wp-enhance-toggle-btn');
            if (!isInsideQuality) {
                qDropdown.classList.remove("open");
                qBtn.setAttribute("aria-expanded", "false");
            }
            if (!isInsideSpeed) {
                closeOverlayPopover(speedPopover, speedToggleBtn);
            }
            if (enhancePopover && !isInsideEnhance) {
                closeOverlayPopover(enhancePopover, enhanceToggleBtn);
            }
        });
        // Stop clicks inside popovers from propagating to uiWrapper's click handler
        [qDropdown, speedPopover, enhancePopover].filter(Boolean).forEach(popover => {
            on(popover, "click", e => e.stopPropagation());
            on(popover, "pointerdown", e => {
                e.stopPropagation();
                showControls();
            });
            on(popover, "pointerup", e => e.stopPropagation());
        });
        [qDropdown, speedPopover, enhancePopover].filter(Boolean).forEach(dropdown => {
            on(dropdown, "keydown", (e) => {
                if (dropdown === speedPopover) {
                    if (e.key === "Escape") {
                        e.preventDefault();
                        closeOverlayPopover(speedPopover, speedToggleBtn);
                        speedToggleBtn.focus();
                        showControls();
                        return;
                    }

                    const speedPills = Array.from(speedPillsEl.querySelectorAll(".speed-pill"));
                    const activeEl = getActiveEl();
                    const pillIndex = speedPills.indexOf(activeEl);

                    if (pillIndex !== -1) {
                        if (e.key === "ArrowRight" || e.key === "ArrowDown") {
                            e.preventDefault();
                            if (pillIndex < speedPills.length - 1) speedPills[pillIndex + 1].focus();
                            else speedMicroRange.focus();
                        } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
                            e.preventDefault();
                            if (pillIndex > 0) speedPills[pillIndex - 1].focus();
                        } else if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            activeEl.click();
                        }
                        return;
                    }

                    if (activeEl === speedMicroRange && (e.key === "ArrowUp" || e.key === "ArrowLeft")) {
                        e.preventDefault();
                        const activePill = speedPillsEl.querySelector(".speed-pill.active") || speedPills[speedPills.length - 1];
                        activePill?.focus();
                    }
                    return;
                }
                if (dropdown === enhancePopover) {
                    if (e.key === "Escape") {
                        e.preventDefault();
                        closeOverlayPopover(enhancePopover, enhanceToggleBtn);
                        enhanceToggleBtn?.focus();
                        showControls();
                    }
                    return;
                }
                const options = Array.from(dropdown.querySelectorAll(".quality-option"));
                if (!options.length) return;
                const idx = options.indexOf(getActiveEl());
                if (e.key === "ArrowDown") {
                    e.preventDefault();
                    options[(idx + 1 + options.length) % options.length].focus();
                } else if (e.key === "ArrowUp") {
                    e.preventDefault();
                    options[(idx - 1 + options.length) % options.length].focus();
                } else if (e.key === "Enter" || e.key === " ") {
                    if (getActiveEl()?.classList?.contains("quality-option")) {
                        e.preventDefault();
                        getActiveEl().click();
                    }
                } else if (e.key === "Escape") {
                    e.preventDefault();
                    qDropdown.classList.remove("open");
                    qBtn.setAttribute("aria-expanded", "false");
                    qBtn.focus();
                    showControls();
                }
            });
        });

        // ==========================================================
        // BUG FIX: Hide controls logic now respects `video.paused`
        // ==========================================================
        let hideTimer;
        let isScrubbing = false;
        let scrubTimeout;
        const showControls = () => {
            if (isCleanedUp || uiWrapper.dataset.longPress === "true") return;
            uiWrapper.classList.add("wp-controls-visible");
            clearTimeout(hideTimer);
            hideTimer = setTimeout(() => {
                if (
                    !isCleanedUp &&
                    !video.paused &&
                    !isScrubbing &&
                    !qDropdown.classList.contains("open") &&
                    !speedPopover.classList.contains("active") &&
                    !(enhancePopover && enhancePopover.classList.contains("active"))
                ) {
                    uiWrapper.classList.remove("wp-controls-visible");
                }
            }, 3000);
        };

        // Ensure pausing stops the controls from hiding
        on(video, "pause", showControls);
        on(video, "play", showControls);

        const onMouseMoveShowControls = (e) => {
            if (e.pointerType === "mouse") showControls();
        };
        on(gestureZone, "pointermove", onMouseMoveShowControls);
        on(video, "pointermove", onMouseMoveShowControls);
        on(uiWrapper, "pointermove", showControls);
        on(uiWrapper, "pointerdown", () => {
            lastActiveOverlayVideo = video;
            showControls();
        });
        showControls();

        // B5: Track and clear feedback timer to prevent collision
        let _overlayFeedbackTimer;
        const showFeedback = (text, position, duration = 800) => {
            feedbackOverlay.textContent = text;
            feedbackOverlay.classList.remove("feedback-left", "feedback-right");
            if (position === "left")  feedbackOverlay.classList.add("feedback-left");
            if (position === "right") feedbackOverlay.classList.add("feedback-right");
            feedbackOverlay.style.opacity = "1";
            clearTimeout(_overlayFeedbackTimer);
            _overlayFeedbackTimer = setTimeout(() => { feedbackOverlay.style.opacity = "0"; }, duration);
        };

        const requestLandscapeLock = async () => {
            const orientation = screen.orientation;
            if (typeof orientation?.lock !== "function") return false;

            for (const requestedOrientation of ["landscape", "landscape-primary"]) {
                try {
                    await orientation.lock(requestedOrientation);
                    return true;
                } catch (_) {}
            }
            return false;
        };
        const requestLandscapeLockOrPrompt = async () => {
            const locked = await requestLandscapeLock();
            if (!locked && isCoarseDevice() && window.innerHeight > window.innerWidth) {
                showFeedback("Rotate your device to landscape", "center", 2500);
            }
            return locked;
        };

        // U5: Seek animations for overlay mode
        const showSeekAnim = (dir, seconds = 10) => {
            const anim = document.createElement("div");
            anim.className = "wp-seek-anim";
            anim.style.cssText = `position:absolute; top:50%; ${dir === 'left' ? 'left:25%' : 'right:25%'}; transform:translate(${dir === 'left' ? '-50%' : '50%'}, -50%); display:flex; flex-direction:column; align-items:center; justify-content:center; width:80px; height:80px; background:rgba(0,0,0,0.6); border-radius:50%; pointer-events:none; z-index:22;`;
            
            const iconSpan = document.createElement("div");
            iconSpan.style.cssText = "color:var(--wp-primary, #A8C7FA); margin-bottom: 4px; display:flex; justify-content:center; align-items:center;";
            setSVG(iconSpan, dir === 'left' ? IC.skipBack : IC.skipFwd);
            const svg = iconSpan.querySelector("svg");
            if (svg) {
                svg.style.width = "32px";
                svg.style.height = "32px";
                const svgLabel = svg.querySelector("text");
                if (svgLabel) svgLabel.textContent = String(seconds);
            }
            
            const textDiv = document.createElement("div");
            textDiv.style.cssText = "font-size:14px; color:#E3E3E3; font-weight: 600;";
            textDiv.textContent = dir === 'left' ? `−${seconds}s` : `+${seconds}s`;

            anim.appendChild(iconSpan);
            anim.appendChild(textDiv);
            
            // Bug #1: Use direction-specific keyframe names so both left/right work correctly
            const animName = `wp-seek-pulse-${dir}`;
            if (!shadow.querySelector(`#wp-seek-style-${dir}`)) {
                const s = document.createElement("style");
                s.id = `wp-seek-style-${dir}`;
                const tx = dir === 'left' ? '-50%' : '50%';
                s.textContent = `@keyframes ${animName} { 0% { opacity: 0; transform: translate(${tx}, -50%) scale(0.8); } 50% { opacity: 1; transform: translate(${tx}, -50%) scale(1.1); } 100% { opacity: 0; transform: translate(${tx}, -50%) scale(1.3); } }`;
                shadow.appendChild(s);
            }
            anim.style.animation = `${animName} 0.4s ease-out forwards`;
            gestureZone.appendChild(anim);
            setTimeout(() => anim.remove(), 400);
        };

        let cro;
        if (centerRow) {
            updateScrollIndicator = () => {
                const hasOverflow = centerRow.scrollWidth > centerRow.clientWidth + 4;
                const nearEnd = centerRow.scrollLeft + centerRow.clientWidth >= centerRow.scrollWidth - 8;
                const nearStart = centerRow.scrollLeft <= 8;
                centerRow.classList.toggle('can-scroll-right', hasOverflow && !nearEnd);
                centerRow.classList.toggle('can-scroll-left', hasOverflow && !nearStart);
            };
            on(centerRow, 'scroll', updateScrollIndicator, { passive: true });
            cro = new ResizeObserver(updateScrollIndicator);
            cro.observe(centerRow);
            updateScrollIndicator();
        }

        // ── SponsorBlock ──────────────────────────────────────────────────────────
        let _isSkipping = false;
        let _skipTimeout = null;
        let currentSbVideoId = null;
        const getYouTubeVideoId = (rawUrl) => {
            const match = /(?:v=|youtu\.be\/|embed\/|shorts\/|live\/)([a-zA-Z0-9_-]{11})/.exec(String(rawUrl || ""));
            return match ? match[1] : null;
        };
        async function fetchSegments(videoId) {
            try {
                if (!videoId) return [];
                const res = await fetch(`https://sponsor.ajay.app/api/skipSegments?videoID=${videoId}`);
                if (!res.ok) return [];
                const data = await res.json();
                return Array.isArray(data) ? data : [];
            } catch { return []; }
        }

        let skipSegments = [];
        const skippedIds = new Set();
        const SEGMENT_LABELS = { sponsor: "Sponsor Skipped", intro: "Intro Skipped", outro: "Outro Skipped", selfpromo: "Self-Promo Skipped", interaction: "Interaction Skipped", music_offtopic: "Music Skipped", preview: "Preview Skipped" };
        const SEGMENT_COLORS = { sponsor: "var(--wp-primary, #A8C7FA)", intro: "#616161", outro: "#616161", selfpromo: "#42A5F5", interaction: "#BA68C8", music_offtopic: "#FFCA28", preview: "#26A69A" };

        // U5: Render SponsorBlock segment markers on the progress bar
        const progWrapper = uiWrapper.querySelector("#wp-progress-wrapper");
        const renderSegmentMarkers = () => {
            if (!progWrapper) return;
            progWrapper.querySelectorAll(".sb-segment-marker").forEach(m => m.remove());
            if (!isFinite(video.duration) || video.duration === 0 || !skipSegments.length) return;
            skipSegments.forEach(seg => {
                const start = seg.segment?.[0] ?? seg.start;
                const end   = seg.segment?.[1] ?? seg.end;
                if (!isFinite(start) || !isFinite(end) || end <= start) return;
                const color = SEGMENT_COLORS[seg.category] || "var(--wp-primary, #A8C7FA)";
                const leftPct = Math.max(0, Math.min(100, (start / video.duration) * 100));
                const endPct = Math.max(leftPct, Math.min(100, (end / video.duration) * 100));
                const widthPct = Math.max(0.4, Math.min(100 - leftPct, endPct - leftPct));
                const marker = document.createElement("div");
                marker.className = "sb-segment-marker";
                marker.style.cssText = `left:${leftPct}%;width:${widthPct}%;background:${color};`;
                progWrapper.appendChild(marker);
            });
        };

        // U9: Skip badge with undo
        let _skipBadgeTimer = null;
        let _lastSkipStartTime = null;
        const hideSkipBadge = () => {
            clearTimeout(_skipBadgeTimer);
            skipBadge.classList.remove("showing");
            skipUndoBtn.classList.remove("showing");
            skipBadge.style.display = "none";
            skipUndoBtn.style.display = "none";
        };
        const showSkipBadge = (category, startTime) => {
            clearTimeout(_skipBadgeTimer);
            _lastSkipStartTime = startTime;
            skipBadge.textContent = SEGMENT_LABELS[category] || "Segment Skipped";
            skipBadge.style.background = SEGMENT_COLORS[category] || "var(--wp-primary, #A8C7FA)";
            skipBadge.style.color = (category === "sponsor" || category === "music_offtopic") ? "#062E6F" : "#FFFFFF";
            skipBadge.style.display = "block";
            requestAnimationFrame(() => skipBadge.classList.add("showing"));
            if (startTime !== null) {
                skipUndoBtn.style.display = "";
                requestAnimationFrame(() => skipUndoBtn.classList.add("showing"));
            }
            _skipBadgeTimer = setTimeout(() => {
                skipBadge.classList.remove("showing");
                skipUndoBtn.classList.remove("showing");
                _skipBadgeTimer = setTimeout(() => {
                    skipBadge.style.display = "none";
                    skipUndoBtn.style.display = "none";
                }, 200);
            }, 3500);
        };
        on(skipUndoBtn, "click", () => {
            if (_lastSkipStartTime !== null) {
                clearTimeout(_skipBadgeTimer);
                clearTimeout(_skipTimeout);
                _isSkipping = false;
                // Keep segId in skippedIds so seeking back to start does not immediately re-skip
                video.currentTime = _lastSkipStartTime;
                _lastSkipStartTime = null;
                skipBadge.classList.remove("showing");
                skipUndoBtn.classList.remove("showing");
                setTimeout(() => { skipBadge.style.display = "none"; skipUndoBtn.style.display = "none"; }, 200);
                showFeedback("Skip Undone");
            }
        });

        const refreshSponsorBlockForCurrentVideo = () => {
            const vidId = getYouTubeVideoId(window.location.href);
            if (vidId === currentSbVideoId) return;
            currentSbVideoId = vidId;
            skipSegments = [];
            skippedIds.clear();
            _isSkipping = false;
            clearTimeout(_skipTimeout);
            _lastSkipStartTime = null;
            hideSkipBadge();
            renderSegmentMarkers();
            if (!vidId) return;
            fetchSegments(vidId).then(segs => {
                if (isCleanedUp || currentSbVideoId !== vidId) return;
                skipSegments = segs;
                if (segs.length) {
                    showFeedback(`SponsorBlock: ${segs.length} segment${segs.length > 1 ? 's' : ''}`);
                }
                if (segs.length && isFinite(video.duration) && video.duration > 0) renderSegmentMarkers();
            });
        };

        refreshSponsorBlockForCurrentVideo();
        on(video, "loadedmetadata", () => {
            refreshSponsorBlockForCurrentVideo();
            renderSegmentMarkers();
        });
        on(document, "yt-navigate-finish", refreshSponsorBlockForCurrentVideo);
        on(window, "popstate", refreshSponsorBlockForCurrentVideo);

        on(video, "seeking", () => {
            const t = video.currentTime;
            for (const seg of skipSegments) {
                const start = seg.segment?.[0] ?? seg.start;
                const segId = seg.UUID || start;
                if (t < start - 1 && skippedIds.has(segId)) {
                    skippedIds.delete(segId);
                }
            }
        });

        on(video, "timeupdate", () => {
            if (_isSkipping || !skipSegments.length) return;
            const t = video.currentTime;
            for (const seg of skipSegments) {
                const start = seg.segment?.[0] ?? seg.start;
                const end   = seg.segment?.[1] ?? seg.end;
                const segId = seg.UUID || start;
                if (t >= start && t < end && !skippedIds.has(segId)) {
                    _isSkipping = true;
                    skippedIds.add(segId);
                    video.currentTime = end;
                    showSkipBadge(seg.category, start);
                    clearTimeout(_skipTimeout);
                    const resetSkip = () => {
                        _isSkipping = false;
                        clearTimeout(_skipTimeout);
                        _skipTimeout = null;
                    };
                    on(video, "seeked", resetSkip, { once: true });
                    _skipTimeout = setTimeout(resetSkip, 1000);
                    break;
                }
            }
        });

        // Speed sync helper
        const setPlaybackRate = (rate) => {
            video.playbackRate = rate;
            uiWrapper.querySelectorAll(".speed-pill").forEach(p =>
                p.classList.toggle("active", parseFloat(p.dataset.speed) === rate)
            );
            if (speedMicroRange) speedMicroRange.value = rate;
            if (speedMicroLabel) speedMicroLabel.textContent = `${rate.toFixed(2)}×`;
        };

        const isTextEntryTarget = (target) => {
            if (!target) return false;
            if (target.isContentEditable) return true;
            const tag = target.tagName;
            if (tag === "TEXTAREA" || tag === "SELECT") return true;
            if (tag !== "INPUT") return false;
            const type = (target.type || "").toLowerCase();
            return !["button", "checkbox", "color", "file", "hidden", "image", "radio", "range", "reset", "submit"].includes(type);
        };

        let tapTimeout;
        const handleKeyDown = (e) => {
            const actualTarget = e.composedPath ? e.composedPath()[0] : e.target;
            if (isTextEntryTarget(actualTarget)) return;
            if (e.ctrlKey || e.metaKey || e.altKey) return;
            if (e.defaultPrevented) return;
            if (!video.isConnected || !video.dataset.customPlayerActive || isCleanedUp) return;
            if (activeOverlays.size > 1 && lastActiveOverlayVideo && lastActiveOverlayVideo !== video) return;

            const isTargetInsideOverlay = shadowHost.contains(e.target) || e.target === shadowHost;
            if (isTargetInsideOverlay) {
                const tag = actualTarget?.tagName;
                if (tag === "INPUT" && ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) return;
                if (tag === "BUTTON" && (e.key === " " || e.key === "Spacebar" || e.code === "Space" || e.key === "Enter")) return;
            }

            const togglePlayPause = () => {
                const wasPaused = video.paused;
                wasPaused ? safePlay(video) : safePause(video);
                showFeedback(wasPaused ? "Playing" : "Paused");
            };
            const toggleMute = () => {
                video.muted = !video.muted;
                showFeedback(video.muted ? "Muted" : "Unmuted");
            };
            const key = (e.key || "").toLowerCase();

            // Keep e.code as a fallback because some sites/remotes can emit unexpected key values.
            if (key === " " || key === "spacebar" || e.code === "Space") {
                e.preventDefault();
                e.stopPropagation(); // Bug 6: Prevent host page from also handling
                togglePlayPause();
                return;
            }
            if (key === "m" || e.code === "KeyM") {
                e.preventDefault();
                e.stopPropagation(); // Bug 6
                toggleMute();
                return;
            }

            switch (e.key) {
                case "k": case "K":
                    e.preventDefault();
                    e.stopPropagation(); // Bug 6
                    togglePlayPause();
                    break;
                case "ArrowLeft":
                    e.preventDefault();
                    e.stopPropagation(); // Bug 6
                    if (safeSeekBackward(video, 10)) showFeedback("−10s");
                    break;
                case "ArrowRight":
                    e.preventDefault();
                    e.stopPropagation(); // Bug 6
                    if (safeSeekForward(video, 10)) showFeedback("+10s");
                    break;
                case "ArrowUp":
                    e.preventDefault();
                    e.stopPropagation(); // Bug 6
                    video.volume = Math.min(1, video.volume + 0.05);
                    video.muted = false;
                    // Bug 3: Explicitly sync slider to avoid desync on engines that don't fire volumechange
                    if (volSlider) volSlider.value = video.volume;
                    updateMuteIcon();
                    syncVolSliderStyle();
                    showFeedback(`Vol: ${Math.round(video.volume * 100)}%`);
                    showControls();
                    break;
                case "ArrowDown":
                    e.preventDefault();
                    e.stopPropagation(); // Bug 6
                    video.volume = Math.max(0, video.volume - 0.05);
                    if (video.volume < 0.001) video.muted = true;
                    // Bug 3: Explicitly sync slider to avoid desync on engines that don't fire volumechange
                    if (volSlider) volSlider.value = video.volume;
                    updateMuteIcon();
                    syncVolSliderStyle();
                    showFeedback(`Vol: ${Math.round(video.volume * 100)}%`);
                    showControls();
                    break;
                case "f": case "F":
                    e.preventDefault();
                    e.stopPropagation(); // Bug 6
                    uiWrapper.querySelector("#wp-fs")?.click();
                    break;
                case "r": case "R":
                    e.preventDefault();
                    e.stopPropagation(); // Bug 6
                    uiWrapper.querySelector("#wp-rotate")?.click();
                    break;
                // OB5: Missing keyboard shortcuts — parity with standalone player
                case ",":
                    e.preventDefault(); e.stopPropagation();
                    setPlaybackRate(Math.max(0.25, parseFloat((video.playbackRate - 0.25).toFixed(2))));
                    showFeedback(`Speed: ${video.playbackRate.toFixed(2)}×`);
                    break;
                case ".":
                    e.preventDefault(); e.stopPropagation();
                    setPlaybackRate(Math.min(3, parseFloat((video.playbackRate + 0.25).toFixed(2))));
                    showFeedback(`Speed: ${video.playbackRate.toFixed(2)}×`);
                    break;
                case "0":
                    e.preventDefault(); e.stopPropagation();
                    setPlaybackRate(1);
                    showFeedback("Speed: 1.00×");
                    break;
                case "p": case "P":
                    e.preventDefault(); e.stopPropagation();
                    uiWrapper.querySelector("#wp-pip")?.click();
                    break;
                case "z": case "Z":
                    e.preventDefault(); e.stopPropagation();
                    skipUndoBtn?.click();
                    break;
                default:
                    return; // Don't stopPropagation for unbound keys
            }
        };
        on(document, "keydown", handleKeyDown);

        const cleanup = () => {
            if (isCleanedUp) return;
            isCleanedUp = true;
            activeOverlays.delete(video);
            if (lastActiveOverlayVideo === video) {
                lastActiveOverlayVideo = activeOverlays.keys().next().value || null;
            }
            try { overlayController.abort(); } catch (_) {}
            // Bug #4: Remove chrome.storage listeners to prevent leaks
            try {
                if (_wpThemeChangeHandler) chrome.storage.onChanged.removeListener(_wpThemeChangeHandler);
                if (_wpEnhanceChangeHandler) chrome.storage.onChanged.removeListener(_wpEnhanceChangeHandler);
            } catch (_) {}
            clearTimeout(tapTimeout);
            clearTimeout(hideTimer);
            clearTimeout(scrubTimeout);
            clearTimeout(_overlayFeedbackTimer);
            clearTimeout(_enhanceStorageDebounce);
            clearTimeout(_skipBadgeTimer);
            clearTimeout(_skipTimeout);
            _isSkipping = false;
            ro.disconnect();
            if (cro) cro.disconnect();
            if (_safeAreaProbe) _safeAreaProbe.remove();
            shadowHost.remove();
            video.style.filter = video.dataset.wpOriginalFilter || "";
            video.style.transform = video.dataset.wpOriginalTransform || "";
            video.style.transition = video.dataset.wpOriginalTransition || "";
            delete video.dataset.wpOriginalFilter;
            delete video.dataset.wpOriginalTransform;
            delete video.dataset.wpOriginalTransition;
            delete video.dataset.customPlayerActive;
            // B4: Clean up SVG filter and global body class only if no other overlays are active
            if (!document.querySelector('video[data-custom-player-active="true"]')) {
                document.getElementById("wp-sharpen-svg-content")?.remove();
                root?.classList?.remove("webplayer-active");
            }
            video.controls = (video.dataset.originalControls === "true");
            delete video.dataset.originalControls;
            if (video.__wpOverlayAbortController === overlayController) {
                delete video.__wpOverlayAbortController;
            }
            if (video.isConnected) addPlayerButton(video);
        };
        activeOverlays.set(video, cleanup);

        on(uiWrapper.querySelector("#wp-exit"), "click", cleanup);

        const formatTime = (sec) => {
            if (!isFinite(sec) || sec < 0) return "0:00";
            const h = Math.floor(sec / 3600);
            const m = Math.floor((sec % 3600) / 60);
            const s = Math.floor(sec % 60).toString().padStart(2, "0");
            if (h > 0) return `${h}:${m.toString().padStart(2, "0")}:${s}`;
            return `${m}:${s}`;
        };

        const prog = uiWrapper.querySelector("#wp-progress");
        const tCur = uiWrapper.querySelector("#wp-time-cur");
        const tDur = uiWrapper.querySelector("#wp-time-dur");

        const syncTimelineStyle = (val) => {
            // Bug #11: Use CSS variable instead of hardcoded blue color
            const primaryColor = getComputedStyle(shadowHost).getPropertyValue('--wp-primary').trim() || '#A8C7FA';
            prog.style.background = `linear-gradient(to right, ${primaryColor} ${val}%, rgba(255,255,255,0.15) ${val}%)`;
        };

        const syncTimelineFromVideo = () => {
            if (isScrubbing) return;
            if (isFinite(video.duration) && video.duration > 0) {
                const val = (video.currentTime / video.duration) * 100;
                prog.value = val;
                syncTimelineStyle(val);
                tCur.textContent = formatTime(video.currentTime);
                tDur.textContent = formatTime(video.duration);
            } else if (video.duration === Infinity) {
                prog.value = 100;
                syncTimelineStyle(100);
                tCur.textContent = formatTime(video.currentTime || 0);
                tDur.textContent = "LIVE";
            } else {
                prog.value = 0;
                syncTimelineStyle(0);
                tCur.textContent = formatTime(video.currentTime || 0);
                tDur.textContent = "--:--";
            }
        };

        on(prog, "input", e => {
            isScrubbing = true;
            clearTimeout(scrubTimeout);
            showControls(); // Bug 1: Reset auto-hide timer while scrubbing
            const val = e.target.value;
            syncTimelineStyle(val);
            if (isFinite(video.duration)) {
                tCur.textContent = formatTime((val / 100) * video.duration);
            }
        });

        on(prog, "change", e => {
            if (isFinite(video.duration)) {
                video.currentTime = (e.target.value / 100) * video.duration;
            }
            // Add a slight delay before releasing the lock so timeupdate doesn't snap standard progress back
            scrubTimeout = setTimeout(() => { isScrubbing = false; }, 300);
        });
        on(prog, "pointercancel", () => { clearTimeout(scrubTimeout); isScrubbing = false; });
        on(prog, "blur", () => { clearTimeout(scrubTimeout); isScrubbing = false; });

        on(video, "timeupdate", syncTimelineFromVideo);
        on(video, "loadedmetadata", syncTimelineFromVideo);
        on(video, "durationchange", syncTimelineFromVideo);

        const playBtn = uiWrapper.querySelector("#wp-play");
        const syncPlayBtn = () => {
            const playing = !video.paused && !video.ended;
            setSVG(playBtn, playing ? IC.pause : IC.play);
            playBtn.setAttribute("aria-label", playing ? "Pause" : "Play");
        };
        on(video, "play", syncPlayBtn);
        on(video, "pause", syncPlayBtn);
        on(video, "ended", syncPlayBtn);
        on(playBtn, "click", () => {
            const wasPaused = video.paused;
            wasPaused ? safePlay(video) : safePause(video);
        });
        
        // Mobile 1: Volume hint toast for hidden slider on narrow touch devices
        on(video, "playing", () => {
            if (!hasValidExtensionContext() || isCleanedUp) return; // OB1: Guard against invalidated extension context
            if (window.innerWidth <= 480 && isCoarseDevice()) {
                try {
                    chrome.storage.local.get(["_wp_vol_hint_shown"], (res) => {
                        if (getRuntimeLastErrorMessage() || isCleanedUp) return;
                        if (!res?._wp_vol_hint_shown) {
                            showFeedback("↕ Swipe up/down for volume", "center");
                            try { chrome.storage.local.set({ _wp_vol_hint_shown: true }, () => { getRuntimeLastErrorMessage(); }); } catch (_) {}
                        }
                    });
                } catch (_) {}
            }
        });

        on(uiWrapper.querySelector("#wp-skip-back"), "click", () => {
            if (safeSeekBackward(video, 10)) showFeedback("−10s");
        });
        on(uiWrapper.querySelector("#wp-skip-fwd"), "click", () => {
            if (safeSeekForward(video, 10)) showFeedback("+10s");
        });

        // U1: Volume slider + mute button
        const muteBtn = uiWrapper.querySelector("#wp-mute");
        const volSlider = uiWrapper.querySelector("#wp-volume");
        const updateMuteIcon = () => {
            const isMuted = video.muted || video.volume === 0;
            if (isMuted) {
                setSVG(muteBtn, IC.volumeOff);
                muteBtn.setAttribute("aria-label", "Unmute"); // UX 9: update aria-label for screen readers
            } else if (video.volume < 0.5) {
                setSVG(muteBtn, IC.volumeDown);
                muteBtn.setAttribute("aria-label", "Mute");
            } else {
                setSVG(muteBtn, IC.volumeUp);
                muteBtn.setAttribute("aria-label", "Mute");
            }
            muteBtn.setAttribute("aria-pressed", isMuted ? "true" : "false");
        };

        const syncVolSliderStyle = () => {
            if (!volSlider) return;
            const primaryColor = getComputedStyle(shadowHost).getPropertyValue('--wp-primary').trim() || '#A8C7FA';
            const val = video.muted ? 0 : video.volume * 100;
            volSlider.style.background = `linear-gradient(to right, ${primaryColor} ${val}%, rgba(255,255,255,0.15) ${val}%)`;
        };

        if (volSlider) {
            on(volSlider, "input", () => {
                video.volume = parseFloat(volSlider.value);
                video.muted = video.volume === 0;
                updateMuteIcon();
                syncVolSliderStyle(); // UX 2
            });
        }
        if (muteBtn) {
            on(muteBtn, "click", () => {
                if (video.volume === 0 && video.muted) { video.volume = 1; video.muted = false; }
                else if (video.volume === 0) { video.volume = 1; }
                else { video.muted = !video.muted; }
                if (volSlider) volSlider.value = video.volume;
                updateMuteIcon();
                syncVolSliderStyle();
                showFeedback(video.muted ? "Muted" : `Vol: ${Math.round(video.volume * 100)}%`);
            });
        }
        // Bug 5: Always show actual volume level; icon handles mute state visually.
        // Prevents jarring jump from 0 to real volume on unmute.
        on(video, "volumechange", () => {
            updateMuteIcon();
            if (volSlider) {
                volSlider.value = video.volume;
                syncVolSliderStyle(); // UX 2
            }
        });

        // U2: Error overlay
        const errTypeEl = errorOverlay.querySelector("#wp-error-type");
        const errMsgEl = errorOverlay.querySelector("#wp-error-msg");
        const errRetryBtn = errorOverlay.querySelector("#wp-error-retry");
        const clearErrorOverlay = () => errorOverlay.classList.remove("visible");
        on(video, "playing", clearErrorOverlay);
        on(video, "loadeddata", clearErrorOverlay);
        on(video, "error", () => {
            const err = video.error;
            if (!err) return;
            const typeMap = { 1: "Aborted", 2: "Network Error", 3: "Decode Error", 4: "Source Not Supported" };
            errTypeEl.textContent = typeMap[err.code] || "Playback Error";
            errMsgEl.textContent = err.message || "The video could not be played.";
            errorOverlay.classList.add("visible");
        });
        if (errRetryBtn) {
            on(errRetryBtn, "click", () => {
                errorOverlay.classList.remove("visible");
                const src = video.src;
                if (src && !src.startsWith("blob:")) {
                    video.src = "";
                    video.src = src;
                    video.load();
                } else if (!src && video.querySelector("source")) {
                    video.load();
                }
                safePlay(video);
            });
        }

        // U6: Seek time tooltip on progress hover (fine pointers only)
        const seekTooltip = uiWrapper.querySelector("#wp-seek-tooltip");
        if (prog && seekTooltip && progWrapper) {
            on(progWrapper, "pointermove", (e) => {
                if (e.pointerType === "touch" || !isFinite(video.duration) || video.duration === 0) {
                    seekTooltip.classList.remove("visible");
                    return;
                }
                const rect = progWrapper.getBoundingClientRect();
                const pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
                const time = pct * video.duration;
                seekTooltip.textContent = formatTime(time);
                seekTooltip.style.left = `${pct * 100}%`;
                seekTooltip.classList.add("visible");
            });
            on(progWrapper, "pointerleave", () => { seekTooltip.classList.remove("visible"); });
        }
        on(uiWrapper.querySelector("#wp-standalone"), "click", async () => {
            // UI 1: Immediate visual feedback while resolving source URL
            showFeedback("Opening player…");
            let src = video.src;
            let embedUrl = latestInterceptedEmbedUrl || "";
            if (!src || src.startsWith("blob:")) {
                const sourceEl = video.querySelector("source");
                if (sourceEl) src = sourceEl.src;
                else if (latestInterceptedUrl) src = latestInterceptedUrl;
            }
            // Fallback: query background for any pending/detected stream for this tab
            if ((!src || src.startsWith("blob:") || !embedUrl) && hasValidExtensionContext()) {
                try {
                    const resp = await new Promise((resolve) => {
                        chrome.runtime.sendMessage({ action: "get_pending_stream" }, (r) => {
                            if (chrome.runtime.lastError) resolve(null);
                            else resolve(r);
                        });
                    });
                    if (resp && resp.url) {
                        if (!src || src.startsWith("blob:")) {
                            src = resp.url;
                        }
                        embedUrl = resp.embedUrl || embedUrl;
                    }
                } catch (_) {}
            }
            if (!src || src.startsWith("blob:")) {
                showFeedback("Cannot extract URL", "center");
                return;
            }
            if (!hasValidExtensionContext()) {
                showFeedback("Extension error");
                return;
            }
            try {
                chrome.runtime.sendMessage({
                    action: "open_player",
                    videoSrc: src,
                    pageTitle: document.title,
                    pageUrl: window.location.href,
                    embedUrl: embedUrl
                }, (resp) => {
                    const errMsg = getRuntimeLastErrorMessage();
                    if (errMsg || (resp && resp.ok === false)) {
                        showFeedback("Error launching");
                    }
                });
            } catch (err) {
                showFeedback("Error launching");
            }
        });
        const pipBtn = uiWrapper.querySelector("#wp-pip");
        if (pipBtn) {
            pipBtn.setAttribute("aria-pressed", "false");
            on(pipBtn, "click", async () => {
                try {
                    // Mobile M-O4: Support Safari/iOS webkitSetPresentationMode
                    if (video.webkitSupportsPresentationMode && typeof video.webkitSetPresentationMode === "function") {
                        const isPip = video.webkitPresentationMode === "picture-in-picture";
                        video.webkitSetPresentationMode(isPip ? "inline" : "picture-in-picture");
                        pipBtn.setAttribute("aria-pressed", isPip ? "false" : "true");
                    } else if (document.pictureInPictureElement) {
                        await document.exitPictureInPicture();
                        pipBtn.setAttribute("aria-pressed", "false");
                    } else if (video.requestPictureInPicture) {
                        await video.requestPictureInPicture();
                        pipBtn.setAttribute("aria-pressed", "true");
                    } else {
                        showFeedback("PiP unavailable");
                    }
                } catch (err) {
                    console.warn("PiP blocked", err);
                    showFeedback("PiP Blocked");
                }
            });
            on(video, "enterpictureinpicture", () => pipBtn.setAttribute("aria-pressed", "true"));
            on(video, "leavepictureinpicture", () => pipBtn.setAttribute("aria-pressed", "false"));
            on(video, "webkitpresentationmodechanged", () => {
                const isPip = video.webkitPresentationMode === "picture-in-picture";
                pipBtn.setAttribute("aria-pressed", isPip ? "true" : "false");
            });
        }
        const fsBtn = uiWrapper.querySelector("#wp-fs");
        let lockLandscapeOnNextFullscreen = false;
        on(fsBtn, "click", async () => {
            const ytPlayerRoot = video.closest('.html5-video-player, ytm-player');
            const ytFsBtn = ytPlayerRoot?.querySelector(".ytp-fullscreen-button, .fullscreen-icon");
            if (ytFsBtn) {
                const isAlreadyFullscreen = !!(document.fullscreenElement || document.webkitFullscreenElement || video.webkitDisplayingFullscreen);
                if (!isAlreadyFullscreen) lockLandscapeOnNextFullscreen = true;
                ytFsBtn.click();
                setTimeout(() => {
                    if (lockLandscapeOnNextFullscreen && !(document.fullscreenElement || document.webkitFullscreenElement || video.webkitDisplayingFullscreen)) {
                        lockLandscapeOnNextFullscreen = false;
                    }
                }, 1500);
                return;
            }
            
            const container = video.closest('.html5-video-player, ytm-player, [data-vjs-player]') || video.parentElement;
            const req = container?.requestFullscreen || container?.webkitRequestFullscreen;
            try {
                if (document.fullscreenElement || document.webkitFullscreenElement) {
                    // Unlock orientation when exiting fullscreen
                    try { screen.orientation?.unlock?.(); } catch (_) {}
                    await (document.exitFullscreen || document.webkitExitFullscreen).call(document);
                } else {
                    // Bug 4: Guard against missing user activation (Firefox mobile)
                    if (document.userActivation && !document.userActivation.isActive) {
                        showFeedback("FS Blocked");
                        return;
                    }
                    // Mobile M-O2: iPhone Safari only supports video.webkitEnterFullscreen
                    const isIPhone = /iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
                    if (isIPhone && typeof video.webkitEnterFullscreen === "function") {
                        video.webkitEnterFullscreen();
                        return;
                    } else if (req && container) {
                        await req.call(container);
                    } else if (video.parentElement && (video.parentElement.requestFullscreen || video.parentElement.webkitRequestFullscreen)) {
                        const parentReq = video.parentElement.requestFullscreen || video.parentElement.webkitRequestFullscreen;
                        await parentReq.call(video.parentElement);
                    } else {
                        const vidReq = video.requestFullscreen || video.webkitRequestFullscreen;
                        await vidReq?.call(video);
                    }
                    // Lock to landscape on mobile
                    await requestLandscapeLockOrPrompt();
                }
            } catch (err) {
                const msg = String(err?.message || "");
                if (err?.name === "NotAllowedError" || msg.includes("user gesture") || msg.includes("Permissions check failed")) {
                    showFeedback("FS Blocked");
                    return;
                }
                try {
                    const fallbackTarget = (container !== video.parentElement && video.parentElement) ? video.parentElement : video;
                    const fbReq = fallbackTarget.requestFullscreen || fallbackTarget.webkitRequestFullscreen;
                    await fbReq?.call(fallbackTarget);
                    await requestLandscapeLockOrPrompt();
                } catch (_) { showFeedback("FS Blocked"); }
            }
        });

        const updateVideoTransform = () => {
            if (rot % 180 !== 0) {
                const w = video.offsetWidth || video.videoWidth || 1;
                const h = video.offsetHeight || video.videoHeight || 1;
                const scale = (w > 0 && h > 0) ? Math.min(w / h, h / w) : 1;
                video.style.transform  = `rotate(${rot}deg) scale(${scale})`;
            } else {
                video.style.transform  = rot === 0 ? (video.dataset.wpOriginalTransform || "") : `rotate(${rot}deg)`;
            }
            video.style.transition = "transform 0.3s";
            const rBtn = uiWrapper.querySelector("#wp-rotate");
            if (rBtn) rBtn.setAttribute("aria-pressed", rot !== 0 ? "true" : "false");
            setTimeout(syncOverlay, 310);
        };

        const shouldCaptureVerticalGestures = (isFS) => {
            if (isFS) return true;
            // Inside iframes, window.innerHeight is the iframe height, not the page viewport — never trap page scrolling.
            if (window !== window.top) return false;
            return document.documentElement.scrollHeight <= window.innerHeight + 20;
        };

        updateTouchAction = () => {
            if (isCleanedUp) return;
            const isFS = !!(document.fullscreenElement || document.webkitFullscreenElement || video.webkitDisplayingFullscreen);
            gestureZone.classList.toggle("wp-fullscreen", isFS);
            if (fsBtn) {
                setSVG(fsBtn, isFS ? IC.fullscreenExit : IC.fullscreen);
                fsBtn.setAttribute("aria-pressed", isFS ? "true" : "false");
            }
            const captureVerticalGestures = shouldCaptureVerticalGestures(isFS);
            gestureZone.style.touchAction = captureVerticalGestures ? "pinch-zoom" : "pan-y pinch-zoom";
            if (isFS && lockLandscapeOnNextFullscreen) {
                lockLandscapeOnNextFullscreen = false;
                void requestLandscapeLockOrPrompt();
            }
            // M9: Unlock orientation when exiting fullscreen via any path (e.g., system back gesture)
            if (!isFS) {
                try { screen.orientation?.unlock?.(); } catch (_) {}
            }
            if (rot % 180 !== 0) updateVideoTransform();
            syncOverlay();
        };
        on(document, "fullscreenchange", updateTouchAction);
        on(document, "webkitfullscreenchange", updateTouchAction);
        on(video, "webkitbeginfullscreen", updateTouchAction);
        on(video, "webkitendfullscreen", updateTouchAction);
        on(window, "resize", () => {
            if (rot % 180 !== 0) updateVideoTransform();
            syncOverlay();
            updateTouchAction();
        });
        on(window, "orientationchange", () => {
            setTimeout(() => {
                if (isCleanedUp) return;
                if (rot % 180 !== 0) updateVideoTransform();
                syncOverlay();
                updateTouchAction();
            }, 250);
        });
        on(window.visualViewport, "resize", updateTouchAction, { passive: true });
        updateTouchAction();

        // Sync initial control UI state with the existing video element
        syncPlayBtn();
        syncTimelineFromVideo();
        if (volSlider) volSlider.value = video.volume;
        updateMuteIcon();
        syncVolSliderStyle();

        speedPillsEl.querySelectorAll(".speed-pill").forEach(pill => {
            on(pill, "click", () => setPlaybackRate(parseFloat(pill.dataset.speed)));
        });
        on(speedMicroRange, "input", (e) => {
            setPlaybackRate(parseFloat(e.target.value));
        });
        setPlaybackRate(video.playbackRate || 1);

        const rotateBtn = uiWrapper.querySelector("#wp-rotate");
        if (rotateBtn) {
            rotateBtn.setAttribute("aria-pressed", "false");
            on(rotateBtn, "click", () => {
                rot = (rot + 90) % 360;
                updateVideoTransform();
            });
        }

        const _safeAreaProbe = document.createElement('div');
        _safeAreaProbe.style.cssText = 'position:fixed;left:env(safe-area-inset-left,0px);right:env(safe-area-inset-right,0px);pointer-events:none;visibility:hidden;';
        root?.appendChild(_safeAreaProbe);
        const _getEdgeExclusion = () => {
            const cs = getComputedStyle(_safeAreaProbe);
            const saLeft = parseInt(cs.left, 10) || 0;
            const saRight = parseInt(cs.right, 10) || 0;
            // Mobile 7: iOS Safari edge exclusion tuning (20px instead of 40px)
            return { left: Math.max(20, saLeft + 10), right: Math.max(20, saRight + 10) };
        };

        let startX = 0, startY = 0, lastY = 0, swipeDir = null, startInVerticalMargin = false;
        let isPointerDown = false, lastTapTime = 0;
        let currentBrightness = 1.0, originalBrightness = 1.0, originalSpeed = 1.0;
        let longPressTimer = null;
        let isLongPressActive = false;
        // Mobile 7: Cache vibrate support to avoid try/catch overhead on every gesture
        const _canVibrate = typeof navigator !== 'undefined' && 'vibrate' in navigator && typeof navigator.vibrate === 'function';

        const computeSeekAmt = (absDiffX) => (
            absDiffX < 60 ? 5 : Math.max(10, Math.min(60, Math.round(absDiffX / 80) * 10))
        );

        on(gestureZone, "contextmenu", e => e.preventDefault());

        // M7: Pointer-based gesture handler already covers double-tap.
        // This listener only prevents the browser's native dblclick
        // from selecting text or triggering unintended zoom.
        on(gestureZone, "dblclick", e => e.preventDefault());

        let wasControlsVisibleBeforeTap = false;

        // Helper: check if any popover or dropdown is currently open
        const isAnyPopoverOpen = () => {
            return qDropdown.classList.contains("open") ||
                   speedPopover.classList.contains("active") ||
                   (enhancePopover && enhancePopover.classList.contains("active"));
        };

        // Mobile M-O5: iOS volume is read-only
        const _isVolumeReadOnly = (() => {
            try { const v = video.volume; video.volume = 0.999; const ro = (video.volume === v); video.volume = v; return ro; } catch (_) { return true; }
        })();

        let _activePointerId = null;
        on(gestureZone, "pointerdown", e => {
            lastActiveOverlayVideo = video;
            // Only process gestures when the touch is directly on the gestureZone background.
            // Taps on buttons/controls will have e.target as the button (not gestureZone)
            // because uiWrapper is now a child of gestureZone. The button's own click
            // handler fires normally; the pointerdown just bubbles here harmlessly.
            if (e.target !== gestureZone) return;
            // Mobile M-O1: Multi-touch guard: ignore secondary pointers to prevent state corruption
            if (_activePointerId !== null) return;
            _activePointerId = e.pointerId;
            wasControlsVisibleBeforeTap = uiWrapper.classList.contains("wp-controls-visible");
            isPointerDown = true;
            try { gestureZone.setPointerCapture(e.pointerId); } catch (_) {}
            startX = e.clientX; startY = e.clientY; lastY = e.clientY; swipeDir = null;
            const _edgeRect = gestureZone.getBoundingClientRect();
            const _minEdgePx = Math.min(36, _edgeRect.height * 0.15);
            const _topPx = e.clientY - _edgeRect.top;
            const _bottomPx = _edgeRect.bottom - e.clientY;
            startInVerticalMargin = (_edgeRect.height > 0) && (_topPx < _minEdgePx || _bottomPx < _minEdgePx);
            clearTimeout(longPressTimer);
            longPressTimer = null;
            originalSpeed = video.playbackRate;
            originalBrightness = currentBrightness;
            longPressTimer = setTimeout(() => {
                if (!isPointerDown) return;
                longPressTimer = null;
                isLongPressActive = true;
                uiWrapper.dataset.longPress = "true";
                setPlaybackRate(2.0);
                showFeedback("2× Speed");
                // M5: Haptic feedback on long-press speed boost
                if (_canVibrate) try { navigator.vibrate(30); } catch (_) {}
                setTimeout(() => {
                    if (isLongPressActive) uiWrapper.classList.remove("wp-controls-visible");
                }, 500);
            }, 500);
        });

        on(gestureZone, "pointermove", e => {
            if (!isPointerDown || isLongPressActive || e.pointerId !== _activePointerId) return;
            const diffX = e.clientX - startX;
            const diffY = e.clientY - startY;

            if (longPressTimer && Math.hypot(diffX, diffY) > 12) {
                clearTimeout(longPressTimer);
                longPressTimer = null;
            }

            if (!swipeDir) {
                if (startInVerticalMargin) return;
                if (Math.abs(diffX) > 40)      { swipeDir = "horizontal"; }
                else if (Math.abs(diffY) > 40) { swipeDir = "vertical"; }
                if (swipeDir) {
                    clearTimeout(longPressTimer);
                    longPressTimer = null;
                }
            }

            if (swipeDir === "vertical") {
                const isFS = !!(document.fullscreenElement || document.webkitFullscreenElement || video.webkitDisplayingFullscreen);
                if (!shouldCaptureVerticalGestures(isFS)) {
                    swipeDir = "vertical-blocked";
                    return;
                }
                const rect   = gestureZone.getBoundingClientRect();
                const deltaY = e.clientY - lastY;
                lastY = e.clientY;

                if (e.clientX > rect.left + rect.width / 2) {
                    if (_isVolumeReadOnly) {
                        showFeedback("Vol: Use device buttons", "right");
                        swipeDir = "vertical-blocked";
                        return;
                    }
                    video.volume = Math.max(0, Math.min(1, Math.round((video.volume - deltaY * 0.005) * 100) / 100)); // B7: Round to avoid floating-point drift
                    video.muted = false;
                    if (volSlider) volSlider.value = video.volume; // OB3: Sync slider DOM value
                    updateMuteIcon(); // OB7: Update mute icon state
                    syncVolSliderStyle(); // OB2: Keep slider gradient fill in sync
                    showFeedback(`Vol: ${Math.round(video.volume * 100)}%`, "right");
                } else {
                    currentBrightness = Math.max(0.1, Math.min(2.5, currentBrightness - deltaY * 0.01));
                    brightnessChangedByGesture = true;
                    updateEnhanceValContent("brightness", currentBrightness, true);
                    showFeedback(`Brightness: ${Math.round(currentBrightness * 100)}%`, "left");
                }
            }
            // U6: Live seek distance preview during horizontal swipe
            if (swipeDir === "horizontal") {
                const seekAmt = computeSeekAmt(Math.abs(diffX));
                const shift = diffX > 0 ? seekAmt : -seekAmt;
                showFeedback(`${shift > 0 ? "+" : ""}${shift}s`, shift > 0 ? "right" : "left");
            }
        });

        const handleGestureEnd = e => {
            if (!isPointerDown || e.pointerId !== _activePointerId) return;
            _activePointerId = null;
            isPointerDown = false;
            // Restore page scrolling or gesture capture based on current video size.
            updateTouchAction();
            // Bug 5: Clear longPressTimer FIRST to prevent race with pointercancel
            clearTimeout(longPressTimer);
            longPressTimer = null;
            try {
                if (gestureZone.hasPointerCapture(e.pointerId)) {
                    gestureZone.releasePointerCapture(e.pointerId);
                }
            } catch (_) {}

            if (e.type === "pointercancel" && swipeDir === "vertical") {
                currentBrightness = originalBrightness;
                updateEnhanceValContent("brightness", currentBrightness, true);
                return;
            }

            // Bug 5: Always restore speed on pointercancel, even if timer fired mid-event
            if (isLongPressActive || (e.type === "pointercancel" && video.playbackRate !== originalSpeed)) {
                isLongPressActive = false;
                uiWrapper.dataset.longPress = "false";
                setPlaybackRate(originalSpeed);
                showFeedback(`${originalSpeed}× Speed`);
                // Prevent immediate tap/double-tap actions from the same release after long-press.
                lastTapTime = 0;
                return;
            }

            if (e.type === "pointercancel") {
                lastTapTime = 0;
                return;
            }

            const diffX = e.clientX - startX;
            if (swipeDir === "horizontal" && Math.abs(diffX) > 40) {
                // Ignore swipes that started near screen edges (browser back/forward zone)
                const edges = _getEdgeExclusion();
                if (startX < edges.left || startX > window.innerWidth - edges.right) {
                    // OB6: Restore touchAction even when rejecting edge swipes
                    updateTouchAction();
                    return;
                }
                const seekAmt = computeSeekAmt(Math.abs(diffX));
                if (diffX > 0) {
                    if (safeSeekForward(video, seekAmt)) {
                        showFeedback(`+${seekAmt}s`, "right");
                        showSeekAnim("right", seekAmt);
                    }
                } else {
                    if (safeSeekBackward(video, seekAmt)) {
                        showFeedback(`−${seekAmt}s`, "left");
                        showSeekAnim("left", seekAmt);
                    }
                }
                return;
            }

            if (!swipeDir) {
                const now = Date.now();
                if (now - lastTapTime < 250) { // Fast double tap threshold
                    clearTimeout(tapTimeout);
                    if (isAnyPopoverOpen()) {
                        closeAllDropdownsExcept(null);
                        showControls();
                        lastTapTime = 0;
                        return;
                    }
                    const rect = gestureZone.getBoundingClientRect();

                    // #5: Percentage-based ripple sizing
                    const ripple = document.createElement("div");
                    ripple.className = "wp-ripple";
                    const rippleSize = Math.max(36, Math.min(gestureZone.clientWidth, gestureZone.clientHeight) * 0.08);
                    const half = rippleSize / 2;
                    ripple.style.left   = `${e.clientX - rect.left - half}px`;
                    ripple.style.top    = `${e.clientY - rect.top  - half}px`;
                    ripple.style.width  = ripple.style.height = `${rippleSize}px`;
                    gestureZone.appendChild(ripple);
                    setTimeout(() => ripple.remove(), 500);

                    // BUG FIX: Double tap on sides targets seeking, double tap in middle toggles Fullscreen
                    if (e.clientX < rect.left + rect.width * 0.30) {
                        // Double-tap left: reset swipe-adjusted brightness if modified, otherwise seek -10s
                        if (brightnessChangedByGesture && currentBrightness !== 1.0) {
                            currentBrightness = 1.0;
                            brightnessChangedByGesture = false;
                            updateEnhanceValContent("brightness", currentBrightness);
                            showFeedback("Brightness Reset", "left");
                        } else if (safeSeekBackward(video, 10)) {
                            showFeedback("−10s", "left");
                            showSeekAnim("left", 10);
                        }
                        if (_canVibrate) try { navigator.vibrate(15); } catch (_) {}
                        lastTapTime = now;
                        // Brief cooldown to prevent accidental triple-tap double-seek
                        setTimeout(() => { if (lastTapTime === now) lastTapTime = 0; }, 300);
                    } else if (e.clientX > rect.left + rect.width * 0.70) {
                        if (safeSeekForward(video, 10)) {
                            showFeedback("+10s", "right");
                            showSeekAnim("right", 10);
                        }
                        // M5: Haptic feedback on double-tap seek
                        if (_canVibrate) try { navigator.vibrate(15); } catch (_) {}
                        lastTapTime = now;
                        setTimeout(() => { if (lastTapTime === now) lastTapTime = 0; }, 300);
                    } else {
                        // Double tap center toggles fullscreen for both mouse and touch
                        const fsBtnEl = uiWrapper.querySelector("#wp-fs");
                        if (fsBtnEl) fsBtnEl.click();
                        if (_canVibrate) try { navigator.vibrate(20); } catch (_) {}
                        lastTapTime = 0;
                    }
                } else {
                    lastTapTime = now;
                    tapTimeout = setTimeout(() => {
                        // Don't process single-tap actions if a popover is open
                        if (isAnyPopoverOpen()) {
                            // Close all popovers on tap outside
                            closeAllDropdownsExcept(null);
                            showControls();
                            lastTapTime = 0;
                            return;
                        }
                        if (e.pointerType === "mouse") {
                            const wasPaused = video.paused;
                            wasPaused ? safePlay(video) : safePause(video);
                            showFeedback(wasPaused ? "Playing" : "Paused");
                        } else {
                            // Bug 2: Don't dismiss controls while user is scrubbing
                            if (isScrubbing) { lastTapTime = 0; return; }
                            // Standard mobile pattern: tap toggles control visibility
                            if (wasControlsVisibleBeforeTap) {
                                uiWrapper.classList.remove("wp-controls-visible");
                                clearTimeout(hideTimer);
                            } else {
                                showControls();
                            }
                        }
                        lastTapTime = 0;
                    }, 250); // 250ms distinct click delay
                }
            }
        };

        on(gestureZone, "pointerup", handleGestureEnd);
        on(gestureZone, "pointercancel", handleGestureEnd);
    }

    findVideos();
    const queueFindVideos = () => {
        if (findVideosTimer) return;
        findVideosTimer = setTimeout(() => {
            findVideosTimer = null;
            findVideos();
        }, 300);
    };
    // B3: Also watch for src attribute mutations (SPA reuse of video elements)
    const observer = new MutationObserver((mutations) => {
        for (const [activeVideo, cleanupFn] of activeOverlays) {
            if (!activeVideo.isConnected) cleanupFn();
        }
        let needsScan = false;
        for (const m of mutations) {
            if (m.type === 'childList') { needsScan = true; break; }
            if (m.type === 'attributes' && m.target.tagName === 'VIDEO') { needsScan = true; break; }
        }
        if (needsScan) queueFindVideos();
    });
    const obsConfig = { childList: true, subtree: true, attributes: true, attributeFilter: ['src'] };

    if (document.body) {
        observer.observe(document.body, obsConfig);
    } else {
        observer.observe(document.documentElement, obsConfig);
        document.addEventListener("DOMContentLoaded", () => {
            observer.disconnect();
            if (document.body) observer.observe(document.body, obsConfig);
        }, { once: true });
    }
})();
