// ==UserScript==
// @name         Anti-AI
// @namespace    stop.using.ai.to.code
// @author       Ribbined
// @version      1.1
// @icon         https://chatgpt.com/cdn/assets/favicon-l4nq08hd.svg
// @description  Blocks AI sites to help people get better at not resorting to vibe coding. This isn't to prevent you, since you could easily just disable this, it's just to be like a reminder not to vibecode lol
// @match        *://*/*
// @run-at       document-start
// ==/UserScript==

(function () {
    'use strict';

    const blockedSites = [
        "chatgpt.com",
        "chat.openai.com",
        "chat.deepseek.com",
        "deepseek.com",
        "claude.ai",
        "gemini.google.com",
        "perplexity.ai",
        "poe.com",
        "copilot.microsoft.com"
    ];

    const messages = [
        "Have you tried StackOverflow?",
        "Try the documentation instead.",
        "No, AI won't fix your code.",
        "Just Google It",
        "If you rely on AI, you'll forget how to code on your own.",
        "Research some other way.",
        "Think before you paste."
    ];

    const host = location.hostname.toLowerCase();

    if (!blockedSites.some(site => host === site || host.endsWith("." + site))) return;

    const msg = messages[Math.floor(Math.random() * messages.length)];

    window.stop();

    document.documentElement.innerHTML = `
<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<title>Access Denied</title>
<style>
    body {
        margin:0;
        background:#f2f2f2;
        font-family: Arial, Helvetica, sans-serif;
        display:flex;
        align-items:center;
        justify-content:center;
        height:100vh;
    }

    .box {
        background:#fff;
        width:480px;
        padding:40px;
        border-radius:8px;
        box-shadow:0 10px 25px rgba(0,0,0,.15);
        text-align:center;
    }

    .icon {
        font-size:60px;
        margin-bottom:15px;
        color:#d93025;
    }

    h1 {
        margin:10px 0;
        font-size:28px;
        color:#333;
    }

    .reason {
        color:#666;
        margin-top:10px;
        font-size:15px;
    }

    .msg {
        margin-top:25px;
        padding-top:15px;
        border-top:1px solid #ddd;
        font-weight:bold;
        color:#1a73e8;
    }

    .small {
        margin-top:12px;
        font-size:12px;
        color:#999;
    }
</style>
</head>

<body>
    <div class="box">
        <div class="icon">⛔</div>
        <h1>Website Blocked</h1>
        <div class="reason">
            This website is restricted.
        </div>

        <div class="msg">
            ${msg}
        </div>

        <div class="small">
            If you believe this is an error, AI won't fix it.
        </div>
    </div>
</body>
</html>
    `;
})();
