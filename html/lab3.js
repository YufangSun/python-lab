// Shared code for the Lab 3 (HTML) pages: a highlighted code editor and a live preview.
(function () {
  "use strict";
  const here = document.currentScript ? document.currentScript.src : location.href;
  const PIC_BASE = new URL("pictures/", here).href;
  const PICS = ["cat", "dog", "rocket", "sun", "tree", "pizza", "ball", "music", "book", "star"];

  const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const span = (cls, s) => '<span class="' + cls + '">' + esc(s) + "</span>";

  function hlText(s) {
    return esc(s).replace(/&amp;(#\d+|#x[0-9a-f]+|[a-z]+\d*);/gi, '<span class="t-ent">&amp;$1;</span>');
  }

  function hlCss(s) {
    let out = "", depth = 0;
    const re = /\/\*[\s\S]*?(?:\*\/|$)|\{|\}|[^{}\/]+|\//g;
    let m;
    while ((m = re.exec(s))) {
      const t = m[0];
      if (t.startsWith("/*")) out += span("t-com", t);
      else if (t === "{") { depth++; out += esc(t); }
      else if (t === "}") { depth = Math.max(0, depth - 1); out += esc(t); }
      else if (depth === 0) out += span("t-sel", t);
      else out += t.replace(/([^:;]*)(:)([^;]*)(;?)|([^;]+)/g, (all, prop, colon, val, semi, rest) => {
        if (rest !== undefined) return esc(rest);
        return span("t-prop", prop) + esc(colon) + span("t-val", val) + esc(semi);
      });
    }
    return out;
  }

  function hlHtml(src) {
    let i = 0, out = "";
    const n = src.length;
    while (i < n) {
      if (src.startsWith("<!--", i)) {
        let j = src.indexOf("-->", i + 4);
        j = j < 0 ? n : j + 3;
        out += span("t-com", src.slice(i, j)); i = j; continue;
      }
      const m = /^<(\/?)([a-zA-Z][\w-]*|!doctype)/i.exec(src.slice(i, i + 60));
      if (m) {
        const name = m[2].toLowerCase(), closing = m[1] === "/";
        out += span("t-tag", m[0]); i += m[0].length;
        while (i < n && src[i] !== ">" && src[i] !== "<") {
          const a = /^(\s+)|^("[^"]*"?|'[^']*'?)|^([^\s=>"'<\/]+)|^([\s\S])/.exec(src.slice(i, i + 4000));
          if (a[1]) out += a[1];
          else if (a[2]) out += span("t-str", a[2]);
          else if (a[3]) out += span(name === "!doctype" ? "t-tag" : "t-attr", a[3]);
          else out += span("t-tag", a[4]);
          i += a[0].length;
        }
        if (src[i] === ">") { out += span("t-tag", ">"); i++; }
        if (!closing && (name === "style" || name === "script")) {
          let j = src.toLowerCase().indexOf("</" + name, i);
          if (j < 0) j = n;
          const inner = src.slice(i, j);
          out += name === "style" ? hlCss(inner) : esc(inner);
          i = j;
        }
        continue;
      }
      let j = src.indexOf("<", i + 1);
      if (j < 0) j = n;
      out += hlText(src.slice(i, j)); i = j;
    }
    return out;
  }

  // A code editor. opts: { value, onChange(text), grow (auto height), minRows }
  function makeEditor(host, opts) {
    opts = opts || {};
    host.classList.add("ed");
    const pre = document.createElement("pre");
    pre.setAttribute("aria-hidden", "true");
    const ta = document.createElement("textarea");
    ta.spellcheck = false;
    ta.setAttribute("autocapitalize", "off");
    ta.setAttribute("autocomplete", "off");
    ta.setAttribute("autocorrect", "off");
    if (opts.label) ta.setAttribute("aria-label", opts.label);
    host.append(pre, ta);
    let escaped = false;

    function paint() {
      pre.innerHTML = hlHtml(ta.value) + "\n ";
      if (opts.grow) {
        ta.style.height = "auto";
        ta.style.height = Math.max(ta.scrollHeight + 2, (opts.minRows || 3) * 23 + 24) + "px";
      }
      pre.scrollTop = ta.scrollTop; pre.scrollLeft = ta.scrollLeft;
    }
    ta.addEventListener("input", () => { paint(); if (opts.onChange) opts.onChange(ta.value); });
    ta.addEventListener("scroll", () => { pre.scrollTop = ta.scrollTop; pre.scrollLeft = ta.scrollLeft; });
    ta.addEventListener("keydown", (e) => {
      if (e.key === "Escape") { escaped = true; return; }
      if (e.key === "Tab" && !e.shiftKey && !escaped && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        if (!document.execCommand || !document.execCommand("insertText", false, "  ")) {
          ta.setRangeText("  ", ta.selectionStart, ta.selectionEnd, "end");
          ta.dispatchEvent(new Event("input"));
        }
      }
      escaped = false;
    });
    if (opts.grow) window.addEventListener("resize", paint);
    ta.value = opts.value || "";
    paint();
    return {
      textarea: ta,
      get value() { return ta.value; },
      set value(v) { ta.value = v; paint(); },
      paint,
    };
  }

  // Turns student code into a full document for the preview frame.
  // Adds a tiny helper script that reports the page height and opens links in a new tab.
  let frameId = 0;
  function buildDoc(code, id) {
    const helper = "<script>(function(){var id=" + id + ";function s(){try{parent.postMessage({lab3:id,h:Math.max(document.documentElement.offsetHeight,document.body?document.body.scrollHeight:0)},'*')}catch(e){}}" +
      "addEventListener('load',s);try{new ResizeObserver(s).observe(document.documentElement)}catch(e){}setTimeout(s,50);" +
      "document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;var h=a.getAttribute('href')||'';e.preventDefault();" +
      "if(h.charAt(0)==='#'){var t=document.getElementById(h.slice(1));if(t)window.scrollTo({top:t.getBoundingClientRect().top+window.scrollY,behavior:'smooth'});}else if(/^(https?:|mailto:)/i.test(a.href)){window.open(a.href,'_blank','noopener');}});})();<\/script>";
    const hasDoctype = /^\s*<!doctype/i.test(code);
    return (hasDoctype ? "" : "<!doctype html>") + code + helper;
  }

  // A live preview. opts: { auto: true to size the frame to the page, max }
  function makePreview(iframe, opts) {
    opts = opts || {};
    const id = ++frameId;
    iframe.setAttribute("sandbox", "allow-scripts allow-popups allow-popups-to-escape-sandbox");
    iframe.setAttribute("referrerpolicy", "no-referrer");
    if (opts.auto) {
      window.addEventListener("message", (e) => {
        if (e.source !== iframe.contentWindow || !e.data || e.data.lab3 !== id) return;
        const h = Math.min(opts.max || 520, Math.max(opts.min || 90, Math.ceil(e.data.h) + 2));
        if (Math.abs(iframe.offsetHeight - h) > 2) iframe.style.height = h + "px";
      });
    }
    let timer = null;
    return {
      show(code) { iframe.srcdoc = buildDoc(code, id); },
      later(code, ms) { clearTimeout(timer); timer = setTimeout(() => iframe.srcdoc = buildDoc(code, id), ms || 350); },
    };
  }

  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
  };

  window.Lab3 = { hlHtml, makeEditor, makePreview, store, PIC_BASE, PICS, esc };
})();
